const ORIG=[[[-0.122,-0.146],[0.122,-0.146],[0.729,-0.869],[1.0,-0.869],[1.0,-0.068],[0.856,-0.068],[0.856,-0.803],[0.482,-0.358],[0.238,-0.068],[0.14,-0.068],[0.122,-0.068],[-0.122,-0.068],[-0.14,-0.068],[-0.238,-0.068],[-0.482,-0.358],[-0.856,-0.803],[-0.856,-0.068],[-1.0,-0.068],[-1.0,-0.869],[-0.729,-0.869]],[[0.482,0.358],[0.856,0.803],[0.856,0.068],[1.0,0.068],[1.0,0.869],[0.729,0.869],[0.122,0.146],[-0.122,0.146],[-0.729,0.869],[-1.0,0.869],[-1.0,0.068],[-0.856,0.068],[-0.856,0.803],[-0.482,0.358],[-0.238,0.068],[-0.14,0.068],[-0.122,0.068],[0.122,0.068],[0.14,0.068],[0.238,0.068]]];
import * as T from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {toCreasedNormals} from 'three/addons/utils/BufferGeometryUtils.js';

const $=i=>document.getElementById(i),GH='https://github.com/MakaniMotion/mm-fan-gen2/',calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const el=(t,p={},...k)=>{const e=Object.assign(document.createElement(t),p);e.append(...k);return e};
/* Shades from the manufacturer's hex table for matte PLA (Bambu Lab PLA Matte) */
const COL=[['Ivory White','#ffffff'],['Bone White','#cbc6b8'],['Desert Tan','#e8dbb7'],['Latte Brown','#d3b7a7'],['Caramel','#ae835b'],['Terracotta','#b15533'],['Dark Brown','#7d6556'],['Dark Chocolate','#4d3324'],['Ash Gray','#9b9ea0'],['Nardo Gray','#757575'],['Charcoal','#000000'],['Dark Blue','#042f56'],['Marine Blue','#0078bf'],['Sky Blue','#56b7e6'],['Ice Blue','#a3d8e1'],['Dark Green','#68724d'],['Grass Green','#61c680'],['Apple Green','#c2e189'],['Lemon Yellow','#f7d959'],['Mandarin Orange','#f99963'],['Scarlet Red','#de4343'],['Dark Red','#bb3d43'],['Plum','#950051'],['Lilac Purple','#ae96d4'],['Sakura Pink','#e8afcf']];
const hex=n=>COL.find(c=>c[0]===n)[1],cname=h=>{const c=COL.find(c=>c[1]===h);return c?c[0]+' (Bambu PLA Matte)':'Custom colour '+h};
const PRE={Original:[['Charcoal','Charcoal']],White:[['Ivory White','Ivory White']],Studio:[['Ivory White','Charcoal']],Grey:[['Nardo Gray','Nardo Gray']]};
/* Design themes: one calm base colour, one related tone, at most a small accent.
   Per part [main part, side parts], l: logos [MM-AIR, MM-BASE], bg: stage [centre, edge] */
const TH={
'Beach':{t:'Sand with a hint of sea',bg:['#fffefa','#e6dfcf'],air:['Desert Tan','Ivory White'],base:['Desert Tan','Ivory White'],power:['Ice Blue'],tri:['Desert Tan'],conn:['Ice Blue'],l:['wave','sonne']},
'Modern':{t:'Light greys, very calm',bg:['#ffffff','#d9d9d6'],air:['Bone White','Ash Gray'],base:['Ash Gray','Bone White'],power:['Ash Gray'],tri:['Ash Gray'],conn:['Ash Gray'],l:['orig','orig']},
'Architecture':{t:'Concrete grey, brick in the details',bg:['#fcfcfb','#cfcecb'],air:['Ash Gray','Nardo Gray'],base:['Nardo Gray','Ash Gray'],power:['Nardo Gray'],tri:['Nardo Gray'],conn:['Terracotta'],l:['wabe','orig']},
'Gallery':{t:'White on white, one red line',bg:['#ffffff','#dddcd9'],air:['Ivory White','Bone White'],base:['Ivory White','Bone White'],power:['Bone White'],tri:['Bone White'],conn:['Dark Red'],l:['spirale','stern']},
'Japandi':{t:'Bone white, latte and wood',bg:['#fdfcf9','#ddd7cc'],air:['Bone White','Latte Brown'],base:['Latte Brown','Bone White'],power:['Latte Brown'],tri:['Dark Brown'],conn:['Dark Brown'],l:['wind','berg']},
'Mid-Century':{t:'Sand, caramel and teak',bg:['#fefbf5','#dfd6c6'],air:['Desert Tan','Caramel'],base:['Caramel','Dark Brown'],power:['Dark Brown'],tri:['Dark Brown'],conn:['Dark Brown'],l:['stern','sonne']},
'Sunset':{t:'Latte and warm caramel',bg:['#fffaf6','#e6d6cb'],air:['Latte Brown','Latte Brown'],base:['Caramel','Latte Brown'],power:['Caramel'],tri:['Caramel'],conn:['Caramel'],l:['sonne','berg']},
'Forest':{t:'Muted green and bark',bg:['#fbfbf7','#d5d7cb'],air:['Dark Green','Dark Green'],base:['Dark Green','Dark Brown'],power:['Dark Brown'],tri:['Dark Brown'],conn:['Dark Brown'],l:['berg','wind']},
'Harbour':{t:'Navy with grey rope',bg:['#fdfefe','#d0d5d9'],air:['Dark Blue','Dark Blue'],base:['Dark Blue','Ash Gray'],power:['Dark Blue'],tri:['Dark Blue'],conn:['Ash Gray'],l:['wave','stern']}};
const part=(t,i)=>t[i.startsWith('air')?'air':i],tones=t=>[...new Set([t.air,t.base,t.power,t.tri,t.conn].flat())];
const BANKS=[['LKOUY N2 Pro 15,000 mAh','tested in use'],['Anker Nano A1259','datasheet only, needs a guide insert'],['Xiaomi PB1033MI','datasheet only, guide insert recommended'],['Anker MagGo A1654','datasheet only'],['UGREEN PB561','datasheet only']];
const STAGES=[[33,'#2d62ff'],[66,'#18c74a'],[100,'#12c9dd'],[0,'#ff2a1c']];
const SAYS=['Make it happen','Aim higher','Fresh air','Stay cool','Chin up','Just breathe','Keep going'];
/* earlier German names in saved configurations */
const OLD=['Einfach machen','Luft nach oben','Frischer Wind','Cool bleiben','Kopf hoch','Atme durch','Weiter geht’s'];
const RENAMED={Kunst:'Gallery',Galerie:'Gallery',Architektur:'Architecture',Wald:'Forest',Hafen:'Harbour'};
const NAME=id=>id.startsWith('air')?'MM-AIR '+(+id[3]+1):{base:'MM-BASE',power:'MM-POWER',tri:'MM-TRI',conn:'Connectors'}[id];
const ZONES={air:['Housing','Side parts'],base:['Housing','Back lid']};

/* ---------- State ---------- */
const IDS=['air0','air1','air2','air3','base','power','tri','conn'];
const preset=n=>Object.fromEntries(IDS.map((id,i)=>{const p=PRE[n],q=p[(i==4?1:i)%p.length];return[id,id==='conn'?[hex(p[0][1]),hex(p[0][1])]:[hex(q[0]),hex(q[1])]]}));
const themeCol=n=>Object.fromEntries(IDS.map(i=>{const m=part(TH[n],i);return[i,[hex(m[0]),hex(m[1]||m[0])]]}));
const themeLogo=n=>({air0:TH[n].l[0],air1:TH[n].l[0],air2:TH[n].l[0],air3:TH[n].l[0],base:TH[n].l[1]});
/* own: modules with a hand-picked logo. Themes leave those logos alone. */
/* Checksums of the first, more colourful themes: an unchanged choice moves to the current version */
const V1=[2118890165,-1167529563,-1210395686,161852055,1792618204,336579811,167700831,-1100393756,-529998857],sum=t=>[...t].reduce((a,c)=>Math.imul(a,31)+c.charCodeAt(0)|0,7);
let S={night:false,theme:'Mid-Century',own:[],type:'desk',n:2,power:'bank',bank:0,sel:'air0',zone:0,pwm:0,col:themeCol('Mid-Century'),logo:themeLogo('Mid-Century')};
const okLogo=v=>typeof v==='string'&&(v in LOGO||v.startsWith('t:'));
function restore(d){try{if(!d||typeof d!=='object')return;const c={},l={};for(const i of IDS){const v=d.col?.[i];c[i]=Array.isArray(v)&&v.length===2&&v.every(x=>/^#[0-9a-f]{6}$/i.test(x))?v:S.col[i]}for(const i in S.logo){const v=d.logo?.[i],k=typeof v==='string'?OLD.indexOf(v.slice(2)):-1;l[i]=k>=0?'t:'+SAYS[k]:okLogo(v)?v:'orig'}
 let th=RENAMED[d.theme]||d.theme;if(V1.includes(sum(IDS.map(i=>c[i].join()).join()))&&th in TH)Object.assign(c,themeCol(th));
 S={night:!!d.night,theme:th&&th in TH?th:null,own:Array.isArray(d.own)?d.own.filter(i=>i in l):Object.keys(l).filter(i=>l[i]!=='orig'),type:d.type==='stand'?'stand':'desk',n:Math.min(4,Math.max(1,d.n|0||2)),power:d.power==='usb'?'usb':'bank',bank:BANKS[d.bank]?+d.bank:0,sel:IDS.includes(d.sel)?d.sel:'air0',zone:d.zone?1:0,pwm:STAGES[d.pwm]?+d.pwm:0,col:c,logo:l}}catch{}}
const save=()=>{try{localStorage.setItem('mmfan',JSON.stringify(S))}catch{}};
const hasPower=()=>S.type==='stand'||S.power==='bank';
/* Order from bottom to top; Stand as in the CAD view with MM-BASE in the middle */
const stack=()=>{const a=[...Array(S.n)].map((_,i)=>'air'+i).reverse();if(S.type==='desk')return['base',...a];const k=Math.ceil(S.n/2);return['tri',...a.slice(0,k),'base',...a.slice(k)]};
const joints=()=>{const s=stack();return s.slice(1).map((b,i)=>({a:s[i],b,long:s[i]==='base'||b==='base'}))};
const present=id=>id==='conn'||stack().includes(id)||(id==='power'&&hasPower());

/* ---------- Logos: unit circle, white on black ---------- */
const poly=(c,p)=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath()},rot=(c,n,f)=>{for(let i=0;i<n;i++){c.save();c.rotate(i*2*Math.PI/n);f(c,i);c.restore()}};
const LOGO={
orig:['Original',c=>ORIG.forEach(p=>{poly(c,p);c.fill()})],
wind:['Pinwheel',c=>rot(c,4,c=>{c.beginPath();c.moveTo(0,-.08);c.lineTo(0,-1);c.quadraticCurveTo(.75,-.85,.62,-.3);c.closePath();c.fill()})],
wave:['Breeze',c=>{c.lineWidth=.15;c.lineCap='round';for(const[y,x,r]of[[-.3,.35,.27],[.02,.62,.2],[.34,.2,.24]]){c.beginPath();c.moveTo(-.9,y);c.lineTo(x,y);y<.3?c.arc(x,y-r,r,Math.PI/2,-Math.PI*.8,true):c.arc(x,y+r,r,-Math.PI/2,Math.PI*.8);c.stroke()}}],
berg:['Peaks',c=>{poly(c,[[-1,.6],[-.3,-.6],[.02,-.05],[.3,-.4],[1,.6]]);c.fill();c.globalCompositeOperation='destination-out';poly(c,[[-.47,-.3],[-.3,-.17],[-.18,-.32],[-.06,-.19],[-.3,-.6]]);c.lineWidth=.06;c.stroke();c.globalCompositeOperation='source-over'}],
blitz:['Bolt',c=>{poly(c,[[.2,-1],[-.6,.15],[-.08,.15],[-.25,1],[.6,-.25],[.08,-.25]]);c.fill()}],
herz:['Heart',c=>{c.beginPath();c.moveTo(0,.85);c.bezierCurveTo(-1.5,-.15,-.65,-1.15,0,-.4);c.bezierCurveTo(.65,-1.15,1.5,-.15,0,.85);c.fill()}],
stern:['Star',c=>{poly(c,[...Array(10)].map((_,i)=>{const r=i%2?.42:1,a=i*Math.PI/5;return[r*Math.sin(a),-r*Math.cos(a)]}));c.fill()}],
sonne:['Sun',c=>{c.beginPath();c.arc(0,0,.42,0,7);c.fill();c.lineWidth=.14;c.lineCap='round';rot(c,8,c=>{c.beginPath();c.moveTo(0,-.65);c.lineTo(0,-.92);c.stroke()})}],
flocke:['Flake',c=>{c.lineWidth=.1;c.lineCap='round';rot(c,6,c=>{c.beginPath();c.moveTo(0,0);c.lineTo(0,-.95);c.moveTo(-.24,-.84);c.lineTo(0,-.6);c.lineTo(.24,-.84);c.moveTo(-.2,-.55);c.lineTo(0,-.35);c.lineTo(.2,-.55);c.stroke()})}],
wabe:['Honeycomb',c=>{c.lineWidth=.09;const h=(x,y)=>{poly(c,[...Array(6)].map((_,i)=>[x+.33*Math.sin(i*Math.PI/3),y+.33*Math.cos(i*Math.PI/3)]));c.stroke()};h(0,0);for(let i=0;i<6;i++)h(.64*Math.cos(i*Math.PI/3),.64*Math.sin(i*Math.PI/3))}],
spirale:['Spiral',c=>{c.lineWidth=.13;c.lineCap='round';c.beginPath();for(let a=0;a<17.5;a+=.1){const r=a/18.5;c.lineTo(r*Math.cos(a),r*Math.sin(a))}c.stroke()}],
leer:['None',()=>{}]};
function text(c,t){const w=t.trim().split(/\s+/).filter(Boolean),L=[];const goal=Math.max(5,...w.map(x=>x.length),Math.ceil(Math.sqrt(t.length*2.2)));for(const x of w)L.length&&(L.at(-1)+' '+x).length<=goal?L[L.length-1]+=' '+x:L.push(x);if(!L.length)return;
 c.textAlign='center';c.textBaseline='middle';c.font='800 100px Archivo,system-ui,sans-serif';const m=L.map(x=>c.measureText(x).width/100);let f=.95;const lh=1.04;for(;f>.1;f-=.02)if(L.every((_,i)=>{const y=(Math.abs(i-(L.length-1)/2)+.42)*f*lh;return Math.hypot(m[i]*f/2,y)<=1}))break;
 c.save();c.scale(f/100,f/100);L.forEach((x,i)=>c.fillText(x,0,(i-(L.length-1)/2)*lh*100+5));c.restore()}
function paint(cv,logo,scale){const c=cv.getContext('2d'),s=cv.width;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,s,s);c.setTransform(s*scale,0,0,s*scale,s/2,s/2);c.fillStyle=c.strokeStyle='#f4f4f0';c.lineJoin='round';logo.startsWith('t:')?text(c,logo.slice(2)):LOGO[logo][1](c);c.globalCompositeOperation='destination-over';c.setTransform(1,0,0,1,0,0);c.fillStyle='#0c0d0d';c.fillRect(0,0,s,s);c.globalCompositeOperation='source-over'}

try{restore(JSON.parse(localStorage.getItem('mmfan')))}catch{}

/* ---------- Interface ---------- */
/* Every state of the fan repository has its own data folder, listed in data/releases.json (newest first). */
let REL={name:'',ref:'main',dir:'data/main/'},parts={},BOM=[],PR=null,scene3=null;
const btn=(t,on,f,...k)=>{const b=el('button',{type:'button',onclick:f},...k,t);if(on!==null)b.setAttribute('aria-pressed',on);return b};
const dots=a=>el('span',{className:'dots'},...a.map(h=>{const i=el('i');i.style.background=h;return i}));
const seg=(id,o,cur,f)=>$(id).replaceChildren(...o.map(([v,t])=>btn(t,v===cur,()=>f(v))));
function set(p,shape,o){Object.assign(S,p);if(!present(S.sel))S.sel='air0';save();ui();scene3?.update(shape,o)}
const zones=()=>ZONES[S.sel.startsWith('air')?'air':S.sel];
function setCol(h){const z=zones()?S.zone:0;const c=[...S.col[S.sel]];c[z]=h;if(!zones())c[1]=h;S.col={...S.col,[S.sel]:c};set({})}
const logoId=()=>S.sel in S.logo?S.sel:null;
function setLogo(v){const i=logoId()||'air0';set({sel:i,own:[...new Set([...S.own,i])],logo:{...S.logo,[i]:v}});scene3?.focus(i)}
const pick=id=>{set({sel:id});scene3?.focus(id)};
/* small tower drawing for the design cards */
const NS='http://www.w3.org/2000/svg',sv=(t,a)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);return e};
function tower(t){const s=sv('svg',{viewBox:'0 0 120 104','aria-hidden':'true'}),box=(y,a,b,c)=>{s.append(sv('rect',{x:40,y,width:30,height:26,rx:3,fill:hex(a)}),sv('rect',{x:70,y,width:12,height:26,rx:2,fill:hex(b)}));s.append(c?sv('rect',{x:48,y:y+6,width:14,height:14,rx:2.5,fill:'#141516'}):sv('circle',{cx:55,cy:y+13,r:10,fill:'#0003'}),c?sv('circle',{cx:55,cy:y+13,r:2.6,fill:'#fff'}):sv('circle',{cx:55,cy:y+13,r:5,fill:'#141516'}))};
 s.style.background=`radial-gradient(90% 90% at 50% 40%,${t.bg[0]},${t.bg[1]})`;s.append(sv('ellipse',{cx:60,cy:97,rx:34,ry:4,fill:'#0002'}));for(const x of[44,64,76])s.append(sv('rect',{x,y:32,width:2.6,height:42,fill:hex(t.conn[0])}));box(8,t.air[0],t.air[1]);box(38,t.air[0],t.air[1]);box(70,t.base[0],t.base[1]||t.power[0],1);return s}
function applyTheme(n){const a=themeLogo(n),l={...S.logo};for(const i in l)if(!S.own.includes(i))l[i]=a[i];set({theme:n,col:themeCol(n),logo:l},0,{tour:1})}
/* Keyboard focus stays on the same button after a redraw */
function ui(){const a=document.activeElement,p=a?.parentElement,k=p?.id?[p.id,[...p.children].indexOf(a)]:null;draw();if(k&&!a.isConnected)$(k[0])?.children[k[1]]?.focus({preventScroll:true})}
function draw(){
 const bg=S.theme?TH[S.theme].bg:['#fff','#d6d4d0'];document.body.style.setProperty('--b0',bg[0]);document.body.style.setProperty('--b1',bg[1]);document.body.classList.toggle('night',S.night);$('night').setAttribute('aria-pressed',S.night);
 $('conf').textContent=[S.type==='stand'?'Stand':'Desk',S.n+' × MM-AIR',S.theme].filter(Boolean).join(', ');
 $('themes').replaceChildren(...Object.entries(TH).map(([n,t])=>{const b=el('button',{type:'button',onclick:()=>applyTheme(n)},tower(t),el('b',{textContent:n}),el('small',{textContent:t.t}));b.setAttribute('aria-pressed',S.theme===n);return b}));
 seg('type',[['desk','Desk'],['stand','Stand']],S.type,v=>set({type:v},1));seg('power',[['usb','Mains adapter'],['bank','Power bank']],S.power,v=>set({power:v},1));
 $('count').value=S.n;$('minus').disabled=S.n<2;$('plus').disabled=S.n>3;$('bankbox').hidden=S.power!=='bank';$('bank').value=S.bank;
 $('pnote').textContent=S.type==='stand'&&S.power==='usb'?'The Stand keeps MM-POWER so that it stays stable.':S.power==='bank'?'Power bank: '+BANKS[S.bank][1]+'.':'Needed: 5 V and at least 3 A over USB-C.';
 $('presets').replaceChildren(...Object.keys(PRE).map(n=>btn(n,null,()=>set({theme:null,col:preset(n)},0,{tour:1}),dots([...new Set(PRE[n].flat())].slice(0,4).map(hex)))));
 $('mods').replaceChildren(...[...stack()].reverse().concat(hasPower()?['power']:[],'conn').map(i=>btn(NAME(i),i===S.sel,()=>pick(i),dots(ZONES[i.startsWith('air')?'air':i]?S.col[i]:[S.col[i][0]]))));
 const z=zones();$('zone').hidden=!z;if(z)seg('zone',z.map((t,i)=>[i,t]),S.zone,v=>set({zone:v}));
 const cur=S.col[S.sel][z?S.zone:0];$('sw').replaceChildren(...COL.map(([n,h])=>{const i=el('i');i.style.background=h;return btn(n,h===cur,()=>setCol(h),i)}));if(document.activeElement!==$('own'))$('own').value=cur;$('colname').textContent=cname(cur);
 const li=logoId(),lg=S.logo[li||'air0'];$('logofor').textContent=li?(li==='base'?'On the main board of MM-BASE.':'On the badge board of '+NAME(li)+'.'):'Pick an MM-AIR or MM-BASE. Otherwise this changes '+NAME('air0')+'.';
 $('logos').replaceChildren(...Object.entries(LOGO).map(([k,[n]])=>{const c=el('canvas',{width:120,height:120});paint(c,k,.34);return btn(n,lg===k,()=>setLogo(k),c)}));
 $('says').replaceChildren(...SAYS.map(t=>btn(t,lg==='t:'+t,()=>setLogo('t:'+t))));if(document.activeElement!==$('txt'))$('txt').value=lg.startsWith('t:')&&!SAYS.includes(lg.slice(2))?lg.slice(2):'';
 $('pwm').style.setProperty('--led',STAGES[S.pwm][1]);$('pwm').lastElementChild.textContent=STAGES[S.pwm][0]+' %';$('pwm').setAttribute('aria-label','Fan speed '+STAGES[S.pwm][0]+' percent, switch to next');
 list()}
const P={air:'modules/mm-air/mechanical/',base:'modules/mm-base/mechanical/',power:'modules/mm-power/mechanical/',tri:'modules/mm-tri/mechanical/',conn:'system-parts/mm-connect/'};
let copyText='',csvText='';
/* ---------- Prices: data/prices-de.json, b = price breaks [from packs, price], k = pieces per pack ---------- */
const VOL={'mm-air-gen2-shroud-l75-ar25-ic70-reva':352.6,'mm-air-gen2-side-cover-lid-reva':22.8,'mm-air-gen2-side-cover-mount-left-reva':36.7,'mm-air-gen2-side-cover-mount-reva':34.5,'mm-base-gen2-enclosure-lid-reva':31.6,'mm-base-gen2-enclosure-reva':153.5,'mm-connect-gen2-half-reva':2.2,'mm-connect-gen2-reva':3.1,'mm-power-gen2-enclosure-reva':330.6,'mm-tri-gen2-enclosure-reva':617};
const eur=x=>'€'+x.toFixed(2),day=d=>new Date(d+'T12:00').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
function price(prs,all){const box=$('prices');if(!PR){box.textContent='Prices are not available right now.';return}
 const G=new Map(),miss=[],put=(s,l)=>G.has(s)?G.get(s).push(l):G.set(s,[l]),fil=new Map();
 for(const x of all){const i=PR.items[x.n];if(!i){miss.push(x);continue}const k=i.k||1,pk=Math.ceil(x.q/k);let e=i.b[0][1];for(const[m,v]of i.b)if(pk>=m)e=v;const vat=PR.shops[i.s].vat||1;put(i.s,{n:x.n,q:x.q,pk,k,sum:Math.round(e*pk*vat*100)/100,net:e*pk,u:i.u,w:i.w,d:i.d||PR.date})}
 for(const x of prs){if(x.h==='clear'){miss.push({n:x.label,q:x.q});continue}const f=x.u.split('/').pop().replace('.stl','');fil.set(x.h,(fil.get(x.h)||0)+VOL[f]*x.q*1.32)}
 for(const[h,g]of fil){const c=COL.find(c=>c[1]===h),e=c&&PR.filament.p[c[0]],n=Math.ceil(g/1000),t='Filament '+(c?c[0]:h);e?put('Filament',{n:t,q:n,pk:n,k:1,unit:'kg',sum:Math.round(e*n*100)/100,u:PR.filament.u,w:'At most '+Math.ceil(g/10)*10+' g, calculated as solid',d:PR.filament.date}):miss.push({n:t,q:n})}
 let tot=0,ship=0,un=[];const rows=[['Shop','Part','Quantity','Packs','Price EUR incl. VAT','Price date','Note','Link']],nodes=[],num=v=>v.toFixed(2).replace('.',',');
 for(const[s,ls]of G){const sub=ls.reduce((a,l)=>a+l.sum,0),o=PR.shops[s]||{},ref=o.vat?ls.reduce((a,l)=>a+l.net,0):sub;tot+=sub;let v=o.ship;if(v===undefined&&o.free&&ref>=o.free)v=0;v===undefined?un.push(s):ship+=v;
  const ul=el('ul',{},...ls.map(l=>el('li',{},el('div',{},el('a',{href:l.u,target:'_blank',rel:'noopener',textContent:l.n}),el('small',{textContent:[l.unit?l.q+' × 1 kg spool':l.k>1?`${l.q} pcs, ${l.pk} × pack of ${l.k}`:l.q+(l.q>1?' pcs':' pc'),l.w,'Price from '+day(l.d)].filter(Boolean).join('. ')})),el('b',{textContent:eur(l.sum)}))));
  nodes.push(el('h4',{},el('span',{textContent:s}),el('span',{textContent:eur(sub)})),ul,el('p',{className:'note',textContent:v===undefined?'Shipping not known yet':v?'Shipping '+eur(v):'Free shipping'}));
  for(const l of ls)rows.push([s,l.n,l.q,l.pk,num(l.sum),l.d,l.w||'',l.u]);rows.push([s,'Shipping','','',v===undefined?'open':num(v),'','',''])}
 for(const x of miss)rows.push(['open',x.n,x.q,'','open','','','']);rows.push(['','Total of known prices incl. known shipping','','',num(tot+ship),'','',''],['','Note: Mouser prices assumed net, 19 % VAT added','','','','','','']);
 $('total').textContent=eur(tot+ship);$('mini').textContent=eur(tot+ship);$('totalnote').textContent=`Subtotal with ${eur(ship)} shipping. Not included yet: ${miss.length} items without a price, and shipping at ${un.length} shops.`;
 box.replaceChildren(...nodes,el('h4',{},el('span',{textContent:'No price yet'})),el('ul',{},...miss.map(x=>el('li',{},el('div',{textContent:x.n+(/board/.test(x.n)?' (needs a PCBWay quote)':'')}),el('b',{textContent:x.q+'×'})))));
 csvText='\ufeff'+rows.map(z=>z.map(v=>{v=String(v);return/[;"\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v}).join(';')).join('\r\n')}
function list(){
 const J=joints(),j=J.length,lo=J.filter(x=>x.long).length,n=S.n,pr=new Map(),add=(dir,f,label,h,q=1)=>{const k=f+h,o=pr.get(k);o?o.q+=q:pr.set(k,{q,label,h,u:GH+'blob/'+REL.ref+'/'+P[dir]+f+'.stl'})};
 for(const id of stack()){const[a,b]=S.col[id];if(id.startsWith('air')){add('air','mm-air-gen2-shroud-l75-ar25-ic70-reva','Shroud',a);add('air','mm-air-gen2-side-cover-mount-left-reva','Side mount, left',b);add('air','mm-air-gen2-side-cover-mount-reva','Side mount',b);add('air','mm-air-gen2-side-cover-lid-reva','Side lid',b)}
  else if(id==='base'){add('base','mm-base-gen2-enclosure-reva','MM-BASE housing',a);add('base','mm-base-gen2-enclosure-lid-reva','MM-BASE back lid',b);add('base','mm-base-gen2-enclosure-transparent-cover-reva','MM-BASE front cover','clear')}else add('tri','mm-tri-gen2-enclosure-reva','MM-TRI foot',a)}
 if(hasPower())add('power','mm-power-gen2-enclosure-reva','MM-POWER holder',S.col.power[0]);
 if(lo)add('conn','mm-connect-gen2-reva','MM-CONNECT long',S.col.conn[0],4*lo);if(j-lo)add('conn','mm-connect-gen2-half-reva','MM-CONNECT short',S.col.conn[0],4*(j-lo));
 const st=S.type==='stand',mult={air:n,base:1,tri:st?1:0},bo=BOM.map(x=>({...x,q:x.q*mult[x.m]})).filter(x=>x.q),RU='https://www.ruthex.de/en/products/ruthex-gewindeeinsatz-m3-100-stuck-rx-m3x5-7-messing-gewindebuchsen';
 const buy=[...bo.filter(x=>!x.e),{n:'RJ45 patch cable, 0.25 m',q:n,u:'https://www.amazon.de/gp/product/B08HDJLJ9J/'},{n:'M3 × 6 mm screw',q:16*j+10*n+12},{n:'M3 × 30 mm screw',q:4*n},{n:'M3 washer',q:16*j+14*n+12},{n:'M3 threaded insert',q:28*n+20+(st?8:0)+(hasPower()?6:0),p:'ruthex RX-M3x5.7',u:RU},...(st?[{n:'Wooden leg 20 × 750 mm',q:3,u:GH+'blob/'+REL.ref+'/'+P.tri+'mm-tri-gen2-leg-reva.step'}]:[]),S.power==='bank'?{n:'Power bank '+BANKS[S.bank][0],q:1,p:BANKS[S.bank][1]}:{n:'USB-C power supply, 5 V and at least 3 A',q:1,p:'For example Raspberry Pi 15 W with fixed cable'},...(S.power==='bank'?[{n:'USB-C cable',q:1,p:'Length and model still open'}]:[])];
 const li=x=>{const d=el('div');if(x.h){const i=el('span',{className:'dot'});i.style.background=x.h==='clear'?'#eef6f8':x.h;d.append(i)}d.append(x.u?el('a',{href:x.u,target:'_blank',rel:'noopener',textContent:x.label||x.n}):x.label||x.n);const s=x.h?(x.h==='clear'?'Clear, print or buy':cname(x.h)):[x.s,x.p,x.o?'Part number still open':''].filter(Boolean).join(', ');if(s)d.append(el('small',{textContent:s}));return el('li',{},el('b',{textContent:x.q+'×'}),d)};
 const prs=[...pr.values()],el2=bo.filter(x=>x.e);$('prints').replaceChildren(...prs.map(li));$('buy').replaceChildren(...buy.map(li));$('elec').replaceChildren(...el2.map(li));
 const fl=[['Gerber, interface board (MM-AIR)','modules/mm-air/electronics/mm-interface-pcba-gen2-reva/gerber/mm-interface-pcba-gen2-reva-pcbway-2026-09-10.zip'],['Gerber, badge board, original logo','modules/mm-air/electronics/mm-center-badge-pcb-gen2-reva/gerber/mm-center-badge-pcb-gen2-reva-pcbway-2026-09-10.zip'],['Gerber, main board, original logo','modules/mm-base/electronics/mm-main-pcba-gen2-reva/gerber/mm-main-pcba-gen2-reva-pcbway-2026-09-10.zip'],['Arduino sketch','modules/mm-base/firmware/mm-base-gen2-reva-firmware/mm-base-gen2-reva-firmware.ino']];
 $('files').replaceChildren(...fl.map(([t,u])=>el('li',{},el('a',{href:GH+'blob/'+REL.ref+'/'+u,target:'_blank',rel:'noopener',textContent:t}))));
 const op=[(S.power==='usb'?'The mains adapter':'The USB-C cable')+' is not in any parts list yet.','One NA-FG1-12 Sx2 set contains two grills. If one per MM-AIR is enough, half the quantity will do.','Part numbers for the four resistor values are missing.'];
 if(hasPower()&&stack().at(-1)!=='base')op.push('Calculated with 4 MM-CONNECT per joint. According to the 3D files there are only 3 slots above MM-BASE and MM-POWER.');if(!hasPower())op.push('Calculated with 4 MM-CONNECT per joint. According to the 3D files MM-BASE has only 2 slots without MM-POWER.');if(hasPower())op.push('The 6 threaded inserts for MM-POWER are missing in the parts list and are counted here.');
 $('open').replaceChildren(...op.map(t=>el('li',{textContent:t})));
 $('sum').textContent=`${st?'Stand':'Desk'} version with ${n} MM-AIR, ${S.power==='bank'?'power bank':'mains adapter'}, ${prs.reduce((a,x)=>a+x.q,0)} printed parts.`;
 const ln=x=>`${x.q}x ${x.label||x.n}${x.h?` (${x.h==='clear'?'clear':cname(x.h)})`:x.p?` (${x.p})`:''}`,lg=stack().filter(i=>i in S.logo).map(i=>NAME(i)+': '+(S.logo[i].startsWith('t:')?'“'+S.logo[i].slice(2)+'”':LOGO[S.logo[i]][0]));
 price(prs,[...buy,...el2]);
 copyText=['MM-Fan GEN 2',$('sum').textContent,...(S.theme?['Design: '+S.theme]:[]),'','Print',...prs.map(ln),'','Buy',...buy.map(ln),'','Electronics',...el2.map(ln),'','Logos (preview only)',...lg,'','Still open',...op.map(x=>'- '+x)].join('\n')}
/* ---------- Tabs ---------- */
let TAB='design';
function tab(t){TAB=t;for(const b of $('tabs').children)b.setAttribute('aria-pressed',b.dataset.t===t);for(const s of document.querySelectorAll('main>section'))s.hidden=s.dataset.t!==t;document.body.classList.toggle('tall',t==='list'||t==='cost');document.querySelector('main').scrollTop=0;try{sessionStorage.setItem('mmtab',t)}catch{}}
$('tabs').onclick=e=>{const b=e.target.closest('button');if(b)tab(b.dataset.t)};$('pricebtn').onclick=()=>tab('cost');
let sayT;const say=t=>{$('say').textContent=t;$('say').classList.add('on');clearTimeout(sayT);sayT=setTimeout(()=>$('say').classList.remove('on'),1300)};
{let t;try{t=sessionStorage.getItem('mmtab')}catch{}tab([...$('tabs').children].some(b=>b.dataset.t===t)?t:'design')}
$('bank').append(...BANKS.map((b,i)=>new Option(b[0],i)));$('bank').onchange=e=>set({bank:+e.target.value});
$('minus').onclick=()=>set({n:S.n-1},1);$('plus').onclick=()=>set({n:S.n+1},1);$('own').oninput=e=>setCol(e.target.value);
$('all').onclick=()=>{const z=zones()?S.zone:0,h=S.col[S.sel][z],c={};for(const i of IDS){const two=ZONES[i.startsWith('air')?'air':i];c[i]=[...S.col[i]];if(two)c[i][z]=h;else if(!z)c[i]=[h,h]}set({col:c})};
$('txt').oninput=e=>{const v=e.target.value;const i=logoId()||'air0';S.sel=i;set({own:[...new Set([...S.own,i])],logo:{...S.logo,[i]:v.trim()?'t:'+v:'orig'}});scene3?.focus(i)};
$('logoall').onclick=()=>{const v=S.logo[logoId()||'air0'];set({own:Object.keys(S.logo),logo:Object.fromEntries(Object.keys(S.logo).map(i=>[i,v]))});scene3?.fit()};
$('pwm').onclick=()=>{set({pwm:(S.pwm+1)%4});say(STAGES[S.pwm][0]?'Fan at '+STAGES[S.pwm][0]+' %':'Fan off')};$('night').onclick=()=>{set({night:!S.night});say(S.night?'Night light':'Daylight')};$('fit').onclick=()=>scene3?.fit();$('boom').onclick=e=>{const on=e.currentTarget.getAttribute('aria-pressed')!=='true';e.currentTarget.setAttribute('aria-pressed',on);scene3?.explode(on);say(on?'Exploded view':'Assembled')};
$('copy').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(copyText);b.textContent='Copied'}catch{b.textContent='Copying did not work here'}setTimeout(()=>b.textContent='Copy list',1800)};

/* CSV download: Claude artifacts use their own save function, other browsers a normal file link */
(async()=>{const c=window.claude,d=c?.use?await c.use('downloads'):null;if(c&&!d)return;const b=$('csv'),name='mm-fan-total-bom.csv',link=()=>{const u=URL.createObjectURL(new Blob([csvText],{type:'text/csv;charset=utf-8'})),a=el('a',{href:u,download:name});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),10000)};
 b.hidden=false;b.onclick=async()=>{try{d?await d.save({filename:name,data:csvText}):link()}catch{b.textContent='Not saved';setTimeout(()=>b.textContent='Download CSV for Excel',1800)}}})().catch(()=>{});
$('copyprice').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(csvText.slice(1).replace(/;/g,'\t'));b.textContent='Copied'}catch{b.textContent='Copying did not work here'}setTimeout(()=>b.textContent='Copy table',1800)};

/* ---------- 3D ---------- */
function geo(o){const d=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer,g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(Float32Array.from(new Int16Array(d(o.p)),x=>x/200),3));g.setIndex(new T.BufferAttribute(new Uint16Array(d(o.i)),1));return toCreasedNormals(g,.6)}
/* Studio: grey room with large light panels, gives soft gradients on the matte parts */
function studio(){const s=new T.Scene(),b=(w,h,p,i,c='#fff')=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(...p);m.lookAt(0,0,0);s.add(m)};
 s.add(new T.Mesh(new T.SphereGeometry(50,24,16),new T.MeshBasicMaterial({color:'#77787a',side:T.BackSide})));b(26,14,[0,24,4],5);b(9,30,[-24,4,10],3.4,'#fff4e6');b(5,30,[25,6,-6],4.5,'#eaf2ff');b(34,20,[-6,7,27],2.3);b(40,40,[0,-22,0],.35,'#d8d2c8');return s}
function build3d(){
 const box=$('view'),r=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});r.setPixelRatio(Math.min(devicePixelRatio,2));r.toneMapping=T.NeutralToneMapping;r.toneMappingExposure=1;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;r.shadowMap.autoUpdate=false;box.prepend(r.domElement);r.domElement.setAttribute('aria-label','Rotatable 3D model of the fan');
 const sc=new T.Scene(),cam=new T.PerspectiveCamera(26,1,10,14000);sc.environment=new T.PMREMGenerator(r).fromScene(studio(),.02).texture;
 const sun=new T.DirectionalLight('#fffaf2',1);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.radius=7;sun.shadow.bias=-.0005;sun.shadow.normalBias=.9;const rim=new T.DirectionalLight('#dfeaff',1),led=new T.PointLight('#fff',0,1100,0);sc.add(sun,sun.target,rim,rim.target);
 const floor=new T.Mesh(new T.PlaneGeometry(12000,12000),new T.ShadowMaterial({opacity:.16}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;sc.add(floor);
 /* Turntable with a soft contact shadow */
 const padM=new T.MeshStandardMaterial({color:'#e8e6e2',roughness:.75}),pad=new T.Mesh(new T.LatheGeometry([[0,0],[.985,0],[.997,-.003],[1,-.012],[1,-.05]].map(p=>new T.Vector2(...p)).reverse(),96),padM);pad.receiveShadow=true;sc.add(pad);
 const bc=el('canvas',{width:256,height:256}),bx=bc.getContext('2d'),bg=bx.createRadialGradient(128,128,10,128,128,128);bg.addColorStop(0,'rgba(0,0,0,.62)');bg.addColorStop(.45,'rgba(0,0,0,.3)');bg.addColorStop(1,'rgba(0,0,0,0)');bx.fillStyle=bg;bx.fillRect(0,0,256,256);const blob=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:new T.CanvasTexture(bc),transparent:true,depthWrite:false}));blob.rotation.x=-Math.PI/2;sc.add(blob);
 const root=new T.Group();root.rotation.x=-Math.PI/2;sc.add(root);root.add(led);
 const oc=new OrbitControls(cam,r.domElement);oc.enablePan=false;oc.enableDamping=!calm;oc.dampingFactor=.07;oc.rotateSpeed=.8;oc.maxPolarAngle=1.62;oc.minDistance=260;oc.maxDistance=8000;
 /* Matte plastic with fine print layers. The layers fade out before they get smaller than a pixel. */
 const plast=()=>{const m=new T.MeshStandardMaterial({roughness:.62,metalness:0});m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying float vLay;varying vec3 vLayN;').replace('#include <begin_vertex>','#include <begin_vertex>\nvLay=position.y;vLayN=normalMatrix*vec3(0.,1.,0.);');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vLay;varying vec3 vLayN;').replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nfloat lp=vLay*8.9759;float lk=1.-smoothstep(.7,2.6,fwidth(lp));normal=normalize(normal+lk*.13*cos(lp)*normalize(vLayN));')};return m};
 const mats=Object.fromEntries(IDS.map(i=>[i,[plast(),plast()]])),goal=Object.fromEntries(IDS.map(i=>[i,S.col[i].map(h=>new T.Color(h))]));for(const i of IDS)mats[i].forEach((m,k)=>m.color.copy(goal[i][k]));
 const std=o=>new T.MeshStandardMaterial(o),dark=std({color:'#1c1c1e',roughness:.55}),blade=std({color:'#2b2c2f',roughness:.38,side:T.DoubleSide}),pads=std({color:'#101011',roughness:.95}),wire=std({color:'#2e2e30',roughness:.35,metalness:.75}),steel=std({color:'#a9abae',roughness:.28,metalness:1}),wood=std({color:'#a8713f',roughness:.55}),hole=std({color:'#070707',roughness:.9}),jack=std({color:'#8c8f92',roughness:.35,metalness:.9}),cord=std({color:'#1a1a1c',roughness:.6}),glass=new T.MeshPhysicalMaterial({color:'#fff',transparent:true,opacity:.16,roughness:.04,clearcoat:1,depthWrite:false});
 {const c=el('canvas',{width:64,height:512}),x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,64,512);for(let i=0;i<64;i++){x.fillStyle=`rgba(95,55,20,${(.05+.16*Math.abs(Math.sin(i*12.9898)*43758.5453%1)).toFixed(3)})`;x.fillRect(i,0,1,512)}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=T.RepeatWrapping;t.repeat.x=2;wood.map=t}
 const tex=(id,sz,k)=>{const c=el('canvas',{width:sz,height:sz}),t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const m=std({map:t,roughness:.32});let was;return{m,draw(){if(was===S.logo[id])return;was=S.logo[id];paint(c,was,id==='base'&&was!=='orig'?.2:k);
   if(id==='base'){const x=c.getContext('2d'),u=sz/108;x.fillStyle='#d9b45a';for(const z of[27.6,12.4])for(let i=0;i<15;i++){x.beginPath();x.arc(sz/2+(19-i*2.54)*u,sz/2+z*u,.62*u,0,7);x.fill()}x.fillStyle='#3a3b3c';for(let i=0;i<46;i++){x.beginPath();x.arc(sz*(.12+.76*((i*.618)%1)),sz*(.14+.72*((i*.381)%1)),.28*u,0,7);x.fill()}}t.needsUpdate=true}}};
 const glowC=el('canvas',{width:256,height:256}),gc=glowC.getContext('2d');for(const x of[-35,35])for(const y of[-35,35]){const X=128+x*2.37,Y=128+y*2.37,g=gc.createRadialGradient(X,Y,0,X,Y,95);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.18,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');gc.fillStyle=g;gc.fillRect(0,0,256,256)}
 const glow=new T.MeshBasicMaterial({map:new T.CanvasTexture(glowC),transparent:true,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}),ledGoal=new T.Color(STAGES[S.pwm][1]);glow.color.copy(ledGoal);
 const G={},fans=[],boom=[];let ex=0,exTo=0,ni=S.night?1:0;
 const mesh=(g,m,p,sh=true)=>{const o=new T.Mesh(g,m);o.castShadow=sh;o.receiveShadow=true;p.add(o);return o},push=(o,x,y,z=0)=>boom.push([o,o.position.clone(),new T.Vector3(x,y,z)]);
 /* M3 socket head, points to -y */
 const head=new T.LatheGeometry([[0,1.3],[1.3,1.3],[1.35,3],[2.5,3],[2.75,2.7],[2.75,0]].map(p=>new T.Vector2(...p)).reverse(),18).rotateX(Math.PI),screws=(p,y,xs,zs)=>{const n=xs.flatMap(x=>zs.map(z=>[x,z])),o=new T.InstancedMesh(head,steel,n.length);n.forEach(([x,z],i)=>o.setMatrixAt(i,new T.Matrix4().makeTranslation(x,y,z)));o.receiveShadow=true;p.add(o)};
 /* Fan 120 × 25 mm, simplified */
 const sq=new T.Shape(),R=9,h=60;sq.moveTo(-h+R,-h);sq.lineTo(h-R,-h);sq.quadraticCurveTo(h,-h,h,-h+R);sq.lineTo(h,h-R);sq.quadraticCurveTo(h,h,h-R,h);sq.lineTo(-h+R,h);sq.quadraticCurveTo(-h,h,-h,h-R);sq.lineTo(-h,-h+R);sq.quadraticCurveTo(-h,-h,-h+R,-h);sq.holes.push(new T.Path().absarc(0,0,58,0,Math.PI*2,true));
 const frame=new T.ExtrudeGeometry(sq,{depth:23.4,bevelThickness:.8,bevelSize:.6,bevelOffset:-.6,bevelSegments:2,curveSegments:40}).rotateX(Math.PI/2).translate(0,24.2,0);
 const bp=[],bi=[],U=10,V=7;for(let b=0;b<9;b++){const o=bp.length/3;for(let i=0;i<=U;i++)for(let k=0;k<=V;k++){const q=i/U,rr=20+q*36.8,a=b*Math.PI*2/9+q*q*.55+(k/V-.5)*(.64-.05*q),tw=1-.42*q;bp.push(rr*Math.cos(a),12.5+(k/V-.5)*19*tw+2.8*Math.sin(k/V*Math.PI),rr*Math.sin(a))}for(let i=0;i<U;i++)for(let k=0;k<V;k++){const p=o+i*(V+1)+k,q=p+V+1;bi.push(p,p+1,q,p+1,q+1,q)}}
 const blades=new T.BufferGeometry();blades.setAttribute('position',new T.Float32BufferAttribute(bp,3));blades.setIndex(bi);blades.computeVertexNormals();const hub=new T.CylinderGeometry(20.5,20.5,19,48).translate(0,12.5,0),hubB=new T.CylinderGeometry(21,21,3,48).translate(0,23,0),strut=new T.BoxGeometry(40,2.4,3).translate(39,23,0),pg=new T.BoxGeometry(17,26.4,17);
 const rings=[16,27,38,49,58].map(x=>new T.TorusGeometry(x,.9,8,72).rotateX(Math.PI/2)),spoke=new T.CylinderGeometry(.9,.9,116,8).rotateZ(Math.PI/2),disc=new T.CylinderGeometry(28.25,28.25,1.6,72),face=new T.CircleGeometry(28.25,72).rotateX(Math.PI/2);
 const add=(k,m,p)=>mesh(parts[k],m,p);
 for(let i=0;i<4;i++){const id='air'+i,g=G[id]=new T.Group(),[a,b]=mats[id];g.name=id;add('shroud',a,g);
  const side=(k,x,y)=>{const o=add(k,b,g);o.position.set(x,y,0);o.rotation.z=Math.PI/2;return o};
  /* Rear and front mount (mirrored), lid over both */
  const back=side('mountR',60,-6.25),front=add('mountL',b,g);front.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,-1,0),new T.Vector3(-1,0,0),new T.Vector3(0,0,-1)));front.position.set(60,-68.75,0);
  const lid=side('lid',84,-37.5);screws(lid,-3,[-31.25,31.25],[-30,30]);push(back,25,0);push(front,25,0);push(lid,70,0);const inn=mesh(new T.BoxGeometry(14,26,76),hole,g,false);inn.position.set(68,-37.5,0);push(inn,45,0);for(const z of[-27.3,27.3]){const j=mesh(new T.BoxGeometry(8,14,14.5),jack,g,false);j.position.set(77,-37.5,z);push(j,45,0)}
  const f=new T.Group();g.add(f);mesh(frame,dark,f);const sp=new T.Group();f.add(sp);mesh(blades,blade,sp);mesh(hub,blade,sp);fans.push(sp);mesh(hubB,dark,f);for(let k=0;k<7;k++)mesh(strut,dark,f,false).rotation.y=k*Math.PI*2/7;for(const x of[-52.2,52.2])for(const z of[-52.2,52.2])mesh(pg,pads,f,false).position.set(x,12.5,z);for(const q of rings)mesh(q,wire,f,false).position.y=28;for(const q of[Math.PI/4,-Math.PI/4]){const s=mesh(spoke,wire,f,false);s.position.y=29;s.rotation.y=q}push(f,0,60);
  const bd=new T.Group();g.add(bd);bd.position.y=-74;mesh(disc,hole,bd,false);const t=tex(id,512,18.51/56.5);g.userData.tex=t;mesh(face,t.m,bd,false).position.y=-.9;push(bd,0,-55)}
 {const g=G.base=new T.Group(),[a,b]=mats.base;g.name='base';add('base',a,g);const l=add('baseLid',b,g);l.rotation.z=Math.PI;push(l,0,26);const c=add('cover',glass,g);c.position.y=-35;c.castShadow=false;c.receiveShadow=false;screws(c,-3,[-52.45,52.45],[-52.45,52.45]);push(c,0,-75);
  const p=new T.Group();g.add(p);p.position.y=-26.6;mesh(new T.BoxGeometry(107,1.6,95),hole,p,false).position.y=.2;const t=tex('base',1024,27.8/108);g.userData.tex=t;const q=mesh(new T.PlaneGeometry(108,96).rotateX(Math.PI/2),t.m,p,false);q.position.y=-.9;const uv=q.geometry.attributes.uv;for(let i=0;i<4;i++)uv.setY(i,.5+(uv.getY(i)-.5)*96/108);
  mesh(new T.PlaneGeometry(108,96).rotateX(Math.PI/2),glow,p,false).position.y=-1.3;const k=mesh(new T.CylinderGeometry(1.8,1.8,14,24),dark,p,false);k.position.y=-7.5;mesh(new T.BoxGeometry(6,4,6),steel,p,false).position.y=-2.8;for(const z of[-12.6,12.6]){const j=mesh(new T.BoxGeometry(16,13,16),jack,p,false);j.position.set(51,8,z)}const w=mesh(new T.BoxGeometry(26,10,25),dark,p,false);w.position.set(-20,6,22);push(p,0,-38)}
 {const g=G.power=new T.Group();g.name='power';add('power',mats.power[0],g).rotation.z=Math.PI}
 {const g=G.tri=new T.Group();g.name='tri';const o=add('tri',mats.tri[0],g);o.rotation.x=Math.PI/2;for(const[bx,bz,ax,az]of[[0,-34.3,0,-.372],[29.71,17.15,.322,.186],[-29.71,17.15,-.322,.186]]){const d=new T.Vector3(ax,-.928,az).normalize(),s=new T.Vector3(bx,-50,bz).addScaledVector(d,-32),m=mesh(new T.CylinderGeometry(10,10,750,32),wood,o);m.position.copy(s).addScaledVector(d,375);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d)}}
 const conn=G.conn=new T.Group();conn.name='conn';for(const i of IDS)root.add(G[i]);const conBoom=[],wires=new T.Group();root.add(wires);
 let bounds=new T.Box3(),spinV=0,want=null,dirty=true,Z={},move=null,low=0;
 function layout(first){const old=Z,s=stack(),J=joints();let z=60;Z={};s.forEach((id,i)=>{if(id==='tri'){Z.tri=0;return}if(i){const gap=J[i-1].long?50:22;z=Z[s[i-1]]+(s[i-1]==='tri'?0:60)+gap+60}Z[id]=z});if(hasPower())Z.power=Z.base;
  const from={};for(const i of IDS)if(i!=='conn'){const on=present(i);from[i]=G[i].visible&&i in old?old[i]:null;G[i].visible=on}
  move=first||calm?null:{from,k:0};
  conn.clear();for(const w of wires.children)w.geometry.dispose();wires.clear();conBoom.length=0;for(const q of J){const g=q.long?50:22,mid=Z[q.b]-60-g/2,b=q.a==='base'||q.b==='base',e=q.long?[32.5,42.5]:[18.5,28.5];for(const y of[-56,-19])for(const x of[1,-1]){if(b&&y===-19&&(!hasPower()||(q.a==='base'&&x===1)))continue;const o=add(q.long?'long':'half',mats.conn[0],conn);screws(o,-3,[0],[e[0],e[1],-e[0],-e[1]]);o.rotation.z=x*Math.PI/2;o.position.set(57*x,y,mid);conBoom.push([o,57*x,x*28])}
   /* RJ45 cable to the next unit */
   if(q.a!=='tri'){const P=(id,up)=>id==='base'?new T.Vector3(60,-55,Z.base+(up?12.6:-12.6)):new T.Vector3(83,-37.5,Z[id]+(up?27.3:-27.3)),a=P(q.a,true),c=P(q.b,false),out=b?52:34,v=(p,dx,dz)=>new T.Vector3(p.x+dx,p.y,p.z+dz),x=Math.max(a.x,c.x)+out,m=a.clone().lerp(c,.5);m.x=x;const cu=new T.CatmullRomCurve3([a,v(a,17,0),new T.Vector3(x-5,a.y,a.z+13),m,new T.Vector3(x-5,c.y,c.z-13),v(c,17,0),c],false,'centripetal');mesh(new T.TubeGeometry(cu,56,2.7,12),cord,wires);for(const p of[a,c]){const pl=mesh(new T.BoxGeometry(17,11.5,8.5),cord,wires);pl.position.set(p.x+7,p.y,p.z)}}}
  const st=S.type==='stand';low=st?-716:0;root.position.y=-low;const top=Math.max(...Object.entries(Z).map(([i,v])=>i==='tri'?0:v+60))-low,w=st?290:75;bounds.set(new T.Vector3(-w,0,st?-200:-35),new T.Vector3(st?w:110,top,st?250:78));
  const pr=st?430:200;pad.scale.set(pr,pr*(st?.45:1),pr);const cz=st?37:32;pad.position.set(st?0:8,0,cz);floor.position.y=-.05*pr*(st?.45:1);blob.position.set(st?0:4,.6,cz);blob.scale.setScalar(st?250:285);
  const c=bounds.getCenter(new T.Vector3()),L=Math.max(bounds.getSize(new T.Vector3()).length()/2+90,pr+60);sun.target.position.copy(c);sun.position.copy(c).add(new T.Vector3(-.6,.95,1.1).normalize().multiplyScalar(L*2));rim.target.position.copy(c);rim.position.copy(c).add(new T.Vector3(900,500,-900));Object.assign(sun.shadow.camera,{left:-L,right:L,top:L,bottom:-L,near:10,far:L*4});sun.shadow.camera.updateProjectionMatrix();place()}
 const ease=k=>1-(1-k)**3;
 function place(){const e=ex*ex*(3-2*ex),k=move?ease(move.k):1;for(const i in Z){const f=move?move.from[i]:Z[i],z=f==null?Z[i]+(i==='power'?0:130)*(1-k):f+(Z[i]-f)*k;G[i].position.set(0,i==='base'?-37:i==='tri'?-37.5:i==='power'?-30+70*e+(f==null?120*(1-k):0):0,z)}
  led.position.set(0,-95,Z.base);conn.visible=!move||move.k>.75;wires.visible=!move&&ex<.02;for(const[o,p,d]of boom)o.position.copy(p).addScaledVector(d,e);for(const[o,x,d]of conBoom)o.position.x=x+d*e;r.shadowMap.needsUpdate=dirty=true}
 function light(){const d=1-ni;sc.environmentIntensity=.62*d+.055*ni;sun.intensity=1.7*d+.1*ni;rim.intensity=.9*d+1.1*ni;floor.material.opacity=.15*d+.3*ni;padM.color.set(S.theme?TH[S.theme].bg[1]:'#dcdad6').lerp(new T.Color('#3a3b3e'),ni);blob.material.opacity=.75;dirty=true}
 const dir0=new T.Vector3(.66,.24,1).normalize(),dirS=new T.Vector3(.6,.16,1).normalize();
 function go(t,d,dir,s=1.15){const v0=cam.position.clone().sub(oc.target),a=new T.Spherical().setFromVector3(v0),b=new T.Spherical().setFromVector3(dir||v0);let dt=b.theta-a.theta;dt=Math.atan2(Math.sin(dt),Math.cos(dt));want={t,t0:oc.target.clone(),a,phi:b.phi-a.phi,theta:dt,d,k:0,s};if(calm)want.s=.001;dirty=true}
 function dist(sz,m=innerWidth<680?Math.max(.5,1-150/size[1]):.78){const v=Math.tan(cam.fov*Math.PI/360),a=cam.aspect;return Math.max(sz.y/2/v/m,Math.hypot(sz.x,sz.z)/2/v/a/.84)+sz.z/2}
 function fit(dir,s){const z=bounds.getSize(new T.Vector3()),c=bounds.getCenter(new T.Vector3());if(exTo){z.x+=130;z.z+=170}c.y-=z.y*.01;go(c,dist(z),dir,s)}
 function focus(id){if(id==='conn')return fit();const p=new T.Vector3(id==='power'?0:8,(Z[id]||0)-low,id==='power'?0:28);if(id==='tri')p.y-=50;const s=new T.Vector3(190,190,150),v=cam.position.clone().sub(oc.target);go(p,dist(s),id==='power'?new T.Vector3(.8,.3,-1).normalize():v.z<v.length()*.35?dir0:null);flash=1;flashId=id}
 let flash=0,flashId=null,size=[0,0];
 function update(shape,o={}){for(const i of IDS)S.col[i].forEach((h,k)=>goal[i][k].set(h));for(const i in S.logo)G[i].userData.tex.draw();ledGoal.set(STAGES[S.pwm][1]);if(calm){for(const i of IDS)mats[i].forEach((m,k)=>m.color.copy(goal[i][k]));glow.color.copy(ledGoal);ni=S.night?1:0}light();if(shape){layout();fit(S.type==='stand'?dirS:dir0)}else if(o.tour){const v=new T.Spherical().setFromVector3(cam.position.clone().sub(oc.target));v.theta=v.theta>.35?-.42:.62;v.phi=1.33;fit(new T.Vector3().setFromSpherical(v),1.7)}dirty=true}
 const ray=new T.Raycaster(),pt=new T.Vector2();let down=null;r.domElement.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY];want=null});r.domElement.addEventListener('pointerup',e=>{if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>7)return;const b=r.domElement.getBoundingClientRect();pt.set((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2);ray.setFromCamera(pt,cam);const q=ray.intersectObjects(root.children.filter(g=>g.visible&&g!==wires&&g!==led),true)[0];if(!q)return;let o=q.object;while(o&&!IDS.includes(o.name))o=o.parent;if(o){S.zone=q.object.material===mats[o.name][1]?1:0;if(!['col','logo'].includes(TAB))tab('col');pick(o.name)}});
 let rt;const ro=new ResizeObserver(()=>{const w=box.clientWidth,q=box.clientHeight;if(!w||!q||(w===size[0]&&q===size[1]))return;const first=!size[0];size=[w,q];r.setSize(w,q);cam.aspect=w/q;cam.updateProjectionMatrix();if(first){fit(S.type==='stand'?dirS:dir0,1.9)}else{clearTimeout(rt);rt=setTimeout(()=>fit(null,.6),60)}dirty=true;r.render(sc,cam)});
 layout(true);light();cam.position.copy(new T.Vector3(-.9,.5,.8).normalize().multiplyScalar(S.type==='stand'?6500:2600)).add(bounds.getCenter(new T.Vector3()));oc.target.copy(bounds.getCenter(new T.Vector3()));update();ro.observe(box);
 let last=performance.now();oc.addEventListener('change',()=>dirty=true);
 r.setAnimationLoop(t=>{const dt=Math.min(.05,(t-last)/1000);last=t;
  if(want){want.k=Math.min(1,want.k+dt/want.s);const k=want.k,e=k<.5?4*k*k*k:1-(2-2*k)**3/2,s=new T.Spherical(want.a.radius+(want.d-want.a.radius)*e,want.a.phi+want.phi*e,want.a.theta+want.theta*e);oc.target.lerpVectors(want.t0,want.t,e);cam.position.setFromSpherical(s).add(oc.target);if(k===1)want=null;dirty=true}
  oc.update();
  if(move){move.k=Math.min(1,move.k+dt/.75);const fin=move.k===1;if(fin)move=null;place()}
  if(ex!==exTo){ex=calm?exTo:ex<exTo?Math.min(1,ex+dt*1.4):Math.max(0,ex-dt*1.4);place()}
  const nt=S.night?1:0;if(ni!==nt){ni=ni<nt?Math.min(1,ni+dt*1.6):Math.max(0,ni-dt*1.6);light()}
  const f=Math.min(1,dt*6);for(const i of IDS)mats[i].forEach((m,k)=>{const g=goal[i][k];if(!m.color.equals(g)){m.color.lerp(g,f);if(Math.abs(m.color.r-g.r)+Math.abs(m.color.g-g.g)+Math.abs(m.color.b-g.b)<.004)m.color.copy(g);dirty=true}});glow.color.lerp(ledGoal,f);
  const sp=calm?0:STAGES[S.pwm][0]/100*15;spinV+=(sp-spinV)*Math.min(1,dt*1.6);if(spinV>.02){for(const f of fans)f.rotation.y-=spinV*dt;dirty=true}
  if(flash>0){flash=Math.max(0,flash-dt*1.8);for(const m of mats[flashId]){m.emissive.set('#fff');m.emissiveIntensity=flash*.16}if(!flash)for(const i of IDS)for(const m of mats[i])m.emissiveIntensity=0;dirty=true}
  const pu=calm?1:.62+.38*Math.sin(t/620);glow.opacity=pu*(.75+.25*ni);led.color.copy(glow.color);led.intensity=ni*pu*2.6;if(!calm)dirty=true;
  if(dirty&&!document.hidden){dirty=false;r.render(sc,cam)}});
 return{update,focus:id=>{for(const i of IDS)for(const m of mats[i])m.emissiveIntensity=0;focus(id)},fit:()=>fit(S.type==='stand'?dirS:dir0),explode(on){exTo=on?1:0;fit()}}}

ui();
async function load(){try{REL=(await(await fetch('data/releases.json')).json())[0];$('rel').textContent='Repository state: '+REL.name;const bm=fetch(REL.dir+'bom.json').then(x=>x.json());const q=await fetch(REL.dir+'parts.json');if(!q.ok)throw 0;const rd=q.body.getReader(),ch=[];let n=0;for(;;){const{done,value}=await rd.read();if(done)break;ch.push(value);n+=value.length;$('load').textContent=`Loading 3D model, ${Math.round(n/1024)} KB`}for(const o of JSON.parse(await new Blob(ch).text()))parts[o.part]=geo(o);BOM=await bm;PR=await fetch('data/prices-de.json').then(x=>x.ok?x.json():null).catch(()=>null);list();await Promise.race([document.fonts.load('800 40px Archivo'),new Promise(r=>setTimeout(r,2500))]).catch(()=>{});scene3=build3d();ui();$('load').hidden=true}catch(e){console.error(e);$('load').textContent='The 3D view could not be loaded. Please reload the page.'}}
const hot=window.claude?.hot;hot?.snapshot?.(()=>S);const start=d=>{if(d?.col)restore(d);ui();load()};hot?.ready?hot.ready(start):start(hot?.data);
