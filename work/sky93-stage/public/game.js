'use strict';
(()=>{
const glyphs={
 map:"M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16",
 games:"M4 3h6v7H4zM14 3h6v7h-6zM4 14h6v7H4zM14 14h6v7h-6z",
 house:"M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10",chart:"M3 3v18h18M7 16v-5m5 5V5m5 11V8",
 parent:"M8 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM1 21v-1a7 6 0 0 1 14 0v1M16 4a4 4 0 0 1 0 8m1 2q6 1 6 7",
 next:"M9 5l7 7-7 7",down:"M5 9l7 7 7-7",close:"M6 6l12 12M6 18L18 6",plus:"M4 12h16M12 4v16",
 sky:"M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2",
 forest:"M12 22v-6M12 2L5 11h3l-5 6h18l-5-6h3z",night:"M21 15A9 9 0 0 1 9 3a9 9 0 1 0 12 12Z",
 ice:"M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3M9 20l3-3 3 3",play:"M6 4l13 8-13 8z",
 sound:"M3 9v6h4l5 4V5L7 9zM16 8q4 4 0 8m3-11q7 7 0 14",mute:"M3 9v6h4l5 4V5L7 9zM16 9l6 6m-6 0 6-6",
 pause:"M8 5v14m8-14v14",shield:"M12 2L3 6v4q0 8 9 12 9-4 9-12V6zM8 12l3 3 5-6",download:"M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5",
 lock:"M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3",tick:"M4 12l5 5L20 6",arrow:"M3 12h17m-7-7 7 7-7 7"
};
const ic=(k,s=20)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true" fill="${k=='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="${k=='pause'?4:1.9}" stroke-linecap="round" stroke-linejoin="round"><path d="${glyphs[k]}"/></svg>`;
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const g=(x,y,s,k,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${k}</g>`;
const e=(x,y,r,c,h=r)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${c}"/>`;
const p=(d,c,t='none',w=1)=>`<path d="${d}" fill="${c}" stroke="${t}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const l=(d,c,w=3)=>p(d,'none',c,w);
const svg=(s,d)=>`<svg width="${s}" height="${s}" viewBox="-50 -50 100 100" aria-hidden="true">${d}</svg>`;
const art=(w,h,z,k='slice')=>`<svg class="art" viewBox="0 0 ${w} ${h}" preserveAspectRatio="${k==='none'?'none':'xMidYMid '+k}" aria-hidden="true">${z}</svg>`;
const star=(x,y,s)=>g(x,y,s,p("M0-23L7-9L23-6L12 5L14 21L0 14L-14 21L-12 5L-23-6L-7-9Z","#ffd249","#e49125",2)+l("M-14-4L-5-6L0-16","#fff6be",4));
const spark=(x,y,s,c='#fff')=>g(x,y,s,p("M0-16Q2-2 13 0Q2 2 0 16Q-2 2-13 0Q-2-2 0-16",c));
const token=(k='star',s=21)=>svg(s,k=='star'?star(0,0,1.9):e(0,0,43,"#ed9420")+e(0,-4,41,"#ffd24c")+e(0,-4,30,"#ffae28")+star(0,-5,1.1));
const logo=svg(45,`<rect x="-49" y="-49" width="98" height="98" rx="31" fill="#2767dc"/>`+p("M-36-9L36-28L10 32L-2 8Z","white")+p("M-2 8L26-21L-14 3L-9 22","#8ee2ff")+star(-21,21,.59));
const pets=['小兔绵绵','赤狐栗栗','星猫豆豆','小熊布布'];
function animal(n,hat=false){
 let c=['#fffaf4','#ff9957','#8795db','#c89369'][n],d=['#eccaba','#cc623b','#5266ac','#986342'][n];
 let ears=rep(2,i=>g(i?20:-20,-19,1,n==0?e(0,-9,11,c,27)+e(0,-10,5,'#ffbbb1',19):n==3?e(0,-6,15,d)+e(0,-6,10,'#fcba93'):p('M-13 2L-7-25Q-5-30 0-26L16-3Z',c)+p('M-8-4L-5-20L7-7Z','#ffb2ac'),(i?1:-1)*(n?12:17)));
 return ears+e(0,3,37,d,32)+e(0,0,37,c,32)+(n==1?p("M-35-3Q-13-4 0 14Q14-4 35-3Q34 29 0 30Q-34 29-35-3","#fff3d9"):n?e(0,16,20,'#fff0d8',13):'')+rep(2,i=>g(i?1:-1,0,1,e(i?13:-13,4,4,'#21324b',6)+e(i?14:-12,2,1.4,'white')+e(i?23:-23,12,6,'#ffada0',3.6)))+p('M-4 11L4 11L0 15Z','#553539')+l('M-6 16Q-3 20 0 16Q3 20 6 16','#553539',1.9)+(hat?l('M-34-11Q0-23 34-11','#765043',8)+rep(2,i=>g(i?15:-15,-17,1,e(0,0,16,'#85422e',14)+e(0,-1,14,'#ffd95f',12)+e(0,-1,11,'#3c70a4',9)+l('M-6-2Q-3-7 2-6','#a8f3ff',3))):'')
}
const av=(n,s=41)=>svg(s,e(0,0,50,['#b6e6ff','#ffdc8e','#d5d4ff','#a6edd5'][n])+g(0,10,1.02,animal(n)));
const cloud=(x,y,s,c='white')=>g(x,y,s,p('M-72 0Q-79-23-42-22Q-37-57-9-55Q19-55 25-30Q57-40 62-13Q87-10 78 0Z',c));
function plane(n){
 return p('M-60-6L-124-22L-116-54Q-99-66-82-35L-51-30','#e55237')+p("M-28-21L-74-77Q-63-87-32-79L47-19",'#d34a32')+l("M-50-45Q-89-61-101-43Q-113-29-139-41","#f64231",10)+g(-12,-43,1.13,animal(n,true),7)+p("M-127-23Q-32-5 41-32Q92-43 107-7Q115 22 68 36Q-4 55-116-9Z","#fc7633","#ca4727",2)+p("M-114-14Q10 25 93-3L95 13Q19 54-89-1Z","#fff1cb")+p('M-68 35L-3 8L51 3L-5 52Q-19 63-68 50Q-77 44-68 35','#ea4a2a')+p('M-65 35L2 5L53 2L-6 44Q-20 53-66 44Z','#ffb235')+l('M-92-10L-132-3','#ffb733',10)+star(56,-4,.65)+e(91,-3,17,'#425e88',33)+e(96,-5,16,'#ecfaff',31)+e(103,-3,13,'#6695bd',28)+g(116,-4,1,e(0,-32,7,'#33466a',27)+e(0,32,7,'#33466a',27)+e(1,0,12,'#ffb328')+e(4,-3,5,'#ffdf69'),19)+l("M139-55Q162-24 145 21","#ffffffb0",3)+l('M86 48Q111 66 137 32','#ffffffc2',3)
}
const worlds=['晴空群岛','薄荷森林','晚霞星湾','雪国小镇'],worldIcons=['sky','forest','night','ice'];
const colors=[['#bce9ff','#77c8fc','#75cb84','#36a88b','#5999c9'],['#c8f6e3','#72d5cb','#87d970','#2d9678','#428b8d'],['#ffddc7','#deabed','#e690b2','#aa609d','#8d80ce'],['#d8eeff','#8ebcff','#ffffff','#68b9de','#678ab9']];
function island(x,y,s,t){
 let [,,a,b,c]=colors[t];return g(x,y,s,p("M-133 0Q-99 66-66 59L-22 89L31 79L55 53L86 52L133 0",c)+p("M-105 3L-46 60L-31 37L-20 78L0 34L42 69L53 24L100 29L127 0",b)+e(0,5,133,b,33)+e(0,-4,134,a,29)+e(14,-7,88,'#fff5ab',15)+rep(5,i=>g([-97,70,94,-69,-48][i],[-12,-16,-1,0,-17][i],[.7,1,.8,1,.65][i],l('M0 0V-28','#805547',7)+p('M-18-11L-9-33L-16-32L0-71L16-32L9-33L18-11Z',b)+p('M0-71L15-32L8-33L18-11L0-11Z',a)))+p('M-32-6L-28-59H15L28-6Z','#fffde9')+p('M-42-56L-10-90L28-56Z','#f95d3f')+p('M-17-5V-21Q-9-31-1-21V-5Z','#77494d')+g(-10,-50,.86,rep(4,i=>g(0,0,1,p("M-3 0L-8-56L8-52L4-20Z","#fffdf0","#c49c78",1.3),i*90+25))+e(0,0,7,'#ff8a36'))+rep(7,i=>e(i*20-91,8+(i%3)*3,3,'#fff')))
}
function sky(t){
 let a=colors[t];return art(1200,362,`<rect width="1200" height="362" fill="${a[1]}"/><path fill="${a[0]}" d="M0 0H560Q665 96 756 362H0Z" opacity=".75"/>`+e(1019,62,44,'#ffefad')+cloud(985,90,.9,'#ffffffbd')+cloud(542,88,.77,'#ffffffbd')+cloud(1190,194,1.64,'#ffffffc2')+cloud(760,286,2.2,'#ffffffb3')+rep(11,i=>e(i*130-22,379+(i%2)*21,133,'#ffffff72',70+(i*43)%73))+island(1134,243,.85,t)+island(523,264,.58,t)+cloud(443,345,1.6,'#ffffffb8')+cloud(854,381,2.12)+cloud(182,386,1.2),'none')
}
function cover(i,n,t){
 let back=['#74c9f7','#8ce4da','#f8cb93','#c2b9fa'][i],k='<rect width="360" height="200" fill="'+back+'"/>';
 if(i==0)k+=cloud(295,65,.79,'#ffffffae')+cloud(45,126,.73,'#ffffffca')+cloud(120,225,1.6)+cloud(342,204,1.72,'#ffffffad')+`<path d="M0 151Q68 197 127 138" fill="none" stroke="white" stroke-dasharray="5 7" stroke-width="3"/>`+g(188,119,.84,plane(n),-12)+star(303,85,.84);
 if(i==1)k+=cloud(288,50,.72,'#ffffffb4')+p('M0 119L77 45L157 119L190 66L235 94L284 41L365 124V200H0Z','#42b39a')+p('M0 109Q180 64 360 110V200H0Z','#96d668')+p('M290 93Q118 95 7 210H365Q150 123 290 93','#ffeac9')+p('M290 93Q118 95 32 210H338Q150 123 290 93','#697eab')+l("M104 205L126 178M152 151L171 139","#fff",6)+g(189,133,1.05,e(0,25,88,'#1f405744',14)+rep(2,j=>e(j?57:-57,16,15,'#223653',22))+p("M-70 9L-56-14L-35-40Q-25-46 22-43L44-15Q81-7 71 14Q68 33-61 21Z","#f74639")+p("M-42-14L-27-37H17L34-14Z","#164f76")+p('M-16-37L-34-15L-23-15L-5-37','#6cbbdd')+p('M-17-12L-11 22H12L5-12Z','#ffdb60')+l("M-58 3L-37 5M33 5L56 1","#fffbda",10)+l('M-55 19Q-11 25 56 18','#7e3949',5),-6)+star(270,68,.83);
 if(i==2)k+=g(178,105,1,`<rect x="-94" y="-69" rx="14" width="188" height="142" fill="#de895a"/><rect x="-94" y="-76" rx="14" width="188" height="142" fill="#fff9ed"/>`+rep(6,j=>l(`M-85 ${-47+j*19}h169`,'#dae7f5',2))+`<path d="M-56 28L-6-44L44 28H-56" fill="none" stroke="#f6903e" stroke-dasharray="7 5" stroke-width="5"/>`+e(-56,28,8,'#2e9acc')+e(-6,-44,8,'#2e9acc')+e(44,28,8,'#2e9acc'),-7)+g(217,133,1,p('M0 0L-14-26V-110Q0-124 14-110V-26Z','#fe7838')+p("M-14-26L0 0L14-26Z","#ffdbac")+p("M-5-10L0 0L5-10Z","#403b59")+l("M-10-89H10","#ffe3b0",9)+l("M-5-78V-34","#ffbb66",5),37)+star(84,99,.68)+spark(278,142,1);
 if(i==3)k+=rep(7,j=>spark(42+(j*71)%277,36+(j*93)%151,.6,'#fff'))+g(179,104,1,p("M48 37L90 74","#4b489b","#544bad",25)+l('M59 43L89 69','#f8a138',19)+e(0,-3,77,'#5453b0')+e(0,-8,76,'#6e68dc')+e(0,-8,64,'#e3fbff')+l('M27-32A37 37 0 1 0 27 16','#1e6098',15)+l('M-41-40Q-25-64 15-59','#fff',6),-7)+star(282,62,.67);
 return art(360,200,k+spark(319,138,.65)+spark(75,69,.72))
}
function heroArt(){
 return art(740,350,`<path d="M4 188Q119 103 187 175T275 185Q300 150 257 149C192 147 221 280 354 180" fill="none" stroke="#fff" stroke-dasharray="8 10" stroke-linecap="round" stroke-width="4"/>`+star(205,92,.7)+star(572,206,.91)+spark(260,52,.87)+spark(658,162,1.2)+spark(537,81,.93)+`<g class="float">${g(397,182,1.34,plane(P.av),-10)}</g>`,'meet')
}

let grant,grantAt=0,wallAt=0,expiryTimer,sessionSync,departing=false,netWarning=false;
const plannedModules=()=>grant?.modules||[];
const trialLeft=()=>grant.expiresAt-grant.serverTime-Math.max(0,performance.now()-grantAt,Date.now()-wallAt);
function advanced(){
 return grant?.tier==='trial' && trialLeft()>0
}
const standard=()=>grant?.tier==='standard';
const locked=()=>!standard()&&!advanced();
const allowedByInvite=i=>int(i,4,45)&&plannedModules().includes(i)&&(advanced()||(standard()&&i<=13));
const exportable=()=>advanced()&&grant.canExport;
const familyRef=()=>esc(grant.id.slice(-8));
function remainingGrant(){
 if(standard())return '标准版已开通';
 if(locked())return '体验已到期';
 const ends=new Date(grant.expiresAt);
 return `家庭体验 · ${ends.getMonth()+1} 月 ${ends.getDate()} 日 ${pad(ends.getHours())}:${pad(ends.getMinutes())} 到期`
}
function changedGrant(){
 if(!advanced())span9=7;
 if(live&&!allowedByInvite(live.i)){finish('授权变更');return}
 if(locked()&&demoShowing)exitShow();
 if(productLoaded&&P&&!demoShowing&&!live&&!readonly){
  hide();pendingAct=null;
  if(locked()&&page<3)page=0;
  render();toast(locked()?'体验已结束，记录已保留':'家庭权限已更新')
 }
}
function scheduleExpiry(){
 clearTimeout(expiryTimer);
 if(grant.tier!=='trial'||departing)return;
 const ms=trialLeft();
 if(ms>0){
  expiryTimer=setTimeout(scheduleExpiry,Math.min(2147483000,Math.ceil(ms)));
  return
 }
 grant={...grant,tier:'expired',modules:[],canExport:false};
 changedGrant()
}
async function jsonTrial(url,data){
 const opts={cache:'no-store',credentials:'same-origin',signal:AbortSignal.timeout(8500)};
 if(data!==undefined)Object.assign(opts,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
 const r=await fetch(url,opts),b=await r.json().catch(()=>({}));
 if(!r.ok)throw Object.assign(new Error(b.error||'暂时无法连接，请重试'),{status:r.status});
 return b
}
function leaveTrial(reason){
 if(departing)return;
 departing=true;
 if(live)finish('授权变更');
 document.body.replaceChildren();
 location.replace(reason?'/?reason='+reason:'/')
}
async function syncGrant(){
 if(departing)return false;
 if(sessionSync)return sessionSync;
 sessionSync=(async()=>{
  try{
   const start=performance.now(),wall=Date.now();
   const next=await jsonTrial('/api/session');
   if(!Array.isArray(next.modules)||!['trial','standard','expired'].includes(next.tier)||typeof next.id!=='string'||!Number.isFinite(next.serverTime)||(next.tier==='standard'?next.expiresAt!==null:!Number.isFinite(next.expiresAt)))throw Error();
   if(grant&&grant.id!==next.id){leaveTrial('');return false}
   const prev=grant;
   grant=next;grantAt=start;wallAt=wall;netWarning=false;
   if(prev&&(prev.tier!==grant.tier||prev.canExport!==grant.canExport||prev.modules.join()!==grant.modules.join()||prev.expiresAt!==grant.expiresAt))changedGrant();
   scheduleExpiry();
   return true
  }catch(err){
   if(err.status===401||err.status===403){leaveTrial(err.status===403?'revoked':'');return false}
   if(grant&&!netWarning){netWarning=true;toast('连接暂时中断，请联网后重试')}
   if(live&&!live.paused)pause();
   return false
  }
 })().finally(()=>sessionSync=undefined);
 return sessionSync
}
async function openTrial(){
 if(!await syncGrant()){
  if(!departing)$('app').innerHTML='<main class="shell"><section class="panel"><h2>暂时连不上星屿</h2><p>检查网络后再试。原来的记录留在这台设备上。</p><a href="/">重新连接</a></section></main>';
  return
 }
 key='skyisles.trial.v1.'+grant.id;
 bootFamily();
 setInterval(()=>{if(!document.hidden&&!departing)syncGrant()},20000);
 window.addEventListener('online',syncGrant);
 window.addEventListener('offline',()=>{if(live)pause();netWarning=true;toast('网络已断开，重新连接后可以继续')});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){scheduleExpiry();syncGrant()}})
}
async function preflight(i){
 const b=$('eyeStart');
 if(!b||b.disabled||live||!available(i)||!ready()||!syncSafe())return;
 const sel=$('route'),seed=i>=6?1+Number(sel?.value||0):1;
 b.disabled=true;
 if(sel)sel.disabled=true;
 const label=b.innerHTML;b.textContent='正在准备…';
 try{
  if(!await syncGrant()){if(!departing)toast('请联网后再开始');return}
  if(!b.isConnected||!available(i)||!remain()||document.hidden)return;
  let pack;
  if(i>=17&&i<=41){
   const level=islandStage(i,P.plan.lv[i],seed);
   pack=(await jsonTrial('/api/tasks?i='+i+'&d='+level.d+'&seed='+seed)).questions;
   if(!Array.isArray(pack)||pack.length!==level.n||pack.some(q=>!q?.art||!Array.isArray(q.choices)||!int(q.right,0,q.choices.length-1)))throw Error()
  }
  if(b.isConnected&&!document.hidden&&(!sel||seed===1+Number(sel.value)))begin(i,false,pack);
 }catch(e){
  if([403,401].includes(e.status))await syncGrant();
  if(!departing)toast('关卡暂时未能载入，请检查网络后重试')
 }finally{if(b.isConnected){b.disabled=false;b.innerHTML=label;if(sel)sel.disabled=false}}
}
function familyIntro(){
 const details=standard()?'标准版包含近 7 天报告，可使用至授权撤销，不自动续费。':locked()?'所有游戏已锁定。原档案和记录保留在这个浏览器。':'到期后游戏锁定，本机记录保留，不自动扣费。标准版另购，最多含 10 项基础游戏。';
 return `<section class="trialCard"><div><small>家长专属 · 邀请编号 #${familyRef()}</small><h3>${remainingGrant()}</h3><p>${locked()?'':`本账号开放 ${plannedModules().filter(allowedByInvite).length} 项游戏 · ${exportable()?'支持下载与打印':'仅可查看记录'}。`}${details}</p></div><div class="row wrap">${advanced()?btn('openweek','周计划与外观','btn'):''}${standard()?'':btn('standardInfo','了解标准版')}${btn('feedback','提交反馈')}${btn('authcheck','刷新权限')}</div></section>`
}
function standardInfo(){
 pop('家长须知 · 标准版',`<div class="stack"><p>标准版最多开放 10 项基础游戏，支持查看近 7 天的报告，不含下载、打印和体验期间的扩展游戏。开通后持续有效，直到邀请人撤销。</p><p>请通过原邀请渠道核对价格和游戏清单，自主决定是否购买。应用内不收款，不自动续费。</p><div class="note">邀请编号 <b>#${familyRef()}</b><br>核对时只需提供编号。请勿发送邀请码、家长 PIN 或孩子资料。</div><p>邀请人确认收款后，会在原编号上开通。请保留本机登录，点击「刷新权限」，无需再领新码。</p>${btn('back','知道了','btn')}</div>`)
}
function expiredHome(){
 return `<main class="shell expiredHome"><div class="brand">${logo}<b>星屿飞行社</b></div>
 <section class="panel expiredCard" aria-labelledby="expiredTitle">
 <div class="expiredArt" aria-hidden="true">${heroArt()}</div>
 <div class="stack expiredMessage"><div class="row">${ic('lock',19)} 家庭体验</div><h1 id="expiredTitle">体验已到期</h1>
 <p>游戏已锁定，本机记录已保留。不会自动扣费。${ready()?'家长仍可查看近 7 天的报告。':''}</p>
 <div class="row wrap">${btn('authcheck','刷新权限','btn')}${ready()?btn('go:3','查看报告'):''}</div>
 <div class="expiredHelp"><b>家长专用 · 邀请编号 #${familyRef()}</b><p>如需继续，请联系邀请人购买标准版。开通后在这里刷新，无需更换邀请码。</p>
 <div class="row wrap">${link('standardInfo','了解标准版')}${ready()?link('go:4','管理本机档案'):''}${link('privacy','隐私说明')}</div></div></div></section></main>`
}
function localPanel(){
 return `<section class="panel stack"><h3>本机档案</h3><p>一次只在一个窗口使用。清除浏览器数据或更换设备可能导致进度丢失。${exportable()?'下载文件含儿童昵称和记录，请妥善保存。':'一键导出与打印为会员功能。'}</p><div class="row wrap">${exportable()?btn('backup','下载 JSON 档案')+btn('go:3','报告与 CSV'):''}${btn('rights','隐私与个人信息')}${btn('clearAll','删除本机档案','soft bad')}${btn('signout','退出本机登录')}</div></section>`
}
function privacy(){
 pop('家庭资料与隐私',`<div class="stack"><p>这次内测仅供家长陪同体验普通游戏，不要求遮盖，也不采集检查报告。昵称、年龄段、活动记录、游戏进度、家长 PIN 的校验值仅保存在此浏览器。请使用昵称。</p><p>服务端保存邀请码授权、会话和自愿提交的评分与分类。部分关卡需要发送游戏编号、难度与关卡号获取题目。游戏不会上传档案、按键或分数。网络服务提供方可能处理连接地址等必要信息。</p><p>家长可在成长报告中查看记录，在家长中心更正或删除档案。会员导出权限不影响查阅、更正、删除或依法申请复制资料。可经收到邀请码时的渠道联系邀请人，申请查看、复制或删除服务端信息。请勿发送 PIN、邀请码或孩子病历。</p><p>退出登录后需要联系邀请人换码，使用同一浏览器和网址重新进入。请勿依赖临时链接长期保存记录。</p>${btn('back','知道了','btn')}</div>`)
}
function feedbackForm(){
 if(!familyAdmin())return;
 pop('说说这次体验',`<div class="stack"><p>只提交分数和选中的主题。请由家长填写，不要提供孩子的身份信息。</p><div class="scoreTrial" role="group" aria-label="评分">${[1,2,3,4,5].map(i=>`<button class="soft" type="button" data-do="rate:${i}" aria-pressed="false">${i}</button>`).join('')}</div><div class="between"><small>不满意</small><small>很满意</small></div>${field('最想反馈的部分',select('feedbackTopic',['操作体验','趣味性','游戏内容','运行问题','其他'],0))}${btn('sendfeedback','提交反馈','btn','id="submitFB" disabled')}</div>`)
}
async function sendFeedback(){
 if(!familyAdmin())return;
 const b=$('submitFB');if(!b||!b.dataset.rating||b.disabled)return;
 b.disabled=true;
 try{
  const topic=['ease','fun','content','issue','other'][+$('feedbackTopic').value];
  await jsonTrial('/api/feedback',{rating:+b.dataset.rating,topic});
  if(b.isConnected){hide();toast('已收到，感谢你的反馈')}
 }catch(e){if(b.isConnected){b.disabled=false;toast(e.status===429?'提交过于频繁，请稍后再试':'反馈未提交，请稍后重试')}}
}
async function verifyAction(task){
 const current=page;
 if(!adultOK||current<3||live||readonly)return;
 if(!await syncGrant())return toast('操作需要联网验证');
 if(!adultOK||page!==current||live||!syncSafe())return;
 if(!exportable())return toast('当前账号没有导出权限');
 task()
}
function planSlot(slot,index){
 return `<select id="slot${slot}"><option value="0">自动或留空</option>${plannedModules().filter(allowedByInvite).sort((a,b)=>a-b).map(i=>`<option value="${i+1}" ${i===index?'selected':''}>${names[i]}</option>`).join('')}</select>`
}

const $=id=>document.getElementById(id),esc=v=>String(v).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x])),clamp=(n,a,b)=>Math.min(b,Math.max(n,a)),pad=n=>String(n).padStart(2,'0'),date=(d=new Date)=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`,dur=n=>`${Math.floor(n/60)}:${pad(n%60)}`,sum=(arr,fn)=>arr.reduce((v,x)=>v+fn(x),0);let key;
const sections=['今日任务','探索中心','我的家园','成长报告','家长中心'],icons=['map','games','house','chart','parent'],ages=['3–5 岁','6–8 岁','9–11 岁','12–14 岁','15–17 岁'];let uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const stat=(a,b)=>`<div class="banner"><small>${a}</small><div class="metric">${b}</div></div>`,bar=(n,c)=>`<div class="track"><i style="width:${clamp(n,0,100)}%;background:${c||'var(--p)'}"></i></div>`,btn=(a,b,c='soft',extra='')=>`<button class="${c}" data-do="${a}" ${extra}>${b}</button>`,link=(a,b)=>btn(a,b,'link'),icon=(a,k,label)=>btn(a,ic(k),'icon',`aria-label="${label}" title="${label}"`),tag=s=>`<span class="tag">${s}</span>`;
function toast(s){$('toast').textContent=s;clearTimeout(noteTimer);noteTimer=setTimeout(()=>$('toast').textContent='',2800)}
function hide(){ $('overlay').innerHTML='';$('app').inert=false;$('game').inert=false;dialogBack=null;document.body.style.overflow=''}
function pop(title,html,back=hide,wide=false){
 dialogBack=back;$('app').inert=true;$('game').inert=true;document.body.style.overflow='hidden';
 $('overlay').innerHTML=`<section class="modal ${wide?'wide':''}" role="dialog" aria-modal="true" aria-labelledby="dlgtitle"><div class="between"><h2 id="dlgtitle">${title}</h2>${back?icon('back','close','关闭'):''}</div><div class="space"></div>${html}</section>`;
 $('overlay').querySelector('button:not([disabled])')?.focus({preventScroll:true})
}
function render(){
 document.body.className='skin61-'+(familyFeature('skins')?getWeek().skin:0)+' '+(P.plan.still?'still ':'')+(P.age===0?'kid':P.age>=3?'teen':'');
 if(locked()&&(page<3||!adultOK||!ready())){
  $('app').innerHTML=expiredHome();
  return
 }
 $('app').innerHTML=`<header><div class="top"><button class="brand" data-do="go:0">${logo}<span><b>星屿飞行社</b><small>SKY ISLES</small></span></button><nav class="nav">${sections.map((s,i)=>btn('go:'+i,ic(icons[i])+s,i===page?'sel':'',i===page?'aria-current="page"':'')).join('')}</nav><div class="row">${icon('sound',P.sound?'sound':'mute',P.sound?'关闭音效':'打开音效')}${btn('profiles',av(P.av)+`<b>${esc(P.name)}</b>`+ic('lock',16),'row profile','aria-label="家长中心"')}</div></div></header>
 <main class="shell">${[lobby,zones,home,report,adult][page]()}<footer class="row foot">${ic('shield',16)} 家庭视觉游戏 · 不用于诊断或替代治疗 ${link("privacy","隐私说明")} ${link('info','安全与研究依据')} ${link('device','本机环境检查')}</footer></main>`;
 if(locked()){
  for(const button of $('app').querySelectorAll('nav [data-do="go:1"],nav [data-do="go:2"]'))button.remove();
  $('app').querySelector('nav [data-do="go:0"]').textContent='返回'
 }
}
function worldPicker(){return `<div class="worlds">${rep(4,i=>btn('theme:'+i,ic(worldIcons[i],19),P.theme===i?'sel':'',`title="${worlds[i]}" aria-label="${worlds[i]}"`))}</div>`}
const names=['风向观察','光影条纹','云桥对齐','信号辨认','海底寻宝','森林萤火虫','星际飞行','追光赛车','奇妙画笔','方向侦探'],games=names,skills=['精细视力','对比敏感度','游标视力','拥挤视力','视觉搜索','追随运动','点按目标','车道选择','描线连点','方向匹配'];
const units=['logMAR','% Michelson','弧秒','角分（净间距）','',''],tiny=['小圆圈的口朝哪边？','是横条还是竖条？','上面的桥在左边还是右边？','中间圆圈开口朝哪？','找到金色宝箱。','跟着光点，等它停下来再点。'],rules=['选出圆环的缺口方向。可按方向键或 1–4。','判断条纹本身的方向，1 横向，2 纵向。','相对下方基线，上方线段偏左还是偏右？1 左，2 右。','忽略周围的短线，选出中间圆环的缺口方向。','在矿石中找到宝箱。可用方向键选择，回车确认。','跟随萤火虫移到停靠点，停下后点它或选对应方向。'];
tiny.push('点金色星星。','选有星星的车道。','跟着数字连起来。','找一样的缺口。');
rules.push('点中金星发射光束，不点蓝色小球。','选星星所在车道，点击屏幕或按 1–3。动态模式可用方向键。','从亮点开始按顺序描线，或逐点轻触，最后回到起点。','点选与上方圆环开口方向相同的图案，或按数字键。');
const unreachable='该档在当前屏幕/距离下不可达',rad=Math.PI/180;
const geom=(d,p,a)=>2*d*10*p*Math.tan(a*rad/2),inv=(d,p,x)=>2*Math.atan(x/(2*d*10*p))/rad;
const px=(cal,a)=>geom(cal.d,cal.p,a),fromPx=(cal,x)=>inv(cal.d,cal.p,x);
const rounding=(x,n=3)=>x==null?null:Number(x.toFixed(n)), log10=Math.log10;
const dose=i=>i<4?36:i===4?6:8;
function calibration(p,d,r){return {p,d,r,display:screenId()}}
function useCal(c,r){return !!(c&&(!c.display||c.display===screenId())&&Math.abs(c.r-r)<.01)}
function sessionCal(c,r){return useCal(c,r)?{...c,valid:true}:{p:96/25.4,d:40,r,valid:false}}
function newTrack(i,lv=1,zoom=1){
 return {i,q:0,run:0,dir:0,turns:[],trials:[],limit:false,warning:'',n:0,hits:0}
}
function estimate(t){return {threshold:null,unit:'',why:t.i>=6?'仅记录游戏表现和用时':'仅完成与用时'}}
const planDefaults=age=>({auto:true,allowed:Array(46).fill(true),lv:Array(46).fill(1),cap:6,round:3,still:age===0||!!window.matchMedia?.('(prefers-reduced-motion:reduce)').matches,zoom:age===0?1.25:1});
function fresh(name='小飞行员',age=1,av=0){return {...blank6(),id:uid(),name,age,av,guided:false,theme:0,logs:[],coins:0,diamonds:0,torches:0,stuff:[],decor:[],feed:0,plan:planDefaults(age),sound:false,voice:false,seen:false,cal:null,patches:[],checks:[],outside:[],watch:null}}
let db,P,page=0,dialogBack=null,noteTimer,live=null,storageOK=true,readonly=false,previous='',adultOK=false,unlockAt=0,pinTries=0,pendingAct=null;
const int=(v,l,h)=>Number.isInteger(v)&&v>=l&&v<=h,num=(v,l,h)=>Number.isFinite(v)&&v>=l&&v<=h,flag=v=>typeof v==='boolean',dayOk=v=>typeof v==='string'&&/^\d{4}-\d\d-\d\d$/.test(v)&&!isNaN(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v,idOk=v=>typeof v==='string'&&/^[a-z0-9]{4,40}$/.test(v),arr=(a,lim,test)=>Array.isArray(a)&&a.length<=lim&&a.every(test);
const calOk=c=>c&&num(c.p,.4,32)&&num(c.r,.35,12)&&num(c.d,20,150),eventOk=o=>o&&dayOk(o.day)&&int(o.at,1,9e15)&&['已确认','还贴着','掉了','未回答'].includes(o.answer)&&int(o.i,0,45);
const causes=['示范结束','完成','单局到时','今日到时','主动结束','离开页面','后台保存','授权变更','中断恢复','设备不可达','跨日结束','校准失效','窗口过小'];
function goodRecord(x){
 return x&&x.i>=4&&x.eye==="普通"&&!x.lesson&&idOk(x.id)&&dayOk(x.day)&&typeof x.time==='string'&&/^\d\d:\d\d:\d\d$/.test(x.time)&&['普通','左眼'].includes(x.eye)&&int(x.i,0,45)&&int(x.lv,1,10)&&num(x.sec,0,605)&&flag(x.still)&&[1,1.15,1.25,1.4].includes(x.zoom)&&int(x.age,0,4)&&causes.includes(x.reason)&&x.ok===(x.reason==='完成')&&calOk(x.cal)&&flag(x.cal.valid)&&(!x.cal.valid?x.threshold===null:true)&&typeof x.why==='string'&&x.why.length<120&&(x.accuracy===null||num(x.accuracy,0,100))&&(x.request===null||num(x.request,-5,5))&&typeof x.warning==='string'&&x.warning.length<150&&arr(x.checks,120,eventOk)&&arr(x.trials,36,t=>t&&num(t.q,-3,4)&&num(t.shown,-3,4)&&num(t.after,-3,4)&&int(t.step,-1,1)&&flag(t.turn)&&flag(t.ok)&&int(t.answer,0,3)&&int(t.pick,0,3))&&arr(x.turns,36,n=>num(n,-3,4))&&
 (x.i>=6?int(x.hits,0,30)&&int(x.tries,x.hits,30)&&int(x.seed,1,30)&&x.threshold===null&&x.trials.length===0:x.i>=4?x.hits===null&&x.tries===null&&x.threshold===null&&x.trials.length===0:x.trials.length===x.tries&&x.hits===x.trials.filter(t=>t.ok).length&&(!x.ok||x.tries===36))&&
 (x.threshold===null?x.unit==='':x.ok&&x.turns.length>=8&&x.unit===units[x.i]&&num(x.threshold,[-.6,.01,.01,.01][x.i],[1.6,100,4000,150][x.i]))&&
 (!x.ok?x.stars===0&&x.coins===0&&x.diamonds===0&&x.torches===0:x.stars===3&&x.coins===4&&x.diamonds===Number(x.i===0)&&x.torches===Number(x.i===1))
}
function personOK(x){
 let m=x?.plan;
 return !!(x&&m&&validWeek(x.week61)&&(x.source===undefined||idOk(x.source))&&extrasOk(x)&&idOk(x.id)&&typeof x.name==='string'&&x.name.trim()&&x.name.length<=10&&int(x.age,0,4)&&int(x.av,0,3)&&int(x.theme,0,3)&&int(x.feed,0,3)&&['coins','diamonds','torches'].every(k=>int(x[k],0,1e7))&&arr(x.stuff,8,v=>int(v,0,7))&&arr(x.decor,8,v=>x.stuff.includes(v))&&[x.stuff,x.decor].every(a=>new Set(a).size===a.length)&&x.guided===false&&x.watch===null&&x.visits.length===0&&x.cal===null&&flag(x.sound)&&flag(x.voice)&&flag(x.seen)&&flag(m.still)&&flag(m.auto)&&int(m.cap,2,20)&&int(m.round,1,10)&&[1,1.15,1.25,1.4].includes(m.zoom)&&arr(m.allowed,46,flag)&&m.allowed.length===46&&arr(m.lv,46,a=>int(a,1,10))&&m.lv.length===46&&(x.cal===null||calOk(x.cal))&&arr(x.logs,50000,goodRecord)&&new Set(x.logs.map(r=>r.id)).size===x.logs.length&&new Set(x.visits.map(r=>r.id)).size===x.visits.length&&arr(x.outside,5000,dayOk)&&arr(x.checks,50000,eventOk)&&arr(x.patches,20000,a=>a&&dayOk(a.day)&&int(a.start,1,9e15)&&int(a.end,a.start,9e15)&&num(a.ms,0,a.end-a.start+10)&&flag(a.confirmed))&&(!x.watch||int(x.watch.start,1,9e15)&&int(x.watch.from,0,9e15)&&num(x.watch.ms,0,9e15)&&dayOk(x.watch.day)))
}
function validDB(d){
 return !!(d&&d.version===9&&familyValid(d.family)&&int(d.rev,0,1e12)&&arr(d.people,1,personOK)&&d.people.some(x=>x.id===d.id)&&new Set(d.people.map(x=>x.id)).size===d.people.length&&
 (d.pin===null||typeof d.pin==='string'&&/^[a-f0-9]{32}:[a-f0-9]{64}$/.test(d.pin)))
}
function lockData(s){
 readonly=true;storageOK=false;adultOK=false;
 if(live){live.engine?.destroy();clearTimeout(live.frame);clearInterval(live.timer);cancelAnimationFrame(live.raf);live=null}
 $('alert').textContent='只读模式 · '+s+'。为保护现有记录，已停止游戏与写入。请关闭其他标签页后重新加载，损坏的数据不会被覆盖。';
 $('game').innerHTML='';document.body.classList.remove('playing');hide();page=0;
 if(P)render();return false
}
function init(){
 readonly=false;storageOK=true;
 let q=fresh();P=q;db={version:9,rev:0,pin:null,id:q.id,people:[q]};
 try{
 previous=localStorage.getItem(key);
 let dirty=previous===null;
 if(previous!==null){let d=JSON.parse(previous);if(!validDB(d))throw Error('range');db=d;P=db.people.find(v=>v.id===db.id);
 for(let x of db.people)for(let r of x.logs)if(r.reason==='后台保存'){r.reason='中断恢复';r.why='上次页面已关闭';dirty=true}
 }
 if(dirty)save()
 }catch{lockData('当前档案无法读取或数据校验未通过')}
}
function syncSafe(){
 if(readonly)return false;
 try{return localStorage.getItem(key)===previous||lockData('另一标签页改动了资料')}catch{return lockData('浏览器不允许本地保存')}
}
function save(){
 if(!syncSafe())return false;
 try{db.rev++;if(!validDB(db))return lockData('新记录没有通过范围校验');
 let s=JSON.stringify(db);if(localStorage.getItem(key)!==previous)return lockData('另一页面正在写入');localStorage.setItem(key,s);previous=s;
 if(localStorage.getItem(key)!==s)return lockData('另一页面同时写入');return true
 }catch{return lockData('存储空间不足或浏览器拒绝保存')}
}
window.addEventListener('storage',e=>{if(!productLoaded)return;if((e.key===key||e.key===null)&&e.newValue!==previous)lockData('检测到其他标签页写入')});
const by=i=>P.logs.filter(x=>x.i===i),finished=()=>P.logs.filter(x=>x.ok),today=()=>P.logs.filter(x=>x.day===date()),secs=a=>sum(a,x=>x.sec),stars=()=>sum(P.logs,x=>x.stars),rank=()=>Math.floor(stars()/9)+1;
const used=()=>secs(today()),remain=()=>restDay()?0:Math.max(0,P.plan.cap*60-used());
function enterParent(cb=()=>go(4)){
 if(!syncSafe())return;
 if(adultOK&&[3,4].includes(page)){cb();return}
 pendingAct=cb;keepParent();
 let freshPin=!db.pin;
 pop(freshPin?'家长首次设置 PIN':'家长验证',`<form class="stack" id="guard"><p>${freshPin?'请由家长设置这台设备共用的 4 位 PIN。请勿告诉孩子。':'输入 4 位 PIN 以继续。'}</p><input id="secret" type="password" aria-label="4 位 PIN" inputmode="numeric" maxlength="4" autocomplete="off" required pattern="[0-9]{4}">${freshPin?'<input id="repeat" type="password" maxlength="4" placeholder="再输入一次" inputmode="numeric" autocomplete="off" required>':''}<small>本地家长门只防误操作。清除浏览器数据会移除档案与 PIN。</small><button id="verify" class="btn" type="submit">${freshPin?'设置并继续':'验证'}</button></form>`,()=>{pendingAct=null;hide()});$('secret').focus()
}
const hex=b=>Array.from(b,v=>v.toString(16).padStart(2,'0')).join('');
async function pinCode(pin,salt){
 let buf=new TextEncoder(),base=await crypto.subtle.importKey('raw',buf.encode(pin),'PBKDF2',false,['deriveBits']);
 return salt+':'+hex(new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',salt:buf.encode(salt),iterations:160000,hash:'SHA-256'},base,256)))
}
document.addEventListener('submit',async e=>{
 if(e.target.id!=='guard')return;e.preventDefault();
 let code=$('secret').value,make=!db.pin,cb=pendingAct,form=e.target;
 if(!cb||!syncSafe())return;
 if(Date.now()<unlockAt)return toast('请稍后再试');
 if(!/^\d{4}$/.test(code)||make&&$('repeat').value!==code)return toast('请输入一致的四位数字');
 $('verify').disabled=true;
 try{
 let hash=await pinCode(code,make?hex(crypto.getRandomValues(new Uint8Array(16))):db.pin.split(':')[0]);
 if(!form.isConnected||pendingAct!==cb||!syncSafe())return;
 if(!make&&hash!==db.pin){$('secret').value='';if(++pinTries%5===0)unlockAt=Date.now()+30000;return toast('PIN 不正确')}
 if(make){db.pin=hash;if(!save())return}
 pinTries=0;pendingAct=null;hide();adultOK=true;keepParent();cb()
 }catch{toast('家长验证需要支持 Web Crypto 的安全浏览器，建议使用新版 Edge')}finally{if($('verify'))$('verify').disabled=false}
})
const R=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
const blocksArt={
gem:['..kkkk..','.kbbwwk.','kbwwwbbk','kccbbcck','.kcccbk.','..kcck..','...kk...'],
flame:['....y...','...yo...','.yoyy.y.','.oywoyo.','..oyyo..','...uk...','...uk...','...kk...'],
ore:['..kkkk..','.kggwgk.','kgggdddk','kgwgdgdk','kggdddgk','.kdddkk.','..kkk...'],
chest:['.kkkkkk.','kooooyyk','kuyyyyuk','kkkkkkkk','kooyyook','kuuyyuuk','kuuuuuuk','kkkkkkkk'],
fly:['.b....b.','bwb..bwb','.bbwobb.','...yy...','..ywwy..','..oyyo..','...oo...','...kk...'],
canal:['...oo...','...oo...','...oo...','........','........','....bb..','....bb..','....bb..'],
cart:['.y..by..','kybbyybk','kkkkkkkk','.kdggdk.','.kgggdk.','..kkkk..','.kwkkwk.','..k..k..'],
coin:['..oooo..','.oyyyyo.','oyywwyyo','oyywyoyo','oyywyoyo','oyywwyyo','.oyyyyo.','..oooo..'],
star:['...yy...','...yy...','yyywwyyy','.yyyyyy.','..yyyy..','.yy..yy.','.y....y.'],
tree:['...tt...','..tttt..','.tfttft.','ttfftttt','.tfffft.','...uu...','...uu...','...uu...'],
flower:['.o.oo.o.','..oyyo..','..oyyo..','.o.oo.o.','...tf...','.tttftt.','..fttf..','...tt...'],
tent:['...kk...','..kyok..','.kyoook.','kyykoook','kykkkooo','kkkukkok','kkuuuukk','kkkkkkkk'],
flag:['kwwww...','kyyyyy..','koooo...','ku......','ku......','ku......','ku......','ku......'],
rock:['...kk...','..kddk..','.kdggdk.','kggggggk','kkkkkkkk','.kyyyyk.','..kkkk..','...k....'],
well:['..bbbb..','...bb...','..bwwb..','.bwbbwb.','bbbbbabb','gggggggg','.dgddgd.','..dddd..'],
sun:['..oyyo..','.oyyyyo.','oyuuuuyo','oyuuuuyo','.oyyyyo.','..oyyo..','...ftt..','..tft...'],
castle:['k.k..k.k','dddyyddd','gdggggdg','gdgbbgdg','gdggggdg','gdukkudg','gdukkudg','dddddddd']
};
const palette={k:'#122c3d',b:'#75efff',c:'#1183bd',w:'#fffce9',g:'#b7cbcb',d:'#587286',o:'#ed8132',y:'#ffda55',u:'#925336',t:'#81ca58',f:'#328960',a:'#4188cc'};
const bits=k=>(blocksArt[k]||blocksArt.gem).map((r,y)=>[...r].map((b,x)=>b==='.'?'':R(x,y,1,1,palette[b])).join('')).join('');
const sprite=(k,s=25)=>`<svg width="${s}" height="${s}" viewBox="0 0 8 8" aria-hidden="true" shape-rendering="crispEdges">${bits(k)}</svg>`;
const themes=['云上港口','薄荷森林','落日星湾','冰川小镇'];
const tour=[6,7,8,9,4,5],special=[0,1,2,3];
const general=()=>!P.guided;
const available=i=>allowedByInvite(i)&&P.plan.allowed[i]&&!P.guided;
const ready=()=>!!(db.pin&&P.seen);
const progressFor=i=>new Set(by(i).filter(x=>x.ok).map(r=>r.seed)).size;
function horizon(i){
 let reef=i===16;
 let a=R(0,0,360,200,reef?'#137e91':'#192856')+rep(21,j=>reef?e(9+j*47%350,13+j*29%181,j%6+1,'#a9fdf843'):spark(j*61%359,j*79%200,.1+.08*(j%4),'#9ae1ff'));
 if(!reef){
  a+=e(288,23,66,'#6754c2')+e(278,12,50,'#9283f1')+l('M212 45Q245 63 360 7','#ffd58a',7);
  a+=l("M57 137L116 63L206 129L278 91",'#53e7d7',5)+rep(4,j=>g([57,116,206,278][j],[137,63,129,91][j],1,e(0,0,32,'#73e8ff26')+e(0,0,23,'#70f7e6')+e(0,0,15,'#142e51')+spark(0,0,.62,'#fff9d7')))
 }else{
  a+=p("M0 152Q92 114 170 159T360 134V200H0Z",'#42bcae')+p("M0 188Q90 138 190 175T360 147V200H0Z",'#fff0ba');
  a+=g(166,103,.94,p("M-74-43L-45-60L-13-69L22-65L48-52L76-26L67 8L23 44L-29 44L-72 6Z","#ff9481","#8e454a",4)+rep(5,j=>l('M'+(j*28-56)+' -35L0 38','#c15351',5))+e(0,26,20,'#fffbed')+e(-6,20,5,'#fff'),-8)+star(270,87,1.18)+star(53,118,.72)
 }
 return art(360,200,a)
}
function passport(){
 let ids=Array.from({length:40},(_,k)=>k+6).filter(i=>allowedByInvite(i)||progressFor(i)),n=ids.reduce((acc,i)=>acc+progressFor(i),0);
 return `<section class="stack panel"><div class="between wrap"><h3>我的航行护照</h3>${tag(n+' / '+(ids.length*30)+' 关')}</div><p>编号关卡每十关一段。每段完成了几关，就点亮几格。重复通关不重复计入，休息不会丢进度。</p><div class="passports">${ids.map(i=>{
  let seeds=new Set(by(i).filter(r=>r.ok).map(r=>r.seed));
  return `<div class="pass"><div class="pic">${cardArt(i)}</div><div><div class="between wrap"><b>${names[i]}</b><small>${seeds.size} / 30</small></div><div class="stamp">${rep(3,b=>`<div class="row"><small>${['启程','进阶','挑战'][b]}</small>${rep(10,k=>`<i class="${seeds.has(b*10+k+1)?'lit':''}"></i>`)}</div>`)}</div></div></div>`
 }).join('')}</div></section>`
}
function storyDone(s,r){
 if(!r.ok||s.i<10)return '';
 const k=s.i,stage=islandStage(k,s.lv,s.seed),n=new Set(by(k).filter(x=>x.ok&&x.seed>10*stage.step&&x.seed<=10*(stage.step+1)).map(x=>x.seed)).size;
 return `<div class="storyDone"><div class="pic">${cardArt(k)}</div><div class="stack"><b>${['点心装盘啦','化石已归档','补给到港','光轨挑战完成','信标已归位','星图已收藏','珊瑚档案已更新'][k-10]||names[k]+' · 已完成'}</b>${bar(10*n,'#12846e')}<small>航行护照 · ${stage.title} ${n} / 10</small></div></div>`
}
function cardArt(i){
 if(i>=17)return art(600,310,boardArt9(i,0),"meet");
 if(i===15||i===16)return horizon(i);
 if(i>=10)return art6(i-10);
 if(i>=6)return cover(i-6,P.av,P.theme);
 let scene='',bg=['#95d7f1','#f9c677','#9fdacb','#c6c2f4','#93e3cf','#424b91'][i];
 if(i===0)scene=g(180,105,1,e(0,0,78,'#e5f7ff')+l('M32-34A47 47 0 1 0 32 34','#205879',20))+star(264,72,.83);
 if(i===1)scene=g(180,100,1,rep(5,j=>l(`M-61 ${j*21-42}h122`,['#795228','#915e2b','#ba7d32','#d29841','#ebaf4d'][j],13)),-22)+spark(246,58,1.2);
 if(i===2)scene=g(181,100,1,p('M-84 54Q0-89 84 54','#9bcc98','#fef5e3',19)+l('M-100 66H100','#489bba',10)+l('M-7-63V-13M6 4V42','#206375',10));
 if(i===3)scene=g(180,100,1,l('M20-19A28 28 0 1 0 20 19','#372d76',12)+rep(4,j=>g(0,0,1,l('M-30-62H30','#6258bc',11),90*j)));
 if(i===4)scene=cloud(278,77,.8,'#ffffff91')+e(188,167,146,'#5cba91',34)+g(181,121,1.05,p("M-79 40L-79-38Q-76-69 0-69Q76-69 79-38L79 40Z","#a45232","#743928",5)+p("M-73-10V-33Q-64-59 0-59Q64-59 73-33V-10Z","#e68239")+l('M-78-7H78M-60-47V37M60-47V37','#ffcb54',13)+p('M-21-20H21V13H-21Z','#ffce57')+e(0,-4,6,'#734121')+l('M-48 16H-30M29 16H46','#cb6e35',8),-7)+star(254,57,1.05);
 if(i===5)scene=rep(22,j=>spark(j*61%356,j*43%193,.18+(j%4)*.08,'#9ba9ff'))+g(175,105,1.05,e(0,0,84,'#fffaa518')+e(0,0,64,'#fffaa522')+e(-36,-14,26,'#e6f5ff',15)+e(36,-14,26,'#e6f5ff',15)+e(0,8,33,'#ffdb48',39)+e(0,-22,30,'#393869',24)+e(-11,-25,4,'white',6)+e(11,-25,4,'white',6)+l('M-6-15Q0-9 6-15','white',2)+l('M-12-42L-23-56M12-42L23-56','#111e48',4),12)+spark(279,76,1);
 return art(360,200,R(0,0,360,200,bg)+scene+spark(66,91,.95)+spark(292,142,.7))
}
function chooseNext(){
 let pool=P.guided?todaySet():tour;
 let next=pool.find(i=>available(i)&&!today().some(r=>r.ok&&r.i===i));
 if(next!==undefined||P.guided)return next;
 return tour.find(available)
}
function cards(lst,fav=false){
 const favorite=i=>btn('fav9:'+i,P.favorites.includes(i)?'★':'☆','star9',`aria-label="收藏 ${names[i]}" aria-pressed="${P.favorites.includes(i)}"`);
 const wrapCard=(i,s)=>fav?`<article class="cardbox9">${s}${favorite(i)}</article>`:s;
 return `<div class="grid">${lst.map(i=>wrapCard(i,btn('entry:'+i,`<div class="pic">${cardArt(i)}<span class="tag">${!P.plan.allowed[i]?'已关闭':today().some(r=>r.i===i&&r.ok)?'今日已完成':i===4||i===5?'轻松玩':'Lv. '+P.plan.lv[i]}</span></div><div class="desc"><div class="between"><h3>${names[i]}</h3><span class="circle">${ic('arrow',16)}</span></div><p>${['辨认圆环开口的方向','分清横条纹和竖条纹','看清两段线的相对位置','找到中间圆环的开口','从彩色矿石中找出宝箱','跟随萤火虫，等它停下','驾驶飞船，点亮金色星星','看准车道，收集沿途星光','跟随数字，连出神秘图案','观察圆环，匹配缺口方向',...ageStory][i]}</p>${i>=6?`<div class="row"><div class="grow">${bar(progressFor(i)*100/30,['#239fea','#17a47f','#fc8845','#8f75d4',...worldTint,'#5059af','#068374'][i-6]||worldTint[i%5])}</div><small>${progressFor(i)} / 30</small></div>`:`<small>${count(i)} 局完成　·　每局 ${dose(i)} 次</small>`}</div>`,'card',!available(i)||!remain()||readonly?'disabled':''))).join('')}</div>`
}
function welcome(){
 return `<div class="hero intro" style="--sky:#bbecff"><div class="scene">${sky(0)}</div><div class="poster">${heroArt()}</div><div class="copy"><span class="pill">${ic('sky',18)} 欢迎登岛</span><h1>星屿飞行社</h1><p>欢迎参加家庭内测。<br>先由家长设置游戏时间和一个昵称。</p>${btn('setup',ic('parent')+'请家长开始设置','btn hot',readonly?'disabled':'')}</div></div>
 <div class="between wrap section"><div class="row wrap"><h2>第一次飞行</h2>${btn('preview:0',ic('play',17)+' 先看全部示范','soft')}</div>${link('privacy',ic('shield',17)+' 隐私与安全')}</div>
 <div class="trio steps">${[['01','设置家长 PIN','通过验证后才能查看报告和修改时限。'],['02','建立本机档案','只需要昵称和年龄段。请勿填写真实姓名。'],['03','选一座小岛','默认每天最多 6 分钟。普通游戏无需遮盖，也不判断视力。']].map(a=>`<div class="panel stack"><b class="num">${a[0]}</b><h3>${a[1]}</h3><p>${a[2]}</p></div>`).join('')}</div><div class="space"></div>${cardsPreview()}`
}
function cardsPreview(){return `<div class="mapfive">${heroIndex.map(i=>`<div class="card"><div class="pic">${cardArt(i)}</div><div class="desc"><h3>${names[i]}</h3><p>${tiny[i]}</p></div></div>`).join('')}</div>`}
const lobby=lobby6,zones=zone6;
function setup(){
 if(window.isSecureContext===false||typeof crypto==='undefined'||!crypto.subtle){return pop('请使用安全连接','<p>设置家长 PIN 需要浏览器提供安全存储接口。请从邀请人提供的安全入口打开。</p>')}
 pop('家长先读',`<div class="stack"><p>本应用是家庭视觉小游戏，不用于诊断、预防或治疗疾病。普通模式无需遮盖，不要为玩游戏自行遮盖。</p><div class="note">档案和进度留在本机浏览器。请用昵称建档，不填写真实姓名。每个家庭设一份档案，可在家长中心删除。请不要在共用设备上保存儿童资料。</div><p>请陪同儿童使用，遵从医生的屏幕时间要求。若出现头痛、眼痛、重影或不适，请立即停止，持续时请就医。</p>${check('guardian','我是监护人，同意在本机建立档案',false)}${btn('enrol',db.pin?'填写昵称与年龄':'设置 4 位家长 PIN','btn')}${link('privacy','查看完整的隐私说明')}</div>`)
}
function rest(){pop('离开屏幕，休息一下',`<div class="stack"><p>活动肩膀、看看窗外。完成户外活动后再回来记录即可。今天不必把所有项目都做完。</p>${btn('back','知道了','btn')}</div>`)}
let releaseLock=null,updating=false,lockTimer=0;
function keepParent(){
 clearTimeout(lockTimer);
 if(adultOK||pendingAct)lockTimer=setTimeout(()=>{if(adultOK||pendingAct)lockParent()},120000)
}
document.addEventListener('pointerdown',keepParent);
document.addEventListener('keydown',keepParent);
function loadProduct(){
 if(typeof navigator!=='undefined'&&navigator.locks?.request){
  navigator.locks.request(key+'.writer',{ifAvailable:true},async lock=>{
   if(!lock){P=fresh();db={id:P.id,people:[P],pin:null,rev:0,version:9};lockData('另一个窗口正在使用本应用');return}
   init();render();await new Promise(resolve=>releaseLock=resolve)
  }).catch(()=>{if(!db){init();render()}})
 }else{init();render()}
}
function splash(){
 $('app').innerHTML=`<main class="shell"><section class="panel ctr"><h2>星屿飞行社</h2><p>正在打开本机档案…</p></section></main>`
}
function clearFamily(){
 if(!adultOK||page!==4||!syncSafe())return;
 if(!$('erase')?.checked)return toast('请先确认');
 try{localStorage.removeItem(key);previous=null;adultOK=false;P=fresh();db={version:9,rev:0,pin:null,id:P.id,people:[P]};go(0);toast('本机资料已清除')}catch{lockData('无法删除本机资料')}
}
function screenId(){
 let s=window.screen;return s?Math.min(s.width,s.height)+':'+Math.max(s.width,s.height)+':'+s.colorDepth:'browser'
}
function guidedSummary(){
 if(!P.guided)return `${stat('今天已玩',dur(Math.floor(used())))}${stat('已完成',finished().length)}${stat('户外打卡',P.outside.length+' 天')}`;
 return `${stat('今日游戏',dur(Math.floor(used())))}${stat('完成关卡',finished().length)}${stat('已确认遮盖',clockFmt(sum(P.patches.filter(r=>r.day===date()&&r.confirmed),r=>r.ms)))}`
}
function weekly(){
 let vals=Array.from({length:7},(_,i)=>{let d=new Date();d.setDate(d.getDate()+i-6);return date(d)}).map(k=>[k,secs(P.logs.filter(x=>x.day===k))]);
 let max=Math.max(60,...vals.map(x=>x[1]));
 return `<section class="panel"><div class="between wrap"><h3>近七天活动</h3>${tag('总计 '+dur(Math.floor(sum(vals,x=>x[1]))))}</div><div class="chart">${vals.map(([day,seconds])=>`<div class="col"><small>${seconds?dur(Math.floor(seconds)):'—'}</small><i style="height:${Math.max(2,91*seconds/max)}px"></i><small>${day.slice(5)}</small></div>`).join('')}</div><small>仅统计实际游戏时间，已扣除暂停时段。导出文件包含历史记录，请妥善保存。</small></section>`
}
function islandStage(i,lv,seed){
 const step=Math.min(2,Math.floor((seed-1)/10)),d=Math.min(10,lv+step*3);
 if(i>=17)return questStage9(i,d,step);
 if(i===15||i===16){
  let n=i===15?2+Math.floor((d-1)/2):d<=2?3:4;
  return {step,d,n,note:i===15?n+' 颗星 · 记好后按顺序点亮':n+' 选一 · '+['重复图案','四枚一组','补全中间的图案'][step],title:['启程','进阶','挑战'][step]}
 }
 const n=[d<=2?2:d<=5?3:4,2+Math.floor((d-1)/3),d>=7?5:4,2+Math.floor(d*.62),d<3?3:4][i-10];
 const note=[n+' 种食物'+(step===2?' · 看清苹果上的小星星':''),n+' 对化石 · 翻错两次会给提示',n+' × '+n+' 地图 · '+Math.min(n===5?11:7,2+d)+' 块陨石',n+' 段光轨 · '+(d<4?3:4)+' 个出口',n+' 枚信标 · '+(d<5?'直角旋转':'加入斜向旋转')][i-10];
 return {step,d,n,note,title:['启程','进阶','挑战'][step]}
}
function routeHelp(i,index){
 if(i<10)return '';
 const it=islandStage(i,P.plan.lv[i],index+1);
 return `<div class="islandGuide"><div class="between wrap"><b>${it.title} · ${it.note}</b>${tag('基础难度 '+P.plan.lv[i])}</div>
 <div class="chapters">${[0,1,2].map(s=>`<button type="button" data-do="chapter:${s}" aria-pressed="${s===it.step}" ${live?'disabled':''}>${['启程','进阶','挑战'][s]}<small>${s*10+1}–${s*10+10} 关</small></button>`).join('')}</div><small>可以随时回到前面的关卡。时间用完请休息。</small></div>`
}
function mountRoute(i){
 if(i<10||live)return;
 const sel=$('route');if(!sel)return;
 let panel=$('routeHelp');
 sel.onchange=()=>{panel.innerHTML=routeHelp(i,+sel.value)};
 sel.onchange()
}
function pickChapter(n){
 const sel=$('route');if(!sel||!sel.onchange||live||!int(n,0,2))return;
 sel.value=String(n*10);sel.onchange()
}
function gameIntro(i){
 let progress=new Set(by(i).filter(x=>x.ok).map(r=>r.seed)),j=Array.from({length:30},(_,a)=>a).find(a=>!progress.has(a+1))??0;
 let selectLevel=i>=6?field('选择关卡',select('route',Array.from({length:30},(_,s)=>'第 '+(s+1)+' 关'+(progress.has(s+1)?' · 完成':'')),j)):'';
 pop(names[i],`<div class="stack"><div class="pic tipart">${cardArt(i)}</div><h3>${P.age===0?tiny[i]:rules[i]}</h3>${selectLevel}${i>=10?'<div id="routeHelp"></div>':''}<div class="note">一次最多 ${P.plan.round} 分钟，今日还可玩 ${dur(Math.floor(remain()))}。${P.plan.still?'减弱动态已启用。':''}</div><small>请家长陪同，保持舒适距离，感到不适立即停止。</small>${btn('check:'+i,ic('play',17)+' 准备好了','btn hot','id="eyeStart"')}</div>`)
}
function familyHome(){
 let got=finished().length,owned=P.stuff.length;
 return `<div class="hero" style="--sky:${colors[P.theme][0]}"><div class="scene">${sky(P.theme)}</div><div class="poster">${room()}</div><div class="copy">${bank()}<h1>${pets[P.av]}的家</h1><p>家园 Lv. ${rank()}　·　${P.feed>=3?'星星鸟长大了':'星星鸟成长 '+P.feed+' / 3'}</p>${btn('feed',P.feed>=3?'已长大':'喂养星星鸟　'+token('coin')+' 2','btn hot',P.feed>=3?'disabled':'')}</div>${worldPicker()}</div><div class="space"></div><div class="duo"><div class="panel stack"><h3>家园商店</h3><p>金币来自完成关卡。购买后可随时摆放或收起，没有真实付费。</p><div class="shelf">${rep(goods.length,i=>btn('buy:'+i,`<span class="gift">${goods[i]}</span><small>${titles[i]}</small><small>${P.stuff.includes(i)?P.decor.includes(i)?'已摆放':'摆放':token('coin',16)+prices[i]}</small>`,'choice '+(P.decor.includes(i)?'sel':'')))}</div></div><div class="panel stack"><h3>飞行勋章</h3><div class="shelf">${[['初次启航','🛫',got>0],['小小探险家','🧭',[...tour,...heroIndex,15,16].filter(i=>count(i)>0).length>=6],['筑巢高手','🏡',owned>=3],['收藏家','🏅',stars()>=30]].map(([s,k,yes])=>`<div class="ctr"><div class="gift" style="${yes?'':'filter:grayscale(1);opacity:.45'}">${k}</div><small>${s}</small></div>`).join('')}</div><p>完成首局、体验六款游戏、拥有三件装饰、累计 30 颗星，各能获得一枚勋章。</p><h3>旅行图鉴</h3><div class="trio">${[...heroIndex,15,16,...tour].map(i=>`<div class="ctr"><div class="pic" style="border-radius:12px;${count(i)?'':'filter:grayscale(1);opacity:.5'}">${cardArt(i)}</div><small>${names[i]}</small></div>`).join('')}</div></div></div>`
}
const count=i=>by(i).filter(x=>x.ok).length;
function bank(){return `<div class="row wrap wallet">${[['star',stars()],['coin',P.coins],['gem',P.diamonds],['flame',P.torches]].map(([k,x],j)=>btn('go:2',sprite(k,20)+x,'pill','title="'+['星星','金币','钻石','火把'][j]+'"')).join('')}</div>`}
const lockedModules=()=>`<div class="panel stack"><h3>原理图解 · 训练暂不开放</h3><div class="grid">${['红蓝分视','双眼融合','立体视','翻转拍调节'].map((s,i)=>btn('preview:'+(i+17),`${ic('lock')} ${s}<small>${i===3?'需要实体镜片，本软件无法实现':'训练需医生同意后开启'}</small><small>查看原理图 →</small>`,'choice')).join('')}</div></div>`;
const home=()=>familyHome()+'<div class="space"></div>'+passport();
function select(id,options,index){return `<select id="${id}">${options.map((s,i)=>`<option ${i===index?'selected':''} value="${i}">${s}</option>`).join('')}</select>`}
function edit(add=false){if(add)return;
 pop(add?'创建飞行员':'编辑档案',`<div class="stack"><label class="field">昵称（最多 10 个字符）<input id="nick" maxlength="10" value="${add?'':esc(P.name)}" placeholder="例如：蓝莓" autocomplete="off"></label><label class="field">年龄段${select('age',ages,add?1:P.age)}</label><div><p>选择搭档</p><div class="space"></div><div class="grid">${rep(4,i=>`<label class="choice ctr" style="padding:8px;cursor:pointer">${av(i,52)}<small>${pets[i]}</small><input name="pet" type="radio" value="${i}" style="width:18px;min-height:18px;margin:8px auto" ${(add?0:P.av)===i?'checked':''}></label>`)}</div></div>${btn('commit:'+(add?1:0),'保存并使用','btn')}</div>`,add?profiles:hide)
}
function commit(add){
 let nick=$('nick').value.trim().slice(0,10),age=+$('age').value,av=+document.querySelector('input[name=pet]:checked').value;
 if(!nick||add)return toast('请输入昵称');
 {Object.assign(P,{name:nick,age,av});if(!age){P.plan.still=true;P.plan.zoom=1.25}}
 P.seen=true;db.id=P.id;save();go(0)
}
const goods=['🎈','🌷','⛺','🪁','🛴','⛲','🌻','🏰'],prices=[3,3,5,5,7,8,9,12],titles=['云朵气球','郁金香','小帐篷','彩虹风筝','滑板车','小喷泉','向日葵','糖果城堡'];
function room(){
 let t=P.theme,flower=['🥚','🐣','🐥','🐤'][Math.min(3,P.feed)];
 return art(740,350,g(375,250,1.37,island(0,0,1.16,t))+e(391,266,205,'#77b988',23)+e(388,258,204,'#adce6c',23)+g(371,207,1.48,animal(P.av,true))+`<text x="436" y="272" font-size="61">${flower}</text>`+P.decor.map(i=>`<text x="${[169,231,550,508,301,500,412,173][i]}" y="${[153,265,246,106,276,267,283,222][i]}" text-anchor="middle" font-size="${i===7?84:54}">${goods[i]}</text>`).join(''),'meet')
}
function spend(i){
 let price=i<0?2:prices[i],owned=P.stuff.includes(i);
 if(i<0&&P.feed>=3)return;
 if(!owned&&P.coins<price)return toast('金币还不够，之后再来看看吧');
 if(!owned)P.coins-=price;
 if(i<0)P.feed++;
 else{if(!owned)P.stuff.push(i);P.decor=P.decor.includes(i)?P.decor.filter(v=>v!==i):[...P.decor,i]}
 save();render()
}
const check=(id,txt,a)=>`<label class="row"><input type="checkbox" id="${id}" ${a?'checked':''}>${txt}</label>`,field=(s,a)=>`<label class="field">${s}${a}</label>`;
function choices9(m){
 return [['热身和经典',4,10],['岛屿路线',10,17],...groups9].map(([title,a,b])=>{
 const ids=Array.from({length:b-a},(_,j)=>a+j).filter(allowedByInvite);if(!ids.length)return "";
 return `<details ${a===0&&!P.guided?'hidden':''}><summary>${title} · ${b-a} 项</summary><div class="stack">${ids.map(i=>`<div class="between"><div class="grow">${check('en'+i,names[i],m.allowed[i])}</div><div style="width:110px">${select('lv'+i,Array.from({length:10},(_,a)=>'难度 '+(a+1)),m.lv[i]-1).replace('<select','<select aria-label="'+names[i]+'游戏难度"')}</div></div>`).join('')}</div></details>`
 }).join('')
}
function localTest9(put){
 try{
 let done=0;
 for(let k=0;k<50;k++){
 let node=document.createElement('div');node.innerHTML=theaterFigure(k,0);
 if(!node.querySelector('svg')||/undefined|NaN|Infinity/.test(node.innerHTML))break;
 done++
 }
 put('示范画面结构',done+' / 50',done===50)
 }catch{put('示范画面结构','请换用新版浏览器',false)}
}
function adult(){
 let m=P.plan;
 if(locked())return `<div class="stack"><div class="between wrap"><h2>${esc(P.name)} · 家长中心</h2>${btn('edit','更换伙伴与昵称')}</div>${familyIntro()}${localPanel()}</div>`;
 return `<div class="between wrap"><div class="row">${av(P.av,58)}<div><h2>${esc(P.name)} · 家长中心</h2><p>${ages[P.age]}　${storageOK?'本机档案':'本页临时档案'}</p></div></div><div class="row wrap">${btn('edit','更换伙伴与昵称')}</div></div><div class="space"></div><div class="stack">${familyIntro()}${plan6()}<div class="duo"><div class="panel stack"><h3>可玩项目和难度</h3><p>展开分类调整项目，再保存全部设置。难度仅影响游戏。</p>${choices9(m)}
${check('auto','自动调整难度',m.auto)}<small>同一项目最近两局在同一阶段、相同难度下均命中至少 85% 时升一级。本局低于 55% 时降一级。仅计完整局，热身不调级，基础范围 1–10。分龄航线与新增解谜在第 11、21 关各增加 3 级挑战，最高 10 级。此规则是游戏设计选择。</small></div><div class="panel stack"><h3>舒适与休息</h3><div class="duo">${field('单局上限（分钟）',select('round',Array.from({length:10},(_,k)=>k+1),m.round-1))}${field('每日上限（分钟）',select('cap',Array.from({length:19},(_,i)=>i+2),m.cap-2))}</div>${field('辅助目标大小（部分游戏）',select('zoom',['标准','加大 15%','加大 25%','加大 40%'],[1,1.15,1.25,1.4].indexOf(m.zoom)))}${check('still','减弱动态，萤火虫改为定点',m.still)}${check('voice','开始前朗读玩法（需本机中文语音）',P.voice)}${check('snd','游戏提示音',P.sound)}<small>以上时间是本应用的使用上限，不能作为医学建议。请根据孩子的情况缩短或停止，并遵从眼科医嘱。</small>${btn('apply','保存全部设置','btn')}</div></div>
 ${localPanel()}</div>`
}
function applyPlan(){
 let q=id=>$(id).checked,at=id=>+$(id).value;
 let allowed=games.map((s,i)=>allowedByInvite(i)?q('en'+i):P.plan.allowed[i]);
 let custom=[...new Set([0,1,2,3].map(n=>at('slot'+n)-1).filter(i=>i>=0))];
 if(custom.some(i=>!allowed[i]||!allowedByInvite(i)))return toast('自选项中有尚未启用的任务，请先更换');
 P.world=at('worldpick')-1;P.agenda=custom;
 
 P.plan={allowed,lv:games.map((s,i)=>allowedByInvite(i)?1+at('lv'+i):P.plan.lv[i]),round:at('round')+1,cap:2+at('cap'),zoom:[1,1.15,1.25,1.4][at('zoom')],auto:q('auto'),still:q('still')};P.voice=q('voice');P.sound=q('snd');save();render();toast(storageOK?'已保存当前档案的设置':'设置仅在本页生效')
}
function download(name,s,type){
 let a=document.createElement('a'),url=URL.createObjectURL(new Blob([s],{type}));a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)
}
async function deviceCheck(){
 if(live||!P||$('overlay').firstElementChild)return;
 const body=[],put=(k,s,good)=>body.push(`<div class="between wrap"><b>${k}</b><span class="tag" style="background:${good?'#def7eb;color:#126448':'#ffefcf;color:#814517'}">${s}</span></div>`);
 let keyOk=false,canvasOk=false;
 const w=document.documentElement.clientWidth,h=document.documentElement.clientHeight;
 let x=document.documentElement.scrollWidth<=w+1;
 put('当前页面宽度',w+' × '+h+(x?' · 无横向溢出':' · 请检查横向溢出'),x);
 put('本机档案',readonly?'仅可读取':storageOK?'读写已启用':'不可用',storageOK&&!readonly);
 put('多窗口保护',navigator.locks?.request?'浏览器独占锁':'仅冲突检测',!!navigator.locks?.request);
 try{
 const c=document.createElement('canvas');c.width=c.height=256;
 const ctx=c.getContext('2d');
 ctx.fillStyle='#fff';ctx.fillRect(0,0,10,10);canvasOk=ctx.getImageData(0,0,1,1).data[3]===255;
 }catch{}
 put('图形绘制',canvasOk?'像素读回通过':'请换用新版浏览器',canvasOk);
 try{const salt=hex(crypto.getRandomValues(new Uint8Array(16)));keyOk=(await pinCode('0000',salt)).length===97}catch{}
 put('PIN 所需安全接口',keyOk?'可用':'请使用安全连接',keyOk);
 const touch=navigator.maxTouchPoints>0;
 localTest9(put);put('输入设备',touch?'支持触摸':'鼠标或键盘',true);
 if(live||$('overlay').firstElementChild)return;
 pop('本机环境检查',`<div class="stack">${body.join('')}<p>只检查当前浏览器的基础功能，不会保存测试记录。此检查无法验证屏幕实际亮度、触摸精度或医学效果。</p>${btn('back','知道了','btn')}</div>`)
}
function info(){
 pop('给家长的说明',`<div class="stack"><div class="note">星屿飞行社是家庭视觉小游戏，尚未经过临床有效性验证。它不测视力，也不提供诊疗建议。游戏分数不能推算视力或判断治疗效果。不得根据游戏阈值改变遮盖处方。</div><p>请由成人陪同，按医生要求佩戴眼镜、控制屏幕时间。不要因游戏分数改变遮盖的眼别、时长或用药。若医生要求限制屏幕，先确认是否适合玩。出现眼痛、头痛、重影、眩晕或视物不清时立即停止，症状持续或反复请就医。</p><h3>为什么不把游戏分数当成视力？</h3><p>美国 PEDIG 的一项随机试验研究了 385 名 5 至不足 13 岁儿童，比较特定双眼 iPad 游戏与部分时间遮盖。16 周结果未能证明该游戏不劣于遮盖。本应用中的普通游戏与试验干预不同，不能套用该研究的疗效或剂量。</p>
 <a href="https://pubmed.ncbi.nlm.nih.gov/27812703/" target="_blank" rel="noopener noreferrer">Holmes 等，JAMA Ophthalmology，2016 ↗</a><a href="https://aapos.org/glossary/amblyopia" target="_blank" rel="noopener noreferrer">美国儿童眼科与斜视协会 · 弱视 ↗</a>
 <p>档案保存在当前浏览器，无后台同步，不调用摄像头。用户端联网核验授权并请求部分关卡。朗读仅使用设备已安装的中文声音。外部文献链接需联网。</p>${btn('back','我知道了','btn')}</div>`)
}
let audio;
function tone(f=650){
 if(!P.sound)return;try{
 audio=audio||new (window.AudioContext||window.webkitAudioContext)();if(audio.state==='suspended')audio.resume().catch(()=>{});
 let osc=audio.createOscillator(),amp=audio.createGain(),t=audio.currentTime;
 osc.type='sine';osc.frequency.value=f;osc.connect(amp);amp.connect(audio.destination);amp.gain.value=.0001;amp.gain.exponentialRampToValueAtTime(.06,t+.02);amp.gain.exponentialRampToValueAtTime(.0001,t+.19);osc.start();osc.stop(t+.22)
 }catch{}
}
function say(i){
 let s=window.speechSynthesis,v=s?.getVoices().find(x=>x.localService&&/^zh/i.test(x.lang));if(!v)return toast('本机未找到离线中文声音，请阅读玩法');
 let u=new SpeechSynthesisUtterance(P.age===0?tiny[i]:rules[i]);u.voice=v;u.lang=v.lang;u.rate=.89;s.cancel();s.speak(u)
}
function report(){
 if(!adultOK)return '';
 const rows=P.logs.filter(r=>advanced()||r.day>=getSpan9()).slice(-60).reverse();
 return `<div class="stack"><div class="between wrap"><h2>${esc(P.name)}的成长记录</h2>${exportable()?btn('csv',ic('download')+' CSV 导出','soft',P.logs.length?'':'disabled'):tag('基础查看')}</div>
 <div class="trio">${guidedSummary()}</div>${weekly()}${monthly9()}
 <section class="panel stack"><h3>活动明细</h3>${rows.length?`<div class="scroll"><table><thead><tr><th>时间</th><th>游戏</th><th>命中 / 尝试</th><th>时长</th><th>状态</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${r.day} ${r.time}</td><td>${names[r.i]}</td><td>${r.i<6?'—':r.hits+' / '+r.tries}</td><td>${r.sec.toFixed(1)} 秒</td><td>${esc(r.reason)}</td></tr>`).join('')}</tbody></table></div>`:'<p>还没有游戏记录。</p>'}</section></div>`
}
function csvText(){
 const header=['日期','开始时间','游戏','编号关卡','难度','命中','尝试','准确率%','实际时长秒','结束原因','减动效','缩放'];
 let rows=P.logs.map(x=>[x.day,x.time,names[x.i],x.seed,x.lv,x.hits,x.tries,x.accuracy,x.sec,x.reason,x.still?'是':'否',x.zoom]);
 function safe(v){let s=String(v??'');if(typeof v==='string'&&/^[ \t\r\n]*[=+@-]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'}
 return '\uFEFF'+[header,...rows].map(r=>r.map(safe).join(',')).join('\r\n')
}
function csv(){if(!adultOK||!exportable())return;download('SkyIsles-v9.0-'+date()+'.csv',csvText(),'text/csv;charset=utf-8')}
const directions=['↑ 上','→ 右','↓ 下','← 左'],labels=[directions,['横条','竖条'],['偏左','偏右'],directions,[],directions],dpr=()=>Math.max(.35,window.devicePixelRatio||1);
const stamp=(now=new Date)=>[now.getHours(),now.getMinutes(),now.getSeconds()].map(pad).join(':');
const todaySet=()=>{let a=Math.floor(Date.parse(date())/86400000)%4;return [0,1,2+a,2+(a+1)%4]};
const nextToday=()=>nextGame();
function entry(i){
 if(live||!syncSafe()||!int(i,0,45))return;
 if(!ready())return setup();if(!available(i))return toast('这个项目已由家长关闭');
 if(restDay())return pop('今天是休息日','<p>周计划安排了离屏休息。今天可以阅读家庭科普，或去户外走走。</p>'+btn('back','知道了','btn'));
 if(remain()<=0)return pop('今日游戏已结束',`<p>不要继续加时。请放下屏幕远眺，按医嘱安排户外活动。</p><div class="space"></div>${btn('go:0','返回营地','btn')}`);
 gameIntro(i);mountRoute(i)
}
window.startPlay=function(c,o){
const g=c.getContext("2d"),{type,seed,theme,age,level,avatar,still}=o,pi=Math.PI,tau=2*pi,
{cos,sin,min,max,round,abs,floor,hypot}=Math,cl=(v,n,m)=>max(n,min(m,v)),z=o.zoom||1,
pal=[["#171848","#5854ac","#817fee","#c1aaff","#98edff"],["#082655","#106991","#3c9fbe","#88e6dc","#adf3ff"],["#371d55","#aa5287","#df86ac","#ffccb5","#ffe88e"],["#092c49","#177a87","#3fb599","#ace3ac","#d2ffbf"]][theme],
[ink,sky,hill,light,aqua]=pal,paint=["#fc705c","#08b4ce","#905bff","#ff923f"][avatar],gold="#ffcf47",white="#fff",
fly=type=="fly",race=type=="race",draw=type=="draw",match=type=="match",d=(level-1)/9,k=age/4;
let rand=(seed+17)*4451+theme*7,r=()=>((rand=Math.imul(rand,1664525)+1013904223>>>0)/4294967296),ri=n=>floor(n*r()),
W,H,S,x,y,A,B,t=0,last=0,frame,dead=false,paused=false,lock=0,attempt=0,hit=0,total=6+round(3*d+3*k),
choice=0,lane=1,car=1,goal=1,progress=0,correct=0,opts=[],spots=[],blink,uid,dir=0,trail=0;
const stars=Array.from({length:70},()=>[r(),r(),r()]),events=[],
on=(el,key,f)=>{el.addEventListener(key,f);events.push(()=>el.removeEventListener(key,f))},
color=(a,b,y0=0,y1=H)=>{let q=g.createLinearGradient(0,y0,0,y1);q.addColorStop(0,a);q.addColorStop(1,b);return q},
done=(f,s,w)=>{if(f){g.fillStyle=f;g.fill()}if(s){g.lineWidth=w;g.strokeStyle=s;g.stroke()}},
box=(x,y,w,h,b,f,s,l)=>{g.beginPath();g.rect(x,y,w,h);done(f,s,l)},
oval=(x,y,a,b,f,s,w)=>{g.beginPath();g.ellipse(x,y,a,b,0,0,tau);done(f,s,w)},
dot=(x,y,a,...q)=>oval(x,y,a,a,...q),
line=(p,f,s,w)=>{g.beginPath();for(let i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);if(f)g.closePath();done(f,s,w)},
txt=(v,x,y,h,f=ink)=>{g.textAlign="center";g.textBaseline="middle";g.fillStyle=f;g.font="bold "+h+"px system-ui,sans-serif";g.fillText(v,x,y)},
move=(x,y,s)=>{g.save();g.translate(x,y);g.scale(s,s)},
star=(x,y,a)=>{
move(x,y,a);
let q=[];for(let i=0;i<10;i++){let b=i*pi/5-pi/2,m=i%2?.57:1;q.push(cos(b)*m,sin(b)*m)}
dot(0,0,1.14,"#ffdd682d");line(q,color("#fff58f","#ff9a16",-1,.9),white,.09);
oval(-.11,-.48,.08,.15,white);if(age<2){for(let h of [-1,1])oval(h*.21,.04,.07,.115,ink)}
g.restore()
},
back=()=>{
box(0,0,W,H,0,color(ink,sky));
for(let [a,b,m] of stars){let yy=((b+t*m*.045)%1)*H;dot(a*W,yy,.5+1.5*m,"#ffffff88")}
move(W*(.14+seed%5*.17),H*.15,S*.085);g.rotate(-.32);dot(0,0,1,color(hill,ink,-1,1));oval(0,0,1.61,.35,null,light,.1);dot(0,-.27,.71,hill);
g.restore()
},
ship=(x,y,a)=>{
move(x,y,a);line([-.18,.55,0,1.3+.12*sin(t*23),.18,.55],aqua);
line([-.6,.23,-.92,.67,-.88,.1,-.22,-.42,.22,-.42,.88,.1,.92,.67,.6,.23],paint,ink,.06);
oval(0,-.07,.41,.87,white,ink,.05);box(-.28,.5,.56,.25,.09,hill);dot(0,-.25,.27,ink);dot(-.06,-.32,.125,aqua);
line([-.26,-.72,0,-1,.26,-.72],paint);g.restore()
},
flight=()=>{
back();
let a=min(W/8.65,H/9.2,max(21,o.angular*(1.22-.47*d)*z)),n=1+floor(d*3)+floor(k);
for(let i=0;i<=n;i++){
let slot=opts[i],xx=W*(.18+slot%3*.32)+a*.31*sin(t*(.74+d)+i),yy=H*(.205+floor(slot/3)*.25)+a*.24*sin(1.1*t+i*5);
if(i===0){x=xx;y=yy;A=a;star(xx,yy,a)}
else{dot(xx,yy,a*.71,color(light,hill,yy-a,yy+a),aqua,1.7);dot(xx-a*.22,yy-a*.25,a*.17,"#ffffffad")}
}
let p=W*.5+S*.14*sin(t+seed),q=H*.885;
if(blink)line([p,q,blink.x,blink.y],null,blink.ok?aqua:"#ffad98",4);
ship(p,q,min(42,S*.083))
},
road=()=>{
let h=H*.307,m=min(W*.79,H*1.52),turn=sin(t*.74+seed)*m*.072,
mid=p=>W/2+turn*(1-p)*(1-p), laneX=(j,p)=>mid(p)+(j-1)*(p*.86+.14)*m*.41,
Y=p=>h+(H-h)*p,pers=p=>m*(.09+.54*p);
box(0,0,W,H,0,color(sky,light,0,h));dot(W*.78,h*.42,h*.23,"#fff8c4");
for(let j=0;j<2;j++){let a=[0,H];for(let i=-2;i<=22;i++)a.push(i*W/20,h*(.83+.16*j-.16*sin(i*1.6+seed+j*4)-.07*cos(i+seed)));a.push(W,H);line(a,j?sky:hill)}
box(0,h,W,H-h,0,color(hill,light,h,H));
let shift=(t*.72)%1;
for(let j=0;j<36;j++){
let p=j/36,e=p*p,b=(p+1/36)**2,u=mid(e),v=mid(b),a=pers(e),f=pers(b);
line([u-a,Y(e)-1,u+a,Y(e)-1,v+f,Y(b),v-f,Y(b)],"#354263");
for(let sign of [-1,1]){
line([u+sign*a,Y(e)-1,v+sign*f,Y(b)],null,(floor((p-shift)*12)%2)?white:paint,1+a*.047);
if(floor((p-shift)*8)%2)line([u+sign*a/3,Y(e)-1,v+sign*f/3,Y(b)],null,"#fff6c9",1+a*.012)
}
}
for(let i=0;i<5;i++)for(let sign of [-1,1]){
let p=((i+shift)/5)**2,xx=mid(p)+sign*pers(p)*1.38,yy=Y(p),a=S*(.019+.055*p);
line([xx,yy,xx,yy-a*1.4],null,ink,a*.16);
line([xx-a*.81,yy-a*.5,xx,yy-a*2.5,xx+a*.81,yy-a*.5],sky);dot(xx,yy-a*1.3,a*.2,aqua)
}
let f=still?.46:.05+.64*progress**1.45;
x=laneX(goal,f);y=Y(f);
star(x,y,min(S*.104,(o.angular*(.71+f*.65))*z));
move(laneX(car,.76),Y(.76),min(m*.131,H*.092));
oval(0,.65,1.08,.32,"#15193488");
for(let i of [-1,1])box(i*.8-.19,.12,.38,.67,.11,"#14162e");
box(-.75,-.8,1.5,1.26,.34,paint,white,.04);box(-.59,-.7,1.18,.64,.21,color(aqua,ink,-.7,-.05));
box(-1,-.22,2,.8,.16,paint,ink,.055);box(-.88,.35,1.76,.16,.06,ink);
for(let i of [-1,1])box(i*.68-.2,-.08,.4,.25,.08,"#fff7ad",white,.045);
box(-.24,.01,.48,.25,.035,white);g.restore();
for(let i=0;i<3;i++){let xx=W*(i+.5)/3;box(xx-23,H-32,46,27,10,i===lane?white:"#172143aa");txt(i+1,xx,H-18,15,i===lane?ink:white)}
};
let shape=seed%6,raw=[
[0,-.38,.48,-.78,.85,-.54,.89,-.05,0,.88,-.89,-.05,-.85,-.54,-.48,-.78],
[-.86,-.1,-.75,-.9,-.31,-.53,.31,-.53,.75,-.9,.86,-.1,.69,.48,.28,.8,-.28,.8,-.69,.48],
[-.9,0,-.42,-.46,.06,-.57,.5,-.25,.96,-.62,.96,.62,.5,.25,.06,.57,-.42,.46],
[-.03,-.88,.67,-.33,.88,.47,.49,.83,-.49,.83,-.88,.47,-.67,-.33],
[-.64,-.31,-.53,-.95,-.19,-.9,0,-.33,.19,-.9,.53,-.95,.64,-.31,.87,.12,.61,.71,0,.9,-.61,.71,-.87,.12],
Array.from({length:10},(_,i)=>[sin(i*pi/5)*(i%2?.53:1),-cos(i*pi/5)*(i%2?.53:1)]).flat()
][shape],dirty=false;
if(draw){raw=raw.slice();if(seed%4===1||seed%4===2){for(let i=0;i<raw.length;i+=2)raw[i]*=-1}let phi=((seed-1)%5-2)*.10;for(let j=0;j<raw.length;j+=2){let a=raw[j],b=raw[j+1];raw[j]=a*cos(phi)-b*sin(phi);raw[j+1]=a*sin(phi)+b*cos(phi)}raw.push(raw[0],raw[1]);total=raw.length/2}
let flip=seed%4===1||seed%4===2?-1:1;
function art(){
box(0,0,W,H,0,color("#f7faff","#e6f3fd"));let a=S*.39,q=W*.5,v=H*.5;
for(let i=20;i<W;i+=34)for(let j=16;j<H;j+=34)dot(i,j,1.2,"#d4e0f0");
spots=[];for(let j=0;j<total;j++)spots.push([q+raw[j*2]*a,v+raw[j*2+1]*a]);
let p=spots.flat();
line(p,attempt===total?light:"#ffffffaf");
move(q,v,a);g.rotate(((seed-1)%5-2)*.10);g.scale(flip,1);
if(shape===2){
dot(-.49,-.05,.12,white);dot(-.48,-.04,.075,ink);line([-.08,-.05,.21,-.2,.21,.18],null,paint,.052)
}else if(shape===3){
dot(0,-.22,.17,aqua,sky,.06);box(-.17,.24,.34,.53,.05,paint);dot(.06,.51,.039,white);
for(let f of [-1,1])box(f*.42-.087,.19,.174,.17,.04,sky)
}else{
let a=shape===0?.02:.1;
for(let j of [-1,1]){oval(j*.22,a,.052,.08,ink);oval(j*.31,a+.115,.07,.035,"#ffadbc")}
line([-.075,a+.124,0,a+.18,.075,a+.124],null,ink,.034)
}
g.restore();
A=min(24,max(11,o.angular*(.68-.21*d)*z),S*.057);
g.setLineDash([6,8]);line(p,null,"#637698",3);g.setLineDash([]);
if(attempt>1)line(p.slice(0,attempt*2),null,paint,min(9,S*.018));
for(let j=attempt;j<total-1;j++)dot(...spots[j],A*.46,white,sky,2.3);
for(let j=0;j<attempt;j++)dot(...spots[j],A*.58,paint,white,2);
if(attempt<total){
[x,y]=spots[attempt];dot(x,y,A*(1.4+.13*sin(t*4)),"#ffca3b48");dot(x,y,A,gold,ink,2);txt(attempt+1,x,y,min(19,A));
}
}
function ring(x,y,a,angle){
let b=angle*pi/4,e=.58-.28*d;g.save();g.lineCap="butt";g.beginPath();g.arc(x,y,a,b+e,b+tau-e);done(null,ink,a*(.46-.114*d));g.restore()
}
function test(){
box(0,0,W,H,0,"#f0f4fb");
let n=opts.length,cols=W>H*.93||n===2?n:2,rows=Math.ceil(n/cols),a=min(165,W/(cols+.33),H*.55/rows),b=min(145,S*.30);
A=.443*a;B=min(A*.665,o.angular*(.82-.24*d)*z);
let top=H*.225;
box(W*.5-b/2,top-b/2,b,b,b*.22,white,sky,3);
ring(W*.5,top,b*.252,dir);
let yy=H*.43;
line([W*.2,yy,W*.8,yy],null,"#d8e0ef",2);
box(W/2-88,yy-16,176,32,10,"#f0f4fb");txt("找出相同的缺口方向",W/2,yy,15);
spots=opts.map((h,i)=>{
let row=floor(i/cols),p=W/2+(i%cols-(min(cols,n-row*cols)-1)/2)*a,q=H*.723+(row-(rows-1)/2)*a;
let edge=blink&&i===correct?"#12836d":blink&&i===choice?"#d46a42":"#d1dbed";
box(p-A,q-A,2*A,2*A,A*.22,white,edge,blink&&(i===correct||i===choice)?4:2);
ring(p,q,B,h);dot(p-A*.77,q-A*.77,min(12,A*.19),"#e3edfe");txt(i+1,p-A*.77,q-A*.77,min(14,A*.25));
return [p,q]
})
}
function shuffle(a){
for(let j=a.length-1;j;j--){let h=ri(j+1),q=a[h];a[h]=a[j];a[j]=q}return a
}
function next(){
lock=0;blink=null;progress=0;
if(match){
let n=d<.25&&age===0?2:d<.45?3:4;
opts=shuffle(d<.6?[0,2,4,6]:[0,1,2,3,4,5,6,7]).slice(0,n);correct=ri(n);dir=opts[correct]
}
if(fly){let prev=opts[0];opts=shuffle([0,1,2,3,4,5,6,7,8]);if(prev===opts[0])opts.reverse()}
if(race)goal=attempt?(goal+1+ri(2))%3:ri(3)
}
function score(ok,xx=x,yy=y){
if(dead||paused||lock||attempt>=total)return;
if(ok)hit++;attempt++;
blink={x:xx,y:yy,ok};lock=draw&&attempt<total?0:match?.76:.56;
if(!lock)blink=null;
o.onUpdate(hit,attempt,total);
}
function trace(px,py,u,v,first){
if(attempt>=total)return;
for(let j=0;j<total&&attempt<total;j++){
let [xx,yy]=spots[attempt],dx=px-u,dy=py-v,
q=cl(((xx-u)*dx+(yy-v)*dy)/max(1,dx*dx+dy*dy),0,1);
if(hypot(xx-u-q*dx,yy-v-q*dy)>max(20,A*1.54)){
if(first)dirty=true;
break
}
score(!dirty,xx,yy);dirty=false;if(first)break;u+=q*dx;v+=q*dy
}
}
function choose(n){
if(race){lane=cl(n,0,2);if(still){car=lane;score(lane===goal)}}
else if(match&&spots[n]){choice=n;score(n===correct,...spots[n])}
}
const pos=e=>{let b=c.getBoundingClientRect();return [(e.clientX-b.left)*W/(b.width||1),(e.clientY-b.top)*H/(b.height||1)]};
let px=0,py=0,style=c.style.touchAction;
c.style.touchAction="none";
on(c,"pointerdown",e=>{
if(dead||lock||paused||uid!=null||e.button>0)return;
if(e.cancelable)e.preventDefault();
let [u,v]=pos(e);
if(fly)score(hypot(x-u,y-v)<max(A*1.1,22),u,v);
else if(race)choose(hypot(u-x,v-y)<max(20,S*.084)?goal:floor(3*u/W));
else if(match)choose(spots.findIndex(([a,b])=>abs(u-a)<A&&abs(v-b)<A));
else{uid=e.pointerId;try{c.setPointerCapture(uid)}catch{}px=u;py=v;trace(u,v,u,v,true)}
});
on(c,"pointermove",e=>{
if(dead||paused||lock||!draw||uid==null||uid!==e.pointerId)return;
let [u,v]=pos(e);trace(u,v,px,py,false);px=u;py=v
});
for(let s of ["pointerup","pointercancel","lostpointercapture"])on(c,s,e=>{if(e.pointerId===uid)uid=null});
on(window,"keydown",e=>{
if(paused||dead||lock||e.repeat||e.ctrlKey||e.altKey||e.metaKey||!(race||match))return;
if(/^[1-4]$/.test(e.key)&&(!race||+e.key<4))choose(+e.key-1);
else if(race&&!still&&(e.key==="ArrowLeft"||e.key==="ArrowRight")){e.preventDefault();choose(lane+(e.key==="ArrowLeft"?-1:1))}
});
function destroy(){
dead=true;cancelAnimationFrame(frame);for(let f of events.splice(0))f();c.style.touchAction=style
}
function paintFrame(){
let b=c.getBoundingClientRect(),p=min(window.devicePixelRatio||1,2);
W=max(1,b.width);H=max(1,b.height);S=min(W,H);
if(c.width!==round(W*p)||c.height!==round(H*p)){c.width=round(W*p);c.height=round(H*p);uid=null}
g.setTransform(p,0,0,p,0,0);g.lineCap="square";g.lineJoin="miter";
(fly?flight:race?road:draw?art:test)();
if(blink){
let v=blink.ok?"命中！":"再试试",h=blink.ok?"#05725c":"#a14521";
if(draw)v="完成！";
box(W/2-47,6,94,30,14,h);txt(v,W/2,21,15,white);
if(fly||race)dot(blink.x,blink.y,27,null,white,3)
}
}
function loop(now){
if(dead||paused)return;
let dt=last?cl((now-last)/1000,0,.08):0;last=now;
if(lock){
lock-=dt;
if(lock<=0){
if(attempt>=total){destroy();o.onEnd({hits:hit,tries:attempt,total});return}
next()
}
}else if(!still){
t+=dt;
if(race){car+=(lane-car)*min(dt*14,1);progress+=dt/(4.2-1.35*d-.62*k);if(progress>=1)score(lane===goal)}
}
if(!dead&&!paused){paintFrame();frame=requestAnimationFrame(loop)}
}
next();paintFrame();frame=requestAnimationFrame(loop);
o.onUpdate(0,0,total);
return {pause(v){if(dead||paused===!!v)return;paused=!!v;last=0;uid=null;cancelAnimationFrame(frame);if(!paused)frame=requestAnimationFrame(loop)},destroy}
};
function classicStart(s){
 if(s.i>=17){s.engine=startQuest9(s);return}
 let i=s.i,field=$('field');$('over').style.pointerEvents='none';$('cue').textContent=(i>=15?'新航线':i>=10?vAge[i-10]:'趣味工坊')+' · 第 '+s.seed+' 关'+(i>=10?' · '+islandStage(i,s.lv,s.seed).title:'');
 s.engine=(i>=10?startWorld:window.startPlay)(field,{index:i-10,type:['fly','race','draw','match'][i-6],level:s.lv,seed:s.seed,theme:P.theme,age:P.age,avatar:P.av,still:s.mode,zoom:s.zoom,angular:px(s.cal,1),onUpdate(h,n,tot){
 if(live!==s)return;if(h>s.t.hits){let note=[523,587,659,784,880,1046][(h-1)%6];tone(note);if(h===tot&&!s.mode){let active=s;setTimeout(()=>{if(active===live&&!active.paused)tone(1046)},135)}}s.t.hits=h;s.t.n=n;$('steps').textContent=n+' / '+tot;$('progress').style.width=100*n/tot+'%';
 if(P.guided&&n>=Math.ceil(tot/2)&&!s.asked&&n<tot){s.asked=true;pause('spot')}
 },onEnd(){if(live===s)finish('完成')}})
}
function begin(i,coach=false,pack=null){
 if(coach||i<4||(i>=17&&i<=41&&!pack))return;
 if(!$('eyeStart')||!ready()||!syncSafe()||!available(i))return;
 if(live)return;
 if(!remain()||restDay())return go(0);
 let selectedRoute=i>=6?Number($('route')?.value):0;hide();let m=P.plan,lv=m.lv[i],now=new Date(),left=remain();
 let s=live={i,pack,coach,lesson:[],feedback:false,day:date(now),time:stamp(now),id:uid(),lv,age:P.age,cal:sessionCal(P.cal,dpr()),t:newTrack(i,lv,m.zoom),max:Math.min(left,m.round*60),limit:left<=m.round*60?'今日到时':'单局到时',used:0,at:performance.now(),paused:false,phase:'run',checks:[],checksAt:Math.ceil(dose(i)/2),asked:false,mode:m.still,zoom:m.zoom,record:-1,wait:false,ms:0,focus:0,last:0};
 s.seed=i>=6?clamp(Math.floor(selectedRoute)||0,0,29)+1:null;document.body.classList.add('playing');$('game').innerHTML=`<div class="row gamebar"><b>${names[i]}</b>${tag(P.guided?'左眼':'普通')}<div class="grow"></div><span id="steps"></span><b id="time"></b>${btn('pause',ic('pause',17)+' 暂停','soft')}</div>
 <div class="track"><i id="progress"></i></div><div class="hint" id="labHint">${P.age===0?tiny[i]:rules[i]}</div><div id="arena" class="arena"><canvas id="field" aria-label="${skills[i]}"></canvas><div id="over"></div></div><div class="answerbar" id="answers"></div><div class="ctr small" id="cue" aria-live="polite"></div>`;
 if(P.voice&&!coach)say(i);tone();if(!checkpoint())return;
 s.timer=setInterval(tick,100);s.onResize=()=>{if(live===s&&!s.paused){if(!sameScreen(s))return finish('校准失效');pause()}};window.addEventListener('resize',s.onResize);
 tick();if(live===s){if(i>=6)classicStart(s);else newTrial()}
}
function elapsed(s){return s.used+(s.paused?0:Math.max(0,performance.now()-s.at)/1000)}
const sameScreen=s=>(!s.cal.display||s.cal.display===screenId())&&Math.abs(dpr()-s.cal.r)<.01&&Math.abs((window.visualViewport?.scale||1)-1)<.01;
function tick(){
 let s=live;if(!s||s.paused)return;
 if(!allowedByInvite(s.i))return finish('授权变更');
 if(date()!==s.day)return finish('跨日结束');
 if(!sameScreen(s))return finish('校准失效');
 if(document.hidden)return pause();
 let t=elapsed(s);
 if(t>=s.max)return finish(s.limit);
 $('time').textContent=dur(Math.ceil(s.max-t));
 if(t-s.last>2){s.last=t;checkpoint()}
}
function rawRecord(s,reason){
 let ok=reason==='完成',t=s.t,i=s.i,ev=estimate(t,s.cal.valid,ok),isFun=i===4||i===5,sec=Math.min(s.max,Math.ceil(elapsed(s)*1000)/1000);
 if(reason==='校准失效'){ev.why='屏幕缩放或设备像素比已改变，请重新校准'}
 if(reason==='设备不可达'){ev.why=unreachable+' · '+t.warning;ev.threshold=null;ev.unit=''}
 if(s.coach){ev.why='规则示范 · 不计成绩和奖励';ev.threshold=null;ev.unit=''}
 return {...(s.coach?{lesson:s.lesson.slice()}:{}),id:s.id,i,seed:s.seed,day:s.day,time:s.time,eye:P.guided?'左眼':'普通',lv:s.lv,age:s.age,cal:{...s.cal},zoom:s.zoom,still:s.mode,sec,reason,ok,hits:isFun?null:t.hits,tries:isFun?null:t.n,accuracy:isFun||!t.n?null:rounding(100*t.hits/t.n,2),trials:t.trials.slice(),turns:t.turns.slice(),checks:s.checks.slice(),warning:t.warning,request:t.bad??null,cpd:i===1&&!s.coach&&s.cal.valid?12:null,stars:ok?3:0,coins:ok?4:0,diamonds:Number(ok&&i===0),torches:Number(ok&&i===1),...ev}
}
function putRecord(s,rec){if(s.record<0)s.record=P.logs.length;P.logs[s.record]=rec}
function checkpoint(){if(!live)return false;putRecord(live,rawRecord(live,'后台保存'));return save()}
const pickRandom=n=>Math.floor(Math.random()*n);
function fitCanvas(s){
 let c=$('field'),b=$('arena').getBoundingClientRect(),r=dpr();c.width=Math.max(1,Math.round(b.width*r));c.height=Math.max(1,Math.round(b.height*r));
 return c
}
function updateSteps(s){
 $('steps').textContent=s.t.n+' / '+dose(s.i);$('progress').style.width=s.t.n/dose(s.i)*100+'%';
}
function newTrial(again=false){
 let s=live;if(!s||s.paused)return;
 let {i,t}=s;
 s.wait=false;s.responded=false;updateSteps(s);$('over').innerHTML='';
 if(!again){s.answer=pickRandom(i===4?9:labels[i].length);s.focus=0}
 $('answers').innerHTML=labels[i].map((v,j)=>btn('ans:'+j,`<small>${j+1}</small> ${v}`,'soft')).join('');
 $('cue').textContent='热身 · 只记完成与用时';
 const c=fitCanvas(s);if(Math.min(c.width,c.height)<66)return finish('窗口过小');
 warm(s,c,{extent:px(s.cal,1.16*s.zoom)*s.cal.r});
}
function warm(s,c,a){
 let i=s.i,box=$('over'),r=s.cal.r,w=c.width/r,h=c.height/r,d=clamp(a.extent/r,10,Math.min(w,h)/4),side=Math.min(w,h);
 if(side<144||s.cal.valid&&a.extent>side/4)return finish('窗口过小');
 if(i===4){
  let gap=Math.min(side/3,Math.max(48,px(s.cal,2.8)*s.zoom));
  box.innerHTML=`<div class="boxes" style="width:${gap*3}px;height:${gap*3}px">${rep(9,k=>btn('ans:'+k,sprite(k===s.answer?'chest':'ore',Math.min(d,gap*.76)),'seek',`aria-label="位置 ${k+1}" id="bx${k}"`))}</div>`;
  $('bx'+s.focus).classList.add('selected')
 }else{
  let travel=Math.min(side*.32,px(s.cal,3.1)),duration=clamp(1000*fromPx(s.cal,travel)/(1.85+s.lv*.15),450,2400),dc=[0,1,0,-1][s.answer],dr=[-1,0,1,0][s.answer];
  box.innerHTML=btn('ans:'+s.answer,sprite('fly',d),'bug','id="bug" aria-label="萤火虫"');
  let b=$('bug'),start=performance.now();s.wait=true;
  function fly(now){
   if(live!==s||s.paused||s.phase!=='run')return;
   let a=s.mode?1:clamp((now-start)/duration,0,1);
   b.style.left=(w/2+travel*dc*a)+'px';b.style.top=(h/2+travel*dr*a)+'px';
   if(a<1)s.raf=requestAnimationFrame(fly);else{s.wait=false;$('cue').textContent='萤火虫停好了，点它或选择方向'}
  }fly(start)
 }
}
function answer(j){
 let s=live;if(!s||s.i>=6||s.paused||s.wait||s.phase!=='run'||!int(j,0,s.i===4?8:labels[s.i].length-1))return;
 tick();if(live!==s||s.paused||!syncSafe())return;
 let i=s.i,t=s.t,ok=s.answer===j;
 if(i>=4){if(!ok){$('cue').textContent='再找找看';return}t.n++}
 updateSteps(s);if(ok)tone(800);
 if(t.warning&&s.cal.valid&&t.n<dose(i))return finish('设备不可达');
 if(t.n===dose(i)){if(t.warning){t.warning='';delete t.bad}return finish('完成')}
 s.wait=true;s.responded=true;$('cue').textContent=i>=4?'找到了！':ok?'已答对':'已记录';
 s.frame=setTimeout(()=>{if(live===s&&!s.paused)newTrial()},s.mode?120:270)
}
function pause(kind='pause'){
 let s=live;if(!s||s.paused)return;
 if(elapsed(s)>=s.max)return finish(s.limit);
 s.used=elapsed(s);s.paused=true;s.engine?.pause(true);s.repeat=kind==='spot'?false:!s.responded;s.phase=kind==='spot'?'spot':'pause';clearTimeout(s.frame);cancelAnimationFrame(s.raf);window.speechSynthesis?.cancel();
 $('arena').style.visibility='hidden';
 if(!checkpoint())return;
 if(kind==='spot')pop('眼罩还贴好吗？',`<div class="stack"><p>请如实选择。两种回答都不发奖励，计时已暂停。</p>${btn('stays','还贴着','btn')}${btn('lost','掉了')}${btn('quit','结束并保存')}</div>`,null);
 else pop('游戏已暂停',`<div class="stack"><p>休息时间不会计入游戏。如有不舒服，请告诉家长。</p>${btn('resume','继续','btn')}${P.guided?btn('lost','眼罩掉了'):''}${btn('quit','结束并保存')}</div>`,null)
}
function resume(verified=false){
 let s=live;if(!s||!s.paused||!verified&&s.phase!=='pause'||!syncSafe())return;
 if(!allowedByInvite(s.i))return finish('授权变更');
 if(date()!==s.day)return finish('跨日结束');if(!sameScreen(s))return finish('校准失效');
 hide();s.at=performance.now();s.paused=false;s.phase='run';$('arena').style.visibility='visible';if(s.engine)s.engine.pause(false);else newTrial(s.repeat)
}
function finish(reason){
 let s=live;if(!s)return;
 if(!allowedByInvite(s.i))reason='授权变更';
 if(s.phase==='spot')eventLog(s.i,'未回答');
 s.engine?.destroy();clearInterval(s.timer);clearTimeout(s.frame);cancelAnimationFrame(s.raf);window.removeEventListener('resize',s.onResize);window.speechSynthesis?.cancel();
 if(s.coach&&reason==='完成')reason='主动结束';
 if((reason==='完成'||reason==='示范结束')&&elapsed(s)>=s.max)reason=s.limit;
 let r=rawRecord(s,reason),i=s.i;live=null;putRecord(s,r);
 if(r.ok){
  P.coins+=r.coins;P.diamonds+=r.diamonds;P.torches+=r.torches;
  if(P.plan.auto&&(i<4&&r.cal.valid||i>=6)){
   let prev=by(i).filter(x=>x.ok&&(i>=6||x.cal.valid)&&x.id!==r.id).at(-1);
   P.plan.lv[i]=clamp(r.lv+(r.accuracy<55?-1:r.accuracy>=85&&prev?.accuracy>=85&&prev.lv===r.lv&&(i<10||islandStage(i,r.lv,r.seed).step===islandStage(i,prev.lv,prev.seed).step)?1:0),1,10)
  }
 }
 hide();$('game').innerHTML='';if(!save())return;go(0);
 if(reason==='离开页面'||locked())return;
 if(s.coach)return pop(reason,`<div class="stack"><h3>${names[i]} · 已练 ${s.lesson.length} / 3 题</h3><p>示范用时 ${Math.ceil(r.sec)} 秒，已计入今天的游戏时间。没有发放奖励，不会改变难度。</p><div class="note">${coachCards[i][4]}</div>${btn('go:0','返回今日任务','btn')}${remain()&&reason==='示范结束'?btn('entry:'+i,'重新核对后进入练习'):''}</div>`);
 let advice=remain()<=0||nextToday()===undefined?'请放下屏幕远眺休息，再和家人安排户外活动。':'休息一下再决定是否继续，不需要完成所有项目。';
 pop(r.ok?'关卡完成':reason,`<div class="stack">${storyDone(s,r)}<b>${names[i]} · ${dur(Math.ceil(r.sec))}</b>${i>=6?`<p>第 ${s.seed} 关 · 命中 ${r.hits} / ${r.tries}</p>`:""}${i<4?`<p>命中 ${r.hits} / ${r.tries} · ${r.accuracy??'—'}${r.accuracy==null?'':'%'} · 有效翻转 ${r.turns.length} 次</p>`:''}<div class="note">${r.threshold!==null?'游戏任务阈值 '+r.threshold+' '+r.unit:r.why}${i<4?'<br>不代表临床视力或治疗效果。':''}</div>${r.ok?'<b>+3 星星　+4 金币'+(r.diamonds?'　+1 钻石':r.torches?'　+1 火把':'')+'</b>':'<p>已记录本次用时，未发奖励。</p>'}<p>${advice}</p>${btn('go:0','返回营地','btn')}${btn('go:3','查看记录')}</div>`)
}
let lastMenuDate='';
setInterval(()=>{if(demoShowing||!P||!db||!ready()||readonly||live)return;let d=date();if(lastMenuDate&&lastMenuDate!==d&&!adultOK&&!pendingAct&&page<3){hide();render()}lastMenuDate=d},15000);
function go(x){
 if(!int(x,0,4)||live)return;
 if(locked()&&(x<3||!ready()))x=0;
 if(x>0&&!ready())return setup();
 if(x>=3&&!adultOK)return enterParent(()=>go(x));
 if(x<3){adultOK=false;clearTimeout(lockTimer);pendingAct=null}else keepParent();
 hide();page=x;render();window.scrollTo(0,0)
}
function lockParent(){
 if(live){pause();return}
 if(adultOK||pendingAct){pendingAct=null;adultOK=false;go(0)}
}
window.addEventListener('blur',()=>{if(!printing9)lockParent()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)lockParent()});
window.addEventListener('pagehide',()=>{if(live)finish('离开页面');else lockParent();if(releaseLock){releaseLock();releaseLock=null}});
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
document.addEventListener('keydown',ev=>{
 if(demoShowing)return;
 if(ev.key==='Escape'){if(live)pause();else if(dialogBack)dialogBack();else if(page===4)go(0);return}
 let s=live;if(!s||s.i>=6||s.paused||s.wait||ev.repeat||ev.metaKey||ev.ctrlKey||ev.altKey)return;
 let k=['ArrowUp','ArrowRight','ArrowDown','ArrowLeft'].indexOf(ev.key);
 if(s.coach&&s.feedback){if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();coachNext()}return}
 if(k>=0){ev.preventDefault();
 if(s.i===4){$('bx'+s.focus).classList.remove('selected');s.focus=(s.focus+[-3,1,3,-1][k]+9)%9;$('bx'+s.focus).classList.add('selected')}
 else if(s.i===1)answer(k%2===0?1:0);
 else if(s.i===2){if(k%2)answer(k===1?1:0)}
 else answer(k)
 }else if(s.i===4&&['Enter',' '].includes(ev.key)){ev.preventDefault();answer(s.focus)}
 else if(/^[1-9]$/.test(ev.key)){ev.preventDefault();answer(Number(ev.key)-1)}
});
const vAge=['萌宠乐园','恐龙探险岛','星际补给站','未来竞技场','深空实验室'];
const ageStory=['帮小兔准备一盘点心。','翻开石板，拼出化石收藏。','避开陨石，把物资送到星港。','观察起点和方向，预判滑板的落点。','旋转同一枚信标，找出隐藏的镜像。'];
const heroIndex=[10,11,12,13,14];
const storyNotes=['先看小兔的食物，再点相同的图案。做完可以和家人用实物玩配对。','记住一张牌的位置，再试着翻出它的伙伴。翻错了也可以继续。','先找出终点，从飞船所在格出发。遇到障碍就绕路。','只在碰到边界时反向。把终点当作最后一次落地的位置。','先找不对称的标记。旋转只改变朝向，镜像会改变左右关系。'];
names.push('兔兔点心铺','化石翻翻岛','星港补给线','光轨反弹','旋转信标');
skills.push('图形配对','空间记忆','路径规划','轨迹预测','心理旋转');
tiny.push('给小兔选点心。','两张两张找伙伴。','绕开石头去终点。','找滑板的出口。','找一枚不一样的信标。');
rules.push('看小兔想吃什么，点选相同的食物。','每次翻两张，找出相同的化石。','点相邻的格子或按方向键，避开陨石抵达旗帜。','沿箭头推算碰壁反弹后到达哪个出口。','只允许旋转，选出不能与其他图案重合的一项。');
names.push('星图回声','珊瑚密码');skills.push('顺序记忆','图案推理');
tiny.push('记住顺序，再点星星。','找找少了哪个图案。');
rules.push('按数字记住星星顺序，点「记好了」，再依次点亮星星。','从左到右读上排再读下排，找出重复规律，补上问号。');
ageStory.push('按顺序连接记忆中的星星。','寻找循环规律，补全海底图案。');
const samples=[{"art":"<rect x=\"0\" y=\"0\" width=\"600\" height=\"310\" rx=\"0\" fill=\"#ffeecb\"/><ellipse cx=\"0\" cy=\"0\" rx=\"1\" ry=\"1\" fill=\"#ffffffb0\"/><ellipse cx=\"109\" cy=\"43\" rx=\"2\" ry=\"2\" fill=\"#ffffffb0\"/><ellipse cx=\"218\" cy=\"86\" rx=\"3\" ry=\"3\" fill=\"#ffffffb0\"/><ellipse cx=\"327\" cy=\"129\" rx=\"1\" ry=\"1\" fill=\"#ffffffb0\"/><ellipse cx=\"436\" cy=\"172\" rx=\"2\" ry=\"2\" fill=\"#ffffffb0\"/><ellipse cx=\"545\" cy=\"215\" rx=\"3\" ry=\"3\" fill=\"#ffffffb0\"/><ellipse cx=\"54\" cy=\"258\" rx=\"1\" ry=\"1\" fill=\"#ffffffb0\"/><ellipse cx=\"163\" cy=\"301\" rx=\"2\" ry=\"2\" fill=\"#ffffffb0\"/><ellipse cx=\"272\" cy=\"34\" rx=\"3\" ry=\"3\" fill=\"#ffffffb0\"/><ellipse cx=\"381\" cy=\"77\" rx=\"1\" ry=\"1\" fill=\"#ffffffb0\"/><ellipse cx=\"490\" cy=\"120\" rx=\"2\" ry=\"2\" fill=\"#ffffffb0\"/><ellipse cx=\"599\" cy=\"163\" rx=\"3\" ry=\"3\" fill=\"#ffffffb0\"/><ellipse cx=\"108\" cy=\"206\" rx=\"1\" ry=\"1\" fill=\"#ffffffb0\"/><ellipse cx=\"217\" cy=\"249\" rx=\"2\" ry=\"2\" fill=\"#ffffffb0\"/><ellipse cx=\"326\" cy=\"292\" rx=\"3\" ry=\"3\" fill=\"#ffffffb0\"/><ellipse cx=\"435\" cy=\"25\" rx=\"1\" ry=\"1\" fill=\"#ffffffb0\"/><ellipse cx=\"544\" cy=\"68\" rx=\"2\" ry=\"2\" fill=\"#ffffffb0\"/><ellipse cx=\"53\" cy=\"111\" rx=\"3\" ry=\"3\" fill=\"#ffffffb0\"/><ellipse cx=\"162\" cy=\"154\" rx=\"1\" ry=\"1\" fill=\"#ffffffb0\"/><ellipse cx=\"271\" cy=\"197\" rx=\"2\" ry=\"2\" fill=\"#ffffffb0\"/><ellipse cx=\"380\" cy=\"240\" rx=\"3\" ry=\"3\" fill=\"#ffffffb0\"/><ellipse cx=\"489\" cy=\"283\" rx=\"1\" ry=\"1\" fill=\"#ffffffb0\"/><ellipse cx=\"598\" cy=\"16\" rx=\"2\" ry=\"2\" fill=\"#ffffffb0\"/><ellipse cx=\"107\" cy=\"59\" rx=\"3\" ry=\"3\" fill=\"#ffffffb0\"/><ellipse cx=\"216\" cy=\"102\" rx=\"1\" ry=\"1\" fill=\"#ffffffb0\"/><ellipse cx=\"325\" cy=\"145\" rx=\"2\" ry=\"2\" fill=\"#ffffffb0\"/><ellipse cx=\"434\" cy=\"188\" rx=\"3\" ry=\"3\" fill=\"#ffffffb0\"/><ellipse cx=\"543\" cy=\"231\" rx=\"1\" ry=\"1\" fill=\"#ffffffb0\"/><ellipse cx=\"52\" cy=\"274\" rx=\"2\" ry=\"2\" fill=\"#ffffffb0\"/><ellipse cx=\"161\" cy=\"7\" rx=\"3\" ry=\"3\" fill=\"#ffffffb0\"/><ellipse cx=\"121\" cy=\"153\" rx=\"110\" ry=\"126\" fill=\"#ffdaa1\"/><g transform=\"translate(121 174) rotate(0) scale(1.34)\"><g transform=\"translate(-21 -44) rotate(-10) scale(1)\"><ellipse cx=\"0\" cy=\"0\" rx=\"14\" ry=\"39\" fill=\"#fffdf6\"/><ellipse cx=\"0\" cy=\"0\" rx=\"7\" ry=\"29\" fill=\"#ffb3ae\"/></g><g transform=\"translate(21 -44) rotate(10) scale(1)\"><ellipse cx=\"0\" cy=\"0\" rx=\"14\" ry=\"39\" fill=\"#fffdf6\"/><ellipse cx=\"0\" cy=\"0\" rx=\"7\" ry=\"29\" fill=\"#ffb3ae\"/></g><ellipse cx=\"0\" cy=\"0\" rx=\"47\" ry=\"41\" fill=\"#fffdf6\"/><ellipse cx=\"-19\" cy=\"-5\" rx=\"5\" ry=\"8\" fill=\"#183251\"/><ellipse cx=\"-30\" cy=\"8\" rx=\"7\" ry=\"4\" fill=\"#ffb3ae\"/><ellipse cx=\"19\" cy=\"-5\" rx=\"5\" ry=\"8\" fill=\"#183251\"/><ellipse cx=\"30\" cy=\"8\" rx=\"7\" ry=\"4\" fill=\"#ffb3ae\"/><ellipse cx=\"0\" cy=\"4\" rx=\"6\" ry=\"4\" fill=\"#183251\"/><path d=\"M-9 14Q0 22 9 14\" fill=\"none\" stroke=\"#183251\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" stroke-dasharray=\"\"/></g><rect x=\"244\" y=\"84\" width=\"170\" height=\"140\" rx=\"21\" fill=\"#fffdf6\"/><text x=\"269\" y=\"110\" font-size=\"26\" font-weight=\"700\" fill=\"#183251\" text-anchor=\"middle\" dominant-baseline=\"central\">1</text><g transform=\"translate(339 163) rotate(0) scale(0.8)\"><ellipse cx=\"-44\" cy=\"0\" rx=\"30\" ry=\"42\" fill=\"#183251\"/><ellipse cx=\"-44\" cy=\"0\" rx=\"20\" ry=\"20\" fill=\"#183251\"/><ellipse cx=\"44\" cy=\"0\" rx=\"30\" ry=\"42\" fill=\"#183251\"/><ellipse cx=\"44\" cy=\"0\" rx=\"20\" ry=\"20\" fill=\"#183251\"/><ellipse cx=\"0\" cy=\"0\" rx=\"47\" ry=\"41\" fill=\"#183251\"/><rect x=\"-9\" y=\"10\" width=\"18\" height=\"59\" rx=\"9\" fill=\"#183251\"/></g><rect x=\"425\" y=\"84\" width=\"170\" height=\"140\" rx=\"21\" fill=\"#fffdf6\"/><text x=\"450\" y=\"110\" font-size=\"26\" font-weight=\"700\" fill=\"#183251\" text-anchor=\"middle\" dominant-baseline=\"central\">2</text><g transform=\"translate(520 163) rotate(0) scale(0.8)\"><g transform=\"translate(-21 -44) rotate(-10) scale(1)\"><ellipse cx=\"0\" cy=\"0\" rx=\"14\" ry=\"39\" fill=\"#183251\"/><ellipse cx=\"0\" cy=\"0\" rx=\"7\" ry=\"29\" fill=\"#183251\"/></g><g transform=\"translate(21 -44) rotate(10) scale(1)\"><ellipse cx=\"0\" cy=\"0\" rx=\"14\" ry=\"39\" fill=\"#183251\"/><ellipse cx=\"0\" cy=\"0\" rx=\"7\" ry=\"29\" fill=\"#183251\"/></g><ellipse cx=\"0\" cy=\"0\" rx=\"47\" ry=\"41\" fill=\"#183251\"/></g>","ask":"哪个影子和左边的小伙伴一样？","choices":["1 号","2 号"],"right":1,"explain":"长耳朵就是线索。"},{"art":"<rect x=\"0\" y=\"0\" width=\"600\" height=\"310\" rx=\"0\" fill=\"#ccefd0\"/><ellipse cx=\"0\" cy=\"0\" rx=\"1\" ry=\"1\" fill=\"#ffffffb0\"/><ellipse cx=\"109\" cy=\"43\" rx=\"2\" ry=\"2\" fill=\"#ffffffb0\"/><ellipse cx=\"218\" cy=\"86\" rx=\"3\" ry=\"3\" fill=\"#ffffffb0\"/><ellipse cx=\"327\" cy=\"129\" rx=\"1\" ry=\"1\" fill=\"#ffffffb0\"/><ellipse cx=\"436\" cy=\"172\" rx=\"2\" ry=\"2\" fill=\"#ffffffb0\"/><ellipse cx=\"545\" cy=\"215\" rx=\"3\" ry=\"3\" fill=\"#ffffffb0\"/><ellipse cx=\"54\" cy=\"258\" rx=\"1\" ry=\"1\" fill=\"#ffffffb0\"/><ellipse cx=\"163\" cy=\"301\" rx=\"2\" ry=\"2\" fill=\"#ffffffb0\"/><ellipse cx=\"272\" cy=\"34\" rx=\"3\" ry=\"3\" fill=\"#ffffffb0\"/><ellipse cx=\"381\" cy=\"77\" rx=\"1\" ry=\"1\" fill=\"#ffffffb0\"/><ellipse cx=\"490\" cy=\"120\" rx=\"2\" ry=\"2\" fill=\"#ffffffb0\"/><ellipse cx=\"599\" cy=\"163\" rx=\"3\" ry=\"3\" fill=\"#ffffffb0\"/><ellipse cx=\"108\" cy=\"206\" rx=\"1\" ry=\"1\" fill=\"#ffffffb0\"/><ellipse cx=\"217\" cy=\"249\" rx=\"2\" ry=\"2\" fill=\"#ffffffb0\"/><ellipse cx=\"326\" cy=\"292\" rx=\"3\" ry=\"3\" fill=\"#ffffffb0\"/><ellipse cx=\"435\" cy=\"25\" rx=\"1\" ry=\"1\" fill=\"#ffffffb0\"/><ellipse cx=\"544\" cy=\"68\" rx=\"2\" ry=\"2\" fill=\"#ffffffb0\"/><ellipse cx=\"53\" cy=\"111\" rx=\"3\" ry=\"3\" fill=\"#ffffffb0\"/><ellipse cx=\"162\" cy=\"154\" rx=\"1\" ry=\"1\" fill=\"#ffffffb0\"/><ellipse cx=\"271\" cy=\"197\" rx=\"2\" ry=\"2\" fill=\"#ffffffb0\"/><ellipse cx=\"380\" cy=\"240\" rx=\"3\" ry=\"3\" fill=\"#ffffffb0\"/><ellipse cx=\"489\" cy=\"283\" rx=\"1\" ry=\"1\" fill=\"#ffffffb0\"/><ellipse cx=\"598\" cy=\"16\" rx=\"2\" ry=\"2\" fill=\"#ffffffb0\"/><ellipse cx=\"107\" cy=\"59\" rx=\"3\" ry=\"3\" fill=\"#ffffffb0\"/><ellipse cx=\"216\" cy=\"102\" rx=\"1\" ry=\"1\" fill=\"#ffffffb0\"/><ellipse cx=\"325\" cy=\"145\" rx=\"2\" ry=\"2\" fill=\"#ffffffb0\"/><ellipse cx=\"434\" cy=\"188\" rx=\"3\" ry=\"3\" fill=\"#ffffffb0\"/><ellipse cx=\"543\" cy=\"231\" rx=\"1\" ry=\"1\" fill=\"#ffffffb0\"/><ellipse cx=\"52\" cy=\"274\" rx=\"2\" ry=\"2\" fill=\"#ffffffb0\"/><ellipse cx=\"161\" cy=\"7\" rx=\"3\" ry=\"3\" fill=\"#ffffffb0\"/><ellipse cx=\"76\" cy=\"33\" rx=\"103\" ry=\"46\" fill=\"#85d6d0\"/><ellipse cx=\"539\" cy=\"301\" rx=\"101\" ry=\"64\" fill=\"#74b999\"/><ellipse cx=\"55\" cy=\"60\" rx=\"9\" ry=\"9\" fill=\"#fffdf6\"/><ellipse cx=\"55\" cy=\"60\" rx=\"4\" ry=\"4\" fill=\"#ffd166\"/><ellipse cx=\"167\" cy=\"245\" rx=\"9\" ry=\"9\" fill=\"#fffdf6\"/><ellipse cx=\"167\" cy=\"245\" rx=\"4\" ry=\"4\" fill=\"#ffd166\"/><ellipse cx=\"279\" cy=\"60\" rx=\"9\" ry=\"9\" fill=\"#fffdf6\"/><ellipse cx=\"279\" cy=\"60\" rx=\"4\" ry=\"4\" fill=\"#ffd166\"/><ellipse cx=\"391\" cy=\"245\" rx=\"9\" ry=\"9\" fill=\"#fffdf6\"/><ellipse cx=\"391\" cy=\"245\" rx=\"4\" ry=\"4\" fill=\"#ffd166\"/><ellipse cx=\"503\" cy=\"60\" rx=\"9\" ry=\"9\" fill=\"#fffdf6\"/><ellipse cx=\"503\" cy=\"60\" rx=\"4\" ry=\"4\" fill=\"#ffd166\"/><g transform=\"translate(300 155) rotate(0) scale(1)\"><path d=\"M-38 178Q21 137 0 83V0\" fill=\"none\" stroke=\"#efc883\" stroke-width=\"68\" stroke-linejoin=\"round\" stroke-linecap=\"round\" stroke-dasharray=\"\"/><g transform=\"translate(-8 122) rotate(0) scale(1)\"><g transform=\"translate(0 0) rotate(0) scale(1)\"><ellipse cx=\"0\" cy=\"5\" rx=\"11\" ry=\"8\" fill=\"#8a5737\"/><ellipse cx=\"-9\" cy=\"-5\" rx=\"4\" ry=\"5\" fill=\"#8a5737\"/><ellipse cx=\"0\" cy=\"-9\" rx=\"4\" ry=\"5\" fill=\"#8a5737\"/><ellipse cx=\"9\" cy=\"-5\" rx=\"4\" ry=\"5\" fill=\"#8a5737\"/></g></g><g transform=\"translate(6 80) rotate(0) scale(1)\"><g transform=\"translate(0 0) rotate(0) scale(1)\"><ellipse cx=\"0\" cy=\"5\" rx=\"11\" ry=\"8\" fill=\"#8a5737\"/><ellipse cx=\"-9\" cy=\"-5\" rx=\"4\" ry=\"5\" fill=\"#8a5737\"/><ellipse cx=\"0\" cy=\"-9\" rx=\"4\" ry=\"5\" fill=\"#8a5737\"/><ellipse cx=\"9\" cy=\"-5\" rx=\"4\" ry=\"5\" fill=\"#8a5737\"/></g></g><ellipse cx=\"0\" cy=\"0\" rx=\"50\" ry=\"50\" fill=\"#fffdf6\"/><g transform=\"translate(0 0) rotate(0) scale(1.45)\"><path d=\"M0-25L22-3H8V23H-8V-3H-22Z\" fill=\"#247856\" stroke=\"none\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" stroke-dasharray=\"\"/></g></g>","ask":"朝箭头方向走，右转后朝屏幕哪边？","choices":["上","右","下","左"],"right":1,"explain":"原本朝上，右转后朝右。"},{"art":"<rect x=\"0\" y=\"0\" width=\"600\" height=\"310\" rx=\"0\" fill=\"#172a50\"/><ellipse cx=\"0\" cy=\"0\" rx=\"1\" ry=\"1\" fill=\"#ffffff50\"/><ellipse cx=\"109\" cy=\"43\" rx=\"2\" ry=\"2\" fill=\"#ffffff50\"/><ellipse cx=\"218\" cy=\"86\" rx=\"3\" ry=\"3\" fill=\"#ffffff50\"/><ellipse cx=\"327\" cy=\"129\" rx=\"1\" ry=\"1\" fill=\"#ffffff50\"/><ellipse cx=\"436\" cy=\"172\" rx=\"2\" ry=\"2\" fill=\"#ffffff50\"/><ellipse cx=\"545\" cy=\"215\" rx=\"3\" ry=\"3\" fill=\"#ffffff50\"/><ellipse cx=\"54\" cy=\"258\" rx=\"1\" ry=\"1\" fill=\"#ffffff50\"/><ellipse cx=\"163\" cy=\"301\" rx=\"2\" ry=\"2\" fill=\"#ffffff50\"/><ellipse cx=\"272\" cy=\"34\" rx=\"3\" ry=\"3\" fill=\"#ffffff50\"/><ellipse cx=\"381\" cy=\"77\" rx=\"1\" ry=\"1\" fill=\"#ffffff50\"/><ellipse cx=\"490\" cy=\"120\" rx=\"2\" ry=\"2\" fill=\"#ffffff50\"/><ellipse cx=\"599\" cy=\"163\" rx=\"3\" ry=\"3\" fill=\"#ffffff50\"/><ellipse cx=\"108\" cy=\"206\" rx=\"1\" ry=\"1\" fill=\"#ffffff50\"/><ellipse cx=\"217\" cy=\"249\" rx=\"2\" ry=\"2\" fill=\"#ffffff50\"/><ellipse cx=\"326\" cy=\"292\" rx=\"3\" ry=\"3\" fill=\"#ffffff50\"/><ellipse cx=\"435\" cy=\"25\" rx=\"1\" ry=\"1\" fill=\"#ffffff50\"/><ellipse cx=\"544\" cy=\"68\" rx=\"2\" ry=\"2\" fill=\"#ffffff50\"/><ellipse cx=\"53\" cy=\"111\" rx=\"3\" ry=\"3\" fill=\"#ffffff50\"/><ellipse cx=\"162\" cy=\"154\" rx=\"1\" ry=\"1\" fill=\"#ffffff50\"/><ellipse cx=\"271\" cy=\"197\" rx=\"2\" ry=\"2\" fill=\"#ffffff50\"/><ellipse cx=\"380\" cy=\"240\" rx=\"3\" ry=\"3\" fill=\"#ffffff50\"/><ellipse cx=\"489\" cy=\"283\" rx=\"1\" ry=\"1\" fill=\"#ffffff50\"/><ellipse cx=\"598\" cy=\"16\" rx=\"2\" ry=\"2\" fill=\"#ffffff50\"/><ellipse cx=\"107\" cy=\"59\" rx=\"3\" ry=\"3\" fill=\"#ffffff50\"/><ellipse cx=\"216\" cy=\"102\" rx=\"1\" ry=\"1\" fill=\"#ffffff50\"/><ellipse cx=\"325\" cy=\"145\" rx=\"2\" ry=\"2\" fill=\"#ffffff50\"/><ellipse cx=\"434\" cy=\"188\" rx=\"3\" ry=\"3\" fill=\"#ffffff50\"/><ellipse cx=\"543\" cy=\"231\" rx=\"1\" ry=\"1\" fill=\"#ffffff50\"/><ellipse cx=\"52\" cy=\"274\" rx=\"2\" ry=\"2\" fill=\"#ffffff50\"/><ellipse cx=\"161\" cy=\"7\" rx=\"3\" ry=\"3\" fill=\"#ffffff50\"/><rect x=\"26\" y=\"19\" width=\"65\" height=\"65\" rx=\"7\" fill=\"#414d72\"/><text x=\"58.5\" y=\"51.5\" font-size=\"23\" font-weight=\"700\" fill=\"#fffdf6\" text-anchor=\"middle\" dominant-baseline=\"central\">1</text><rect x=\"95\" y=\"19\" width=\"65\" height=\"65\" rx=\"7\" fill=\"#414d72\"/><text x=\"127.5\" y=\"51.5\" font-size=\"23\" font-weight=\"700\" fill=\"#fffdf6\" text-anchor=\"middle\" dominant-baseline=\"central\">2</text><rect x=\"164\" y=\"19\" width=\"65\" height=\"65\" rx=\"7\" fill=\"#414d72\"/><text x=\"196.5\" y=\"51.5\" font-size=\"23\" font-weight=\"700\" fill=\"#fffdf6\" text-anchor=\"middle\" dominant-baseline=\"central\">3</text><rect x=\"233\" y=\"19\" width=\"65\" height=\"65\" rx=\"7\" fill=\"#414d72\"/><text x=\"265.5\" y=\"51.5\" font-size=\"23\" font-weight=\"700\" fill=\"#fffdf6\" text-anchor=\"middle\" dominant-baseline=\"central\">4</text><rect x=\"26\" y=\"88\" width=\"65\" height=\"65\" rx=\"7\" fill=\"#414d72\"/><text x=\"58.5\" y=\"120.5\" font-size=\"23\" font-weight=\"700\" fill=\"#fffdf6\" text-anchor=\"middle\" dominant-baseline=\"central\">5</text><rect x=\"95\" y=\"88\" width=\"65\" height=\"65\" rx=\"7\" fill=\"#414d72\"/><text x=\"127.5\" y=\"120.5\" font-size=\"23\" font-weight=\"700\" fill=\"#fffdf6\" text-anchor=\"middle\" dominant-baseline=\"central\">6</text><rect x=\"164\" y=\"88\" width=\"65\" height=\"65\" rx=\"7\" fill=\"#414d72\"/><text x=\"196.5\" y=\"120.5\" font-size=\"23\" font-weight=\"700\" fill=\"#fffdf6\" text-anchor=\"middle\" dominant-baseline=\"central\">7</text><rect x=\"233\" y=\"88\" width=\"65\" height=\"65\" rx=\"7\" fill=\"#414d72\"/><text x=\"265.5\" y=\"120.5\" font-size=\"23\" font-weight=\"700\" fill=\"#fffdf6\" text-anchor=\"middle\" dominant-baseline=\"central\">8</text><rect x=\"26\" y=\"157\" width=\"65\" height=\"65\" rx=\"7\" fill=\"#414d72\"/><text x=\"58.5\" y=\"189.5\" font-size=\"23\" font-weight=\"700\" fill=\"#fffdf6\" text-anchor=\"middle\" dominant-baseline=\"central\">9</text><rect x=\"95\" y=\"157\" width=\"65\" height=\"65\" rx=\"7\" fill=\"#305787\"/><g transform=\"translate(127.5 189.5) rotate(0) scale(0.84)\"><rect x=\"-21\" y=\"-16\" width=\"42\" height=\"33\" rx=\"8\" fill=\"#65efca\"/><rect x=\"-16\" y=\"-10\" width=\"32\" height=\"17\" rx=\"7\" fill=\"#183251\"/><ellipse cx=\"-7\" cy=\"-2\" rx=\"3\" ry=\"3\" fill=\"#ffd166\"/><ellipse cx=\"7\" cy=\"-2\" rx=\"3\" ry=\"3\" fill=\"#ffd166\"/><path d=\"M0-16V-23\" fill=\"none\" stroke=\"#65efca\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" stroke-dasharray=\"\"/><ellipse cx=\"0\" cy=\"-23\" rx=\"3\" ry=\"3\" fill=\"#ffd166\"/></g><rect x=\"164\" y=\"157\" width=\"65\" height=\"65\" rx=\"7\" fill=\"#414d72\"/><text x=\"196.5\" y=\"189.5\" font-size=\"23\" font-weight=\"700\" fill=\"#fffdf6\" text-anchor=\"middle\" dominant-baseline=\"central\">11</text><rect x=\"233\" y=\"157\" width=\"65\" height=\"65\" rx=\"7\" fill=\"#414d72\"/><text x=\"265.5\" y=\"189.5\" font-size=\"23\" font-weight=\"700\" fill=\"#fffdf6\" text-anchor=\"middle\" dominant-baseline=\"central\">12</text><rect x=\"26\" y=\"226\" width=\"65\" height=\"65\" rx=\"7\" fill=\"#414d72\"/><text x=\"58.5\" y=\"258.5\" font-size=\"23\" font-weight=\"700\" fill=\"#fffdf6\" text-anchor=\"middle\" dominant-baseline=\"central\">13</text><rect x=\"95\" y=\"226\" width=\"65\" height=\"65\" rx=\"7\" fill=\"#414d72\"/><text x=\"127.5\" y=\"258.5\" font-size=\"23\" font-weight=\"700\" fill=\"#fffdf6\" text-anchor=\"middle\" dominant-baseline=\"central\">14</text><rect x=\"164\" y=\"226\" width=\"65\" height=\"65\" rx=\"7\" fill=\"#414d72\"/><text x=\"196.5\" y=\"258.5\" font-size=\"23\" font-weight=\"700\" fill=\"#fffdf6\" text-anchor=\"middle\" dominant-baseline=\"central\">15</text><rect x=\"233\" y=\"226\" width=\"65\" height=\"65\" rx=\"7\" fill=\"#414d72\"/><text x=\"265.5\" y=\"258.5\" font-size=\"23\" font-weight=\"700\" fill=\"#fffdf6\" text-anchor=\"middle\" dominant-baseline=\"central\">16</text><text x=\"450\" y=\"53\" font-size=\"26\" font-weight=\"700\" fill=\"#fffdf6\" text-anchor=\"middle\" dominant-baseline=\"central\">指令顺序</text><g transform=\"translate(357 120) rotate(0) scale(0.82)\"><path d=\"M0-25L22-3H8V23H-8V-3H-22Z\" fill=\"#65efca\" stroke=\"none\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" stroke-dasharray=\"\"/></g><g transform=\"translate(419 120) rotate(90) scale(0.82)\"><path d=\"M0-25L22-3H8V23H-8V-3H-22Z\" fill=\"#65efca\" stroke=\"none\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" stroke-dasharray=\"\"/></g><g transform=\"translate(481 120) rotate(180) scale(0.82)\"><path d=\"M0-25L22-3H8V23H-8V-3H-22Z\" fill=\"#65efca\" stroke=\"none\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" stroke-dasharray=\"\"/></g><text x=\"450\" y=\"259\" font-size=\"23\" font-weight=\"700\" fill=\"#fffdf6\" text-anchor=\"middle\" dominant-baseline=\"central\">从左到右</text>","ask":"从机器人出发，从左到右每条指令走一格，停在哪格？","choices":["11 号","14 号","12 号"],"right":0,"explain":"路线为 10 → 6 → 7 → 11"},{"art":"<rect x=\"0\" y=\"0\" width=\"600\" height=\"310\" rx=\"0\" fill=\"#142e4b\"/><ellipse cx=\"0\" cy=\"0\" rx=\"1\" ry=\"1\" fill=\"#ffffff50\"/><ellipse cx=\"109\" cy=\"43\" rx=\"2\" ry=\"2\" fill=\"#ffffff50\"/><ellipse cx=\"218\" cy=\"86\" rx=\"3\" ry=\"3\" fill=\"#ffffff50\"/><ellipse cx=\"327\" cy=\"129\" rx=\"1\" ry=\"1\" fill=\"#ffffff50\"/><ellipse cx=\"436\" cy=\"172\" rx=\"2\" ry=\"2\" fill=\"#ffffff50\"/><ellipse cx=\"545\" cy=\"215\" rx=\"3\" ry=\"3\" fill=\"#ffffff50\"/><ellipse cx=\"54\" cy=\"258\" rx=\"1\" ry=\"1\" fill=\"#ffffff50\"/><ellipse cx=\"163\" cy=\"301\" rx=\"2\" ry=\"2\" fill=\"#ffffff50\"/><ellipse cx=\"272\" cy=\"34\" rx=\"3\" ry=\"3\" fill=\"#ffffff50\"/><ellipse cx=\"381\" cy=\"77\" rx=\"1\" ry=\"1\" fill=\"#ffffff50\"/><ellipse cx=\"490\" cy=\"120\" rx=\"2\" ry=\"2\" fill=\"#ffffff50\"/><ellipse cx=\"599\" cy=\"163\" rx=\"3\" ry=\"3\" fill=\"#ffffff50\"/><ellipse cx=\"108\" cy=\"206\" rx=\"1\" ry=\"1\" fill=\"#ffffff50\"/><ellipse cx=\"217\" cy=\"249\" rx=\"2\" ry=\"2\" fill=\"#ffffff50\"/><ellipse cx=\"326\" cy=\"292\" rx=\"3\" ry=\"3\" fill=\"#ffffff50\"/><ellipse cx=\"435\" cy=\"25\" rx=\"1\" ry=\"1\" fill=\"#ffffff50\"/><ellipse cx=\"544\" cy=\"68\" rx=\"2\" ry=\"2\" fill=\"#ffffff50\"/><ellipse cx=\"53\" cy=\"111\" rx=\"3\" ry=\"3\" fill=\"#ffffff50\"/><ellipse cx=\"162\" cy=\"154\" rx=\"1\" ry=\"1\" fill=\"#ffffff50\"/><ellipse cx=\"271\" cy=\"197\" rx=\"2\" ry=\"2\" fill=\"#ffffff50\"/><ellipse cx=\"380\" cy=\"240\" rx=\"3\" ry=\"3\" fill=\"#ffffff50\"/><ellipse cx=\"489\" cy=\"283\" rx=\"1\" ry=\"1\" fill=\"#ffffff50\"/><ellipse cx=\"598\" cy=\"16\" rx=\"2\" ry=\"2\" fill=\"#ffffff50\"/><ellipse cx=\"107\" cy=\"59\" rx=\"3\" ry=\"3\" fill=\"#ffffff50\"/><ellipse cx=\"216\" cy=\"102\" rx=\"1\" ry=\"1\" fill=\"#ffffff50\"/><ellipse cx=\"325\" cy=\"145\" rx=\"2\" ry=\"2\" fill=\"#ffffff50\"/><ellipse cx=\"434\" cy=\"188\" rx=\"3\" ry=\"3\" fill=\"#ffffff50\"/><ellipse cx=\"543\" cy=\"231\" rx=\"1\" ry=\"1\" fill=\"#ffffff50\"/><ellipse cx=\"52\" cy=\"274\" rx=\"2\" ry=\"2\" fill=\"#ffffff50\"/><ellipse cx=\"161\" cy=\"7\" rx=\"3\" ry=\"3\" fill=\"#ffffff50\"/><g transform=\"translate(154 149) rotate(0) scale(1)\"><rect x=\"-62\" y=\"-104\" width=\"124\" height=\"230\" rx=\"26\" fill=\"#386083\"/><rect x=\"-55\" y=\"-99\" width=\"110\" height=\"209\" rx=\"23\" fill=\"#183251\"/><rect x=\"-28\" y=\"-111\" width=\"56\" height=\"13\" rx=\"12\" fill=\"#b2adff\"/><rect x=\"-27\" y=\"-70\" width=\"54\" height=\"54\" rx=\"4\" fill=\"#b2adff\"/><rect x=\"-38\" y=\"7\" width=\"76\" height=\"9\" rx=\"4\" fill=\"#fffdf6\"/><rect x=\"-38\" y=\"23\" width=\"76\" height=\"9\" rx=\"4\" fill=\"#fffdf6\"/><text x=\"0\" y=\"89\" font-size=\"26\" font-weight=\"700\" fill=\"#fffdf6\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text></g><g transform=\"translate(300 149) rotate(0) scale(1)\"><rect x=\"-62\" y=\"-104\" width=\"124\" height=\"230\" rx=\"26\" fill=\"#386083\"/><rect x=\"-55\" y=\"-99\" width=\"110\" height=\"209\" rx=\"23\" fill=\"#183251\"/><rect x=\"-28\" y=\"-111\" width=\"56\" height=\"13\" rx=\"12\" fill=\"#65efca\"/><ellipse cx=\"0\" cy=\"-43\" rx=\"29\" ry=\"29\" fill=\"#65efca\"/><rect x=\"-38\" y=\"7\" width=\"76\" height=\"9\" rx=\"4\" fill=\"#fffdf6\"/><rect x=\"-38\" y=\"23\" width=\"76\" height=\"9\" rx=\"4\" fill=\"#fffdf6\"/><rect x=\"-38\" y=\"39\" width=\"76\" height=\"9\" rx=\"4\" fill=\"#fffdf6\"/><text x=\"0\" y=\"89\" font-size=\"26\" font-weight=\"700\" fill=\"#fffdf6\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text></g><g transform=\"translate(446 149) rotate(0) scale(1)\"><rect x=\"-62\" y=\"-104\" width=\"124\" height=\"230\" rx=\"26\" fill=\"#386083\"/><rect x=\"-55\" y=\"-99\" width=\"110\" height=\"209\" rx=\"23\" fill=\"#183251\"/><rect x=\"-28\" y=\"-111\" width=\"56\" height=\"13\" rx=\"12\" fill=\"#65efca\"/><ellipse cx=\"0\" cy=\"-43\" rx=\"29\" ry=\"29\" fill=\"#65efca\"/><rect x=\"-38\" y=\"7\" width=\"76\" height=\"9\" rx=\"4\" fill=\"#fffdf6\"/><rect x=\"-38\" y=\"23\" width=\"76\" height=\"9\" rx=\"4\" fill=\"#fffdf6\"/><text x=\"0\" y=\"89\" font-size=\"26\" font-weight=\"700\" fill=\"#fffdf6\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text></g>","ask":"哪艘飞船有 2 道白纹，并带圆形？","choices":["A","B","C"],"right":2,"explain":"C 有 2 道白纹，标志是圆形。"},{"art":"<rect x=\"0\" y=\"0\" width=\"600\" height=\"310\" rx=\"0\" fill=\"#212148\"/><ellipse cx=\"0\" cy=\"0\" rx=\"1\" ry=\"1\" fill=\"#ffffff50\"/><ellipse cx=\"109\" cy=\"43\" rx=\"2\" ry=\"2\" fill=\"#ffffff50\"/><ellipse cx=\"218\" cy=\"86\" rx=\"3\" ry=\"3\" fill=\"#ffffff50\"/><ellipse cx=\"327\" cy=\"129\" rx=\"1\" ry=\"1\" fill=\"#ffffff50\"/><ellipse cx=\"436\" cy=\"172\" rx=\"2\" ry=\"2\" fill=\"#ffffff50\"/><ellipse cx=\"545\" cy=\"215\" rx=\"3\" ry=\"3\" fill=\"#ffffff50\"/><ellipse cx=\"54\" cy=\"258\" rx=\"1\" ry=\"1\" fill=\"#ffffff50\"/><ellipse cx=\"163\" cy=\"301\" rx=\"2\" ry=\"2\" fill=\"#ffffff50\"/><ellipse cx=\"272\" cy=\"34\" rx=\"3\" ry=\"3\" fill=\"#ffffff50\"/><ellipse cx=\"381\" cy=\"77\" rx=\"1\" ry=\"1\" fill=\"#ffffff50\"/><ellipse cx=\"490\" cy=\"120\" rx=\"2\" ry=\"2\" fill=\"#ffffff50\"/><ellipse cx=\"599\" cy=\"163\" rx=\"3\" ry=\"3\" fill=\"#ffffff50\"/><ellipse cx=\"108\" cy=\"206\" rx=\"1\" ry=\"1\" fill=\"#ffffff50\"/><ellipse cx=\"217\" cy=\"249\" rx=\"2\" ry=\"2\" fill=\"#ffffff50\"/><ellipse cx=\"326\" cy=\"292\" rx=\"3\" ry=\"3\" fill=\"#ffffff50\"/><ellipse cx=\"435\" cy=\"25\" rx=\"1\" ry=\"1\" fill=\"#ffffff50\"/><ellipse cx=\"544\" cy=\"68\" rx=\"2\" ry=\"2\" fill=\"#ffffff50\"/><ellipse cx=\"53\" cy=\"111\" rx=\"3\" ry=\"3\" fill=\"#ffffff50\"/><ellipse cx=\"162\" cy=\"154\" rx=\"1\" ry=\"1\" fill=\"#ffffff50\"/><ellipse cx=\"271\" cy=\"197\" rx=\"2\" ry=\"2\" fill=\"#ffffff50\"/><ellipse cx=\"380\" cy=\"240\" rx=\"3\" ry=\"3\" fill=\"#ffffff50\"/><ellipse cx=\"489\" cy=\"283\" rx=\"1\" ry=\"1\" fill=\"#ffffff50\"/><ellipse cx=\"598\" cy=\"16\" rx=\"2\" ry=\"2\" fill=\"#ffffff50\"/><ellipse cx=\"107\" cy=\"59\" rx=\"3\" ry=\"3\" fill=\"#ffffff50\"/><ellipse cx=\"216\" cy=\"102\" rx=\"1\" ry=\"1\" fill=\"#ffffff50\"/><ellipse cx=\"325\" cy=\"145\" rx=\"2\" ry=\"2\" fill=\"#ffffff50\"/><ellipse cx=\"434\" cy=\"188\" rx=\"3\" ry=\"3\" fill=\"#ffffff50\"/><ellipse cx=\"543\" cy=\"231\" rx=\"1\" ry=\"1\" fill=\"#ffffff50\"/><ellipse cx=\"52\" cy=\"274\" rx=\"2\" ry=\"2\" fill=\"#ffffff50\"/><ellipse cx=\"161\" cy=\"7\" rx=\"3\" ry=\"3\" fill=\"#ffffff50\"/><rect x=\"26\" y=\"19\" width=\"65\" height=\"65\" rx=\"7\" fill=\"#414d72\"/><text x=\"58.5\" y=\"51.5\" font-size=\"23\" font-weight=\"700\" fill=\"#fffdf6\" text-anchor=\"middle\" dominant-baseline=\"central\">1</text><rect x=\"95\" y=\"19\" width=\"65\" height=\"65\" rx=\"7\" fill=\"#414d72\"/><text x=\"127.5\" y=\"51.5\" font-size=\"23\" font-weight=\"700\" fill=\"#fffdf6\" text-anchor=\"middle\" dominant-baseline=\"central\">2</text><rect x=\"164\" y=\"19\" width=\"65\" height=\"65\" rx=\"7\" fill=\"#414d72\"/><text x=\"196.5\" y=\"51.5\" font-size=\"23\" font-weight=\"700\" fill=\"#fffdf6\" text-anchor=\"middle\" dominant-baseline=\"central\">3</text><rect x=\"233\" y=\"19\" width=\"65\" height=\"65\" rx=\"7\" fill=\"#ffd166\"/><text x=\"265.5\" y=\"51.5\" font-size=\"23\" font-weight=\"700\" fill=\"#183251\" text-anchor=\"middle\" dominant-baseline=\"central\">4</text><rect x=\"26\" y=\"88\" width=\"65\" height=\"65\" rx=\"7\" fill=\"#414d72\"/><text x=\"58.5\" y=\"120.5\" font-size=\"23\" font-weight=\"700\" fill=\"#fffdf6\" text-anchor=\"middle\" dominant-baseline=\"central\">5</text><rect x=\"95\" y=\"88\" width=\"65\" height=\"65\" rx=\"7\" fill=\"#414d72\"/><text x=\"127.5\" y=\"120.5\" font-size=\"23\" font-weight=\"700\" fill=\"#fffdf6\" text-anchor=\"middle\" dominant-baseline=\"central\">6</text><rect x=\"164\" y=\"88\" width=\"65\" height=\"65\" rx=\"7\" fill=\"#414d72\"/><text x=\"196.5\" y=\"120.5\" font-size=\"23\" font-weight=\"700\" fill=\"#fffdf6\" text-anchor=\"middle\" dominant-baseline=\"central\">7</text><rect x=\"233\" y=\"88\" width=\"65\" height=\"65\" rx=\"7\" fill=\"#414d72\"/><text x=\"265.5\" y=\"120.5\" font-size=\"23\" font-weight=\"700\" fill=\"#fffdf6\" text-anchor=\"middle\" dominant-baseline=\"central\">8</text><rect x=\"26\" y=\"157\" width=\"65\" height=\"65\" rx=\"7\" fill=\"#414d72\"/><text x=\"58.5\" y=\"189.5\" font-size=\"23\" font-weight=\"700\" fill=\"#fffdf6\" text-anchor=\"middle\" dominant-baseline=\"central\">9</text><rect x=\"95\" y=\"157\" width=\"65\" height=\"65\" rx=\"7\" fill=\"#414d72\"/><text x=\"127.5\" y=\"189.5\" font-size=\"23\" font-weight=\"700\" fill=\"#fffdf6\" text-anchor=\"middle\" dominant-baseline=\"central\">10</text><rect x=\"164\" y=\"157\" width=\"65\" height=\"65\" rx=\"7\" fill=\"#414d72\"/><text x=\"196.5\" y=\"189.5\" font-size=\"23\" font-weight=\"700\" fill=\"#fffdf6\" text-anchor=\"middle\" dominant-baseline=\"central\">11</text><rect x=\"233\" y=\"157\" width=\"65\" height=\"65\" rx=\"7\" fill=\"#414d72\"/><text x=\"265.5\" y=\"189.5\" font-size=\"23\" font-weight=\"700\" fill=\"#fffdf6\" text-anchor=\"middle\" dominant-baseline=\"central\">12</text><rect x=\"26\" y=\"226\" width=\"65\" height=\"65\" rx=\"7\" fill=\"#414d72\"/><text x=\"58.5\" y=\"258.5\" font-size=\"23\" font-weight=\"700\" fill=\"#fffdf6\" text-anchor=\"middle\" dominant-baseline=\"central\">13</text><rect x=\"95\" y=\"226\" width=\"65\" height=\"65\" rx=\"7\" fill=\"#414d72\"/><text x=\"127.5\" y=\"258.5\" font-size=\"23\" font-weight=\"700\" fill=\"#fffdf6\" text-anchor=\"middle\" dominant-baseline=\"central\">14</text><rect x=\"164\" y=\"226\" width=\"65\" height=\"65\" rx=\"7\" fill=\"#414d72\"/><text x=\"196.5\" y=\"258.5\" font-size=\"23\" font-weight=\"700\" fill=\"#fffdf6\" text-anchor=\"middle\" dominant-baseline=\"central\">15</text><rect x=\"233\" y=\"226\" width=\"65\" height=\"65\" rx=\"7\" fill=\"#414d72\"/><text x=\"265.5\" y=\"258.5\" font-size=\"23\" font-weight=\"700\" fill=\"#fffdf6\" text-anchor=\"middle\" dominant-baseline=\"central\">16</text><g opacity=\".7\"><path d=\"M162 15V295\" fill=\"none\" stroke=\"#65efca\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" stroke-dasharray=\"7 7\"/></g><text x=\"450\" y=\"91\" font-size=\"26\" font-weight=\"700\" fill=\"#fffdf6\" text-anchor=\"middle\" dominant-baseline=\"central\">沿虚线折叠</text><rect x=\"362\" y=\"139\" width=\"30\" height=\"30\" rx=\"6\" fill=\"#ffd166\"/><text x=\"473\" y=\"155\" font-size=\"26\" font-weight=\"700\" fill=\"#ffd166\" text-anchor=\"middle\" dominant-baseline=\"central\">标记格</text><path d=\"M356 214H400\" fill=\"none\" stroke=\"#65efca\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" stroke-dasharray=\"7 7\"/><text x=\"473\" y=\"214\" font-size=\"26\" font-weight=\"700\" fill=\"#65efca\" text-anchor=\"middle\" dominant-baseline=\"central\">折痕</text>","ask":"沿虚线对折，黄色格会与哪格重合？","choices":["8 号","1 号","13 号"],"right":1,"explain":"4 和 1 号格关于虚线对称。"},{"art":"<rect x=\"0\" y=\"0\" width=\"600\" height=\"310\" rx=\"0\" fill=\"#c3eadf\"/><ellipse cx=\"12\" cy=\"12\" rx=\"4\" ry=\"4\" fill=\"#ffffff66\"/><ellipse cx=\"69\" cy=\"294\" rx=\"5\" ry=\"5\" fill=\"#ffffff66\"/><ellipse cx=\"126\" cy=\"12\" rx=\"6\" ry=\"6\" fill=\"#ffffff66\"/><ellipse cx=\"183\" cy=\"294\" rx=\"7\" ry=\"7\" fill=\"#ffffff66\"/><ellipse cx=\"240\" cy=\"12\" rx=\"8\" ry=\"8\" fill=\"#ffffff66\"/><ellipse cx=\"297\" cy=\"294\" rx=\"4\" ry=\"4\" fill=\"#ffffff66\"/><ellipse cx=\"354\" cy=\"12\" rx=\"5\" ry=\"5\" fill=\"#ffffff66\"/><ellipse cx=\"411\" cy=\"294\" rx=\"6\" ry=\"6\" fill=\"#ffffff66\"/><ellipse cx=\"468\" cy=\"12\" rx=\"7\" ry=\"7\" fill=\"#ffffff66\"/><ellipse cx=\"525\" cy=\"294\" rx=\"8\" ry=\"8\" fill=\"#ffffff66\"/><ellipse cx=\"582\" cy=\"12\" rx=\"4\" ry=\"4\" fill=\"#ffffff66\"/><path d=\"M0 30Q100 60 214 14T511 14L600 0V68H0Z\" fill=\"#93ddca\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M0 239Q180 335 440 265T600 271V310H0Z\" fill=\"#81ceb6\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"19\" y=\"33\" width=\"562\" height=\"112\" rx=\"24\" fill=\"#ffffffaa\"/><text x=\"57\" y=\"89\" fill=\"#143454\" font-size=\"26\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">上</text><g transform=\"translate(203 89) scale(1)\"><ellipse cx=\"0\" cy=\"0\" rx=\"38\" ry=\"38\" fill=\"#fff\"/><rect x=\"-12\" y=\"1\" width=\"24\" height=\"27\" rx=\"8\" fill=\"#ca965e\"/><path d=\"M-32 7Q-26-30 0-30Q26-30 32 7Z\" fill=\"#e15252\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"-15\" cy=\"-5\" rx=\"5\" ry=\"5\" fill=\"#fff\"/><ellipse cx=\"4\" cy=\"-17\" rx=\"6\" ry=\"6\" fill=\"#fff\"/><ellipse cx=\"19\" cy=\"-3\" rx=\"4\" ry=\"4\" fill=\"#fff\"/></g><g transform=\"translate(326 89) scale(1)\"><ellipse cx=\"0\" cy=\"0\" rx=\"38\" ry=\"38\" fill=\"#fff\"/><path d=\"M16-27A31 31 0 1 0 30 17A32 32 0 0 1 16-27\" fill=\"#6b58bd\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g><g transform=\"translate(449 89) scale(1)\"><ellipse cx=\"0\" cy=\"0\" rx=\"38\" ry=\"38\" fill=\"#fff\"/><path d=\"M-32 0Q-13-30 12-11L31-22V22L12 11Q-13 30-32 0Z\" fill=\"#118eb4\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"-17\" cy=\"-3\" rx=\"4\" ry=\"4\" fill=\"#143454\"/><path d=\"M0-7L10 1L0 8Z\" fill=\"#ffcb59\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g><rect x=\"19\" y=\"165\" width=\"562\" height=\"112\" rx=\"24\" fill=\"#ffffffaa\"/><text x=\"57\" y=\"221\" fill=\"#143454\" font-size=\"26\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">下</text><g transform=\"translate(264.5 221) scale(1)\"><ellipse cx=\"0\" cy=\"0\" rx=\"38\" ry=\"38\" fill=\"#fff\"/><path d=\"M-32 0Q-13-30 12-11L31-22V22L12 11Q-13 30-32 0Z\" fill=\"#118eb4\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"-17\" cy=\"-3\" rx=\"4\" ry=\"4\" fill=\"#143454\"/><path d=\"M0-7L10 1L0 8Z\" fill=\"#ffcb59\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g><g transform=\"translate(387.5 221) scale(1)\"><ellipse cx=\"0\" cy=\"0\" rx=\"38\" ry=\"38\" fill=\"#fff\"/><rect x=\"-12\" y=\"1\" width=\"24\" height=\"27\" rx=\"8\" fill=\"#ca965e\"/><path d=\"M-32 7Q-26-30 0-30Q26-30 32 7Z\" fill=\"#e15252\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"-15\" cy=\"-5\" rx=\"5\" ry=\"5\" fill=\"#fff\"/><ellipse cx=\"4\" cy=\"-17\" rx=\"6\" ry=\"6\" fill=\"#fff\"/><ellipse cx=\"19\" cy=\"-3\" rx=\"4\" ry=\"4\" fill=\"#fff\"/></g>","ask":"上排的哪件东西在下排不见了？","choices":["蘑菇","月亮","小鱼"],"right":1,"explain":"两排都有的先配对，剩下的是月亮。"},{"art":"<rect x=\"0\" y=\"0\" width=\"600\" height=\"310\" rx=\"0\" fill=\"#e5ddff\"/><ellipse cx=\"12\" cy=\"12\" rx=\"4\" ry=\"4\" fill=\"#ffffff66\"/><ellipse cx=\"69\" cy=\"294\" rx=\"5\" ry=\"5\" fill=\"#ffffff66\"/><ellipse cx=\"126\" cy=\"12\" rx=\"6\" ry=\"6\" fill=\"#ffffff66\"/><ellipse cx=\"183\" cy=\"294\" rx=\"7\" ry=\"7\" fill=\"#ffffff66\"/><ellipse cx=\"240\" cy=\"12\" rx=\"8\" ry=\"8\" fill=\"#ffffff66\"/><ellipse cx=\"297\" cy=\"294\" rx=\"4\" ry=\"4\" fill=\"#ffffff66\"/><ellipse cx=\"354\" cy=\"12\" rx=\"5\" ry=\"5\" fill=\"#ffffff66\"/><ellipse cx=\"411\" cy=\"294\" rx=\"6\" ry=\"6\" fill=\"#ffffff66\"/><ellipse cx=\"468\" cy=\"12\" rx=\"7\" ry=\"7\" fill=\"#ffffff66\"/><ellipse cx=\"525\" cy=\"294\" rx=\"8\" ry=\"8\" fill=\"#ffffff66\"/><ellipse cx=\"582\" cy=\"12\" rx=\"4\" ry=\"4\" fill=\"#ffffff66\"/><ellipse cx=\"300\" cy=\"348\" rx=\"510\" ry=\"141\" fill=\"#c7b6ea\"/><ellipse cx=\"299\" cy=\"366\" rx=\"380\" ry=\"110\" fill=\"#ac9ad4\"/><rect x=\"112\" y=\"12\" width=\"116\" height=\"286\" rx=\"21\" fill=\"#ffffff82\"/><text x=\"170\" y=\"39\" fill=\"#5a499a\" font-size=\"27\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">1</text><g transform=\"translate(170 121.75) scale(1.186046511627907)\"><path d=\"M-32-7L-34-34L-15-23Q0-28 15-23L34-34L32-7Q44 31 0 31Q-44 31-32-7Z\" fill=\"#ffbe72\" stroke=\"#b56837\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-28-25L-19-20L-28-13ZM28-25L19-20L28-13Z\" fill=\"#e57762\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-6-20L-5-14M0-21V-13M6-20L5-14\" fill=\"none\" stroke=\"#c47a36\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"-15\" cy=\"0\" rx=\"5\" ry=\"8\" fill=\"#143454\"/><ellipse cx=\"-16\" cy=\"-3\" rx=\"1.7\" ry=\"1.7\" fill=\"#fff\"/><ellipse cx=\"15\" cy=\"0\" rx=\"5\" ry=\"8\" fill=\"#143454\"/><ellipse cx=\"14\" cy=\"-3\" rx=\"1.7\" ry=\"1.7\" fill=\"#fff\"/><path d=\"M-4 10H4L0 15Z\" fill=\"#9a493d\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-9 17Q-5 21 0 15Q5 21 9 17\" fill=\"none\" stroke=\"#793c27\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g><g transform=\"translate(170 233.25) scale(1.186046511627907)\"><path d=\"M-32-7L-34-34L-15-23Q0-28 15-23L34-34L32-7Q44 31 0 31Q-44 31-32-7Z\" fill=\"#ffbe72\" stroke=\"#b56837\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-28-25L-19-20L-28-13ZM28-25L19-20L28-13Z\" fill=\"#e57762\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-6-20L-5-14M0-21V-13M6-20L5-14\" fill=\"none\" stroke=\"#c47a36\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"-15\" cy=\"0\" rx=\"5\" ry=\"8\" fill=\"#143454\"/><ellipse cx=\"-16\" cy=\"-3\" rx=\"1.7\" ry=\"1.7\" fill=\"#fff\"/><ellipse cx=\"15\" cy=\"0\" rx=\"5\" ry=\"8\" fill=\"#143454\"/><ellipse cx=\"14\" cy=\"-3\" rx=\"1.7\" ry=\"1.7\" fill=\"#fff\"/><path d=\"M-4 10H4L0 15Z\" fill=\"#9a493d\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-9 17Q-5 21 0 15Q5 21 9 17\" fill=\"none\" stroke=\"#793c27\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g><rect x=\"242\" y=\"12\" width=\"116\" height=\"286\" rx=\"21\" fill=\"#ffffff82\"/><text x=\"300\" y=\"39\" fill=\"#5a499a\" font-size=\"27\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">2</text><g transform=\"translate(300 121.75) scale(1.186046511627907)\"><path d=\"M-32-7L-34-34L-15-23Q0-28 15-23L34-34L32-7Q44 31 0 31Q-44 31-32-7Z\" fill=\"#ffbe72\" stroke=\"#b56837\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-28-25L-19-20L-28-13ZM28-25L19-20L28-13Z\" fill=\"#e57762\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-6-20L-5-14M0-21V-13M6-20L5-14\" fill=\"none\" stroke=\"#c47a36\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"-15\" cy=\"0\" rx=\"5\" ry=\"8\" fill=\"#143454\"/><ellipse cx=\"-16\" cy=\"-3\" rx=\"1.7\" ry=\"1.7\" fill=\"#fff\"/><ellipse cx=\"15\" cy=\"0\" rx=\"5\" ry=\"8\" fill=\"#143454\"/><ellipse cx=\"14\" cy=\"-3\" rx=\"1.7\" ry=\"1.7\" fill=\"#fff\"/><path d=\"M-4 10H4L0 15Z\" fill=\"#9a493d\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-9 17Q-5 21 0 15Q5 21 9 17\" fill=\"none\" stroke=\"#793c27\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g><g transform=\"translate(300 233.25) scale(1.186046511627907)\"><path d=\"M-32-7L-34-34L-15-23Q0-28 15-23L34-34L32-7Q44 31 0 31Q-44 31-32-7Z\" fill=\"#ffbe72\" stroke=\"#b56837\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-28-25L-19-20L-28-13ZM28-25L19-20L28-13Z\" fill=\"#e57762\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-6-20L-5-14M0-21V-13M6-20L5-14\" fill=\"none\" stroke=\"#c47a36\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-22 1q7 7 14 0\" fill=\"none\" stroke=\"#143454\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M8 1q7 7 14 0\" fill=\"none\" stroke=\"#143454\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-4 10H4L0 15Z\" fill=\"#9a493d\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-9 17Q-5 21 0 15Q5 21 9 17\" fill=\"none\" stroke=\"#793c27\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g><rect x=\"372\" y=\"12\" width=\"116\" height=\"286\" rx=\"21\" fill=\"#ffffff82\"/><text x=\"430\" y=\"39\" fill=\"#5a499a\" font-size=\"27\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">3</text><g transform=\"translate(430 121.75) scale(1.186046511627907)\"><path d=\"M-32-7L-34-34L-15-23Q0-28 15-23L34-34L32-7Q44 31 0 31Q-44 31-32-7Z\" fill=\"#ffbe72\" stroke=\"#b56837\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-28-25L-19-20L-28-13ZM28-25L19-20L28-13Z\" fill=\"#e57762\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-6-20L-5-14M0-21V-13M6-20L5-14\" fill=\"none\" stroke=\"#c47a36\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"-15\" cy=\"0\" rx=\"5\" ry=\"8\" fill=\"#143454\"/><ellipse cx=\"-16\" cy=\"-3\" rx=\"1.7\" ry=\"1.7\" fill=\"#fff\"/><ellipse cx=\"15\" cy=\"0\" rx=\"5\" ry=\"8\" fill=\"#143454\"/><ellipse cx=\"14\" cy=\"-3\" rx=\"1.7\" ry=\"1.7\" fill=\"#fff\"/><path d=\"M-4 10H4L0 15Z\" fill=\"#9a493d\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-9 17Q-5 21 0 15Q5 21 9 17\" fill=\"none\" stroke=\"#793c27\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g><g transform=\"translate(430 233.25) scale(1.186046511627907)\"><path d=\"M-32-7L-34-34L-15-23Q0-28 15-23L34-34L32-7Q44 31 0 31Q-44 31-32-7Z\" fill=\"#ffbe72\" stroke=\"#b56837\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-28-25L-19-20L-28-13ZM28-25L19-20L28-13Z\" fill=\"#e57762\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-6-20L-5-14M0-21V-13M6-20L5-14\" fill=\"none\" stroke=\"#c47a36\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"-15\" cy=\"0\" rx=\"5\" ry=\"8\" fill=\"#143454\"/><ellipse cx=\"-16\" cy=\"-3\" rx=\"1.7\" ry=\"1.7\" fill=\"#fff\"/><ellipse cx=\"15\" cy=\"0\" rx=\"5\" ry=\"8\" fill=\"#143454\"/><ellipse cx=\"14\" cy=\"-3\" rx=\"1.7\" ry=\"1.7\" fill=\"#fff\"/><path d=\"M-4 10H4L0 15Z\" fill=\"#9a493d\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-9 17Q-5 21 0 15Q5 21 9 17\" fill=\"none\" stroke=\"#793c27\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g>","ask":"哪一列有只闭眼猫？","choices":["第1列","第2列","第3列"],"right":1,"explain":"从上数第2排，找眼睛画成弧线的猫。"},{"art":"<rect x=\"0\" y=\"0\" width=\"600\" height=\"310\" rx=\"0\" fill=\"#ffefcc\"/><ellipse cx=\"12\" cy=\"12\" rx=\"4\" ry=\"4\" fill=\"#ffffff66\"/><ellipse cx=\"69\" cy=\"294\" rx=\"5\" ry=\"5\" fill=\"#ffffff66\"/><ellipse cx=\"126\" cy=\"12\" rx=\"6\" ry=\"6\" fill=\"#ffffff66\"/><ellipse cx=\"183\" cy=\"294\" rx=\"7\" ry=\"7\" fill=\"#ffffff66\"/><ellipse cx=\"240\" cy=\"12\" rx=\"8\" ry=\"8\" fill=\"#ffffff66\"/><ellipse cx=\"297\" cy=\"294\" rx=\"4\" ry=\"4\" fill=\"#ffffff66\"/><ellipse cx=\"354\" cy=\"12\" rx=\"5\" ry=\"5\" fill=\"#ffffff66\"/><ellipse cx=\"411\" cy=\"294\" rx=\"6\" ry=\"6\" fill=\"#ffffff66\"/><ellipse cx=\"468\" cy=\"12\" rx=\"7\" ry=\"7\" fill=\"#ffffff66\"/><ellipse cx=\"525\" cy=\"294\" rx=\"8\" ry=\"8\" fill=\"#ffffff66\"/><ellipse cx=\"582\" cy=\"12\" rx=\"4\" ry=\"4\" fill=\"#ffffff66\"/><rect x=\"18\" y=\"18\" width=\"564\" height=\"286\" rx=\"24\" fill=\"#d8b87a\"/><rect x=\"18\" y=\"12\" width=\"564\" height=\"286\" rx=\"24\" fill=\"#fffdf5\"/><path d=\"M545 3H565V31L555 24L545 31Z\" fill=\"#ca6247\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"32\" y=\"45\" width=\"536\" height=\"44\" rx=\"12\" fill=\"#fff9e8\"/><ellipse cx=\"59\" cy=\"67\" rx=\"19\" ry=\"19\" fill=\"#805631\"/><text x=\"59\" y=\"67\" fill=\"#fff\" font-size=\"23\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">1</text><text x=\"134.5\" y=\"67\" fill=\"#143454\" font-size=\"32\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">山</text><text x=\"229.5\" y=\"67\" fill=\"#143454\" font-size=\"32\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">土</text><text x=\"324.5\" y=\"67\" fill=\"#143454\" font-size=\"32\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">雨</text><text x=\"419.5\" y=\"67\" fill=\"#143454\" font-size=\"32\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">石</text><text x=\"514.5\" y=\"67\" fill=\"#143454\" font-size=\"32\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">红</text><rect x=\"32\" y=\"133\" width=\"536\" height=\"44\" rx=\"12\" fill=\"#f9eccc\"/><ellipse cx=\"59\" cy=\"155\" rx=\"19\" ry=\"19\" fill=\"#805631\"/><text x=\"59\" y=\"155\" fill=\"#fff\" font-size=\"23\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">2</text><text x=\"134.5\" y=\"155\" fill=\"#143454\" font-size=\"32\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">金</text><text x=\"229.5\" y=\"155\" fill=\"#143454\" font-size=\"32\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">月</text><text x=\"324.5\" y=\"155\" fill=\"#143454\" font-size=\"32\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">竹</text><text x=\"419.5\" y=\"155\" fill=\"#143454\" font-size=\"32\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">云</text><text x=\"514.5\" y=\"155\" fill=\"#143454\" font-size=\"32\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">禾</text><rect x=\"32\" y=\"221\" width=\"536\" height=\"44\" rx=\"12\" fill=\"#fff9e8\"/><ellipse cx=\"59\" cy=\"243\" rx=\"19\" ry=\"19\" fill=\"#805631\"/><text x=\"59\" y=\"243\" fill=\"#fff\" font-size=\"23\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">3</text><text x=\"134.5\" y=\"243\" fill=\"#143454\" font-size=\"32\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">金</text><text x=\"229.5\" y=\"243\" fill=\"#143454\" font-size=\"32\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">云</text><text x=\"324.5\" y=\"243\" fill=\"#143454\" font-size=\"32\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">风</text><text x=\"419.5\" y=\"243\" fill=\"#143454\" font-size=\"32\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">竹</text><text x=\"514.5\" y=\"243\" fill=\"#143454\" font-size=\"32\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">白</text>","ask":"第2行，从左数第1个汉字是？","choices":["禾","金","月"],"right":1,"explain":"按行号找准那一行，左起第1个字是“金”。"},{"art":"<rect x=\"0\" y=\"0\" width=\"600\" height=\"310\" rx=\"0\" fill=\"#cae9fc\"/><ellipse cx=\"12\" cy=\"12\" rx=\"4\" ry=\"4\" fill=\"#ffffff66\"/><ellipse cx=\"69\" cy=\"294\" rx=\"5\" ry=\"5\" fill=\"#ffffff66\"/><ellipse cx=\"126\" cy=\"12\" rx=\"6\" ry=\"6\" fill=\"#ffffff66\"/><ellipse cx=\"183\" cy=\"294\" rx=\"7\" ry=\"7\" fill=\"#ffffff66\"/><ellipse cx=\"240\" cy=\"12\" rx=\"8\" ry=\"8\" fill=\"#ffffff66\"/><ellipse cx=\"297\" cy=\"294\" rx=\"4\" ry=\"4\" fill=\"#ffffff66\"/><ellipse cx=\"354\" cy=\"12\" rx=\"5\" ry=\"5\" fill=\"#ffffff66\"/><ellipse cx=\"411\" cy=\"294\" rx=\"6\" ry=\"6\" fill=\"#ffffff66\"/><ellipse cx=\"468\" cy=\"12\" rx=\"7\" ry=\"7\" fill=\"#ffffff66\"/><ellipse cx=\"525\" cy=\"294\" rx=\"8\" ry=\"8\" fill=\"#ffffff66\"/><ellipse cx=\"582\" cy=\"12\" rx=\"4\" ry=\"4\" fill=\"#ffffff66\"/><g transform=\"translate(80 56) scale(1)\"><ellipse cx=\"0\" cy=\"0\" rx=\"48\" ry=\"15\" fill=\"#fff\"/><ellipse cx=\"-7\" cy=\"-11\" rx=\"20\" ry=\"20\" fill=\"#fff\"/><ellipse cx=\"17\" cy=\"-6\" rx=\"15\" ry=\"15\" fill=\"#fff\"/></g><g transform=\"translate(520 51) scale(1)\"><ellipse cx=\"0\" cy=\"0\" rx=\"48\" ry=\"15\" fill=\"#fff\"/><ellipse cx=\"-7\" cy=\"-11\" rx=\"20\" ry=\"20\" fill=\"#fff\"/><ellipse cx=\"17\" cy=\"-6\" rx=\"15\" ry=\"15\" fill=\"#fff\"/></g><ellipse cx=\"300\" cy=\"371\" rx=\"509\" ry=\"132\" fill=\"#6bb9cf\"/><ellipse cx=\"217.5\" cy=\"262\" rx=\"52\" ry=\"14\" fill=\"#30839988\"/><g transform=\"translate(217.5 199.8) scale(1.45)\"><path d=\"M-33 0L0-16L33 0L0 16Z\" fill=\"#fff3af\" stroke=\"#143454\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-33 0L0 16V52L-33 36Z\" fill=\"#ffc154\" stroke=\"#143454\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M33 0L0 16V52L33 36Z\" fill=\"#f08746\" stroke=\"#143454\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g><ellipse cx=\"382.5\" cy=\"262\" rx=\"52\" ry=\"14\" fill=\"#30839988\"/><g transform=\"translate(382.5 199.8) scale(1.45)\"><path d=\"M-33 0L0-16L33 0L0 16Z\" fill=\"#fff3af\" stroke=\"#143454\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-33 0L0 16V52L-33 36Z\" fill=\"#ffc154\" stroke=\"#143454\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M33 0L0 16V52L33 36Z\" fill=\"#f08746\" stroke=\"#143454\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g>","ask":"这些竖塔一共用了几块积木？","choices":["7 块","2 块","6 块"],"right":1,"explain":"每层算一块，从左往右相加，1＋1＝2。"},{"art":"<rect x=\"0\" y=\"0\" width=\"600\" height=\"310\" rx=\"0\" fill=\"#16294b\"/><ellipse cx=\"12\" cy=\"12\" rx=\"4\" ry=\"4\" fill=\"#ffffff66\"/><ellipse cx=\"69\" cy=\"294\" rx=\"5\" ry=\"5\" fill=\"#ffffff66\"/><ellipse cx=\"126\" cy=\"12\" rx=\"6\" ry=\"6\" fill=\"#ffffff66\"/><ellipse cx=\"183\" cy=\"294\" rx=\"7\" ry=\"7\" fill=\"#ffffff66\"/><ellipse cx=\"240\" cy=\"12\" rx=\"8\" ry=\"8\" fill=\"#ffffff66\"/><ellipse cx=\"297\" cy=\"294\" rx=\"4\" ry=\"4\" fill=\"#ffffff66\"/><ellipse cx=\"354\" cy=\"12\" rx=\"5\" ry=\"5\" fill=\"#ffffff66\"/><ellipse cx=\"411\" cy=\"294\" rx=\"6\" ry=\"6\" fill=\"#ffffff66\"/><ellipse cx=\"468\" cy=\"12\" rx=\"7\" ry=\"7\" fill=\"#ffffff66\"/><ellipse cx=\"525\" cy=\"294\" rx=\"8\" ry=\"8\" fill=\"#ffffff66\"/><ellipse cx=\"582\" cy=\"12\" rx=\"4\" ry=\"4\" fill=\"#ffffff66\"/><ellipse cx=\"63\" cy=\"41\" rx=\"1\" ry=\"1\" fill=\"#496d97\"/><ellipse cx=\"244\" cy=\"41\" rx=\"2\" ry=\"2\" fill=\"#496d97\"/><ellipse cx=\"425\" cy=\"41\" rx=\"3\" ry=\"3\" fill=\"#496d97\"/><ellipse cx=\"6\" cy=\"41\" rx=\"1\" ry=\"1\" fill=\"#496d97\"/><ellipse cx=\"187\" cy=\"41\" rx=\"2\" ry=\"2\" fill=\"#496d97\"/><ellipse cx=\"368\" cy=\"41\" rx=\"3\" ry=\"3\" fill=\"#496d97\"/><ellipse cx=\"549\" cy=\"41\" rx=\"1\" ry=\"1\" fill=\"#496d97\"/><ellipse cx=\"130\" cy=\"41\" rx=\"2\" ry=\"2\" fill=\"#496d97\"/><ellipse cx=\"311\" cy=\"41\" rx=\"3\" ry=\"3\" fill=\"#496d97\"/><ellipse cx=\"492\" cy=\"41\" rx=\"1\" ry=\"1\" fill=\"#496d97\"/><ellipse cx=\"73\" cy=\"41\" rx=\"2\" ry=\"2\" fill=\"#496d97\"/><ellipse cx=\"254\" cy=\"41\" rx=\"3\" ry=\"3\" fill=\"#496d97\"/><ellipse cx=\"435\" cy=\"41\" rx=\"1\" ry=\"1\" fill=\"#496d97\"/><ellipse cx=\"16\" cy=\"41\" rx=\"2\" ry=\"2\" fill=\"#496d97\"/><ellipse cx=\"197\" cy=\"41\" rx=\"3\" ry=\"3\" fill=\"#496d97\"/><ellipse cx=\"378\" cy=\"41\" rx=\"1\" ry=\"1\" fill=\"#496d97\"/><ellipse cx=\"559\" cy=\"41\" rx=\"2\" ry=\"2\" fill=\"#496d97\"/><ellipse cx=\"140\" cy=\"41\" rx=\"3\" ry=\"3\" fill=\"#496d97\"/><ellipse cx=\"321\" cy=\"41\" rx=\"1\" ry=\"1\" fill=\"#496d97\"/><ellipse cx=\"502\" cy=\"41\" rx=\"2\" ry=\"2\" fill=\"#496d97\"/><ellipse cx=\"83\" cy=\"41\" rx=\"3\" ry=\"3\" fill=\"#496d97\"/><ellipse cx=\"264\" cy=\"41\" rx=\"1\" ry=\"1\" fill=\"#496d97\"/><ellipse cx=\"445\" cy=\"41\" rx=\"2\" ry=\"2\" fill=\"#496d97\"/><ellipse cx=\"26\" cy=\"41\" rx=\"3\" ry=\"3\" fill=\"#496d97\"/><ellipse cx=\"207\" cy=\"41\" rx=\"1\" ry=\"1\" fill=\"#496d97\"/><ellipse cx=\"388\" cy=\"41\" rx=\"2\" ry=\"2\" fill=\"#496d97\"/><ellipse cx=\"569\" cy=\"41\" rx=\"3\" ry=\"3\" fill=\"#496d97\"/><g transform=\"translate(165 34) scale(0.75)\"><path d=\"M-26-10L0-33L26-10L12-13L0 33L-12-13Z\" fill=\"#61ebce\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"0\" cy=\"-10\" rx=\"6\" ry=\"6\" fill=\"#143454\"/><path d=\"M-6-34L0-42L6-34Z\" fill=\"#ffcb59\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g><path d=\"M165 64L300 149.5\" fill=\"none\" stroke=\"#16294b\" stroke-width=\"15\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M165 64L300 149.5\" fill=\"none\" stroke=\"#fff\" stroke-width=\"6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M300 64L165 149.5\" fill=\"none\" stroke=\"#16294b\" stroke-width=\"15\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M300 64L165 149.5\" fill=\"none\" stroke=\"#fff\" stroke-width=\"6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M435 64L435 149.5\" fill=\"none\" stroke=\"#16294b\" stroke-width=\"15\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M435 64L435 149.5\" fill=\"none\" stroke=\"#fff\" stroke-width=\"6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M165 149.5L300 235\" fill=\"none\" stroke=\"#16294b\" stroke-width=\"15\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M165 149.5L300 235\" fill=\"none\" stroke=\"#fff\" stroke-width=\"6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M300 149.5L165 235\" fill=\"none\" stroke=\"#16294b\" stroke-width=\"15\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M300 149.5L165 235\" fill=\"none\" stroke=\"#fff\" stroke-width=\"6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M435 149.5L435 235\" fill=\"none\" stroke=\"#16294b\" stroke-width=\"15\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M435 149.5L435 235\" fill=\"none\" stroke=\"#fff\" stroke-width=\"6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"165\" cy=\"64\" rx=\"7\" ry=\"7\" fill=\"#ffcb59\"/><ellipse cx=\"300\" cy=\"64\" rx=\"7\" ry=\"7\" fill=\"#61ebce\"/><ellipse cx=\"435\" cy=\"64\" rx=\"7\" ry=\"7\" fill=\"#61ebce\"/><ellipse cx=\"165\" cy=\"149.5\" rx=\"7\" ry=\"7\" fill=\"#61ebce\"/><ellipse cx=\"300\" cy=\"149.5\" rx=\"7\" ry=\"7\" fill=\"#61ebce\"/><ellipse cx=\"435\" cy=\"149.5\" rx=\"7\" ry=\"7\" fill=\"#61ebce\"/><ellipse cx=\"165\" cy=\"235\" rx=\"7\" ry=\"7\" fill=\"#61ebce\"/><ellipse cx=\"300\" cy=\"235\" rx=\"7\" ry=\"7\" fill=\"#61ebce\"/><ellipse cx=\"435\" cy=\"235\" rx=\"7\" ry=\"7\" fill=\"#61ebce\"/><rect x=\"130\" y=\"250\" width=\"70\" height=\"45\" rx=\"15\" fill=\"#305781\"/><text x=\"165\" y=\"272\" fill=\"#fff\" font-size=\"28\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><rect x=\"265\" y=\"250\" width=\"70\" height=\"45\" rx=\"15\" fill=\"#305781\"/><text x=\"300\" y=\"272\" fill=\"#fff\" font-size=\"28\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><rect x=\"400\" y=\"250\" width=\"70\" height=\"45\" rx=\"15\" fill=\"#305781\"/><text x=\"435\" y=\"272\" fill=\"#fff\" font-size=\"28\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text>","ask":"跟飞箭向下走，交叉处不换线。到哪站？","choices":["A","B","C"],"right":0,"explain":"每层圆点所在列依次是 A → B → A。"},{"art":"<rect x=\"0\" y=\"0\" width=\"600\" height=\"310\" fill=\"#dff4df\" rx=\"0\"/><ellipse cx=\"94\" cy=\"280\" rx=\"175\" ry=\"98\" fill=\"#c0e6c3\"/><ellipse cx=\"563\" cy=\"41\" rx=\"111\" ry=\"83\" fill=\"#caf0c9\"/><path d=\"M130 21V289\" stroke=\"#207c72\" stroke-width=\"3\" stroke-linecap=\"round\" fill=\"none\"/><ellipse cx=\"76\" cy=\"120\" rx=\"22\" ry=\"22\" fill=\"#207c72\"/><text x=\"76\" y=\"120\" fill=\"#fffcf3\" font-size=\"23\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><rect x=\"130\" y=\"111\" width=\"235\" height=\"18\" fill=\"#965f3b\" rx=\"7\"/><rect x=\"172\" y=\"115\" width=\"181\" height=\"4\" fill=\"#deb185\" rx=\"2\"/><ellipse cx=\"361\" cy=\"120\" rx=\"5\" ry=\"8\" fill=\"#ffd398\"/><path d=\"M305 120l21 -18\" stroke=\"#95582c\" stroke-width=\"6\" stroke-linecap=\"round\" fill=\"none\"/><ellipse cx=\"329\" cy=\"102\" rx=\"15\" ry=\"8\" fill=\"#409b58\"/><ellipse cx=\"76\" cy=\"190\" rx=\"22\" ry=\"22\" fill=\"#207c72\"/><text x=\"76\" y=\"190\" fill=\"#fffcf3\" font-size=\"23\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><rect x=\"130\" y=\"181\" width=\"288\" height=\"18\" fill=\"#965f3b\" rx=\"7\"/><rect x=\"172\" y=\"185\" width=\"234\" height=\"4\" fill=\"#deb185\" rx=\"2\"/><ellipse cx=\"414\" cy=\"190\" rx=\"5\" ry=\"8\" fill=\"#ffd398\"/><path d=\"M358 190l21 -18\" stroke=\"#95582c\" stroke-width=\"6\" stroke-linecap=\"round\" fill=\"none\"/><ellipse cx=\"382\" cy=\"172\" rx=\"15\" ry=\"8\" fill=\"#409b58\"/>","ask":"哪根树枝最短？","choices":["A","B"],"right":0,"explain":"左端对齐，看右端伸到了哪里。"},{"art":"<rect x=\"0\" y=\"0\" width=\"600\" height=\"310\" fill=\"#cceffd\" rx=\"0\"/><ellipse cx=\"291\" cy=\"322\" rx=\"396\" ry=\"141\" fill=\"#86d2a4\"/><rect x=\"157\" y=\"17\" width=\"286\" height=\"46\" fill=\"#207c72\" rx=\"12\"/><text x=\"300\" y=\"40\" fill=\"#fffcf3\" font-size=\"23\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">← 队首　　　 队尾 →</text><ellipse cx=\"160\" cy=\"191\" rx=\"56\" ry=\"13\" fill=\"#62b998\"/><g transform=\"translate(160 148) scale(1.32)\"><ellipse cx=\"-25\" cy=\"-26\" rx=\"10\" ry=\"28\" fill=\"#fffcf3\"/><ellipse cx=\"-25\" cy=\"-26\" rx=\"6\" ry=\"21\" fill=\"#e38485\"/><ellipse cx=\"25\" cy=\"-26\" rx=\"10\" ry=\"28\" fill=\"#fffcf3\"/><ellipse cx=\"25\" cy=\"-26\" rx=\"6\" ry=\"21\" fill=\"#e38485\"/><ellipse cx=\"0\" cy=\"0\" rx=\"42\" ry=\"36\" fill=\"#fffcf3\"/><ellipse cx=\"-17\" cy=\"-4\" rx=\"4\" ry=\"6\" fill=\"#193751\"/><ellipse cx=\"-27\" cy=\"8\" rx=\"6\" ry=\"4\" fill=\"#ec9077\"/><ellipse cx=\"17\" cy=\"-4\" rx=\"4\" ry=\"6\" fill=\"#193751\"/><ellipse cx=\"27\" cy=\"8\" rx=\"6\" ry=\"4\" fill=\"#ec9077\"/><ellipse cx=\"0\" cy=\"11\" rx=\"14\" ry=\"10\" fill=\"#fffcf3\"/><ellipse cx=\"0\" cy=\"6\" rx=\"5\" ry=\"3\" fill=\"#193751\"/><path d=\"M-6 14Q0 19 6 14\" stroke=\"#193751\" stroke-width=\"2\" stroke-linecap=\"round\" fill=\"none\"/></g><rect x=\"106\" y=\"218\" width=\"108\" height=\"44\" fill=\"#ffcc55\" rx=\"12\"/><text x=\"160\" y=\"240\" fill=\"#193751\" font-size=\"23\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">小兔</text><ellipse cx=\"300\" cy=\"191\" rx=\"56\" ry=\"13\" fill=\"#62b998\"/><g transform=\"translate(300 148) scale(1.32)\"><ellipse cx=\"-25\" cy=\"-26\" rx=\"15\" ry=\"16\" fill=\"#bb8150\"/><ellipse cx=\"-25\" cy=\"-26\" rx=\"6\" ry=\"9\" fill=\"#e38485\"/><ellipse cx=\"25\" cy=\"-26\" rx=\"15\" ry=\"16\" fill=\"#bb8150\"/><ellipse cx=\"25\" cy=\"-26\" rx=\"6\" ry=\"9\" fill=\"#e38485\"/><ellipse cx=\"0\" cy=\"0\" rx=\"42\" ry=\"36\" fill=\"#bb8150\"/><ellipse cx=\"-17\" cy=\"-4\" rx=\"4\" ry=\"6\" fill=\"#193751\"/><ellipse cx=\"-27\" cy=\"8\" rx=\"6\" ry=\"4\" fill=\"#ec9077\"/><ellipse cx=\"17\" cy=\"-4\" rx=\"4\" ry=\"6\" fill=\"#193751\"/><ellipse cx=\"27\" cy=\"8\" rx=\"6\" ry=\"4\" fill=\"#ec9077\"/><ellipse cx=\"0\" cy=\"11\" rx=\"14\" ry=\"10\" fill=\"#fffcf3\"/><ellipse cx=\"0\" cy=\"6\" rx=\"5\" ry=\"3\" fill=\"#193751\"/><path d=\"M-6 14Q0 19 6 14\" stroke=\"#193751\" stroke-width=\"2\" stroke-linecap=\"round\" fill=\"none\"/></g><rect x=\"246\" y=\"218\" width=\"108\" height=\"44\" fill=\"#fffcf3\" rx=\"12\"/><text x=\"300\" y=\"240\" fill=\"#193751\" font-size=\"23\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">小熊</text><ellipse cx=\"440\" cy=\"191\" rx=\"56\" ry=\"13\" fill=\"#62b998\"/><g transform=\"translate(440 148) scale(1.32)\"><path d=\"M-39 -12l14-31 14 31\" fill=\"#f8bb55\"/><path d=\"M11 -12l14-31 14 31\" fill=\"#f8bb55\"/><ellipse cx=\"0\" cy=\"0\" rx=\"42\" ry=\"36\" fill=\"#f8bb55\"/><ellipse cx=\"-17\" cy=\"-4\" rx=\"4\" ry=\"6\" fill=\"#193751\"/><ellipse cx=\"-27\" cy=\"8\" rx=\"6\" ry=\"4\" fill=\"#ec9077\"/><ellipse cx=\"17\" cy=\"-4\" rx=\"4\" ry=\"6\" fill=\"#193751\"/><ellipse cx=\"27\" cy=\"8\" rx=\"6\" ry=\"4\" fill=\"#ec9077\"/><ellipse cx=\"0\" cy=\"11\" rx=\"14\" ry=\"10\" fill=\"#fffcf3\"/><ellipse cx=\"0\" cy=\"6\" rx=\"5\" ry=\"3\" fill=\"#193751\"/><path d=\"M-6 14Q0 19 6 14\" stroke=\"#193751\" stroke-width=\"2\" stroke-linecap=\"round\" fill=\"none\"/></g><rect x=\"386\" y=\"218\" width=\"108\" height=\"44\" fill=\"#fffcf3\" rx=\"12\"/><text x=\"440\" y=\"240\" fill=\"#193751\" font-size=\"23\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">小猫</text>","ask":"从小兔向后数1位是谁？","choices":["小熊","小猫","小兔"],"right":0,"explain":"不算自己，向右数1位。"},{"art":"<rect x=\"0\" y=\"0\" width=\"600\" height=\"310\" fill=\"#ecedfe\" rx=\"0\"/><rect x=\"165\" y=\"11.5\" width=\"270\" height=\"45\" fill=\"#564780\" rx=\"12\"/><text x=\"300\" y=\"34\" fill=\"#fffcf3\" font-size=\"23\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">下沉的一边更重</text><g transform=\"translate(300 189) scale(1.12)\"><path d=\"M0 0V87M-39 87H39\" stroke=\"#193751\" stroke-width=\"10\" stroke-linecap=\"round\" fill=\"none\"/><path d=\"M-65 -22L65 22\" stroke=\"#207c72\" stroke-width=\"9\" stroke-linecap=\"round\" fill=\"none\"/><ellipse cx=\"0\" cy=\"0\" rx=\"10\" ry=\"10\" fill=\"#ffcc55\"/><g transform=\"translate(-59 -20) scale(1)\"><rect x=\"-35.5\" y=\"-10.5\" width=\"71\" height=\"9\" fill=\"#193751\" rx=\"12\"/><g transform=\"translate(0 -46) scale(0.77)\"><ellipse cx=\"-25\" cy=\"-26\" rx=\"10\" ry=\"28\" fill=\"#fffcf3\"/><ellipse cx=\"-25\" cy=\"-26\" rx=\"6\" ry=\"21\" fill=\"#e38485\"/><ellipse cx=\"25\" cy=\"-26\" rx=\"10\" ry=\"28\" fill=\"#fffcf3\"/><ellipse cx=\"25\" cy=\"-26\" rx=\"6\" ry=\"21\" fill=\"#e38485\"/><ellipse cx=\"0\" cy=\"0\" rx=\"42\" ry=\"36\" fill=\"#fffcf3\"/><ellipse cx=\"-17\" cy=\"-4\" rx=\"4\" ry=\"6\" fill=\"#193751\"/><ellipse cx=\"-27\" cy=\"8\" rx=\"6\" ry=\"4\" fill=\"#ec9077\"/><ellipse cx=\"17\" cy=\"-4\" rx=\"4\" ry=\"6\" fill=\"#193751\"/><ellipse cx=\"27\" cy=\"8\" rx=\"6\" ry=\"4\" fill=\"#ec9077\"/><ellipse cx=\"0\" cy=\"11\" rx=\"14\" ry=\"10\" fill=\"#fffcf3\"/><ellipse cx=\"0\" cy=\"6\" rx=\"5\" ry=\"3\" fill=\"#193751\"/><path d=\"M-6 14Q0 19 6 14\" stroke=\"#193751\" stroke-width=\"2\" stroke-linecap=\"round\" fill=\"none\"/></g></g><g transform=\"translate(59 20) scale(1)\"><rect x=\"-35.5\" y=\"-10.5\" width=\"71\" height=\"9\" fill=\"#193751\" rx=\"12\"/><g transform=\"translate(0 -46) scale(0.77)\"><ellipse cx=\"-25\" cy=\"-26\" rx=\"15\" ry=\"16\" fill=\"#ffacaf\"/><ellipse cx=\"-25\" cy=\"-26\" rx=\"6\" ry=\"9\" fill=\"#e38485\"/><ellipse cx=\"25\" cy=\"-26\" rx=\"15\" ry=\"16\" fill=\"#ffacaf\"/><ellipse cx=\"25\" cy=\"-26\" rx=\"6\" ry=\"9\" fill=\"#e38485\"/><ellipse cx=\"0\" cy=\"0\" rx=\"42\" ry=\"36\" fill=\"#ffacaf\"/><ellipse cx=\"-17\" cy=\"-4\" rx=\"4\" ry=\"6\" fill=\"#193751\"/><ellipse cx=\"-27\" cy=\"8\" rx=\"6\" ry=\"4\" fill=\"#ec9077\"/><ellipse cx=\"17\" cy=\"-4\" rx=\"4\" ry=\"6\" fill=\"#193751\"/><ellipse cx=\"27\" cy=\"8\" rx=\"6\" ry=\"4\" fill=\"#ec9077\"/><ellipse cx=\"0\" cy=\"12\" rx=\"15\" ry=\"10\" fill=\"#ec758a\"/><ellipse cx=\"-6\" cy=\"12\" rx=\"2\" ry=\"4\" fill=\"#193751\"/><ellipse cx=\"6\" cy=\"12\" rx=\"2\" ry=\"4\" fill=\"#193751\"/></g></g></g>","ask":"哪只小动物最重？","choices":["小猪","小兔"],"right":0,"explain":"从轻到重是小兔、小猪。"},{"art":"<rect x=\"0\" y=\"0\" width=\"600\" height=\"310\" fill=\"#eff5ff\" rx=\"0\"/><rect x=\"196.5\" y=\"25\" width=\"295\" height=\"272\" fill=\"#fffcf3\" rx=\"9\"/><rect x=\"239\" y=\"44\" width=\"58\" height=\"58\" fill=\"#d3e7fb\" rx=\"4\"/><rect x=\"299\" y=\"44\" width=\"58\" height=\"58\" fill=\"#d3e7fb\" rx=\"4\"/><rect x=\"359\" y=\"44\" width=\"58\" height=\"58\" fill=\"#d3e7fb\" rx=\"4\"/><rect x=\"419\" y=\"44\" width=\"58\" height=\"58\" fill=\"#d3e7fb\" rx=\"4\"/><text x=\"220\" y=\"73\" fill=\"#193751\" font-size=\"23\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">1</text><text x=\"268\" y=\"22\" fill=\"#193751\" font-size=\"23\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">1</text><rect x=\"239\" y=\"104\" width=\"58\" height=\"58\" fill=\"#d3e7fb\" rx=\"4\"/><rect x=\"299\" y=\"104\" width=\"58\" height=\"58\" fill=\"#d3e7fb\" rx=\"4\"/><rect x=\"359\" y=\"104\" width=\"58\" height=\"58\" fill=\"#d3e7fb\" rx=\"4\"/><rect x=\"419\" y=\"104\" width=\"58\" height=\"58\" fill=\"#d3e7fb\" rx=\"4\"/><text x=\"220\" y=\"133\" fill=\"#193751\" font-size=\"23\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">2</text><text x=\"328\" y=\"22\" fill=\"#193751\" font-size=\"23\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">2</text><rect x=\"239\" y=\"164\" width=\"58\" height=\"58\" fill=\"#d3e7fb\" rx=\"4\"/><rect x=\"299\" y=\"164\" width=\"58\" height=\"58\" fill=\"#d3e7fb\" rx=\"4\"/><rect x=\"359\" y=\"164\" width=\"58\" height=\"58\" fill=\"#d3e7fb\" rx=\"4\"/><rect x=\"419\" y=\"164\" width=\"58\" height=\"58\" fill=\"#d3e7fb\" rx=\"4\"/><text x=\"220\" y=\"193\" fill=\"#193751\" font-size=\"23\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">3</text><text x=\"388\" y=\"22\" fill=\"#193751\" font-size=\"23\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">3</text><rect x=\"239\" y=\"224\" width=\"58\" height=\"58\" fill=\"#d3e7fb\" rx=\"4\"/><rect x=\"299\" y=\"224\" width=\"58\" height=\"58\" fill=\"#d3e7fb\" rx=\"4\"/><rect x=\"359\" y=\"224\" width=\"58\" height=\"58\" fill=\"#d3e7fb\" rx=\"4\"/><rect x=\"419\" y=\"224\" width=\"58\" height=\"58\" fill=\"#d3e7fb\" rx=\"4\"/><text x=\"220\" y=\"253\" fill=\"#193751\" font-size=\"23\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">4</text><text x=\"448\" y=\"22\" fill=\"#193751\" font-size=\"23\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">4</text><path d=\"M238 163H478\" stroke=\"#af4c21\" stroke-width=\"5\" stroke-linecap=\"round\" fill=\"none\"/><ellipse cx=\"328\" cy=\"253\" rx=\"17.4\" ry=\"17.4\" fill=\"#207c72\"/><text x=\"106\" y=\"116\" fill=\"#193751\" font-size=\"23\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">橙线是折痕</text><text x=\"106\" y=\"163\" fill=\"#193751\" font-size=\"23\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">绿点是小孔</text>","ask":"对折打孔再展开，另一个孔在哪？","choices":["4行3列","1行3列","4行2列","1行2列"],"right":3,"explain":"两孔离折痕一样远，列不变。"},{"art":"<rect x=\"0\" y=\"0\" width=\"600\" height=\"310\" fill=\"#142c52\" rx=\"0\"/><g transform=\"translate(105 84) scale(1)\"><ellipse cx=\"0\" cy=\"0\" rx=\"61\" ry=\"61\" fill=\"#345279\"/><g transform=\"translate(-24 -24) scale(1)\"><ellipse cx=\"0\" cy=\"0\" rx=\"13\" ry=\"13\" fill=\"#ffcc55\"/></g><g transform=\"translate(24 -24) scale(1)\"><ellipse cx=\"0\" cy=\"0\" rx=\"14\" ry=\"14\" fill=\"#c1abff\"/><ellipse cx=\"0\" cy=\"0\" rx=\"7\" ry=\"7\" fill=\"#193751\"/></g><g transform=\"translate(-24 24) scale(1)\"><path d=\"M0-13V13M-13 0H13\" stroke=\"#feae8e\" stroke-width=\"9\" stroke-linecap=\"round\" fill=\"none\"/></g><g transform=\"translate(24 24) scale(1)\"><path d=\"M0-15L16 13H-16Z\" fill=\"#92f2ad\"/></g><text x=\"-68\" y=\"-46\" fill=\"#fffcf3\" font-size=\"23\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text></g><g transform=\"translate(260 84) scale(1)\"><ellipse cx=\"0\" cy=\"0\" rx=\"61\" ry=\"61\" fill=\"#345279\"/><g transform=\"translate(-24 -24) scale(1)\"><ellipse cx=\"0\" cy=\"0\" rx=\"14\" ry=\"14\" fill=\"#c1abff\"/><ellipse cx=\"0\" cy=\"0\" rx=\"7\" ry=\"7\" fill=\"#193751\"/></g><g transform=\"translate(24 -24) scale(1)\"><path d=\"M0-13V13M-13 0H13\" stroke=\"#feae8e\" stroke-width=\"9\" stroke-linecap=\"round\" fill=\"none\"/></g><g transform=\"translate(-24 24) scale(1)\"><path d=\"M0-15L16 13H-16Z\" fill=\"#92f2ad\"/></g><g transform=\"translate(24 24) scale(1)\"><rect x=\"-12\" y=\"-12\" width=\"24\" height=\"24\" fill=\"#a3e6fe\" rx=\"5\"/></g><text x=\"-68\" y=\"-46\" fill=\"#fffcf3\" font-size=\"23\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text></g><g transform=\"translate(105 226) scale(1)\"><ellipse cx=\"0\" cy=\"0\" rx=\"61\" ry=\"61\" fill=\"#345279\"/><g transform=\"translate(-24 -24) scale(1)\"><path d=\"M0-13V13M-13 0H13\" stroke=\"#feae8e\" stroke-width=\"9\" stroke-linecap=\"round\" fill=\"none\"/></g><g transform=\"translate(24 -24) scale(1)\"><path d=\"M0-15L16 13H-16Z\" fill=\"#92f2ad\"/></g><g transform=\"translate(-24 24) scale(1)\"><rect x=\"-12\" y=\"-12\" width=\"24\" height=\"24\" fill=\"#a3e6fe\" rx=\"5\"/></g><g transform=\"translate(24 24) scale(1)\"><ellipse cx=\"0\" cy=\"0\" rx=\"13\" ry=\"13\" fill=\"#ffcc55\"/></g><text x=\"-68\" y=\"-46\" fill=\"#fffcf3\" font-size=\"23\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text></g><ellipse cx=\"468\" cy=\"142\" rx=\"104\" ry=\"104\" fill=\"#ffcc55\"/><g transform=\"translate(468 142) scale(1.55)\"><ellipse cx=\"0\" cy=\"0\" rx=\"61\" ry=\"61\" fill=\"#345279\"/><g transform=\"translate(-24 -24) scale(1)\"><ellipse cx=\"0\" cy=\"0\" rx=\"13\" ry=\"13\" fill=\"#ffcc55\"/></g><g transform=\"translate(24 -24) scale(1)\"><ellipse cx=\"0\" cy=\"0\" rx=\"14\" ry=\"14\" fill=\"#c1abff\"/><ellipse cx=\"0\" cy=\"0\" rx=\"7\" ry=\"7\" fill=\"#193751\"/></g><g transform=\"translate(-24 24) scale(1)\"><path d=\"M0-13V13M-13 0H13\" stroke=\"#feae8e\" stroke-width=\"9\" stroke-linecap=\"round\" fill=\"none\"/></g><g transform=\"translate(24 24) scale(1)\"><path d=\"M0-15L16 13H-16Z\" fill=\"#92f2ad\"/></g></g><text x=\"468\" y=\"276\" fill=\"#fffcf3\" font-size=\"23\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">望远镜</text>","ask":"望远镜里是哪一片星空？","choices":["A","B","C"],"right":0,"explain":"比较四个符号的形状和位置。"},{"art":"<rect x=\"0\" y=\"0\" width=\"600\" height=\"310\" rx=\"0\" fill=\"#c9eaf8\"/><path d=\"M0 219Q75 193 151 219T301 219T451 219T600 219V310H0Z\" fill=\"#6cc7d5\" stroke=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><g transform=\"translate(5 250) rotate(0) scale(1)\"><path d=\"M0 0Q12 8 25 0T50 0\" fill=\"none\" stroke=\"#e5faf6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(81 278) rotate(0) scale(1)\"><path d=\"M0 0Q12 8 25 0T50 0\" fill=\"none\" stroke=\"#e5faf6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(157 250) rotate(0) scale(1)\"><path d=\"M0 0Q12 8 25 0T50 0\" fill=\"none\" stroke=\"#e5faf6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(233 278) rotate(0) scale(1)\"><path d=\"M0 0Q12 8 25 0T50 0\" fill=\"none\" stroke=\"#e5faf6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(309 250) rotate(0) scale(1)\"><path d=\"M0 0Q12 8 25 0T50 0\" fill=\"none\" stroke=\"#e5faf6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(385 278) rotate(0) scale(1)\"><path d=\"M0 0Q12 8 25 0T50 0\" fill=\"none\" stroke=\"#e5faf6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(461 250) rotate(0) scale(1)\"><path d=\"M0 0Q12 8 25 0T50 0\" fill=\"none\" stroke=\"#e5faf6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(537 278) rotate(0) scale(1)\"><path d=\"M0 0Q12 8 25 0T50 0\" fill=\"none\" stroke=\"#e5faf6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(179 155) rotate(0) scale(1)\"><circle cx=\"0\" cy=\"0\" r=\"144\" fill=\"#153a57\"/><circle cx=\"0\" cy=\"0\" r=\"135\" fill=\"#ffd369\"/><circle cx=\"0\" cy=\"0\" r=\"128\" fill=\"#fffdf5\"/><g transform=\"translate(0 0) rotate(0) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"11\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(6) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(12) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(18) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(24) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(30) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"11\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(36) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(42) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(48) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(54) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(60) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"11\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(66) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(72) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(78) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(84) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(90) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"11\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(96) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(102) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(108) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(114) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(120) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"11\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(126) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(132) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(138) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(144) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(150) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"11\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(156) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(162) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(168) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(174) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(180) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"11\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(186) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(192) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(198) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(204) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(210) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"11\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(216) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(222) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(228) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(234) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(240) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"11\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(246) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(252) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(258) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(264) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(270) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"11\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(276) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(282) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(288) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(294) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(300) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"11\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(306) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(312) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(318) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(324) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(330) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"11\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(336) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(342) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(348) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><g transform=\"translate(0 0) rotate(354) scale(1)\"><rect x=\"-1.5\" y=\"-123\" width=\"3\" height=\"6\" rx=\"1\" fill=\"#153a57\"/></g><text x=\"0\" y=\"-99\" font-size=\"24\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">12</text><text x=\"49.49999999999999\" y=\"-85.73651497465943\" font-size=\"24\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">1</text><text x=\"85.73651497465941\" y=\"-49.500000000000014\" font-size=\"24\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">2</text><text x=\"99\" y=\"-6.0620016557793985e-15\" font-size=\"24\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">3</text><text x=\"85.73651497465943\" y=\"49.49999999999998\" font-size=\"24\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">4</text><text x=\"49.49999999999999\" y=\"85.73651497465943\" font-size=\"24\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">5</text><text x=\"1.2124003311558797e-14\" y=\"99\" font-size=\"24\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">6</text><text x=\"-49.49999999999997\" y=\"85.73651497465944\" font-size=\"24\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">7</text><text x=\"-85.7365149746594\" y=\"49.50000000000004\" font-size=\"24\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">8</text><text x=\"-99\" y=\"1.8186004967338195e-14\" font-size=\"24\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">9</text><text x=\"-85.73651497465941\" y=\"-49.500000000000014\" font-size=\"24\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">10</text><text x=\"-49.50000000000004\" y=\"-85.7365149746594\" font-size=\"24\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">11</text><g transform=\"translate(0 0) rotate(0) scale(1)\"><path d=\"M0 7V-58\" fill=\"none\" stroke=\"#2069ae\" stroke-width=\"12\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(0 0) rotate(0) scale(1)\"><path d=\"M0 9V-85\" fill=\"none\" stroke=\"#df552b\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><circle cx=\"0\" cy=\"0\" r=\"10\" fill=\"#153a57\"/><circle cx=\"0\" cy=\"0\" r=\"4\" fill=\"#ffd369\"/></g><rect x=\"339\" y=\"37\" width=\"225\" height=\"121\" rx=\"22\" fill=\"#fffdf5\"/><text x=\"451\" y=\"72\" font-size=\"27\" font-weight=\"700\" fill=\"#2069ae\" text-anchor=\"middle\" dominant-baseline=\"central\">短针看小时</text><text x=\"451\" y=\"123\" font-size=\"27\" font-weight=\"700\" fill=\"#df552b\" text-anchor=\"middle\" dominant-baseline=\"central\">长针看分钟</text><g transform=\"translate(451 241) rotate(0) scale(1.1)\"><path d=\"M-55 4H58L36 28H-35Z\" fill=\"#2069ae\" stroke=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M-6-62V-2H-49Z\" fill=\"#fffdf5\" stroke=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M2-54V-2H44Z\" fill=\"#df552b\" stroke=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M-2-64V6\" fill=\"none\" stroke=\"#153a57\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"0\" cy=\"15\" r=\"6\" fill=\"#ffd369\"/></g>","ask":"港口的钟显示几点几分？","choices":["11:00","12:05","12:00"],"right":2,"explain":"钟面显示 12:00，长针从 12 起每走一大格是 5 分钟。"},{"art":"<rect x=\"0\" y=\"0\" width=\"600\" height=\"310\" rx=\"0\" fill=\"#c9eaf8\"/><path d=\"M0 219Q75 193 151 219T301 219T451 219T600 219V310H0Z\" fill=\"#6cc7d5\" stroke=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><g transform=\"translate(5 250) rotate(0) scale(1)\"><path d=\"M0 0Q12 8 25 0T50 0\" fill=\"none\" stroke=\"#e5faf6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(81 278) rotate(0) scale(1)\"><path d=\"M0 0Q12 8 25 0T50 0\" fill=\"none\" stroke=\"#e5faf6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(157 250) rotate(0) scale(1)\"><path d=\"M0 0Q12 8 25 0T50 0\" fill=\"none\" stroke=\"#e5faf6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(233 278) rotate(0) scale(1)\"><path d=\"M0 0Q12 8 25 0T50 0\" fill=\"none\" stroke=\"#e5faf6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(309 250) rotate(0) scale(1)\"><path d=\"M0 0Q12 8 25 0T50 0\" fill=\"none\" stroke=\"#e5faf6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(385 278) rotate(0) scale(1)\"><path d=\"M0 0Q12 8 25 0T50 0\" fill=\"none\" stroke=\"#e5faf6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(461 250) rotate(0) scale(1)\"><path d=\"M0 0Q12 8 25 0T50 0\" fill=\"none\" stroke=\"#e5faf6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(537 278) rotate(0) scale(1)\"><path d=\"M0 0Q12 8 25 0T50 0\" fill=\"none\" stroke=\"#e5faf6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><rect x=\"13\" y=\"14\" width=\"384\" height=\"283\" rx=\"21\" fill=\"#fffdf5\"/><rect x=\"22\" y=\"21\" width=\"366\" height=\"38\" rx=\"11\" fill=\"#153a57\"/><text x=\"49\" y=\"40\" font-size=\"23\" font-weight=\"700\" fill=\"#fffdf5\" text-anchor=\"middle\" dominant-baseline=\"central\">一</text><text x=\"101\" y=\"40\" font-size=\"23\" font-weight=\"700\" fill=\"#fffdf5\" text-anchor=\"middle\" dominant-baseline=\"central\">二</text><text x=\"153\" y=\"40\" font-size=\"23\" font-weight=\"700\" fill=\"#fffdf5\" text-anchor=\"middle\" dominant-baseline=\"central\">三</text><text x=\"205\" y=\"40\" font-size=\"23\" font-weight=\"700\" fill=\"#fffdf5\" text-anchor=\"middle\" dominant-baseline=\"central\">四</text><text x=\"257\" y=\"40\" font-size=\"23\" font-weight=\"700\" fill=\"#fffdf5\" text-anchor=\"middle\" dominant-baseline=\"central\">五</text><text x=\"309\" y=\"40\" font-size=\"23\" font-weight=\"700\" fill=\"#fffdf5\" text-anchor=\"middle\" dominant-baseline=\"central\">六</text><text x=\"361\" y=\"40\" font-size=\"23\" font-weight=\"700\" fill=\"#fffdf5\" text-anchor=\"middle\" dominant-baseline=\"central\">日</text><text x=\"153\" y=\"80\" font-size=\"24\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">1</text><text x=\"205\" y=\"80\" font-size=\"24\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">2</text><text x=\"257\" y=\"80\" font-size=\"24\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">3</text><text x=\"309\" y=\"80\" font-size=\"24\" font-weight=\"700\" fill=\"#107568\" text-anchor=\"middle\" dominant-baseline=\"central\">4</text><text x=\"361\" y=\"80\" font-size=\"24\" font-weight=\"700\" fill=\"#107568\" text-anchor=\"middle\" dominant-baseline=\"central\">5</text><text x=\"49\" y=\"118\" font-size=\"24\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">6</text><text x=\"101\" y=\"118\" font-size=\"24\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">7</text><text x=\"153\" y=\"118\" font-size=\"24\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">8</text><text x=\"205\" y=\"118\" font-size=\"24\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">9</text><text x=\"257\" y=\"118\" font-size=\"24\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">10</text><text x=\"309\" y=\"118\" font-size=\"24\" font-weight=\"700\" fill=\"#107568\" text-anchor=\"middle\" dominant-baseline=\"central\">11</text><text x=\"361\" y=\"118\" font-size=\"24\" font-weight=\"700\" fill=\"#107568\" text-anchor=\"middle\" dominant-baseline=\"central\">12</text><text x=\"49\" y=\"156\" font-size=\"24\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">13</text><text x=\"101\" y=\"156\" font-size=\"24\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">14</text><text x=\"153\" y=\"156\" font-size=\"24\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">15</text><text x=\"205\" y=\"156\" font-size=\"24\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">16</text><text x=\"257\" y=\"156\" font-size=\"24\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">17</text><text x=\"309\" y=\"156\" font-size=\"24\" font-weight=\"700\" fill=\"#107568\" text-anchor=\"middle\" dominant-baseline=\"central\">18</text><text x=\"361\" y=\"156\" font-size=\"24\" font-weight=\"700\" fill=\"#107568\" text-anchor=\"middle\" dominant-baseline=\"central\">19</text><text x=\"49\" y=\"194\" font-size=\"24\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">20</text><text x=\"101\" y=\"194\" font-size=\"24\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">21</text><text x=\"153\" y=\"194\" font-size=\"24\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">22</text><rect x=\"183\" y=\"177\" width=\"44\" height=\"34\" rx=\"10\" fill=\"#ffd369\"/><text x=\"205\" y=\"194\" font-size=\"24\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">23</text><text x=\"257\" y=\"194\" font-size=\"24\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">24</text><text x=\"309\" y=\"194\" font-size=\"24\" font-weight=\"700\" fill=\"#107568\" text-anchor=\"middle\" dominant-baseline=\"central\">25</text><text x=\"361\" y=\"194\" font-size=\"24\" font-weight=\"700\" fill=\"#107568\" text-anchor=\"middle\" dominant-baseline=\"central\">26</text><text x=\"49\" y=\"232\" font-size=\"24\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">27</text><text x=\"101\" y=\"232\" font-size=\"24\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">28</text><text x=\"153\" y=\"232\" font-size=\"24\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">29</text><text x=\"205\" y=\"232\" font-size=\"24\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">30</text><text x=\"494\" y=\"59\" font-size=\"25\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">2032 年</text><text x=\"494\" y=\"122\" font-size=\"42\" font-weight=\"700\" fill=\"#2069ae\" text-anchor=\"middle\" dominant-baseline=\"central\">9 月</text><g transform=\"translate(495 241) rotate(0) scale(1.1)\"><path d=\"M-55 4H58L36 28H-35Z\" fill=\"#2069ae\" stroke=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M-6-62V-2H-49Z\" fill=\"#fffdf5\" stroke=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M2-54V-2H44Z\" fill=\"#df552b\" stroke=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M-2-64V6\" fill=\"none\" stroke=\"#153a57\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"0\" cy=\"15\" r=\"6\" fill=\"#ffd369\"/></g>","ask":"23 日是星期几？","choices":["周三","周四","周日"],"right":1,"explain":"23 日所在列的表头对应周四。"},{"art":"<rect x=\"0\" y=\"0\" width=\"600\" height=\"310\" rx=\"0\" fill=\"#c9eaf8\"/><path d=\"M0 219Q75 193 151 219T301 219T451 219T600 219V310H0Z\" fill=\"#6cc7d5\" stroke=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><g transform=\"translate(5 250) rotate(0) scale(1)\"><path d=\"M0 0Q12 8 25 0T50 0\" fill=\"none\" stroke=\"#e5faf6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(81 278) rotate(0) scale(1)\"><path d=\"M0 0Q12 8 25 0T50 0\" fill=\"none\" stroke=\"#e5faf6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(157 250) rotate(0) scale(1)\"><path d=\"M0 0Q12 8 25 0T50 0\" fill=\"none\" stroke=\"#e5faf6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(233 278) rotate(0) scale(1)\"><path d=\"M0 0Q12 8 25 0T50 0\" fill=\"none\" stroke=\"#e5faf6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(309 250) rotate(0) scale(1)\"><path d=\"M0 0Q12 8 25 0T50 0\" fill=\"none\" stroke=\"#e5faf6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(385 278) rotate(0) scale(1)\"><path d=\"M0 0Q12 8 25 0T50 0\" fill=\"none\" stroke=\"#e5faf6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(461 250) rotate(0) scale(1)\"><path d=\"M0 0Q12 8 25 0T50 0\" fill=\"none\" stroke=\"#e5faf6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(537 278) rotate(0) scale(1)\"><path d=\"M0 0Q12 8 25 0T50 0\" fill=\"none\" stroke=\"#e5faf6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(176 155) rotate(0) scale(1)\"><circle cx=\"0\" cy=\"0\" r=\"146\" fill=\"#153a57\"/><circle cx=\"0\" cy=\"0\" r=\"138\" fill=\"#f6fffd\"/><circle cx=\"0\" cy=\"0\" r=\"95\" fill=\"#d8eef2\"/><g transform=\"translate(0 0) rotate(0) scale(1)\"><path d=\"M0-88L-11-25L0-10L11-25Z\" fill=\"#df552b\" stroke=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(0 0) rotate(45) scale(1)\"><path d=\"M0-88L-11-25L0-10L11-25Z\" fill=\"#acdad6\" stroke=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(0 0) rotate(90) scale(1)\"><path d=\"M0-88L-11-25L0-10L11-25Z\" fill=\"#2069ae\" stroke=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(0 0) rotate(135) scale(1)\"><path d=\"M0-88L-11-25L0-10L11-25Z\" fill=\"#acdad6\" stroke=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(0 0) rotate(180) scale(1)\"><path d=\"M0-88L-11-25L0-10L11-25Z\" fill=\"#2069ae\" stroke=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(0 0) rotate(225) scale(1)\"><path d=\"M0-88L-11-25L0-10L11-25Z\" fill=\"#acdad6\" stroke=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(0 0) rotate(270) scale(1)\"><path d=\"M0-88L-11-25L0-10L11-25Z\" fill=\"#2069ae\" stroke=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(0 0) rotate(315) scale(1)\"><path d=\"M0-88L-11-25L0-10L11-25Z\" fill=\"#acdad6\" stroke=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><text x=\"0\" y=\"-116\" font-size=\"27\" font-weight=\"700\" fill=\"#df552b\" text-anchor=\"middle\" dominant-baseline=\"central\">北</text><text x=\"116\" y=\"-7.102951435054649e-15\" font-size=\"27\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">东</text><text x=\"1.4205902870109298e-14\" y=\"116\" font-size=\"27\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">南</text><text x=\"-116\" y=\"2.1308854305163944e-14\" font-size=\"27\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">西</text><circle cx=\"0\" cy=\"0\" r=\"13\" fill=\"#153a57\"/><g transform=\"translate(0 0) rotate(180) scale(1)\"><g transform=\"translate(0 -62) rotate(0) scale(1)\"><path d=\"M0-25L7-8L25-8L11 4L15 22L0 13L-15 22L-11 4L-25-8L-7-8Z\" fill=\"#ffd369\" stroke=\"#153a57\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g></g></g><rect x=\"345\" y=\"38\" width=\"224\" height=\"119\" rx=\"18\" fill=\"#fffdf5\"/><text x=\"457\" y=\"74\" font-size=\"25\" font-weight=\"700\" fill=\"#df552b\" text-anchor=\"middle\" dominant-baseline=\"central\">先找到北方</text><text x=\"457\" y=\"121\" font-size=\"25\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">以圆心为准</text><g transform=\"translate(453 241) rotate(0) scale(1.1)\"><path d=\"M-55 4H58L36 28H-35Z\" fill=\"#2069ae\" stroke=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M-6-62V-2H-49Z\" fill=\"#fffdf5\" stroke=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M2-54V-2H44Z\" fill=\"#df552b\" stroke=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M-2-64V6\" fill=\"none\" stroke=\"#153a57\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"0\" cy=\"15\" r=\"6\" fill=\"#ffd369\"/></g>","ask":"金星在圆心的哪个方向？","choices":["东","西","南"],"right":2,"explain":"金星在南方。"},{"art":"<rect x=\"0\" y=\"0\" width=\"600\" height=\"310\" rx=\"0\" fill=\"#c9eaf8\"/><path d=\"M0 219Q75 193 151 219T301 219T451 219T600 219V310H0Z\" fill=\"#6cc7d5\" stroke=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><g transform=\"translate(5 250) rotate(0) scale(1)\"><path d=\"M0 0Q12 8 25 0T50 0\" fill=\"none\" stroke=\"#e5faf6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(81 278) rotate(0) scale(1)\"><path d=\"M0 0Q12 8 25 0T50 0\" fill=\"none\" stroke=\"#e5faf6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(157 250) rotate(0) scale(1)\"><path d=\"M0 0Q12 8 25 0T50 0\" fill=\"none\" stroke=\"#e5faf6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(233 278) rotate(0) scale(1)\"><path d=\"M0 0Q12 8 25 0T50 0\" fill=\"none\" stroke=\"#e5faf6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(309 250) rotate(0) scale(1)\"><path d=\"M0 0Q12 8 25 0T50 0\" fill=\"none\" stroke=\"#e5faf6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(385 278) rotate(0) scale(1)\"><path d=\"M0 0Q12 8 25 0T50 0\" fill=\"none\" stroke=\"#e5faf6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(461 250) rotate(0) scale(1)\"><path d=\"M0 0Q12 8 25 0T50 0\" fill=\"none\" stroke=\"#e5faf6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(537 278) rotate(0) scale(1)\"><path d=\"M0 0Q12 8 25 0T50 0\" fill=\"none\" stroke=\"#e5faf6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><path d=\"M0 0H340Q398 74 342 167T367 310H0Z\" fill=\"#c6eddf\" stroke=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M-4 169Q117 120 185 151T365 165M125-10Q208 119 137 320\" fill=\"none\" stroke=\"#fffdf5\" stroke-width=\"15\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"89\" cy=\"70\" r=\"47\" fill=\"#ffdf97\"/><g transform=\"translate(89 70) rotate(0) scale(0.77)\"><path d=\"M-15 25L-8-18H8L15 25Z\" fill=\"#fffdf5\" stroke=\"#153a57\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"-13\" y=\"-3\" width=\"26\" height=\"12\" rx=\"1\" fill=\"#df552b\"/><path d=\"M-19-18L0-33L19-18Z\" fill=\"#df552b\" stroke=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"-6\" y=\"-16\" width=\"12\" height=\"10\" rx=\"1\" fill=\"#ffd369\"/></g><circle cx=\"47\" cy=\"44\" r=\"20\" fill=\"#153a57\"/><text x=\"47\" y=\"44\" font-size=\"24\" font-weight=\"700\" fill=\"#fffdf5\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><circle cx=\"257\" cy=\"70\" r=\"47\" fill=\"#ffdf97\"/><g transform=\"translate(257 70) rotate(0) scale(0.77)\"><g transform=\"translate(0 13) rotate(0) scale(0.51)\"><path d=\"M-55 4H58L36 28H-35Z\" fill=\"#2069ae\" stroke=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M-6-62V-2H-49Z\" fill=\"#fffdf5\" stroke=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M2-54V-2H44Z\" fill=\"#df552b\" stroke=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M-2-64V6\" fill=\"none\" stroke=\"#153a57\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"0\" cy=\"15\" r=\"6\" fill=\"#ffd369\"/></g></g><circle cx=\"215\" cy=\"44\" r=\"20\" fill=\"#153a57\"/><text x=\"215\" y=\"44\" font-size=\"24\" font-weight=\"700\" fill=\"#fffdf5\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><circle cx=\"89\" cy=\"232\" r=\"47\" fill=\"#ffdf97\"/><g transform=\"translate(89 232) rotate(0) scale(0.77)\"><circle cx=\"0\" cy=\"0\" r=\"22\" fill=\"#fffdf5\"/><circle cx=\"0\" cy=\"0\" r=\"15\" fill=\"#df552b\"/><path d=\"M-31-22V23M-37-21V-6H-25V-21M30 23V-22L24 0H30\" fill=\"none\" stroke=\"#153a57\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><circle cx=\"47\" cy=\"206\" r=\"20\" fill=\"#153a57\"/><text x=\"47\" y=\"206\" font-size=\"24\" font-weight=\"700\" fill=\"#fffdf5\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><circle cx=\"257\" cy=\"232\" r=\"47\" fill=\"#ffdf97\"/><g transform=\"translate(257 232) rotate(0) scale(0.77)\"><rect x=\"-5\" y=\"-9\" width=\"10\" height=\"36\" rx=\"10\" fill=\"#925736\"/><circle cx=\"0\" cy=\"-9\" r=\"21\" fill=\"#107568\"/><circle cx=\"-13\" cy=\"-2\" r=\"13\" fill=\"#107568\"/><circle cx=\"13\" cy=\"-2\" r=\"13\" fill=\"#107568\"/></g><circle cx=\"215\" cy=\"206\" r=\"20\" fill=\"#153a57\"/><text x=\"215\" y=\"206\" font-size=\"24\" font-weight=\"700\" fill=\"#fffdf5\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><rect x=\"384\" y=\"12\" width=\"205\" height=\"286\" rx=\"10\" fill=\"#fafafa\"/><circle cx=\"430\" cy=\"51\" r=\"30\" fill=\"#ffdf97\"/><g transform=\"translate(430 51) rotate(0) scale(0.77)\"><path d=\"M-15 25L-8-18H8L15 25Z\" fill=\"#fffdf5\" stroke=\"#153a57\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"-13\" y=\"-3\" width=\"26\" height=\"12\" rx=\"1\" fill=\"#df552b\"/><path d=\"M-19-18L0-33L19-18Z\" fill=\"#df552b\" stroke=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"-6\" y=\"-16\" width=\"12\" height=\"10\" rx=\"1\" fill=\"#ffd369\"/></g><text x=\"527\" y=\"51\" font-size=\"25\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">灯塔</text><circle cx=\"430\" cy=\"120\" r=\"30\" fill=\"#ffdf97\"/><g transform=\"translate(430 120) rotate(0) scale(0.77)\"><g transform=\"translate(0 13) rotate(0) scale(0.51)\"><path d=\"M-55 4H58L36 28H-35Z\" fill=\"#2069ae\" stroke=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M-6-62V-2H-49Z\" fill=\"#fffdf5\" stroke=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M2-54V-2H44Z\" fill=\"#df552b\" stroke=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M-2-64V6\" fill=\"none\" stroke=\"#153a57\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"0\" cy=\"15\" r=\"6\" fill=\"#ffd369\"/></g></g><text x=\"527\" y=\"120\" font-size=\"25\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">码头</text><circle cx=\"430\" cy=\"189\" r=\"30\" fill=\"#ffdf97\"/><g transform=\"translate(430 189) rotate(0) scale(0.77)\"><rect x=\"-5\" y=\"-9\" width=\"10\" height=\"36\" rx=\"10\" fill=\"#925736\"/><circle cx=\"0\" cy=\"-9\" r=\"21\" fill=\"#107568\"/><circle cx=\"-13\" cy=\"-2\" r=\"13\" fill=\"#107568\"/><circle cx=\"13\" cy=\"-2\" r=\"13\" fill=\"#107568\"/></g><text x=\"527\" y=\"189\" font-size=\"25\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">公园</text><circle cx=\"430\" cy=\"258\" r=\"30\" fill=\"#ffdf97\"/><g transform=\"translate(430 258) rotate(0) scale(0.77)\"><circle cx=\"0\" cy=\"0\" r=\"22\" fill=\"#fffdf5\"/><circle cx=\"0\" cy=\"0\" r=\"15\" fill=\"#df552b\"/><path d=\"M-31-22V23M-37-21V-6H-25V-21M30 23V-22L24 0H30\" fill=\"none\" stroke=\"#153a57\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><text x=\"527\" y=\"258\" font-size=\"25\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">餐厅</text>","ask":"A 处是什么地方？","choices":["餐厅","灯塔","码头"],"right":1,"explain":"A 处的图标与图例中的灯塔相同。"},{"art":"<rect x=\"0\" y=\"0\" width=\"600\" height=\"310\" rx=\"0\" fill=\"#c9eaf8\"/><path d=\"M0 219Q75 193 151 219T301 219T451 219T600 219V310H0Z\" fill=\"#6cc7d5\" stroke=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><g transform=\"translate(5 250) rotate(0) scale(1)\"><path d=\"M0 0Q12 8 25 0T50 0\" fill=\"none\" stroke=\"#e5faf6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(81 278) rotate(0) scale(1)\"><path d=\"M0 0Q12 8 25 0T50 0\" fill=\"none\" stroke=\"#e5faf6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(157 250) rotate(0) scale(1)\"><path d=\"M0 0Q12 8 25 0T50 0\" fill=\"none\" stroke=\"#e5faf6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(233 278) rotate(0) scale(1)\"><path d=\"M0 0Q12 8 25 0T50 0\" fill=\"none\" stroke=\"#e5faf6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(309 250) rotate(0) scale(1)\"><path d=\"M0 0Q12 8 25 0T50 0\" fill=\"none\" stroke=\"#e5faf6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(385 278) rotate(0) scale(1)\"><path d=\"M0 0Q12 8 25 0T50 0\" fill=\"none\" stroke=\"#e5faf6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(461 250) rotate(0) scale(1)\"><path d=\"M0 0Q12 8 25 0T50 0\" fill=\"none\" stroke=\"#e5faf6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(537 278) rotate(0) scale(1)\"><path d=\"M0 0Q12 8 25 0T50 0\" fill=\"none\" stroke=\"#e5faf6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><rect x=\"19\" y=\"15\" width=\"562\" height=\"280\" rx=\"21\" fill=\"#fffdf5\"/><text x=\"300\" y=\"42\" font-size=\"23\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">潮位记录（厘米）</text><path d=\"M50 246H550\" fill=\"none\" stroke=\"#153a57\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"134\" y=\"192\" width=\"76\" height=\"54\" rx=\"4\" fill=\"#2069ae\"/><text x=\"172\" y=\"174\" font-size=\"25\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">60</text><text x=\"172\" y=\"269\" font-size=\"25\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><rect x=\"262\" y=\"228\" width=\"76\" height=\"18\" rx=\"4\" fill=\"#107568\"/><text x=\"300\" y=\"210\" font-size=\"25\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">20</text><text x=\"300\" y=\"269\" font-size=\"25\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><rect x=\"390\" y=\"219\" width=\"76\" height=\"27\" rx=\"4\" fill=\"#2069ae\"/><text x=\"428\" y=\"201\" font-size=\"25\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">30</text><text x=\"428\" y=\"269\" font-size=\"25\" font-weight=\"700\" fill=\"#153a57\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text>","ask":"哪次记录的潮位最高？","choices":["A","B","C"],"right":0,"explain":"从低到高为 20、30、60 厘米。"},{"art":"<rect x=\"0\" y=\"0\" width=\"600\" height=\"310\" rx=\"0\" fill=\"#dbf1e5\"/><ellipse cx=\"9\" cy=\"10\" rx=\"4\" ry=\"4\" fill=\"#ffffff55\"/><ellipse cx=\"62\" cy=\"300\" rx=\"5\" ry=\"5\" fill=\"#ffffff55\"/><ellipse cx=\"115\" cy=\"10\" rx=\"6\" ry=\"6\" fill=\"#ffffff55\"/><ellipse cx=\"168\" cy=\"300\" rx=\"4\" ry=\"4\" fill=\"#ffffff55\"/><ellipse cx=\"221\" cy=\"10\" rx=\"5\" ry=\"5\" fill=\"#ffffff55\"/><ellipse cx=\"274\" cy=\"300\" rx=\"6\" ry=\"6\" fill=\"#ffffff55\"/><ellipse cx=\"327\" cy=\"10\" rx=\"4\" ry=\"4\" fill=\"#ffffff55\"/><ellipse cx=\"380\" cy=\"300\" rx=\"5\" ry=\"5\" fill=\"#ffffff55\"/><ellipse cx=\"433\" cy=\"10\" rx=\"6\" ry=\"6\" fill=\"#ffffff55\"/><ellipse cx=\"486\" cy=\"300\" rx=\"4\" ry=\"4\" fill=\"#ffffff55\"/><ellipse cx=\"539\" cy=\"10\" rx=\"5\" ry=\"5\" fill=\"#ffffff55\"/><ellipse cx=\"592\" cy=\"300\" rx=\"6\" ry=\"6\" fill=\"#ffffff55\"/><rect x=\"13\" y=\"55.5\" width=\"574\" height=\"87\" rx=\"35\" fill=\"#a6d4bf\"/><rect x=\"13\" y=\"44.5\" width=\"574\" height=\"87\" rx=\"35\" fill=\"#ecfff8\"/><rect x=\"13\" y=\"193.5\" width=\"574\" height=\"87\" rx=\"35\" fill=\"#a6d4bf\"/><rect x=\"13\" y=\"182.5\" width=\"574\" height=\"87\" rx=\"35\" fill=\"#ecfff8\"/><rect x=\"75.83333333333334\" y=\"32.5\" width=\"99\" height=\"109\" rx=\"17\" fill=\"#8db8a5\"/><rect x=\"75.83333333333334\" y=\"27.5\" width=\"99\" height=\"109\" rx=\"17\" fill=\"#fff\"/><g transform=\"translate(125.33333333333334 83) rotate(0) scale(1)\"><path d=\"M0-39L38 30H-38Z\" fill=\"#974049\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g><rect x=\"250.5\" y=\"32.5\" width=\"99\" height=\"109\" rx=\"17\" fill=\"#8db8a5\"/><rect x=\"250.5\" y=\"27.5\" width=\"99\" height=\"109\" rx=\"17\" fill=\"#fff\"/><g transform=\"translate(300 83) rotate(0) scale(1)\"><ellipse cx=\"0\" cy=\"0\" rx=\"34\" ry=\"34\" fill=\"#2163cf\"/><ellipse cx=\"0\" cy=\"0\" rx=\"10\" ry=\"10\" fill=\"#fff\"/></g><rect x=\"425.16666666666663\" y=\"32.5\" width=\"99\" height=\"109\" rx=\"17\" fill=\"#8db8a5\"/><rect x=\"425.16666666666663\" y=\"27.5\" width=\"99\" height=\"109\" rx=\"17\" fill=\"#fff\"/><g transform=\"translate(474.66666666666663 83) rotate(0) scale(1)\"><path d=\"M0-39L38 30H-38Z\" fill=\"#974049\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"0\" cy=\"6\" rx=\"10\" ry=\"10\" fill=\"#fff\"/></g><rect x=\"75.83333333333334\" y=\"170.5\" width=\"99\" height=\"109\" rx=\"17\" fill=\"#8db8a5\"/><rect x=\"75.83333333333334\" y=\"165.5\" width=\"99\" height=\"109\" rx=\"17\" fill=\"#fff\"/><g transform=\"translate(125.33333333333334 221) rotate(0) scale(1)\"><ellipse cx=\"0\" cy=\"0\" rx=\"34\" ry=\"34\" fill=\"#2163cf\"/><ellipse cx=\"0\" cy=\"0\" rx=\"10\" ry=\"10\" fill=\"#fff\"/></g><rect x=\"250.5\" y=\"170.5\" width=\"99\" height=\"109\" rx=\"17\" fill=\"#8db8a5\"/><rect x=\"250.5\" y=\"165.5\" width=\"99\" height=\"109\" rx=\"17\" fill=\"#fff\"/><g transform=\"translate(300 221) rotate(0) scale(1)\"><ellipse cx=\"0\" cy=\"0\" rx=\"34\" ry=\"34\" fill=\"#2163cf\"/></g><rect x=\"425.16666666666663\" y=\"170.5\" width=\"99\" height=\"109\" rx=\"17\" fill=\"#8db8a5\"/><rect x=\"425.16666666666663\" y=\"165.5\" width=\"99\" height=\"109\" rx=\"17\" fill=\"#fff\"/><g transform=\"translate(474.66666666666663 221) rotate(0) scale(1)\"><rect x=\"-31.5\" y=\"-31.5\" width=\"63\" height=\"63\" rx=\"5\" fill=\"#087364\"/><ellipse cx=\"0\" cy=\"0\" rx=\"10\" ry=\"10\" fill=\"#fff\"/></g>","ask":"圆形有几张？","choices":["2 张","3 张","4 张"],"right":1,"explain":"先按圆形分类，两排合计 3 张。"},{"art":"<rect x=\"0\" y=\"0\" width=\"600\" height=\"310\" rx=\"0\" fill=\"#e4edff\"/><ellipse cx=\"9\" cy=\"10\" rx=\"4\" ry=\"4\" fill=\"#ffffff55\"/><ellipse cx=\"62\" cy=\"300\" rx=\"5\" ry=\"5\" fill=\"#ffffff55\"/><ellipse cx=\"115\" cy=\"10\" rx=\"6\" ry=\"6\" fill=\"#ffffff55\"/><ellipse cx=\"168\" cy=\"300\" rx=\"4\" ry=\"4\" fill=\"#ffffff55\"/><ellipse cx=\"221\" cy=\"10\" rx=\"5\" ry=\"5\" fill=\"#ffffff55\"/><ellipse cx=\"274\" cy=\"300\" rx=\"6\" ry=\"6\" fill=\"#ffffff55\"/><ellipse cx=\"327\" cy=\"10\" rx=\"4\" ry=\"4\" fill=\"#ffffff55\"/><ellipse cx=\"380\" cy=\"300\" rx=\"5\" ry=\"5\" fill=\"#ffffff55\"/><ellipse cx=\"433\" cy=\"10\" rx=\"6\" ry=\"6\" fill=\"#ffffff55\"/><ellipse cx=\"486\" cy=\"300\" rx=\"4\" ry=\"4\" fill=\"#ffffff55\"/><ellipse cx=\"539\" cy=\"10\" rx=\"5\" ry=\"5\" fill=\"#ffffff55\"/><ellipse cx=\"592\" cy=\"300\" rx=\"6\" ry=\"6\" fill=\"#ffffff55\"/><rect x=\"27\" y=\"10.5\" width=\"546\" height=\"135\" rx=\"27\" fill=\"#fff\"/><rect x=\"105\" y=\"19.5\" width=\"120\" height=\"117\" rx=\"24\" fill=\"#e6f2fe\"/><rect x=\"375\" y=\"19.5\" width=\"120\" height=\"117\" rx=\"24\" fill=\"#e6f2fe\"/><text x=\"63\" y=\"78\" fill=\"#183651\" font-size=\"25\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">例</text><path d=\"M256 78h84m-18-17l18 17-18 17\" fill=\"none\" stroke=\"#5582b6\" stroke-width=\"7\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><g transform=\"translate(165 78) rotate(0) scale(1)\"><path d=\"M0-44L34-3H14V35H-14V-3H-34Z\" fill=\"#77f7c7\" stroke=\"#183651\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"0\" cy=\"16\" rx=\"6\" ry=\"6\" fill=\"#fff\"/></g><g transform=\"translate(435 78) rotate(90) scale(1)\"><path d=\"M0-44L34-3H14V35H-14V-3H-34Z\" fill=\"#77f7c7\" stroke=\"#183651\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"0\" cy=\"16\" rx=\"6\" ry=\"6\" fill=\"#fff\"/></g><rect x=\"27\" y=\"164.5\" width=\"546\" height=\"135\" rx=\"27\" fill=\"#fff\"/><rect x=\"105\" y=\"173.5\" width=\"120\" height=\"117\" rx=\"24\" fill=\"#e6f2fe\"/><rect x=\"375\" y=\"173.5\" width=\"120\" height=\"117\" rx=\"24\" fill=\"#e6f2fe\"/><text x=\"63\" y=\"232\" fill=\"#183651\" font-size=\"25\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">题</text><path d=\"M256 232h84m-18-17l18 17-18 17\" fill=\"none\" stroke=\"#5582b6\" stroke-width=\"7\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><g transform=\"translate(165 232) rotate(180) scale(1)\"><path d=\"M0-44L34-3H14V35H-14V-3H-34Z\" fill=\"#ed7f89\" stroke=\"#183651\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"0\" cy=\"16\" rx=\"6\" ry=\"6\" fill=\"#fff\"/></g><text x=\"435\" y=\"232\" fill=\"#183651\" font-size=\"56\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">?</text>","ask":"按上排相同的方向和角度旋转，问号处朝哪？","choices":["下","左","右"],"right":1,"explain":"都顺时针转 90°，下排箭头朝左。"},{"art":"<rect x=\"0\" y=\"0\" width=\"600\" height=\"310\" rx=\"0\" fill=\"#1d3453\"/><ellipse cx=\"9\" cy=\"10\" rx=\"4\" ry=\"4\" fill=\"#ffffff55\"/><ellipse cx=\"62\" cy=\"300\" rx=\"5\" ry=\"5\" fill=\"#ffffff55\"/><ellipse cx=\"115\" cy=\"10\" rx=\"6\" ry=\"6\" fill=\"#ffffff55\"/><ellipse cx=\"168\" cy=\"300\" rx=\"4\" ry=\"4\" fill=\"#ffffff55\"/><ellipse cx=\"221\" cy=\"10\" rx=\"5\" ry=\"5\" fill=\"#ffffff55\"/><ellipse cx=\"274\" cy=\"300\" rx=\"6\" ry=\"6\" fill=\"#ffffff55\"/><ellipse cx=\"327\" cy=\"10\" rx=\"4\" ry=\"4\" fill=\"#ffffff55\"/><ellipse cx=\"380\" cy=\"300\" rx=\"5\" ry=\"5\" fill=\"#ffffff55\"/><ellipse cx=\"433\" cy=\"10\" rx=\"6\" ry=\"6\" fill=\"#ffffff55\"/><ellipse cx=\"486\" cy=\"300\" rx=\"4\" ry=\"4\" fill=\"#ffffff55\"/><ellipse cx=\"539\" cy=\"10\" rx=\"5\" ry=\"5\" fill=\"#ffffff55\"/><ellipse cx=\"592\" cy=\"300\" rx=\"6\" ry=\"6\" fill=\"#ffffff55\"/><rect x=\"120\" y=\"20\" width=\"360\" height=\"148\" rx=\"27\" fill=\"#327d79\"/><rect x=\"120\" y=\"11\" width=\"360\" height=\"148\" rx=\"27\" fill=\"#77f7c7\"/><ellipse cx=\"145\" cy=\"35\" rx=\"7\" ry=\"7\" fill=\"#267f78\"/><ellipse cx=\"455\" cy=\"35\" rx=\"7\" ry=\"7\" fill=\"#267f78\"/><ellipse cx=\"145\" cy=\"135\" rx=\"7\" ry=\"7\" fill=\"#267f78\"/><ellipse cx=\"455\" cy=\"135\" rx=\"7\" ry=\"7\" fill=\"#267f78\"/><g transform=\"translate(300 85) rotate(0) scale(1.55)\"><path d=\"M-36 36H36V-36H10V8H-10V-36H-36Z\" fill=\"#1d3453\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g><g transform=\"translate(168 222) rotate(0) scale(1)\"><rect x=\"-56.5\" y=\"-47\" width=\"113\" height=\"94\" rx=\"18\" fill=\"#344f70\"/><path d=\"M0-36H36V36H-36V0H0Z\" fill=\"#ffcc5c\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"0\" y=\"65\" fill=\"#fff\" font-size=\"24\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text></g><g transform=\"translate(300 222) rotate(0) scale(1)\"><rect x=\"-56.5\" y=\"-47\" width=\"113\" height=\"94\" rx=\"18\" fill=\"#344f70\"/><path d=\"M-36-36H36V-8H13V36H-13V-8H-36Z\" fill=\"#ffcc5c\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"0\" y=\"65\" fill=\"#fff\" font-size=\"24\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text></g><g transform=\"translate(432 222) rotate(0) scale(1)\"><rect x=\"-56.5\" y=\"-47\" width=\"113\" height=\"94\" rx=\"18\" fill=\"#344f70\"/><path d=\"M-36 36H36V-36H10V8H-10V-36H-36Z\" fill=\"#ffcc5c\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"0\" y=\"65\" fill=\"#fff\" font-size=\"24\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text></g>","ask":"不旋转、不翻面，哪块放大后刚好填满暗色缺口？","choices":["A","B","C"],"right":2,"explain":"比对每个转角和凹口，C 的轮廓与方向完全一致。"},{"art":"<rect x=\"0\" y=\"0\" width=\"600\" height=\"310\" rx=\"0\" fill=\"#fdf1d8\"/><ellipse cx=\"9\" cy=\"10\" rx=\"4\" ry=\"4\" fill=\"#ffffff55\"/><ellipse cx=\"62\" cy=\"300\" rx=\"5\" ry=\"5\" fill=\"#ffffff55\"/><ellipse cx=\"115\" cy=\"10\" rx=\"6\" ry=\"6\" fill=\"#ffffff55\"/><ellipse cx=\"168\" cy=\"300\" rx=\"4\" ry=\"4\" fill=\"#ffffff55\"/><ellipse cx=\"221\" cy=\"10\" rx=\"5\" ry=\"5\" fill=\"#ffffff55\"/><ellipse cx=\"274\" cy=\"300\" rx=\"6\" ry=\"6\" fill=\"#ffffff55\"/><ellipse cx=\"327\" cy=\"10\" rx=\"4\" ry=\"4\" fill=\"#ffffff55\"/><ellipse cx=\"380\" cy=\"300\" rx=\"5\" ry=\"5\" fill=\"#ffffff55\"/><ellipse cx=\"433\" cy=\"10\" rx=\"6\" ry=\"6\" fill=\"#ffffff55\"/><ellipse cx=\"486\" cy=\"300\" rx=\"4\" ry=\"4\" fill=\"#ffffff55\"/><ellipse cx=\"539\" cy=\"10\" rx=\"5\" ry=\"5\" fill=\"#ffffff55\"/><ellipse cx=\"592\" cy=\"300\" rx=\"6\" ry=\"6\" fill=\"#ffffff55\"/><rect x=\"52.5\" y=\"4\" width=\"495\" height=\"302\" rx=\"25\" fill=\"#f4d49a\"/><g transform=\"translate(139 57) rotate(0) scale(1)\"><rect x=\"-75\" y=\"-43.5\" width=\"150\" height=\"87\" rx=\"15\" fill=\"#fff\"/><ellipse cx=\"-16\" cy=\"0\" rx=\"12\" ry=\"12\" fill=\"#2163cf\"/><ellipse cx=\"14\" cy=\"0\" rx=\"12\" ry=\"12\" fill=\"#2163cf\"/></g><g transform=\"translate(300 57) rotate(0) scale(1)\"><rect x=\"-75\" y=\"-43.5\" width=\"150\" height=\"87\" rx=\"15\" fill=\"#fff\"/><ellipse cx=\"-16\" cy=\"0\" rx=\"12\" ry=\"12\" fill=\"#2163cf\"/><ellipse cx=\"14\" cy=\"0\" rx=\"12\" ry=\"12\" fill=\"#2163cf\"/></g><g transform=\"translate(461 57) rotate(0) scale(1)\"><rect x=\"-75\" y=\"-43.5\" width=\"150\" height=\"87\" rx=\"15\" fill=\"#183651\"/><text x=\"0\" y=\"0\" fill=\"#fff\" font-size=\"44\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">?</text></g><g transform=\"translate(139 155) rotate(0) scale(1)\"><rect x=\"-75\" y=\"-43.5\" width=\"150\" height=\"87\" rx=\"15\" fill=\"#fff\"/><ellipse cx=\"-16\" cy=\"0\" rx=\"12\" ry=\"12\" fill=\"#2163cf\"/><ellipse cx=\"14\" cy=\"0\" rx=\"12\" ry=\"12\" fill=\"#2163cf\"/></g><g transform=\"translate(300 155) rotate(0) scale(1)\"><rect x=\"-75\" y=\"-43.5\" width=\"150\" height=\"87\" rx=\"15\" fill=\"#fff\"/><ellipse cx=\"-16\" cy=\"0\" rx=\"12\" ry=\"12\" fill=\"#2163cf\"/><ellipse cx=\"14\" cy=\"0\" rx=\"12\" ry=\"12\" fill=\"#2163cf\"/></g><g transform=\"translate(461 155) rotate(0) scale(1)\"><rect x=\"-75\" y=\"-43.5\" width=\"150\" height=\"87\" rx=\"15\" fill=\"#ffdfae\"/><ellipse cx=\"-46\" cy=\"0\" rx=\"12\" ry=\"12\" fill=\"#9d4d26\"/><ellipse cx=\"-16\" cy=\"0\" rx=\"12\" ry=\"12\" fill=\"#9d4d26\"/><ellipse cx=\"14\" cy=\"0\" rx=\"12\" ry=\"12\" fill=\"#9d4d26\"/><ellipse cx=\"44\" cy=\"0\" rx=\"12\" ry=\"12\" fill=\"#9d4d26\"/></g><g transform=\"translate(139 253) rotate(0) scale(1)\"><rect x=\"-75\" y=\"-43.5\" width=\"150\" height=\"87\" rx=\"15\" fill=\"#fff\"/><ellipse cx=\"-1\" cy=\"0\" rx=\"12\" ry=\"12\" fill=\"#2163cf\"/></g><g transform=\"translate(300 253) rotate(0) scale(1)\"><rect x=\"-75\" y=\"-43.5\" width=\"150\" height=\"87\" rx=\"15\" fill=\"#fff\"/><ellipse cx=\"-16\" cy=\"0\" rx=\"12\" ry=\"12\" fill=\"#2163cf\"/><ellipse cx=\"14\" cy=\"0\" rx=\"12\" ry=\"12\" fill=\"#2163cf\"/></g><g transform=\"translate(461 253) rotate(0) scale(1)\"><rect x=\"-75\" y=\"-43.5\" width=\"150\" height=\"87\" rx=\"15\" fill=\"#ffdfae\"/><ellipse cx=\"-31\" cy=\"0\" rx=\"12\" ry=\"12\" fill=\"#9d4d26\"/><ellipse cx=\"-1\" cy=\"0\" rx=\"12\" ry=\"12\" fill=\"#9d4d26\"/><ellipse cx=\"29\" cy=\"0\" rx=\"12\" ry=\"12\" fill=\"#9d4d26\"/></g>","ask":"每行前两格的点数相加得到右格，缺几个点？","choices":["3 个","4 个","2 个"],"right":1,"explain":"补齐后这一行是 2＋2＝4。"},{"art":"<rect x=\"0\" y=\"0\" width=\"600\" height=\"310\" rx=\"0\" fill=\"#c7e4f2\"/><ellipse cx=\"9\" cy=\"10\" rx=\"4\" ry=\"4\" fill=\"#ffffff55\"/><ellipse cx=\"62\" cy=\"300\" rx=\"5\" ry=\"5\" fill=\"#ffffff55\"/><ellipse cx=\"115\" cy=\"10\" rx=\"6\" ry=\"6\" fill=\"#ffffff55\"/><ellipse cx=\"168\" cy=\"300\" rx=\"4\" ry=\"4\" fill=\"#ffffff55\"/><ellipse cx=\"221\" cy=\"10\" rx=\"5\" ry=\"5\" fill=\"#ffffff55\"/><ellipse cx=\"274\" cy=\"300\" rx=\"6\" ry=\"6\" fill=\"#ffffff55\"/><ellipse cx=\"327\" cy=\"10\" rx=\"4\" ry=\"4\" fill=\"#ffffff55\"/><ellipse cx=\"380\" cy=\"300\" rx=\"5\" ry=\"5\" fill=\"#ffffff55\"/><ellipse cx=\"433\" cy=\"10\" rx=\"6\" ry=\"6\" fill=\"#ffffff55\"/><ellipse cx=\"486\" cy=\"300\" rx=\"4\" ry=\"4\" fill=\"#ffffff55\"/><ellipse cx=\"539\" cy=\"10\" rx=\"5\" ry=\"5\" fill=\"#ffffff55\"/><ellipse cx=\"592\" cy=\"300\" rx=\"6\" ry=\"6\" fill=\"#ffffff55\"/><text x=\"300\" y=\"37\" fill=\"#183651\" font-size=\"25\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">一根天线　·　圆耳朵</text><g transform=\"translate(155 166) rotate(0) scale(1)\"><rect x=\"-67\" y=\"-106\" width=\"134\" height=\"228\" rx=\"25\" fill=\"#ffffffaa\"/><g transform=\"translate(-21 -75) rotate(0) scale(1)\"><rect x=\"-3\" y=\"-0.5\" width=\"6\" height=\"27\" rx=\"3\" fill=\"#183651\"/><ellipse cx=\"0\" cy=\"0\" rx=\"9\" ry=\"9\" fill=\"#da5549\"/></g><g transform=\"translate(21 -75) rotate(0) scale(1)\"><rect x=\"-3\" y=\"-0.5\" width=\"6\" height=\"27\" rx=\"3\" fill=\"#183651\"/><ellipse cx=\"0\" cy=\"0\" rx=\"9\" ry=\"9\" fill=\"#da5549\"/></g><g transform=\"translate(-52 -21) rotate(0) scale(1)\"><ellipse cx=\"0\" cy=\"0\" rx=\"11\" ry=\"11\" fill=\"#183651\"/></g><g transform=\"translate(52 -21) rotate(0) scale(1)\"><ellipse cx=\"0\" cy=\"0\" rx=\"11\" ry=\"11\" fill=\"#183651\"/></g><rect x=\"-46\" y=\"-55.5\" width=\"92\" height=\"67\" rx=\"17\" fill=\"#4071a5\"/><rect x=\"-36.5\" y=\"-44\" width=\"73\" height=\"42\" rx=\"15\" fill=\"#183651\"/><ellipse cx=\"-17\" cy=\"-24\" rx=\"6\" ry=\"6\" fill=\"#77f7c7\"/><ellipse cx=\"17\" cy=\"-24\" rx=\"6\" ry=\"6\" fill=\"#77f7c7\"/><rect x=\"-38\" y=\"17\" width=\"76\" height=\"54\" rx=\"15\" fill=\"#4071a5\"/><ellipse cx=\"0\" cy=\"44\" rx=\"9\" ry=\"9\" fill=\"#ffcc5c\"/><text x=\"0\" y=\"99\" fill=\"#183651\" font-size=\"27\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text></g><g transform=\"translate(300 166) rotate(0) scale(1)\"><rect x=\"-67\" y=\"-106\" width=\"134\" height=\"228\" rx=\"25\" fill=\"#ffffffaa\"/><g transform=\"translate(0 -75) rotate(0) scale(1)\"><rect x=\"-3\" y=\"-0.5\" width=\"6\" height=\"27\" rx=\"3\" fill=\"#183651\"/><ellipse cx=\"0\" cy=\"0\" rx=\"9\" ry=\"9\" fill=\"#da5549\"/></g><g transform=\"translate(-52 -21) rotate(0) scale(1)\"><ellipse cx=\"0\" cy=\"0\" rx=\"11\" ry=\"11\" fill=\"#183651\"/></g><g transform=\"translate(52 -21) rotate(0) scale(1)\"><ellipse cx=\"0\" cy=\"0\" rx=\"11\" ry=\"11\" fill=\"#183651\"/></g><rect x=\"-46\" y=\"-55.5\" width=\"92\" height=\"67\" rx=\"17\" fill=\"#4071a5\"/><rect x=\"-36.5\" y=\"-44\" width=\"73\" height=\"42\" rx=\"15\" fill=\"#183651\"/><ellipse cx=\"-17\" cy=\"-24\" rx=\"6\" ry=\"6\" fill=\"#77f7c7\"/><ellipse cx=\"17\" cy=\"-24\" rx=\"6\" ry=\"6\" fill=\"#77f7c7\"/><rect x=\"-38\" y=\"17\" width=\"76\" height=\"54\" rx=\"15\" fill=\"#4071a5\"/><ellipse cx=\"0\" cy=\"44\" rx=\"9\" ry=\"9\" fill=\"#ffcc5c\"/><text x=\"0\" y=\"99\" fill=\"#183651\" font-size=\"27\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text></g><g transform=\"translate(445 166) rotate(0) scale(1)\"><rect x=\"-67\" y=\"-106\" width=\"134\" height=\"228\" rx=\"25\" fill=\"#ffffffaa\"/><g transform=\"translate(0 -75) rotate(0) scale(1)\"><rect x=\"-3\" y=\"-0.5\" width=\"6\" height=\"27\" rx=\"3\" fill=\"#183651\"/><ellipse cx=\"0\" cy=\"0\" rx=\"9\" ry=\"9\" fill=\"#da5549\"/></g><g transform=\"translate(-52 -21) rotate(0) scale(1)\"><rect x=\"-9.5\" y=\"-11\" width=\"19\" height=\"22\" rx=\"2\" fill=\"#183651\"/></g><g transform=\"translate(52 -21) rotate(0) scale(1)\"><rect x=\"-9.5\" y=\"-11\" width=\"19\" height=\"22\" rx=\"2\" fill=\"#183651\"/></g><rect x=\"-46\" y=\"-55.5\" width=\"92\" height=\"67\" rx=\"17\" fill=\"#4071a5\"/><rect x=\"-36.5\" y=\"-44\" width=\"73\" height=\"42\" rx=\"15\" fill=\"#183651\"/><ellipse cx=\"-17\" cy=\"-24\" rx=\"6\" ry=\"6\" fill=\"#77f7c7\"/><ellipse cx=\"17\" cy=\"-24\" rx=\"6\" ry=\"6\" fill=\"#77f7c7\"/><rect x=\"-38\" y=\"17\" width=\"76\" height=\"54\" rx=\"15\" fill=\"#4071a5\"/><ellipse cx=\"0\" cy=\"44\" rx=\"9\" ry=\"9\" fill=\"#ffcc5c\"/><text x=\"0\" y=\"99\" fill=\"#183651\" font-size=\"27\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text></g>","ask":"哪台机器人同时满足全部线索？","choices":["A","B","C"],"right":1,"explain":"B 有一根天线、圆耳朵。"}];
function lottery9(a){
 let state=(a+68539)>>>0;
 return n=>{state=Math.imul(state,1664525)+1013904223>>>0;return Math.floor(state*n/4294967296)}
}
function mix9(a,rand){
 let b=a.slice();
 for(let k=b.length-1;k>0;k--){let j=rand(k+1);[b[k],b[j]]=[b[j],b[k]]}
 return b
}
function buildQ9(i,d,seed,n){
 let rand=lottery9(i*48571+d*769+seed*273+n*7087);
 if(i<42)return samples[i-17];
 const idx=Array.from({length:9},(_,k)=>k),near=(a,b)=>Math.abs(a%3-b%3)+Math.abs(Math.floor(a/3)-Math.floor(b/3))===1;
 const taps=idx.map(k=>idx.filter(h=>h===k||near(h,k)));
 let q={idx,near,taps,chosen:[],moved:false,seen:false,hint:false,clean:true,ask:'',explain:''};
 if(i===42){
  q.goal=mix9(idx,rand).slice(0,2+Math.floor((d-1)/2));
  q.ask='记住发光的格子，准备好后再把它们找出来。';q.explain='可以把几个位置想成一个图案。'
 }else if(i===43){
  q.idx=idx.slice(0,4+Math.floor((d-1)/2));q.size=mix9(q.idx,rand);q.ask='从小到大点气球，给气球排队。';q.explain='先找最小的，再看剩下的气球。'
 }else if(i===44){
  q.mix=mix9(idx,rand).slice(0,1+Math.floor((d-1)/2));
  q.board=idx.map(()=>false);for(let k of q.mix)for(let v of taps[k])q.board[v]=!q.board[v];
  q.ask='点一格会翻转它和上下左右的灯。试着把灯都点亮。';q.explain='同一格按两次，周围的灯就能恢复原样。'
 }else{
  let a=idx.slice(1).concat(0),b=8,x=-1;
  q.path=[];
  for(let k=0;k<3+d;k++){
   let opts=idx.filter(v=>v!==x&&near(v,b)),j=opts[rand(opts.length)];
   q.path.unshift(b);[a[b],a[j]]=[a[j],a[b]];x=b;b=j
  }
  if(a.join('')==='123456780'){[a[7],a[8]]=[a[8],a[7]];q.path=[8]}
  q.board=a;q.ask='点空格旁的数字，让 1 到 8 依次排好，右下留空。';q.explain='从上到下、从左到右排列，右下角留空。'
 }
 return q
}
function puzzleHelp9(i,q){
 if(i===42)return q.goal.filter(k=>!q.chosen.includes(k));
 if(i===43)return [q.size.indexOf(q.chosen.length)];
 if(i===44)return q.mix;
 if(i===45)return [q.path[0]]
}
function tile9(i,q,k,result){
 let seen=q.chosen.includes(k),lit=i===42&&q.goal.includes(k)&&(!q.seen||result)||i===44&&!q.board[k];
 let hint=q.hint&&puzzleHelp9(i,q).includes(k);
 let marked=seen||lit;
 let body=i===42?(marked?ic('sky',30):'<span>·</span>'):i===43?`<svg viewBox="0 0 88 88" width="100%" height="100%" aria-hidden="true">${e(44,39,14+q.size[k]*3,['#faaf58','#fa807b','#9ed3e1'][(q.size[k]+1)%3],16+q.size[k]*3,'#743d24')+l('M44 73Q54 80 40 87','#283b6b',2)+e(39,33,4,'white',6)}</svg>`:i===44?(lit?'✦':'○'):String(q.board[k]||'');
 return `<button type="button" class="tile9 ${marked?'on9':''} ${hint?'hint9':''} ${i===45&&!q.board[k]?'empty9':''}" ${result||i===42&&!q.seen?'disabled':''} aria-label="位置 ${k+1} ${i===45?q.board[k]||'空格':i===43?'气球':marked?'亮':'暗'}" data-tile9="${k}"><small>${k+1}</small>${body}</button>`
}
function startQuest9(s){
 const {i,seed,lv}=s,stage=islandStage(i,lv,seed),d=stage.d,grid=i>=42,total=stage.n;
 let q,feedback=false,active=true,paused=false,focus=-1,correct=false;
 let area=$('arena'),tray=$('answers'),cue=$('cue'),head=$('labHint');
 area.classList.add('quest9');tray.classList.add('tray9');
 const alive=()=>active&&!paused&&live===s&&!s.paused;
 const paint=()=>{
  if(!alive())return;
  $('steps').textContent=s.t.n+' / '+total;
  $('progress').style.width=100*s.t.n/total+'%';
  let helper=grid&&i===42&&q.seen&&!feedback?'找出刚才的 '+q.goal.length+' 颗星 · '+q.chosen.length+' / '+q.goal.length:'';
  head.textContent=helper||q.ask;
  let badge=feedback?`<div class="answer9 ${correct?'good9':''}">${correct?'✓ 完成':grid?'协助完成':'看一看'} · ${esc(q.explain)}</div>`:'';
  if(grid){
   area.innerHTML=`<div class="cells9">${q.idx.map(k=>tile9(i,q,k,feedback)).join('')}</div>`;
  }else{
   area.innerHTML=`<svg viewBox="0 0 600 310" role="img" aria-label="${esc(q.ask)}" class="art9">${q.art}</svg>`;
  }
  let buttons=grid?i===42&&!q.seen?btn9('ready','记好了'):btn9('hint','提示')+btn9('restart','重新摆放'):q.choices.map((a,k)=>btn9(k,(k+1)+' · '+String(a),k===focus?'pick9':'')).join('');
  tray.innerHTML=feedback?badge+btn9('next',s.t.n===total?'完成并记录':'下一题','next9'):buttons;
  cue.textContent=feedback?(!grid?'正确选项 · '+q.choices[q.right]:'可以先休息一下'):stage.title+' · 第 '+seed+' 关'+(grid?'':' · 可用数字键选择')
 };
 function btn9(k,label,cls=''){return `<button class="soft ${cls}" data-play9="${k}">${esc(label)}</button>`}
 function freshQ(){
  feedback=false;focus=-1;q=grid?buildQ9(i,d,seed,s.t.n):s.pack[s.t.n];paint()
 }
 function grade(good){
  if(!alive()||feedback)return;
  feedback=true;correct=good;
  s.t.n++;if(good){s.t.hits++;tone([523,659,784,880][(s.t.n-1)%4])}
  paint();if(!checkpoint())return;
  if(P.guided&&!s.asked&&s.t.n>=Math.ceil(total/2)&&s.t.n<total){s.asked=true;pause('spot')}
 }
 function use(k){
  if(!alive())return;
  tick();if(!alive()||!syncSafe())return;
  if(feedback){if(k==='next')s.t.n===total?finish('完成'):freshQ();return}
  if(!grid){if(int(+k,0,q.choices.length-1))grade(+k===q.right);return}
  if(k==='ready'){if(i===42&&!q.seen){q.seen=true;paint()}return}
  if(k==='restart'){freshQ();q.clean=false;return}
  if(k==='hint'){q.hint=true;q.clean=false;paint();cue.textContent="绿色边框是提示 · 本题记为协助完成";return}
  k=+k;if(!q.idx.includes(k))return;
  q.hint=false;
  if(i===42){
   if(!q.seen||q.chosen.includes(k))return;
   if(!q.goal.includes(k)){q.clean=false;q.hint=true}
   else q.chosen.push(k);
   if(q.chosen.length===q.goal.length)return grade(q.clean)
  }else if(i===43){
   if(q.chosen.includes(k))return;
   if(q.size[k]===q.chosen.length)q.chosen.push(k);
   else{q.clean=false;q.hint=true}
   if(q.chosen.length===q.idx.length)return grade(q.clean)
  }else if(i===44){
   for(let v of q.taps[k])q.board[v]=!q.board[v];
   q.mix=q.mix.includes(k)?q.mix.filter(v=>v!==k):q.mix.concat(k);
   if(q.board.every(v=>!v))return grade(q.clean)
  }else{
   let b=q.board.indexOf(0);if(!q.near(b,k))return;
   if(k===q.path[0])q.path.shift();else q.path.unshift(b);
   [q.board[k],q.board[b]]=[0,q.board[k]];
   if(q.board.join('')==='123456780')return grade(q.clean)
  }
  paint()
 }
 function pointer(e){
  let v=e.target.closest('[data-play9],[data-tile9]');if(!v||v.disabled)return;
  use(v.dataset.play9??v.dataset.tile9)
 }
 function keyboard(e){
  if(!alive()||e.altKey||e.metaKey||e.ctrlKey||e.repeat)return;
  if(e.key==='Enter'||e.key===' '){
   if(e.target?.tagName==='BUTTON')return;
   e.preventDefault();if(feedback)use('next');else if(grid&&i===42&&!q.seen)use('ready');else if(focus>=0)use(focus);return
  }
  if(/^[1-9]$/.test(e.key)){e.preventDefault();use(+e.key-1);return}
  if(!grid&&!feedback&&['ArrowLeft','ArrowUp','ArrowRight','ArrowDown'].includes(e.key)){
   e.preventDefault();let n=q.choices.length;
   focus=focus<0?0:(focus+n+(['ArrowLeft','ArrowUp'].includes(e.key)?-1:1))%n;paint()
  }
 }
 area.addEventListener('click',pointer);tray.addEventListener('click',pointer);window.addEventListener('keydown',keyboard);
 freshQ();return {pause(v){paused=!!v;if(!paused)paint()},destroy(){active=false;area.removeEventListener('click',pointer);tray.removeEventListener('click',pointer);window.removeEventListener('keydown',keyboard)}}
}
const atlas9=[
{title:"弱视与家庭照护",goal:"适合已由眼科医生诊断弱视、正在整理复查计划的家庭。病因不明确时也可先了解就诊重点。",how:"带上正在使用的眼镜和既往检查单，分别记录左右眼矫正视力、检查日期和医生安排。在病因专题中选择符合诊断的内容，整理复查清单。",stop:"眼别或医嘱不清楚时先暂停专项。突发视力下降、白瞳或反复出现单眼白色反光应立即就医。",watch:"留意戴镜时是否舒适、是否常歪头或闭眼。复查时请医生解释两眼各自的变化和眼间差距。",limit:"病因可能重叠。游戏无法判断弱视病因、选择遮盖眼别或确定治疗时长。",refs:[0,1,3],ids:[]},
{title:"精细辨认",goal:"适合想了解孩子如何辨认细小缺口、区分相近图形的家庭。",how:"先看放大示范，让孩子指出圆环缺口。确认认识方向后，再看选项。低龄孩子可以用手指代替说出左右。",stop:"孩子持续眯眼、凑近屏幕或说看不清时停下。不要用缩短观看距离的方式帮助过关。",watch:"区分孩子是找不到缺口、混淆左右，还是按错选项。可在相同条件下回看具体题目。",limit:"游戏采用的圆环和显示条件与医院标准视力检查有差异，不能把结果换算成临床视力。",refs:[0,1],ids:[0,9,10]},
{title:"对比辨认",goal:"适合想了解图案与背景明暗差异如何影响辨认的家庭。",how:"先在粗条纹示范中顺着一条纹路看，分清横向与纵向。正式专项需符合医嘱并完成设备校准，记录屏幕与环境光条件。",stop:"画面出现彩纹、闪烁、波浪或设备不可达提示时停止该项。不要调到刺眼亮度或靠近屏幕寻找条纹。",watch:"记录当时是否有反光、屏幕亮度是否改变，以及孩子是否理解条纹方向的含义。",limit:"当前正式任务固定为每度 12 周，仅使用名义对比度。未经亮度仪校验，无法代表完整对比敏感度曲线或医院结果。",refs:[0,4],ids:[1]},
{title:"空间位置与拥挤辨认",goal:"适合想观察孩子如何比较位置，以及周围标记是否影响寻找目标的家庭。",how:"游标示范先看下段，再判断上段偏向哪边。拥挤示范先指认中央圆环，再看开口，旁边的短线保持可见。",stop:"如果孩子看到重影、持续模糊或感到头痛，立即停下。突然出现重影应及时就医。",watch:"分开观察左右定位、中央目标选择和按键操作。记录孩子在哪一步需要解释。",limit:"屏幕像素限制了可呈现的错位和间距。任务数据不能用于判断眼位、立体视或疾病变化。",refs:[0,3],ids:[2,3,12]},
{title:"视觉搜索",goal:"适合在图案较多的场景中练习找目标和整理搜索顺序。",how:"先让孩子说出要找的目标，再按自己的顺序寻找。可尝试逐行查看，也可以离开屏幕，在桌上找一个指定物件。",stop:"开始急躁、反复漏看或揉眼时先休息。避免催促孩子比速度。",watch:"留意孩子是否记得目标、是否反复查看同一区域，以及哪种寻找方式更容易坚持。",limit:"完成用时还受手部操作、图形熟悉程度和兴趣影响，不能用来诊断视野缺损或注意力问题。",refs:[4,5],ids:[4,6,10]},
{title:"追随与眼动相关游戏",goal:"适合了解移动目标、停靠位置与方向选择的游戏规则。",how:"先看萤火虫停在哪一侧，再选方向。对移动画面敏感时开启减动效，改用静止目标。允许孩子自然转头和眨眼。",stop:"出现眩晕、恶心、眼痛、头痛或重影立即停止。症状反复时请就医。",watch:"记录孩子是否觉得移动画面不适、静止模式是否更舒适，以及能否描述目标最后的位置。",limit:"设备没有眼动追踪仪。无法确认眼睛是否持续跟随目标，也无法测量扫视速度、准确性或治疗效果。",refs:[3,4,5],ids:[5,7,13]},
{title:"视觉认知与记忆",goal:"适合亲子一起体验图案配对、顺序记忆、路径规划和空间推理。",how:"先看一项简单示范，让孩子用自己的话讲规则。可以把游戏搬到桌面，用实物排队、找变化或拼出短路线。",stop:"规则尚未理解时先换简单示例。孩子明显疲倦、焦虑或不愿继续时结束，不要求反复重试。",watch:"观察孩子使用了哪些策略，例如分组记忆、先找边界或先排除明显不同的选项。",limit:"成绩受到睡眠、语言理解、兴趣和练习经验影响，不能评估智力、诊断注意缺陷或学习障碍。",refs:[5],ids:[11,12,14,15,16]},
{title:"阅读舒适度与定位",goal:"适合阅读时容易丢行、看近不适，或想分清视觉舒适度与理解困难的家庭。",how:"用舒适的字号和行距读一小段熟悉的纸质文字。必要时用书签标出当前行，询问是字看不清、找不到下一行，还是内容难理解。",stop:"出现持续模糊、眼痛、头痛或重影时停止阅读并安排检查。长期阅读困难可与教师和儿科专业人员沟通。",watch:"分别记下看近时的舒适度、换行时是否需要提示，以及孩子能否复述内容。",limit:"看图定位游戏仅用于讲解搜索和顺序策略，不能替代阅读教学、语言评估或阅读障碍干预。",refs:[1,5],ids:[4,8,9]},
{title:"双眼视觉与调节原理",goal:"适合家长了解分视、融合、立体视和调节器具的基本原理，为复诊提问做准备。",how:"只需观看图解。可向医生询问孩子的眼位、双眼协作和调节检查是否需要进一步评估，带上已有检查结果。",stop:"不要自行配戴滤镜、使用翻转拍、刻意制造重影或改变遮盖方案。新发斜视、重影或视力突然下降应及时就医。",watch:"记录何时出现歪头、闭一只眼、眼位偏斜或近距离不适，以及症状持续多久。",limit:"四张原理图不提供真实分视或融合刺激。屏幕无法代替实体镜片，也不能据此测量立体视或决定是否适合训练。",refs:[0,3,5],ids:[17,18,19,20]},
{title:"日常眼健康",goal:"适合关注远视、散光、近视防控、配镜舒适度与屏幕使用习惯的家庭。",how:"检查镜片是否清洁、镜架是否歪斜。安排白天户外活动并做好防晒，避免直视太阳。近距离活动之间主动离屏，眨眼并看向远处。",stop:"医生已要求限制屏幕时优先遵从医嘱。持续看不清、眼红伴疼痛或频繁头痛时安排眼科评估。",watch:"留意眼镜是否滑落、孩子何时容易揉眼、休息后是否舒适。记录实际户外活动和复诊安排。",limit:"家庭打卡只作备忘。游戏不能降低近视、远视或散光度数，不能代替验光和眼科随访。",refs:[1,2,4],ids:[]}
];
const extra9=[
['森林影子','轮廓配对','对比耳朵和鼻子，找相同的影子。'],
['脚印转弯','方向转换','顺着箭头转身，看最后朝着哪边。'],
['机器人快递','路径指令','从机器人出发，按顺序每步只走一格。'],
['太空船检票','多条件查找','先数白纹，再对照图案筛选飞船。'],
['折叠地图','轴对称','看清折痕，找到与黄色格重合的格子。'],
['消失的宝物','物品比较','上下两排配对，找出少了哪件宝物。'],
['猫咪眨眼','细节搜索','按列找一找，哪只猫的眼睛不一样？'],
['书页寻字','行列定位','找到那一行，再从指定方向数到目标字。'],
['云端积木','数量组合','分别数每座塔的积木，再合起来。'],
['星际换轨','路径追踪','沿同一条线走过交叉点，看终点是哪一站。'],
['小树枝比一比','长度比较','对齐起点，看看枝条的末端。'],
['森林排队日','相对位置','先找到小动物，再向前或向后数。'],
['动物天平','关系推理','看天平哪一边沉下去，比较小动物的轻重。'],
['折纸小侦探','折叠推理','两孔到折痕一样远，用行列号找到另一处。'],
['星空望远镜','位置配对','望远镜里放大的是哪片星空？'],
['灯塔报时','钟面辨认','分清长针和短针，再看时间。'],
['船长日历','日期推理','先对齐星期，再在日历上找日期。'],
['罗盘航向','方位辨认','看准罗盘的方向，再寻找目标。'],
['海湾图例','符号定位','对照图例，在地图里找相同的标记。'],
['潮汐观测站','读图比较','对齐刻度，比较潮水的高度。'],
['图形分拣站','分类规则','先按形状分类，再看有没有白点。'],
['变形实验室','图形类比','观察第一组变化，把规则用到第二组。'],
['拼片剪影','轮廓补全','看空白的边缘，寻找相合的拼片。'],
['矩阵密码','图形推理','横着看，再竖着看，补上缺失的一项。'],
['线索小侦探','条件排除','逐条查看线索，排除不合要求的答案。'],
['星灯记忆','空间记忆','先记住亮起的位置，藏好后逐一点亮。'],
['气球列队','大小排序','从最小的气球开始，依次点到最大的。'],
['点亮九宫格','状态推演','点击会翻转本格和上下左右的灯，让九盏灯全亮。'],
['星港滑块','空间规划','点空格旁的数字，让 1 到 8 从左到右、从上到下排好。']
];
for(const [title,skill,rule] of extra9){names.push(title);skills.push(skill);tiny.push(rule);rules.push(rule);ageStory.push(rule)}
const worlds9=[[10,17,22,23,27,43,4,8],[11,18,25,28,31,42,6,5],[12,19,20,24,32,34,35,15],[13,21,26,29,30,33,36,7],[14,37,38,39,40,41,44,45,16,9]];
const groups9=[['动物与冒险',17,22],['云端工坊',22,27],['空间观察',27,32],['海港日志',32,37],['推理实验室',37,42],['动手解谜',42,46]];
function recommend9(k){
 const own=worlds9[k].filter(available),pool=own.length?own:plannedModules().filter(available),days=Math.floor(Date.parse(date())/86400000);
 if(!pool.length)return [];
 let rest=pool.slice(1),j=days%Math.max(1,rest.length);
 return [pool[0],...rest.slice(j),...rest.slice(0,j)].slice(0,3)
}
function questStage9(i,d,step){
 let n=i<42?4+Math.floor(d/4):i<=43?3:2;
 let info=i===42?(2+Math.floor((d-1)/2))+' 个位置':i===43?(4+Math.floor((d-1)/2))+' 只气球':i===44?(1+Math.floor((d-1)/2))+' 次生成翻转':i===45?(3+d)+' 步打乱':skills[i];
 return {step,d,n,note:n+' 题 · '+info+' · 等级 '+d,title:['启程','进阶','挑战'][step]}
}
function boardArt9(i,t){
 const q=buildQ9(i,2,3,0);
 if(i<42)return q.art;
 const x=k=>190+(k%3)*110,y=k=>55+Math.floor(k/3)*100;
 let hint=puzzleHelp9(i,q)[0];
 let b=R(0,0,600,310,'#16355f');
 if(i===45&&t===2)q.board=[1,2,3,4,5,6,7,8,0];
 for(let k of q.idx){
  let on=i===42?(t!==1&&q.goal.includes(k)):i===44?(t===2||!q.board[k]):false;
  let c=on?'#ffcc57':i===45&&!q.board[k]?'#051e3a':'#316699';
  if(t===1&&k===hint||i===43&&t===2)c='#159180';
  b+=g(x(k),y(k),1,`<rect x="-45" y="-45" width="90" height="90" rx="17" fill="${c}"/>`+(i===43?e(0,-4,13+q.size[k]*5,'#ff946e',16+q.size[k]*5)+l('M0 30v11','#fff',2):on?star(0,0,.89):'')+(i===45&&q.board[k]||i===43&&t===2?`<text fill="#fff" font-size="30" font-weight="800" text-anchor="middle" y="10">${i===45?q.board[k]:q.size[k]+1}</text>`:''))
 }
 return b
}
let shelf9='age';
function gallery9(){
 const all=Array.from({length:42},(_,i)=>i+4).filter(available),sets={age:worlds9[currentWorld()].some(available)?worlds9[currentWorld()]:all,fav:P.favorites,all,first:all.filter(i=>!count(i))};
 const g=groups9[Number(shelf9)],ids=(g?all.filter(i=>i>=g[1]&&i<g[2]):sets[shelf9]||all).filter(available);
 const options=[['age',vAge[currentWorld()]],['fav','收藏'],['first','还没玩过'],['all','全部游戏'],...groups9.flatMap(([name,a,b],k)=>all.some(i=>i>=a&&i<b)?[[String(k),name]]:[])];
 return `<section class="stack"><div class="between wrap"><h3>选择游戏 · ${ids.length} 项</h3>${btn('preview:21','先看新示范','soft')}</div><div class="row wrap filterBar">${options.map(([s,title])=>btn('shelf9:'+s,title,'tab '+(s===shelf9?'sel':''),`aria-pressed="${s===shelf9}"`)).join('')}</div><small>选择星号收藏。游戏与热身共用每日额度，按兴趣挑选即可。</small>${ids.length?cards(ids,true):'<div class="note">这里暂时没有可选游戏。可以查看全部游戏或请家长核对已开放的项目。</div>'}</section>`
}
function toggleFavorite9(i){
 if(page!==1||live||!available(i)||!syncSafe())return;
 let y=window.scrollY||0;
 P.favorites=P.favorites.includes(i)?P.favorites.filter(j=>j!==i):[...P.favorites,i];
 if(save()){render();window.scrollTo(0,y);toast(P.favorites.includes(i)?'已收藏':'已取消收藏')}
}
function topics9(){
 return `<section class="panel stack"><div class="between wrap"><h3>家庭学习指南</h3>${tag('10 个专题')}</div><p>从孩子的实际情况出发，了解操作方法、停止信号和复查要点。病因需要眼科检查确认。</p><div class="guide9">${atlas9.map((a,k)=>btn('atlas9:'+k,`<small>${pad(k+1)}</small><b>${a.title}</b>${ic('next',16)}`,'choice')).join('')}</div></section>`
}
function read9(i){
 const x=atlas9[i];if(!x||live)return;
 pop(x.title,`<div class="stack"><p>${x.goal}</p><h3>和孩子一起做</h3><p>${x.how}</p><div class="note">${x.stop}</div><h3>可以记录什么</h3><p>${x.watch}</p><h3>能说明什么</h3><p>${x.limit}</p><div class="row wrap">${x.ids.map(k=>btn('preview:'+k,'看示范 · '+theaterCopy[k][0])).join('')}${i===0?btn('reading:causes','按病因了解'):i===9?btn('reading:health','日常习惯'):''}</div><small>延伸阅读 · 外部网站</small>${x.refs.map(k=>`<a href="${guideRefs[k].url}" target="_blank" rel="noopener noreferrer">${guideRefs[k].name}</a>`).join('')}</div>`)
}
let span9=7,printing9=false;
const getSpan9=()=>{let d=new Date();d.setDate(d.getDate()+1-span9);return date(d)};
function summary9(paper=false){
 if(!adultOK||page!==3)return ''; if(!advanced())span9=7;
 const start=getSpan9(),end=date(),inside=v=>v>=start&&v<=end,rows=P.logs.filter(x=>inside(x.day)),full=rows.filter(x=>x.ok),
 days=Array.from({length:span9},(_,k)=>{let d=new Date();d.setDate(d.getDate()+k+1-span9);return date(d)}),
 chart=days.map(day=>secs(rows.filter(r=>r.day===day))),peak=Math.max(1,...chart);
 let cluster=games.map((s,i)=>{let a=rows.filter(x=>x.i===i);if(!a.length)return '';
 const last=a.at(-1);
 return `<tr><td>${s}</td><td>${a.filter(x=>x.ok).length} / ${a.length}</td><td>${dur(Math.floor(secs(a)))}</td><td>${last.lv}</td></tr>`}).join("");
 return `<div class="stack summary9"><div class="between wrap"><h3>${paper?esc(P.name)+' · 家庭活动报告':'家庭活动摘要'}</h3><small>${start} 至 ${end}</small></div>
 <div class="trio">${stat('活动天数',new Set(rows.map(x=>x.day)).size)}${stat('完成 / 总局数',full.length+' / '+rows.length)}${stat('实际用时',dur(Math.floor(secs(rows))))}</div>
 ${rows.length?`<div class="chart9" role="img" aria-label="每日游戏用时，最高 ${Math.ceil(peak)} 秒">${chart.map((v,j)=>`<span title="${days[j]} · ${dur(Math.floor(v))}"><i style="height:${100*v/peak}%"></i></span>`).join('')}</div><div class="between"><small>${start}</small><small>单日最高 ${dur(Math.ceil(peak))}</small><small>${end}</small></div><div class="scroll"><table><thead><tr><th>游戏</th><th>完成 / 局</th><th>分:秒</th><th>上次难度</th></tr></thead><tbody>${cluster}</tbody></table></div>`:'<p>这一时段暂无游戏记录。</p>'}
 <div class="note">游戏分数不能推算视力或判断治疗效果。图表为本机活动用时，空白表示没有计时记录。</div>
 <h3>户外活动打卡 · ${P.outside.filter(inside).length} 天</h3>
 <div class="row wrap">${healthGuide.map((x,i)=>{let n=P.habits.filter(h=>h.kind===i&&inside(h.day)).length;return n?tag(x.title+' '+n+' 天'):''}).join('')}</div>
 ${paper?"<p>含儿童昵称与本机活动记录，请妥善保管。</p>":""}</div>`
}
function monthly9(){
 return `<section class="panel stack"><div class="between wrap"><div class="row wrap">${(advanced()?[7,30,90]:[7]).map(n=>btn("span9:"+n,"近 "+n+" 天",n===span9?"btn":"soft")).join("")}</div>${exportable()?btn("paper9","打印或另存 PDF"):tag("家长查看")}</div>${summary9()}</section>`
}
function preparePrint9(){
 if(!adultOK||page!==3||live||!syncSafe())return;
 pop('打印近 '+span9+' 天摘要',`<div class="stack"><p>内容包括当前档案昵称和所选时段的活动记录。请使用可信打印机，或选择另存为 PDF 并妥善保管。</p>${btn('print9','预览并打印','btn')}${btn('back','取消')}</div>`)
}
function print9(){
 if(!adultOK||page!==3||live||printing9||!syncSafe())return;
 hide();keepParent();
 const paper=document.createElement('div');paper.id='paper9';paper.innerHTML=summary9(true);
 document.body.appendChild(paper);printing9=true;
 try{window.print()}catch{toast('此设备不支持打印')}finally{paper.remove();printing9=false;lockParent()}
}
const blank6=()=>({visits:[],tracked:[],habits:[],world:-1,agenda:[],favorites:[]});
function extrasOk(x){
 const list=(a,n,hi)=>arr(a,n,v=>int(v,0,hi))&&new Set(a).size===a.length;
 return !x.prep&&int(x.world,-1,4)&&list(x.tracked,0,0)&&list(x.agenda,4,45)&&list(x.favorites,42,45)&&arr(x.habits,15000,r=>r&&int(r.kind,0,6)&&dayOk(r.day))&&new Set(x.habits.map(r=>r.day+'-'+r.kind)).size===x.habits.length&&Array.isArray(x.visits)&&!x.visits.length
}
const currentWorld=()=>P.world===-1?P.age:P.world;
function todayTasks(){
 const daily=assignedDay();if(daily!==null&&(!daily.length||daily.some(available)))return daily.filter(available);
 const wit=currentWorld(),base=P.guided?todaySet():recommend9(wit);
 return (P.agenda.some(available)?P.agenda:base).filter(available)
}
const nextGame=()=>todayTasks().find(i=>!today().some(r=>r.i===i&&r.ok));
const featureSets={basic:[],family:['planner','skins']};
const familyFeature=k=>advanced()&&featureSets.family.includes(k);
const getWeek=()=>P.week61||{active:false,days:Array.from({length:7},()=>null),skin:0};
const validWeek=w=>w===undefined||!!(w&&flag(w.active)&&int(w.skin,0,3)&&arr(w.days,7,d=>d===null||arr(d,4,i=>int(i,0,45))&&new Set(d).size===d.length)&&w.days.length===7);
const familyValid=d=>d===undefined||!!(d&&['basic','family'].includes(d.mode)&&arr(d.history,12,r=>r&&int(r.at,1,9e15)&&['basic','family'].includes(r.mode)));
const skinNames=['晴空蓝','海盐薄荷','晚霞紫','杏子橙'],weekdays=['周一','周二','周三','周四','周五','周六','周日'];
const weekDay=()=> (new Date().getDay()+6)%7;
function assignedDay(){
 const w=getWeek();return familyFeature('planner')&&w.active?w.days[weekDay()]:null
}
function restDay(){return assignedDay()?.length===0}
const familyAdmin=()=>!!(adultOK&&ready()&&page===4&&!live&&!readonly&&syncSafe());
function editWeek(){
 if(!familyAdmin()||!familyFeature('planner'))return;
 const who=P.id,work=JSON.parse(JSON.stringify(getWeek()));
 let index=weekDay();
 const auth=()=>familyAdmin()&&familyFeature('planner')&&who===P.id;
 const tagDay=d=>d===null?'常规':d.length?d.length+' 项':'休息';
 function draw(){
  if(!auth())return;
  let d=work.days[index],custom=d!==null&&d.length>0;
  pop(esc(P.name)+' · 一周安排',`<div class="stack">
  <div class="note">按本机星期重复。常规日使用原今日任务，休息日暂停游戏。科普与记录可继续查看。当天的项目均不可用时恢复年龄推荐。</div>
  ${check('useWeek','启用此档案的每周安排',work.active)}
  <div class="wkstrip">${weekdays.map((s,k)=>`<button id="wkDay${k}" aria-pressed="${index===k}">${s}<small>${tagDay(work.days[k])}</small></button>`).join('')}</div>
  <div class="between wrap"><b>${weekdays[index]}${index===weekDay()?' · 今天':''}</b><div class="row wrap">${['常规','自选','休息'].map((s,k)=>`<button id="wkType${k}" class="tab ${(d===null?0:custom?1:2)===k?'sel':''}">${s}</button>`).join('')}</div></div>
  ${custom?`<div class="duo mini">${rep(4,j=>field('任务 '+(j+1),`<select id="wkslot${j}"><option value="-1">留空</option>${names.map((s,k)=>!allowedByInvite(k)?"":`<option value="${k}" ${d[j]===k?'selected':''} ${available(k)?'':'disabled'}>${s}${available(k)?'':'（已停用）'}</option>`).join('')}</select>`))}</div><small>可选 1–4 项。重复项保留第一次。当天其他允许的游戏仍可从探索中心进入。</small>`:`<p>${d===null?'依据年龄、家长自选任务或已开启的专项模式推荐。':'放下屏幕，安排线下活动。休息日不补课，不扣奖励。'}</p>`}
  <div class="row wrap">${['复制到工作日','周末休息','全部恢复常规'].map((s,k)=>`<button class="soft" id="quick${k}">${s}</button>`).join('')}</div>
  <div class="line"></div><b>本档案外观</b><div class="skins">${skinNames.map((n,k)=>`<button class="choice ${work.skin===k?'sel':''}" aria-pressed="${work.skin===k}" id="skin${k}"><i style="background:${['#235dc7','#087766','#6948ab','#ac4b20'][k]}"></i>${n}</button>`).join('')}</div><small>仅改变界面颜色，不改变正式题图案、亮度与尺寸。</small>
  <button class="btn" id="commitWeek">保存本档案设置</button></div>`,hide,true);
  $('useWeek').onchange=()=>{work.active=$('useWeek').checked};
  const snap=()=>{
   if(!custom)return true;
   let ids=[...new Set([0,1,2,3].map(k=>+$('wkslot'+k).value).filter(k=>k>=0))];
   if(!ids.length){toast('请选择至少一项，或改为休息日');return false}
   work.days[index]=ids;return true
  };
  weekdays.forEach((v,k)=>$('wkDay'+k).onclick=()=>{if(snap()){index=k;draw()}});
  for(let n=0;n<3;n++)$('wkType'+n).onclick=()=>{
    let first=names.findIndex((s,k)=>available(k)&&k===10+currentWorld());if(first<0)first=names.findIndex((s,k)=>available(k));
    if(n===1&&first<0)return toast('请先在家长中心开放游戏');
    if(n===1&&custom)return;
    work.days[index]=n===0?null:n===1?[first]:[];work.active=true;draw()
  };
  for(let n=0;n<3;n++)$('quick'+n).onclick=()=>{
    if(n!==2&&!snap())return;
    if(!n)for(let i=0;i<5;i++)work.days[i]=work.days[index]?.slice()??null;
    if(n===1){work.days[5]=[];work.days[6]=[]}
    if(n===2)work.days.fill(null);
    work.active=n!==2;draw()
  };
  skinNames.forEach((v,k)=>$('skin'+k).onclick=()=>{if(snap()){work.skin=k;draw()}});
  $('commitWeek').onclick=()=>{
   if(!auth()||!snap()||!validWeek(work))return;
   let old=P.week61;P.week61=work;
   if(!save()){P.week61=old;return}
   hide();render();toast('已保存 · '+(work.active?'每周重复':'使用常规路线'))
  }
 }
 draw()
}
function weekStatus(){
 const w=getWeek();if(!familyFeature('planner')||!w.active)return '';
 let a=assignedDay();return `<div class="row wrap weeknote">${ic('map',18)}<b>${weekdays[weekDay()]} · ${a===null?'常规日':!a.length?'休息日':'自选日'}</b><span>${a?.length&&!a.some(available)?'今天所选的任务均已停用。':!a?.length&&a!==null?'今天不安排游戏，其他记录仍可使用。':'今天按家长设置的周计划安排。'}</span></div>`
}
function plan6(){
 let arr6=P.agenda.length?P.agenda:[],options=['跟随年龄推荐',...vAge];
 return `<div class="panel stack"><h3>今日任务与年龄世界</h3>${field('默认游戏世界',select('worldpick',options,P.world+1))}<small>未选择自定项目时，根据年龄和可用项目推荐最多三项。用时上限优先。</small>
 <div class="duo mini">${Array.from({length:4},(_,i)=>field('任务 '+(i+1),planSlot(i,arr6[i]))).join('')}</div>
 <p>可选 1–4 项，重复的任务只保留一次。清空四格即恢复推荐。此设置不会增加屏幕上限。</p>${btn('apply','保存任务与下方设置','btn')}</div>`
}
const causesGuide=[
{title:"屈光参差性弱视",short:"两眼的清晰度不同，孩子可能没有察觉。",why:"两眼屈光度相差较大时，一眼长期看到较模糊的图像，可能影响视觉发育。",signs:"孩子用双眼看时表现可能很好。分别检查每只眼的矫正视力，才可能发现差距。",care:"眼科医生会结合散瞳验光和眼部检查评估，通常先准确配镜。是否需要遮盖或药物由医生决定。",activity:"在家庭记录中分开记两眼的复查结果，并留意眼镜是否常滑落。",stop:"不要按两眼度数差自行决定遮哪只眼。突然看不清或眼痛时应停下活动并及时就医。",review:"在相近检查条件下比较两眼各自的最佳矫正视力和眼间差距，游戏得分不能换算成视力。",ref:0},
{title:"双眼屈光不正性弱视",short:"两眼长期成像模糊，视觉发育都可能受影响。",why:"较高度数的远视、散光或其他屈光不正如果长期未矫正，可能妨碍两眼形成清晰视觉。",signs:"孩子可能凑近、眯眼，也可能以为大家看到的都一样。两眼视力接近也可能同时低于年龄预期。",care:"按眼科处方配镜并复查。医生会评估戴镜后的变化，并排查其他影响视力的原因。",activity:"记录开始戴新眼镜的日期和佩戴困难。若医生允许屏幕活动，可选大目标、低干扰的趣味游戏。",stop:"不要因为两眼都看不清就交替遮盖。戴镜后持续不适或明显看不清，应联系验配人员和眼科医生。",review:"分别追踪两眼的最佳矫正视力，由医生结合年龄和检查方式判断变化。",ref:0},
{title:"斜视性弱视",short:"眼位偏斜可能影响一只眼的视觉发育。",why:"双眼看向不同位置时，大脑可能减少使用偏斜眼传来的图像。长期由同一只眼偏斜时尤其要留意。",signs:"一眼可能向内、向外或向上偏。眼位外观看起来改善后，仍需分别检查两眼视力。",care:"由儿童眼科医生分别评估眼位、屈光和弱视，安排眼镜、弱视治疗及必要的眼位处理。",activity:"记下偏斜常发生在看远、看近还是疲劳时，复诊时告诉医生。",stop:"不要自行开始分视或融合练习。新出现的眼位偏斜或重影需要尽快就医，伴剧烈头痛、呕吐等应急诊。",review:"分别记录眼位、双眼功能和每眼最佳矫正视力，不能从眼位照片判断弱视是否改善。",ref:0},
{title:"散光相关弱视",short:"这是屈光性弱视的细分入口，散光本身不等于弱视。",why:"散光可使不同方向的轮廓清晰度不同。发育期较明显的散光长期未矫正时，可能影响一眼或两眼的视觉发育。",signs:"看细线、文字或远处物体时可能模糊。只凭某类方向题答错较多，不能确定散光轴位。",care:"请医生核对散光度数、轴位和矫正视力，并按处方戴镜。",activity:"若医生允许，可体验轮廓和方向辨认游戏，观察孩子是否理解规则。不要根据验光单轴位自行安排定向刺激。",stop:"戴镜后持续头晕、歪头或看东西变形时先暂停屏幕活动，联系眼科或验配人员。",review:"复查时分开记录柱镜度数、轴位和矫正视力。游戏不能降低散光度数。",ref:0},
{title:"形觉剥夺性弱视",short:"视觉通路受遮挡时，优先安排眼科评估。",why:"先天性白内障、遮挡瞳孔的上睑下垂或角膜混浊等，可能阻碍清晰图像进入眼内。婴幼儿期尤其需要及时处理。",signs:"瞳孔发白、眼睛外观混浊、眼皮遮住瞳孔或婴儿不追看目标，都值得重视。",care:"发现可疑表现请尽快联系儿童眼科。医生会先处理遮挡原因，再制定屈光矫正、弱视治疗和随访方案。",activity:"优先安排就医，记下首次发现异常的时间和复诊安排。不要先用游戏观察一段时间。",stop:"发现白瞳或照片中反复出现单眼白色反光，应立即联系眼科排查严重眼病。未经医生许可，不自行启动专项任务。",review:"按医生要求复查眼部结构和与年龄相适应的视觉反应。游戏无法判断眼内是否仍有遮挡。",ref:0},
{title:"混合性弱视",short:"两种或以上影响视觉发育的因素可能同时存在。",why:"例如屈光参差与斜视并存时，模糊和眼位偏斜都可能影响一眼的发育。具体病因需要检查确认。",signs:"可能同时出现戴镜视力有差距和眼位偏斜，也可能没有明显外观表现。",care:"请医生明确当前需要优先处理的问题和复查目标。不要把多个专区的练习时间或遮盖时长直接相加。",activity:"把配镜、眼位处理和弱视治疗的日期分开记。每次复查后核对医生是否调整了活动限制。",stop:"眼别、遮盖安排或术后活动限制不明确时先暂停专项任务并核实。新发重影或视力突然下降需及时就医。",review:"按病因分别比较两眼最佳矫正视力、眼位及医生指定的其他指标，不用单个综合分数代替。",ref:0}
];
const healthGuide=[
{title:"远视",short:"能看清远处，也可能在近距离用眼时费力。",why:"儿童能通过调节补偿部分远视。是否需要眼镜，要结合年龄、度数、眼位和视力判断。",action:"观察阅读时是否频繁停下、揉眼或抱怨头痛，留意眼镜是否贴合。",caution:"不要自行增减远视镜度数。出现内斜、持续模糊或头痛时请复查。",record:"已观察今天看近时是否舒适",ref:1},
{title:"散光",short:"镜片位置和处方都会影响清晰度。",why:"散光会影响不同方向的成像，看远和看近都可能模糊。",action:"检查镜片有无污渍、镜架是否歪斜。若孩子仍感到模糊，记录发生场景。",caution:"不能通过看条纹自行判断散光度数或调整镜片轴位。",record:"已检查镜片与镜架",ref:1},
{title:"近视防控",short:"把户外活动和近距离用眼休息安排进日常。",why:"规律的户外活动有助于降低儿童发生近视的风险。已有近视仍需按医生建议随访。",action:"今天安排一次白天的户外活动，做好防晒，不直视太阳。长时间阅读或用屏幕后起身休息。",caution:"屏幕游戏不能降低近视度数。具体近视控制措施需由眼科专业人员评估。",record:"今天已安排白天户外活动",ref:2},
{title:"斜视",short:"观察何时偏斜，有助于医生了解变化。",why:"双眼有时不能同时对准目标。偶发偏斜也值得在就诊时说明。",action:"留意看远、看近或疲劳时是否偏斜，以及孩子是否歪头或闭一只眼。",caution:"不要靠小游戏判断眼位。突然出现斜视或重影应及时就医。",record:"已观察今天的眼位和看物姿势",ref:3},
{title:"视疲劳与休息",short:"先离开屏幕，再决定是否继续。",why:"盯住屏幕时可能减少眨眼，长时间近距离用眼也可能出现眼干、头痛或模糊。",action:"暂停活动，放松肩膀，自然眨眼并看远处。让房间照明柔和，减少反光。",caution:"不适时无需坚持完成任务。反复或持续眼痛、头痛、重影或模糊，请就医。",record:"已离屏休息并询问孩子感受",ref:4},
{title:"阅读",short:"把阅读舒适度和阅读理解分开观察。",why:"看不清或重影会影响阅读体验。跳行、漏字或理解困难也可能涉及语言、学习等因素。",action:"让孩子挑一段短文，用舒适的字号与行距阅读。询问是看不清、容易疲劳，还是内容不易理解。",caution:"持续困难可与教师、儿科及眼科专业人员沟通。视觉游戏不能诊断或治疗阅读障碍。",record:"已了解今天阅读时遇到的困难",ref:5},
{title:"专注与视觉记忆",short:"通过短时亲子游戏观察孩子使用的策略。",why:"规则理解、睡眠、兴趣和练习经历都会影响记忆游戏表现。得分不能单独反映注意力或视力。",action:"用三件熟悉的实物玩找变化。请孩子看一看，再闭眼，由家长移走一件，让孩子说出变化。",caution:"游戏表现不能用于诊断注意缺陷或学习障碍。日常困难持续影响生活时，可向儿科或教育专业人员求助。",record:"已体验一次离屏记忆小游戏",ref:5}
];
const guideRefs=[
{name:"美国眼科学会 · 弱视临床实践指南",url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC10701408/"},
{name:"美国儿童眼科与斜视协会 · 儿童配镜",url:"https://aapos.org/glossary/glasses-for-children"},
{name:"美国儿童眼科与斜视协会 · 儿童近视与干预",url:"https://aapos.org/glossary/myopia-and-treatment-of-myopia-in-children"},
{name:"美国儿童眼科与斜视协会 · 斜视",url:"https://aapos.org/glossary/strabismus"},
{name:"美国儿童眼科与斜视协会 · 屏幕时间与在线学习",url:"https://aapos.org/glossary/screen-time-and-online-learning"},
{name:"美国儿童眼科与斜视协会 · 视觉训练与学习问题",url:"https://aapos.org/glossary/vision-therapy"}
];
let hub='world',readingMode='causes',activeWorld=null;
const elevations=worlds9;
const artColors=[['#fff1d4','#ffb77b','#d04d22'],['#d2f5df','#80ce9a','#287e68'],['#d6eaff','#649eea','#285aa3'],['#ecdfff','#b99bea','#6548a0'],['#242e53','#6275be','#efc566']];
const worldTint=['#ad511c','#25765f','#2c5c99','#6948a3','#384776'];
const worldLoop=k=>elevations[k].filter(available);
function art6(k){
 let [a,b,c]=artColors[k];
 let base=R(0,0,360,200,a)+e(290,3,114,b+'65')+e(46,198,94,b+'83')+rep(10,j=>spark(32+(j*151)%305,16+(j*79)%165,(j%4+1)*.21,j%2?'#ffffffbf':b));
 let z='';
 if(k===0)z=cloud(279,98,.88,'#fff9e8')+g(172,118,1.48,animal(0),-9)+g(236,144,.92,p('M-19 -16L15 -15L0 35Z','#f98132','#bb4821',2)+p('M0 -15L-24-36L-8-42L0-21L11-43L21-36L11-14','#4cb87b'),19)+star(80,125,.7);
 if(k===1)z=e(205,169,156,'#6cb98d',36)+g(157,98,1,p("M-61 55Q-111 62-119 5Q-94 31-62 6L-46-5Q-19-19 19-5Q18-76 70-66Q115-68 111-28Q105-11 74-8L84 50Q62 74 46 51Q20 63-12 50Q-22 72-39 51Z","#409c78","#185d4f",3)+p('M-62 0L-57-25L-29-10L-13-40L6-15L25-34L27-2Z','#ffb845')+e(77,-41,7,'#173840')+e(78,-44,2.6,'white')+l('M83-24Q92-19 101-24','#1f655a',3)+e(-15,18,11,'#90dc90')+e(6,10,7,'#90dc90'))+g(129,122,1,l('M-24 0H24','#fff5dc',11)+rep(4,n=>e((n%2?1:-1)*24,n<2?-6:6,9,'#fff5dc')),24);
 if(k===2)z=g(255,65,.91,e(0,0,47,'#7a78d2')+e(-7,-7,36,'#999bf1')+l('M-70-2Q-69 26 10 12T68-9','#ffefad',8),-15)+g(161,97,.91,p('M-25 35L-49 60V17L-20-3M25 35L49 60V17L20-3','#e26042')+p("M-24 45Q-42-23 0-80Q42-23 24 45Z","#fffdf2","#375d88",3)+p('M-19-49Q-8-71 0-80L19-49Z','#f66146')+e(0,-9,21,'#214875')+e(0,-9,15,'#49c9f6')+e(-5,-15,5,'white')+p("M-14 48Q-18 79 0 91Q17 71 14 48Z","#ffa332")+p('M-6 48V63L0 70L6 63V48','#fff097'),35)+star(66,117,.81);
 if(k===3)z=rep(3,j=>l(`M-15 ${117+j*32}L390 ${47+j*32}`,'#fff9',10))+g(176,101,1.1,rep(2,n=>e(n?57:-57,21,15,'#263c62')+e(n?57:-57,21,8,'#b1eff6'))+l('M-86-9L-70 3H70L86-9','#402867',20)+l('M-86-12L-70 0H70L86-12','#fc7b66',11)+star(0,-20,.92),-23)+l('M57 156L141 131M19 181L86 161','#ffe8ad',6);
 if(k===4)z=g(182,101,1,rep(3,j=>g(0,0,1,p('M0-84L44-6L0-24L-32-7Z',['#64deed','#9284e7','#f5c269'][j]),j*120))+e(0,0,11,'white'),-17)+spark(275,76,.92)+star(92,143,.62);
 return art(360,200,base+z)
}
function goHub(k='world',w=null){
 if(!['world','classic','studio','guide'].includes(k))return;
 hub=k;activeWorld=w;go(1)
}
function filterBar(){
 return `<div class="row wrap filterBar">${['世界地图','趣味游戏','玩法指南','家长科普'].map((s,i)=>{let v=['world','classic','studio','guide'][i];return btn('hub:'+v,s,'tab '+(hub===v?'sel':''),`aria-pressed="${hub===v}"`)}).join('')}</div>`
}
function mapGrid(){
 let n=currentWorld();
 return `<div class="worldmap">${[n,...heroIndex.map(i=>i-10).filter(i=>i!==n)].filter(k=>worldLoop(k).length).map(k=>btn('world:'+k,`<div class="pic">${art6(k)}<span class="tag">${k===n?'当前岛屿 · ':''}${ages[k]}</span></div><div class="desc"><div class="between"><h3>${vAge[k]}</h3>${ic('next',17)}</div><p>${ageStory[k]}</p><div class="row wrap">${worldLoop(k).slice(0,2).map(i=>tag(names[i])).join('')+tag(worldLoop(k).length+' 项')}</div></div>`,'card')).join('')}</div>`
}
function worldPage6(k){
 let ids=worldLoop(k),done=ids.filter(i=>count(i)>0).length;
 return `<div class="stack"><div>${link('hub:world','← 世界地图')}</div><div class="vista" style="background:${artColors[k][0]};color:${k===4?'#fff':'#1c3552'}"><div><b>${ages[k]} · 第 ${k+1} 座岛</b><h2>${vAge[k]}</h2><div>${storyNotes[k]}</div></div><div class="vistaimg">${art6(k)}</div></div>
 <div class="between wrap"><h3>岛屿路线</h3>${tag(`已探索 ${done} / ${ids.length}`)}</div>
 ${ids.length?cards(ids):'<p>当前档案已关闭本岛的全部任务。</p>'}
 <p>每个世界都有独立的主玩法。其他任务从已开放的游戏中组合，按天分开体验即可。岛屿不会增加每日额度。</p></div>`
}
const subjectNotes=[
 ['精细辨认','分辨上下左右开口。','缺口大小以视角计算；记录任务级 logMAR，不能换算医院视力。'],
 ['对比辨认','分辨横竖条纹。','12 周/度仅在校准条件下有意义，亮度未经仪器实测。'],
 ['微小错位','观察两段线的相对位置。','以弧秒表示本屏可绘制的偏移，屏幕低于所需精度时停止。'],
 ['拥挤环境辨认','观察周围有干扰时中央的开口。','估算边缘净距，单位为角分。不是标准临床检查。'],
 ['视觉搜索','找出与矿石不同的宝箱。','只记完成和用时。任务变快也可能来自熟悉规则。'],
 ['追随游戏','跟着萤火虫移动，等它落下。','没有眼动硬件，不能测量眼球运动。减动效时改为定点。'],
 ['全局定位','找到金星。','只记录游戏命中和完成情况。'],
 ['车道选择','提前判断星星所在的车道。','可选静态车道，反应时间不代表眼动功能。'],
 ['描线连点','按提示完成轮廓。','可以点击替代拖动，手部操作影响得分。'],
 ['方向匹配','选择与样本开口方向一致的图案。','记录游戏正确率，与标准视力检查分开。'],
 ['图形配对','从画面中识别相同食物。','家长可以让孩子先说出目标，操作困难可协助点击。'],
 ['视觉记忆','记住翻开的化石位置。','睡眠、注意和策略都会影响表现。'],
 ['路径规划','观察障碍并找到可行路径。','路线策略属于游戏能力，不解释为视力变化。'],
 ['轨迹预测','在脑中推演反弹方向。','暂停后可继续思考，不以反应速度推测视功能。'],
 ['心理旋转','比较旋转后仍相同的图形。','观察空间推理策略，不用于诊断。']
];
subjectNotes.push(['顺序记忆','记住一条星路，在原位置按顺序点亮。','只看顺序复现，不用得分判断注意力或视力。'],['图案推理','发现贝壳、海星和小鱼的排列规律。','题目需要理解循环规则。家长可以先用实物示范排队。']);
subjectNotes.push(...extra9.map(([title,skill,rule])=>[skill,rule,'可以看看孩子怎样描述线索，是否想借助实物再试一次。答题受规则理解、操作和熟悉程度影响，不用于临床评估。']));
function studio6(){
 return `<div class="stack"><div class="labtop"><div><small>家长手册</small><h2>先看示范，试一试喜欢的游戏</h2><p>内测仅提供普通游戏，无需遮盖。医学相关内容仅供科普，不开放临床专项任务。</p>${btn("preview:4","观看示范","btn")}</div>${av(P.av,86)}</div>
 ${topics9()}<h3>热身与游戏能力</h3><div class="worldmap tight">${Array.from({length:42},(_,k)=>k+4).filter(available).map(i=>btn('brief:'+i,`<div class="between"><b>${subjectNotes[i][0]}</b>${ic('next',16)}</div><small>${names[i]}</small>`,'choice')).join('')}</div>${lockedModules()}</div>`
}
function brief(i){
 let s=subjectNotes[i];
 pop(s[0],`<div class="stack"><div class="pic tipart">${cardArt(i)}</div><b>${names[i]}</b><p>${rules[i]}</p>${demoLink(i)}<h3>能观察什么</h3><p>${s[2]}</p><div class="note">由家长陪同。按医嘱戴镜、控制时长。出现模糊、头痛、眼痛或重影立即停下，持续或反复时就医。</div>${available(i)?btn('entry:'+i,'查看本局','btn',!remain()?'disabled':''):btn('go:4','家长中心 '+ic('lock'))}</div>`)
}
function guideList(){
 let med=readingMode==='causes',data=med?causesGuide:healthGuide;
 return `<div class="stack"><div class="row wrap">${btn('reading:causes','弱视病因 · 6','tab '+(med?'sel':''))}${btn('reading:health','家庭视觉健康 · 7','tab '+(!med?'sel':''))}</div>
 <p>${med?'按医生诊断查阅。每个专题提供就医重点、家庭记录、注意事项和复查指标，不自动匹配治疗处方。':'每个专题附有一项线下观察或家庭活动。打卡只作备忘，不发奖励。'}</p>
 <div class="worldmap">${data.map((d,i)=>btn('topic:'+i,`<div class="row"><span class="num">${pad(i+1)}</span><b>${d.title}</b></div><p>${d.short}</p><div class="between"><em>${med?'查看照护建议':P.habits.some(x=>x.day===date()&&x.kind===i)?'今天已记录':'查看家庭活动'}</em>${ic('arrow',16)}</div>`,'choice guidecard')).join('')}</div></div>`
}
function topic6(i){
 let med=readingMode==='causes',d=(med?causesGuide:healthGuide)[i];if(!d)return;
 let src=guideRefs[d.ref],marked=P.habits.some(x=>x.day===date()&&x.kind===i);
 let sections=med?[['形成原因',d.why],['可能表现',d.signs],['医学处理',d.care],['家里可以做什么',d.activity],['怎么观察变化',d.review]]:[['需要了解',d.why],['家庭活动',d.action]];
 pop(d.title,`<div class="stack"><b>${d.short}</b>${sections.map(([a,b])=>`<div><h3>${a}</h3><p>${b}</p></div>`).join('')}<div class="note"><b>注意事项</b><br>${med?d.stop:d.caution}</div>
 ${med?'':btn('habit:'+i,marked?'今天已记录 · 撤回':d.record,'soft')}
 <small>延伸阅读 · 外部网站需联网，家庭活动并非治疗处方。</small><a href="${src.url}" target="_blank" rel="noopener noreferrer">${src.name} ↗</a></div>`)
}
function logHabit(k){
 if(!ready()||!int(k,0,6)||!syncSafe())return;
 let i=P.habits.findIndex(x=>x.day===date()&&x.kind===k);if(i>=0)P.habits.splice(i,1);else P.habits.push({day:date(),kind:k});
 if(save()){render();topic6(k)}
}
function zone6(){
 if(!ready())return welcome();
 return `<div class="stack"><div class="between wrap"><h2>探索中心</h2>${bank()}</div>${filterBar()}${hub==='guide'?guideList():hub==='studio'?studio6():hub==='classic'?gallery9():activeWorld===null?mapGrid()+newRoutes():worldPage6(activeWorld)}</div>`
}
function newRoutes(){
 if(restDay())return '';
 let ids=worlds9[currentWorld()].filter(i=>available(i)&&!todayTasks().includes(i)).sort((a,b)=>Number(P.favorites.includes(b))-Number(P.favorites.includes(a))||count(a)-count(b)).slice(0,2);if(!ids.length)return '';
 return `<section class="stack"><div class="between"><h3>兴趣推荐</h3>${btn('hub:classic','所有游戏 '+ic('next',15))}</div><div class="two61">${cards(ids)}</div></section>`
}
function lobby6(){
 if(!ready())return welcome();
 let k=currentWorld(),items=todayTasks(),n=nextGame(),timeLeft=remain(),done=items.filter(i=>today().some(r=>r.i===i&&r.ok)).length;
 return `${weekStatus()}<div class="demoToplink"><b>玩法示范与原理图</b>${btn('preview:4',ic('play',16)+' 直接观看','soft')}</div><section class="vista daily" style="--canvas:${artColors[k][0]};--accent:${worldTint[k]};color:${k===4?'white':'#193853'}">
 <div><span class="pill">${ic('map',16)} ${vAge[k]}　·　${ages[P.age]}</span><h1>${restDay()?'今天是休息日':!timeLeft?'今天先到这里':n===undefined?'远眺休息时间':names[n]}</h1><div class="lede">${esc(P.name)}，${restDay()?'离开屏幕，和家人一起安排轻松的户外活动吧。':!timeLeft?'今天的游戏时间已用完。放下屏幕，看看远处。':n===undefined?items.length?'今天的路线已完成，和家人一起去户外走走吧。':'请家长在设置中选择本档案的任务。':P.age===0?tiny[n]:rules[n]}</div>
 ${timeLeft&&n!==undefined?btn('entry:'+n,ic('play',17)+' 开始任务','btn hot',readonly?'disabled':''):btn('rest','休息计划','btn')}</div>
 <div class="vistaimg">${art6(k)}</div></section>
 <div class="between section wrap"><h2>今日路线 <small>${done} / ${items.length}</small></h2>${bank()}</div>
 <div class="row wrap timeline"><b>${restDay()?'今天休息':'可玩 '+dur(Math.floor(timeLeft))}</b><div class="grow">${bar(100*used()/(P.plan.cap*60))}</div><small>${restDay()?'记录已保留':'每日 '+P.plan.cap+' 分钟 · 到时自动停止'}</small></div>
 <div class="space"></div>${items.length?cards(items):''}
 <div class="space"></div>${newRoutes()}<div class="between section"><h2>探索更多</h2>${link('hub:world','五座岛屿 '+ic('next',16))}</div>
 <div class="grid entry6">${['游戏世界','玩法指南','弱视病因','家庭健康'].map((title,i)=>btn(['hub:world','hub:studio','reading:causes','reading:health'][i],`<div class="between"><span class="num">${ic(['map','games','shield','forest'][i])}</span>${ic('arrow',17)}</div><h3>${title}</h3><p>${['分龄玩法与独立路线','了解每项任务和注意事项','六个专题与复查重点','七项家庭观察和活动'][i]}</p>`,'choice guidecard')).join('')}</div>
 <div class="space"></div><div class="duo">${P.guided?patchPanel():`<div class="panel stack"><h3>飞行员手册</h3><p>不同岛屿的游戏规则各不相同。可以跟随推荐，也可以从世界地图进入其他岛屿。</p>${btn('hub:classic','自由选择游戏')}</div>`}<div class="panel stack"><h3>户外小记</h3><p>放下屏幕去户外走走。今天完成后可以留一枚印记，不增加游戏时间。</p>${btn('out',P.outside.includes(date())?'今天已记录':'记录今天的户外活动','soft',P.outside.includes(date())?'disabled':'')}</div></div>`
}
function guideEvents(cmd,v,a){
 switch(cmd){
 case 'atlas9':read9(a);break;
 case 'shelf9':if(page===1){shelf9=v;render()}break;
 case 'fav9':toggleFavorite9(a);break;
 case 'span9':if(adultOK&&page===3&&(advanced()||a===7)&&[7,30,90].includes(a)){span9=a;render();keepParent()}break;
 case 'paper9':if(exportable())preparePrint9();break;
 case 'print9':verifyAction(print9);break;
 case 'openweek':editWeek();break;
 case 'chapter':pickChapter(a);break;
 case 'hub':goHub(v);break;
 case 'world':if(int(a,0,4))goHub('world',a);break;
 case 'reading':readingMode=v;goHub('guide');break;
 case 'topic':topic6(a);break;
 case 'habit':logHabit(a);break;
 case 'brief':brief(a);break;
 }
}
function startWorld(canvas,o){
const c=canvas.getContext('2d'),I=o.index,stage=islandStage(I+10,o.level,o.seed),D=stage.d,Z=o.zoom||1,{PI,sin,cos,min,max,floor,round,abs}=Math,T=PI*2,
ink='#133456',snow='#fffdf5',sun='#ffcc51',mint='#54f7c7',red='#ff8465',
themes=[['#ffefd9','#a8ddce','#126a5c'],['#88d8c7','#277566','#165748'],['#172855','#304990','#8ff8ff'],['#201e44','#293067','#b4ecff'],['#0c1b30','#142e48','#91cee8'],['#161937','#3c4989','#cceeff'],['#0c3e60','#136774','#e2fffb']],
[top,bg,fg]=themes[I],dark=I>1;
let state=(I+1)*28831+o.seed*9187+D*13;
const random=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296),pick=n=>floor(random()*n),
range=n=>Array.from({length:n},(_,i)=>i),mix=a=>{for(let j=a.length-1;j>0;j--){let h=pick(j+1);[a[h],a[j]]=[a[j],a[h]]}return a},
on=(t,k,f)=>{t.addEventListener(k,f);off.push(()=>t.removeEventListener(k,f))},off=[],
at=(x,y,s,f,r=0)=>{c.save();c.translate(x,y);c.rotate(r);c.scale(s,s);f();c.restore()},
fill=(a,b,w)=>{if(a){c.fillStyle=a;c.fill()}if(b){c.lineWidth=w;c.strokeStyle=b;c.stroke()}},
box=(x,y,a,b,k,f,s,l)=>{c.beginPath();if(c.roundRect)c.roundRect(x,y,a,b,k);else c.rect(x,y,a,b);fill(f,s,l)},
oval=(x,y,a,f,b=a,s,l)=>{c.beginPath();c.ellipse(x,y,a,b,0,0,T);fill(f,s,l)},
path=(a,f,s,w)=>{c.beginPath();for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);if(f)c.closePath();fill(f,s,w)},
line=(p,a,w)=>path(p,null,a,w),
label=(s,x,y,k,a)=>{c.fillStyle=a;c.font='bold '+k+'px system-ui,sans-serif';c.textBaseline='middle';c.textAlign='center';c.fillText(s,x,y)},
star=(x,y,r,a)=>at(x,y,r,()=>path([0,-1,.23,-.23,1,0,.23,.23,0,1,-.23,.23,-1,0,-.23,-.23],a)),
grad=(y,e,a,b)=>{let g=c.createLinearGradient(0,y,0,e);g.addColorStop(0,a);g.addColorStop(1,b);return g},
txt=(m,y=28)=>label(m,W/2,y,21,fg);
let pairs=2+floor((D-1)/3),total=I===5?3+floor(D/5):I===1?pairs:I===2?3+floor(D/5):5+floor(D/3),
W,H,X,Y,S,time=0,last=0,lock=0,dead=false,paused=false,id,tries=0,hits=0,focus=-1,
cards=[],value=0,right=0,answer=-1,first=-1,marks,dirty=0,done,spots,goal,route,pos,walls,dim,rows,trace,shift,shine=0,steps=0,flash=-1;
const dawn=range(65).map(()=>[random(),random(),random()]);
let recall=false,sequence=[],sample=[],mistake=-1,arrowAt=0;
function bonusPrepare(){
 if(I===5){
  dim=D<4?2:3;rows=D<7?2:3;
  cards=range(dim*rows);
  sequence=mix(cards.slice()).slice(0,stage.n);
  recall=false;mistake=-1;right=0;arrowAt=0
 }
 if(I===6){
  let alphabet=mix(range(5)),a=alphabet[0],b=alphabet[1],cc=alphabet[2];
  let motif=stage.step===0?(D<4?[a,b]:[a,b,cc]):stage.step===1?(pick(2)?[a,b,a,cc]:[a,a,b,cc]):(pick(2)?[a,b,cc,b]:[a,b,b,cc]);
  let pos=pick(motif.length);
  sample=range(8).map(v=>motif[(pos+v)%motif.length]);shift=stage.step<2?7:4+pick(3);
  cards=mix(alphabet.slice(0,D<=2?3:4));right=cards.indexOf(sample[shift]);
  value=motif.length
 }
}
function echo(){
 let side=min((W-32)/dim,(H-140)/rows,150),cx=W/2,cy=(H-44)/2;
 let coords=j=>[cx+(j%dim-(dim-1)/2)*side,cy+(floor(j/dim)-(rows-1)/2)*side];
 if(!recall){
  txt('按数字记路线 · 记好后点下方按钮',31);
  let a=sequence.map(coords);
  line(a.flat(),'#97bded',5);
  for(let j=1;j<a.length;j++){
   let [p,q]=a[j-1],[u,v]=a[j];
   at((p+u)/2,(q+v)/2,1,()=>path([-7,-8,8,0,-7,8],sun),Math.atan2(v-q,u-p))
  }
 }else{
  txt(lock?(mistake===-1?'星图已连接':'看看正确顺序'):('依次点亮  '+steps+' / '+sequence.length),31);
  if(steps>1)line(sequence.slice(0,steps).map(coords).flat(),mint,5)
 }
 let rr=side*.37;
 cards.forEach(j=>{
  let [x,y]=coords(j),rank=sequence.indexOf(j),mark=rank>=0&&(rank<steps||!recall||lock),bad=mistake===j;
  let ink2=bad?red:mark?(recall&&rank<steps?mint:sun):focus===j&&recall?snow:'#68a4e5';
  
  if(recall)spots[j]=[x,y,side*.99,side*.99];
  oval(x,y,rr+3,'#05163299');oval(x,y,rr,'#132c55',rr,ink2,3);
  if(mark){oval(x,y,rr*.8,ink2);label(rank+1,x,y+1,rr*.91,ink)}
  else {star(x,y,rr*.47,ink2);if(recall)label(j+1,x-rr*.75,y-rr*.77,15,snow)}
  if(focus===j&&recall)oval(x,y,rr+6,null,rr+6,snow,3)
 });
 if(recall){
  let mid=H-51;
  for(let j=0;j<sequence.length;j++)oval(W/2+(j-(sequence.length-1)/2)*22,mid,6,j<steps?mint:'#5a6596')
 }else{
  let y=H-48;
  spots[0]=[W/2,y,218,88];box(W/2-109,y-40,218,80,22,mint);
  label('记好了',W/2,y,27,ink)
 }
}
function shellPiece(n,x,y,r){
 at(x,y,r,()=>{
  const cl=['#ff9a80','#ffe699','#bbabff','#72ecdf','#f9bd57'][n];
  if(n===0){
   path([-36,-4,-31,-20,-14,-31,5,-32,23,-24,33,-14,35,-3,15,26,-13,26],cl);
   for(let x of [-23,-12,0,12,23])line([x,-19,0,22],'#c65b51',3);
   box(-13,21,26,8,3,'#ffcfbe')
  }
  if(n===1){let v=[];for(let j=0;j<10;j++){let a=j*PI/5,r=j%2?16:35;v.push(r*sin(a),-r*cos(a))}path(v,cl);oval(0,0,6,'#ee8c45')}
  if(n===2){oval(0,0,32,cl);line([22,16,26,-3,15,-18,-5,-20,-18,-9,-17,9,-4,14,8,9,8,-4,0,-6],'#6745af',6)}
  if(n===3){path([0,-34,27,-19,31,10,0,34,-31,10,-27,-19],cl);path([-22,-13,0,-23,22,-13,0,22],'#16aaab');line([-21,-13,21,-13],snow,4)}
  if(n===4){path([-35,0,-8,-21,18,-12,34,-22,29,0,34,22,15,12,-8,21],cl);oval(-15,-4,4,ink)}
 })
}
function reef(){
 const a=min((W-32)/4,114),b=min((H-188)/2,111),mid=(H-93)/2;
 txt('每 '+value+' 枚一组，补上问号处的图案',28);
 for(let j=0;j<8;j++){
  const x=W/2+(j%4-1.5)*a,y=mid+(floor(j/4)-.5)*b;
  box(x-a*.45,y-b*.43,a*.9,b*.86,14,j===shift?'#185270':'#133956',j===shift?sun:'#317c98',j===shift?3:1);
  if(j===shift&&answer===-1)label('?',x,y,40,sun);else shellPiece(sample[j],x,y,min(a,b)/96);
 }
 const step=min((W-18)/cards.length,121);
 cards.forEach((k,j)=>{
  let x=W/2+(j-(cards.length-1)/2)*step;
  board(x,H-64,step-9,94,j,answer===-1?0:j===right?1:j===answer?2:0);
  shellPiece(k,x,H-60,min(1.04*Z,(step-24)/78,1.06))
 })
}
function echoPick(j){
 if(!recall){if(j!==0)return;recall=true;right=sequence[0];focus=-1;setFrame();return}
 if(j!==sequence[steps]){mistake=j;answer=j;grade(false,1480,prepare);return}
 steps++;if(steps===sequence.length){answer=j;grade(true,740,prepare)}
 else{right=sequence[steps];if(!o.still)shine=360}
}
function ambience(){
 if(I===5){
  at(W*.88,H*.15,.75,()=>{oval(0,0,68,'#897efa42');oval(-9,-8,52,'#ccbaff26');line([-78,19,64,-32],'#fff3db5a',8)},-.3)
 }else if(I===6){
  for(let j=0;j<12;j++){let y=H-(j*43+(o.still?0:time*.012))%(H+64);oval((j*173)%W,y,3+j%6,null,3+j%6,'#8cecef55',1.4)}
  for(let side of [0,W])for(let j=1;j<4;j++){
   let t=side? -1:1;line([side,H,side+t*14*j,H-26*j,side+t*12*j,H-57*j],'#4dd7ba63',8)
  }
 }
}
function prepare(){
focus=answer=first=flash=-1;dirty=steps=0;lock=shine=0;done=null;marks=new Set();if(I>=5)bonusPrepare();
if(I===0){let n=stage.n;cards=stage.step===2?mix([0,4,...mix([1,2,3,5]).slice(0,n-2)]):mix(range(6)).slice(0,n);right=pick(n);value=cards[right]}
if(I===1){let fossils=mix(range(5)).slice(0,pairs);cards=mix(fossils.concat(fossils))}
if(I===2){
dim=D>=7?5:4;pos=(dim-1)*dim;goal=dim-1;
let safe=[pos],v=pos;
for(let d of mix([...range(dim-1).map(()=>1),...range(dim-1).map(()=>-dim)])){v+=d;safe.push(v)}
walls=new Set(mix(range(dim*dim).filter(x=>!safe.includes(x))).slice(0,min(dim===5?11:7,2+D)));
cards=range(dim*dim);marks.add(pos)
}
if(I===3){
let n=D<4?3:4,x=pick(n),dir=x===0?1:x===n-1?-1:pick(2)?1:-1;
cards=range(n);rows=2+floor(D*.62);trace=[x];for(let i=1;i<=rows;i++){if(x+dir<0||x+dir>=n)dir=-dir;x+=dir;trace.push(x)}right=x
}
if(I===4){let n=D<3?3:4,a=D<5?4:8;cards=range(n).map(()=>pick(a)*T/a);value=pick(2)?-1:1;right=pick(n);shift=(D<4?1:pick(3)+1)*PI/4}
}
function board(x,y,w,h,j,state=0){
spots[j]=[x,y,w,h];
let a=state===2?red:state===1?mint:focus===j?sun:null;
box(x-w/2,y-h/2+5,w,h,16,dark?'#091831':'#23584c65');
box(x-w/2,y-h/2,w,h,16,dark?'#142c48':snow,a|| (dark?'#587da6':'#ffffff99'),a?5:2);
if(j<9){oval(x-w/2+16,y-h/2+16,12,a||(dark?'#33577a':'#daede7'));label(j+1,x-w/2+16,y-h/2+16,15,dark&&!a?snow:ink)}
}
function food(n,x,y,z){
at(x,y,z,()=>{
if(n===0||n===4){
line([0,-16,4,-33],'#855132',5);at(12,-29,1,()=>oval(0,0,11,'#459f54',5),-.47);
oval(-9,3,17,n?'#fcad33':'#e34947',22);oval(9,3,17,n?'#fcad33':'#e34947',22);
oval(-13,-5,4,'#fff7cc',7);if(n)star(11,6,9,'#fff5b8')
}
if(n===1){
at(0,-4,1,()=>{for(let a of [-9,0,9])line([0,-6,a,-26],'#55a750',6);path([-16,-9,15,-9,8,15,-2,32,-11,18],'#ff8239');line([-13,1,-3,1],'#c96a31',3);line([5,10,9,10],'#c96a31',3)},.53)
}
if(n===2){path([-29,12,0,-25,29,12,0,27],'#3bb88a');path([-26,9,0,-25,26,9,0,21],'#ff696e');for(let i of [-1,0,1])oval(i*10,i?6:-5,2,ink,3)}
if(n===3){oval(6,-23,13,'#49ac6c',7);for(let j=0;j<3;j++)for(let i=0;i<3-j;i++){let x=(i-1+j*.5)*17,y=-10+16*j;oval(x,y,10,'#8757bc');oval(x-3,y-2,3,'#d9caf7')}}
if(n===5){path([-23,9,-21,-11,-7,-22,11,-22,21,-6,23,12,11,25,-11,25],'#d68449');oval(0,0,20,'#ffc377');for(let i of range(6))oval(13*sin(i*4),13*cos(i*4),3,'#885034')}
})
}
function bunny(){
let n=cards.length,cols=W===400&&n===4?2:n,rows=Math.ceil(n/cols),a=min(142,(W-24)/cols),h=W===400?120:110,b=H-h*rows-24,y=b*.67;
for(let i=0;i<4;i++)oval(i*W*.35,b+50,180,i%2?'#84d3ae':'#99dfb5',80);
at(W/2-52,y,min(1.23,b/220),()=>{
oval(-3,58,69,'#3f8a6644',11);
for(let i of [-1,1])at(i*31,-66,1,()=>{oval(0,0,18,snow,47);oval(0,0,10,'#ffc8bd',32)},i*.24);
oval(0,3,70,snow,56);
for(let i of [-1,1]){oval(i*25,-2,6,ink,9);oval(i*25-1,-5,2,snow);oval(i*42,12,11,'#ffb2a1',5)}
path([-6,6,0,11,6,6],'#934f4b');line([-8,15,0,12,8,15],ink,3);
if(answer===right)star(63,-32,18,sun)
});
let x=W/2+78,v=y-57;
path([x-38,v+14,x-65,v+53,x-8,v+36],snow);oval(x,v,57,snow,51);food(value,x,v,1.19);
cards.forEach((k,j)=>{let x=W/2+((j%cols)-(cols-1)/2)*a,y=b+h*(floor(j/cols)+.5);
board(x,y,a-12,h-11,j,answer===-1?0:j===right?1:j===answer?2:0);food(k,x,y+4,min(a/88,1.12*Z))})
}
function fossil(n,x,y,z){
at(x,y,z,()=>{
let t=['#255c89','#b26a38','#663b90','#cb6144','#23796c'][n];
if(n===0)at(0,0,1,()=>{line([-21,0,21,0],t,17);for(let x of [-20,20])for(let y of [-7,7])oval(x,y,9,t)},-.6);
if(n===1){oval(-2,9,19,t,14);for(let j of [-1,0,1])oval(j*17,j===0?-18:-10,7,t,11)}
if(n===2){path([-27,2,-11,-20,18,-21,29,3,19,21,-11,21],t);line([18,11,18,-11,-10,-11,-10,9,5,9,5,-2],snow,4)}
if(n===3){path([0,-30,8,-9,30,-8,13,6,19,28,0,16,-19,28,-13,6,-30,-8,-8,-9],t);oval(0,0,6,'#ffa778')}
if(n===4){oval(0,0,19,t,27);line([-16,-3,-6,4,2,-4,11,3,16,-2],snow,4)}
})
}
function island(){
txt('已配对 '+tries+' / '+pairs+'    ·    '+(dirty>=2?'相同的符号是一对':first<0?'翻开一块化石':'找它的另一半'));
let wide=W===600,cols=wide?pairs:2,a=min((W-30)/cols,178),h=min((H-85)/(wide?2:pairs),169);
cards.forEach((k,j)=>{
let x=W/2+(j%cols-(cols-1)/2)*a,y=(H+44)/2+(floor(j/cols)-(cards.length/cols-1)/2)*h;
board(x,y,a-12,h-12,j,marks.has(j)?1:j===answer||j===first?answer!==-1?2:1:0);
if(marks.has(j)||j===first||j===answer||dirty>=2)fossil(k,x,y,min(a/96,h/80,1.44*Z));
else{oval(x,y+4,29,'#f9dda2');oval(x,y+1,26,'#d8974e');label('?',x,y,32,snow)}
})
}
function near(a,b){return abs(a%dim-b%dim)+abs(floor(a/dim)-floor(b/dim))===1}
function hop(){
let queue=[goal],known=new Set(queue);
for(let j=0;j<queue.length;j++){
let v=queue[j];if(near(v,pos))return v;
for(let k of cards)if(!known.has(k)&&!walls.has(k)&&near(k,v)){queue.push(k);known.add(k)}
}
}
function port(){
let help=steps>dim*3||dirty>=2?hop():-1;
let h=H+2*Y/S,w=W+2*X/S,compact=min(H-54,W-12)*S<dim*44;
let a=(compact?min(w,h):min(H-54,W-12))/dim,v=compact?H/2:(H+41)/2;
if(!compact)txt(done?'补给已送达':shine>0?'请选择相邻的安全格':help>=0?'跟随黄色星光':'移动飞船，抵达旗帜');
else if(w-h>130){let tip=done?'已送达':shine>0?'选邻格':help>=0?'看星光':'到旗帜';[...tip].forEach((s,j)=>label(s,W/2-(w+h)/4,H/2+(j-1)*38,25,fg))}
cards.forEach(j=>{
let x=W/2+(j%dim-(dim-1)/2)*a,y=v+(floor(j/dim)-(dim-1)/2)*a,b=a*.45,glow=j===flash&&shine>0;
spots[j]=[x,y,a,a];
box(x-b,y-b,2*b,2*b,10,glow?'#903a5a':marks.has(j)?'#154b62':'#183253',glow?red:near(j,pos)&&!walls.has(j)?mint:'#4c6b9b',2);
at(x,y,b*min(1.2,Z)/36,()=>{
if(j===pos){
path([-23,19,0,-26,23,19,0,10],snow);oval(0,0,6,ink);path([-6,16,0,29,6,16],sun)
}else if(walls.has(j)){
path([-21,-12,-4,-25,13,-21,24,-4,17,18,1,24,-21,13],'#b88c7a');oval(-6,-8,8,'#936557');oval(8,7,5,'#956f62')
}else if(j===goal){
line([-12,-19,-12,21],snow,4);path([-10,-21,22,-12,-10,3],sun)
}else if(j===help)star(0,0,17,sun);
else if(marks.has(j))oval(0,0,5,mint);else if(near(j,pos))oval(0,0,3,'#c5efff')
})
})
}
function bounce(){
let a=min(121,(W-16)/cards.length),h=(H-194)/rows,x=j=>W/2+a*(j-(cards.length-1)/2),y=j=>76+h*j;
txt(rows+' 段光轨    ·    '+(answer<0?'每层横移一格，到边折返':'滑板轨迹'));
for(let j=0;j<rows;j++)for(let k=0;k<cards.length;k++)for(let v of [-1,1])if(k+v>=0&&k+v<cards.length)
line([x(k),y(j),x(k+v),y(j+1)],'#45668e',1.65);
for(let i of [0,cards.length-1])line([x(i),y(0),x(i),y(rows)],'#866cfa',5);
for(let j=0;j<=rows;j++)cards.forEach(k=>oval(x(k),y(j),5,'#c2d3ff'));
let start=trace[0],d=trace[1]-start,pts=[];
for(let j=0;j<=(answer<0?1:rows);j++)pts.push(x(trace[j]),y(j));
line(pts,mint,6);
at(x(start),y(0),1,()=>{
oval(-12,6,4,snow);oval(12,6,4,snow);box(-21,-12,42,15,7,'#faac26');box(-9,-22,18,10,4,'#fff8dc')
});
at(x(trace[1]),y(1),1,()=>path([3,0,-14,-11,-14,11],mint),Math.atan2(h,d*a));
cards.forEach((k,j)=>{
let cx=x(j),cy=H-59;
line([cx,y(rows),cx,cy-39],j===right&&answer>=0?mint:'#45668e',3);
board(cx,cy,a-6,90,j,answer<0?0:j===right?1:j===answer?2:0);
label('ABCD'[j],cx,cy,27,snow)
})
}
function signal(){
txt('旋转后仍不同的是哪一个？');
let a=W===600?229:184,b=(H-80)/2,r=min(a,b)*.345*min(Z,1.15);
cards.forEach((k,j)=>{
let row=floor(j/2),x=W/2+(j%2-(min(2,cards.length-row*2)-1)/2)*a,y=(H+41)/2+(row-.5)*b;
board(x,y,a-10,b-10,j,answer<0?0:j===right?1:j===answer?2:0);
at(x,y,r/60,()=>{
for(let t of range(8))oval(cos(t*PI/4)*51,sin(t*PI/4)*51,2.5,'#6986b2');
let off=(j===right?-1:1)*value*shift;
line([49,0,0,0,cos(off)*38,sin(off)*38],snow,5);
oval(0,0,8,snow);oval(49,0,9,mint);
at(38*cos(off),38*sin(off),1,()=>box(-8,-8,16,16,2,sun),off);
if(D>=6)star(-38,0,10,'#bb8aff')
},k)
})
}
function setFrame(){
let b=canvas.getBoundingClientRect(),r=min(2,window.devicePixelRatio||1);
if(!b.width||!b.height)return;
let w=round(b.width*r),h=round(b.height*r);
if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
W=b.width/b.height>=1.14?600:400;H=W===600?410:600;
S=min(b.width/W,b.height/H);X=(b.width-W*S)/2;Y=(b.height-H*S)/2;
c.setTransform(S*r,0,0,S*r,X*r,Y*r);c.lineJoin=c.lineCap='round';
let x=X/S,y=Y/S;
box(-x-1,-y-1,W+2*x+2,H+2*y+2,0,grad(0,H,top,bg));
for(let [u,v,k] of dawn){
let a=u*(W+2*x)-x,b=v*(H+2*y)-y+(o.still?0:2*sin(time*.001+u*6));
if(dark)star(a,b,1+3*k,'#badeff77');
else oval(a,b,2+k*6,'#ffffff4a')
}
spots=[];ambience();
[bunny,island,port,bounce,signal,echo,reef][I]();
if(lock>0&&I!==1&&I!==2&&I!==5){
let ok=answer===right;box(W/2-58,H-30,116,29,12,ok?'#126357':'#853a2c');label(ok?'答对了':'看绿色提示',W/2,H-15,17,snow)
}
}
function later(ms,fn){lock=ms;done=fn}
function grade(good,ms,callback){
if(good)hits++;
tries++;later(ms,()=>{if(tries>=total){destroy();o.onEnd({hits,tries,total});return}callback()});
o.onUpdate(hits,tries,total)
}
function choose(j){
if(dead||paused||lock||!Number.isInteger(j)||j<0||j>=cards.length)return;
focus=-1;
if(I===5)return echoPick(j);
if(I===1){
if(marks.has(j)||first===j)return;
if(first<0){first=j;return}
if(cards[first]===cards[j]){
marks.add(j);marks.add(first);first=-1;
grade(!dirty,510,()=>{dirty=0})
}else{answer=j;dirty++;later(960,()=>{first=-1;answer=-1})}
}else if(I===2){
if(!near(j,pos)||walls.has(j)){if(j!==pos){flash=j;shine=610;dirty++}return}
pos=j;marks.add(j);steps++;shine=0;
if(pos===goal)grade(!dirty,720,prepare)
}else{
answer=j;grade(j===right,I===3?1110:j===right?580:880,prepare)
}
}
function draw(now){
if(dead||paused)return;
let dt=last?min(120,max(0,now-last)):0;last=now;time+=dt;shine-=dt;
if(lock>0){lock=max(0,lock-dt);if(!lock){let fn=done;done=null;fn()}}
if(!dead&&!paused){setFrame();id=requestAnimationFrame(draw)}
}
function pause(v){
if(dead||paused===!!v)return;
paused=!!v;cancelAnimationFrame(id);last=0;
if(!paused){setFrame();id=requestAnimationFrame(draw)}
}
let style=canvas.style.touchAction;canvas.style.touchAction='none';
function destroy(){
dead=true;cancelAnimationFrame(id);for(let f of off.splice(0))f();canvas.style.touchAction=style
}
on(canvas,'pointerdown',e=>{
if(dead||paused||lock||e.button>0||!spots||e.isPrimary===false)return;
if(e.cancelable)e.preventDefault();
let b=canvas.getBoundingClientRect(),x=(e.clientX-b.left-X)/S,y=(e.clientY-b.top-Y)/S;
choose(spots.findIndex(([a,b,w,h])=>abs(x-a)<=w/2&&abs(y-b)<=h/2))
});
on(window,'keydown',ev=>{
if(dead||paused||lock||ev.repeat||ev.ctrlKey||ev.metaKey||ev.altKey)return;
let k=['ArrowUp','ArrowRight','ArrowDown','ArrowLeft'].indexOf(ev.key);
if(k>=0){
ev.preventDefault();
if(I===5&&!recall){focus=0;return}
if(I===2){let n=pos+[-dim,1,dim,-1][k];if(near(pos,n))choose(n);return}
let cols=I===5?dim:I===4?2:I===1?W===600?pairs:2:I===0&&W===400&&cards.length===4?2:cards.length;
let jump=[cols===cards.length?-1:-cols,1,cols===cards.length?1:cols,-1][k];
focus=focus<0?0:(focus+jump+cards.length)%cards.length
}else if(ev.key==='Enter'||ev.key===' '){
if(I===5&&!recall){ev.preventDefault();choose(0)}else if(focus>=0){ev.preventDefault();choose(focus)}
}else if(I!==2&&/^[1-9]$/.test(ev.key))choose(+ev.key-1)
});
prepare();setFrame();id=requestAnimationFrame(draw);o.onUpdate(0,0,total);return {pause,destroy}
}
const theaterCopy=[
 ['风向观察','精细辨认','看看圆环哪一边有缺口。','沿圆环看一圈，右边有一处断开。','示范选择「右」。正式题会改变缺口大小。'],
 ['光影条纹','对比辨认','先看一条纹路，想象手指顺着它移动。','线条从左向右延伸。','示范选择「横条」。这里用放大的粗条纹讲规则。'],
 ['云桥对齐','微小错位','从下半段竖线开始看。','把下段向上延长，看看上段落在哪边。','上段在虚线左边，示范选择「偏左」。'],
 ['信号辨认','拥挤环境辨认','先找到正中间的圆环。','忽略周围四条短线，只看中央缺口。','示范选择「下」。正式题会改变短线与圆环的间距。'],
 ['海底寻宝','视觉搜索','九格里藏着一个宝箱。','从上到下，一行一行找。','第二行最右边是宝箱。正式游戏里点它即可。'],
 ['森林萤火虫','追随游戏','看中间的萤火虫。','它向右边的停靠点飞去。','等它停住，再点它或选「右」。减动效时直接显示落点。'],
 ['星际飞行','全局定位','飞船要收集金色的星星。','把星星和周围的蓝色小球分开。','点中金星，飞船会发出一道光束。'],
 ['追光赛车','车道选择','三条车道中，哪一条有星星？','沿着右边的车道向前看。','示范选择第三条车道，让小车接住星星。'],
 ['奇妙画笔','描线连点','从亮起的 1 号点开始。','依次经过 2、3、4 号点。','回到 1 号点，画出一枚菱形。正式游戏也可以逐点轻触。'],
 ['方向侦探','方向匹配','观察上方样本圆环的开口。','下方只有一个图案也向左开口。','选第三个，两个缺口方向相同。'],
 ['兔兔点心铺','3–5 岁 · 图形配对','看看小兔想吃什么。','对照形状和叶子，找到同样的胡萝卜。','选中间那一份，点心配对完成。'],
 ['化石翻翻岛','6–8 岁 · 空间记忆','翻开第一块，记住里面的脚印。','翻到贝壳，图案不同，记住它的位置。','重新翻开脚印，再翻开右下角，找到一对。'],
 ['星港补给线','9–11 岁 · 路径规划','从左下角的飞船出发，目的地是旗帜。','每次只走一个相邻的安全格，绕开陨石。','向右、向上、向右、向上、向右、向上，顺利到港。'],
 ['光轨反弹','12–14 岁 · 轨迹预测','从上方滑板出发，每向下一层横移一格。','向右碰到边界后，向左折返。','再往左一格，落到 B 出口。'],
 ['旋转信标','15–17 岁 · 心理旋转','只能在平面内旋转，不能翻面。','把圆点转到正上方，比较方块在哪边。','只有第三枚的方块在左侧，选第三枚。'],
 ['星图回声','顺序记忆','记住三个编号在星图上的位置。','点「记好了」后，数字会隐藏。','按左上、右下、右上的顺序连接星星。'],
 ['珊瑚密码','图案推理','从左到右看上排，再看下排。','每四枚一组，对照第一组的第三枚。','问号处应当是海星，示范选择第二项。'],
 ['红蓝分视','原理图解','不同滤镜会改变两眼各自能看到的画面内容。','这里仅标出滤镜，没有分眼图像。','普通观看即可，不用戴滤镜或眼罩。'],
 ['双眼融合','原理图解','两只眼睛可以同时观察同一件物体。','大脑整合来自双眼的视觉信息。','图中的一朵花表示形成一个连贯的知觉，没有融合练习。'],
 ['立体视','原理图解','从上方看，两只眼睛的位置略有不同。','看同一棵树时，两眼的视角会有差别。','大脑能利用双眼图像的差异判断远近。此图不能测立体视。'],
 ['翻转拍调节','原理图解','翻转拍是一种装有不同度数镜片的实体器具。','切换镜片会改变看清目标所需的调节量。','屏幕图案无法模拟镜片的光学作用。实际使用需专业指导。']
];
const showGroups=[['专项辨认',0,4],['轻松热身',4,6],['经典游戏',6,10],['分龄世界',10,15],['新航线',15,17],['原理图解',17,21]];
function showInfo9(i){
 let q=buildQ9(i,2,3,0);
 return [names[i],skills[i],q.ask,i<42?'选项　'+q.choices.join('　·　'):rules[i],i<42?'选 '+q.choices[q.right]+'。'+q.explain:q.explain]
}
for(let i=17;i<46;i++)theaterCopy.push(showInfo9(i));
for(let [s,a,b] of groups9)showGroups.push([s,a+4,b+4]);
function showArt9(i,t){
 let q=buildQ9(i,2,3,0),cap=t===0?'先看看图案':t===1?'提示 · '+skills[i]:i<42?'答案 · '+q.choices[q.right]:'完成示例';
 return `<svg viewBox="0 0 640 380" class="board62" role="img" aria-label="${esc(theaterCopy[i+4][t+2])}" xmlns="http://www.w3.org/2000/svg">${R(0,0,640,380,'#16355f')}${g(20,10,1,boardArt9(i,t))}<text x="320" y="356" font-size="25" font-weight="700" text-anchor="middle" fill="${t===2?'#ffdf74':'white'}">${esc(cap)}</text></svg>`
}
function theaterFigure(i,t){
 if(i>=21)return showArt9(i-4,t);
 const night=[5,6,12,13,14,15,16].includes(i),ink='#14395b',dark='#172958',aqua='#6cefc7',teal='#047561',sun='#ffcb57',blue='#2478ce',white='#fff',fg=night?white:ink;
 const tx=(x,y,z,k=26,c=fg)=>`<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" fill="${c}" font-size="${k}" font-weight="750">${z}</text>`;
 const box=(x,y,w,h,c=white,r=14,s='none',v=3)=>`<rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}" stroke-width="${v}"/>`;
 const ball=(x,y,r,c,s,v=3)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${s||"none"}" stroke-width="${v}"/>`;
 const ln=(d,c,w=4,dash='')=>`<path d="${d}" stroke="${c}" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="${w}" stroke-dasharray="${dash}"/>`;
 const ring=(x,y,r,deg)=>g(x,y,r/64,`<path d="M61 19A64 64 0 1 1 61 -19" stroke="${ink}" stroke-width="24" fill="none"/>`,deg);
 const guide=(x,y,r=30)=>ball(x,y,r,'#ffdb6933','#e78819',5);
 const pick=(titles,answer,span=136)=>titles.map((s,k)=>{let x=320+span*(k-(titles.length-1)/2),yes=t===2&&answer===k;return box(x,334,span-12,55,yes?teal:white,14,yes?'#05654e':'#caddea')+tx(x,334,(yes?'✓ ':'')+s,25,yes?white:ink)}).join('');
 const rover=(x,y,z)=>g(x,y,z,p("M-28 29L0-37L28 29L0 17Z","#edfbff","#4979ac",2)+e(0,0,8,blue)+p("M-9 24L0 44L9 24Z",sun));
 const rock=(x,y)=>g(x,y,1,p('M-28-8L-9-28L17-20L31 8L12 25L-18 23Z','#b98c75','#ebc4a7',2)+e(-6,-7,7,'#996f64')+e(12,7,5,'#96664f'));
 const food=(x,y,n,z=1)=>g(x,y,z,n===0?e(-11,5,23,'#ec5b4f',28)+e(11,5,23,'#ec5b4f',28)+l('M-1-16L1-34','#774825',6)+g(12,-31,1,e(0,0,14,'#4f9868',7),-29):n===1?g(0,0,1,p('M-24-16H24L4 41H-5Z','#f58335','#ce5623',2)+l("M0-18L-14-39M0-18L2-44M0-18L18-34",'#3da563',7)+l('M-16-6H0M0 10H8','#b74920',4),25):rep(6,k=>e([-16,0,16,-9,9,0][k],[-10,-10,-10,6,6,22][k],11,'#8857bf'))+e(7,-26,14,'#469c76',7));
 const shell=(x,y,n,z=1)=>g(x,y,z,[p('M-32-4Q-34-29-3-30Q26-33 34-6L14 22H-13Z','#ff9984')+l('M-20-11L0 23L20-11M0-15V20','#ae4e50',4),star(0,0,1.4),p('M-34 0Q-11-30 14-10L33-22V22L14 10Q-11 30-34 0Z',aqua)+e(-15,-3,4,dark),e(0,0,29,'#b7a2ff')+l('M16 11Q4 26-13 12T-4-15T8 5L0 0','#64459d',5)][n]);
 const paw=(x,y)=>g(x,y,1,e(0,12,23,'#226b67',16)+[-1,0,1].map(k=>e(21*k,k?-10:-19,9,'#226b67',12)).join(''));
 let z='',bg=['#e5f0fa','#dfe9f4','#ecf1f5','#e3eff8','#bef1ec','#162952','#101f47','#9bd9ff','#edeeff','#dcebfd','#ffe6be','#bce8d0','#132553','#1a2147','#132542','#182956','#0f495f','#e7eef6','#e4f4ed','#cdeae1','#e7edff'][i];
 if(night)z+=rep(36,j=>spark((j*137+8)%640,(j*59+31)%360,.16+j%4*.08,'#b8edff77'));
 if(i<4){
  z+=box(320,149,504,245,'#fdfefc',30);
  if(i===0||i===3){
   let busy=i===3;
   if(busy)z+=rep(4,k=>g(320,149,1,box(0,-94,124,15,t?'#8b9cab':ink,3),k*90));
   z+=ring(320,149,busy?48:73,busy?90:0);
   if(t)z+=busy?guide(320,199,22):guide(390,149,27);
   z+=pick(['↑ 上','→ 右','↓ 下','← 左'],busy?2:1)
  }
  if(i===1){
   z+=rep(7,k=>box(320,68+k*27,254,14,t&&k===3?teal:'#557088',7));
   if(t)z+=ln('M191 149H450M428 130L450 149L428 168','#e09622',6);
   z+=pick(['横条','竖条'],0,191)
  }
  if(i===2){
   z+=box(351,205,22,88,ink,3)+box(289,93,22,88,ink,3);
   if(t)z+=ln('M351 150V43',blue,4,'8 9')+ln('M343 96H307M322 80L307 96L322 112','#e3882d',6);
   z+=pick(['偏左','偏右'],0,191)
  }
 }
 if(i===4){
  z+=p('M0 280Q157 210 329 321T640 253V378H0Z','#63c7bc');
  z+=rep(9,k=>{let x=191+129*(k%3),y=77+114*Math.floor(k/3);return box(x,y,111,100,'#ffffffc9',21,k===5&&t===2?teal:'#bce6dc',4)+g(x-34,y-34,8.5,bits(k===5?'chest':'ore'))});
  if(t===1)z+=ln('M139 26H498M138 134H501','#c76b1d',5,'11 10');
  if(t===2)z+=guide(449,191,48)
 }
 if(i===5){
  z+=rep(5,k=>e(62+k*134,387,125,k%2?'#24605b':'#214b5c',112));
  z+=rep(4,k=>ball([320,501,320,139][k],[61,185,309,185][k],37,'#f6fff51b',k===1&&t===2?sun:'#6292b5',3));
  if(t)z+=ln('M320 185H491','#f1de8d',5,'7 12');
  let x=[320,405,501][t];z+=e(x,185,61,'#ffe98433')+g(x-36,149,9,bits('fly'))
 }
 if(i===6){
  z+=g(112,87,.9,e(0,0,59,'#567ac0')+l('M-77 30Q-12 42 75-28','#ebc1a0',11),-8);
  z+=rep(3,j=>ball([216,377,504][j],[196,94,190][j],25,'#1f64b1','#74d3fb',4));
  if(t===2)z+=ln('M340 290L487 78',aqua,6);
  z+=rover(340,288,1.6)+star(487,78,1.7)+(t?guide(487,78,47):'')
 }
 if(i===7){
  z+=cloud(66,72,.8)+cloud(530,56,.6)+R(0,104,640,276,'#72c592')+p('M235 105H405L628 380H12Z','#455d77')+ln('M292 109L215 380M348 109L425 380','#edfbff',5,'18 12');
  if(t)z+=ln('M376 112L528 377','#ffe98966',38);
  let x=[320,397,467][t];
  z+=g(x,287,1,box(0,0,70,91,'#fc775c',21,'#a23932',4)+box(0,-16,54,24,'#d0f6ff',7)+box(0,22,47,11,'#ffdb65',4));
  z+=star([406,432,468][t],[163,211,277][t],1.36)+rep(3,k=>tx(125+195*k,351,k+1,25,'white'))
 }
 if(i===8){
  let pts=[[320,57],[485,186],[320,315],[155,186]];
  z+=ln('M320 57L485 186L320 315L155 186Z','#b2b9dc',5,'9 10');
  if(t)z+=ln(t===1?'M320 57L485 186L320 315':'M320 57L485 186L320 315L155 186Z','#6851c9',11);
  z+=pts.map(([x,y],k)=>ball(x,y,29,(k<=[0,2,3][t]?'#6449c1':'white'),'#6c53c6',3)+tx(x,y,k+1,25,k<=[0,2,3][t]?'white':ink)).join('');
  if(t===2)z+=guide(320,57,39)
 }
 if(i===9){
  z+=box(320,101,256,155,'white',26)+ring(320,101,51,180);
  if(t)z+=guide(269,101,19);
  z+=rep(4,k=>{let x=110+140*k;return box(x,274,118,129,t===2&&k===2?'#c4f1dd':'white',20,t===2&&k===2?teal:'#c3d7ec',4)+ring(x,267,32,[0,90,180,270][k])+tx(x,320,k+1,18)})
 }
 if(i===10){
  z+=e(141,352,430,'#94d6b5',133)+e(554,360,295,'#66b893',161)+g(227,135,1.76,animal(0));
  z+=p('M326 108L303 141L362 127Z',white)+e(393,90,82,white,67)+food(393,90,1,1.2);
  z+=rep(3,k=>box(146+174*k,278,151,134,k===1&&t===2?'#cbffe3':white,21,k===1&&t?teal:'#ebc79d',5)+food(146+174*k,278,k,1.2));
  if(t)z+=ln('M374 160L335 204','#116a55',5,'8 8')
 }
 if(i===11){
  z+=rep(6,k=>{let x=161+(k%3)*159,y=108+161*Math.floor(k/3),open=k===0||k===4&&t===1||k===5&&t===2;return box(x,y+7,140,137,'#307a69',22)+box(x,y,140,137,open?'#fffdf0':'#f5ce86',22,open&&t===2?teal:'#dcba7d',4)+(open?k===4?shell(x,y,0,1.28):paw(x,y):tx(x,y,'?',50,'#99441f'))})
 }
 if(i===12){
  z+=rep(16,k=>{let x=188+88*(k%4),y=55+88*Math.floor(k/4);return box(x,y,80,80,'#22385b',12,'#506c93',2)+([0,2,4,8,11,14].includes(k)?rock(x,y):'')});
  z+=ln('M442 78V31',white,4)+p('M443 32L483 43L443 55Z',sun);
  if(t)z+=ln(t===1?'M188 319H276V231H364':'M188 319H276V231H364V143H452V55',aqua,6,'11 9');
  z+=rover([188,364,452][t],[319,231,55][t],.78)
 }
 if(i===13){
  for(let r=0;r<4;r++)for(let h=0;h<4;h++){
    let x=110+140*h,y=49+62*r;
    if(r<3){if(h>0)z+=ln(`M${x} ${y}l-140 62`,'#445785',2);if(h<3)z+=ln(`M${x} ${y}l140 62`,'#445785',2)}
    z+=e(x,y,6,'#afbcff')
  }
  z+=ln('M110 49V235M530 49V235','#ac89ff',6)+ln(['M390 49L530 111','M390 49L530 111L390 173','M390 49L530 111L390 173L250 235'][t],aqua,7);
  z+=box([390,530,250][t],[41,103,227][t],72,22,sun)+pick(['A','B','C','D'],1,140)
 }
 if(i===14){
  z+=rep(4,k=>{
   let x=192+256*(k%2),y=k<2?97:278,c=k===2?-1:1;
   return box(x,y,222,159,'#223953',20,k===2&&t===2?aqua:'#53739b',4)+tx(x-80,y-52,k+1,22)+g(x,y,1,ln(`M0-49V0H${c*43}`,white,6)+e(0,-49,11,aqua)+box(c*43,0,21,21,sun,3),t?0:[90,180,-90,0][k])
  })
 }
 if(i===15){
  if(t!==1)z+=ln('M165 99L475 270V99',aqua,6);
  z+=rep(4,k=>{let x=k%2?475:165,y=k<2?99:270,n=[1,3,0,2][k];return ball(x,y,59,'#233665',n&&t!==1?sun:'#7197d1',5)+(n&&t!==1?tx(x,y,n,42,sun):spark(x,y,1.65,aqua))})
 }
 if(i===16){
  z+=rep(8,k=>{let x=134+k%4*124,y=k<4?66:171;return box(x,y,106,92,'#143855',16,(k===6||k===2&&t)?sun:'#4886a0',3)+(k===6&&t<2?tx(x,y,'?',39,sun):shell(x,y,[0,2,1,3][k%4],1.05))});
  z+=rep(3,k=>box(170+k*150,304,121,95,'#1c4661',17,k===1&&t===2?aqua:'#709ca9',4)+shell(170+k*150,304,[3,1,0][k]))
 }
 const eye=(x,y)=>g(x,y,1,p('M-42 0Q0-50 42 0Q0 50-42 0Z',white,ink,3)+e(0,0,17,blue)+e(0,0,9,ink)+e(5,-6,4,white));
 if(i===17){
  z+=tx(320,59,'双色滤镜示意',28)+ln('M73 137H567M85 139L46 99M555 139L594 99',ink,14);
  z+=rep(2,k=>{let x=k?435:205;return box(x,180,193,121,k?'#6eabde':'#ff917d',36,ink,12)+ln(`M${x} 246v38`,ink,3)+tx(x,313,k?'滤镜 B':'滤镜 A')})
 }
 if(i===18){
  z+=eye(100,99)+eye(100,267)+ln('M150 100L257 162M150 267L257 211M390 185H466M450 168L466 185L450 202',blue,5);
  z+=ball(321,185,68,white,teal,4)+tx(321,185,'整合',29,teal)+g(484,131,13,bits('flower'))+tx(534,281,'一个画面',22)
 }
 if(i===19){
  z+=eye(209,304)+eye(426,304)+ln('M209 281L177 138L426 281',teal,4,'9 9')+ln('M209 281L425 86L426 281',blue,4,'9 9');
  z+=g(125,37,13,bits('tree'))+g(392,15,9,bits('tree'))+tx(80,105,'近')+tx(518,58,'远')+tx(321,348,'俯视图',20)
 }
 if(i===20){
  z+=ln('M320 179V345',ink,26)+ln('M91 173H549',ink,14);
  z+=rep(4,k=>{let x=k%2?394:246,y=k<2?112:230;return ball(x,y,57,white,ink,10)+ln(`M${x-34} ${y}q4-28 28-33`,'#c4dafa',9)});
  z+=tx(105,112,'镜片组 A',22)+tx(530,230,'镜片组 B',22)+tx(211,339,'实体器具',21)
 }
 return `<svg viewBox="0 0 640 380" class="board62" role="img" aria-label="${esc(theaterCopy[i][0]+'。'+theaterCopy[i][t+2])}" xmlns="http://www.w3.org/2000/svg">${R(0,0,640,380,bg)}${z}</svg>`
}
let demoIndex=0,demoFrame=0,demoShowing=false,demoPlay=false,demoClock=0,demoPaused=false,productLoaded=false;
const demoAct=(key,label,cls='',extra='')=>`<button type="button" class="${cls}" data-perform="${key}" ${extra}>${label}</button>`;
const demoLink=i=>btn('preview:'+(i>=17?i+4:i),ic('play',16)+' 看示范','soft');
function pauseShow(hold=true){
 if(hold&&demoPlay)demoPaused=true;
 demoPlay=false;clearTimeout(demoClock);
 if(demoShowing&&$('showAuto'))$('showAuto').textContent=demoPaused?'继续连播':'从头连播'
}
function bootFamily(){
 if(productLoaded)return;
 productLoaded=true;splash();loadProduct()
}
function exitShow(){
 if(!demoShowing)return;
 pauseShow(false);demoShowing=false;demoPaused=false;
 $('show62').hidden=true;$('show62').innerHTML='';document.body.classList.remove('tour62');
 $('app').inert=false;
 if(!productLoaded){window.scrollTo(0,0);bootFamily()}
 else if(P){render();window.scrollTo(0,0)}
}
function openShow(i=0){
 if(locked()||live||!int(i,0,49))return;
 if(productLoaded){
  if(adultOK||pendingAct){adultOK=false;pendingAct=null;clearTimeout(lockTimer);page=0}
  hide()
 }
 $('app').inert=true;
 demoShowing=true;demoPaused=false;pauseShow(false);demoIndex=i;demoFrame=0;
 document.body.classList.add('tour62');
 const root=$('show62');root.hidden=false;
 const listing=showGroups.map(([name,a,b])=>`<section><h3>${name}<span>${b-a}</span></h3>${rep(b-a,k=>{
   let j=a+k;return demoAct('item-'+j,`<span>${pad(j+1)}</span><b>${theaterCopy[j][0]}</b>${ic('next',15)}`,'demoRow',`id="dRow${j}" aria-current="${j===i}"`)
  })}</section>`).join('');
 root.innerHTML=`<header class="demoHead"><div class="demoWrap"><div class="brand">${logo}<span><b>星屿飞行社</b><small>SKY ISLES　/　家庭内测</small></span></div>${demoAct('app',productLoaded?'返回游戏页面':'进入游戏首页 '+ic('next',16),'appReturn')}</div></header>
 <main class="demoWrap"><div class="demoTitle"><div><h1>玩法示范</h1><p>46 个玩法 · 4 张原理图　<span>无需遮盖，不评分，不记录</span></p></div>${demoAct('auto','从头连播','playAll','id="showAuto"')}</div>
 <div class="row wrap jump9">${[["新玩法",21],["动手解谜",46],["分龄世界",10],["专项辨认",0],["原理图解",17]].map(([s,k])=>demoAct("item-"+k,s,"soft")).join("")}</div><div class="demoStage"><article class="demoLesson"><div class="row wrap guide62"><span id="dCount"></span><h2 id="dTitle"></h2><span id="dSub"></span></div>
 <div id="dPicture"></div>
 <div class="demoSteps" aria-label="选择步骤">${rep(3,k=>demoAct('frame-'+k,(k+1)+' · '+['看图','提示','讲解'][k],'','id="dStep'+k+'"'))}</div>
 <div class="demoTalk" id="dTalk" aria-live="polite"></div>
 <div class="demoActions">${demoAct('prev',ic('map',17)+' 上一项')}${demoAct('reset','重看本项')}${demoAct('next','下一步','next62','id="dNext"')}</div>
 <p class="demoDisclaimer" id="dNote"></p></article>
 <aside class="demoSide"><div class="demoJump"><label for="dSelect">快速跳转</label><select id="dSelect">${showGroups.map(([title,a,b])=>`<optgroup label="${title}">${rep(b-a,n=>`<option value="${a+n}">${pad(a+n+1)}　${theaterCopy[a+n][0]}</option>`)}</optgroup>`).join('')}</select></div>
 <div class="demoRows" id="dRows">${listing}</div></aside></div>
 <p class="demoFoot">这是固定图解，无法测量视力或判断治疗效果。内测仅开放普通游戏。请遵守医生的屏幕使用建议，感到不适时停止观看。</p></main>`;
 $('dSelect').onchange=()=>showItem(+$('dSelect').value);
 showFrame(true);window.scrollTo(0,0)
}
function showItem(i){
 if(!demoShowing||!int(i,0,49))return;
 pauseShow(false);demoPaused=false;demoIndex=i;demoFrame=0;showFrame(true)
}
function showFrame(moveMenu=false){
 if(!demoShowing)return;
 clearTimeout(demoClock);
 const data=theaterCopy[demoIndex],d=demoIndex,t=demoFrame;
 $('dCount').textContent=pad(d+1)+' / 50';$('dTitle').textContent=data[0];$('dSub').textContent=data[1];
 $('dPicture').innerHTML=theaterFigure(d,t);$('dTalk').textContent=data[t+2];$('dSelect').value=String(d);
 $('dNote').textContent=d>=17&&d<=20?'原理图解 · 不含实际训练，观看时无需眼罩、滤镜或镜片。':d<4?'放大示意 · 不按真实视角或对比度绘制，不产生阈值。':'固定示范 · 看图即可，画面里的按钮和图案无需点击。';
 $('dNext').textContent=t<2?'下一步 →':d===49?'回到第一项':'下一项 →';
 $('showAuto').setAttribute('data-active',String(demoPlay));
 $('showAuto').textContent=demoPlay?'暂停连播':demoPaused?'继续连播':'从头连播';
 for(let k=0;k<3;k++)$('dStep'+k).setAttribute('aria-pressed',String(k===t));
 for(let k=0;k<50;k++)$('dRow'+k).setAttribute('aria-current',String(k===d));
 if(moveMenu){
  let menu=$('dRows'),item=$('dRow'+d);
  if(menu.clientHeight&&menu.scrollHeight>menu.clientHeight){
   const y=item.getBoundingClientRect().top-menu.getBoundingClientRect().top;
   if(y<24||y+item.offsetHeight>menu.clientHeight)menu.scrollTop+=y-55
  }
 }
 if(demoPlay)demoClock=setTimeout(()=>{
   if(!demoShowing||!demoPlay||document.hidden){pauseShow();return}
   if(demoFrame===2&&demoIndex===49){demoPaused=false;pauseShow(false);return}
   stepShow(1)
 },demoFrame===2?3800:3000)
}
function stepShow(n){
 let idx=demoIndex*3+demoFrame+n;if(idx<0)idx=0;if(idx>=150)idx=0;
 let now=Math.floor(idx/3),moved=now!==demoIndex;
 demoIndex=now;demoFrame=idx%3;showFrame(moved)
}
function doShow(cmd){
 if(!demoShowing)return;
 if(cmd==='app')return exitShow();
 if(cmd==='auto'){
  if(demoPlay)return pauseShow();
  if(!demoPaused){demoIndex=demoFrame=0}
  demoPlay=true;demoPaused=false;return showFrame(true)
 }
 pauseShow(false);demoPaused=false;
 if(cmd==='next')return stepShow(1);
 if(cmd==='prev')return showItem((demoIndex+49)%50);
 if(cmd==='reset')return showItem(demoIndex);
 if(/^item-\d+$/.test(cmd))return showItem(+cmd.slice(5));
 if(/^frame-[012]$/.test(cmd)){demoFrame=+cmd.slice(6);showFrame()}
}
$('show62').addEventListener('click',ev=>{
 let button=ev.target.closest('[data-perform]');if(button)doShow(button.dataset.perform)
});
window.addEventListener('blur',()=>pauseShow());
window.addEventListener('pagehide',()=>pauseShow());
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseShow()});
document.addEventListener('keydown',ev=>{
 if(!demoShowing||ev.metaKey||ev.ctrlKey||ev.altKey||ev.repeat||ev.target?.tagName==='SELECT')return;
 if(ev.key==='Escape'){pauseShow();return}
 if(ev.key==='ArrowLeft'||ev.key==='ArrowRight'){ev.preventDefault();pauseShow(false);demoPaused=false;stepShow(ev.key==='ArrowLeft'?-1:1)}
});
document.addEventListener('click',ev=>{
 let b=ev.target.closest('button[data-do]');if(!b||b.disabled)return;
 let [cmd,v]=b.dataset.do.split(':'),a=Number(v);
 if(demoShowing)return;
 if(cmd==='preview')return openShow(a);
 if(live&&!['resume','quit','pause','check','ans','walknext','stays','lost'].includes(cmd))return;
 if(['apply','edit','backup','import','del','confirmdel','cal','setcal','adjust','confirm'].includes(cmd)&&(!adultOK||page!==4))return;
 if(readonly&&!['go','back','info','privacy','device'].includes(cmd))return toast('只读模式，无法更改');
 switch(cmd){
 case 'go':if(a===1){hub='world';activeWorld=null}go(a);break;
 case 'back':dialogBack?.();break;
 case 'sound':P.sound=!P.sound;if(save()){tone();render();toast(P.sound?'音效已打开':'已静音')}break;
 case 'profiles':if(!ready())setup();else go(4);break;
 case 'setup':setup();break;
 case 'rest':rest();break;
 case 'privacy':privacy();break;
 case 'clearAll':if(adultOK&&page===4)pop('删除这个家庭的本机档案？','<div class="stack"><p>包括昵称、PIN、活动记录和奖励，删除后无法恢复。登录资格不会改变。</p>'+check('erase','我已了解，清除后无法撤销',false)+btn('erase','确认全部清除','soft bad')+btn('back','取消','btn')+'</div>');break;
 case 'erase':clearFamily();break;
 case 'enrol':if(!$('guardian')?.checked)toast('需要监护人同意后才能建档');else enterParent(()=>{page=4;edit(false)});break;
 case 'edit':edit();break;
 case 'commit':if(adultOK&&page===4)commit(a);break;
 case 'theme':P.theme=a;if(save()){render();toast(themes[a])}break;
 case 'entry':entry(a);break;
 case 'check':preflight(a);break;
 case 'ans':answer(a);break;
 case 'pause':pause();break;
 case 'resume':syncGrant().then(ok=>{if(ok)resume()});break;
 case 'quit':finish('主动结束');break;
 case 'out':if(!P.outside.includes(date()))P.outside.push(date());save();render();break;
 case 'buy':spend(a);break;
 case 'feed':spend(-1);break;
 case 'csv':if(page===3)verifyAction(csv);break;
 case 'backup':verifyAction(()=>download('SkyIsles-Family-'+date()+'.json',JSON.stringify({version:9,release:'trial',x:P}),'application/json'));break;
 case 'apply':applyPlan();break;
 case 'feedback':feedbackForm();break;
 case 'rate':if(familyAdmin()&&$('submitFB')&&int(a,1,5)){
  $('submitFB').disabled=false;$('submitFB').dataset.rating=a;
  for(const opt of document.querySelectorAll('.scoreTrial button'))opt.setAttribute('aria-pressed',String(opt===b))
 }break;
 case 'sendfeedback':sendFeedback();break;
 case 'rights':if(familyAdmin())privacy();break;
 case 'standardInfo':if(!standard()&&(familyAdmin()||locked()))standardInfo();break;
 case 'authcheck':if(locked()||familyAdmin())syncGrant().then(ok=>{
  if(!ok){if(!departing)toast('暂时无法更新，请检查连接');return}
  if(!live&&!readonly&&!demoShowing&&!pendingAct)render();
  toast(standard()?'标准版已开通':locked()?'暂未开通，请与邀请人核对编号':'已更新体验权限')
 });break;
 case 'signout':if(familyAdmin())pop('确定退出本机登录？','<div class="stack"><p>退出后原邀请码无法再次登录。请先联系邀请人申请换码，再在相同浏览器中重新登录。本机档案仍然保留。</p>'+btn('back','保持登录','btn')+btn('doLogout','确认退出','soft bad')+'</div>');break;
 case 'doLogout':if(familyAdmin())jsonTrial('/api/logout',{}).then(()=>leaveTrial('')).catch(()=>toast('退出未完成，请重试'));break;
 case 'device':deviceCheck();break;
 case 'info':info();break;
 default:guideEvents(cmd,v,a);break;
 }
});
openTrial();
document.addEventListener('keydown',ev=>{
 if(ev.key!=='Tab'||!$('overlay').firstElementChild)return;
 const focusable=[...$('overlay').querySelectorAll('button:not([disabled]),input:not([disabled]),select:not([disabled]),a[href]')].filter(n=>n.offsetParent!==null);
 const first=focusable[0],last=focusable.at(-1);if(!first)return;
 if(ev.shiftKey&&document.activeElement===first){ev.preventDefault();last.focus()}
 else if(!ev.shiftKey&&document.activeElement===last){ev.preventDefault();first.focus()}
});
})();
