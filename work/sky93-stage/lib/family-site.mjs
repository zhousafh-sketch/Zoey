// Single-instance hosted game site. No filesystem, operator or administrative API.
// Pending items only represent a game entitlement, logout, or a category rating.
import {randomUUID,timingSafeEqual} from 'node:crypto'
import {ApiError,check,digest,fields,token} from './store.mjs'

export function familySite(binding,clock=Date.now){
  if(!/^[\w-]{43}$/.test(binding))throw Error('请先在托管平台的私有配置中绑定本机工作台。')
  const auth=Buffer.from(digest('Bearer '+binding))
  const pending=new Map()
  let until=0,instance='',wake
  const ready=()=>until>clock()
  function close(){
    instance='';until=0;wake?.()
    for(const x of pending.values())x.finish(new ApiError(503,'本次分享已结束。'))
  }
  function ask(type,hash,extra={}){
    check(ready(),'本次分享已结束。',503)
    check(pending.size<40,'同时连接较多，请稍后重试。',429)
    const id=randomUUID()
    return new Promise((resolve,reject)=>{
      function finish(error,data){
        pending.delete(id)
        clearTimeout(timer)
        if(error)reject(error);else resolve(data)
      }
      const timer=setTimeout(()=>finish(new ApiError(503,'工作台暂时离线，请稍后重试。')),8500)
      pending.set(id,{request:{id,type,hash,...extra},finish})
      wake?.()
    })
  }
  function hashOf(credential){
    check(credential,'请使用有效邀请码登录。',401)
    return digest(credential)
  }
  return {
    ready,close,health:()=>({ok:true,scope:'sky-family-93',instance:ready()?instance:''}),
    verify(header){
      check(timingSafeEqual(auth,Buffer.from(digest(header||''))),'未授权。',401)
    },
    async sync(data){
      fields(data,['instance','mode','replies'])
      check(typeof data.instance==='string'&&/^[0-9a-f-]{36}$/.test(data.instance))
      if(data.mode==='close'){
        if(instance===data.instance)close()
        return {ok:true}
      }
      check(['open','poll'].includes(data.mode))
      if(!ready())close()
      check(!instance||instance===data.instance,'当前站点已绑定其他分享。',409)
      check(Array.isArray(data.replies)&&data.replies.length<=5)
      instance=data.instance;until=clock()+14000
      for(const result of data.replies){
        const item=pending.get(result.id)
        if(!item)continue
        if(result.status===200)item.finish(null,result.data)
        else item.finish(new ApiError([400,401,403,409,429].includes(result.status)?result.status:503,String(result.message||'请重新连接。').slice(0,90)))
      }
      if(data.mode==='poll'&&!pending.size&&!wake){
        await new Promise(resolve=>{
          const timer=setTimeout(()=>wake?.(),2600)
          wake=()=>{clearTimeout(timer);wake=null;resolve()}
        })
      }
      return {instance,requests:[...pending.values()].slice(0,5).map(x=>x.request)}
    },
    session(credential){return ask('session',hashOf(credential))},
    async redeem(input){
      fields(input,['code','consent'])
      check(input.consent===true,'请监护人阅读并确认试用说明。')
      check(typeof input.code==='string'&&input.code.length<=64,'请输入邀请码。')
      const raw=input.code.toUpperCase().replace(/[-\s]/g,'')
      check(/^[A-HJ-NP-Z2-9]{16}$/.test(raw),'请核对 16 位邀请码。')
      const credential=token()
      const data=await ask('redeem',digest(credential),{codeHash:digest(raw)})
      return {credential,data}
    },
    logout(credential){return ask('logout',hashOf(credential))},
    feedback(credential,data){
      fields(data,['rating','topic'])
      check(Number.isInteger(data.rating)&&data.rating>=1&&data.rating<=5&&['ease','fun','content','issue','other'].includes(data.topic))
      return ask('feedback',hashOf(credential),data)
    }
  }
}
