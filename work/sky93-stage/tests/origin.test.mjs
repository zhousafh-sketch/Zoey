import test from 'node:test'
import {strict as assert} from 'node:assert'
import {request} from 'node:http'
import {mkdtempSync,readFileSync,rmSync} from 'node:fs'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
import {startServer} from '../server.mjs'
test('HTTPS 反向代理入口校验、管理隔离和授权题目',async t=>{
 const dataDir=mkdtempSync(join(tmpdir(),'sky-host-')),host='sky.example.invalid'
 const app=await startServer({port:0,adminPort:0,dataDir,publicOrigin:'https://'+host,host:'127.0.0.1'})
 t.after(async()=>{await app.close();rmSync(dataDir,{recursive:true,force:true})})
 function post(path,data,isAdmin=false,origin,session=''){
  const name=isAdmin?'127.0.0.1:'+app.adminPort:host
  const port=isAdmin?app.adminPort:app.port
  return new Promise((resolve,reject)=>{
   const headers={Host:name,Origin:origin||(isAdmin?app.adminURL:'https://'+host),'Content-Type':'application/json',cookie:session}
   const q=request({hostname:'127.0.0.1',port,path,method:data?'POST':'GET',headers},res=>{
    let s='';res.on('data',b=>s+=b);res.on('end',()=>resolve({status:res.statusCode,item:JSON.parse(s),cookie:res.headers['set-cookie']?.[0]}))
   });q.on('error',reject);q.end(data?JSON.stringify(data):undefined)
  })
 }
 const operator=(await post('/api/admin/login',{key:readFileSync(join(dataDir,'admin-key.txt'),'utf8').trim()},true)).cookie.split(';')[0]
 const batch=await post('/api/admin/create',{count:1,modules:[4,17],days:1,canExport:false,label:''},true,null,operator)
 assert.equal(batch.status,200)
 const redeem={code:batch.item.created[0].code,consent:true}
 assert.equal((await post('/api/redeem',redeem,false,'https://other.example.invalid')).status,403)
 const response=await post('/api/redeem',redeem)
 assert.equal(response.status,200)
 assert.ok(response.cookie.includes('; Secure'))
 const client=response.cookie.split(';')[0]
 assert.equal((await post('/api/tasks?i=17&d=1&seed=1',null,false,null,client)).item.questions.length,4)
 assert.equal((await post('/api/tasks?i=18&d=1&seed=1',null,false,null,client)).status,403)
 assert.equal((await post('/api/admin/state',null,false,null,client)).status,404)
 const upgrade={id:response.item.id,modules:[4],confirmed:true}
 assert.equal((await post('/api/admin/standard',upgrade,false,null,client)).status,404)
 assert.equal((await post('/api/admin/standard',upgrade,true,'https://'+host,operator)).status,403)
 assert.equal((await post('/api/admin/standard',upgrade,true,null,operator)).status,200)
 assert.equal((await post('/api/session',null,false,null,client)).item.tier,'standard')
 assert.equal((await post('/api/tasks?i=17&d=1&seed=1',null,false,null,client)).status,403)
 assert.equal((await post('/api/admin/state',null,true,null,operator)).item.url,'https://'+host+'/')
})
