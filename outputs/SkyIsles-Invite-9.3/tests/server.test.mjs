import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,readFileSync,rmSync,rmdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {DatabaseSync} from 'node:sqlite';
import {createHash,randomBytes,randomUUID} from 'node:crypto';
import {startServer} from '../server.mjs';

const DAY=86_400_000;
const all=Array.from({length:42},(_,k)=>k+4);
const basic=all.slice(0,10);
const defaults={days:1,count:1,label:'内测',modules:all,canExport:false};
async function fixture(t,seed) {
  const dataDir=mkdtempSync(join(tmpdir(),'sky-trial-test-'));
  let now=Date.UTC(2026,0,1);
  let service;
  const start=async()=>{
    service=await startServer({port:0,adminPort:0,dataDir,host:'127.0.0.1',publicOrigin:'',clock:()=>now});
  };
  t.after(async()=>{
    await service?.close();
    for(const f of ['admin-key.txt','families.sqlite','families.sqlite-shm','families.sqlite-wal'])rmSync(join(dataDir,f),{force:true});
    rmdirSync(dataDir);
  });
  if(seed)seed(dataDir,now);
  await start();
  async function request(admin,path,body,cookie,headers={}) {
    const base=admin?service.adminURL:service.url;
    const response=await fetch(base+path,{method:body===undefined?'GET':'POST',
      redirect:'manual',headers:{...(cookie?{cookie}:{}),...(body===undefined?{}:{Origin:base,'Content-Type':'application/json'}),...headers},
      body:body===undefined?undefined:JSON.stringify(body)});
    const raw=await response.text();
    const isJson=response.headers.get('content-type')?.includes('application/json');
    const data=isJson?JSON.parse(raw):raw;
    assert.ok(response.headers.get('cache-control')?.includes('no-store'));
    assert.equal(response.headers.get('x-frame-options'),'DENY');
    if(response.status>=400)assert.ok(data.error);
    return {data,headers:response.headers,status:response.status,cookie:response.headers.get('set-cookie')?.split(';')[0]};
  }
  const front=(...args)=>request(false,...args);
  const adm=(name,...args)=>request(true,'/api/admin/'+name,...args);
  async function login(){
    const key=readFileSync(join(dataDir,'admin-key.txt'),'utf8').trim();
    const s=await adm('login',{key});
    assert.equal(s.status,200);assert.ok(s.cookie);
    assert.match(s.headers.get('set-cookie'),/HttpOnly; SameSite=Strict/);
    return s.cookie;
  }
  return {front,adm,login,request,advance:ms=>{now+=ms},now:()=>now,
    restart:async()=>{await service.close();await start()}};
}
test('管理员单独登录、同源和文件权限、受限管理操作',async t=>{
  const api=await fixture(t);
  const {front,adm,request}=api;
  assert.equal((await front('/health')).data.ok,true);
  assert.equal((await front('/api/session')).status,401);
  assert.equal((await front('/api/admin/state')).status,404);
  assert.equal((await front('/api/admin/create',defaults)).status,404);
  assert.equal((await request(true,'/api/session')).status,404);
  assert.equal((await adm('state')).status,401);
  assert.equal((await adm('login',{key:'invalid'})).status,401);
  assert.equal((await adm('login',{key:'invalid'},null,{Origin:'https://example.org'})).status,403);
  for(const path of ['/admin-key.txt','/server.mjs','/families.sqlite','/questions.mjs','/admin/admin.js','/lib/store.mjs','/game.js.map']) {
    assert.equal((await front(path)).status,404);
  }
  for(const path of ['/play','/game.html']) {
    const s=await front(path);assert.equal(s.status,302);assert.equal(s.headers.get('location'),'/');
  }
  assert.equal((await front('/game.js')).status,401);
  assert.equal((await front('/game.css')).status,401);
  const owner=await api.login();
  for(const payload of [{modules:[]},{modules:[1]},{modules:[4,4]},{modules:[46]},{modules:['4']},{count:51},
    ...[0,2,3,7,14,30,'1',undefined].map(days=>({days})),{canExport:true},{canExport:'true'},{canExport:undefined},
    {tier:'standard'},{label:'<b>'},{childName:'不可收集'}]){
    assert.equal((await adm('create',{...defaults,...payload},owner)).status,400);
  }
  assert.equal((await adm('state',undefined,owner)).data.codes.length,0);
  assert.equal((await adm('logout',{},owner)).status,200);
  assert.equal((await adm('state',undefined,owner)).status,401);
  const second=await api.login();api.advance(8*3600*1000);
  assert.equal((await adm('state',undefined,second)).status,401);
});
test('首兑后连续 24 小时、一次性领取、重启、调权和换码均不延长，到期锁定游戏并保留资料入口',async t=>{
  const api=await fixture(t);
  const {front,adm}=api;
  let owner=await api.login();
  const state=async()=>(await adm('state',undefined,owner)).data;
  const creation=await adm('create',{...defaults,count:2},owner);
  const [{id,code},other]=creation.data.created;
  assert.notEqual(other.code,code);
  assert.match(code,/^[A-HJ-NP-Z2-9]{4}(-[A-HJ-NP-Z2-9]{4}){3}$/);
  const rows=await state();
  assert.ok(rows.codes.every(c=>c.status==='unused' && c.expiresAt===null && c.days===1 && !c.canExport));
  assert.ok(!JSON.stringify(rows).includes(code));
  api.advance(30*DAY+23*3600_000+37*60_000);
  assert.equal((await front('/api/redeem',{code,consent:false})).status,400);
  const grant=()=>front('/api/redeem',{code:code.toLowerCase().replaceAll('-',' '),consent:true});
  const attempts=await Promise.all([grant(),grant()]);
  assert.deepEqual(attempts.map(v=>v.status).sort(),[200,403]);
  const redeemed=attempts.find(v=>v.status===200);
  const session=()=>front('/api/session',undefined,redeemed.cookie);
  const exp=api.now()+DAY;
  assert.deepEqual(redeemed.data,{id,modules:all,tier:'trial',canExport:false,expiresAt:exp,serverTime:api.now()});
  const task=(q='i=17&d=1&seed=1')=>front('/api/tasks?'+q,undefined,redeemed.cookie);
  const live=await task();
  assert.equal(live.status,200);assert.ok(live.data.questions.length);
  for(const bad of ['i=4&d=1&seed=1','i=17&d=11&seed=1','i=17&d=1&seed=31','i=17&d=1&seed=1&seed=1'])assert.equal((await task(bad)).status,400);
  assert.equal((await front('/play',undefined,redeemed.cookie)).headers.get('location'),'/game.html');
  await api.restart();owner=await api.login();
  assert.equal((await session()).data.id,id);
  assert.equal((await state()).codes.find(v=>v.id===id).status,'active');
  const update=(extra={})=>adm('update',{id,modules:[4,13,45],canExport:false,...extra},owner);
  for(const extra of [{extendDays:1},{extendDays:7},{canExport:true},{days:1},{standardAt:api.now()}]){
    assert.equal((await update(extra)).status,400);
  }
  assert.equal((await update()).status,200);
  assert.equal((await task()).status,403);
  assert.deepEqual((await session()).data.modules,[4,13,45]);
  assert.equal((await update({modules:[5,17,45]})).status,200);
  assert.equal((await session()).data.expiresAt,exp);
  api.advance(DAY-1);
  assert.equal((await session()).data.tier,'trial');
  assert.equal((await task()).status,200);
  api.advance(1);
  assert.deepEqual((await session()).data,{id,modules:[],tier:'expired',canExport:false,expiresAt:exp,serverTime:api.now()});
  assert.equal((await task()).status,403);
  assert.equal((await front('/play',undefined,redeemed.cookie)).headers.get('location'),'/game.html');
  assert.equal((await front('/game.html',undefined,redeemed.cookie)).status,200);
  api.advance(DAY);
  owner=await api.login();
  assert.equal((await state()).codes.find(v=>v.id===id).status,'expired');
  assert.equal((await update({extendDays:1})).status,400);
  const next=(await adm('reissue',{id},owner)).data.code;
  assert.notEqual(code,next);
  assert.equal((await session()).status,401);
  const fresh=await front('/api/redeem',{code:next,consent:true});
  assert.deepEqual(fresh.data,{id,modules:[],tier:'expired',canExport:false,expiresAt:exp,serverTime:api.now()});
  assert.equal((await adm('standard',{id,modules:basic,confirmed:true},owner)).status,200);
  const paid=await front('/api/session',undefined,fresh.cookie);
  assert.deepEqual(paid.data,{id,modules:basic,tier:'standard',canExport:false,expiresAt:null,serverTime:api.now()});
  assert.equal((await adm('revoke',{id},owner)).status,200);
  assert.equal((await front('/api/session',undefined,fresh.cookie)).status,403);
  assert.equal((await front('/game.js',undefined,fresh.cookie)).status,403);
  assert.equal((await adm('reissue',{id},owner)).status,409);
  assert.equal((await update()).status,409);
  assert.equal((await adm('standard',{id,modules:basic,confirmed:true},owner)).status,409);
  const unused=await adm('reissue',{id:other.id},owner);
  assert.equal((await front('/api/redeem',{code:other.code,consent:true})).status,403);
  assert.equal((await front('/api/redeem',{code:unused.data.code,consent:true})).status,200);
});
test('标准版须由管理员在领取后确认，不能重复开通、扩大到十项以外或开启导出',async t=>{
  const api=await fixture(t);
  const {adm,front}=api;
  let owner=await api.login();
  const {id,code}=(await adm('create',{...defaults,modules:[17]},owner)).data.created[0];
  const grant={id,modules:basic,confirmed:true};
  const activate=(extra={})=>adm('standard',{...grant,...extra},owner);
  assert.equal((await activate()).status,409);
  const {cookie}=await front('/api/redeem',{code,consent:true});
  const session=async()=>(await front('/api/session',undefined,cookie)).data;
  assert.equal((await adm('standard',grant)).status,401);
  assert.equal((await adm('standard',grant,cookie)).status,401);
  assert.equal((await front('/api/admin/standard',grant,cookie)).status,404);
  for(const extra of [{confirmed:false},{confirmed:'true'},{confirmed:undefined},{modules:[]},{modules:[3]},
    {modules:[14]},{modules:[13,14]},{modules:[4,4]},{modules:['4']},{canExport:true},{extendDays:1}]){
    assert.equal((await activate(extra)).status,400);
  }
  assert.equal((await session()).tier,'trial');
  const when=api.now();
  const simultaneous=await Promise.all([activate(),activate()]);
  assert.deepEqual(simultaneous.map(r=>r.status).sort(),[200,409]);
  const paid={id,tier:'standard',modules:basic,expiresAt:null,canExport:false,serverTime:when};
  assert.deepEqual(await session(),paid);
  const update=extra=>adm('update',{id,modules:[4,13],canExport:false,...extra},owner);
  assert.equal((await update({modules:[4,45]})).status,400);
  assert.equal((await update({canExport:true})).status,400);
  assert.equal((await update({})).status,200);
  api.advance(200*DAY);
  await api.restart();
  owner=await api.login();
  assert.equal((await activate()).status,409);
  const [row]=(await adm('state',undefined,owner)).data.codes;
  assert.equal(row.status,'standard');assert.equal(row.standardAt,when);
  assert.deepEqual(await session(),{...paid,modules:[4,13],serverTime:api.now()});
  api.advance(170*DAY);
  assert.equal((await front('/api/session',undefined,cookie)).status,401);
  owner=await api.login();
  const next=(await adm('reissue',{id},owner)).data.code;
  const fresh=await front('/api/redeem',{code:next,consent:true});
  assert.deepEqual(fresh.data,{...paid,modules:[4,13],serverTime:api.now()});
  assert.equal((await adm('revoke',{id},owner)).status,200);
  assert.equal((await front('/api/session',undefined,fresh.cookie)).status,403);
});
test('旧库迁移可重复启动，已领取码保留截止时间与原导出权限，待领取码统一按 24 小时执行',async t=>{
  const id=randomUUID(),pending=randomUUID(),token=randomBytes(32).toString('base64url');
  const code='ABCDEF23456789GH';
  const hash=s=>createHash('sha256').update(s).digest('hex');
  const api=await fixture(t,(dir,now)=>{
    const db=new DatabaseSync(join(dir,'families.sqlite'));
    try{
      db.exec(`CREATE TABLE invitations (
        id TEXT PRIMARY KEY, label TEXT NOT NULL, codeHash TEXT UNIQUE,
        sessionHash TEXT UNIQUE, sessionUntil INTEGER,
        createdAt INTEGER NOT NULL, expiresAt INTEGER, days INTEGER NOT NULL,
        modules TEXT NOT NULL, canExport INTEGER NOT NULL, revoked INTEGER NOT NULL DEFAULT 0,
        lastFeedback INTEGER
      ) STRICT`);
      const insert=db.prepare(`INSERT INTO invitations
        (id,label,codeHash,sessionHash,sessionUntil,createdAt,expiresAt,days,modules,canExport)
        VALUES(?,?,?,?,?,?,?,14,'[4,17]',1)`);
      insert.run(id,'已领取',null,hash(token),now+300*DAY,now-3*DAY,now+11*DAY);
      insert.run(pending,'待领取',hash(code),null,null,now-3*DAY,null);
    } finally{db.close()}
  });
  await api.restart();
  const {adm,front}=api;
  const owner=await api.login();
  const {codes}=(await adm('state',undefined,owner)).data;
  const unclaimed=codes.find(c=>c.id===pending);
  assert.equal(unclaimed.days,1);assert.equal(unclaimed.canExport,false);
  const first=(await front('/api/redeem',{code,consent:true})).data;
  assert.deepEqual(first,{id:pending,tier:'trial',canExport:false,modules:[4,17],expiresAt:api.now()+DAY,serverTime:api.now()});
  const exp=api.now()+11*DAY;
  const session=(await front('/api/session',undefined,'sky_remote_browser='+token)).data;
  assert.deepEqual(session,{id,tier:'trial',canExport:true,modules:[4,17],expiresAt:exp,serverTime:api.now()});
  const next=(await adm('reissue',{id},owner)).data.code;
  api.advance(2*DAY);
  const fresh=await front('/api/redeem',{code:next,consent:true});
  assert.deepEqual(fresh.data,{...session,serverTime:api.now()});
  api.advance(9*DAY);
  assert.deepEqual((await front('/api/session',undefined,fresh.cookie)).data,
    {id,tier:'expired',canExport:false,modules:[],expiresAt:exp,serverTime:api.now()});
});
test('反馈仅保留评分和标签、禁止多余字段、限流与退出',async t=>{
  const api=await fixture(t);
  const {front,adm}=api;
  const owner=await api.login();
  const {code}=(await adm('create',defaults,owner)).data.created[0];
  const {cookie}=await front('/api/redeem',{code,consent:true});
  const fb=body=>front('/api/feedback',{rating:4,topic:'ease',...body},cookie);
  for(const invalid of [{rating:6},{topic:'free text'},{nickname:'不可上传'}])assert.equal((await fb(invalid)).status,400);
  assert.equal((await fb()).status,200);assert.equal((await fb()).status,429);
  for(let i=0;i<100;i++){
    api.advance(60_000);
    assert.equal((await fb({topic:'content'})).status,200);
  }
  const {feedback}=(await adm('state',undefined,owner)).data;
  assert.equal(feedback.length,100);
  assert.ok(feedback.every(x=>x.topic==='content'&&Object.keys(x).length===3));
  assert.equal((await front('/api/logout',{},cookie)).status,200);
  assert.equal((await front('/api/session',undefined,cookie)).status,401);
});
test('未配置合法 HTTPS 入口时不允许对外绑定',async()=>{
  await assert.rejects(startServer({host:'0.0.0.0',publicOrigin:''}),/PUBLIC_ORIGIN/);
  await assert.rejects(startServer({host:'0.0.0.0',publicOrigin:'http://example.org'}),/HTTPS/);
});
test('仅管理员可删除已撤销的记录，家庭入口及未撤销的记录不受影响',async t=>{
  const api=await fixture(t);
  const gate=await api.login();
  const {id}=(await api.adm('create',defaults,gate)).data.created[0];
  assert.equal((await api.adm('erase',{id},gate)).status,409);
  assert.equal((await api.adm('revoke',{id},gate)).status,200);
  assert.equal((await api.adm('erase',{id})).status,401);
  assert.equal((await api.adm('erase',{id},gate)).status,200);
  assert.deepEqual((await api.adm('state',undefined,gate)).data.codes,[]);
});
test('拒绝把数据库或管理口令存进静态资源目录',async()=>{
  for (const path of ['../public/','../admin/private/']) {
    const dataDir=fileURLToPath(new URL(path,import.meta.url));
    await assert.rejects(startServer({dataDir,host:'127.0.0.1',publicOrigin:'',port:0,adminPort:0}),/DATA_DIR/);
  }
});
