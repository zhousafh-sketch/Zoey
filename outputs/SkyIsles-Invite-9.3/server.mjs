import {createServer} from 'node:http';
import {timingSafeEqual} from 'node:crypto';
import {mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {readFile} from 'node:fs/promises';
import {homedir} from 'node:os';
import {join,resolve,relative,isAbsolute,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {openStore,check,fields,token,digest,ApiError,SESSION_TTL} from './lib/store.mjs';
import {questions} from './questions.mjs';

const root=fileURLToPath(new URL('.',import.meta.url));
const userCookie='sky_remote_browser';
const adminCookie='sky_remote_operator';
const ADMIN_TTL=8*3600*1000;
const MIMES={html:'text/html',js:'text/javascript',css:'text/css',svg:'image/svg+xml'};
const FILES={
  admin:new Set(['index.html','admin.js','admin.css','icon.svg','qrcode.js']),
  public:new Set(['index.html','landing.js','landing.css','icon.svg']),
  game:new Set(['game.html','game.js','game.css'])
};
function setHeaders(res,secure) {
  res.setHeader('Cache-Control','private, no-store, max-age=0');
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('Referrer-Policy','no-referrer');
  res.setHeader('Cross-Origin-Opener-Policy','same-origin');
  res.setHeader('Cross-Origin-Resource-Policy','same-origin');
  res.setHeader('X-Frame-Options','DENY');
  res.setHeader('Permissions-Policy','camera=(), microphone=(), geolocation=(), payment=(), usb=()');
  res.setHeader('Content-Security-Policy', "default-src 'none'; base-uri 'none'; object-src 'none'; frame-ancestors 'none'; form-action 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self'; font-src 'self'; media-src 'self' blob:");
  if(secure)res.setHeader('Strict-Transport-Security','max-age=86400');
}
function json(res, data, status=200) {
  res.writeHead(status,{'Content-Type':'application/json; charset=utf-8'});
  res.end(JSON.stringify(data));
}
function redirect(res,url) {
  res.writeHead(302,{Location:url});res.end();
}
function cookie(req,name) {
  const value=req.headers.cookie?.split(';').map(x=>x.trim()).find(s=>s.startsWith(name+'='))?.slice(name.length+1);
  return typeof value==='string'&&/^[a-zA-Z0-9_-]{43}$/.test(value)?value:'';
}
function sendCookie(res, name, value, ttl, secure) {
  const path=name===adminCookie?'/api/admin':'/';
  res.setHeader('Set-Cookie',name+'='+value+'; Path='+path+'; HttpOnly; SameSite=Strict; Max-Age='+Math.floor(ttl/1000)+(secure?'; Secure':''));
}
async function bodyOf(req) {
  check(/^application\/json\s*(?:;|$)/i.test(req.headers['content-type']||''),'请使用 JSON 请求。',415);
  const limit=4096;
  const length=Number(req.headers['content-length']||0);
  check(length<=limit,'内容过长。',413);
  const parts=[];let bytes=0;
  for await(const part of req) {
    bytes+=part.length;
    check(bytes<=limit,'内容过长。',413);
    parts.push(part);
  }
  let body;
  try{body=JSON.parse(Buffer.concat(parts).toString('utf8'))}catch{throw new ApiError(400,'请求内容有误。')}
  check(body && typeof body==='object' && !Array.isArray(body),'请求内容有误。');
  return body;
}
function getKey(dir) {
  const file=join(dir,'admin-key.txt');
  try { writeFileSync(file,token()+'\n',{flag:'wx',mode:0o600}); }
  catch(e) { if(e.code!=='EEXIST')throw e; }
  const key=readFileSync(file,'utf8').trim();
  if(!/^[A-Za-z0-9_-]{43}$/.test(key))throw new Error('管理口令文件格式错误，请检查私有数据目录。');
  return Buffer.from(digest(key));
}
function limiter(clock) {
  const keys=new Map();
  return (key,limit)=>{
    const now=clock();
    if(keys.size>2048){
      for(const [k,v] of keys)if(v.until<=now)keys.delete(k);
      check(keys.has(key)||keys.size<=2048,'服务繁忙，请稍后重试。',429);
    }
    if(!keys.has(key)||keys.get(key).until<=now)keys.set(key,{until:now+60000,n:0});
    check(++keys.get(key).n<=limit,'操作频繁，请一分钟后再试。',429);
  };
}
function validatePort(raw,allowZero=false) {
  const port=Number(raw);
  if(!Number.isInteger(port)||port<(allowZero?0:1)||port>65535)throw new Error('服务端口配置无效。');
  return port;
}
function parseOrigin(value) {
  if(!value)return '';
  const url=new URL(value);
  if(url.protocol!=='https:'||url.pathname!=='/'||url.username||url.password||url.search||url.hash) {
    throw new Error('PUBLIC_ORIGIN 应为不含路径的 HTTPS 站点地址。');
  }
  return url.origin;
}
function address(port,host='127.0.0.1') {
  return 'http://'+host+(port===80?'':':'+port);
}
function listen(server,host,port){
  return new Promise((resolve,reject)=>{
    server.once('error',reject);
    server.listen(port,host,()=>{
      server.removeListener('error',reject);
      resolve(server.address().port);
    });
  });
}
async function closeServer(server){
  if(!server.listening)return;
  await new Promise(resolve=>{
    server.close(resolve);
    server.closeAllConnections();
  });
}
async function sendFile(res,folder,file) {
  const data=await readFile(join(root,folder,file));
  res.writeHead(200,{'Content-Type':MIMES[file.split('.').at(-1)]+'; charset=utf-8'});
  res.end(data);
}

export async function startServer(options={}) {
  const env=process.env;
  const host=options.host??env.HOST??'127.0.0.1';
  const publicOrigin=parseOrigin(options.publicOrigin??env.PUBLIC_ORIGIN);
  const share=options.share, site=options.site;
  if(site&&(!publicOrigin||share))throw new Error('家庭站点需要已授权的 HTTPS 来源。');
  if(share&&(publicOrigin||host!=='127.0.0.1'))throw new Error('临时分享仅可从本机工作台启动。');
  if(!publicOrigin&&!['127.0.0.1','localhost'].includes(host)) {
    throw new Error('对外部署需配置 PUBLIC_ORIGIN 并由 HTTPS 反向代理转发。');
  }
  let port=validatePort(options.port??env.PORT??17856,options.port===0);
  let adminPort=validatePort(options.adminPort??env.ADMIN_PORT??17857,options.adminPort===0);
  const dir=resolve(options.dataDir||env.DATA_DIR||join(env.LOCALAPPDATA||homedir(),'SkyIslesRemote'));
  for(const name of ['public','admin']) {
    const sub=relative(join(root,name),dir);
    if(!isAbsolute(sub)&&sub!=='..'&&!sub.startsWith('..'+sep)) {
      throw new Error('DATA_DIR 不能设置在静态资源目录。');
    }
  }
  const clock=options.clock??Date.now;
  if(!site)mkdirSync(dir,{recursive:true,mode:0o700});
  const keyHash=site?null:getKey(dir);
  const store=site||openStore(dir,clock);
  const previews=new Map();
  const pendingCodes=new Map();
  const adminSessions=new Map();
  const rate=limiter(clock);
  const ownerURL=()=>address(adminPort);
  const entryURL=()=>publicOrigin||address(port);
  function checkAdmin(req) {
    const hash=digest(cookie(req,adminCookie));
    check(adminSessions.get(hash)>clock(),'请重新登录管理端。',401);
    return hash;
  }
  function adminAPI(req,res,path,data) {
    const route=path.slice('/api/admin/'.length);
    if(req.method==='POST'&&route==='login') {
      rate('admin-login',10);
      fields(data,['key']);
      check(typeof data.key==='string' && timingSafeEqual(Buffer.from(digest(data.key.trim())),keyHash),'管理口令不正确。',401);
      for(const [hash,exp] of adminSessions)if(exp<=clock())adminSessions.delete(hash);
      if(adminSessions.size>=20)adminSessions.delete(adminSessions.keys().next().value);
      const credential=token();
      adminSessions.set(digest(credential),clock()+ADMIN_TTL);
      sendCookie(res,adminCookie,credential,ADMIN_TTL,false);
      return json(res,{ok:true});
    }
    const auth=checkAdmin(req);
    if(req.method==='GET'&&route==='state'){
      if(!share)return json(res,store.state(entryURL()+'/'));
      const status=share.state();
      return json(res,{...store.state(status.url),share:status});
    }
    if(share&&req.method==='GET'&&route==='share')return json(res,share.state());
    if(share&&req.method==='POST'&&['share/start','share/stop'].includes(route)){
      fields(data,[]);
      check(!closing,'工作台正在退出。',503);
      if(route==='share/start'){
        rate('share-start',3);
        share.start();
      }else void share.stop();
      return json(res,{ok:true});
    }
    if(share&&req.method==='POST'&&route==='preview'){
      fields(data,['code']);
      check(typeof data.code==='string'&&/^[A-HJ-NP-Z2-9]{4}(-[A-HJ-NP-Z2-9]{4}){3}$/.test(data.code),'请核对预演码。');
      const handoff=token();
      previews.clear();
      previews.set(digest(handoff),{code:data.code,expires:clock()+60000,auth});
      const clear=setTimeout(()=>previews.delete(digest(handoff)),60000);
      clear.unref();
      res.setHeader('Set-Cookie','sky_preview='+handoff+'; Path=/api/local-preview; Max-Age=60; SameSite=Strict; HttpOnly');
      return json(res,{ok:true});
    }
    if(req.method==='POST'&&route==='logout') {
      fields(data,[]);
      previews.clear();
      pendingCodes.delete(auth);
      adminSessions.delete(auth);
      sendCookie(res,adminCookie,'',0,false);
      return json(res,{ok:true});
    }
    if(req.method==='POST'&&route==='create'&&req.headers['idempotency-key']){
      const key=req.headers['idempotency-key'];
      check(/^[a-f0-9-]{36}$/.test(key),'请重试。');
      const requestHash=digest(JSON.stringify(data));
      const prior=pendingCodes.get(auth);
      if(prior&&prior.expires>clock()&&prior.key===key){
        check(prior.requestHash===requestHash,'请求内容已更改，请先核对邀请记录。',409);
        return json(res,prior.result);
      }
      const result=store.create(data);
      const item={key,requestHash,result,expires:clock()+45000};
      pendingCodes.set(auth,item);
      setTimeout(()=>{if(pendingCodes.get(auth)===item)pendingCodes.delete(auth)},45000).unref();
      return json(res,result);
    }
    if(req.method==='POST'&&['create','revoke','reissue','update','standard','erase'].includes(route))return json(res,store[route](data));
    throw new ApiError(404,'找不到此操作。');
  }
  async function handle(admin,req,res) {
    const method=req.method;
    const origin=admin?ownerURL():entryURL();
    const isPublic=!admin&&!!publicOrigin;
    const hostHeader=req.headers.host?.toLowerCase();
    const localAlias=!isPublic&&hostHeader===new URL(address(admin?adminPort:port,'localhost')).host;
    const allowedOrigin=localAlias?address(admin?adminPort:port,'localhost'):origin;
    setHeaders(res,isPublic);
    check(method==='GET'||method==='HEAD'||method==='POST','不支持该操作。',405);
    check(req.url.startsWith('/')&&!req.url.startsWith('//')&&!req.url.includes('\\'),'请求地址有误。');
    if(!admin&&method==='GET'&&req.url==='/health'&&!site)return json(res,{ok:true});
    const url=new URL(req.url,allowedOrigin);
    const path=url.pathname;
    check(hostHeader===new URL(allowedOrigin).host,'站点入口不正确。',403);
    if(req.headers.origin||method==='POST')check(req.headers.origin===allowedOrigin,'请求来源不符，请从原页面操作。',403);
    if(!admin&&site){
      check(req.headers['x-forwarded-proto']==='https','请从 HTTPS 家庭入口打开。',403);
      if(method==='GET'&&path==='/health')return json(res,site.health());
      if(method==='POST'&&path==='/api/trial-sync'){
        rate('station',240);
        site.verify(req.headers.authorization);
        return json(res,await site.sync(await bodyOf(req)));
      }
      check(site.ready(),'本轮内测暂未开放，请联系邀请人。',503);
    }
    const remote=req.socket.remoteAddress;
    const cred=cookie(req,userCookie);
    let data=null;
    if(method==='POST') {
      rate((admin?'admin:':'user:')+remote,admin?180:240);
      data=await bodyOf(req);
      if(site)check(site.ready(),'本次分享已结束。',503);
    }
    if(admin&&path.startsWith('/api/admin/'))return adminAPI(req,res,path,data);
    if(!admin) {
      if(share&&method==='GET'&&path==='/preview')return sendFile(res,'public','index.html');
      if(share&&method==='POST'&&path==='/api/local-preview'){
        fields(data,[]);
        const key=digest(cookie(req,'sky_preview'));
        const item=previews.get(key);
        previews.delete(key);
        res.setHeader('Set-Cookie','sky_preview=; Path=/api/local-preview; Max-Age=0; SameSite=Strict; HttpOnly');
        check(item&&item.expires>clock()&&adminSessions.get(item.auth)>clock(),'快速填码已失效，请手动粘贴，或回管理台再次预演。',410);
        return json(res,{code:item.code});
      }
      if(method==='GET'&&path==='/api/session')return json(res,await store.session(cred));
      if(method==='POST'&&path==='/api/redeem') {
        rate('redeem:'+remote,60);
        const redeemed=await store.redeem(data);
        sendCookie(res,userCookie,redeemed.credential,SESSION_TTL,isPublic);
        return json(res,redeemed.data);
      }
      if(method==='POST'&&path==='/api/logout') {
        fields(data,[]);
        sendCookie(res,userCookie,'',0,isPublic);
        return json(res,await store.logout(cred));
      }
      if(method==='POST'&&path==='/api/feedback')return json(res,await store.feedback(cred,data));
      if(method==='GET'&&path==='/api/tasks') {
        const s=await store.session(cred);
        rate('tasks:'+s.id,100);
        const p=url.searchParams;
        const [i,d,seed]=['i','d','seed'].map(key=>{
          check(/^[1-9][0-9]?$/.test(p.get(key)||''),'题目参数有误。');
          return Number(p.get(key));
        });
        check(p.size===3&&i>=17&&i<=41&&d<=10&&seed<=30,'题目参数有误。');
        check(s.modules.includes(i),'此游戏尚未开放。',403);
        return json(res,{questions:questions(i,d,seed)});
      }
    }
    check(method!=='POST','找不到此操作。',404);
    const file=path==='/'?'index.html':path.slice(1);
    const folder=admin?'admin':'public';
    if(FILES[folder].has(file))return sendFile(res,folder,file);
    if(!admin&&(path==='/play'||FILES.game.has(file))) {
      try{await store.session(cred)}
      catch(e){if(e instanceof ApiError&&(path==='/play'||file==='game.html'))return redirect(res,'/');throw e}
      if(path==='/play')return redirect(res,'/game.html');
      return sendFile(res,'public',file);
    }
    if(path==='/favicon.ico')return redirect(res,'/icon.svg');
    throw new ApiError(404,'找不到该页面。');
  }
  function server(admin) {
    return createServer({headersTimeout:10000,requestTimeout:15000,maxHeaderSize:8192},(req,res)=>{
      handle(admin,req,res).catch(error=>{
        if(res.headersSent||res.destroyed)return;
        if(error instanceof ApiError) {
          if(error.status===429)res.setHeader('Retry-After','60');
          json(res,{error:error.message},error.status);
        } else {
          console.error('服务请求未完成，错误类别：',error.code||error.name);
          json(res,{error:'服务暂时不可用，请稍后再试。'},500);
        }
      });
    });
  }
  const front=server(false),admin=server(true);
  let closing=false;
  async function close(){
    if(closing)return;
    closing=true;
    pendingCodes.clear();previews.clear();
    await share?.stop();
    if(site)site.close();
    await Promise.all([closeServer(front),closeServer(admin)]);
    if(!site)store.close();
  }
  try {
    if(!site)adminPort=await listen(admin,'127.0.0.1',adminPort);
    port=await listen(front,host,port);
    share?.bind(store,entryURL());
    return {url:entryURL(),adminURL:site?null:ownerURL(),port,adminPort:site?null:adminPort,dir,close};
  } catch(e){await close();throw e}
}

if(process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  process.umask(0o077);
  try {
    const app=await startServer();
    console.log('星屿用户入口',app.url+'/');
    console.log('本机管理入口',app.adminURL+'/');
    console.log('管理口令文件',join(app.dir,'admin-key.txt'));
    for(const signal of ['SIGINT','SIGTERM'])process.once(signal,()=>app.close());
  } catch(e) {
    console.error(e.code==='EADDRINUSE'?'服务端口已占用，请确认星屿是否正在运行。':(e.code||e.message));
    process.exitCode=1;
  }
}
