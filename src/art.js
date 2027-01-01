/* Original artwork, drawn in code. Every scene is 400 units wide. */
const PAL = {
  tram:  { ink:'#10182B', mid:'#2B4379', soft:'#7C9BD1', light:'#DCE7F7', hot:'#FFB224', pop:'#F2542D' },
  whale: { ink:'#08262B', mid:'#0F5E66', soft:'#58ABA9', light:'#DDF1EC', hot:'#FFC53D', pop:'#F4683C' },
  robot: { ink:'#26190F', mid:'#8A4B22', soft:'#DE9A55', light:'#FBEBD2', hot:'#FFC21A', pop:'#3E8E4B' },
};
let uid = 0;
const rng = s => () => ((s = Math.imul(s ^ s >>> 15, 2246822519) + 0x6D2B79F5 | 0) >>> 0) / 4294967296;
const R = (x,y,w,h,f,r=0,e='') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`;
const O = (x,y,r,f,e='') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const E = (x,y,a,b,f,e='') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${e}/>`;
const P = (d,f='none',e='') => `<path d="${d}" fill="${f}" ${e}/>`;
const L = (d,c,w=3,e='') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
const G = (x,y,s,inner,rot=0,flip=1) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s*flip} ${s})">${inner}</g>`;

function frame(h, C, draw, w=400) {
  const id = 'p' + (++uid);
  const dots = (n, c, size, r) => `<pattern id="${id}${n}" width="${size}" height="${size}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="${c}"/></pattern>`;
  const T = { s:`url(#${id}s)`, m:`url(#${id}m)`, i:`url(#${id}i)`, l:`url(#${id}l)`, h:`url(#${id}h)` };
  return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>${
    dots('s',C.soft,7,2.1)+dots('m',C.mid,7,2.4)+dots('i',C.ink,6,1.9)+dots('l',C.light,8,1.7)+dots('h',C.hot,8,2.3)
  }</defs>${draw(C,T,h)}</svg>`;
}

/* ---------- shared scenery ---------- */
const moon = (x,y,r,C,T) => O(x,y,r*1.55,T.h,'opacity=".55"') + O(x,y,r,C.hot) + O(x-r*.3,y-r*.2,r*.17,'#fff','opacity=".45"') + O(x+r*.3,y+r*.3,r*.11,'#fff','opacity=".45"');
const stars = (n,h,c,seed=3) => { const r=rng(seed); let s=''; for(let i=0;i<n;i++) s+=O((r()*400).toFixed(),(r()*h).toFixed(),(r()*1.4+.6).toFixed(1),c); return s; };
const rain = (h,c,seed=5,n=70) => { const r=rng(seed); let d=''; for(let i=0;i<n;i++){const x=r()*440-10,y=r()*h,l=14+r()*26; d+=`M${x.toFixed()} ${y.toFixed()}l${(-l*.28).toFixed(1)} ${l.toFixed()}`;} return L(d,c,1.6,'opacity=".7"'); };
const burst = (x,y,r0,c,n=46,seed=9) => { const r=rng(seed); let d=''; for(let i=0;i<n;i++){const a=(i+r()*.7)/n*6.283, b=r0*(1+r()*.35), w=.012+r()*.022; d+=`M${(x+Math.cos(a)*b).toFixed()} ${(y+Math.sin(a)*b).toFixed()}L${(x+Math.cos(a-w)*900).toFixed()} ${(y+Math.sin(a-w)*900).toFixed()}L${(x+Math.cos(a+w)*900).toFixed()} ${(y+Math.sin(a+w)*900).toFixed()}Z`;} return P(d,c); };
const cloud = (x,y,s,f) => G(x,y,s,P('M-70 20C-95 20-98-10-72-14C-72-42-36-50-22-32C-8-58 36-54 40-26C66-34 88 0 66 20Z',f));
function city(y, C, seed, {lit=.25, f=C.ink, hMax=150, hMin=50, win=C.hot, w0=34}={}) {
  const r=rng(seed); let s='',x=-10;
  while(x<410){ const w=w0+r()*34, h=hMin+r()*(hMax-hMin);
    s+=R(x.toFixed(),(y-h).toFixed(),w.toFixed(),h+400,f);
    const k=r(); if(k<.3) s+=P(`M${x-3} ${y-h}L${x+w/2} ${y-h-20}L${x+w+3} ${y-h}Z`,f); else if(k<.5) s+=L(`M${x+w*.3} ${y-h}v-22M${x+w*.3-7} ${y-h-15}h14`,f,2.5); else if(k<.65) s+=R(x+w*.55,y-h-14,10,16,f);
    for(let wy=y-h+12;wy<y-12;wy+=18) for(let wx=x+7;wx<x+w-10;wx+=13) if(r()<lit) s+=R(wx.toFixed(),wy.toFixed(),6,9,win);
    x+=w+1; }
  return s;
}
const waves = (y,C,T,h) => R(0,y,400,h,C.mid)+R(0,y,400,h,T.i,0,'opacity=".35"')+[0,1,2,3,4].map(i=>L(`M${-20+i*23} ${y+18+i*i*9+i*10}q20-10 40 0t40 0t40 0M${190+i*17} ${y+10+i*i*9+i*12}q20-10 40 0t40 0t40 0`,C.light,2.5,`opacity="${.75-i*.1}"`)).join('');

/* ---------- characters ---------- */
const cat = (C,{look=0,cap=1,sad=0,sit=1}={}) => {   // origin: bottom centre, ~150 tall
  let s='';
  s+=L('M34-12C70-8 78-44 58-58',C.ink,13);
  s+=P('M-36 0C-42-44-30-74 0-76C30-74 42-44 36 0Z',C.ink);
  s+=E(-14,-2,13,7,C.ink)+E(14,-2,13,7,C.ink);
  s+=P('M-15-14C-16-44-10-56 0-56C10-56 16-44 15-14Q0-6-15-14Z',C.light);
  s+=P('M-40-98L-42-138L-18-122H18L42-138L40-98C42-74 24-62 0-62C-24-62-42-74-40-98Z',C.ink);
  s+=P('M-36-124L-34-112L-25-117ZM36-124L34-112L25-117Z',C.pop);
  const ey=-98;
  if(sad==2) s+=L(`M-25 ${ey}q8 7 16 0M9 ${ey}q8 7 16 0`,C.hot,3.5);
  else s+=E(-17,ey,9.5,sad?8:11,C.hot)+E(17,ey,9.5,sad?8:11,C.hot)+E(-17+look*4,ey+(sad?2:0),3.2,8,C.ink)+E(17+look*4,ey+(sad?2:0),3.2,8,C.ink);
  s+=P('M-5-84h10l-5 6Z',C.pop)+L('M0-78q-5 7-11 3M0-78q5 7 11 3',C.light,2);
  s+=L('M-30-82l-20-4M-30-77l-19 3M30-82l20-4M30-77l19 3',C.light,1.6);
  s+=P('M-31-66Q0-50 31-66L33-55Q0-38-33-55Z',C.pop)+P('M14-54l20 4-4 30-15-3Z',C.pop);
  if(cap) s+=P('M-33-122C-33-152 33-152 33-122Z',C.mid)+R(-36,-127,72,10,C.ink,4,`stroke="${C.soft}" stroke-width="2"`)+P('M-30-118Q0-106 30-118L24-112Q0-102-24-112Z',C.ink)+O(0,-135,6,C.hot);
  return s;
};
const face = (c,x=0,y=0,m=0,w=9) => O(x-w,y,3,c)+O(x+w,y,3,c)+L(m==1?`M${x-5} ${y+9}q5-5 10 0`:m==2?`M${x-4} ${y+8}h8`:`M${x-5} ${y+6}q5 6 10 0`,c,2.4);
const umbrella = (C,m=0) => L('M0-96V-10C0 6 20 6 20-8',C.ink,6)+P('M-62-80C-58-132 58-132 62-80Q46-92 31-80Q16-92 0-80Q-16-92-31-80Q-46-92-62-80Z',C.pop,`stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"`)+L('M-31-80Q-28-108 0-119Q28-108 31-80M0-119V-127',C.ink,2.5)+face(C.ink,0,-98,m,12);
const keyGuy = (C,m=0) => R(-6,-66,12,62,C.hot,3,`stroke="${C.ink}" stroke-width="4"`)+P('M4-26h18v9h-7v8h-11Z',C.hot,`stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"`)+O(0,-84,27,C.hot,`stroke="${C.ink}" stroke-width="4"`)+face(C.ink,0,-87,m,9);
const mitten = (C,m=0) => P('M-24 0V-46C-24-82 24-82 24-48C34-62 48-50 40-36L24-16V0Z',C.soft,`stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"`)+R(-29,-12,58,16,C.light,6,`stroke="${C.ink}" stroke-width="4"`)+face(C.ink,0,-44,m,9);
function tram(C,T,{n=4,riders='',ground=1}={}) { // origin bottom-left of body, 330 x 130
  let s='';
  s+=L('M150-140L175-178L205-140M140-178H212',C.ink,5);
  s+=R(0,-132,330,118,C.pop,20,`stroke="${C.ink}" stroke-width="6"`)+R(3,-52,324,15,C.light)+R(18,-146,294,16,C.ink,7);
  for(let i=0;i<n;i++) s+=R(78+i*59,-118,48,56,C.hot,7,`stroke="${C.ink}" stroke-width="5"`);
  s+=R(20,-118,44,98,C.light,7,`stroke="${C.ink}" stroke-width="5"`)+L('M42-116V-22',C.ink,4)+R(27,-110,10,40,C.hot,3)+R(47,-110,10,40,C.hot,3);
  s+=riders;
  s+=R(8,-20,314,14,C.ink,6)+O(70,-4,16,C.ink)+O(70,-4,6,C.soft)+O(112,-4,16,C.ink)+O(112,-4,6,C.soft)+O(222,-4,16,C.ink)+O(222,-4,6,C.soft)+O(264,-4,16,C.ink)+O(264,-4,6,C.soft);
  s+=O(322,-40,9,C.hot,`stroke="${C.ink}" stroke-width="4"`);
  s+=`<text x="262" y="-26" font-family="Dela Gothic One,sans-serif" font-size="25" fill="${C.light}">7</text>`;
  return s;
}
const keeper = (C,{lamp=1,up=0,back=0,sad=0}={}) => { // girl in a raincoat, ~150 tall
  let s='';
  s+=R(-19,-20,14,20,C.ink,4)+R(5,-20,14,20,C.ink,4);
  s+=P('M-20-92L-42-16Q0-4 42-16L20-92Z',C.hot,`stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"`)+L('M0-86V-12',C.ink,2.5)+O(6,-60,2.8,C.ink)+O(6,-40,2.8,C.ink);
  s+=P('M-37-100C-42-152 42-152 37-100C34-76-34-76-37-100Z',C.hot,`stroke="${C.ink}" stroke-width="4.5"`);
  if(!back){ s+=E(0,-103,26,22,'#FFE3CF',`stroke="${C.ink}" stroke-width="3.5"`)+P('M-25-106C-25-130 25-130 25-106Q14-118 4-114Q-8-120-25-106Z',C.ink)+E(-10,-100,3.4,4.6,C.ink)+E(10,-100,3.4,4.6,C.ink)+O(-17,-92,3.6,C.pop,'opacity=".6"')+O(17,-92,3.6,C.pop,'opacity=".6"')+(up?E(0,-90,4,5,C.pop):L(sad?'M-5-87q5-5 10 0':'M-4-90q4 4 8 0',C.ink,2.4)); }
  const hx=up?44:46, hy=up?-118:-50;
  s+=L(`M22-78L${hx-4} ${hy}`,C.ink,15)+L(`M22-78L${hx-4} ${hy}`,C.hot,9)+L('M-22-78L-40-46',C.ink,15)+L('M-22-78L-40-46',C.hot,9);
  if(lamp) s+=O(hx,hy+26,34,C.hot,'opacity=".28"')+L(`M${hx-9} ${hy+12}Q${hx} ${hy-8} ${hx+9} ${hy+12}`,C.ink,3)+R(hx-11,hy+12,22,28,'#FFF3C4',5,`stroke="${C.ink}" stroke-width="4"`)+P(`M${hx} ${hy+18}q8 10 0 17q-8-7 0-17`,C.pop);
  return s;
};
const lighthouse = (C,{lit=1,star=0}={}) => // origin bottom centre, ~270 tall
  P('M-60 6C-100 6-92-24-58-22H58C96-26 98 6 62 6Z',C.ink)
  +P('M-36-16L-24-190H24L36-16Z',C.light,`stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"`)
  +P('M-32-60L-29-102H29L32-60ZM-26-146L-24-188H24L26-146Z',C.pop)
  +P('M-9-16V-40Q0-52 9-40V-16Z',C.ink)+O(0,-124,7,C.ink)
  +R(-36,-198,72,11,C.ink,4)+R(-20,-236,40,40,lit?C.hot:C.mid,3,`stroke="${C.ink}" stroke-width="5"`)+L('M0-236V-198',C.ink,3)
  +P('M-29-234L0-264L29-234Z',C.pop,`stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"`)+O(0,-267,5,C.ink)
  +(star?P(starPath(0,-216,23,10),'#fff',`stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"`):'');
function starPath(x,y,a,b,n=5){ let d=''; for(let i=0;i<n*2;i++){const r=i%2?b:a,t=-Math.PI/2+i*Math.PI/n; d+=(i?'L':'M')+(x+Math.cos(t)*r).toFixed(1)+' '+(y+Math.sin(t)*r).toFixed(1);} return d+'Z'; }
const beam = (x,y,c,o=.35) => P(`M${x} ${y-9}L${x+420} ${y-90}V${y+50}L${x} ${y+9}Z`,c,`opacity="${o}"`);
const whale = (C,T,{happy=0}={}) => // faces left, ~300 x 120, origin centre
  P('M-150 6C-146-58-64-76 6-60C62-48 96-22 128-28C122-54 138-76 168-84C160-62 164-50 170-40C184-46 200-42 212-32C188-26 176-12 158-4C128 28 72 62-20 64C-96 66-152 50-150 6Z',C.mid,`stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"`)
  +P('M-149 14C-110 30-50 30 20 54C-40 72-142 66-149 14Z',C.light,`stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"`)
  +L('M-128 28Q-112 44-96 58M-104 30Q-88 46-70 62M-78 34Q-62 48-42 62M-50 38Q-36 48-16 59',C.ink,2.5)
  +P('M-44-64C0-74 50-50 86-34C40-36 0-40-44-64Z',T.s)
  +(happy?L('M-106-4q8-9 16 0',C.ink,4):O(-98,-4,9,C.ink)+O(-101,-7,3,'#fff'))
  +P('M-20 38C-14 70 18 92 40 88C36 66 22 46 8 36Z',C.mid,`stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"`)
  +O(-64,-36,3.5,C.soft)+O(-48,-42,2.5,C.soft)+O(-76,-26,2.5,C.soft);
const robot = (C,{eye='o',moss=0,arm=0,look=0}={}) => { // origin bottom centre, ~165 tall
  const st=`stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"`; let s='';
  s+=R(-50,-26,100,26,C.ink,13)+[-32,-11,11,32].map(x=>O(x,-13,7,C.soft)).join('');
  s+=R(-38,-88,76,64,C.soft,9,st)+R(-22,-72,30,22,C.light,4,`stroke="${C.ink}" stroke-width="3.5"`)+L('M-16-61h6l4-7 5 12 3-5h3',C.pop,2.5)+O(22,-66,5,C.pop)+O(22,-50,5,C.hot)+P('M-38-40l14-6 8 10-10 11h-12Z',C.mid,'opacity=".6"');
  s+=R(-7,-100,14,14,C.ink);
  s+=G(look*3,0,1,R(-46,-156,92,58,C.soft,15,st)+R(-36,-146,72,38,C.ink,9)+L('M0-156V-174',C.ink,5)+O(0,-178,7,C.pop,st)
    +(eye=='o'?O(-15+look*4,-127,8.5,C.hot)+O(15+look*4,-127,8.5,C.hot):eye=='-'?L('M-23-126h16M7-126h16',C.hot,5):eye=='^'?L('M-23-122l8-9 8 9M7-122l8-9 8 9',C.hot,5):L('M-22-132l13 10M-9-132l-13 10M9-132l13 10M22-132l-13 10',C.hot,4.5)));
  s+= arm==1 ? L('M-38-74L-66-52L-60-28',C.ink,11)+L('M38-74L70-100L66-128',C.ink,11)+P('M56-132a11 11 0 1 1 20 0',C.soft,st)
     : arm==2 ? L('M-38-74L-74-60L-92-28',C.ink,11)+L('M38-74L74-60L92-28',C.ink,11)
     : L('M-38-74L-62-54L-56-28',C.ink,11)+L('M38-74L62-54L56-28',C.ink,11);
  if(moss) s+=P('M-46-150C-50-166-20-170-14-158C0-168 16-164 14-152Q-16-142-46-150ZM-38-84C-30-96-6-94 0-84Q-20-74-38-84ZM50-20C40-34 20-28 22-16Q36-8 50-20Z',C.pop)+L('M-30-160q-4-16-14-18M30-90q12-10 10-22',C.pop,4)+O(-46,-180,5,C.hot)+O(41,-115,5,C.hot);
  return s;
};
const dandelion = (C,{white=0,h=70,bend=0}={}) => { let s=L(`M0 0Q${bend*.3} ${-h*.6} ${bend} ${-h}`,C.pop,5)+P('M0 0C-14-20-34-18-42-12C-30 0-14 2 0 0C14-20 32-20 40-14C30 0 12 2 0 0Z',C.pop);
  if(white){ s+=O(bend,-h,19,'#fff','opacity=".65"'); let d=''; for(let i=0;i<16;i++){const a=i/16*6.283; d+=`M${bend} ${-h}L${(bend+Math.cos(a)*19).toFixed(1)} ${(-h+Math.sin(a)*19).toFixed(1)}`; s+=O((bend+Math.cos(a)*20).toFixed(1),(-h+Math.sin(a)*20).toFixed(1),2.6,'#fff');} s+=L(d,C.ink,1.1)+O(bend,-h,5,C.mid); }
  else s+=P(starPath(bend,-h,19,13,11),C.hot,`stroke="${C.ink}" stroke-width="3"`)+O(bend,-h,6,C.soft);
  return s; };
const seeds = (C,n,seed,h) => { const r=rng(seed); let s=''; for(let i=0;i<n;i++){ s+=G((r()*400).toFixed(),(r()*h).toFixed(),(.6+r()*.8).toFixed(2),L('M0 0L0 14M0 0L-8-7M0 0L8-7M0 0L0-10M0 0L-4-9M0 0L4-9',C.ink,1.6)+O(0,15,2,C.ink),(r()*70-20).toFixed()); } return s; };
function scrap(y,C,seed,f,hMax=90){ const r=rng(seed); let s='',d=`M-10 ${y+400}V${y}`; for(let x=-10;x<=420;x+=22+r()*30) d+=`L${x.toFixed()} ${(y-r()*hMax).toFixed()}l${(8+r()*12).toFixed()} 0`; s+=P(d+`V${y+400}Z`,f); for(let i=0;i<7;i++){const x=r()*400,yy=y+10+r()*50,k=r(); s+=k<.4?O(x,yy,13,'none',`stroke="${C.ink}" stroke-width="6" stroke-dasharray="7 4"`)+O(x,yy,6,C.ink):k<.7?G(x,yy,1,R(-16,-9,32,18,C.soft,3,`stroke="${C.ink}" stroke-width="3.5"`),r()*80-40):L(`M${x} ${yy}l${20+r()*24} ${-r()*26}`,C.ink,6);} return s; }

/* ---------- panels: [height, draw] ---------- */
const S = {
 // THE LAST TRAM
 t_city:[430,(C,T,h)=>R(0,0,400,h,C.mid)+R(0,0,400,h,T.i,0,'opacity=".5"')+stars(46,200,C.light)+moon(298,98,42,C,T)+city(310,C,11,{f:'#1D2F58',hMax:190,hMin:80,lit:.06})+city(392,C,23,{hMax:150,lit:.16})+rain(h,C.light)],
 t_arrive:[380,(C,T,h)=>R(0,0,400,h,C.light)+burst(205,210,170,C.soft,54)+R(0,318,400,80,C.ink)+L('M0 332H400M0 352H400',C.soft,4)+L('M-10 128H410',C.ink,3)+G(28,316,1.04,tram(C,T,{riders:G(104,-62,.3,cat(C,{look:1}))}))+rain(h,C.mid,8,34)],
 t_ticket:[430,(C,T,h)=>R(0,0,400,h,C.hot)+R(0,0,400,h,T.s,0,'opacity=".28"')+R(38,30,324,500,C.light,22,`stroke="${C.ink}" stroke-width="9"`)+R(38,30,324,500,T.s,22,'opacity=".4"')+L('M78 52V430M322 52V430',C.ink,7)+G(200,452,1.72,cat(C,{look:1}))],
 t_umb:[400,(C,T,h)=>R(0,0,400,h,C.soft)+R(0,0,400,h,T.m)+city(330,C,31,{f:C.mid,hMax:120,lit:0})+R(0,318,400,90,C.ink)+E(200,346,130,15,C.mid)+G(200,344,1.5,umbrella(C,1),-6)+rain(h,C.light,12,90)],
 t_go:[400,(C,T,h)=>R(0,0,400,h,C.ink)+stars(40,210,C.light,7)+R(0,300,400,110,C.mid)+R(0,300,400,110,T.i,0,'opacity=".5"')+L('M0 322H400M0 346H400',C.soft,3)+G(36,308,1,tram(C,T,{riders:G(102,-62,.3,cat(C))+G(161,-60,.36,umbrella(C))}))+L('M6 180h52M-4 214h40M10 248h34',C.light,4)],
 t_in:[420,(C,T,h)=>R(0,0,400,h,C.light)+[20,148,276].map((x,i)=>R(x,46,106,122,C.ink,12)+R(x+7,53,92,108,C.mid,8)+R(x+7,53,92,108,T.i,8,'opacity=".5"')+O(x+30+i*20,86,4,C.hot)).join('')+L('M0 22H400',C.ink,5)+[60,170,290,350].map(x=>L(`M${x} 22v28`,C.ink,3)+O(x,58,9,'none',`stroke="${C.ink}" stroke-width="5"`)).join('')+R(-5,268,410,26,C.pop,6,`stroke="${C.ink}" stroke-width="5"`)+R(-5,292,410,62,C.mid,0,`stroke="${C.ink}" stroke-width="5"`)+R(0,354,400,90,C.ink)+G(84,270,1,mitten(C))+G(198,270,1.02,keyGuy(C,1))+G(318,270,.86,umbrella(C))],
 t_sky:[500,(C,T,h)=>R(0,0,400,h,C.ink)+stars(80,420,C.light,17)+moon(200,142,92,C,T)+L('M-20 420Q150 400 260 290T420 90',C.soft,5)+L('M-20 436Q160 416 272 304T430 108',C.soft,5)+G(44,412,.72,tram(C,T,{riders:G(102,-62,.3,cat(C))+G(161,-60,.36,umbrella(C))+G(220,-62,.45,keyGuy(C))}),-22)+city(510,C,41,{f:C.mid,hMax:84,hMin:24,lit:.2})],
 t_door:[430,(C,T,h)=>R(0,0,400,h,C.soft)+R(0,0,400,210,T.m,0,'opacity=".7"')+moon(82,78,26,C,T)+P('M-10 440V330C80 250 300 250 410 330V440Z',C.ink)+P('M244 274L150 440H330L288 274Z',C.hot,'opacity=".55"')+R(214,120,104,156,C.ink,6)+R(224,130,84,146,C.pop,3)+R(234,142,64,46,C.hot,4)+O(296,212,5,C.hot)+L('M266 142V188M234 165H298',C.ink,4)+G(128,298,1,keyGuy(C))],
 t_seat:[400,(C,T,h)=>R(0,0,400,h,C.ink)+R(40,40,320,196,C.mid,18,`stroke="${C.soft}" stroke-width="7"`)+city(228,{...C},51,{f:C.ink,hMax:110,hMin:30,lit:.12})+R(36,228,328,12,C.soft)+R(0,300,400,110,C.pop)+R(0,300,400,110,T.i,0,'opacity=".25"')+G(126,304,.92,cat(C,{look:-1,sad:1}).replaceAll(C.ink+'"','#1A2644"'))+G(286,302,1.05,umbrella(C))],
 t_eyes:[330,(C,T,h)=>R(0,0,400,h,C.ink)+G(200,452,3.1,cat(C,{cap:0,sad:1}))+rain(h,C.mid,15,40)],
 t_window:[460,(C,T,h)=>R(0,0,400,h,C.mid)+R(0,0,400,h,T.i,0,'opacity=".45"')+[0,1,2,3,4,5,6,7].map(i=>L(`M${i%2*40-40} ${40+i*56}h480`,C.ink,2,'opacity=".35"')).join('')+R(98,64,204,256,C.ink,8)+R(110,76,180,232,C.hot,3)+R(110,76,180,232,T.l,3,'opacity=".7"')+P('M150 308C150 240 168 226 186 220C160 206 160 158 200 156C240 158 240 206 214 220C232 226 250 240 250 308Z',C.ink)+O(200,150,17,C.ink)+L('M200 76V308M110 176H290',C.ink,5)+R(86,318,228,16,C.light,3,`stroke="${C.ink}" stroke-width="5"`)+G(96,478,.95,cat(C,{look:1,cap:0}))],
 t_hug:[430,(C,T,h)=>R(0,0,400,h,C.hot)+burst(200,240,150,'#FFD27A',40)+P('M70 440C70 300 120 262 170 250C128 226 128 140 200 136C272 140 272 226 230 250C280 262 330 300 330 440Z',C.mid,`stroke="${C.ink}" stroke-width="6"`)+O(200,128,26,C.light,`stroke="${C.ink}" stroke-width="5"`)+E(200,196,48,50,'#FFE3CF',`stroke="${C.ink}" stroke-width="5"`)+P('M152 190C152 128 248 128 248 190Q224 160 200 162Q176 160 152 190Z',C.light,`stroke="${C.ink}" stroke-width="5"`)+L('M172 200q9-9 18 0M210 200q9-9 18 0M188 222q12 11 24 0',C.ink,4.5)+G(200,432,1.12,cat(C,{cap:0,sad:2}))+L('M92 352Q130 418 196 410M308 352Q270 418 204 410',C.ink,34)+L('M92 352Q130 418 196 410M308 352Q270 418 204 410',C.soft,25)],
 // THE WHALE ABOVE THE LIGHTHOUSE
 w_sea:[460,(C,T,h)=>R(0,0,400,h,C.soft)+R(0,0,400,210,T.m,0,'opacity=".55"')+stars(30,160,C.light,4)+cloud(80,110,.9,C.light)+cloud(330,70,.6,C.light)+waves(352,C,T,120)+beam(262,148,'#FFF3C4',.75)+G(246,366,1,lighthouse(C))],
 w_clean:[400,(C,T,h)=>R(0,0,400,h,C.ink)+R(18,18,364,290,C.soft,10)+R(18,18,364,290,T.m,10,'opacity=".5"')+L('M140 18V308M262 18V308',C.ink,9)+O(292,182,104,C.hot,'opacity=".3"')+R(252,124,80,120,'#FFF3C4',16,`stroke="${C.ink}" stroke-width="7"`)+P('M292 146q26 36 0 66q-26-30 0-66',C.pop)+R(238,244,108,64,C.pop,6,`stroke="${C.ink}" stroke-width="6"`)+R(0,306,400,110,C.mid)+R(0,306,400,110,T.i,0,'opacity=".4"')+G(130,352,1.25,keeper(C,{lamp:0}))],
 w_shadow:[360,(C,T,h)=>R(0,0,400,h,C.light)+R(0,0,400,h,T.s)+G(210,110,1.22,whale(C,T).replace(/#fff/g,C.ink),4).replaceAll(C.mid,C.ink).replaceAll(C.light,C.ink)+cloud(70,176,1.1,'#fff')+cloud(330,188,1.2,'#fff')+waves(290,C,T,90)+G(206,300,.55,lighthouse(C))],
 w_look:[400,(C,T,h)=>R(0,0,400,h,C.soft)+burst(200,240,170,C.light,50,4)+R(0,346,400,60,C.ink)+L('M0 300H400M30 300V350M110 300V350M290 300V350M370 300V350',C.ink,6)+G(200,366,1.55,keeper(C,{up:1}))],
 w_eye:[430,(C,T,h)=>R(0,0,400,h,C.mid)+R(0,0,400,h,T.i,0,'opacity=".3"')+P('M-10 300C120 350 280 350 410 290V440H-10Z',C.light,`stroke="${C.ink}" stroke-width="6"`)+L('M40 330q20 50 30 110M110 346q16 46 24 100M190 350q10 46 12 90M270 344q4 46-4 90M340 326q-4 50-20 110',C.ink,4)+E(200,178,84,70,C.ink)+E(200,182,66,54,C.soft)+O(200,182,42,C.ink)+O(184,164,13,'#fff')+O(216,200,6,'#fff')+G(200,216,.16,keeper({...C,ink:C.mid}))+L('M108 110Q200 54 292 110',C.ink,7)+O(60,80,7,C.soft)+O(88,52,5,C.soft)+O(338,64,6,C.soft)],
 w_talk:[430,(C,T,h)=>R(0,0,400,h,C.light)+R(0,0,400,h,T.s,0,'opacity=".6"')+cloud(60,360,1.5,'#fff')+cloud(340,390,1.6,'#fff')+G(236,176,1.0,whale(C,T,{happy:1}))+R(-6,330,136,120,C.ink,8)+L('M-6 292H128V330M40 292V330M84 292V330',C.ink,5)+G(66,332,.82,keeper(C,{up:1}))],
 w_sing:[400,(C,T,h)=>R(0,0,400,h,C.ink)+stars(70,300,C.light,21)+moon(320,76,26,C,T)+G(118,120,.34,whale(C,T,{happy:1}).replaceAll(C.ink,'#04171A'))+G(246,176,.44,whale(C,T,{happy:1}).replaceAll(C.ink,'#04171A'))+G(96,214,.28,whale(C,T).replaceAll(C.ink,'#04171A'))+waves(330,C,T,90)+G(330,342,.55,lighthouse(C).replaceAll(C.ink,'#04171A'))],
 w_dark:[400,(C,T,h)=>R(0,0,400,h,'#051A1E')+R(0,300,400,110,C.ink)+L('M-20 322q20-10 40 0t40 0t40 0t40 0M200 352q20-10 40 0t40 0t40 0',C.mid,3)+G(200,316,1.05,lighthouse({...C,light:'#2C5055',pop:'#3A2A28',mid:'#0A2F34'},{lit:0}))+rain(h,C.mid,33,60)],
 w_cry:[390,(C,T,h)=>R(0,0,400,h,C.ink)+O(200,236,164,C.mid)+O(200,236,164,T.i,'opacity=".6"')+G(200,366,1.5,keeper(C,{lamp:0,sad:1}))+P('M183 228q-5 10 0 13q5-3 0-13M217 228q-5 10 0 13q5-3 0-13',C.light)],
 w_star:[470,(C,T,h)=>R(0,0,400,h,C.mid)+R(0,0,400,h,T.i,0,'opacity=".4"')+stars(40,300,C.light,29)+burst(92,214,58,C.hot,30,6)+G(252,170,.98,whale(C,T,{happy:1}))+O(84,212,52,C.hot,'opacity=".35"')+P(starPath(84,212,38,17),'#fff',`stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"`)+R(-6,408,180,80,C.ink,8)+L('M-6 370H172V410M50 370V410M112 370V410',C.ink,5)+G(88,410,.86,keeper(C,{lamp:0,up:1}))],
 w_end:[540,(C,T,h)=>R(0,0,400,h,C.mid)+burst(200,232,96,'#FFE08A',60,14)+R(0,0,400,h,T.l,0,'opacity=".25"')+G(84,110,.42,whale(C,T,{happy:1}))+G(322,76,.3,whale(C,T,{happy:1}),0,-1)+G(330,330,.38,whale(C,T,{happy:1}),0,-1)+waves(440,C,T,120)+G(200,456,1.05,lighthouse(C,{star:1}))+G(262,452,.42,keeper(C,{lamp:0,up:1}))],
 // ONE PERCENT
 r_scrap:[440,(C,T,h)=>R(0,0,400,h,C.light)+O(300,104,48,C.soft)+R(0,0,400,250,T.s,0,'opacity=".7"')+scrap(260,C,3,C.soft,130)+scrap(340,C,8,C.mid,100)+G(112,398,.86,robot(C,{eye:'-'}))+R(0,396,400,60,C.ink)],
 r_find:[420,(C,T,h)=>R(0,0,400,h,C.light)+burst(292,262,92,C.hot,44,5)+scrap(330,C,15,C.mid,34)+R(0,352,400,90,C.ink)+G(122,364,1.16,robot(C,{look:1}))+G(292,356,1.15,dandelion(C))],
 r_hi:[400,(C,T,h)=>R(0,0,400,h,C.soft)+R(0,0,400,h,T.m,0,'opacity=".35"')+G(178,470,1.95,robot(C,{eye:'^',arm:0}))+G(336,420,1.35,dandelion(C,{h:96,bend:-18}))],
 r_storm:[420,(C,T,h)=>R(0,0,400,h,C.mid)+R(0,0,400,h,T.i,0,'opacity=".6"')+cloud(90,70,1.5,C.ink)+cloud(300,54,1.7,C.ink)+P('M252 92L208 196H244L214 292L306 166H266L298 92Z',C.hot,`stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"`)+scrap(370,C,27,C.ink,70)+rain(h,C.light,44,80)],
 r_shield:[420,(C,T,h)=>R(0,0,400,h,C.ink)+R(0,0,400,h,T.m,0,'opacity=".5"')+E(200,372,170,26,C.mid)+G(200,378,.62,dandelion(C,{h:60}))+G(200,372,1.5,robot(C,{eye:'x',arm:2}).replace(/^.*?(?=<rect x="-38")/s,L('M-34-26L-44 0M34-26L44 0',C.soft,14)))+rain(h,C.light,51,110)+L('M70 92l-26-22M330 92l26-22M200 52V24',C.hot,6)],
 r_dawn:[420,(C,T,h)=>R(0,0,400,h,C.hot)+O(200,270,120,'#FFE9AE')+burst(200,270,135,'#FFD86A',40,2)+scrap(330,C,19,C.mid,40)+R(0,358,400,80,C.ink)+G(126,366,.98,robot(C,{eye:'^',look:1}))+G(286,362,1.2,dandelion(C,{h:92}))],
 r_white:[410,(C,T,h)=>R(0,0,400,h,C.soft)+R(0,0,400,h,T.l,0,'opacity=".8"')+R(0,356,400,80,C.ink)+G(124,366,1.16,robot(C,{look:1}))+G(302,360,1.35,dandelion(C,{white:1,h:92}))],
 r_fly:[470,(C,T,h)=>R(0,0,400,h,C.light)+R(0,0,400,h,T.s,0,'opacity=".45"')+L('M-10 150Q140 90 410 130M-10 250Q180 190 410 236',C.soft,5)+seeds(C,26,13,330)+scrap(400,C,35,C.mid,30)+R(0,420,400,80,C.ink)+G(150,428,1.1,robot(C,{arm:1,eye:'o',look:1}))+G(276,424,1,dandelion(C,{h:70,bend:16}).replace(/<path d="M[^"]*Z" fill="#FFC21A"[^>]*>/,''))],
 r_wait:[400,(C,T,h)=>R(0,0,400,h,C.mid)+R(0,0,400,h,T.i,0,'opacity=".45"')+stars(50,220,C.light,61)+O(310,86,34,C.light)+O(324,76,30,C.mid)+scrap(330,C,8,C.ink,70)+R(0,350,400,60,C.ink)+G(200,358,1.1,robot(C,{eye:'-',moss:1}))],
 r_field:[560,(C,T,h)=>{ let s=R(0,0,400,h,'#FFE9AE')+O(200,210,96,C.hot)+burst(200,210,112,'#FFD86A',44,8)+P('M-10 300Q100 250 210 286T410 268V570H-10Z','#8CBF5B')+P('M-10 360Q120 318 240 350T410 340V570H-10Z',C.pop); const r=rng(71); for(let i=0;i<38;i++){const y=300+i*3.4,x=r()*400,k=.28+(y-300)/330; s+=G(x.toFixed(),y.toFixed(),k.toFixed(2),dandelion({...C,pop:'#2C6E39'},{h:60}));} s+=G(200,486,1.15,robot(C,{eye:'^',moss:1})); for(let i=0;i<9;i++) s+=G(i*48+10+r()*10,566+r()*14,1.15,dandelion({...C,pop:'#2C6E39'},{h:70+r()*40,bend:r()*20-10})); return s; }],
};
const scene = (k,C) => frame(S[k][0], C, S[k][1]);

/* ---------- covers: 300 x 420 ---------- */
const COV = {
  tram:(C,T)=>R(0,0,300,420,C.ink)+G(-20,0,1,stars(60,300,C.light,77))+O(150,186,118,C.hot)+O(150,186,118,T.l,'opacity=".5"')+G(-10,0,1,city(330,C,83,{f:C.mid,hMax:100,hMin:30,lit:.15}))+G(150,366,1.72,cat(C,{look:0}).replace(C.ink,C.ink))+R(0,360,300,60,C.pop),
  whale:(C,T)=>R(0,0,300,420,C.soft)+R(0,0,300,300,T.m,0,'opacity=".5"')+burst(208,212,50,'#FFF3C4',36,3)+G(146,112,.76,whale(C,T,{happy:1}))+G(0,0,1,waves(350,C,T,90))+G(206,364,.72,lighthouse(C))+G(92,372,.92,keeper(C,{up:1})),
  robot:(C,T)=>R(0,0,300,420,C.hot)+R(0,0,300,420,T.s,0,'opacity=".55"')+O(150,196,112,C.light)+G(-20,0,1,scrap(330,C,8,C.mid,44))+R(0,352,300,80,C.ink)+G(122,364,1.34,robot(C,{look:1,eye:'^'}))+G(246,360,1.15,dandelion(C,{h:84})),
};
const cover = k => frame(420, PAL[k], COV[k], 300);

/* ---------- mascot ---------- */
const MC = { ink:'#17211B', body:'#FF9F1C', blush:'#F2542D', leaf:'#2F8F4E', page:'#FFF8EA' };
function mascot({book=1,wink=0}={}) { // origin centre, ~220 x 240
  const c=MC, st=`stroke="${c.ink}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"`;
  return L('M6-92Q4-112 16-124',c.ink,9)+P('M14-112C34-146 78-138 92-112C66-96 34-94 14-112Z',c.leaf,st)+L('M30-115Q54-122 76-114',c.ink,4)
   +P('M-8-98C58-112 108-58 100 6C92 72 44 104-8 100C-66 96-104 50-98-8C-92-62-56-92-8-98Z',c.body,st)
   +P('M-8 100C44 104 92 72 100 6C102-10 100-26 96-40C94 30 48 82-40 92C-30 97-20 99-8 100Z',c.blush,'opacity=".55"')
   +P('M-72-34C-62-60-44-72-26-76',"none",`stroke="#FFE0A6" stroke-width="10" stroke-linecap="round"`)
   +E(-34,-14,15,19,c.ink)+O(-29,-21,6,'#fff')+(wink?L('M20-12q14-14 28 0',c.ink,7):E(34,-14,15,19,c.ink)+O(39,-21,6,'#fff'))
   +E(-60,12,12,7,c.blush,'opacity=".7"')+E(60,12,12,7,c.blush,'opacity=".7"')
   +P('M-13 10Q0 34 13 10Z',c.ink)
   +(book?P('M0 52C-26 36-58 36-84 44V104C-58 96-26 98 0 114C26 98 58 96 84 104V44C58 36 26 36 0 52Z',c.page,st)+L('M0 52V112',c.ink,6)+R(-70,56,26,16,c.ink,2)+R(-38,56,24,32,c.body,2,`stroke="${c.ink}" stroke-width="3"`)+R(-70,77,26,12,c.leaf,2,`stroke="${c.ink}" stroke-width="3"`)+R(14,58,54,14,c.blush,2,`stroke="${c.ink}" stroke-width="3"`)+R(14,78,24,14,c.ink,2)+R(44,78,24,13,c.body,2,`stroke="${c.ink}" stroke-width="3"`)+O(-86,78,13,c.body,st)+O(86,78,13,c.body,st):'');
}
const mascotSvg = o => `<svg viewBox="-115 -150 230 275" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${mascot(o)}</svg>`;
if (typeof module !== 'undefined') module.exports = { S, PAL, scene, cover, mascot, mascotSvg, frame, burst, city, moon, cat, robot, whale, keeper, dandelion, umbrella, tram, lighthouse };
