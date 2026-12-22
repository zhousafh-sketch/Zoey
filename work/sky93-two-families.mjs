import {startServer} from './sky93-stage/server.mjs'
import {createRequire} from 'node:module'
import {randomInt} from 'node:crypto'
import {tmpdir} from 'node:os'
import {mkdtempSync,readFileSync,writeFileSync,rmSync,rmdirSync,mkdirSync} from 'node:fs'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'
const {chromium}=createRequire(import.meta.url)('playwright')
const dir=mkdtempSync(join(tmpdir(),'sky93-parallel-'))
const out=fileURLToPath(new URL('./sky93-two-families/',import.meta.url))
mkdirSync(out,{recursive:true})
import {createShare} from './sky93-stage/lib/share.mjs'
const service=await startServer({share:createShare({dir}),port:0,adminPort:0,dataDir:dir,host:'127.0.0.1',publicOrigin:''})
const log=[]
const pass=s=>{console.log(s);log.push('✓ '+s)}
const browsers=[],issues=[]
let stage='启动双浏览器'
const shot=async(p,f)=>p.screenshot({path:join(out,f+'.png'),animations:'disabled'})
const act=(p,key)=>p.locator('[data-do="'+key+'"]').first().click()
const session=async p=>p.evaluate(async()=>await (await fetch('/api/session')).json())
const countOf=async(p,selector)=>p.locator(selector).count()
const separatePin=()=>String(randomInt(1000,10000))
const both=fn=>Promise.all(families.map((p,i)=>fn(p,i)))
const families=[]
const aliases=['蓝莓','小橙子']
const tasks=[17,18]
const taskNames=['森林影子','脚印转弯']
const names=['A','B']
const pins=[separatePin(),separatePin()]
while(pins[0]===pins[1])pins[1]=separatePin()
const opts={viewport:{width:1366,height:828}}
function observe(p){
  p.setDefaultTimeout(9000)
  p.on('pageerror',()=>issues.push('页面脚本异常'))
  p.on('console',m=>{if(m.type()==='error'&&!/401 \(Unauthorized\)|403 \(Forbidden\)/.test(m.text()))issues.push('控制台异常')})
  return p
}
try {
  for(const channel of ['msedge','chrome'])browsers.push(await chromium.launch({channel,headless:true}))
  const admin=observe(await browsers[0].newPage(opts))
  for(const browser of browsers)families.push(observe(await (await browser.newContext(opts)).newPage()))
  const [a,b]=families
  stage='管理端登录和生成两枚邀请码'
  await admin.goto(service.adminURL)
  await admin.fill('#adminKey',readFileSync(join(dir,'admin-key.txt'),'utf8').trim())
  await admin.click('#loginForm button')
  await admin.click('#issue')
  await admin.fill('#label','双人回归')
  await admin.fill('#amount','2')
  await admin.click('#confirm')
  await admin.waitForSelector('#body .results code')
  const codes=await admin.locator('#body .results code').allTextContents()
  assert.ok(codes.length===2&&codes[0]!==codes[1]&&codes.every(x=>/^[A-HJ-NP-Z2-9]{4}(-[A-HJ-NP-Z2-9]{4}){3}$/.test(x)))
  await admin.click('#confirm')
  pass('在管理台生成两枚不同的 16 位家庭邀请码')
  stage='两个浏览器在同一网址输入邀请码、勾选监护人确认并首次领取'
  const redeem=async(p,code)=>{
   await p.goto(service.url)
   await p.waitForSelector('#enter:enabled')
   await p.fill('#code',code)
   await p.check('#consent')
   const wait=p.waitForResponse(r=>r.url().endsWith('/api/redeem'))
   await p.click('#enter')
   return (await wait).status()
  }
  const statuses=await both((p,i)=>redeem(p,codes[i]))
  assert.ok(statuses.every(n=>n===200))
  await both(p=>p.waitForSelector('[data-do="setup"]'))
  const grants=await both(session)
  assert.ok(grants[0].id!==grants[1].id&&grants.every(x=>x.tier==='trial'&&x.modules.length===42&&Math.abs(x.expiresAt-x.serverTime-86400000)<20000))
  assert.ok(a.url()===b.url()&&a.url()===service.url+'/game.html')
  pass('Edge、Chrome 在同一网址同时完成兑换，分别获得不同的 24 小时体验资格和 42 项游戏')
  stage='第三个独立浏览器重复领取已使用的邀请码'
  const dup=observe(await browsers[1].newPage(opts))
  assert.equal(await redeem(dup,codes[0]),403)
  await dup.getByText(/邀请码无效、已领取或已撤销/).first().waitFor()
  assert.ok((await session(dup)).error)
  await dup.close()
  pass('第三个独立浏览器环境尝试重复领取甲的邀请码，网页提示已领取或失效，未取得登录资格')
  stage='两个家庭并行设置家长 PIN、昵称、年龄、伙伴'
  await both(async (p,i)=>{
   await act(p,'setup');await p.check('#guardian');await act(p,'enrol')
   await p.fill('#repeat',pins[i]);await p.fill('#secret',pins[i]);await p.click('#verify')
   await p.fill('#nick',aliases[i])
   await p.selectOption('#age',String(i+1))
   await p.locator('input[name=pet]').nth(i).check()
   await act(p,'commit:0')
   await p.waitForSelector('.daily')
   assert.ok((await p.innerText('.daily')).includes(aliases[i]))
   await shot(p,names[i]+'-home')
  })
  pass('两户使用独立的 PIN、昵称、年龄段和搭档建档')
  stage='两个家庭同一时间运行不同的游戏'
  await both(async (p,i)=>{
    await act(p,'hub:classic');await act(p,'shelf9:all')
    assert.equal(await countOf(p,'[data-do^="entry:"]'),42)
    await act(p,'entry:'+tasks[i])
    await p.click('#eyeStart')
    await p.waitForSelector('#arena svg.art9')
  })
  const playing=async(p,i)=>{
    assert.ok(await p.isVisible('#arena'))
    assert.ok((await p.innerText('.gamebar')).includes(taskNames[i]))
  }
  await both(playing)
  await both((p,i)=>shot(p,names[i]+'-game'))
  await both(playing)
  pass('两个独立窗口在同一时段分别运行「森林影子」和「脚印转弯」，均已正常获取题目')
  stage='并行完成两个游戏并分别保存'
  for(let round=0;round<4;round++){
    if(round===0)await both(playing)
    await both(async(p,i)=>{
      await p.waitForTimeout(720+i*220)
      await p.locator('[data-play9="'+(i+round)%2+'"]').click()
      await p.waitForTimeout(350)
      await p.locator('[data-play9=next]').click()
    })
  }
  await both(async(p,i)=>{
    await p.getByText('关卡完成',{exact:true}).waitFor()
    assert.ok((await p.innerText('#overlay')).includes(taskNames[i]))
    await shot(p,names[i]+'-result')
    await p.locator('#overlay [data-do="go:0"]').click()
  })
  pass('每户实际回答 4 题并完成一局，收到各自的完成记录')
  stage='刷新两户页面，互换 PIN 检查，然后用正确 PIN 查报告'
  const accessReport=async(p,i)=>{
   await p.reload()
   await p.waitForSelector('.daily')
   const daily=await p.innerText('.daily')
   assert.ok(daily.includes(aliases[i])&&!daily.includes(aliases[1-i]))
   await act(p,'go:3')
   await p.fill('#secret',pins[1-i]);await p.click('#verify')
   await p.getByText('PIN 不正确',{exact:true}).waitFor()
   await p.fill('#secret',pins[i]);await p.click('#verify')
   await p.waitForSelector('tbody')
   const rows=await p.locator('section').filter({has:p.getByRole('heading',{name:'活动明细',exact:true})}).locator('tbody tr').allTextContents()
   assert.ok(rows.length===1&&rows[0].includes(taskNames[i])&&!rows[0].includes(taskNames[1-i])&&rows[0].includes('完成'))
   await p.locator('#toast:empty').waitFor({state:'attached'})
   await p.screenshot({path:join(out,names[i]+'-report.png'),fullPage:true,animations:'disabled'})
   await act(p,'go:0')
   const keys=await p.evaluate(()=>Object.keys(localStorage).filter(x=>x.startsWith('skyisles.trial.v1.')))
   assert.ok(keys.length===1&&keys[0].endsWith(grants[i].id))
  }
  await both(accessReport)
  pass('刷新后昵称、档案与对局仍然独立。对方 PIN 被拒，各自 PIN 可查阅报告，报告仅有各自一条完成记录')
  stage='只为临时测试家庭甲模拟开通标准版'
  await admin.click('#refresh')
  await admin.fill('#query','#'+grants[0].id.slice(-8))
  await admin.click('.activate')
  await admin.check('#paidConfirmed');await admin.click('#confirm')
  await admin.waitForSelector('.chip.standard')
  await both(async (p,i)=>{
    await p.reload()
    await p.waitForSelector('.daily')
    const current=await session(p)
    assert.ok(current.tier===(i?'trial':'standard')&&current.id===grants[i].id&&current.modules.length===(i?42:10))
    if(i)assert.equal(grants[i].expiresAt,current.expiresAt)
    await act(p,'hub:classic');await act(p,'shelf9:all')
    assert.equal(await countOf(p,'[data-do^="entry:"]'),i?42:10)
    await shot(p,names[i]+'-rights')
    await act(p,'go:0')
  })
  pass('管理台只给临时测试甲开通标准版后，甲可选 10 项，乙仍可选 42 项且体验到期时间未变')
  stage='检测同一浏览器第二个标签页'
  const other=observe(await b.context().newPage())
  await other.goto(service.url)
  await other.waitForSelector('#alert:not(:empty)')
  assert.ok((await session(other)).id===grants[1].id)
  assert.ok((await other.innerText('#alert')).includes('只读'))
  await other.close()
  pass('同一浏览器配置的第二个标签页沿用乙的登录，被写入锁切换为只读，无法并行作为第三个家庭')
  assert.equal(issues.length,0)
  pass('未出现脚本异常或非预期控制台错误')
  writeFileSync(join(out,'验收结果.txt'),['星屿飞行社 9.3 · 同网址两户浏览器验收','',new Date().toLocaleString('zh-CN'), '使用现有工作台源码和独立临时库，未操作正式家庭数据或收款。','',...log,'','A 为 Edge 中的测试档案蓝莓，B 为 Chrome 中的测试档案小橙子。截图仅为软件功能测试，不能反映儿童视力或治疗效果。','本次实测同时使用两户，不代表已验证大规模并发或公网访问。'].join('\n'),'utf8')
}catch(e){
  console.error('失败环节：'+stage,'异常类型：'+e.name,'非预期事件数：'+issues.length)
  console.error(String(e.stack).split('\n').filter(line=>/at .*sky93-two-families\.mjs:\d+/.test(line)).join('\n'))
  process.exitCode=1
}finally{
  for(const browser of browsers)await browser.close()
  await service.close()
  for(const item of ['admin-key.txt','families.sqlite','families.sqlite-shm','families.sqlite-wal'])rmSync(join(dir,item),{force:true})
  rmdirSync(dir)
}

