import {createRequire} from 'node:module'
import {tmpdir} from 'node:os'
import {mkdtempSync,readFileSync,rmSync,rmdirSync} from 'node:fs'
import {join} from 'node:path'
import assert from 'node:assert/strict'
import {startServer} from './sky93-stage/server.mjs'
import {createShare} from './sky93-stage/lib/share.mjs'
const {chromium}=createRequire(import.meta.url)('playwright')
const dir=mkdtempSync(join(tmpdir(),'sky93-demo-'))
const service=await startServer({share:createShare({dir}),port:17856,adminPort:17857,dataDir:dir,host:'127.0.0.1',publicOrigin:''})
const browser=await chromium.launch({channel:'msedge',headless:true})
const opts={viewport:{width:1360,height:860}}
let stage='open',errors=0
try{
 const admin=await browser.newPage(opts)
 admin.setDefaultTimeout(9000)
 admin.on('pageerror',()=>errors++)
 await admin.goto(service.adminURL)
 await admin.fill('#adminKey',readFileSync(join(dir,'admin-key.txt'),'utf8').trim())
 await admin.click('#loginForm button')
 await admin.waitForSelector('#quickIssue')
 await admin.screenshot({path:'work/sky93-dashboard.png'})
 const getState=()=>admin.evaluate(async()=>await (await fetch('/api/admin/state')).json())
 stage='模拟发码返回丢失'
 let created=0
 await admin.route('**/api/admin/create',async route=>{
   if(++created===1){await route.fetch();await route.abort('connectionfailed')}
   else await route.continue()
 })
 await admin.click('#quickIssue')
 await admin.waitForSelector('.result code')
 const code=await admin.innerText('.result code')
 assert.ok(created===2&&/^[A-Z2-9-]{19}$/.test(code))
 const before=await getState()
 assert.ok(before.codes.length===1&&before.codes[0].status==='unused'&&before.codes[0].modules.length===42)
 assert.ok(!before.url&&before.share.configured===false)
 console.log('断开首次发码响应后恢复。两次请求只生成一枚 42 项游戏的待领码。')
 stage='检测本机功能并保留邀请码'
 for(let i=0;i<2;i++){
   await admin.click('#revealStartShare')
   await admin.waitForFunction(()=>document.querySelector('#revealHint')?.innerText.includes('本机入口已验证')&&!document.querySelector('#revealStartShare').disabled)
   assert.ok((await admin.innerText('.result code'))===code)
   assert.equal((await getState()).codes.length,1)
 }
 assert.ok(!(await admin.isVisible('#saveQR'))&&!(await admin.isVisible('#copyUrl')))
 console.log('重新检测两次保留原码，无公网时不显示分享网址和二维码。')
 stage='预演自动填码'
 const p=admin.context().waitForEvent('page')
 await admin.click('#revealPreview')
 const page=await p
 page.setDefaultTimeout(12000)
 await page.waitForURL(service.url+'/preview')
 await page.waitForFunction(()=>document.querySelector('#code')?.value.length===19)
 assert.ok(await page.evaluate(()=>!window.opener&&!document.referrer))
 assert.ok(await page.inputValue('#code')===code)
 assert.ok(!(await page.isChecked('#consent')))
 const unused=await getState()
 assert.ok(unused.codes[0].expiresAt===null&&!JSON.stringify(unused).includes(code))
 assert.equal(await page.evaluate(async()=> (await fetch('/api/local-preview',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'})).status),410)
 assert.ok(!(await page.evaluate(()=>JSON.stringify([location.href,localStorage,sessionStorage,document.cookie]))).includes(code))
 console.log('预演只填一次，网址、浏览器存储和邀请列表不含明码，不自动同意或开始计时。')
 stage='领取并建档'
 await page.check('#consent')
 await page.click('#enter')
 await page.waitForSelector('[data-do="setup"]')
 const after=await getState()
 assert.ok(after.codes.length===1&&after.codes[0].status==='active'&&Math.abs(after.codes[0].expiresAt-Date.now()-86400000)<15000)
 console.log('确认后进入真实游戏设置页，24 小时从兑换开始。')
 assert.equal(errors,0)
}catch(e){
 console.log('失败环节',stage,e.name)
 console.log(String(e.stack).split('\n').filter(x=>x.includes('sky93-invite-check.mjs:')))
 process.exitCode=1
}finally{
 await browser.close();await service.close()
 for(const name of ['admin-key.txt','families.sqlite','families.sqlite-shm','families.sqlite-wal'])rmSync(join(dir,name),{force:true})
 rmdirSync(dir)
}
