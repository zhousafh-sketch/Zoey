// The operator runs locally. Only an explicitly paired, HTTPS family site can
// request the four defined trial actions. No operator credentials leave the PC.
import {randomUUID} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import {ApiError,check,fields} from './store.mjs'

export function readSite(dir){
  let raw
  try {raw=readFileSync(join(dir,'family-site.json'),'utf8')} catch(e){
    if(e.code==='ENOENT')return null
    throw e
  }
  const data=JSON.parse(raw.replace(/^\uFEFF/,''))
  const url=new URL(data.origin)
  if(url.protocol!=='https:'||url.username||url.password||url.port||url.href!==url.origin+'/'||
    !/^[a-z0-9.-]+\.[a-z]{2,24}$/.test(url.hostname)||!/^[-_a-zA-Z0-9]{43}$/.test(data.binding))throw Error('site')
  return {origin:url.origin,binding:data.binding}
}

function answer(store,item){
  const id=item?.id
  try{
    check(typeof id==='string'&&/^[0-9a-f-]{36}$/.test(id))
    fields(item,['id','type','hash','codeHash','rating','topic'])
    check(typeof item.hash==='string'&&/^[0-9a-f]{64}$/.test(item.hash))
    let data
    switch(item.type){
      case 'redeem':
        check(typeof item.codeHash==='string'&&/^[0-9a-f]{64}$/.test(item.codeHash))
        data=store.redeemHash(item.codeHash,item.hash);break
      case 'session':data=store.sessionHash(item.hash);break
      case 'logout':data=store.logoutHash(item.hash);break
      case 'feedback':data=store.feedbackHash(item.hash,{rating:item.rating,topic:item.topic});break
      default:throw new ApiError(400,'无效的家庭操作。')
    }
    return {id,status:200,data}
  }catch(e){
    return {id,status:e instanceof ApiError?e.status:503,message:e instanceof ApiError?e.message:'工作台暂时离线。'}
  }
}

export function createShare({dir,load=()=>readSite(dir),request=fetch,delays=[3000,10000,30000],clock=Date.now}={}){
  let store,localURL,active=null,timer,cooldown=0
  const noSite='尚无可用的临时网址。可在这台电脑预演，重新检测会检查家庭入口和已配置的测试站点。'
  let state={status:'off',message:noSite,configured:false,retryAt:0,url:''}
  function update(status,message='',retryAt=0){
    state={status,message,configured:!!active?.config,retryAt:Math.max(retryAt,cooldown>clock()?cooldown:0),url:status==='online'?active.config.origin+'/':''}
  }
  async function sync(job,mode,replies=[]){
    const {origin,binding}=job.config
    const signal=mode==='close'?AbortSignal.timeout(1800):AbortSignal.any([job.cancel.signal,AbortSignal.timeout(6200)])
    const res=await request(origin+'/api/trial-sync',{
      method:'POST',redirect:'error',cache:'no-store',signal,
      headers:{Origin:origin,'Content-Type':'application/json',Authorization:'Bearer '+binding},
      body:JSON.stringify({instance:job.id,mode,replies})
    })
    if(!res.ok){
      const err=new Error('station')
      err.status=res.status
      const retry=res.headers.get('retry-after')
      if(retry)err.after=Math.max(0,(/^\d+$/.test(retry)?clock()+Number(retry)*1000:Date.parse(retry))-clock())||0
      throw err
    }
    const raw=await res.text()
    if(raw.length>8192)throw Error('response')
    return JSON.parse(raw)
  }
  async function stop(){
    clearTimeout(timer)
    const job=active;active=null
    update('off',job?.config?'':noSite)
    state.configured=!!job?.config
    if(!job)return
    job.cancel.abort()
    if(job.config&&job.opened&&clock()>=cooldown)await sync(job,'close').catch(()=>{})
  }
  async function connect(job){
    try{
      if(!job.config){
        const health=await request(localURL+'/health',{cache:'no-store',redirect:'error',signal:AbortSignal.any([job.cancel.signal,AbortSignal.timeout(2200)])})
        if(!health.ok||!(await health.json()).ok)throw Error('local')
        if(active!==job)return
        try{job.config=load()}catch{active=null;update('error','本机可用。测试站点配对配置无效，请检查已授权的站点。');return}
        if(!job.config){
          active=null
          update('off','本机入口已验证 · '+new Date(clock()).toLocaleTimeString('zh-CN',{hour12:false})+'。'+noSite)
          return
        }
      }
      const {origin}=job.config
      const initial=await sync(job,'open')
      if(active!==job)return
      if(initial.instance!==job.id)throw Error('binding')
      job.opened=true
      const health=await request(origin+'/health',{cache:'no-store',redirect:'error',signal:AbortSignal.any([job.cancel.signal,AbortSignal.timeout(4500)])})
      const info=await health.json()
      if(!health.ok||info.scope!=='sky-family-93'||info.instance!==job.id)throw Error('health')
      const page=await request(origin+'/',{redirect:'error',cache:'no-store',signal:AbortSignal.any([job.cancel.signal,AbortSignal.timeout(4500)])})
      if(!page.ok||!(await page.text()).includes('id="redeem"'))throw Error('landing')
      if(active!==job)return
      let batch=initial
      update('online')
      while(active===job){
        if(batch.instance!==job.id||!Array.isArray(batch.requests)||batch.requests.length>5)throw Error('invalid')
        const replies=batch.requests.map(item=>{
          if(!job.recent.has(item.id)){
            if(job.recent.size>80)job.recent.delete(job.recent.keys().next().value)
            job.recent.set(item.id,answer(store,item))
          }
          return job.recent.get(item.id)
        })
        batch=await sync(job,'poll',replies)
        if(active===job)job.attempts=0
      }
    }catch(e){
      if(active!==job)return
      const limited=e.status===429
      if(limited)cooldown=clock()+Math.max(e.after||0,60000)
      if(job.attempts>=delays.length||[401,403,409].includes(e.status)){
        const reason=e.status===409?'测试站点已被其他工作台使用。':([401,403].includes(e.status)?'站点未配对，请核对托管配置。':'连接未恢复，自动重试已停止。')
        update('error',reason+' 邀请记录已保留，无需重复发码。')
        if(job.opened&&!limited)await sync(job,'close').catch(()=>{})
        if(active===job)active=null
        return
      }
      const delay=Math.max(delays[job.attempts++],limited?Math.max(e.after||0,60000):e.after||0)
      update('reconnecting',(limited?'站点限流。':'暂时无法连接。')+'将自动重试 '+job.attempts+'/'+delays.length+'，不会重复发码。',clock()+delay)
      timer=setTimeout(()=>{if(active===job){update('starting','正在重新检查连接…');void connect(job)}},delay)
    }
  }
  return {
    bind(db,url){
      store=db;localURL=url
      try{if(load()){state.configured=true;state.message='已配置测试站点，开启后将验证实际家庭网址。'}}
      catch{state.message='本机可用，请核对测试站点配置。'}
    },
    state:()=>({...state}),
    start(){
      if(active||state.retryAt>clock()||cooldown>clock())return
      const job=active={id:randomUUID(),config:null,cancel:new AbortController(),attempts:0,recent:new Map()}
      update('starting','正在检查本机家庭入口和已配置的测试站点…')
      void connect(job)
    },stop
  }
}
