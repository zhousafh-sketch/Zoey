
'use strict';
const $=id=>document.getElementById(id);
const words={unused:'待领取',active:'体验中',expired:'已到期',standard:'标准版',revoked:'已撤销'};
const topics={ease:'操作体验',fun:'趣味性',content:'游戏内容',issue:'使用问题',other:'其他'};
const names='海底寻宝 森林萤火虫 星际飞行 追光赛车 奇妙画笔 方向侦探 兔兔点心铺 化石翻翻岛 星港补给线 光轨反弹 旋转信标 星图回声 珊瑚密码 森林影子 脚印转弯 机器人快递 太空船检票 折叠地图 消失的宝物 猫咪眨眼 书页寻字 云端积木 星际换轨 小树枝比一比 森林排队日 动物天平 折纸小侦探 星空望远镜 灯塔报时 船长日历 罗盘航向 海湾图例 潮汐观测站 图形分拣站 变形实验室 拼片剪影 矩阵密码 线索小侦探 星灯记忆 气球列队 点亮九宫格 星港滑块'.split(' ');
const groups=[['热身与经典',4,10],['分龄世界',10,15],['新航线',15,17],['动物与冒险',17,22],['云端工坊',22,27],['空间观察',27,32],['海港日志',32,37],['推理实验室',37,42],['动手解谜',42,46]];
const all=names.map((_,i)=>i+4);
const basic=all.filter(i=>i<=13);
let state=null,page=1,view='list',siteURL='',shareable=false,modal=null,busy=false,request=0;
let shareTimer=0,shareVersion=0,shareBusy=false,qrURL='',retryTimer=0;
const fmt=n=>n?new Intl.DateTimeFormat('zh-CN',{dateStyle:'short',timeStyle:'short',hour12:false}).format(n):'未开始';
const shortId=x=>String(x.id).slice(-8);
const label=x=>x.label||'未命名';
const el=(tag,cls,...children)=>{const x=document.createElement(tag);if(cls)x.className=cls;x.append(...children);return x};
const btn=(text,call,cls='')=>{const b=el('button',cls,text);b.type='button';b.addEventListener('click',call);return b};
function icon(id){
 const s=document.createElementNS('http://www.w3.org/2000/svg','svg'),u=document.createElementNS(s.namespaceURI,'use');
 s.setAttribute('aria-hidden','true');u.setAttribute('href','#i-'+id);s.append(u);return s
}
const flash=msg=>{const t=$($('dialog').open?'dialogToast':'toast');t.textContent=msg;t.hidden=false;clearTimeout(t.timer);t.timer=setTimeout(()=>t.hidden=true,2300)};
async function copy(text){
 try{await navigator.clipboard.writeText(text);flash('已复制，请妥善保管')}catch{
  const x=el('textarea');x.readOnly=true;x.rows=4;x.value=text;x.setAttribute('aria-label','请手动复制');
  const root=$('dialog').open?$('body'):$('endpoint');root.querySelector('textarea')?.remove();root.append(x);x.focus();x.select();flash('请手动复制选中的文字');x.onblur=()=>x.remove();
 }
}
function close(){
 if($('dialog').open)$('dialog').close();
 $('body').replaceChildren();$('dialogError').textContent='';$('dialogToast').hidden=true;modal=null
}
function login(msg=''){
 request++;state=null;close();page=1;view='list';siteURL='';shareable=false;
 clearTimeout(shareTimer);shareVersion++;shareBusy=false;renderShare({status:'off'});
 for(const id of ['stats','records','feedback'])$(id).replaceChildren();
 $('query').value='';$('status').value='all';$('adminKey').value='';
 $('dashboard').hidden=$('tools').hidden=$('loading').hidden=true;$('login').hidden=false;
 $('loginError').textContent=msg;$('adminKey').focus()
}
async function api(route,data,requestKey=''){
 const opts={method:data?'POST':'GET',cache:'no-store',credentials:'same-origin',signal:AbortSignal.timeout(15000)};
 if(data){opts.headers={'Content-Type':'application/json'};opts.body=JSON.stringify(data)}
 if(requestKey)opts.headers['Idempotency-Key']=requestKey;
 let res,reply;
 try{
  res=await fetch('/api/admin/'+route,opts);reply=await res.json()
 }catch{const e=Error('管理服务未响应。请确认本机服务正在运行，并刷新核对记录。');e.network=true;throw e}
 if(!res.ok){
  if(res.status===401&&route!=='login')login(state?'本次管理会话已结束，请重新登录。':'');
  throw Error(reply.error||'操作失败，请刷新重试')
 }
 return reply
}
const shareLabels={
 off:['未开启','请先确认远程入口已连接，再发送邀请。管理台仅限本机访问。'],
 starting:['连接中','正在检查远程入口是否可用，请稍候。'],
 online:['已连接','复制网址或保存二维码发给朋友，再单独发送邀请码。二维码只含网址。'],
 reconnecting:['正在重连','暂时无法确认连接，请等待恢复后再发邀请。'],
 error:['未能连接','请检查网络连接后再试。'],
 unknown:['状态未知','暂时无法联系本机服务。请确认工作台正在运行。']
};
const noSiteText='本机可用，暂未分配外网地址。重新检测只检查家庭入口和已配置站点，不会重复发码。';
function publicEntry(raw){
 try{
  const u=new URL(raw);
  if(u.protocol!=='https:'||u.username||u.password||u.href!==u.origin+'/'||
     !u.hostname.includes('.')||/^[\d.]+$|\.(?:localhost|local|internal|test|invalid)$/.test(u.hostname))return '';
  return u.href
 }catch{return ''}
}
// Only the public root URL goes into the locally rendered PNG. The invitation is separate.
function paintQR(url){
 if(qrURL===url)return;
 const canvas=$('entryQR');
 qrURL='';canvas.width=canvas.height=0;
 if(!url)return;
 try{
  const qr=qrcode(0,'M');qr.addData(url);qr.make();
  const size=qr.getModuleCount(),unit=14;
  canvas.width=canvas.height=(size+8)*unit;
  const ctx=canvas.getContext('2d');
  ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.fillStyle='#102746';
  for(let y=0;y<size;y++)for(let x=0;x<size;x++)if(qr.isDark(y,x))ctx.fillRect((x+4)*unit,(y+4)*unit,unit,unit);
  qrURL=url
 }catch{flash('二维码生成失败，仍可复制网址。')}
}
function retrySeconds(share){
 return Number.isFinite(share?.retryAt)?Math.max(0,Math.ceil((share.retryAt-Date.now())/1000)):0
}
function showRetryControls(status,share){
 clearTimeout(retryTimer);
 const seconds=retrySeconds(share);
 const message=seconds?((seconds>=60?Math.floor(seconds/60)+' 分 ':'')+(seconds%60)+' 秒后可重试'):'';
 const pending=shareBusy||['starting','reconnecting'].includes(status);
 const caption=status==='unknown'?'重新检查状态':status==='error'?'重试连接':status==='off'?(share.configured===false?'重新检测':'开启临时分享'):'连接中…';
 for(const [id,timer] of [['startShare','retryCountdown'],['revealStartShare','revealCountdown']]){
  const b=$(id),time=$(timer);if(!b||!time)continue;
  b.hidden=status==='online'||(id==='startShare'&&pending);
  b.disabled=pending||seconds>0;
  (b.querySelector('span')||b).textContent=caption;
  time.hidden=!seconds||status==='online';time.textContent=message
 }
 if(state&&seconds&&status!=='online')retryTimer=setTimeout(()=>showRetryControls(status,share),Math.min(1000,Math.max(50,share.retryAt-Date.now())))
}
function renderShare(share={}){
 const candidate=share.status==='online'?publicEntry(share.url):'';
 const status=Object.hasOwn(shareLabels,share.status)&&(share.status!=='online'||candidate)?share.status:'unknown';
 const [baseLabel,tip]=shareLabels[status];
 const unconfigured=status==='off'&&share.configured===false;
 const label=unconfigured?'仅限本机':baseLabel;
 $('shareHint').hidden=unconfigured;
 const info=share.message&&['off','starting','reconnecting','error'].includes(status)?share.message:unconfigured?noSiteText:tip;
 siteURL=candidate;shareable=!!siteURL;paintQR(siteURL);
 $('endpoint').dataset.status=status;
 if($('originStatus').textContent!==label)$('originStatus').textContent=label;
 if($('originText').textContent!==info)$('originText').textContent=info;
 const link=$('familyPage');link.hidden=!shareable;
 if(link.textContent!==siteURL){
  link.textContent=siteURL;link.removeAttribute('href');if(siteURL)link.href=siteURL
 }
 $('qrBox').hidden=$('saveQR').hidden=!qrURL;$('copyUrl').hidden=!shareable;
 $('localOnly').hidden=shareable||unconfigured;
 $('stopShare').hidden=['off','error'].includes(status);
 $('stopShare').disabled=shareBusy;
 $('stopShare').textContent=status==='starting'?'取消连接':'停止分享';
 // An open result dialog may contain one-time codes. Update controls in place.
 for(const b of $('body').querySelectorAll('[data-share]'))b.hidden=!shareable;
 const tipBox=$('revealHint');
 if(tipBox){
  $('revealOffline').hidden=shareable;
  $('revealLocal').hidden=unconfigured;
  const detail=unconfigured?info:label+'。'+info;
  if(tipBox.textContent!==detail)tipBox.textContent=detail
 }
 showRetryControls(status,share)
}
function updateShare(share){
 clearTimeout(shareTimer);shareVersion++;
 if(!state)return;
 state.share=share;renderShare(share);
 const delay=['starting','reconnecting'].includes(share?.status)?1800:share?.status==='online'?9000:15000;
 shareTimer=setTimeout(pollShare,delay)
}
async function pollShare(){
 if(!state||shareBusy)return;
 if(document.hidden){shareTimer=setTimeout(pollShare,10000);return}
 const version=++shareVersion;
 try{
  const share=await api('share');
  if(state&&version===shareVersion)updateShare(share)
 }catch{if(state&&version===shareVersion)updateShare({status:'unknown'})}
}
async function shareAction(action){
 if(shareBusy||!state)return;
 if(action==='start'){
  if(retrySeconds(state.share))return;
  if($('endpoint').dataset.status==='unknown'){clearTimeout(shareTimer);return pollShare()}
  if(!['off','error'].includes(state.share?.status))return
 }
 clearTimeout(shareTimer);shareBusy=true;shareVersion++;request++;
 state.share=action==='start'?{status:'starting'}:{status:'reconnecting',message:'正在关闭临时入口…'};
 renderShare(state.share);
 try{
  await api('share/'+action,{});
 }catch(e){if(state)flash(e.message)}
 finally{shareBusy=false;await pollShare()}
}
$('startShare').onclick=()=>shareAction('start');
$('stopShare').onclick=()=>{
 if(state?.share?.status==='starting')return shareAction('stop');
 show('停止临时分享？','停止分享',async()=>{close();await shareAction('stop')},true);
 $('body').append(el('p','note warn','停止分享后，所有家庭都无法继续联网，正在游戏的家庭也会受影响。体验期限不会暂停。'),
  el('p','','网址变更后，旧二维码失效，已领取的家庭需换码，原记录无法迁移。'));
 $('cancel').focus()
};
$('saveQR').onclick=()=>{
 if(!shareable||!qrURL||siteURL!==qrURL)return;
 const a=el('a');a.download='星屿家庭入口-'+new URL(qrURL).hostname.split('.')[0]+'.png';
 a.href=$('entryQR').toDataURL('image/png');a.click()
};
function render(){
 const {codes,feedback}=state;
 $('stats').replaceChildren(...[['unused','ticket'],['active','clock'],['expired','shield'],['standard','ok']].map(([k,ic])=>
  el('div','stat',el('small','',words[k]),el('b','',codes.filter(x=>x.status===k).length),el('span',k,icon(ic)))));
 $('lastUpdate').textContent=new Date().toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit'})+' 更新';
 renderList();renderFeedback(feedback);
 for(const b of document.querySelectorAll('[data-view]'))b.setAttribute('aria-pressed',String(b.dataset.view===view));
 $('feedback').hidden=view!=='feedback';$('list').hidden=view!=='list'
}
async function refresh(){
 const seq=++request;
 try{
  const result=await api('state');if(seq!==request)return;
  state=result;$('loading').hidden=$('login').hidden=true;$('dashboard').hidden=$('tools').hidden=false;
  $('notice').textContent='';render();if(!shareBusy)updateShare(state.share)
 }catch(e){
  if(seq!==request)return;
  if(!state)login(e.message);else{$('notice').textContent=e.message;flash('刷新失败，请稍后重试')}
 }
}
$('loginForm').onsubmit=async e=>{
 e.preventDefault();const button=e.target.querySelector('button');if(button.disabled)return;
 button.disabled=true;$('loginError').textContent='';
 const key=$('adminKey').value.trim();$('adminKey').value='';
 try{await api('login',{key});await refresh()}catch(e){$('loginError').textContent=e.message}finally{button.disabled=false}
};
$('logout').onclick=async()=>{try{await api('logout',{});login()}catch(e){login('无法确认会话已注销，请先关闭本页面，再检查服务。')}};
$('copyUrl').onclick=()=>{if(shareable)copy(siteURL)};
$('refresh').onclick=()=>refresh();
const empty=(ic,title,txt)=>el('div','empty',icon(ic),el('h3','',title),el('p','',txt));
function renderList(){
 const filter=$('status').value,q=$('query').value.trim().toLowerCase().replace(/^#/,'');
 const shown=state.codes.filter(x=>(filter==='all'||filter===x.status)&&(label(x)+' '+x.id).toLowerCase().includes(q));
 const count=shown.length;const total=Math.max(1,Math.ceil(count/10));
 page=Math.max(1,Math.min(page,total));
 $('pager').hidden=total<=1;$('previous').disabled=page===1;$('next').disabled=page===total;
 $('pageInfo').textContent=`${page} / ${total}`;$('count').textContent=(filter!=='all'||q?'已筛选 '+count+' 条 · ':'')+'共 '+state.codes.length+' 条';
 const box=$('records');
 if(!count)return box.replaceChildren(state.codes.length?empty('search','未找到相符记录','请更换批次、编号或筛选状态。'):empty('ticket','还没有邀请码','点击「一键邀请 1 家」生成体验码，或选择「自选 / 批量」调整数量与游戏。'));
 const tr=el('tr');for(let s of ['批次 / 编号','状态','游戏与导出','体验期限 / 开通时间','操作'])tr.append(el('th','',s));
 const rows=el('tbody');
 for(const x of shown.slice((page-1)*10,page*10)){
  const ops=el('td');
  if(x.status==='revoked')ops.append(btn('删除记录',()=>eraseInvitation(x),'plain danger'));
  else {
   const actions=el('div','row');
   if(['active','expired'].includes(x.status))actions.append(btn('开通标准版',()=>permissions(x,true),'activate'));
   if(x.status!=='expired')actions.append(btn('调整',()=>permissions(x),'plain'));
   actions.append(btn('换码',()=>confirmChange(x,false),'plain'),btn('撤销',()=>confirmChange(x,true),'plain danger'));
   ops.append(actions)
  }
  const access=x.status==='revoked'?'已停用':x.status==='expired'?'游戏已锁定':x.modules.length+' 项 · '+(x.canExport?'可导出':'无导出');
  const when=x.status==='standard'?'开通于 '+fmt(x.standardAt):x.status==='revoked'?'已撤销':x.expiresAt?'到期于 '+fmt(x.expiresAt):'领取后 24 小时';
  const idCell=el('td','',el('b','',label(x)),el('small','','#'+shortId(x)));idCell.title='创建于 '+fmt(x.createdAt);
  rows.append(el('tr','',idCell,el('td','',el('span','chip '+x.status,words[x.status])),el('td','',access),el('td','',when),ops))
 }
 box.replaceChildren(el('table','',el('thead','',tr),rows))
}
function renderFeedback(items){
 const root=$('feedback');if(!items.length)return root.replaceChildren(empty('ticket','还没有家庭反馈','家庭提交评分后，这里会显示评分、主题和时间。'));
 const bar=el('div','feedbackBar',el('div','',el('small','','平均评分'),el('b','',(items.reduce((s,x)=>s+x.rating,0)/items.length).toFixed(1)+' / 5')));
 for(const [k,v] of Object.entries(topics))bar.append(el('div','',el('small','',v),el('b','',items.filter(x=>x.topic===k).length)));
 root.replaceChildren(bar,el('small','','按最近 '+items.length+' 条反馈统计，最多显示 100 条。'),...items.slice().sort((a,b)=>b.at-a.at).map(x=>el('div','feedbackRow',el('b','',topics[x.topic]||'其他'),x.rating+' / 5 分',el('small','',fmt(x.at)))))
}
for(let b of document.querySelectorAll('[data-view]'))b.onclick=()=>{view=b.dataset.view;render()};
$('query').oninput=$('status').onchange=()=>{page=1;renderList()};
$('previous').onclick=()=>{page--;renderList()};$('next').onclick=()=>{page++;renderList()};
function show(title,confirm,submit,danger=false){
 $('body').replaceChildren();$('dialogError').textContent='';$('title').textContent=title;
 $('cancel').hidden=$('close').hidden=!submit;$('confirm').classList.toggle('danger',danger);$('confirm').textContent=confirm;
 modal={submit};if(!$('dialog').open)$('dialog').showModal();$('body').scrollTop=0;
}
$('close').onclick=$('cancel').onclick=close;
$('dialog').oncancel=e=>{e.preventDefault();if(!busy&&modal?.submit)close()};
$('actionForm').onsubmit=async e=>{
 e.preventDefault();if(busy)return;if(!modal?.submit)return close();
 busy=true;const form=$('actionForm');$('dialogError').textContent='';
 for(const x of [$('close'),$('cancel'),$('confirm')])x.disabled=true;
 try{await modal.submit()}catch(e){$('dialogError').textContent=e.message}finally{
  busy=false;for(const x of [$('close'),$('cancel'),$('confirm')])x.disabled=false
 }
};

function permissions(x,activate=false){
 const body=$('body'),setting=!!x,standard=activate||x?.status==='standard';
 const pool=standard?basic:all;
 const codeLabel=el('input');codeLabel.id='label';codeLabel.maxLength=24;codeLabel.placeholder='选填，如 春季第一组';codeLabel.autocomplete='off';
 const count=el('input');count.type='number';count.min=1;count.max=50;count.value=1;count.id='amount';count.required=true;
 const paid=el('input');paid.type='checkbox';paid.id='paidConfirmed';paid.required=activate;
 const moduleBox=el('div','stack'),saved=new Set(setting&&!activate?x.modules:pool);
 const read=()=>[...moduleBox.querySelectorAll('input:checked')].map(c=>Number(c.value));
 const summary=el('b');summary.setAttribute('aria-live','polite');
 const paint=()=>{
  summary.textContent=(standard?'标准版':'体验')+'游戏 · '+read().length+' / '+pool.length;
  for(const g of moduleBox.children)g.querySelector('small').textContent=g.querySelectorAll('input:checked').length+' / '+g.querySelectorAll('input').length
 };
 const choose=(fn)=>{for(let c of moduleBox.querySelectorAll('input'))c.checked=fn(+c.value);paint()};
 show(activate?'开通标准版':setting?'调整游戏权限':'生成邀请码',activate?'确认开通':setting?'保存调整':'生成并查看',async()=>{
  const modules=read();
  if(!modules.length)throw Error('请至少选择一项游戏。');
  const group=codeLabel.value.trim();
  if(group&&!/^[\p{Script=Han}a-zA-Z0-9 _-]{1,24}$/u.test(group))throw Error('批次仅允许中英文、数字、空格、短横线和下划线。');
  if(activate){
   if(!paid.checked)throw Error('请先核对收款和邀请编号。');
   await api('standard',{id:x.id,modules,confirmed:true});
   if(['active','expired'].includes($('status').value))$('status').value='all';
   close();flash('标准版已开通，请家庭在原浏览器刷新权限');await refresh()
  }else if(setting){
   await api('update',{id:x.id,modules,canExport:!standard&&!!x.canExport});
   close();flash('已保存游戏权限');await refresh()
  }else{
   await issueCodes(Number(count.value),group,modules)
  }
 });
 if(!setting){
  body.append(el('label','stack','批次名称',codeLabel,el('small','','最多 24 个字符。请勿填写个人姓名、手机号或健康资料。')),el('div','row',el('label','stack','生成数量（1–50）',count),el('div','window',el('b','','体验 1 天'),el('small','','首次兑换后连续 24 小时'))))
 }else{
  const when=x.status==='standard'?'开通于 '+fmt(x.standardAt):x.expiresAt?'体验到期时间 '+fmt(x.expiresAt):'首次兑换后连续 24 小时';
  body.append(el('div','identity',el('b','',label(x)+' · #'+shortId(x)),el('small','',words[x.status]+'　'+when)))
 }
 if(standard){
  body.append(el('p','note','标准版含最多 10 项基础游戏和近 7 天报告，不含导出与打印。开通后持续有效，直至管理员撤销。'));
  if(activate)body.append(el('p','note warn','所选游戏将立即替代体验游戏，剩余体验时间不再保留。原档案、记录和家长设置继续保留。请先向家长说明并核实已收款。'))
 }else{
  body.append(el('p','note',(x?.canExport?'保留原体验期的导出权限。':'体验不含导出与打印。')+'到期后锁定全部游戏，保留本机记录。家长购买后可在本条记录开通标准版，最多含 10 项基础游戏。'))
 }
 const tools=el('div','row',btn('全选',()=>choose(()=>true),'plain'));
 if(!standard)tools.append(btn('仅基础',()=>choose(i=>i<=13),'plain'));
 tools.append(btn('清空',()=>choose(()=>false),'plain'));
 body.append(el('div','row moduleTop',summary,tools),moduleBox);
 for(const [title,start,end] of groups){
  if(!pool.includes(start))continue;
  const entries=el('div','modules');
  for(let i=start;i<end;i++){
   if(!pool.includes(i))continue;
   const input=el('input');input.type='checkbox';input.value=i;input.checked=saved.has(i);input.onchange=paint;
   entries.append(el('label','check',input,names[i-4]))
  }
  moduleBox.append(el('details','',el('summary','',title,el('small')),entries))
 }
 if(activate)body.append(el('label','check allow',paid,el('span','','我已确认收款，并核对邀请编号 #'+shortId(x),el('small','','此操作仅开通权限，系统不会发起扣款。'))));
 paint();$('body').scrollTop=0
}
async function issueCodes(count,group,modules){
 const key=crypto.randomUUID(),payload={count,label:group,days:1,modules,canExport:false};
 let result;
 try{result=await api('create',payload,key)}catch(e){
   if(!state||!e.network)throw e;
   flash('正在核对同一次发码请求…');
   await new Promise(resolve=>setTimeout(resolve,900));
   if(!state)return;
   result=await api('create',payload,key);
 }
 if(!state)return;
 page=1;$('status').value='all';$('query').value='';view='list';
 await reveal(result.created)
}
$('quickIssue').onclick=async()=>{
 if(!state||busy||modal)return;
 busy=true;
 const quick=$('quickIssue');
 quick.disabled=$('issue').disabled=true;
 $('dashboard').inert=$('tools').inert=true;
 quick.querySelector('span').textContent='正在生成…';
 try{await issueCodes(1,'',all)}
 catch(e){
  if(state){$('notice').textContent=e.message;flash('未能确认发码结果，请先刷新核对记录。')}
 }finally{
  busy=false;quick.disabled=$('issue').disabled=false;
  $('dashboard').inert=$('tools').inert=false;
  quick.querySelector('span').textContent='一键邀请 1 家'
 }
};
async function previewCode(button,code){
 if(button.disabled||!state)return;
 button.disabled=true;
 let popup=null;
 try{
  // Capture the user gesture, cut the opener immediately, then use a short-lived
  // server cookie. No invitation is put into the local URL or browser storage.
  popup=window.open('about:blank','_blank');
  if(!popup)throw Error('浏览器拦截了新窗口，请允许弹窗，或复制测试码后从主页手动预演。');
  popup.opener=null;
  const link=popup.document.createElement('a');
  link.href='http://127.0.0.1:17856/preview';
  link.rel='noopener noreferrer';link.referrerPolicy='no-referrer';link.target='_self';
  popup.document.title='星屿 · 准备本机预演';
  popup.document.body.append('正在准备本机预演…',link);
  await api('preview',{code});
  if(!state||popup.closed||!button.isConnected){if(!popup.closed)popup.close();return}
  link.click()
 }catch(e){
  if(popup&&!popup.closed)popup.close();
  if(button.isConnected)$('dialogError').textContent=e.message
 }finally{button.disabled=false}
}
async function reveal(items,previous){
 show(items.length>1?'已生成 '+items.length+' 个邀请码':'邀请码已生成','已妥善保存',null);
 modal.oneTime=true;
 const body=$('body'),list=el('div','results');
 const terms=previous?.status==='standard'?'新码保留标准版权限。':previous?.expiresAt?'换码不会重新计时。原体验到期时间为 '+fmt(previous.expiresAt)+'。':'首次兑换后可体验 1 天（连续 24 小时），到期后全部游戏锁定，本机记录保留。';
 body.append(el('p','note',terms));
 body.append(el('p','note warn','完整邀请码仅显示一次，请先复制保存。关闭或刷新网页后如有遗失，可在原记录中换码。网址与邀请码请分开发送，每家限一个浏览器领取。'));
 const hint=el('p');hint.id='revealHint';hint.setAttribute('role','status');
 const retry=btn('开启临时分享',()=>shareAction('start'));retry.id='revealStartShare';retry.setAttribute('aria-describedby','revealCountdown');
 const timer=el('span','countdown');timer.id='revealCountdown';timer.setAttribute('role','timer');
 const localText=el('b','','暂无可分享的公网地址，仅供本机预演。');localText.id='revealLocal';
 const offline=el('div','stack',localText,hint,el('div','row',retry,timer),el('small','','重试连接会保留当前邀请码，无需重新发码。'));
 offline.id='revealOffline';offline.hidden=shareable;
 const entry=btn('复制家庭入口网址',()=>{if(shareable)copy(siteURL)});entry.dataset.share='';entry.hidden=!shareable;
 const single=items.length===1&&!previous;
 const preview=single?btn('本机预演 ↗',()=>previewCode(preview,items[0].code)):$('localPreview').cloneNode(true);preview.id='revealPreview';
 const local=el('div','row previewRow',preview,el('small','',single?'仅在本机填入此码，手动确认领取后消耗。请使用测试码，勿兑换给朋友的码。':'仅限本机，请勿转发。输入并领取会消耗邀请码，请使用单独的测试码。'));
 if(items.length>1)body.append(offline,entry,local);
 if(items.length>1)body.append(btn('复制全部编号和邀请码（管理员留存）',()=>copy(items.map(x=>'#'+shortId(x)+'  '+x.code).join('\n'))));
 body.append(list);
 for(const x of items){
  const row=el('div','row',btn('复制邀请码',()=>copy(x.code),'primary'));
  const message=btn('复制邀请说明（不含码）',()=>{if(shareable)copy(`星屿飞行社 · 家庭内测\n临时入口 ${siteURL}\n请在手机或电脑的常用浏览器中打开，由监护人确认领取。邀请码另发，限一个家庭使用，请勿转发。${terms}不会自动扣费。\n临时入口只在工作台在线期间可用。若无法访问，请联系邀请人。`)});
  message.dataset.share='';message.hidden=!shareable;row.append(message);
  list.append(el('div','stack result',el('small','','邀请编号 #'+shortId(x)),el('code','',x.code),row))
 }
 if(items.length===1)body.append(offline,entry,local);
 renderShare(state?.share);
 await refresh()
}
function eraseInvitation(x){
 show('永久删除这条授权记录？','确认删除',async()=>{
   await api('erase',{id:x.id});close();flash('已删除此授权记录');await refresh()
 },true);
 $('body').append(el('b','',label(x)+' · #'+shortId(x)),el('p','note warn','删除后无法恢复。此操作不影响家庭浏览器中的本机档案，也不影响未关联身份的反馈统计。'));
 $('cancel').focus()
}
function confirmChange(x,revoke){
 show(revoke?'确认撤销资格？':'确认更换邀请码？',revoke?'确认撤销':'生成新码',async()=>{
  if(revoke){await api('revoke',{id:x.id});close();flash('已撤销资格');await refresh()}
  else {const result=await api('reissue',{id:x.id});await reveal([{id:x.id,code:result.code}],x)}
 },true);
 $('body').append(el('b','',label(x)+' · #'+shortId(x)),el('p','note warn',revoke?'撤销后原码和已领取的访问资格都将失效，此操作无法撤销。':'旧码和原浏览器的登录资格将立即失效。新码保留当前期限及权限，换设备不会自动迁移儿童记录。'));
 $('cancel').focus()
}
$('issue').onclick=()=>permissions(null);
// Do not retain a one-time code in browser storage or in navigation state.
window.addEventListener('beforeunload',e=>{if(modal?.oneTime){e.preventDefault();e.returnValue=true}});
window.addEventListener('pageshow',e=>{if(e.persisted)refresh()});
window.addEventListener('pagehide',()=>{login('')});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&state&&!shareBusy){clearTimeout(shareTimer);pollShare()}});
setInterval(()=>{if(state&&!document.hidden&&!modal&&!busy)refresh()},60000);
refresh();

