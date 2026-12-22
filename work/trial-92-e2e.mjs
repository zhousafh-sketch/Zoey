import {startServer} from '../outputs/SkyIsles-Trial/server.mjs'
import {createRequire} from 'node:module'
import {tmpdir} from 'node:os'
import {mkdtempSync,readFileSync,rmSync} from 'node:fs'
import {join} from 'node:path'
import assert from 'node:assert/strict'
const {chromium}=createRequire(import.meta.url)('playwright')
const DAY=86400000
const dir=mkdtempSync(join(tmpdir(),'sky-92-browser-'))
let shift=0
const service=await startServer({port:0,adminPort:0,dataDir:dir,host:'127.0.0.1',publicOrigin:'',clock:()=>Date.now()+shift})
const password=readFileSync(join(dir,'admin-key.txt'),'utf8').trim()
let browser
try{
 for(const [channel,width,height] of [['msedge',1366,820],['chrome',390,844]]){
  browser=await chromium.launch({channel,headless:true})
  const admin=await browser.newPage({viewport:{width:1366,height:880}})
  const family=await browser.newPage({viewport:{width,height},hasTouch:width<500,isMobile:width<500})
  const errors=[]
  for(const p of [admin,family]){
    p.setDefaultTimeout(6000)
    p.on('pageerror',err=>errors.push(err.message))
    p.on('console',m=>{if(m.type()==='error'&&!m.text().includes('401 (Unauthorized)'))errors.push(m.text().slice(0,130))})
  }
  const click=async s=>{await family.locator(s).first()[width<500?'tap':'click']()}
  const act=k=>click('[data-do="'+k+'"]')
  const layout=async (p,tag)=>{
   await p.waitForTimeout(180)
   const [actual,scroll]=await p.evaluate(()=>[innerWidth,document.documentElement.scrollWidth])
   await p.screenshot({path:'../sky92-'+tag+'-'+width+'.png',fullPage:true})
   assert.ok(scroll<=actual+1,tag+' overflow '+scroll+'/'+actual)
  }
  async function login(){
   await admin.goto(service.adminURL)
   await admin.fill('#adminKey',password)
   await admin.click('#loginForm button')
   await admin.waitForSelector('#issue')
  }
  const pin=async()=>{await family.fill('#secret','2837');await click('#verify')}
  const profileName='试航'+width
  try{
   await login()
   await admin.click('#issue')
   await admin.fill('#label',profileName)
   assert.match(await admin.innerText('#body'),/24 小时/)
   await admin.click('#confirm')
   const code=await admin.locator('code').first().innerText()
   await admin.click('#confirm')
   await family.goto(service.url)
   await family.waitForSelector('#enter:enabled')
   await layout(family,'landing')
   await family.fill('#code',code)
   await family.check('#consent')
   await click('#enter')
   await family.waitForSelector('[data-do="setup"]')
   await act('setup');await family.check('#guardian');await act('enrol')
   await family.fill('#repeat','2837');await pin()
   await family.fill('#nick',profileName);await act('commit:0')
   await family.waitForSelector('.daily')
   const session=async()=>family.evaluate(async()=>await (await fetch('/api/session')).json())
   const first=await session()
   assert.equal(first.tier,'trial');assert.equal(first.modules.length,42);assert.equal(first.canExport,false)
   assert.ok(Math.abs(first.expiresAt-Date.now()-shift-DAY)<10000)
   await act('go:4');await pin()
   await family.waitForSelector('.trialCard');assert.ok((await family.innerText('.trialCard')).includes(first.id.slice(-8)))
   await act('standardInfo');await family.waitForSelector('#dlgtitle');await act('back')
   await act('go:0')
   shift=first.expiresAt-Date.now()-5800
   await family.reload()
   await family.waitForSelector('.daily')
   await act('hub:classic');await act('shelf9:all')
   assert.equal(await family.locator('[data-do^="entry:"]').count(),42)
   await act('entry:17');await click('#eyeStart')
   await family.waitForSelector('#arena svg.art9')
   console.log(channel,width,'trial active, 42 games, started advanced game')
   await family.waitForSelector('#expiredTitle',{timeout:8500})
   await family.waitForTimeout(120)
   assert.equal(await family.locator('#arena').count(),0)
   await layout(family,'expired')
   const expired=await session()
   assert.equal(expired.tier,'expired');assert.deepEqual(expired.modules,[])
   await family.reload()
   await family.waitForSelector('#expiredTitle')
   await act('go:3');await pin()
   await family.waitForSelector('tbody')
   assert.match(await family.innerText('main'),/授权变更/)
   assert.equal(await family.locator('[data-do="csv"],[data-do="paper9"],[data-do^="entry:"]').count(),0)
   await act('go:0')
   await login()
   await admin.fill('#query','#'+first.id.slice(-8))
   await admin.click('.activate')
   assert.equal(await admin.locator('.modules input:checked').count(),10)
   await layout(admin,'activate')
   await admin.check('#paidConfirmed')
   await admin.click('#confirm')
   await admin.waitForSelector('.chip.standard')
   await layout(admin,'admin')
   await act('authcheck')
   await family.waitForSelector('.daily')
   assert.ok((await family.innerText('.daily')).includes(profileName))
   const paid=await session()
   assert.equal(paid.tier,'standard');assert.equal(paid.id,first.id)
   assert.equal(paid.canExport,false);assert.equal(paid.modules.length,10)
   await family.reload();await family.waitForSelector('.daily')
   await act('go:4');await pin();await family.waitForSelector('.trialCard')
   assert.match(await family.innerText('.trialCard'),/标准版已开通/)
   await layout(family,'standard')
   await act('go:3');await family.waitForSelector('tbody')
   assert.match(await family.innerText('main'),/授权变更/)
   assert.equal(await family.locator('[data-do="csv"],[data-do="paper9"],[data-do="span9:30"],[data-do="span9:90"]').count(),0)
   await act('go:0');await act('hub:classic');await act('shelf9:all')
   assert.equal(await family.locator('[data-do^="entry:"]').count(),10)
   assert.equal(await family.locator('[data-do="entry:17"]').count(),0)
   await act('entry:6');await click('#eyeStart');await family.waitForSelector('#arena')
   await act('pause');await act('quit')
   console.log(channel,width,'expiry during play, locked on refresh, PIN report, verified standard, tested game. Browser errors',errors)
   assert.deepEqual(errors,[])
  }catch(e){console.log('failed at',family.url(),errors);console.log((await family.locator('body').innerText()).slice(-240));throw e}
  finally{await browser.close();browser=null}
 }
}finally{
 await browser?.close()
 await service.close()
 rmSync(dir,{recursive:true,force:true})
}
