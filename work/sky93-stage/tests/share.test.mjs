import test from 'node:test'
import {strict as assert} from 'node:assert'
import {randomUUID} from 'node:crypto'
import {request} from 'node:http'
import {mkdtempSync,readFileSync,rmSync,rmdirSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {setTimeout as wait} from 'node:timers/promises'
import {startServer} from '../server.mjs'
import {token} from '../lib/store.mjs'
import {createShare} from '../lib/share.mjs'
import {familySite} from '../lib/family-site.mjs'

const payload={days:1,count:1,canExport:false,label:'预演',modules:[4,17]}
const origin='https://skyisles.example.invalid'
async function until(fn){
 for(let i=0;i<240;i++){if(fn())return;await wait(10)}
 assert.fail('状态未在预期时间内变更')
}
async function fixture(t,extra={}){
 const dir=mkdtempSync(join(tmpdir(),'sky93-check-'))
 const share=createShare({dir,...extra})
 const app=await startServer({port:0,adminPort:0,host:'127.0.0.1',dataDir:dir,share,publicOrigin:''})
 t.after(async()=>{
   await app.close()
   for(const name of ['admin-key.txt','families.sqlite','families.sqlite-shm','families.sqlite-wal'])rmSync(join(dir,name),{force:true})
   rmdirSync(dir)
 })
 let adminCookie=''
 async function call(path,data,extra={},local=false){
   const base=local?app.url:app.adminURL
   const r=await fetch(base+(local?'':'/api/admin/')+path,{
     method:data?'POST':'GET',headers:{Origin:base,'Content-Type':'application/json',cookie:local?'':adminCookie,...extra},
     body:data?JSON.stringify(data):undefined
   })
   return {body:await r.json(),status:r.status,cookie:r.headers.get('set-cookie')?.split(';')[0]}
 }
 assert.equal((await call('share/start',{})).status,401)
 adminCookie=(await call('login',{key:readFileSync(join(dir,'admin-key.txt'),'utf8').trim()})).cookie
 return {app,share,call}
}
test('无站点时不会误发本机链接。重复发码请求、检测、预演不重复创建或提前计时',async t=>{
 const {call,share}=await fixture(t)
 const id={'Idempotency-Key':randomUUID()}
 const first=(await call('create',payload,id)).body.created[0]
 const second=(await call('create',payload,id)).body.created[0]
 assert.ok(first.id===second.id&&first.code===second.code)
 assert.equal((await call('create',{...payload,count:2},id)).status,409)
 assert.equal((await call('share/start',{origin:'https://example.invalid'})).status,400)
 for(let i=0;i<2;i++){
   await call('share/start',{})
   await until(()=>share.state().status==='off')
   const s=(await call('state')).body
   assert.equal(s.url,'');assert.equal(s.share.configured,false)
   assert.ok(s.codes.length===1&&s.codes[0].expiresAt===null)
 }
 const preview=await call('preview',{code:first.code})
 const options={cookie:preview.cookie}
 const pop=await call('/api/local-preview',{},options,true)
 assert.ok(first.code===pop.body.code)
 assert.equal((await call('/api/local-preview',{},options,true)).status,410)
 assert.equal((await call('/api/admin/share',null,{},true)).status,404)
})
test('模拟限流时遵守等待时间，手动点重试不造成第二次申请，停止后取消计时',async t=>{
 let attempts=0
 const {call,share}=await fixture(t,{load:()=>({origin,binding:token()}),
  request:(uri,opts)=>{
    if(uri.startsWith('http://127.0.0.1:'))return fetch(uri,opts)
    attempts++
    return new Response('{}',{status:429,headers:{'Retry-After':'90'}})
  }})
 await call('share/start',{})
 await until(()=>share.state().status==='reconnecting')
 assert.ok(share.state().retryAt-Date.now()>88000)
 await call('share/start',{})
 assert.equal(attempts,1)
 await call('share/stop',{})
 assert.equal(share.state().status,'off')
 await call('share/start',{})
 assert.equal(attempts,1)
})
test('本机连接中断时自动重试有上限，恢复后可手动检测',async t=>{
 let failures=0
 const {call,share}=await fixture(t,{delays:[10,20,35],request:(url,opts)=>{
   if(++failures<=4)throw Error('local')
   return fetch(url,opts)
 }})
 await call('share/start',{})
 await until(()=>share.state().status==='error')
 assert.equal(failures,4)
 await call('share/start',{})
 await until(()=>share.state().status==='off')
 assert.match(share.state().message,/本机入口已验证/)
})
test('本机模拟已配对站点，验证家庭登录、题目、权限隔离及停止分享',async t=>{
 const binding=token(),site=familySite(binding)
 const host=await startServer({site,host:'127.0.0.1',port:0,adminPort:0,publicOrigin:origin})
 t.after(async()=>host.close())
 assert.equal(host.adminURL,null)
 function atSite(url,options={}){
   const u=new URL(url)
   const headers={...options.headers,Host:u.host,'X-Forwarded-Proto':'https'}
   return new Promise((resolve,reject)=>{
     const q=request({host:'127.0.0.1',port:host.port,path:u.pathname+u.search,method:options.method||'GET',headers,signal:options.signal},r=>{
       let text=''
       r.on('data',b=>text+=b)
       r.on('end',()=>resolve(new Response(text,{status:r.statusCode,headers:r.headers})))
     })
     q.on('error',reject);q.end(options.body)
   })
 }
 const {call,share}=await fixture(t,{load:()=>({origin,binding}),request:(url,opts)=>url.startsWith(origin)?atSite(url,opts):fetch(url,opts)})
 assert.equal((await atSite(origin)).status,503)
 const {code,id}=(await call('create',payload)).body.created[0]
 await call('share/start',{})
 await until(()=>share.state().status==='online')
 assert.ok(share.state().url===origin+'/')
 const post=data=>({method:'POST',body:JSON.stringify(data),headers:{Origin:origin,'Content-Type':'application/json'}})
 for(const path of ['/api/admin/state','/api/admin/share','/preview','/admin.js','/qrcode.js'])assert.equal((await atSite(origin+path)).status,404)
 assert.equal((await atSite(origin+'/api/trial-sync',post({}))).status,401)
 const claim=()=>atSite(origin+'/api/redeem',post({code,consent:true}))
 const grant=await claim()
 assert.equal(grant.status,200)
 assert.ok((await grant.json()).id===id)
 assert.equal((await claim()).status,403)
 const family={headers:{cookie:grant.headers.get('set-cookie').split(';')[0]}}
 assert.ok(grant.headers.get('set-cookie').includes('Secure'))
 assert.equal((await atSite(origin+'/game.js',family)).status,200)
 assert.equal((await atSite(origin+'/api/tasks?i=17&d=1&seed=1',family)).status,200)
 assert.equal((await atSite(origin+'/api/tasks?i=18&d=1&seed=1',family)).status,403)
 await call('share/stop',{})
 await until(()=>!site.ready())
 assert.equal(share.state().url,'')
 assert.equal((await atSite(origin+'/api/session',family)).status,503)
})
