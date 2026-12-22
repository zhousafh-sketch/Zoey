function adventure(i,D,rand){
 const W='#fffdf6',N='#183251',Y='#ffd166',C='#65efca',range=n=>Array.from({length:n},(_,j)=>j),many=(n,f)=>range(n).map(f).join(''),pick=a=>a[rand(a.length)],mix=a=>{for(let j=a.length-1;j;j--){let k=rand(j+1);[a[j],a[k]]=[a[k],a[j]]}return a},
 g=(x,y,s,b,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${b}</g>`,
 b=(x,y,w,h,c,r=12)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`,
 e=(x,y,r,c,h=r)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${c}"/>`,
 p=(d,c='none',l='none',w=3,a='')=>`<path d="${d}" fill="${c}" stroke="${l}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="${a}"/>`,
 t=(x,y,z,c=W,h=26)=>`<text x="${x}" y="${y}" font-size="${h}" font-weight="700" fill="${c}" text-anchor="middle" dominant-baseline="central">${z}</text>`,
 arrow=(x,y,r,s,c)=>g(x,y,s,p('M0-25L22-3H8V23H-8V-3H-22Z',c),90*r),
 bg=b(0,0,600,310,['#ffeecb','#ccefd0','#172a50','#142e4b','#212148'][i],0)+many(30,j=>e(j*109%600,j*43%310,j%3+1,i<2?'#ffffffb0':'#ffffff50')),
 result=(art,ask,choices,right,explain)=>({art:bg+art,ask,choices,right,explain});
 if(i===0){
  const n=D<4?2:D<7?3:4,ids=mix(range(4)).slice(0,n),r=rand(n),a=ids[r],
  pet=(k,shadow)=>{
   let c=shadow?N:[W,'#feab56','#d78e62','#8bb8e6'][k],u=shadow?c:'#ffb3ae';
   return many(2,j=>{let s=j?1:-1;
    return k===0?g(21*s,-44,1,e(0,0,14,c,39)+e(0,0,7,u,29),s*10):k===1?p(`M${s*44} 0L${s*42}-60L${s*3}-26Z`,c):k===2?e(34*s,-31,21,c)+e(34*s,-31,13,u):e(44*s,0,30,c,42)+e(44*s,0,20,u)
   })+e(0,0,47,c,41)+(k===3?b(-9,10,18,59,c,9):'')+(shadow?'':many(2,j=>e(j?19:-19,-5,5,N,8)+e(j?30:-30,8,7,u,4))+e(0,4,6,N,4)+p('M-9 14Q0 22 9 14','none',N))
  };
  return result(e(121,153,110,'#ffdaa1',126)+g(121,174,1.34,pet(a,false))+many(n,j=>{
   let x=n===3&&j===2?420:329+j%2*181,y=n===2?154:78+154*Math.floor(j/2);
   return b(x-85,y-70,170,140,W,21)+t(x-60,y-44,j+1,N)+g(x+10,y+9,.8,pet(ids[j],true))
  }),'哪个影子和左边的小伙伴一样？',range(n).map(j=>`${j+1} 号`),r,['长耳朵','尖耳朵','圆耳朵','大耳朵和长鼻子'][a]+'就是线索。')
 }
 if(i===1){
  let a=D<3?0:rand(4),z=rand(2)?1:3,h=D<7?0:2,r=(a+z+h)%4,dirs=['上','右','下','左'],act=(z===1?'右转':'左转')+(h?'再掉头':'');
  const paw=g(0,0,1,e(0,5,11,'#8a5737',8)+many(3,j=>e(9*j-9,j===1?-9:-5,4,'#8a5737',5)));
  return result(e(76,33,103,'#85d6d0',46)+e(539,301,101,'#74b999',64)+many(5,k=>e(55+k*112,60+k%2*185,9,W)+e(55+k*112,60+k%2*185,4,Y))+g(300,155,1,p('M-38 178Q21 137 0 83V0','none','#efc883',68)+g(-8,122,1,paw)+g(6,80,1,paw)+e(0,0,50,W)+arrow(0,0,0,1.45,'#247856'),a*90),
  `朝箭头方向走，${act}后朝屏幕哪边？`,dirs,r,`原本朝${dirs[a]}，${act}后朝${dirs[r]}。`)
 }
 if(i===3){
  let shapes=['圆形','方形','三角'],a=rand(3),v=rand(4)+1,u=(a+1)%3,k=(a+2)%3,m=v%4+1,n=D<4?3:4,neg=D>6,
  set=mix([[a,v],[u,v],[a,m],[k,m]].slice(0,n)),r=set.findIndex(s=>s[0]===a&&s[1]===v);
  return result(many(n,j=>{
   let [s,times]=set[j],c=[C,'#b2adff',Y][s];
   return g(300+(j-(n-1)/2)*146,149,1,b(-62,-104,124,230,'#386083',26)+b(-55,-99,110,209,N,23)+b(-28,-111,56,13,c)+[e(0,-43,29,c),b(-27,-70,54,54,c,4),p('M0-76L32-17H-32Z',c)][s]+many(times,h=>b(-38,7+h*16,76,9,W,4))+t(0,89,'ABCD'[j]))
  }),`哪艘飞船有 ${v} 道白纹，${neg?'且图案不是'+shapes[u]:'并带'+shapes[a]}？`,'ABCD'.slice(0,n).split(''),r,`${'ABCD'[r]} 有 ${v} 道白纹，标志是${shapes[a]}。`)
 }
 let bot=i===2,n=D<4?4:bot?5:6,L=276/n,k=bot?0:rand(D<6?2:4),x=rand(n),y=rand(n);
 if(!bot&&(k===2&&x===y||k===3&&x+y===n-1))x=(x+1)%n;
 const a=x+y*n,steps=[],path=[a+1];
 if(bot){
  for(let j=0;j<2+Math.floor(D*.6);j++){
   let candidates=[[x,y-1],[x+1,y],[x,y+1],[x-1,y]].map(([u,v],d)=>({u,v,d})).filter(q=>q.u>=0&&q.u<n&&q.v>=0&&q.v<n&&q.u+n*q.v!==a);
   let best=candidates.filter(q=>!path.includes(q.u+q.v*n+1));
   let q=pick(best.length?best:candidates);x=q.u;y=q.v;steps.push(q.d);path.push(x+n*y+1)
  }
 }else [x,y]=[[n-1-x,y],[x,n-1-y],[y,x],[n-1-y,n-1-x]][k];
 let answer=x+y*n,opts=mix([answer,...mix(range(n*n).filter(q=>q!==a&&q!==answer)).slice(0,D<4?2:3)]);
 let art=many(n*n,j=>{
  let h=j%n*L+24,v=Math.floor(j/n)*L+17,robot=g(h+L/2,v+L/2,.84,b(-21,-16,42,33,C,8)+b(-16,-10,32,17,N,7)+e(-7,-2,3,Y)+e(7,-2,3,Y)+p('M0-16V-23','none',C)+e(0,-23,3,Y));
  return b(h+2,v+2,L-4,L-4,j===a?bot?'#305787':Y:'#414d72',7)+(j===a&&bot?robot:t(h+L/2,v+L/2,j+1,j===a?N:W,23))
 });
 art+=bot?t(450,53,'指令顺序')+many(steps.length,j=>arrow(357+62*(j%4),120+66*Math.floor(j/4),steps[j],.82,C))+t(450,259,steps.length>4?'先上排，再下排':'从左到右',W,23):('<g opacity=".7">'+p(['M162 15V295','M22 155H302','M22 15L302 295','M22 295L302 15'][k],'none',C,3,'7 7')+'</g>')+t(450,91,'沿虚线折叠')+b(362,139,30,30,Y,6)+t(473,155,'标记格',Y)+p('M356 214H400','none',C,4,'7 7')+t(473,214,'折痕',C);
 return result(art,bot?'从机器人出发，从左到右每条指令走一格，停在哪格？':'沿虚线对折，黄色格会与哪格重合？',opts.map(v=>`${v+1} 号`),opts.indexOf(answer),bot?'路线为 '+path.join(' → '):`${a+1} 和 ${answer+1} 号格关于虚线对称。`)
}


function workshop(i,D,rand){
const seq=n=>Array.from({length:n},(_,j)=>j),mk=(n,f)=>seq(n).map(f).join(''),mix=a=>{a=a.slice();for(let j=a.length-1;j;j--){let k=rand(j+1);[a[j],a[k]]=[a[k],a[j]]}return a},
ink='#143454',w='#fff',gold='#ffcb59',mint='#61ebce',
g=(x,y,s,v)=>`<g transform="translate(${x} ${y}) scale(${s})">${v}</g>`,
b=(x,y,l,h,r,c)=>`<rect x="${x}" y="${y}" width="${l}" height="${h}" rx="${r}" fill="${c}"/>`,
e=(x,y,r,c,h=r)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${c}"/>`,
p=(d,c,s='none',l=2)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${l}" stroke-linejoin="round" stroke-linecap="round"/>`,
t=(x,y,v,s=26,c=ink)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${s}" font-weight="bold" text-anchor="middle" dominant-baseline="central">${v}</text>`,
out=(ask,choices,k,explain)=>({art:a,ask,choices,right:k,explain}),
n=D<4?3:4,r=rand(n);
let a=b(0,0,600,310,0,['#c3eadf','#e5ddff','#ffefcc','#cae9fc','#16294b'][i])+mk(11,j=>e(12+57*j,12+(j%2)*282,4+j%5,'#ffffff66'));
if(!i){
a+=p('M0 30Q100 60 214 14T511 14L600 0V68H0Z','#93ddca')+p('M0 239Q180 335 440 265T600 271V310H0Z','#81ceb6');
let m=3+Math.floor((D-1)/3),ids=mix(seq(6)).slice(0,m),lost=ids[0],names=['苹果','星星','帆船','蘑菇','月亮','小鱼'],icons=[
e(-9,5,18,'#ed5c56',22)+e(9,5,18,'#ed5c56',22)+p('M0-12Q-7-36 18-31Q18-11 0-12','#068663')+e(-13,-3,4,w,7),
p('M0-31L9-10L32-10L14 6L19 28L0 15L-19 28L-14 6L-32-10L-9-10Z',gold,'#cb771c'),
p('M-32 8H32L20 25H-19Z','#2066bb')+p('M-5 4V-31L27 4Z','#e45949')+p('M-10 4H-29L-10-21Z','#ebaf23'),
b(-12,1,24,27,8,'#ca965e')+p('M-32 7Q-26-30 0-30Q26-30 32 7Z','#e15252')+e(-15,-5,5,w)+e(4,-17,6,w)+e(19,-3,4,w),
p('M16-27A31 31 0 1 0 30 17A32 32 0 0 1 16-27','#6b58bd'),
p('M-32 0Q-13-30 12-11L31-22V22L12 11Q-13 30-32 0Z','#118eb4')+e(-17,-3,4,ink)+p('M0-7L10 1L0 8Z',gold)
];
[mix(ids),mix(ids.slice(1))].forEach((q,h)=>{
let y=h?221:89;a+=b(19,y-56,562,112,24,'#ffffffaa')+t(57,y,h?'下':'上');
a+=q.map((v,j)=>g(326+(j-(q.length-1)/2)*Math.min(123,478/m),y,1,e(0,0,38,w)+icons[v])).join('')
});
let picks=mix(ids.slice(0,n));return out('上排的哪件东西在下排不见了？',picks.map(k=>names[k]),picks.indexOf(lost),`两排都有的先配对，剩下的是${names[lost]}。`)
}
if(i===1){
a+=e(300,348,510,'#c7b6ea',141)+e(299,366,380,'#ac9ad4',110);
let h=2+Math.floor((D-1)/4),y=rand(h),s=204/h/86;
a+=mk(n,x=>{
let cx=300+(x-(n-1)/2)*130;
return b(cx-58,12,116,286,21,'#ffffff82')+t(cx,39,x+1,27,'#5a499a')+mk(h,j=>{
let face=p('M-32-7L-34-34L-15-23Q0-28 15-23L34-34L32-7Q44 31 0 31Q-44 31-32-7Z','#ffbe72','#b56837',2.2);
face+=p('M-28-25L-19-20L-28-13ZM28-25L19-20L28-13Z','#e57762')+p('M-6-20L-5-14M0-21V-13M6-20L5-14','none','#c47a36',3);
face+=mk(2,k=>{let z=k?15:-15;return y===j&&x===r&&(D<6||k)?p(`M${z-7} 1q7 7 14 0`,'none',ink,4):e(z,0,5,ink,8)+e(z-1,-3,1.7,w)});
return g(cx,66+(j+.5)*223/h,s,face+p('M-4 10H4L0 15Z','#9a493d')+p('M-9 17Q-5 21 0 15Q5 21 9 17','none','#793c27',2))
})
});
return out(D<6?'哪一列有只闭眼猫？':'哪一列有只猫只睁了一只眼？',seq(n).map(j=>`第${j+1}列`),r,`从上数第${y+1}排，找眼睛画成弧线的猫。`)
}
if(i===2){
let h=3+Math.floor((D-1)/4),m=5+Math.floor(D/3),y=rand(h),k=rand(m),rev=D>=5&&rand(2),q;
a+=b(18,18,564,286,24,'#d8b87a')+b(18,12,564,286,24,'#fffdf5')+p('M545 3H565V31L555 24L545 31Z','#ca6247');
for(let j=0;j<h;j++){
let line=mix([...'风花月日山水手云鱼木牛羊竹鸟火土大小白红雨雪石金禾田']).slice(0,m),cy=23+264/h*(j+.5);
if(j===y)q=line;
a+=b(32,cy-22,536,44,12,j%2?'#f9eccc':'#fff9e8')+e(59,cy,19,'#805631')+t(59,cy,j+1,23,w)+mk(m,x=>t(87+(x+.5)*475/m,cy,line[x],32))
}
let x=rev?m-1-k:k,choices=mix([q[x],...mix(q.filter(v=>v!==q[x])).slice(0,n-1)]);
return out(`第${y+1}行，从${rev?'右':'左'}数第${k+1}个汉字是？`,choices,choices.indexOf(q[x]),`按行号找准那一行，左起第${x+1}个字是“${q[x]}”。`)
}
if(i===3){
let m=2+Math.floor((D-1)/3),v=seq(m).map(()=>1+rand(D<4?3:D<8?4:5)),sum=v.reduce((x,y)=>x+y),k=mix([sum,...mix(seq(11).map(x=>x+sum-5).filter(z=>z>=m&&z<=5*m&&z!==sum)).slice(0,n-1)]),s=1.45-.1*(Math.max(...v)-1);
a+=mk(2,k=>g(80+440*k,56-5*k,1,e(0,0,48,w,15)+e(-7,-11,20,w)+e(17,-6,15,w)));
a+=e(300,371,509,'#6bb9cf',132);
v.forEach((h,j)=>{
let x=300+(j-(m-1)/2)*Math.min(165,535/m);
a+=e(x,262,52,'#30839988',14);
a+=mk(h,z=>g(x,252-(z+1)*36*s,s,p('M-33 0L0-16L33 0L0 16Z','#fff3af',ink)+p('M-33 0L0 16V52L-33 36Z','#ffc154',ink)+p('M33 0L0 16V52L33 36Z','#f08746',ink)))
});
return out('这些竖塔一共用了几块积木？',k.map(x=>x+' 块'),k.indexOf(sum),`每层算一块，从左往右相加，${v.join('＋')}＝${sum}。`)
}
let levels=2+Math.floor((D-1)/3),x=j=>300+135*(j-(n-1)/2),y=j=>64+171*j/levels,z=r,route=[r];
a+=mk(27,k=>e((k*181+63)%600,24+(k*269+17)%269,k%3+1,'#496d97'));
a+=g(x(z),34,.75,p('M-26-10L0-33L26-10L12-13L0 33L-12-13Z',mint)+e(0,-10,6,ink)+p('M-6-34L0-42L6-34Z',gold));
for(let j=0;j<levels;j++){
let turn=j?rand(n-1):Math.min(n-2,Math.max(0,z-rand(2))),next=u=>u===turn?u+1:u===turn+1?u-1:u;
a+=mk(n,k=>{
let d=`M${x(k)} ${y(j)}L${x(next(k))} ${y(j+1)}`;return p(d,'none','#16294b',15)+p(d,'none',w,6)
});
z=next(z);route.push(z)
}
a+=mk(levels+1,j=>mk(n,k=>e(x(k),y(j),7,!j&&k===r?gold:mint)));
let labels=seq(n).map(j=>'ABCD'[j]);a+=mk(n,k=>b(x(k)-35,250,70,45,15,'#305781')+t(x(k),272,labels[k],28,w));
return out('跟飞箭向下走，交叉处不换线。到哪站？',labels,z,`每层圆点所在列依次是 ${route.map(k=>labels[k]).join(' → ')}。`)
}


function spatial(i,D,rand){
 const ink='#193751',W='#fffcf3',Y='#ffcc55',S='#207c72',
 A=(n,f)=>Array.from({length:n},(_,k)=>f(k)).join(''),
 G=(x,y,v,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${v}</g>`,
 E=(x,y,r,c,h=r)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${c}"/>`,
 B=(x,y,w,h,c,r=12)=>`<rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" fill="${c}" rx="${r}"/>`,
 L=(d,c,w=4)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`,
 T=(x,y,s,c=ink)=>`<text x="${x}" y="${y}" fill="${c}" font-size="23" font-weight="bold" text-anchor="middle" dominant-baseline="central">${s}</text>`,
 mix=a=>{for(let j=a.length-1;j>0;j--){let k=rand(j+1);[a[k],a[j]]=[a[j],a[k]]}return a},
 all=n=>mix(Array.from({length:n},(_,k)=>k)),abc=n=>'ABCD'.slice(0,n).split(''),ans=(ask,choices,v,explain)=>({art,ask,choices,right:choices.indexOf(v),explain}),
 names=['小兔','小熊','小猫','小猪'],
 pet=k=>{let c=[W,'#bb8150','#f8bb55','#ffacaf'][k];
 return A(2,j=>{let x=j*50-25;return k===2?`<path d="M${x-14} -12l14-31 14 31" fill="${c}"/>`:E(x,-26,k?15:10,c,k?16:28)+E(x,-26,6,'#e38485',k?9:21)})+E(0,0,42,c,36)+A(2,j=>E(34*j-17,-4,4,ink,6)+E(j*54-27,8,6,'#ec9077',4))+(k===3?E(0,12,15,'#ec758a',10)+E(-6,12,2,ink,4)+E(6,12,2,ink,4):E(0,11,14,W,10)+E(0,6,5,ink,3)+L('M-6 14Q0 19 6 14',ink,2))};
 let art=B(300,155,600,310,['#dff4df','#cceffd','#ecedfe','#eff5ff','#142c52'][i],0);
 if(i===0){
 let n=D<3?2:D<7?3:4,a=all(n),c=abc(n),long=rand(2),step=61-D*4;
 art+=E(94,280,175,'#c0e6c3',98)+E(563,41,111,'#caf0c9',83)+L('M130 21V289',S,3);
 a.forEach((v,k)=>{let y=155+(k-(n-1)/2)*70,w=235+step*v;
 art+=E(76,y,22,S)+T(76,y,c[k],W)+B(130+w/2,y,w,18,'#965f3b',7)+B(145+w/2,y-3,w-54,4,'#deb185',2)+E(126+w,y,5,'#ffd398',8)+L(`M${w+70} ${y}l21 -18`,'#95582c',6)+E(w+94,y-18,15,'#409b58',8)});
 return ans('哪根树枝最'+(long?'长':'短')+'？',c,c[a.indexOf(long?n-1:0)],'左端对齐，看右端伸到了哪里。')
 }
 if(i===1){
 let n=D<4?3:4,q=all(4).slice(0,n),dir=rand(2)?1:-1,dist=D>6?1+rand(2):1,
 start=dir>0?rand(n-dist):dist+rand(n-dist),x=start+dist*dir;
 art+=E(291,322,396,'#86d2a4',141)+B(300,40,286,46,S)+T(300,40,'← 队首　　　 队尾 →',W);
 q.forEach((v,k)=>{let u=300+(k-(n-1)/2)*140;art+=E(u,191,56,'#62b998',13)+G(u,148,pet(v),1.32)+B(u,240,108,44,k===start?Y:W)+T(u,240,names[v])});
 return ans('从'+names[q[start]]+'向'+(dir===1?'后':'前')+'数'+dist+'位是谁？',mix(q.map(a=>names[a])),names[q[x]],'不算自己，向'+(dir>0?'右':'左')+'数'+dist+'位。')
 }
 if(i===2){
 let n=D<4?2:D<8?3:4,q=all(4).slice(0,n),heavy=rand(2);
 art+=B(300,34,270,45,'#564780')+T(300,34,'下沉的一边更重',W);
 all(n-1).forEach((v,k)=>{
 let d=rand(2)?1:-1;
 art+=G(300+(k-(n-2)/2)*195,189,L('M0 0V87M-39 87H39',ink,10)+L(`M-65 ${d*22}L65 ${-d*22}`,S,9)+E(0,0,10,Y)+[-1,1].map(j=>G(j*59,-j*d*20,B(0,-6,71,9,ink)+G(0,-46,pet(q[v+(j*d<0?1:0)]),.77))).join(''),n===2?1.12:n===3?.99:.92)});
 return ans('哪只小动物最'+(heavy?'重':'轻')+'？',mix(q.map(k=>names[k])),names[q[heavy?n-1:0]],'从轻到重是'+q.map(k=>names[k]).join('、')+'。')
 }
 if(i===3){
 let n=D<6?4:6,m=240/n,u=rand(n),v=rand(n),h=rand(2),r=n-1-v,c=n-1-u,
 at=(a,b)=>(b+1)+'行'+(a+1)+'列';
 art+=B(344,161,295,272,W,9)+A(n,k=>A(n,j=>B(238+m*(j+.5),43+m*(k+.5),m-2,m-2,'#d3e7fb',4))+T(220,43+m*(k+.5),k+1)+T(238+m*(k+.5),22,k+1))+L(h?'M238 163H478':'M358 43V283','#af4c21',5)+E(238+m*(u+.5),43+m*(v+.5),m*.29,S)+T(106,116,'橙线是折痕')+T(106,163,'绿点是小孔');
 return ans('对折打孔再展开，另一个孔在哪？',mix([at(u,v),at(c,v),at(u,r),at(c,r)]),h?at(u,r):at(c,v),'两孔离折痕一样远，'+(h?'列不变。':'行不变。'))
 }
 let n=D<5?3:4,sym=all(5),spot=rand(n),who=rand(n),picks=abc(n);
 const tile=k=>E(0,0,61,'#345279')+A(4,j=>{let x=j%2*48-24,y=j<2?-24:24,v=sym[(j===spot&&D>5?k:D>5?j:j+k)%5];return G(x,y,[E(0,0,13,Y),B(0,0,24,24,'#a3e6fe',5),`<path d="M0-15L16 13H-16Z" fill="#92f2ad"/>`,L('M0-13V13M-13 0H13','#feae8e',9),E(0,0,14,'#c1abff')+E(0,0,7,ink)][v])});
 art+=A(n,k=>G(105+155*(k%2),84+142*Math.floor(k/2),tile(k)+T(-68,-46,picks[k],W)))+E(468,142,104,Y)+G(468,142,tile(who),1.55)+T(468,276,'望远镜',W);
 return ans('望远镜里是哪一片星空？',picks,picks[who],'比较四个符号的形状和位置。')
}


function harbor(i,D,rand){
 const W='#fffdf5',N='#153a57',B='#2069ae',O='#df552b',Y='#ffd369',G='#107568',C='#c6eddf',A='ABCD',seq=n=>Array.from({length:n},(_,j)=>j),draw=(n,f)=>seq(n).map(f).join(''),mix=a=>{for(let j=a.length-1;j;j--){let k=rand(j+1);[a[k],a[j]]=[a[j],a[k]]}return a},
 g=(x,y,s,z,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${z}</g>`,
 e=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`,
 b=(x,y,w,h,c,r=10)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`,
 p=(d,c='none',s='none',w=4)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,
 t=(x,y,z,c=N,h=25)=>`<text x="${x}" y="${y}" font-size="${h}" font-weight="700" fill="${c}" text-anchor="middle" dominant-baseline="central">${z}</text>`,
 water=b(0,0,600,310,'#c9eaf8',0)+p('M0 219Q75 193 151 219T301 219T451 219T600 219V310H0Z','#6cc7d5')+draw(8,j=>g(5+76*j,250+j%2*28,1,p('M0 0Q12 8 25 0T50 0','none','#e5faf6',3))),
 boat=(x,y,s)=>g(x,y,s,p('M-55 4H58L36 28H-35Z',B)+p('M-6-62V-2H-49Z',W)+p('M2-54V-2H44Z',O)+p('M-2-64V6','none',N,4)+e(0,15,6,Y)),
 n=D<4?3:4,
 out=(art,ask,answer,others,explain)=>{
  let choices=mix([answer,...mix([...new Set(others)].filter(z=>z!==answer)).slice(0,n-1)]);
  return {art:water+art,ask,choices,right:choices.indexOf(answer),explain}
 };
 if(i===0){
  let h=rand(12),m=D<3?0:D<6?rand(2)*30:rand(12)*5,fmt=(a,v)=>`${a%12||12}:${String(v).padStart(2,'0')}`,answer=fmt(h,m),
  dial=e(0,0,144,N)+e(0,0,135,Y)+e(0,0,128,W)+draw(60,j=>g(0,0,1,b(-1.5,-123,3,j%5?6:11,N,1),6*j))+draw(12,j=>t(99*Math.sin(Math.PI*j/6),-99*Math.cos(Math.PI*j/6),j||12,N,24))+g(0,0,1,p('M0 7V-58','none',B,12),h*30+m/2)+g(0,0,1,p('M0 9V-85','none',O,6),6*m)+e(0,0,10,N)+e(0,0,4,Y);
  return out(g(179,155,1,dial)+b(339,37,225,121,W,22)+t(451,72,'短针看小时',B,27)+t(451,123,'长针看分钟',O,27)+boat(451,241,1.1),'港口的钟显示几点几分？',answer,[fmt(h+1,m),fmt(h+11,m),fmt(h,(m+30)%60),fmt(h,(m+5)%60)],`钟面显示 ${answer}，长针从 12 起每走一大格是 5 分钟。`)
 }
 if(i===1){
  let year=2024+rand(9),month=rand(12),days=[31,year%4?28:29,31,30,31,30,31,31,30,31,30,31],
  shift=((year-2024)*365+Math.floor((year-2024+3)/4)+days.slice(0,month).reduce((a,v)=>a+v,0))%7,
  max=days[month],delta=D<4?0:(1+rand(D<7?6:13))*(D>=7&&rand(2)?-1:1),d=1+rand(max-Math.abs(delta))+Math.max(0,-delta),target=d+delta,
  week=k=>'周'+'一二三四五六日'[(shift+k-1)%7],
  title=delta?`${d} 日的 ${Math.abs(delta)} 天${delta>0?'后':'前'}是几日？`:`${d} 日是星期几？`;
  let sheet=b(13,14,384,283,W,21)+b(22,21,366,38,N,11)+draw(7,j=>t(49+52*j,40,'一二三四五六日'[j],W,23))+draw(max,j=>{
   let a=shift+j,x=49+52*(a%7),y=80+38*Math.floor(a/7);
   return (j+1===d?b(x-22,y-17,44,34,Y):'')+t(x,y,j+1,a%7>=5?G:N,24)
  })+t(494,59,year+' 年')+t(494,122,month+1+' 月',B,42)+boat(495,241,1.1);
  return delta?out(sheet,title,target+' 日',seq(max).map(j=>j+1+' 日'),`从 ${d} 日${delta>0?'往后':'往前'}数 ${Math.abs(delta)} 格，到 ${target} 日。`):out(sheet,title,week(d),seq(7).map(j=>week(j+1)),`${d} 日所在列的表头对应${week(d)}。`)
 }
 if(i===2){
  let dirs=['北','东北','东','东南','南','西南','西','西北'],base=D<4?0:rand(4)*2,star=D<4?rand(4)*2:rand(8),opp=D>=8,k=(star+(opp?4:0))%8;
  let dial=e(0,0,146,N)+e(0,0,138,'#f6fffd')+e(0,0,95,'#d8eef2')+draw(8,j=>g(0,0,1,p('M0-88L-11-25L0-10L11-25Z',j%2?'#acdad6':j===base?O:B),45*j))+draw(4,j=>t(116*Math.sin(Math.PI*j/2),-116*Math.cos(Math.PI*j/2),dirs[(j*2-base+8)%8],j*2===base?O:N,27))+e(0,0,13,N)+g(0,0,1,g(0,-62,1,p('M0-25L7-8L25-8L11 4L15 22L0 13L-15 22L-11 4L-25-8L-7-8Z',Y,N,3)),45*((base+star)%8));
  return out(g(176,155,1,dial)+b(345,38,224,119,W,18)+t(457,74,'先找到北方',O)+t(457,121,'以圆心为准')+boat(453,241,1.1),opp?'与金星正对的方向是哪边？':'金星在圆心的哪个方向？',dirs[k],D<4?dirs.filter((_,j)=>j%2===0):dirs,`金星在${dirs[star]}方${opp?'，相反方向是'+dirs[k]+'方':''}。`)
 }
 if(i===3){
  let names=['灯塔','码头','公园','餐厅'],ids=mix(seq(4)),a=rand(4),j=(a+1+rand(3))%4,
  icon=(x,y,k)=>g(x,y,.77,[p('M-15 25L-8-18H8L15 25Z',W,N,3)+b(-13,-3,26,12,O,1)+p('M-19-18L0-33L19-18Z',O)+b(-6,-16,12,10,Y,1),boat(0,13,.51),b(-5,-9,10,36,'#925736')+e(0,-9,21,G)+e(-13,-2,13,G)+e(13,-2,13,G),e(0,0,22,W)+e(0,0,15,O)+p('M-31-22V23M-37-21V-6H-25V-21M30 23V-22L24 0H30','none',N,4)][k]),
  map=p('M0 0H340Q398 74 342 167T367 310H0Z',C)+p('M-4 169Q117 120 185 151T365 165M125-10Q208 119 137 320','none',W,15)+draw(4,k=>{let x=89+k%2*168,y=70+Math.floor(k/2)*162;return e(x,y,47,'#ffdf97')+icon(x,y,ids[k])+e(x-42,y-26,20,N)+t(x-42,y-26,A[k],W,24)})+b(384,12,205,286,'#fafafa')+draw(4,k=>e(430,51+k*69,30,'#ffdf97')+icon(430,51+k*69,k)+t(527,51+k*69,names[k]));
  return D<4?out(map,`${A[a]} 处是什么地方？`,names[ids[a]],names,`${A[a]} 处的图标与图例中的${names[ids[a]]}相同。`):D<7?out(map,`${names[ids[a]]}在哪个地点？`,A[a],A.split(''),`对照图例，${names[ids[a]]}在 ${A[a]} 处。`):out(map,`${names[ids[a]]}和${names[ids[j]]}依次对应哪两个地点？`,A[a]+'、'+A[j],seq(4).flatMap(h=>seq(4).filter(v=>v!==h).map(v=>A[h]+'、'+A[v])),`${A[a]} 对应${names[ids[a]]}，${A[j]} 对应${names[ids[j]]}。`)
 }
 let levels=mix(seq(16)).slice(0,n).map(v=>20+v*10),order=levels.slice().sort((a,b)=>a-b),diff=order[n-1]-order[0],rank=D<4?n-1:rand(2)?1:n-2;
 let chart=b(19,15,562,280,W,21)+t(300,42,'潮位记录（厘米）',N,23)+p('M50 246H550','none',N,3)+draw(n,j=>{
  let x=300+(j-(n-1)/2)*128,y=246-levels[j]*.9;
  return b(x-38,y,76,246-y,j%2?G:B,4)+t(x,y-18,levels[j])+t(x,269,A[j])
 });
 return D>=8?out(chart,'最高潮位和最低潮位相差多少厘米？',String(diff),seq(15).map(j=>String(10+j*10)),`${order[n-1]} 减 ${order[0]}，相差 ${diff} 厘米。`):out(chart,`哪次记录的潮位${rank===n-1?'最高':rank===1?'第二低':'第二高'}？`,A[levels.indexOf(order[rank])],A.slice(0,n).split(''),`从低到高为 ${order.join('、')} 厘米。`)
}


function logicLab(i,D,rand){
const N=n=>Array.from({length:n},(_,j)=>j),mk=(n,f)=>N(n).map(f).join(''),mix=v=>{let a=v.slice();for(let j=a.length-1;j>0;j--){let k=rand(j+1);[a[j],a[k]]=[a[k],a[j]]}return a},
ink='#183651',w='#fff',lime='#77f7c7',amber='#ffcc5c',blue='#2163cf',pink='#ed7f89',
g=(x,y,s,v,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${v}</g>`,
b=(x,y,l,h,r,c)=>`<rect x="${x-l/2}" y="${y-h/2}" width="${l}" height="${h}" rx="${r}" fill="${c}"/>`,
e=(x,y,r,c,h=r)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${c}"/>`,
p=(d,c,s='none',l=2)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${l}" stroke-linejoin="round" stroke-linecap="round"/>`,
t=(x,y,v,s=27,c=ink)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${s}" font-weight="bold" text-anchor="middle" dominant-baseline="central">${v}</text>`,
out=(ask,choices,k,explain)=>({art:a,ask,choices,right:k,explain}),
u=D<=3?3:4,nums=(value,max,low=1)=>mix([value,...mix(N(max-low+1).map(x=>x+low).filter(z=>z!==value)).sort((a,b)=>Math.abs(a-value)-Math.abs(b-value)).slice(0,u-1)]),
letter=j=>'ABCD'[j];
let a=b(300,155,600,310,0,['#dbf1e5','#e4edff','#1d3453','#fdf1d8','#c7e4f2'][i])+mk(12,k=>e((53*k+9)%600,10+k%2*290,4+k%3,'#ffffff55'));
if(!i){
let icons=['圆形','三角形','正方形'],target=rand(3),dot=rand(2),dual=D>4,m=D<4?3:D<8?4:5,n=1+rand(2*m-2),cards=mix(N(2*m).map(k=>k<n?[target,dual?dot:rand(2)]:dual&&k===n?[target,1-dot]:[(target+1+rand(2))%3,rand(2)]));
const shape=(x,y,j,d)=>g(x,y,1,[e(0,0,34,blue),p('M0-39L38 30H-38Z','#974049'),b(0,0,63,63,5,'#087364')][j]+(d?e(0,j===1?6:0,10,w):''));
a+=mk(2,j=>b(300,99+j*138,574,87,35,'#a6d4bf')+b(300,88+j*138,574,87,35,'#ecfff8'));
cards.forEach(([j,d],k)=>{let x=300+(k%m-(m-1)/2)*524/m,y=k<m?87:225;a+=b(x,y,99,109,17,'#8db8a5')+b(x,y-5,99,109,17,w)+shape(x,y-4,j,d)});
let q=icons[target],answers=nums(n,m*2);
return out(`${dual?dot?'有白点的':'没白点的':''}${q}有几张？`,answers.map(v=>v+' 张'),answers.indexOf(n),`先按${q}分类${dual?'，再核对白点':''}，两排合计 ${n} 张。`)
}
if(i===1){
let names=['上','右上','右','右下','下','左下','左','左上'],s=D<7?2:1,x=s*rand(8/s),y=(x+s*(1+rand(8/s-1)))%8,d=(D<4?2:D<7?2+rand(2)*2:1+rand(3))*(rand(2)?1:-1),ans=(y+d+8)%8;
let pool=N(8/s).map(j=>j*s),choices=mix([ans,...mix(pool.filter(z=>z!==ans)).slice(0,u-1)]);
const arrow=(x,y,j,c)=>g(x,y,1,p('M0-44L34-3H14V35H-14V-3H-34Z',c,ink,3)+e(0,16,6,w),j*45);
a+=mk(2,j=>{
let cy=78+154*j;
return b(300,cy,546,135,27,w)+b(165,cy,120,117,24,'#e6f2fe')+b(435,cy,120,117,24,'#e6f2fe')+t(63,cy,j?'题':'例',25)+p(`M256 ${cy}h84m-18-17l18 17-18 17`,'none','#5582b6',7)+arrow(165,cy,j?y:x,j?pink:lime)+(j?t(435,cy,'?',56):arrow(435,cy,(x+d+8)%8,lime))
});
return out('按上排相同的方向和角度旋转，问号处朝哪？',choices.map(j=>names[j]),choices.indexOf(ans),`都${d>0?'顺':'逆'}时针转 ${Math.abs(d)*45}°，下排箭头朝${names[ans]}。`)
}
if(i===2){
let shapes=['M-36-36H0V0H36V36H-36Z','M-36-36H36V36H0V0H-36Z','M-36-36H36V0H0V36H-36Z','M0-36H36V36H-36V0H0Z','M-36-36H36V-8H13V36H-13V-8H-36Z','M-36 36H36V8H13V-36H-13V8H-36Z','M-36-36H36V36H10V-8H-10V36H-36Z','M-36 36H36V-36H10V8H-10V-36H-36Z'],
pool=D<=3?[rand(4),4+rand(2),6+rand(2)]:D<=6?mix(N(4)).slice(0,2).concat([4+rand(2),6+rand(2)]):rand(2)?N(4):[4,5,6,7],ids=mix(pool),r=rand(u);
a+=b(300,94,360,148,27,'#327d79')+b(300,85,360,148,27,lime)+mk(4,k=>e(k%2?455:145,k<2?35:135,7,'#267f78'))+g(300,85,1.55,p(shapes[ids[r]],'#1d3453'));
a+=ids.map((id,j)=>g(300+(j-(u-1)/2)*132,222,1,b(0,0,113,94,18,'#344f70')+p(shapes[id],amber)+t(0,65,letter(j),24,w))).join('');
return out('不旋转、不翻面，哪块放大后刚好填满暗色缺口？',N(u).map(letter),r,`比对每个转角和凹口，${letter(r)} 的轮廓与方向完全一致。`)
}
if(i===3){
let max=D<=3?2:D<=6?3:4,vertical=D>=5&&rand(2),grid=N(3).map(()=>{let x=1+rand(max),y=1+rand(max);return [x,y,x+y]}),row=rand(3),col=D<7?2:rand(2),ans=grid[row][col],choices=nums(ans,2*max);
a+=b(300,155,495,302,25,'#f4d49a');
grid.forEach((v,j)=>v.forEach((n,k)=>{
let hidden=j===row&&k===col,x=300+((vertical?j:k)-1)*161,y=155+((vertical?k:j)-1)*98;
let dots=mk(n,h=>e(14+30*(h%4)-15*Math.min(n,4),n<=4?0:h<4?-17:17,12,k<2?blue:'#9d4d26'));
a+=g(x,y,1,b(0,0,150,87,15,hidden?ink:k===2?'#ffdfae':w)+(hidden?t(0,0,'?',44,w):dots))
}));
return out(vertical?'每列前两格的点数相加得到下格，缺几个点？':'每行前两格的点数相加得到右格，缺几个点？',choices.map(j=>j+' 个'),choices.indexOf(ans),`补齐后这${vertical?'一列':'一行'}是 ${grid[row][0]}＋${grid[row][1]}＝${grid[row][2]}。`)
}
let f=[rand(2),rand(2),rand(2)],n=D<4?3:4,k=D<7?2:3,models=mix(N(n).map(v=>f.map((x,h)=>x^(k===2?(v>>h)&1:+(h===v-1))))),r=models.findIndex(v=>v.every((x,h)=>x===f[h])),clues=[['一根天线','两根天线'],['圆耳朵','方耳朵'],['一颗扣子','两颗扣子']];
let words=clues.slice(0,k).map((list,h)=>D>=4&&(h===0||rand(2))?'不是'+list[1-f[h]]:list[f[h]]);
a+=t(300,37,words.join('　·　'),25);
models.forEach(([z,q,c],j)=>{
let x=300+(j-(n-1)/2)*145;
a+=g(x,166,1,b(0,8,134,228,25,'#ffffffaa')+mk(z+1,h=>g((h-z/2)*42,-75,1,b(0,13,6,27,3,ink)+e(0,0,9,'#da5549')))+mk(2,h=>g(h?52:-52,-21,1,q?b(0,0,19,22,2,ink):e(0,0,11,ink)))+b(0,-22,92,67,17,'#4071a5')+b(0,-23,73,42,15,ink)+e(-17,-24,6,lime)+e(17,-24,6,lime)+b(0,44,76,54,15,'#4071a5')+mk(c+1,h=>e((h-c/2)*27,44,9,amber))+t(0,99,letter(j)))
});
return out('哪台机器人同时满足全部线索？',N(n).map(letter),r,`${letter(r)} 有${f.slice(0,k).map((v,h)=>clues[h][v]).join('、')}。`)
}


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
 if(i<42){
  let fn=[adventure,workshop,spatial,harbor,logicLab][Math.floor((i-17)/5)];
  return fn((i-17)%5,d,rand)
 }
}
export function questions(i,d,seed){
 if(![i,d,seed].every(Number.isInteger)||i<17||i>41||d<1||d>10||seed<1||seed>30)throw new RangeError("Invalid task parameters");
 return Array.from({length:4+Math.floor(d/4)},(_,n)=>buildQ9(i,d,seed,n));
}
