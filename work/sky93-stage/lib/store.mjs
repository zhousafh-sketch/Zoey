// The invitation itself is returned only once. The database never contains
// plaintext invitation or session credentials, a child's profile or free text feedback.
import { DatabaseSync } from 'node:sqlite';
import { createHash, randomBytes, randomUUID } from 'node:crypto';
import { join } from 'node:path';

const DAY = 86_400_000;
const TRIAL_DAYS = 1;
const TOPICS = ['ease', 'fun', 'content', 'issue', 'other'];
export const SESSION_TTL = 365 * DAY;
export const digest = value => createHash('sha256').update(value).digest('hex');
export const token = () => randomBytes(32).toString('base64url');
export class ApiError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}
export function check(condition, message='请检查提交内容。', status=400) {
  if (!condition) throw new ApiError(status, message);
}
export function fields(input, allowed) {
  check(input && typeof input === 'object' && !Array.isArray(input) &&
    Object.keys(input).every(k => allowed.includes(k)), '请求字段有误。');
}
function integer(value, lo, hi) {
  return Number.isInteger(value) && value >= lo && value <= hi;
}
function validateModules({modules,canExport}) {
  check(Array.isArray(modules) && integer(modules.length,1,42) &&
    modules.every(i => integer(i,4,45)) && new Set(modules).size === modules.length,
    '请选择至少一个普通游戏，且不要重复。');
  check(typeof canExport === 'boolean', '请指定导出权限。');
  return JSON.stringify([...modules].sort((a,b)=>a-b));
}
function makeInvitation() {
  // 80 bits of random data, grouped for human transcription.
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const raw = Array.from(randomBytes(16), b => alphabet[b % 32]).join('');
  return {code: raw.match(/.{4}/g).join('-'), hash:digest(raw)};
}
function statusOf(r,now) {
  if (r.revoked) return 'revoked';
  if (r.standardAt != null) return 'standard';
  if (r.expiresAt === null) return 'unused';
  return now >= r.expiresAt ? 'expired' : 'active';
}

export function openStore(dir, clock = Date.now) {
  const db = new DatabaseSync(join(dir,'families.sqlite'));
  db.exec(`
    PRAGMA busy_timeout = 5000;
    PRAGMA journal_mode = WAL;
    PRAGMA secure_delete = ON;
    CREATE TABLE IF NOT EXISTS invitations (
      id TEXT PRIMARY KEY, label TEXT NOT NULL, codeHash TEXT UNIQUE,
      sessionHash TEXT UNIQUE, sessionUntil INTEGER,
      createdAt INTEGER NOT NULL, expiresAt INTEGER, days INTEGER NOT NULL,
      modules TEXT NOT NULL, canExport INTEGER NOT NULL, revoked INTEGER NOT NULL DEFAULT 0,
      lastFeedback INTEGER, standardAt INTEGER
    ) STRICT;
    CREATE TABLE IF NOT EXISTS feedback (
      rating INTEGER NOT NULL, topic TEXT NOT NULL, at INTEGER NOT NULL
    ) STRICT;
  `);
  // Keep the original expiry of previously redeemed invitations, including reissued codes.
  // A legacy unused invitation follows the current policy on first redemption.
  if (!db.prepare('PRAGMA table_info(invitations)').all().some(c=>c.name==='standardAt')) {
    db.exec('ALTER TABLE invitations ADD COLUMN standardAt INTEGER');
  }
  const sql = new Map();
  function q(query) {
    if(!sql.has(query)) sql.set(query,db.prepare(query));
    return sql.get(query);
  }
  function tx(action) {
    db.exec('BEGIN IMMEDIATE');
    try {
      const result=action();
      db.exec('COMMIT');
      return result;
    } catch (error) {
      db.exec('ROLLBACK');
      throw error;
    }
  }
  function find(id) {
    check(typeof id === 'string' && id.length === 36, '请选择正确的邀请记录。');
    const r = q('SELECT * FROM invitations WHERE id=?').get(id);
    check(r, '未找到邀请记录。',404);
    check(!r.revoked, '邀请已撤销，不能再次修改。',409);
    return r;
  }
  function summary(r,now) {
    const status=statusOf(r,now);
    const tier=status==='active'?'trial':status==='standard'?'standard':'expired';
    const modules=tier==='expired'?[]:JSON.parse(r.modules).filter(i=>tier==='trial'||(i>=4&&i<=13));
    return {id:r.id,tier,expiresAt:tier==='standard'?null:r.expiresAt,
      modules,canExport:tier==='trial'&&!!r.canExport,serverTime:now};
  }
  function sessionHash(hash) {
    const now=clock();
    const r=hash && q('SELECT * FROM invitations WHERE sessionHash=?').get(hash);
    check(r && r.sessionUntil>now, '请使用有效邀请码登录。',401);
    check(!r.revoked,'试用授权已撤销，请联系邀请人。',403);
    return summary(r,now);
  }
  const session=credential=>sessionHash(credential&&digest(credential));
  return {
    session,sessionHash,
    close:()=>db.close(),
    state(url) {
      const now=clock();
      const rows=q('SELECT id,label,createdAt,expiresAt,days,modules,canExport,revoked,standardAt FROM invitations ORDER BY rowid DESC').all();
      const codes=rows.map(({id,label,createdAt,expiresAt,days,modules,canExport,revoked,standardAt})=>({
        id,label,createdAt,expiresAt,standardAt,days:expiresAt===null?TRIAL_DAYS:days,
        modules:JSON.parse(modules),canExport:expiresAt!==null&&standardAt===null&&!!canExport,
        status:statusOf({expiresAt,revoked,standardAt},now)
      }));
      const feedback=q('SELECT rating,topic,at FROM feedback ORDER BY rowid DESC LIMIT 100').all();
      return {url,codes,feedback};
    },
    create(input) {
      fields(input,['label','count','days','modules','canExport']);
      const {count,days,label='',canExport}=input;
      check(integer(count,1,50),'每次可生成 1 到 50 个邀请码。');
      check(days===TRIAL_DAYS,'首次领取后固定体验 24 小时，请刷新管理台。');
      check(canExport===false,'体验不包含下载或打印权限。');
      check(typeof label==='string' && label.trim().length<=24 && /^[\p{Script=Han}a-zA-Z0-9 _-]*$/u.test(label.trim()),'标签限 24 个字，请使用中英文、数字、空格、横线或下划线。');
      const modules=validateModules(input);
      const now=clock();
      return tx(()=>{
        const n=q('SELECT COUNT(*) AS n FROM invitations').get().n;
        const created=Array.from({length:count},(_,i)=>{
          const id=randomUUID(),{code,hash}=makeInvitation();
          const title=label.trim()?(label.trim()+(count===1?'':' '+String(i+1).padStart(2,'0'))):'第'+String(n+i+1).padStart(2,'0')+'组';
          q('INSERT INTO invitations(id,label,codeHash,createdAt,days,modules,canExport) VALUES(?,?,?,?,?,?,?)')
            .run(id,title,hash,now,days,modules,+canExport);
          return {id,code};
        });
        return {created};
      });
    },
    update(input) {
      fields(input,['id','modules','canExport']);
      const modules=validateModules(input);
      const {id,canExport}=input;
      return tx(()=>{
        const r=find(id);
        check(canExport===(r.expiresAt!==null&&r.standardAt===null&&!!r.canExport),'不能调整导出权限。');
        check(r.standardAt===null||input.modules.every(i=>i<=13),'标准版仅含十项基础游戏。');
        q('UPDATE invitations SET modules=? WHERE id=?').run(modules,id);
        return {ok:true};
      });
    },
    standard(input) {
      fields(input,['id','modules','confirmed']);
      check(input.confirmed===true,'请先核实收款，再确认开通标准版。');
      const modules=validateModules({modules:input.modules,canExport:false});
      check(input.modules.every(i=>i<=13),'标准版仅含十项基础游戏。');
      return tx(()=>{
        const r=find(input.id);
        check(r.expiresAt!==null,'请在家庭首次领取后开通标准版。',409);
        check(r.standardAt===null,'此邀请已开通标准版，请刷新。',409);
        // Upgrading never rotates the family ID or signs the browser out.
        q('UPDATE invitations SET standardAt=?,modules=?,canExport=0 WHERE id=?').run(clock(),modules,r.id);
        return {ok:true};
      });
    },
    revoke(input) {
      fields(input,['id']);
      return tx(()=>{
        find(input.id);
        q('UPDATE invitations SET revoked=1,codeHash=NULL WHERE id=?').run(input.id);
        return {ok:true};
      });
    },
    erase(input) {
      fields(input,['id']);
      check(typeof input.id==='string'&&input.id.length===36,'请选择正确的邀请记录。');
      return tx(()=>{
        const result=q('DELETE FROM invitations WHERE id=? AND revoked=1').run(input.id);
        check(result.changes===1,'只能删除已撤销的邀请。',409);
        return {ok:true};
      });
    },
    reissue(input) {
      fields(input,['id']);
      return tx(()=>{
        find(input.id);
        const {code,hash}=makeInvitation();
        q('UPDATE invitations SET codeHash=?,sessionHash=NULL,sessionUntil=NULL WHERE id=?').run(hash,input.id);
        return {code};
      });
    },
    redeem(input) {
      fields(input,['code','consent']);
      check(input.consent===true,'请监护人阅读并确认试用说明。');
      check(typeof input.code==='string' && input.code.length<=64, '请输入邀请码。');
      const raw=input.code.toUpperCase().replace(/[-\s]/g,'');
      check(/^[A-HJ-NP-Z2-9]{16}$/.test(raw),'请核对 16 位邀请码。');
      const credential=token();
      return {credential,data:this.redeemHash(digest(raw),digest(credential))};
    },
    redeemHash(codeHash,clientHash) {
      check(/^[0-9a-f]{64}$/.test(codeHash)&&/^[0-9a-f]{64}$/.test(clientHash));
      return tx(()=>{
        const r=q('SELECT * FROM invitations WHERE codeHash=? AND revoked=0').get(codeHash);
        check(r,'邀请码无效、已领取或已撤销，请联系邀请人。',403);
        const now=clock();
        if(r.expiresAt===null){
          r.expiresAt=now+TRIAL_DAYS*DAY;
          r.canExport=0;
          q('UPDATE invitations SET days=?,canExport=0 WHERE id=?').run(TRIAL_DAYS,r.id);
        }
        q('UPDATE invitations SET codeHash=NULL,sessionHash=?,sessionUntil=?,expiresAt=? WHERE id=?')
          .run(clientHash, now+SESSION_TTL,r.expiresAt,r.id);
        return summary(r,now);
      });
    },
    logout(credential) {
      return this.logoutHash(credential&&digest(credential));
    },
    logoutHash(hash) {
      if(hash) q('UPDATE invitations SET sessionHash=NULL,sessionUntil=NULL WHERE sessionHash=?').run(hash);
      return {ok:true};
    },
    feedback(credential,input) {
      return this.feedbackHash(credential&&digest(credential),input);
    },
    feedbackHash(hash,input) {
      fields(input,['rating','topic']);
      check(integer(input.rating,1,5) && TOPICS.includes(input.topic),'请选择评分与反馈类别。');
      return tx(()=>{
        const s=sessionHash(hash);
        const {lastFeedback}=find(s.id);
        check(lastFeedback===null || s.serverTime-lastFeedback>=60_000, '反馈已收到，请稍候再提交。',429);
        q('UPDATE invitations SET lastFeedback=? WHERE id=?').run(s.serverTime,s.id);
        q('INSERT INTO feedback(rating,topic,at) VALUES(?,?,?)').run(input.rating,input.topic,s.serverTime);
        q('DELETE FROM feedback WHERE rowid NOT IN (SELECT rowid FROM feedback ORDER BY rowid DESC LIMIT 100)').run();
        return {ok:true};
      });
    }
  };
}
