/* Drawings for the recipes: ingredients and tools as objects, plates and components.
   Nothing from the recipes themselves is stored here; the sheets live in the database, behind the sign-in. */
window.Sheets=(()=>{
const K='#1b1216',f=x=>+(+x).toFixed(1);
let SH=1;
const HX=/^#[0-9a-f]{6}$/i,hx=(c,d='#cccccc')=>HX.test(c)?c:d;
const mul=(c,k)=>'#'+[1,3,5].map(i=>Math.max(0,Math.min(255,Math.round(k<=1?parseInt(c.slice(i,i+2),16)*k:255-(255-parseInt(c.slice(i,i+2),16))*(2-k)))).toString(16).padStart(2,'0')).join('');
const cl=c=>c==='none'?c:SH===1?hx(c):mul(hx(c),SH);
const C=(x,y,r,c,e='')=>`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${cl(c)}" ${e}/>`;
const E=(x,y,a,b,c,rot=0,e='')=>`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(a)}" ry="${f(b)}" fill="${cl(c)}" ${rot?`transform="rotate(${f(rot)} ${f(x)} ${f(y)})"`:''} ${e}/>`;
const P=(d,c='none',s,w,e='')=>`<path d="${d}" fill="${cl(c)}" ${s?`stroke="${cl(s)}" stroke-width="${f(w)}"`:''} ${e}/>`;
const R=(x,y,w,h,r,c,e='')=>`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${r}" fill="${cl(c)}" ${e}/>`;
const G=(x,y,rot,b,s=1)=>`<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${+(+s).toFixed(3)})">${b}</g>`;
const st=(w=3,c=K)=>`stroke="${c}" stroke-width="${w}"`;
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const svg=(b,vb='0 0 120 120',l='')=>`<svg viewBox="${vb}" ${l?`role="img" aria-label="${l}"`:'aria-hidden="true"'} stroke-linecap="round" stroke-linejoin="round">${b}</svg>`;
const sh=(y=104,a=38)=>E(60,y,a,6,K,0,'opacity=".15"');

/* ---------- ingredients ---------- */
const btl=(c,cap='#1b1216',lab='#ffffff')=>sh(106,28)+P('M50 14h20v18q16 8 16 26v40q0 8-8 8H42q-8 0-8-8V58q0-18 16-26z',c,K,3)+R(48,9,24,12,4,cap,st())+R(38,64,44,22,5,lab)+P('M46 75h28','none',c,4);
const wine=c=>sh(108,24)+P('M52 12h16v28q14 8 14 24v38q0 6-6 6H44q-6 0-6-6V64q0-16 14-24z',c,K,3)+R(50,8,20,14,3,'#e4384f',st())+R(38,66,44,24,3,'#fff6e0',st(2.4));
const jar=(c,lid='#c9d2d8')=>sh(106,34)+P('M32 34h56q6 6 6 14v48q0 10-10 10H36q-10 0-10-10V48q0-8 6-14z','#ffffff',K,3)+P('M31 52h58v42q0 7-7 7H38q-7 0-7-7z',c)+P('M40 62v24','none','#ffffff',4,'opacity=".55"')+R(30,18,60,16,5,lid,st());
const bag=(c,d)=>sh()+P('M30 32h60l6 64q0 8-8 8H32q-8 0-8-8z','#ffffff',K,3)+P('M28 18h64v14H28z',c,K,3)+R(36,50,48,34,8,c)+(d||'');
const heap=(c,hi,gr)=>{const r=rng(7);let b=sh()+P('M22 72q12-34 38-34t38 34z',c,K,3)+P('M38 62q7-13 20-15','none',hi,4);if(gr)for(let i=0;i<18;i++)b+=C(60+(r()-.5)*50,56+r()*12,2,gr);return b+P('M16 70h88q-3 32-32 34H48q-29-2-32-34z','#ffffff',K,3)+P('M28 82q4 10 14 14','none','#dfe7ec',4)};
const bowlOf=(c,hi)=>sh()+P('M14 56h92q-3 44-34 48H48Q17 100 14 56z','#ffffff',K,3)+E(60,56,46,13,c,0,st())+P('M34 54q12-7 28-6','none',hi||mul(c,1.4),4);
const sprig=(c,c2,s=1)=>P('M60 108C58 80 60 50 62 16','none','#4d8b3a',4.5)+[[60,88,-1],[60,74,1],[60,60,-1],[61,46,1],[61,34,-1]].map(([x,y,d])=>P(`M${x} ${y}q${d*8} ${-20*s} ${d*34*s} ${-14*s}q${-d*4} ${18*s} ${-d*34*s} ${14*s}z`,d>0?c:c2,K,2.4)).join('')+P('M62 30q-12-12 0-24 12 12 0 24z',c,K,2.4);
const needles=(c,c2)=>G(6,10,0,P('M50 110C54 80 58 50 72 12','none','#7a5a34',5)+Array.from({length:9},(_,i)=>{const y=98-i*10,x=52+i*2.1;return P(`M${x} ${y}q-14-2-22-14M${x} ${y}q14-6 18-19`,'none',i%2?c:c2,6)}).join(''),.95);
const fronds=c=>P('M60 110V52','none',c,5)+[-40,-20,0,20,40].map(a=>G(60,58,a,P('M0 0V-46M0-12l-9-9M0-12l9-9M0-24l-9-9M0-24l9-9M0-36l-7-8M0-36l7-8','none',c,3.6))).join('');
const bunch=(c,c2)=>P('M48 112l8-44M60 112V66M72 112l-8-44','none','#5e9a45',6)+[[36,52,17],[84,52,17],[48,34,18],[72,34,18],[60,54,20]].map(([x,y,r],i)=>C(x,y,r,i%2?c:c2,st(2.6))).join('')+P('M50 50q10-8 20 0M42 34q6-6 12-2','none','#ffffff',3,'opacity=".5"')+P('M44 86h32','none','#e4384f',6);
const stalks=(c,wh)=>[-14,0,14].map(a=>G(60,104,a,P('M0 0V-40','none',K,13)+P('M0-36V-84','none',K,13)+P('M0 0V-40','none',wh,8)+P('M0-40V-84','none',c,8))).join('')+P('M40 78h40','none','#e4384f',6);
const leafy=(c,c2)=>sh(106,34)+P('M60 104C22 104 12 72 24 58 14 40 32 24 44 30 50 12 74 12 78 30 94 24 106 42 96 58 108 74 98 104 60 104z',c,K,3)+P('M60 100C38 92 34 64 60 40c26 24 22 52 0 60z',c2,K,2.6)+P('M60 98V54M60 78l-10-8M60 72l10-8','none','#ffffff',3);
const round=(c,hi,top)=>sh()+C(60,64,40,c,st())+P('M34 58q4-16 18-21','none',hi,5)+(top||'');
const calyx=P('M60 28l-5 9-14-2 9 9-4 10 14-6 14 6-4-10 9-9-14 2z','#4d9a3a',K,2.4);
const cit=(c,c2,c3)=>sh()+C(60,62,40,c,st())+C(60,62,32,c2)+Array.from({length:8},(_,i)=>{const a=i*Math.PI/4,q=(t)=>`${f(60+28*Math.cos(t))} ${f(62+28*Math.sin(t))}`;return P(`M60 62L${q(a-.33)}A28 28 0 0 1 ${q(a+.33)}z`,c3)}).join('')+C(60,62,3.5,c2);
const bulb=(c,c2,h)=>sh(106,30)+P('M60 30C98 40 100 92 60 106 20 92 22 40 60 30z',c,K,3)+P('M60 30q-26 32 0 74M60 30q26 32 0 74','none',c2,3)+P('M60 30V16M54 17l6 13 7-14','none','#a9763b',4)+P('M36 56q-5 14 2 28','none',h,4);
const garlic=sh(106,34)+P('M60 24q2 16 22 26 22 18 10 42-8 14-32 14T28 92Q16 68 38 50 58 40 60 24z','#fff6ee',K,3)+P('M60 44q-20 26-4 60M60 44q20 26 4 60','none','#d9b9c6',3)+P('M60 26V12','none','#c9a77a',6);
const root=(c,hi,lf)=>G(57,64,38,P('M-4-34Q-20-60-14-66M0-34V-70M4-34Q20-60 14-66','none',lf||'#4d9a3a',7)+P('M-20-26q20-14 40 0Q18 34 0 58-18 34-20-26z',c,K,3)+P('M-12-12h12M4 6h9M-9 22H0','none',hi,3.4),.9);
const ginger=sh()+P('M20 74c-4-14 12-20 20-14 2-16 18-22 26-10 4-14 24-14 26 0 14 2 14 22 0 24 2 16-18 22-26 12-10 12-26 8-28-4-8 4-16 0-18-8z','#e0b26a',K,3)+P('M40 60q6 8 4 18M66 52q8 8 6 18','none','#a87830',2.6)+E(94,62,7,9,'#f6dd9c',20,st(2.4));
const spud=(c,hi)=>sh()+P('M22 62C24 34 56 24 78 34c26 10 28 44 8 58-22 14-66 8-64-30z',c,K,3)+[[46,56],[70,50],[62,74],[84,68],[44,80]].map(([x,y])=>E(x,y,3.4,2.2,mul(c,.6))).join('')+P('M36 52q6-10 18-13','none',hi,4);
const long=(c,hi,stem='#4d8b3a')=>G(60,62,-42,R(-48,-15,92,30,15,c,st())+P('M-32-5H18','none',hi,4)+P('M44 0h14','none',stem,8));
const egplant=G(60,60,42,P('M-16-30C-26 0-34 46 0 50 34 46 26 0 16-30z','#5a2a6e',K,3)+P('M-14 4q-4 18 2 28','none','#a77bc0',4)+P('M-18-30q18-14 36 0l-6 12-6-6-6 8-6-8-6 6z','#4d9a3a',K,2.6)+P('M0-36V-52','none','#4d8b3a',7));
const pepper=(c,hi)=>sh(106,30)+P('M60 36C76 24 100 32 96 60 94 84 84 106 72 106q-8 0-12-5-4 5-12 5C36 106 26 84 24 60 20 32 44 24 60 36z',c,K,3)+P('M38 50q-4 16 2 32','none',hi,5)+P('M60 38q-2-14 8-24','none','#4d9a3a',8);
const chili=(c,hi)=>P('M34 30C70 34 92 60 96 102 62 96 34 74 24 42z',c,K,3)+P('M42 46q22 10 34 30','none',hi,4)+P('M22 44q0-14 14-16l4 8-10 12z','#4d9a3a',K,2.6)+P('M26 34 16 20','none','#4d9a3a',7);
const corn=G(60,62,28,P('M-18-20Q0-62 18-20V20Q0 46-18 20z','#ffd23f',K,3)+[-26,-14,-2,10,22].map(y=>[-10,0,10].map(x=>E(x,y,3.6,4.4,'#ffb01f')).join('')).join('')+P('M-18-8Q-36 30 0 48 36 30 18-8 12 26 0 30-12 26-18-8z','#7dbb4a',K,3));
const spear=[-16,0,16].map((x,i)=>G(60+x,62,x*.7,P('M-6 46V-26Q0-52 6-26V46z',i%2?'#8fcb5a':'#7ab648',K,2.6)+P('M-5-22l5-8 5 8M-5-8l5-7 5 7M-5 10l5-7 5 7','none','#4d8b3a',2.4))).join('')+P('M36 78h48','none','#e4384f',6);
const cruc=(c,c2)=>P('M48 104V74h24v30q-12 6-24 0z','#cfe3a8',K,3)+[[34,58,18],[86,58,18],[46,38,18],[74,38,18],[60,56,22]].map(([x,y,r],i)=>C(x,y,r,i%2?c:c2,st(2.6))).join('')+[[34,56],[86,54],[48,36],[74,36],[60,52]].map(([x,y])=>C(x-3,y-3,3,'#ffffff','opacity=".5"')).join('');
const mush=(c,hi)=>sh(106,24)+P('M48 62h24l5 38q-17 8-34 0z','#fff3e2',K,3)+P('M14 62C16 30 40 18 60 18s44 12 46 44q-46 12-92 0z',c,K,3)+P('M30 48q6-14 20-18','none',hi,5);
const truffle=sh()+P('M24 70C14 46 34 24 56 28 76 14 104 34 98 60c8 22-14 44-38 38-16 8-34-8-36-28z','#3a2a26',K,3)+[[44,50],[64,44],[82,58],[52,72],[72,78],[38,66]].map(([x,y])=>C(x,y,4,'#5d463d')).join('')+G(84,88,0,E(0,0,20,14,'#e6d3ae',0,st(2.6))+P('M-10-2q8 6 20 0M-6 6q6-4 12 0','none','#7a5a44',2.4));
const berries=(c,c2,hi)=>sh()+[[42,74],[78,74],[60,46]].map(([x,y])=>C(x,y,20,c,st(2.6))+[0,1,2,3,4,5].map(i=>C(x+11*Math.cos(i),y+11*Math.sin(i),5.5,c2)).join('')+C(x-6,y-7,3,hi)).join('');
const straw=sh(108,24)+P('M60 108C30 92 18 62 28 44 38 32 82 32 92 44c10 18-2 48-32 64z','#e4384f',K,3)+[[44,58],[60,54],[76,58],[50,74],[70,74],[60,88]].map(([x,y])=>E(x,y,2.4,3.6,'#ffd9a0')).join('')+P('M60 26l-8 12-20-4 12 14 16-6 16 6 12-14-20 4z','#4d9a3a',K,2.6);
const cherry=(c,hi)=>P('M42 76Q46 40 74 16M82 80Q84 44 74 16','none','#4d8b3a',4)+C(40,86,19,c,st())+C(84,88,19,c,st())+C(34,80,4,hi)+C(78,82,4,hi)+P('M74 16q18-6 28 8-18 8-28-8z','#6cc15a',K,2.6);
const grape=(c,hi)=>[[44,42],[62,38],[80,44],[38,60],[56,58],[74,60],[48,78],[66,78],[58,96]].map(([x,y])=>C(x,y,12,c,st(2.6))+C(x-4,y-4,2.6,hi)).join('')+P('M62 28V12','none','#7a5a34',6);
const olives=(c,hi)=>sh()+[[42,56,-25],[80,52,20],[62,82,5]].map(([x,y,a])=>E(x,y,19,15,c,a,st())+C(x+10,y+2,4,'#e4384f')+P(`M${x-10} ${y-4}q4-6 10-6`,'none',hi,3.4)).join('');
const avo=sh(108,28)+P('M60 12C80 14 96 52 94 74c-2 22-18 34-34 34S28 96 26 74C24 52 40 14 60 12z','#3f7a34',K,3)+P('M60 22c14 2 26 34 25 52-2 16-12 25-25 25S36 90 35 74c-1-18 11-50 25-52z','#e4f0a0')+C(60,76,15,'#8a4a22',st(2.6))+C(55,71,4,'#c98a55');
const pine=P('M60 40l-8-26 8 10 8-14 4 16 14-8-10 22z','#4d9a3a',K,2.6)+E(60,74,27,34,'#f5b32e',0,st())+P('M42 56l34 36M54 46l28 30M78 56 44 92M66 46 38 76','none','#b9761b',2.8);
const mango=sh()+P('M26 74C20 44 52 20 80 30c22 10 22 48 0 62-22 12-48 6-54-18z','#ffa726',K,3)+P('M70 32q26 20 10 58','none','#ff7043',9)+P('M38 62q6-14 18-20','none','#ffe0a6',5);
const pear=(c,hi)=>sh(108,28)+P('M60 26c14 0 16 18 20 30 8 10 14 18 12 30-2 14-16 22-32 22s-30-8-32-22c-2-12 4-20 12-30 4-12 6-30 20-30z',c,K,3)+P('M42 72q-4 10 2 18','none',hi,5)+P('M60 26q0-10 6-16','none','#7a5a34',5)+P('M66 20q12-10 22 0-12 8-22 0z','#6cc15a',K,2.4);
const melon=(c,rind,seed)=>P('M10 40h100Q104 98 60 100 16 98 10 40z',rind,K,3)+P('M20 40h80Q94 88 60 90 26 88 20 40z',c)+(seed?[[42,56],[60,60],[78,56],[52,72],[68,72]].map(([x,y])=>E(x,y,2.6,4,K)).join(''):'')+P('M10 40h100','none',K,3);
const pom=sh()+C(60,66,38,'#c9203f',st())+P('M48 32l4-16 8 9 8-9 4 16z','#c9203f',K,3)+P('M36 66q2-24 26-24 22 2 22 24 0 20-24 20T36 66z','#ffe4d6',K,2.4)+[[48,60],[60,54],[72,60],[52,74],[66,74]].map(([x,y])=>C(x,y,5.4,'#e4384f')).join('');
const coco=sh()+C(60,62,42,'#7a4a2a',st())+C(60,60,32,'#ffffff')+C(60,62,22,'#eaf6fb')+P('M22 50q-4 18 6 32','none','#a87a50',4);
const bana=P('M22 34C30 84 74 104 104 88q-2-10-8-12C70 80 46 62 36 28z','#ffd23f',K,3)+P('M34 52q12 28 44 34','none','#fff1b0',4)+P('M22 34l4-14 12 4-2 6z','#7a5a34',K,2.6);
const steak=sh()+P('M18 66C12 40 40 26 66 28c26 2 42 18 36 40-6 24-34 30-54 28-16-2-28-14-30-30z','#fff0ea',K,3)+P('M26 66C22 46 44 36 64 37c22 2 34 14 29 30-5 18-28 23-44 21-13-2-22-10-23-22z','#d23a4a')+P('M44 50q10 8 6 22M66 46q8 10 2 30','none','#ffc9c4',4);
const mince=sh()+P('M16 70h88q-4 32-32 34H48q-28-2-32-34z','#ffffff',K,3)+[[34,62],[50,56],[66,56],[82,62],[42,46],[60,40],[76,46]].map(([x,y])=>E(x,y,14,9,'#d9515c',(x*7)%60-30,st(2.4))+P(`M${x-6} ${y}q6-4 12 0`,'none','#ffc9c4',2.4)).join('')+P('M16 71h88','none',K,3);
const drum=(c,hi)=>G(60,60,42,P('M0 16V46','none',K,15)+P('M0 14V44','none','#fff3e2',9)+C(-6,49,7,'#fff3e2',st(2.6))+C(6,49,7,'#fff3e2',st(2.6))+P('M0-48c26 0 30 30 22 46S8 22 0 22s-14-8-22-24 -4-46 22-46z',c,K,3)+P('M-14-20q2-14 14-18','none',hi,5));
const chop=P('M66 58 104 18','none',K,15)+P('M66 58 104 18','none','#fff3e2',9)+P('M20 78C12 54 34 36 56 40c22 2 34 18 28 36-6 20-24 28-40 26-14-2-20-12-24-24z','#ffe4dc',K,3)+P('M30 76c-4-16 10-26 24-24 14 2 22 12 18 24-4 12-16 18-26 16-8-1-13-7-16-16z','#c23645');
const bacon=[0,1].map(i=>`<g transform="translate(0 ${i*34-16})">`+P('M14 52q22-20 46 0t46 0v22q-22 20-46 0t-46 0z','#d23a4a',K,3)+P('M16 63q22-20 45 0t44 0','none','#ffd9cf',6)+'</g>').join('');
const saus=G(60,62,-24,R(-48,-16,96,32,16,'#b5482c',st())+P('M-30-6h40','none','#f0a07a',4)+P('M-48 0h-8M48 0h8','none',K,5)+P('M-14 12l8-10M6 12l8-10','none','#7a2a18',3));
const fish=(c,hi)=>P('M10 62C30 30 68 30 88 58l20-18q-6 22 0 44L88 66C68 94 30 94 10 62z',c,K,3)+C(30,58,4,K)+P('M44 44q10 16 0 34','none',hi,4)+P('M58 54h16M56 68h16','none',hi,3.4);
const fillet=(c,ln)=>sh(96,42)+P('M14 74C20 44 60 34 104 42q6 24-6 46-44 12-84-14z',c,K,3)+P('M34 60q8 14 4 24M52 52q12 18 6 36M72 48q12 20 6 40M90 46q8 18 4 38','none',ln,4);
const prawn=P('M92 34C64 14 24 28 24 64c0 26 24 38 44 30l-4-16c-14 4-22-6-20-18 2-16 24-20 40-6z','#ff8a5c',K,3)+P('M46 32l10 14M30 46l16 8M26 66l18-2M36 86l12-12','none','#d9512f',3.4)+P('M68 94l20 8-6-14 10-8-24-2z','#ff6a3d',K,2.6)+C(82,38,3.2,K)+P('M92 34q14-6 18-20M90 38q16 0 22-8','none','#d9512f',3);
const octo=P('M38 50C34 14 86 14 82 50q-2 12 4 18-26 14-52 0 6-6 4-18z','#c96a86',K,3)+P('M36 70q-14 6-16 28M48 74q-6 16-2 32M66 74q6 16 2 32M84 70q14 6 16 28','none',K,13)+P('M36 70q-14 6-16 28M48 74q-6 16-2 32M66 74q6 16 2 32M84 70q14 6 16 28','none','#e08aa4',7.5)+C(50,44,3.6,K)+C(70,44,3.6,K);
const shell=(c,hi)=>P('M60 100C20 92 10 56 22 34q38-22 76 0C110 56 100 92 60 100z',c,K,3)+P('M60 98 34 36M60 98 52 28M60 98 68 28M60 98 86 36','none',hi,3.4);
const roe=(c,hi)=>sh()+[[42,64],[60,62],[78,64],[50,50],[69,50],[60,38]].map(([x,y])=>C(x,y,11,c,st(2.4))+C(x-3,y-4,3,hi)).join('')+P('M16 70h88q-4 32-32 34H48q-28-2-32-34z','#ffffff',K,3);
const milk=(c)=>sh(106,28)+P('M36 42l10-20h28l10 20v64H36z','#ffffff',K,3)+P('M36 42h48','none',K,3)+P('M36 68q12-8 24 0t24 0v38H36z',c,K,3)+R(44,12,32,11,3,c,st());
const butter=sh(98,42)+P('M18 62l18-16h66v30L86 92H18z','#ffd95a',K,3)+P('M18 62h68v30H18z','#ffe48a',K,3)+P('M86 62l16-16','none',K,3)+P('M34 62v30M52 62v30','none','#d9a92e',2.6);
const cheese=(c,h)=>sh(98,42)+P('M12 66 84 32q22 6 24 34z',mul(c,1.4),K,3)+P('M12 66h96v28H12z',c,K,3)+(h?[[34,80,6],[62,78,8],[88,82,5]].map(([x,y,r])=>C(x,y,r,mul(c,.8))).join(''):P('M24 76h30M66 84h26','none',mul(c,.85),3));
const egg=sh(104,38)+E(76,68,23,30,'#f3d3b0',12,st())+E(44,72,24,31,'#fff3e2',-10,st())+P('M32 62q2-12 10-16','none','#ffffff',4);
const yolk=sh(98,40)+P('M20 60c0-26 28-34 44-28 22-6 40 12 36 32-2 22-26 32-44 28-20 2-36-10-36-32z','#ffffff',K,3)+C(60,62,18,'#ffb01f',st(2.6))+P('M50 58q2-7 9-8','none','#fff1b0',4);
const white=bowlOf('#fdfaf2','#ffffff')+P('M34 50q6-20 22-14 8-16 22-2 16 0 10 18z','#ffffff',K,3);
const choc=(c,c2)=>G(60,62,-14,R(-36,-42,72,84,6,c,st())+[-28,4].map(x=>[-34,-9,16].map(y=>R(x,y,24,18,4,c2)).join('')).join(''));
const nuts=(c,c2)=>sh()+[[40,58,-30],[80,54,30],[60,82,0]].map(([x,y,a])=>G(x,y,a,P('M0-24C20-10 18 18 0 22-18 18-20-10 0-24z',c,K,3)+P('M-6-4q0 10 4 16M6-4q0 10-4 16','none',c2,3))).join('');
const loaf=sh()+P('M16 52c-6-20 18-26 44-26s50 6 44 26v44q0 6-6 6H22q-6 0-6-6z','#c98a45',K,3)+P('M26 54c-4-12 14-18 34-18s38 6 34 18v38H26z','#fff0cf')+[[46,58],[66,52],[76,70],[48,76],[62,82]].map(([x,y])=>E(x,y,4,2.6,'#e6cf9c')).join('');
const doughy=sh()+P('M18 84C12 46 40 28 62 30s48 20 40 54q-42 18-84 0z','#f7e3bd',K,3)+P('M34 64q6-18 24-20','none','#ffffff',5);
const sheetD=P('M14 40l60-20 32 58-60 22z','#f0cf90',K,3)+P('M28 44l48-14M36 60l52-17M46 78l46-15','none','#d9a85a',3)+P('M20 52l60-20','none','#fff3d6',3);
const noodle=(c)=>sh()+P('M20 66c0-24 16-34 26-20M34 66c0-30 24-34 26-10M50 66c2-34 30-28 28-2M66 66c2-28 32-26 32 0','none',K,11)+P('M20 66c0-24 16-34 26-20M34 66c0-30 24-34 26-10M50 66c2-34 30-28 28-2M66 66c2-28 32-26 32 0','none',c,6.5)+P('M12 66h96q-4 36-34 38H46Q16 102 12 66z','#ffffff',K,3);
const pasta=(c)=>sh()+[[40,46,-30],[78,44,25],[58,72,-8],[88,78,50],[30,80,60]].map(([x,y,a])=>G(x,y,a,R(-20,-9,40,18,4,c,st(2.6))+P('M-12-3h24M-12 3h24','none',mul(c,.82),2.4))).join('');
const water=sh(104,28)+P('M32 20h56l-7 78q-1 6-7 6H46q-6 0-7-6z','#ffffff',K,3)+P('M36 46h48l-5 50q0 4-4 4H45q-4 0-4-4z','#8fd6ff')+P('M44 56l3 30','none','#ffffff',4);
const ice=sh()+[[42,74,-10],[78,72,14],[60,42,6]].map(([x,y,a])=>G(x,y,a,R(-19,-19,38,38,7,'#c9ecff',st())+P('M-10 4v-12h12','none','#ffffff',4))).join('');
const pot=(c)=>sh(106,38)+P('M34 22c-4-6 4-8 0-15M56 22c-4-6 4-8 0-15M78 22c-4-6 4-8 0-15','none',K,3)+P('M16 50h88v40q0 14-14 14H30q-14 0-14-14z','#c9d2d8',K,3)+E(60,50,44,11,c,0,st())+P('M16 62H6M104 62h10','none',K,7);
const gelat=[0,1,2].map(i=>P(`M${22+i*12} ${26+i*10}h56v56h-56z`,'#fff1b8',K,2.6,'fill-opacity=".85"')+P(`M${30+i*12} ${34+i*10}l40 40M${70+i*12} ${34+i*10}l-40 40`,'none','#e6c65a',2)).join('');
const vanil=P('M28 104C44 70 64 40 92 14','none',K,9)+P('M28 104C44 70 64 40 92 14','none','#5a3a22',4)+[0,72,144,216,288].map(a=>G(44,44,a,E(0,-15,8,14,'#fff6d6',0,st(2.4)))).join('')+C(44,44,6,'#ffc93c',st(2.2));
const cinn=[-14,0,14].map((a,i)=>G(60,60,a+30,R(-9,-46,18,92,6,['#a8602c','#b8702e','#96521f'][i],st(2.6))+P('M0-36V34','none','#d99a5a',3))).join('')+P('M36 66l46-12','none','#fff3e2',6);
const anise=[0,45,90,135,180,225,270,315].map(a=>G(60,60,a,P('M0-4C-13-18-9-40 0-46 9-40 13-18 0-4z','#8a4a22',K,2.6)+E(0,-24,4,7,'#e0a45a'))).join('')+C(60,60,6,'#5a2e14');
const sponge=sh()+P('M18 56h84v36q0 8-8 8H26q-8 0-8-8z','#ffd98a',K,3)+P('M18 56q2-22 42-22t42 22z','#e6a84a',K,3)+[[36,72],[56,82],[76,70],[90,84]].map(([x,y])=>C(x,y,3.4,'#e6b45a')).join('');
const cubesI=(c,l)=>sh()+[[38,72],[78,74],[58,40]].map(([x,y])=>P(`M${x} ${y-20}l20 10-20 10-20-10z`,mul(c,1.4),K,2.6)+P(`M${x-20} ${y-10}l20 10v22l-20-10z`,c,K,2.6)+P(`M${x+20} ${y-10}l-20 10v22l20-10z`,l||mul(c,.85),K,2.6)).join('');
const noriI=G(60,60,-10,R(-36,-40,72,80,4,'#1f3a2c',st())+P('M-24-26h20M4-12h18M-20 6h26M-6 24h24','none','#3f6a50',3));
const flower=[0,60,120,180,240,300].map(a=>G(60,58,a,E(0,-24,13,19,'#ffb3d1',0,st(2.6)))).join('')+C(60,58,12,'#ffc93c',st(2.6));
const coffee=sh()+[[42,50,-30],[78,56,25],[54,84,10]].map(([x,y,a])=>G(x,y,a,E(0,0,20,15,'#6b3a1c',0,st())+P('M-16 2q8-10 16-2t16-2','none','#2c1408',3.4))).join('');
const smoke=P('M38 104c-20-24 18-32 2-58M62 104c-20-28 20-40 2-76M86 104c-18-24 16-32 2-58','none',K,11)+P('M38 104c-20-24 18-32 2-58M62 104c-20-28 20-40 2-76M86 104c-18-24 16-32 2-58','none','#dfe7ec',6);
const syr=c=>sh(106,28)+P('M42 34h36l8 14v50q0 8-8 8H42q-8 0-8-8V48z',c,K,3)+P('M46 34V20h28v14z','#ffffff',K,3)+P('M54 20V8h12v12','#ffffff',K,3)+P('M44 56v34','none','#ffffff',5,'opacity=".6"');
const honey=jar('#f5a623','#ffd23f')+G(82,36,35,P('M0-30V0','none',K,8)+P('M0-30V0','none','#e0a45a',4)+E(0,8,10,14,'#e0a45a',0,st(2.4)));
const box=sh()+P('M24 40h72v56q0 8-8 8H32q-8 0-8-8z','#dfe7ec',K,3)+R(18,26,84,16,5,'#ff74b1',st())+R(38,58,44,22,4,'#ffffff')+P('M46 69h28','none',K,3);
const tofu=sh(98,42)+P('M16 58l20-16h68L86 58z','#ffffff',K,3)+P('M86 58l18-16v32L86 94z','#e6e0cf',K,3)+R(16,58,70,36,2,'#fdf8e8',st());
const caper=sh()+[[38,56],[62,46],[84,60],[50,80],[76,84]].map(([x,y])=>E(x,y,12,10,'#6f8f3a',-20,st(2.6))+P(`M${x-8} ${y+5}l-7 6`,'none','#4d6a24',4)+C(x-3,y-3,2.6,'#c3d98a')).join('');
const seedI=(c,c2)=>{const r=rng(5);let b=sh(98);for(let i=0;i<26;i++){const x=60+(r()-.5)*74,y=70+(r()-.5)*42;b+=E(x,y,7,4.8,i%3?c:c2,r()*180,st(1.8))}return b};
const kale=sprig('#3f7a34','#5a9a48',1.15);

/* The first rule that matches the line wins, so the more specific ones stand higher. Text is compared without accents, in lower case, with ς as σ. */
const ING=[
['fishs',/fish sauce|nam pla|garum|γαρο/,()=>btl('#a8602c')],
['oyst',/oyster sauce|hoisin|teriyaki|yakiniku/,()=>btl('#4a2418')],
['stock',/stock|broth|fond\b|bouillon|consomm|ζωμο|φοντο|μπισκ(?!οτ)|bisque|dashi|\bjus\b|demi/,()=>pot('#b9702e')],
['vin',/vinegar|vinaigre(?!tte)|ξυδι|ξιδι|xeres|μπαλσαμικο|βαλσαμικο|balsami/,(z)=>btl(/balsam|βαλσαμ|μπαλσαμ|red|κοκκιν|rouge/.test(z)?'#6b2230':'#e6d08a')],
['choc',/chocolat|σοκολατ|couverture|κουβερτουρ|valrhona|guanaja|jivara|ivoire|dulcey|illanka|manjari|gianduja|τζαντουγια/,(z)=>/white|λευκ|ασπρ|ivoire|dulcey|blanc/.test(z)?choc('#fff0d0','#ffe0a6'):choc('#6b3a1c','#8a5230')],
['cocoa',/cocoa|cacc?ao|κακαο/,()=>heap('#6b3a1c','#a8703f')],
['cocob',/coconut|καρυδα(σ)?\b|coco\b|ινδοκαρυδ/,()=>coco],
['cremeux',/namelaka|cremeux|κρεμωδησ|πατισερι|patissi|bechamel|μπεσαμελ|μπεαρν|bearnais|anglaise|ανγκλαιζ|mousse|μουσ\b|ganache|γκανασ|custard|κρεμα (βανιλ|ζαχαρ|φυστικ)/,()=>bowlOf('#fbe0a0')],
['mayo',/mayo|μαγιον|aioli|αγιολι|αιολι|kewpie|hollandaise|ολλανδεζ|tartar sauce|ταρταρ/,()=>jar('#fff0b8','#6ec6ff')],
['yog',/yog|γιαουρτ|labneh|λαμπνε|creme fraiche|sour cream|ξινη κρεμα/,()=>bowlOf('#ffffff','#e6edf1')],
['cream',/cream(?!y)|κρεμα|creme(?! )|creme liquide|σαντιγι|chantilly|mascarpone|μασκαρπον|philadelphia|φιλαδελφ/,()=>milk('#ffe9a8')],
['butter',/butter(?!nut)|βουτ[υη]ρ|beurre|ghee|κλαριφ|margarin|μαργαρ/,()=>butter],
['milkp',/milk powder|γαλα (σε )?σκονη|σκονη γαλ/,()=>bag('#8fd6ff')],
['milk',/milk|γαλα\b|γαλακτοσ|\blait\b|πρωτογαλ|κεφιρ/,()=>milk('#8fd6ff')],
['blue',/\bfeta|\bφετα(σ)?\b(?! ¦(ψωμ|λεμ|μπεικ|πορτ|λαιμ))/,()=>cheese('#ffffff')],
['burr',/burrata|μπουρατ|mozz|μοτσαρ|stracciat|στρατσιατ|bocconc/,()=>round('#ffffff','#e6edf1',P('M50 30q10-14 20 0l-4 8H54z','#ffffff',K,3))],
['cheese',/parmes|παρμεζ|pecorin|πεκορ|cheddar|τσενταρ|τυρι\b|τυρια|cheese|gouda|γκουντ|γραβιερ|gruy|κεφαλοτ|κασερ|manour|μανουρ|halloum|χαλουμ|comte|ricott|ρικοτ|ανθοτυρ|κατσικ.*τυρ|provol|manchego|fontin|scamorz|scarmorz|emmen|emental|μετσοβ|raclett/,(z)=>cheese(/ricot|ανθοτ|μανουρ|manour|κατσικ|goat/.test(z)?'#fff8e6':'#ffcf4a',!/parm|παρμ|pecor|πεκορ/.test(z))],
['yolk',/yolk|κροκο(ι|υσ|σ|ν)?\b(?!.*κοζαν)|jaune/,()=>yolk],
['white',/egg white|ασπραδ|blanc d|albumin/,()=>white],
['egg',/\beggs?\b|αυγ|αβγ|\boeufs?\b|\bœuf/,()=>egg],
['flour',/maizen|corn ?flour|corn ?starch|κορν ?φλ|κορν|starch|αμυλο|flour|αλευρ|farine|σιμιγδ|semolin|tapioca|panko|πανκο|crumb|φρυγαν|πολεντ|polent/,(z)=>bag(/panko|crumb|φρυγ|σιμιγ|semol|polent|πολεντ/.test(z)?'#f0b04a':'#ffd98a')],
['yeast',/yeast|μαγια|προζυμ|sourdough|levure/,()=>cubesI('#e6d3ae')],
['bakep',/baking|μπεικιν|bicarb|σοδα(?!.*νερο)/,()=>jar('#ffffff','#e4384f')],
['oil',/\boil\b|(^|[^χκ])λαδι|ελαιο|huile|evoo|σπορελ/,(z)=>/olive|ελιασ|ελαιολ|evoo|παρθεν/.test(z)?btl('#a9b83a'):/sesam|σουσαμ/.test(z)?btl('#c9822e'):/chil|τσιλ|καυτερ/.test(z)?btl('#e4572e'):btl('#ffd95a')],
['soy',/soy(?! ?(milk|lec))|soya|soja|σογια|tamari|ponzu|πονζ|worcest|kikkoman/,()=>btl('#3a1f18','#e4384f')],
['wine',/\bwine|κρασι|\bvin\b|champagn|σαμπαν|prosec|\bport\b|\bporto\b|\bπορτο\b|marsala|μαρσαλ|madeir|sherry|vermout|βερμουτ/,(z)=>wine(/white|λευκ|ασπρ|blanc|champ|σαμπ|prosec|vermou/.test(z)?'#cfd98a':'#7a1f36')],
['spirit',/sake\b|σακε|mirin|μιριν|ouzo|ουζο|pastis|rum\b|ρουμι|vodka|βοτκα|tequil|τεκιλ|metzcal|mezcal|whisk|ουισκι|bourbon|cognac|κονιακ|brandy|μπραντι|gin\b|τζιν\b|liqu(?!id)|λικερ|grand marn|pisco|τσιπουρ|μαστιχα λικ|beer|μπυρα|zivania|ζιβαν|amaretto|cointreau|cider|μηλιτ/,()=>wine('#bfe3f2')],
['hot',/tabasco|ταμπασκ|sriracha|σριρατσ|gochu|gojud|gochj|kochuj|tom ya?u?m|κοτσουτζ|harissa|χαρισ|sambal|chil(l)?i (sauce|paste)|hot sauce/,()=>btl('#e4384f','#3f9a3c')],
['ketch',/ketchup|κετσαπ|bbq|μπαρμπεκ/,()=>btl('#c9203f','#ffffff')],
['must',/mustard|μουσταρδ|moutarde|dijon|ντιζον|σιναπ/,(z)=>/seed|σπορ|cress/.test(z)?seedI('#e0b04a','#b98a2a'):jar('#e6b422','#3f9a3c')],
['misoI',/\bmiso\b|μισο\b/,(z)=>jar(/red|κοκκιν|aka|brown|dark|hatcho/.test(z)?'#a8562c':'#e0b26a','#1b1216')],
['tahini',/tahin|ταχιν|peanut butter|φυστικοβουτ|praline|πραλιν|goma/,()=>jar('#c98a45')],
['aji',/\baji\b|panca|rocoto|αχι|chipotl|τσιποτ|anticuch|\bancho\b|curry paste|παστα curry/,(z)=>jar(/amaril/.test(z)?'#ffb01f':'#a83224','#ffc93c')],
['jam',/\bjam\b|μαρμελαδ|chutney|τσατν|compote|κομποστα|confitur|puree|πουρε|coulis|κουλι\b/,(z)=>jar(/mango|μανγκ|passion|παθουσ|apric|βερικ/.test(z)?'#ffa726':/potato|πατατ|\bfries\b|patate|cauli|κουνουπ|celer|σελιν|παστιν|garlic|σκορδ/.test(z)?'#fff0c0':/rasp|ρασπ|framb|straw|φραουλ|cherry|κερασ|red|κοκκ/.test(z)?'#d6246e':/tomat|ντοματ|τοματ/.test(z)?'#e4384f':/truff|τρουφ|mush|μανιτ/.test(z)?'#5d463d':'#c9568a')],
['honey',/honey|μελι\b|\bmiel\b|μελιου/,()=>honey],
['syr',/syrup|syrop|sirop|σιροπ|glucos|glycos|maltos|γλυκοζ|maple|agave|αγαβ|πετιμεζ|molass|μελασ|trimolin|ιμβερτ|invert/,(z)=>syr(/gluc|γλυκ|trimo|invert|ιμβερτ/.test(z)?'#e6f3f8':'#c9762e')],
['icing',/icing|αχνη|powdered sugar|confectioner/,()=>heap('#ffffff','#e6edf1')],
['sugar',/sugar|ζαχαρ|sucre|isomalt|ισομαλτ|dextros|δεξτροζ|μαρεγκ|meringue/,(z)=>/brown|καστανη|μαυρη|muscov|demer/.test(z)?heap('#b8702e','#e0a45a','#8a4f1c'):/merin|μαρεγκ/.test(z)?bowlOf('#ffffff','#e6edf1'):heap('#ffffff','#dfe7ec','#c9d2d8')],
['gel',/gelatin|ζελατιν|gelée|ζελε/,()=>gelat],
['hydro',/agar|αγαρ|xant|ξανθαν|χαντανα|gellan|\bgelan|pectin|πηκτιν|lecith|λεκιθ|alginat|\bsosa\b|proespuma|\bmet\b|stabil|σταθεροπ|citric|κιτρικ|\biota\b|\bkappa\b|calcic|ascorb|kuzu|vanillin|βανιλιν|ultratex|methyl/,()=>bag('#b9a6ff')],
['truf',/truff|τρουφ/,()=>truffle],
['mush',/mushroom|μανιταρ|shi?itak|σιτακε|porcin|πορτσιν|champign|shimej|enoki|girol|πλευρωτ|morel|cepe|eryngi|king oyst|βωλιτ|cepes/,(z)=>mush(/white|champ|λευκ|enoki/.test(z)?'#f3e3cf':'#a8703f','#e0b98a')],
['lgrass',/lemon ?grass|λεμονοχορτ|citronnel/,()=>stalks('#a8c85a','#f0f3c8')],
['kaffir',/kaffir|καφιρ|bay lea|\bbay\b|δαφν|laurier|curry lea/,()=>sprig('#3f7a34','#5a9a48',.95)],
['yuzu',/yuzu|γιουζ|sudachi|calamans/,()=>cit('#e6c422','#fff6c0','#ffe15a')],
['lime',/lime|λαιμ/,()=>cit('#5fae2f','#eaf7c0','#a8d84a')],
['lemon',/lemon|λεμον|citron/,()=>cit('#f5c518','#fff9d0','#ffe45a')],
['orange',/orange|πορτοκ|mandarin|μανταριν|tangerin|clementin|bergam|περγαμ|kumqu/,()=>cit('#f58a1f','#fff0d0','#ffb347')],
['grapef',/grapefr|γκρειπ|φραπα|pomelo/,()=>cit('#f58a5c','#fff0e6','#ff8a7a')],
['nori',/nori\b|νορι|wakam|kombu|κομπου|seaweed|φυκι|hijik|algae/,()=>noriI],
['pnut',/peanut|cacahu|αραπικ/,()=>nuts('#e0b26a','#b9843a')],
['pist',/pistach|φ[υι]στικ/,()=>nuts('#a9c85a','#7a9a34')],
['alm',/almond|αμυγδαλ|amande/,()=>nuts('#b8702e','#8a4a1c')],
['nut',/walnut|καρυδι|hazeln|φουντουκ|noisett|cashew|κασιου|pecan|πεκαν|pine nut|κουκουναρ|macadam|\bnuts?\b|ξηρ.* καρπ|καστανο(?!σ)/,(z)=>nuts(/cashew|κασιου|pine|κουκουν|macad/.test(z)?'#f3dcae':'#b98046','#8a5a2a')],
['sesame',/sesam|σουσαμ/,(z)=>/black|μαυρ/.test(z)?seedI('#3a2a32','#5d4a54'):seedI('#fff0c9','#e6cf9c')],
['vanil',/vanil|βανιλ/,()=>vanil],
['cinn',/cinnam|κανελ(α|ασ|εσ)\b/,()=>cinn],
['anis',/star anis|αστερ.*γλυκ|γλυκανισ|\banis/,()=>anise],
['coffee',/coffee|καφε|espress|εσπρεσ/,()=>coffee],
['capers',/caper|cappers|καπαρ/,()=>caper],
['corn',/corn|καλαμπ|choclo|\bmais\b|maiz/,()=>corn],
['avo',/avocad|αβοκαντ|guacam/,()=>avo],
['tomp',/tomato (paste|concentr)|πελτε|passata|πασατα|tomato sauce|σαλτσα (ν)?τοματ/,()=>jar('#e4384f','#ffffff')],
['tom',/tomat|τοματ/,()=>round('#e4384f','#ff9a8a',calyx)],
['garlic',/garlic|σκορδ|\bail\b/,()=>garlic],
['spring',/spring onion|scallion|κρεμμυδακ|φρεσκ.* κρεμμυδ|chive|σχοινοπρ|leek|πρασ(ο|α)\b|ciboul/,(z)=>stalks('#4d9a3a','#f3f7e0')],
['shallot',/shallot|sjalot|εσαλοτ|eshallot|echalot/,()=>bulb('#c98a7a','#a8604f','#f0c9bb')],
['onion',/onion|κρεμμυδ|oignon/,(z)=>/red|κοκκιν|rouge/.test(z)?bulb('#b3205f','#ec7dae','#ffd0e2'):bulb('#e6b04a','#b9801f','#fff0c0')],
['gingr',/ginger|τζιντζ|πιπεροριζ|galang|γκαλανγκ|turmer|κουρκουμ|gingembre/,(z)=>/powd|σκονη|turm|κουρκ/.test(z)?heap('#e0a02e','#ffd98a'):ginger],
['wasabi',/wasabi|γουασαμπ|horserad|χρεν|chimic|τσιμιτσ|pesto|πεστο|salsa verde/,()=>bowlOf('#9ec94a','#d8f0a0')],
['jala',/jalap|χαλαπ|habanero|χαμπανερ/,()=>chili('#4d9a3a','#a8d98a')],
['chil',/chil+[iy]|τσιλι|καυτερ|cayen|καγιεν|piment|ajo?i limo|μπουκοβ|togarash/,(z)=>/powd|σκονη|flake|cayen|καγιεν|τριμ|togar|μπουκ/.test(z)?heap('#d9402a','#ff9a7a','#8a1f14'):chili('#e4384f','#ff9a8a')],
['paprika',/paprika|παπρικ/,()=>heap('#c9402a','#f08a6a')],
['bell',/bell ?pep|peppers|πιπερι(α|εσ|ασ|ων)\b|φλωρινησ|red pepper|yellow pepper|green pepper|poivron|padron/,(z)=>pepper(/yellow|κιτριν/.test(z)?'#ffc93c':/green|πρασιν|padron/.test(z)?'#5fae2f':'#e4384f','#ffd9cf')],
['pepper',/pepper|πιπερ|poivre|szech|σετσουαν/,()=>heap('#4a3a40','#8a767e','#1b1216')],
['cumin',/cumin|κυμιν|curry|κουρκ|garam|ras el|μπαχαρ|spice|allspic|κολιανδρ.*(σπορ|σκον)|coriander seed|clove|γαρ[υι]φαλ|cardam|καρδαμ|nutmeg|μοσχοκαρ|fennel seed|μαραθοσπ|sumac|σουμακ|κεδρ|junip/,(z)=>/clove|γαρ[υι]φ|seed|σπορ|cardam|καρδ|κεδρ|junip/.test(z)&&!/powd|σκον/.test(z)?seedI('#b9802e','#8a5a20'):heap('#c98a2e','#f0c98a','#8a5a1c')],
['saff',/saffr|σαφραν|κροκοσ? κοζ|κροκο κοζ/,()=>Array.from({length:9},(_,i)=>P(`M${26+i*8} 96q${i%2?10:-8}-34 ${i%3*6-4}-62`,'none',i%2?'#e4572e':'#f58a1f',5)).join('')],
['rosem',/rosemar|δε[νν]?δρολιβ|δεντρολ/,()=>needles('#4d7a4a','#6f9a62')],
['thyme',/thym|\bthim|θυμαρ/,()=>needles('#6f9a4a','#8fb867')],
['dill',/\bdill|ανηθ|fennel (top|frond)|μαραθ(ο|οσ|ου)\b|aneth/,()=>fronds('#5aa845')],
['basil',/basil|βασιλικ|shiso|σισο|spearm|mint|μεντα|δυοσμ|sage|φασκομ|tarrag|εστραγκ|marjor|μαντζουρ|oregan|origan|ριγαν|verben|λουιζ|menthe/,(z)=>/dry|dried|ξερ|ριγαν|oregan/.test(z)&&!/fresh|φρεσκ/.test(z)?heap('#7a8f4a','#b9c98a','#4d5a2a'):sprig(/purple|red shiso|μωβ/.test(z)?'#7a3a8a':'#4da63f','#7fc96a')],
['cors',/κοκκ.*κολιανδρ/,()=>seedI('#c79a4b','#a87a30')],
['parsl',/parsl|μαιντ|μαιδαν|coriander|κολιαν[δτ]|cilantr|persil|coriandre|chervil|herb|βοταν|μυρωδικ|αρωματικ/,()=>bunch('#4da63f','#6cc15a')],
['cress',/cress|φυτρ|sprout|micro|baby lea/,()=>[34,60,86].map((x,i)=>G(x,96-(i%2)*8,(x-60)*.4,P('M0 10V-34','none','#a8d98d',5)+P('M0-34C-22-30-28-46-18-56-6-58 0-46 0-34z','#4da63f',K,2.6)+P('M0-34C22-32 27-48 16-57 5-57-1-46 0-34z','#7fc96a',K,2.6))).join('')],
['leafs',/iceberg|sorrel|lettuc|μαρουλ|salad|σαλατ|rocket|arugul|ροκα|spinach|σπανακ|kale|λαχαν(?!ικ)|cabbag|chou\b|endiv|radicch|bok|pak ?ch|gem\b|χορτ|frise|mesclun|watercr|σεσκουλ|chard|φυλλα μαρ/,(z)=>/kale|κειλ/.test(z)?kale:leafy(/red cab|κοκκιν.*λαχ|radic/.test(z)?'#8a3a8a':'#6cc15a',/red cab|κοκκιν.*λαχ|radic/.test(z)?'#c98ac9':'#b9e38f')],
['cucum',/cucumb|αγγουρ|gherkin|pickles?\b|zucch|courgett|κολοκυθ(ι|ια|ακ)|concombr/,()=>long('#5fae2f','#b9e38f')],
['aub',/aubergin|eggplant|μελιτζ/,()=>egplant],
['carrot',/carrot|καροτ/,()=>root('#f58a1f','#c9641a')],
['beet',/beet|παντζαρ|τευτλ/,()=>root('#a8204f','#e07aa0')],
['radish',/radish|\bρ[αε]παν|daikon|νταικον|turnip|parsnip|παστιν|celeriac|σελινορ|jerusalem/,(z)=>/daik|νταικ|turn|pars|παστ|celer|σελιν/.test(z)?root('#fff6e6','#d9c9a8'):root('#e84a8b','#ffc1da')],
['celery',/celery|σελερι|σελιν|fennel|φινοκ|φοινοκ|fenouil|celeri/,()=>stalks('#9ccc5a','#e6f3c0')],
['swpot',/sweet potato|patate douce|γλυκοπατατ|batata|camote|pumpkin|κολοκυθα|butternut|squash/,()=>spud('#e07a3a','#ffc9a0')],
['potato',/potato|πατατ|pomme de|yuca|cassav/,()=>spud('#e0b26a','#fff0c9')],
['aspar',/asparag|σπαραγγ/,()=>spear],
['brocc',/brocc|μπροκολ/,()=>cruc('#4d9a3a','#6cc15a')],
['artic',/artich|αγ[κγ]ιναρ/,()=>cruc('#7a9a4a','#a8c46a')],
['cauli',/caulif|κουνουπ/,()=>cruc('#fff6e0','#ffffff')],
['beans',/green bean|φασολακ|haricot|edamam|\bpeas?\b|\bαρακ|okra|ενταμαμ|εδαμαμ|μπαμι|snap/,()=>[-1,0,1].map(i=>G(60,62+i*22,-18,P('M-46 0Q0-22 46 0 0 18-46 0z','#7ab648',K,3)+[-20,0,20].map(x=>C(x,-1,5,'#b9e38f')).join(''))).join('')],
['bean',/bean|φασολ|chickp|ρεβιθ|lentil|φακ(η|εσ)|φαβα|κουκι(α|ων)\b/,()=>seedI('#e6c08a','#c98a5a')],
['tama',/tamarind|ταμαριν|\bdates?\b|χουρμα|prune|δαμασκ|raisin|σταφιδ|fig\b|συκο|συκα/,()=>olives('#6b3a2a','#c98a6a')],
['olive',/olive|ελιεσ|ελια\b/,(z)=>olives(/black|μαυρ|kalam|καλαμ|taggia/.test(z)?'#4a2a3a':'#8fa83a','#e6f0b0')],
['straw',/strawb|φραουλ|fraise/,()=>straw],
['rasp',/rasp|σμεουρ|framboi|ρασμπ|ρασπ|φραμπουαζ/,()=>berries('#d6246e','#f06aa2','#ffd3e4')],
['berr',/berr|βατομουρ|μυρτιλ|μουρα|φραγκοστ|cassis|κασις|κασισ|φρουτα του δασ/,()=>berries('#4a1455','#7a3a90','#e2b7ee')],
['cherr',/cherr|κερασ|βυσσιν|griott/,()=>cherry('#c9203f','#ff9aa8')],
['grape',/\bgrapes?\b|σταφυλ|raisin/,()=>grape('#8a4aa0','#e2b7ee')],
['pomeg',/pomegr|ροδι|grenad/,()=>pom],
['passion',/passion|παθουσ|maracuj/,()=>cit('#6b2a5a','#fff0d0','#ffb01f')],
['mango',/mango|μανγκο|papaya|παπαγ/,()=>mango],
['pine',/pineap|\bανανα|\bananas/,()=>pine],
['melon',/watermel|καρπουζ/,()=>melon('#e4384f','#4d9a3a',1)],
['melon2',/melon|πεπον/,()=>melon('#ffb35a','#d9c98a')],
['banan',/banan|μπανα|plantain/,()=>bana],
['apple',/apple|μηλο|μηλα|pomme|quince|κυδων/,(z)=>round(/green|πρασιν|granny/.test(z)?'#8fce4a':'#d9303f','#ffd9cf',P('M60 28q0-10 7-16','none','#7a5a34',5)+P('M66 22q12-10 22 0-12 8-22 0z','#6cc15a',K,2.4))],
['pear',/pear|αχλαδ|poire/,()=>pear('#c9d65a','#f3f7c0')],
['peach',/peach|ροδακ|apric|βερικ|nectar|νεκταρ|persim|λωτο/,()=>round('#ffa45a','#ffe0c0',P('M60 26q-10 34 2 74','none','#e07a3a',3)+P('M60 28q12-14 26-6-10 12-26 6z','#6cc15a',K,2.4))],
['rhub',/rhubarb|ραβεντ/,()=>stalks('#d6246e','#ffb3c9')],
['prawn',/shrimp|prawn|γαριδ|langoust|καραβιδ|lobster|αστακ|carabin|crab|καβουρ|crevett/,()=>prawn],
['octo',/octop|χταποδ|squid|calam|καλαμαρ|\bσουπι|cuttle|\bink\b|μελανι|poulpe/,()=>octo],
['shell',/scallop|χτενι|clam|αχιβ|mussel|μυδι|oyster|στρειδ|κυδωνια/,(z)=>shell(/mussel|μυδι/.test(z)?'#3a4a6a':'#ffc9a8',/mussel|μυδι/.test(z)?'#8fa8d6':'#e08a5c')],
['roe',/caviar|χαβιαρ|\broe\b|αυγοταρ|αυγα (σολ|μπακ)|ikura|tobik|ταραμ|salmon egg/,(z)=>roe(/caviar|χαβ|osci|belug/.test(z)?'#2c2a3a':'#ff7a3d','#ffe0c9')],
['anch',/anchov|αντζουγ|γαυρ|sardin|σαρδελ|bonito|katsuob/,()=>fish('#8fa8bd','#dfe7ec')],
['salm',/salmon|σολομ/,()=>fillet('#ff8a5c','#ffd0b8')],
['tuna',/tuna|τονο/,()=>fillet('#d23a5a','#ffb3c0')],
['fishf',/fish|ψαρ[οι]|\bcod\b|μπακαλ|bass|λαβρακ|τσιπουρ|bream|σφυριδ|hamachi|corvina|κορβιν|cobia|snapper|συναγρ|turbot|καλκαν|monk|πεσκαν|grouper|ροφο|halib|sole|γλωσσ|eel|unagi|poisson|seriole|sashimi|yellowt|sword|ξιφια|μπαρμπουν/,()=>fillet('#f3d6cf','#ffffff')],
['bacon',/bacon|μπεικ|pancett|πανσετ|prosciut|προσουτ|\bham\b|jambon|ζαμπον|guancial|γκουαντσ|jamon|απακ|speck|lardo/,()=>bacon],
['saus',/sausag|λουκαν|chorizo|τσοριθ|salam|σαλαμ|nduja|merguez|σουτζουκ/,()=>saus],
['mince',/minced|ground (beef|meat|pork|lamb)|\bκιμα|burger pat|kefta/,()=>mince],
['chick',/\bchick(?!p)|κοκορ|κοτοπ|κοτασ|poulet|duck|canard|παπια|turkey|γαλοπ|wings|quail|ορτυκ/,()=>drum('#f0b98a','#fff0dc')],
['lamb',/lamb|αρνι|αρνισ|agneau|\bgoat|κατσικ|\bribs?\b|spare ?rib|παιδακ|\brack\b/,()=>chop],
['meat',/beef|μοσχ|βοδ|veal|βιδελ|pork|χοιρ|wagyu|kobe|angus|steak|brisket|jerky|fillet|φιλετ|meat|κρεασ|κρεατ|venison|ελαφ|sirloin|ribeye|oxtail|ουρα|sweetbread|γλυκαδ|foie|liver|συκωτ|bone|κοκαλ|οστα/,()=>steak],
['tofu',/tofu|τοφου|tempeh/,()=>tofu],
['rice',/rice|ρυζ|\briz\b|risotto|arborio|quinoa|quinua|κινοα|πλιγουρ|bulgur|couscous|κουσκους|fregol|orzo|κριθαρακ|oat|βρωμ|barley|κριθαρ/,(z)=>/quin|κινοα/.test(z)?heap('#f3dcae','#ffffff','#8a5a3a'):heap('#ffffff','#dfe7ec','#c9bfa8')],
['nood',/noodle|spagh|σπαγγ|σπαγετ|lingui|λιγκου|vermic|φιδε|ramen|udon|soba|bucat|taglia|ταλιατ|κανταιφ|kadaif/,()=>noodle('#ffd98a')],
['pasta',/pasta\b|ζυμαρικ|penne|πεν(ν)?εσ|rigat|ριγγατ|ριγατ|makaron|macaron|μακαρον|ραβιολ|raviol|gnocch|νιοκ|lasagn|λαζαν|tortel/,()=>pasta('#ffd98a')],
['phyl',/ph?yllo|filo|φυλλο κρουσ|φυλλα κρουσ|puff|σφολιατ|wonton|gyoza|feuille/,()=>sheetD],
['bread',/bread|ψωμι|crepe|κρεπα|\bpain\b|tacos?\b|brioch|μπριοσ|\bbuns?\b|toast|τοστ|baguett|μπαγκετ|pita|πιτα|tortill|τορτιγ|crouton|κρουτον|focacc|φοκατσ/,()=>loaf],
['dough',/dough|ζυμη|pate sab|σαμπλε|sable|choux|streus|crumbl|τριμμα/,()=>doughy],
['bisc',/biscuit|μπισκοτ|cookie|sponge|παντεσπ|cake|κεικ|genois|dacquois|joconde|savoiard|τσουρεκ|feuillet/,()=>sponge],
['flowr',/\bflower|λουλουδ|\bανθ(ο|η|οσ)\b|\broses?\b|τριανταφ|χαμομηλ|chamom|laven|λεβαντ|hibisc/,()=>flower],
['mast',/mastic|μαστιχ/,()=>seedI('#f3f0d0','#ffffff')],
['sorb',/sorbet|ice cream|παγωτ|gelato/,()=>sh(106,22)+P('M34 54h52L60 108z','#e0a45a',K,3)+C(60,40,27,'#ffb3d1',st())+P('M44 34q4-10 14-12','none','#ffffff',4)],
['ice',/\bice\b|παγο|παγακ/,()=>ice],
['water',/water|νερο|\beau\b/,()=>water],
['salt',/\bsalt|αλατ|maldon|malden|\bsel\b|fleur/,()=>heap('#ffffff','#dfe7ec','#b9c4cc')],
['tea',/\btea\b|τσαι|matcha|\bματσα\b/,(z)=>/matcha|ματσα/.test(z)?heap('#7ab648','#c9e88c'):sprig('#4d8b3a','#6cab4a')],
['color',/colou?r\b|χρωμα/,()=>[['#e4384f',34],['#ffc93c',60],['#3f9a3c',86]].map(([c,x])=>P(`M${x} 36C${x+16} 58 ${x+14} 84 ${x} 84s-16-26 0-48z`,c,K,3)).join('')],
['veg',/vegetab|λαχανικ|legume|mirepoix|πικλα|pickl|kimchi|κιμτσι|tours|τουρσ/,()=>jar('#ff9ab8','#5fae2f')],
['smoke',/smoke|καπνισ/,()=>smoke],
['sauce',/sauce|σαλτσ|dressing|ντρεσ|vinaigr|βινεγκρ|glaze|γλασο|marinad|μαριναδ|tigre|tiger|emulsion|relish/,()=>bowlOf('#d98a4a')],
['pow',/powder|σκονη|πουδρα|σποροι|seeds?\b|mix|μιγμα/,()=>heap('#d9b98a','#fff0d0')],
];
const no=x=>String(x??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/ς/g,'σ');
/* \b in JavaScript knows only Latin letters, so every word gets its own marks: "κρέμα 30g" → "¦κρεμα¦ ¦30¦ ¦g¦" */
const words=x=>(no(x).match(/\p{L}+|\d+/gu)||[]).map(w=>'¦'+w+'¦').join(' ');
const rx=re=>new RegExp(re.source.replace(/ \?/g,'(?:¦ ¦)?').replace(/ (?!¦)/g,'¦ ¦').replace(/¦(?= ¦ ¦)/g,'').replace(/\\b/g,'¦'));
for(const r of ING)r[1]=rx(r[1]);
/* names that the general list below would mistake for something else: checked first, on plain lower-case text */
const FIX=[
  [/(?:\bred|κοκκιν\S*) (?:jalap|χαλαπ)/,'chil'],
[/μοτ[σζ]αρ|mozz|fior di latte|bocconc|μποκοντσιν|burrat|μπουρατ|stracciatel|στρατσιατ/,'burr'],
[/^(?!.*(κρεμα|cream|ζωμο|σαλτσ|sauce|αφροσ|λαδι|πουρε|πατατ|ραβιολ|μπιφτεκ|μαντολατ|νιοκ|frites|σαλατ|mac &|ριζοτ)).*(πεκορ|pecor|parmes|παρμεζ|grana pad|γραβιερ|cheddar|τσενταρ|manchego|\bcomte|gruyer|gouda|γκουντ|fontin|raclett|ricott|ρικοτ|μανουρ|manour|ανθοτυρ|κεφαλοτυρ|scam?orz|scarmorz|χαλλ?ουμ|hallo?um|μυζηθρ|κασερ|τηλεμε|τσαλαφουτ|blue cheese|μπλε τυρι)/,'cheese'],
[/^(?!.*(γαριδ|shrimp|prawn|garlic|ginger|onion|jambon)).*(κιμα.*μοσχ|μοσχ.*κιμα|minced|κιμασ)/,'mince'],
[/^(?!.*(ζωμο|demi|jus|stock|σαλτσ|αλατι)).*(μοσχαρ|μπριζολ|χοιριν|μπιφτεκ|βοδιν|ψαρονεφρ|pull pork)/,'meat'],[/bread pain/,'bread'],
[/τσιπουρα|φαγκρι|snapper|sea ?bream|λαβρακ|seabass|sea bass/,'fishf'],
[/αντζουγ|anchov|σαρδελ/,'anch'],[/γαμπαρ|crevette/,'prawn'],[/\bthon\b/,'tuna'],[/σολωμ/,'salm'],[/αχιβαδ/,'shell'],
[/μοσχολεμον/,'lime'],[/μελιτζανοσαλατ/,'aub'],[/πατζαρ/,'beet'],[/eschalot/,'shallot'],[/ματζουραν|marjoram/,'basil'],[/μοσχοσιταρ|μοσχοκαρυδ|nutmeg/,'cumin'],[/αλατι κρεατ|meat salt/,'salt'],[/νεροκαρδαμ|καρδαμιν/,'cress'],[/darjeel/,'tea'],[/maple|marple/,'syr'],[/κουλουρακ/,'bisc'],[/αμπελοφυλλ/,'leafs'],[/γογγυλ/,'radish'],[/γλυκομπιζελ/,'beans'],[/chestnut(?!.*mush)|καστανο(?!σ)/,'nut'],[/red fruits|κοκκινα φρουτα/,'berr'],[/katakuri/,'flour'],[/(^|\s)αζι\s/,'aji'],[/γκαναζ/,'cremeux'],
[/φρεσκ\S* κρεμμυδι|κρεμμυδι[α]? φρεσκ|fresh onion/,'spring'],[/μαυροδαφν/,'wine'],[/poivron|florin/,'bell'],[/kombucha/,'tea'],[/κολοκασ/,'radish'],
[/αχλαδ|\bpoires?\b|\bpears?\b/,'pear'],[/poireau|\bπρασ[οα]\b|cebette/,'spring'],[/δεντρολ|δενδρολ|rosemar/,'rosem'],
[/μπισκοτ|biscuit|digestive|cookies|πτι μπερ|petit beurre/,'bisc'],[/(self raising|all purpose|corn) flower/,'flour'],[/ανθ(οσ|ο) (μαυρου )?αλατιου|fleur de sel/,'salt'],
[/^(?!.*(ζωμο|stock|jus|powder|σκον|gyros|κιμα|patty)).*(κοτοπουλ|chicken|φτερουγ)/,'chick'],
[/σελινοριζ|celeriac/,'radish'],[/citron vert|lime jus|limes?\b.*jus/,'lime'],[/citron|lemon jus/,'lemon'],[/jus yuzu/,'yuzu'],[/lemon ?gras/,'lgrass'],
[/μαραθοριζ|φιν?οκιο|φοινοκ|fenouil/,'celery'],[/ανιθ/,'dill'],[/κανελλ/,'cinn'],[/καππαρ|capp?er/,'capers'],[/αιχν/,'icing'],[/καρυδοψιχ|pine seed/,'nut'],
[/εσαλωτ|σαλοτσ/,'shallot'],[/κρανμπερ|μπλουμπερ/,'berr'],[/πασιον/,'passion'],[/avocat/,'avo'],[/french fries|^\W*fries/,'potato'],
[/paccheri|πακερι|pappardel|tagliolin|capellet|calamarata|καλαμαρατ|fregola|φρεγκολ/,'pasta'],[/star anice/,'anis'],[/\bgrue\b/,'cocoa'],[/broc+olini/,'brocc'],[/tachini|thaini/,'tahini'],
[/σεληρ|σελερυ|celeri\b/,'celery'],[/\bfigs?\b|συκο|σταφιδ|^(?!.*(huile|oil|pepin)).*raisin/,'tama'],[/ασυρτικ/,'wine'],[/terragon/,'basil'],[/λευκινα/,'white'],
[/pepper ?corns?/,'pepper'],[/cornichon|pickled (baby )?(cucumber|courgette)|cucumber/,'cucum'],[/χουμουσ|hummus/,'bean'],[/buttermilk/,'milk'],
[/ηλιοσπορ|κολοκυθοσπορ|παπαρουνοσπ|λιναροσπ|pepitas|sunflower seed/,'sesame'],[/(φιλετα?|ξυσματα?|fillets?) εσπεριδ|kumquat|κουμ ?κουατ/,'orange'],
[/(seeds?|grains?|σποροι|κοκκ\S*).*(coriander|κολι?αν[δτ]ρ)|(coriander|κολι?αν[δτ]ρ)\S* (seeds?|σπορ|κοκκ)/,'cors'],[/liquid glucose/,'syr'],[/vanilla (liquid|gm)/,'vanil']
];
const KEYS={};for(const r of ING)KEYS[r[0]]=r[2];
const plain=y=>y.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ς/g,'σ');
const UNIT=/¦(γρ?|gr?|grm?s?|grams?|kg|kilo|κιλ[οα]|ml|lt?r?|cl|τεμ|τμχ|pcs?|qs|pm|κσ|κγ|κ|σ)¦/g;
function ing(line){
  const x=String(line).replace(/(χωρίς|χωρις|without|\bno )[^,()]*?(?=ψιλοκ|κομμ|[,()]|$)/gi,' ').replace(/cooking liquids?/gi,' ').replace(/(^|\s)μισ[όήοη](?=\s+\S)/g,' ').replace(/(^|[\s—–-])μεγ[άα]λ\S*/gi,'$1 '),a=x.replace(/\[[^\]]*\]/g,' '),b=a.replace(/\((?!\s*(?:puree|πουρ|powder|σκόν|dried|αποξηρ|τηγαν|fried|smoked|καπν|white|λευκ|άσπρ|red\b|κόκκ|κοκκ|black|μαύρ|πράσιν|green|seed|σπόρ|βούβαλ|βουβαλ|buffal|κομμ|κονκασ|concass|ψιλοκ|καθαρισμ|λεπτ|εμινσ|καρ[έε]|μπρινου|ζουλι|κοφτ|fine |microp|diced|sliced|chopped|τριμμ|grated|στη[νς]? μ[έε]ση))[^)]*\)/gi,' '),T=[];
  for(const v of [b,a]){const m=/^.*(?::\s|\s[—–]\s)(.*)$/.exec(v);if(m)T.push(m[1])}T.push(b,a,x);
  if((b.match(/,\s|\+|;/g)||[]).length>3)return{k:'',y:'',s:svg(box)}; /* a whole recipe on one line: no single picture is right */
  for(const y of T){if(!/[a-zα-ωά-ώ]{2}/i.test(y))continue;
    const z=words(y).replace(UNIT,'').replace(/¦(μια|\d+)¦ ¦φετα¦/g,''),n=plain(y);
    for(const [re,k] of FIX)if(KEYS[k]&&re.test(n))return{k,y,s:svg(KEYS[k](z))};
    for(const [k,re,fn] of ING)if(re.test(z))return{k,y,s:svg(fn(z))}}
  return{k:'',y:'',s:svg(box)};
}

/* ---------- tools ---------- */
const S0=(b)=>svg(b),W='#ffffff',ST='#c9d2d8',PK='#ff74b1';
const TOOL={
knife:[/knife|μαχαιρ|\bcut\b|cutt|\bslic|\bchop(?!s)|\bdice|\bκοβ|κοψ|κομμεν|ψιλοκοβ|julienne|brunoise|ζουλιεν|καρεδακ/,['Μαχαίρι','Knife','Couteau','Nož','包丁','Cuchillo'],()=>P('M58 12q20 16 18 58H48V22q0-12 10-10z','#e6edf1',K,3)+P('M56 24v40','none',W,4)+R(48,70,20,40,7,'#6b3a1c',st())+C(58,82,2.6,'#e6d3ae')+C(58,98,2.6,'#e6d3ae')],
peel:[/peeler|\bpeel|ξεφλουδ|αποφλοιωτ|καθαριζου?με τ/,['Αποφλοιωτής','Peeler','Éplucheur','Ljuštilica','ピーラー','Pelador'],()=>P('M36 18v22q0 14 16 14h16q16 0 16-14V18','none',K,10)+P('M36 18v22q0 14 16 14h16q16 0 16-14V18','none',ST,5)+R(30,14,60,12,4,'#e6edf1',st())+R(50,54,20,54,9,PK,st())+P('M60 66v28','none',W,4)],
mandol:[/mandolin|μαντολιν/,['Μαντολίνο','Mandoline','Mandoline','Mandolina','スライサー','Mandolina'],()=>P('M30 8h52l12 100H18z',W,K,3)+P('M32 20h47l3 24H29z','#dfe7ec')+P('M27 56 86 44l2 14-62 12z','#aab7c0',K,3)+P('M25 78h64l2 22H22z','#dfe7ec')+P('M34 86v8M48 86v8M62 86v8M76 86v8','none',K,2.6)],
grater:[/microplan|\bgrat|τριφτ|\bzest\b|τριβου?με|ξυσμα/,['Τρίφτης','Grater','Râpe','Rende','おろし金','Rallador'],()=>P('M46 16h28l12 88H34z','#e6edf1',K,3)+P('M48 16q0-10 12-10t12 10','none',K,6)+[36,52,68,84].map((y,j)=>[-12,0,12].map(x=>P(`M${60+x+(j%2)*3-5} ${y}q4-7 8 0`,'none',K,2.8)).join('')).join('')],
scale:[/\bscale\b(?! ¦(fish|the))|ζυγαρ|ζυγιζ|\bweigh/,['Ζυγαριά','Scale','Balance','Vaga','はかり','Báscula'],()=>sh(102,46)+P('M20 60h80l8 34q0 6-6 6H18q-6 0-6-6z',W,K,3)+E(60,52,46,9,ST,0,st())+R(38,72,44,18,4,K)+P('M50 81h20','none','#9be15d',5)],
pan:[/sauce ?pan|\bpots?\b|κατσαρολ|\bboil|\bsimmer|βραζ|βρασ|σιγοβρ|μαρμιτ|casserole|bouillir|bring to/,['Κατσαρόλα','Pot','Casserole','Šerpa','鍋','Olla'],()=>sh(100,38)+P('M12 46h74v38q0 14-14 14H26q-14 0-14-14z','#b9c4cc',K,3)+E(49,46,37,9,'#e6edf1',0,st())+P('M86 58h28','none',K,9)+P('M22 60v20','none',W,4)+P('M36 30c-4-5 4-8 0-14M56 30c-4-5 4-8 0-14','none',K,3)],
fry:[/frying pan|skillet|\bpan\b|\bsaut|\bsear|τηγανι\b|σωταρ|σοταρ|σωτε|τσιγαρ|\bsweat|\bwok|plancha|πλακα|πλαντσ|αντικολλητ|poeler/,['Τηγάνι','Frying pan','Poêle','Tiganj','フライパン','Sartén'],()=>sh(86,38)+E(46,62,38,20,'#4a4046',0,st())+E(46,58,30,13,'#6b5d64')+P('M82 56 114 40','none',K,11)+P('M88 53 111 42','none','#8a767e',4)+P('M28 56q8-6 18-6','none',W,3.4)],
fryer:[/deep ?fr[iy]|fryer|φριτεζ|\bfried\b|\bfry\b|τηγανιζ|τηγανισ/,['Φριτέζα','Fryer','Friteuse','Friteza','フライヤー','Freidora'],()=>sh(104,40)+P('M14 44h76v46q0 12-12 12H26q-12 0-12-12z','#b9c4cc',K,3)+E(52,46,38,10,'#ffc93c',0,st())+C(38,45,7,'#d98a2e',st(2))+C(58,48,7,'#e09a3c',st(2))+P('M88 40l24-18','none',K,6)],
oven:[/\bovens?\b|φουρν|\bbake|\broast|\bψην|\bψησ(ιμ|τε)|\bfour\b|degrees|convection/,['Φούρνος','Oven','Four','Rerna','オーブン','Horno'],()=>R(14,14,92,94,9,W,st())+R(24,42,72,54,6,'#3a2a32',st())+P('M30 80h60','none',ST,3)+R(38,62,44,16,7,'#f0bd66')+C(30,28,5,K)+C(46,28,5,K)+R(62,22,32,12,3,'#ff9a3c')],
steam:[/\bsteam|\bατμο|\bατμισ|vapeur/,['Ατμός','Steamer','Vapeur','Parni kuvač','蒸し器','Vaporera'],()=>sh(106,42)+P('M18 58h84v34q0 12-12 12H30q-12 0-12-12z','#e0b26a',K,3)+P('M18 74h84M18 90h84','none','#a87830',3)+E(60,58,42,10,'#f6dd9c',0,st())+P('M40 42c-5-7 5-11 0-20M60 40c-5-7 5-11 0-20M80 42c-5-7 5-11 0-20','none','#8fb8d6',4.5)],
grill:[/\bgrill|σχαρ|\bbbq\b|josper|barbecue|κα[ρν]βουν|robata|χαρκοαλ|charcoal/,['Σχάρα','Grill','Gril','Roštilj','グリル','Parrilla'],()=>P('M22 96c-8-16 8-20 4-36 12 6 12 16 10 22 8-8 8-24 4-34 18 8 22 26 18 38 8-6 8-14 6-24 16 10 24 20 14 34z','#ff8a3c',K,3)+R(10,34,100,10,5,K)+[24,42,60,78,96].map(x=>P(`M${x} 20v34`,'none',K,5)).join('')+P('M12 96h96','none',K,6)],
vac:[/vacuum|sous ?vide|βακουμ|κενο αερ|σακουλ|immersion|ronner|water bath|μπανιο/,['Βακούμ, sous vide','Vacuum, sous vide','Sous vide','Vakuum, sous vide','真空、低温調理','Al vacío, sous vide'],()=>P('M20 24h80v76q0 6-6 6H26q-6 0-6-6z','#dff2fb',K,3)+R(16,14,88,14,4,'#8fd6ff',st())+P('M36 66C36 46 60 42 78 50s14 32-4 38-38 0-38-22z','#d23a4a',K,3)+P('M46 64q4-10 14-11','none','#ffc9c4',4)+P('M30 38l6 10M90 38l-6 10','none',W,4)],
tmx:[/thermom|θερμομιξ|\bthermo\b|\bθερμο\b/,['Thermomix','Thermomix','Thermomix','Thermomix','サーモミックス','Thermomix'],(c)=>sh(110,40)+P('M34 22h52l-6 46H40z','#e9f1f5',K,3)+P('M36 40h47l-3 28H40z',c||'#ffb01f')+P('M40 14h40v9H40z',K)+P('M86 30h12q6 0 6 8v14q0 8-10 8h-10','none',K,5)+P('M26 70h68l6 34q0 6-6 6H26q-6 0-6-6z',W,K,3)+C(60,90,11,PK,st())+P('M60 90l5-6','none',K,3)+R(28,84,14,9,2,'#8fd6ff',st(2))+C(86,90,3.5,K)],
blend:[/\bblend|μπλεντ|vitamix|\bblitz|πολτοπ|robot coupe|ρομποτ|\bprocess(or|ed)?\b|\bmixer blender|\bmixe[rz]\b le/,['Μπλέντερ','Blender','Blender','Blender','ミキサー','Licuadora'],(c)=>sh(110,34)+P('M34 16h52l-7 56H41z','#e9f1f5',K,3)+P('M37 40h46l-4 32H41z',c||'#7fc96a')+R(38,8,44,10,4,K)+P('M38 74h44l6 32H32z',W,K,3)+C(50,92,4.5,PK,st(2.4))+C(68,92,4.5,'#8fd6ff',st(2.4))],
hand:[/hand ?(blend|mixer)|stick blend|bamix|ραβδομπλ|beamer|μπαμιξ/,['Ραβδομπλέντερ','Stick blender','Mixeur plongeant','Štapni mikser','ハンドブレンダー','Batidora de inmersión'],()=>R(46,8,28,46,10,PK,st())+C(60,24,5,W,st(2.4))+R(53,54,14,34,2,ST,st())+P('M42 106q0-20 18-20t18 20z','#e6edf1',K,3)],
mixer:[/\bmixer\b|\bμιξερ|\bhook\b|γαντζ|\bκαδο|kitchenaid|κιτσεναιντ|kitchen machine|\bknead|ζυμων|φτερο\b|ζυμωτ|batteur|paddle/,['Μίξερ','Stand mixer','Robot pâtissier','Mikser','スタンドミキサー','Batidora de pedestal'],()=>sh(110,44)+P('M22 14h62q18 0 18 16t-18 16H22q-8 0-8-16t8-16z',PK,K,3)+P('M78 44h20v50H78z',PK,K,3)+P('M14 94h88q6 0 6 8v6H10v-6q0-8 4-8z',PK,K,3)+P('M22 62h48q0 30-16 32H38q-16-2-16-32z','#dfe7ec',K,3)+P('M46 46v16q0 14 9 12','none',K,4)+C(84,30,5,W,st(2.4))+P('M28 24h30','none','#ffd0e4',4)],
whisk:[/\bwhisk|\bwhip|συρμα|αυγοδαρτ|\bfouett|χτυπ(αμε|ατε|αω|ησ)|χτυπημεν/,['Σύρμα','Whisk','Fouet','Žica za mućenje','泡立て器','Batidor de globo'],()=>P('M78 78 108 108','none',K,11)+P('M82 82 104 104','none',PK,5)+P('M78 78C40 84 10 54 22 22 54 10 84 40 78 78zM78 78C58 74 26 46 22 22 46 26 74 58 78 78zM78 78 22 22','none',K,3)],
spat:[/spatul|σπατουλ|pallet|palette|μαρυζ|maryse|\bfold\b|\bspread|απλων/,['Σπάτουλα','Spatula','Spatule','Špatula','ゴムべら','Espátula'],()=>P('M52 58 98 106','none',K,12)+P('M56 62 95 102','none','#e0a45a',6)+P('M18 16q18-8 32 6l14 14q6 8-2 16t-16 2L28 40Q12 32 18 16z',PK,K,3)+P('M28 24q8-2 16 6','none',W,4)],
bowl:[/\bbowl|\bμπολ\b|μπασιν|\bmarinat|μαριναρ|σαλαδιερ|λεκαν|\btoss\b|cul de poule/,['Μπολ','Bowl','Saladier','Činija','ボウル','Tazón'],()=>sh()+P('M12 46h96q-2 52-36 56H48Q14 98 12 46z','#e6edf1',K,3)+E(60,46,48,12,'#f7fbfd',0,st())+P('M26 62q4 20 18 28','none',W,5)],
sieve:[/\bsi[ei]v|\bsift|strain|σιτα|σινουα|chinois|εταμιν|etamin|κοσκιν|σουρωτ|σουρων|στραγγ|muslin|τουλπαν|passer au|\bdrain/,['Σίτα','Sieve','Tamis','Sito','こし器','Colador fino'],()=>P('M74 52l34-34','none',K,10)+P('M80 46l25-25','none',PK,4.5)+P('M12 48h68q0 36-34 36T12 48z','#e6edf1',K,3)+P('M26 50v22M40 50v32M54 50v32M68 50v22M18 60h58M24 72h44','none','#8a9aa6',2.2)+E(46,48,34,8,'#f7fbfd',0,st())+P('M38 94v12M52 96v12','none','#8fd6ff',5)],
thermo:[/θερμομετρ|thermometer|probe|\bcore temp/,['Θερμόμετρο','Thermometer','Thermomètre','Termometar','温度計','Termómetro'],()=>G(4,3,0,P('M40 84V22a12 12 0 0 1 24 0v62a22 22 0 1 1-24 0z',W,K,3)+C(52,98,13,'#e4384f')+P('M52 96V44','none','#e4384f',8)+P('M74 26h14M74 42h9M74 58h14M74 74h9','none',K,3),.9)],
tray:[/\btray|ταψι|λαμαριν|baking sheet|silpat|σιλπατ|sheet pan|γκαστρο|gastro/,['Ταψί','Tray','Plaque','Pleh','バット','Charola'],()=>sh(92,50)+P('M12 52h96l-10 34H22z',ST,K,3)+P('M20 57h80l-6 22H26z','#eef3f6')+P('M34 64h36','none',W,4)],
paper:[/parchment|baking paper|oven paper|λαδοκολ|αντικολλητικο χαρτ|papier|between 2 papers|χαρτι ψησ/,['Χαρτί ψησίματος','Baking paper','Papier cuisson','Papir za pečenje','クッキングシート','Papel para hornear'],()=>G(60,60,-6,P('M-42-32h84v64h-84z',W,K,3)+P('M28 32q-2-14 16-14l-2 14z','#e6d3ae',K,3)+P('M-28-14h40M-28-2h30','none','#e6d3ae',4))],
film:[/cling ?(film|wrap)|climfil|μεμβραν|φιλμαρ|plastic (foil|wrap)|film/,['Μεμβράνη','Cling film','Film alimentaire','Folija','ラップ','Plástico adherente'],()=>P('M30 40h60v50H30z','#dff2fb',K,3)+P('M30 90q30 22 60 0','none','#8fd6ff',4)+E(30,65,10,25,W,0,st())+E(30,65,4,9,K)+P('M90 40q12 6 12 25t-12 25','#c9ecff',K,3)+P('M44 50v30','none',W,5)],
foil:[/alumin|αλουμιν|\bfoil\b/,['Αλουμινόχαρτο','Foil','Papier aluminium','Alu folija','アルミホイル','Papel aluminio'],()=>P('M20 40l72-18 10 50-70 24z',ST,K,3)+P('M32 46l24 14 26-24M44 80l14-20 32 8','none','#8a9aa6',3)+P('M28 52l8 24','none',W,4)],
siph:[/siphon|σιφον|espuma|εσπουμα|αμπουλ|\bisi\b|\bn2o\b/,['Σιφόν','Siphon','Siphon','Sifon','エスプーマ','Sifón'],()=>sh(110,26)+P('M40 46q0-10 10-12h20q10 2 10 12v54q0 8-8 8H48q-8 0-8-8z','#e4384f',K,3)+R(46,20,28,16,4,ST,st())+P('M74 24h22l6 18','none',K,6)+P('M46 24H30v12','none',K,6)+P('M50 56v34','none','#ffb3bc',5)],
pipe:[/piping|\bpipe[sd]?\b|κορν[εέ]|σακ α ποσ|σακουλα ζαχαρ|\bποσαρ|poche|\bdouille|\bnozzle/,['Κορνέ','Piping bag','Poche à douille','Špric kesa','絞り袋','Manga pastelera'],()=>P('M22 18q34-14 66 0L64 92H54z','#fff6e0',K,3)+P('M26 30q30-10 58 0','none','#e6c98a',4)+P('M53 86h13l-3 22h-7z',ST,K,3)+P('M40 40l10 34','none',W,5)],
sqz:[/squeeze|μπιμπερ|biberon|\bbottle/,['Μπιμπερό','Squeeze bottle','Biberon','Flašica za sos','ソースボトル','Botella dosificadora'],(c)=>sh(110,24)+P('M56 24 57 6h6l1 18z',W,K,3)+P('M42 24h36v9H42z',W,K,3)+P('M38 34h44v66q0 10-10 10H48q-10 0-10-10z',W,K,3)+P('M42 58q10-7 18 0t18 0v42q0 6-6 6H48q-6 0-6-6z',c||'#e4384f')+P('M49 70v24','none',W,4,'opacity=".6"')],
brush:[/\bbrush|πινελ|αλειφ|αλειψ|pinceau|\bglaze ¦(the|with)|γλασαρ/,['Πινέλο','Brush','Pinceau','Četkica','刷毛','Brocha'],()=>P('M40 72 98 14','none',K,13)+P('M46 66 95 17','none','#e0a45a',7)+P('M26 72l22-6 8 8-6 22-20 14Q14 104 26 72z','#fff3cf',K,3)+P('M30 92l12-12M38 98l8-12','none','#c79a4b',2.6)],
pin:[/rolling pin|\broll (out|the dough)|πλαστη|ανοιγου?(με|τε) (φυλλ|τη|το)|sheeter|sfogl/,['Πλάστης','Rolling pin','Rouleau','Oklagija','麺棒','Rodillo'],()=>G(60,60,-38,P('M-54 0H54','none',K,11)+P('M-52 0H52','none','#e4384f',5)+R(-34,-13,68,26,9,'#e0b26a',st())+P('M-24-5h30','none','#fff0c9',4))],
cutter:[/\bcutter|κουπ(ατ|ε)|(cm|metal|steel|pastry|cake) ring|τσερκ|\bmou?ld|φορμα|φορμακ|καλουπ|cercle|\bmoule|stencil|terrine/,['Φόρμα, τσέρκι','Mould, ring','Moule, cercle','Kalup, prsten','型、セルクル','Molde, aro'],()=>sh(98,40)+P('M20 46v38q0 14 40 14t40-14V46',ST,K,3)+E(60,46,40,14,'#eef3f6',0,st())+E(60,48,30,8,'#aab7c0')+P('M30 64v20','none',W,5)],
torch:[/\btorch|φλογιστρ|καμινετ|chalumeau|\bφλοξ/,['Φλόγιστρο','Blowtorch','Chalumeau','Brener','バーナー','Soplete'],()=>R(50,56,30,52,8,'#5b8def',st())+P('M54 56V42h30','none',K,9)+P('M56 52V43h26','none',ST,4)+P('M50 42H38l-28-8q6 8 0 18l28-4h12z','#ff9a3c',K,2.6)+P('M36 42l-16-2 16 5z','#fff1b0')+P('M58 68v28','none','#c9dcff',4)],
dehyd:[/dehydrat|αφυγραντ|αποξηρ|\bdry(ing)? ¦(in|at|for)/,['Αφυγραντήρας','Dehydrator','Déshydrateur','Dehidrator','食品乾燥機','Deshidratador'],()=>R(18,16,84,90,8,W,st())+[36,52,68,84].map(y=>P(`M28 ${y}h64`,'none',K,4)+[38,54,70,84].map((x,i)=>E(x,y-5,6,3,['#ff9a3c','#e4384f','#9be15d','#ffd23f'][i])).join('')).join('')+C(88,25,3,'#e4384f')],
paco:[/pacojet|πακοτζετ|ice cream machine|παγωτομηχαν|παγωτιερ|churn/,['Pacojet, παγωτομηχανή','Pacojet, ice cream machine','Pacojet, sorbetière','Pacojet, mašina za sladoled','パコジェット','Pacojet, máquina de helado'],()=>sh(110,34)+R(34,10,52,34,8,PK,st())+R(44,18,32,12,3,W,st(2.4))+R(52,44,16,14,2,ST,st())+P('M38 58h44l-4 46q0 4-4 4H46q-4 0-4-4z','#e6edf1',K,3)+P('M42 74h36','none','#ffb3d1',9)],
fridge:[/\bfridge|refrigerat|ψυγει|\bchill\b|overnight|frigo|\bfreez|καταψυ|blast chill/,['Ψυγείο','Fridge','Réfrigérateur','Frižider','冷蔵庫','Refrigerador'],()=>R(28,8,64,100,9,'#dff2fb',st())+P('M28 44h64','none',K,3)+P('M40 22v12M40 56v20','none',K,6)+G(72,78,0,P('M0-13V13M-11-6 11 6M-11 6 11-6','none','#5fb4e6',4))],
jarT:[/\bjars?\b|\bβαζ(ο|α|ακι|ακια)\b|glass container|αποστειρωμ|bocal/,['Βάζο','Jar','Bocal','Tegla','瓶','Frasco'],()=>sh(108,32)+R(32,12,56,14,4,ST,st())+P('M34 28h52q6 8 6 16v54q0 8-8 8H36q-8 0-8-8V44q0-8 6-16z',W,K,3)+P('M32 54h56v42q0 6-6 6H38q-6 0-6-6z','#ffc1da')+P('M42 64v24','none',W,5)],
spoon:[/\bspoon|κουταλ(?!ακ)|quenelle|κενελ|\bstir|ανακατ|cuill|\bdrizzl|ladle/,['Κουτάλι','Spoon','Cuillère','Kašika','スプーン','Cuchara'],()=>E(60,34,19,25,'#e6edf1',0,st())+P('M52 22q-6 8-4 20','none',W,4)+P('M60 60v50','none',K,9)+P('M60 62v45','none',ST,4)],
tongs:[/\btongs|τσιμπιδ|λαβιδ|tweezer|pince/,['Τσιμπίδα','Tweezers','Pince','Pinceta','ピンセット','Pinzas'],()=>P('M60 14C44 40 40 70 52 106M60 14C76 40 80 70 68 106','none',K,9)+P('M60 14C46 40 43 70 53 101M60 14C74 40 77 70 67 101','none',ST,4)+C(60,14,6,K)],
};
for(const k in TOOL)TOOL[k][0]=rx(TOOL[k][0]);
const LG=['el','en','fr','sr','ja','es'];
const toolName=(k,l)=>(Object.hasOwn(TOOL,k)?TOOL[k]:null)?.[1][Math.max(0,LG.indexOf(l))]||'';
const toolPic=(k,c)=>Object.hasOwn(TOOL,k)?svg(TOOL[k][2](HX.test(c)?c:'')):'';
/* the tools that the written method names, in the order in which it names them */
function tools(text){
  const z=words(String(text||'').replace(/\[[^\]]*\]/g,' ')),o=[];
  for(const k in TOOL){const i=z.search(TOOL[k][0]);if(i>=0)o.push([i,k])}
  if(!o.some(x=>x[1]==='thermo'||['oven','vac','steam','dehyd'].includes(x[1]))){const i=z.search(/¦(8\d|9\d|1[01]\d)¦ ¦[cκ]¦/);if(i>=0)o.push([i,'thermo'])}
  o.sort((a,b)=>a[0]-b[0]);let L=o.map(x=>x[1]);
  if(L.includes('hand')||L.includes('tmx')&&!/blender|μπλεντ|vitamix/.test(z))L=L.filter(k=>k!=='blend');if(L.includes('fryer')&&!/pan¦|τηγανι¦|σωτ|σοτ|saut|sear/.test(z))L=L.filter(k=>k!=='fry');
  return L;
}

/* ---------- plates: every shape is drawn from above, 10 units to the centimetre, centre at 0,0 ---------- */
const TAU=Math.PI*2,nn=(v,d,lo=-400,hi=400)=>{v=+v;return Number.isFinite(v)?Math.max(lo,Math.min(hi,v)):d};
const co=(c,d)=>(Array.isArray(c)?c:[c]).filter(x=>HX.test(x)).concat(d).slice(0,Math.max(1,(Array.isArray(c)?c:[c]).filter(x=>HX.test(x)).length));
const blob=(x,y,r,seed,wob=.05,n=11)=>{const q=rng(seed),p=[];for(let i=0;i<n;i++){const a=TAU*i/n,k=r*(1+(q()-.5)*2*wob);p.push([x+k*Math.cos(a),y+k*Math.sin(a)])}const m=(a,b)=>`${f((a[0]+b[0])/2)} ${f((a[1]+b[1])/2)}`;let d='M'+m(p[n-1],p[0]);p.forEach((a,i)=>d+=`Q${f(a[0])} ${f(a[1])} ${m(a,p[(i+1)%n])}`);return d+'z'};
/* n points spread evenly in a disc, no two closer than gap */
const spread=(q,r,n,gap)=>{const o=[];for(let t=0;t<n*30&&o.length<n;t++){const a=q()*TAU,k=r*Math.sqrt(q()),x=k*Math.cos(a),y=k*Math.sin(a);if(o.every(p=>(p[0]-x)**2+(p[1]-y)**2>gap*gap))o.push([x,y])}return o};
const around=(a,q)=>a.pts?(a.pts.slice(0,60).map(p=>[nn(p[0],0),nn(p[1],0),nn(p[2],1,.1,6)])):a.ring?Array.from({length:nn(a.n,6,1,40)},(_,i,t=nn(a.a,0)*Math.PI/180+TAU*i/nn(a.n,6,1,40))=>[nn(a.ring,50)*Math.cos(t),nn(a.ring,50)*Math.sin(t),1]):spread(q,nn(a.r,40),nn(a.n,6,1,260),nn(a.gap,(a.s||6)*1.5)).map(p=>[...p,1]);
const solo=(a,q)=>a.pts||a.ring?around(a,q):[[0,0,1]];
const glo=(x,y,r,c)=>C(x+r*.12,y+r*.22,r,K,'opacity=".25"')+C(x,y,r,c)+E(x-r*.32,y-r*.4,r*.3,r*.17,mul(hx(c),1.62),-35);
const SHAPE={
pool:(a,q)=>{const r=nn(a.r,50),c=co(a.c,'#d98a4a')[0],s=nn(a.seed,3),w=nn(a.wob,.045,0,.4);return P(blob(1,4,r*1.02,s,w),mul(c,.78))+P(blob(0,0,r,s,w),c)+P(`M${f(-r*.8)} ${f(-r*.32)}q${f(r*.14)} ${f(-r*.32)} ${f(r*.42)} ${f(-r*.46)}`,'none',mul(c,1.5),Math.max(2,r*.06))},
smear:a=>{const r=nn(a.r,60),w=nn(a.w,16,1,80),c=co(a.c,'#d98a4a')[0],p=t=>`${f(r*Math.cos(t))} ${f(r*Math.sin(t))}`,A=nn(a.a0,150)*Math.PI/180,B=nn(a.a1,280)*Math.PI/180,d=(k)=>`M${p(A)}A${r} ${r} 0 ${Math.abs(B-A)>Math.PI?1:0} ${B>A?1:0} ${p(B)}`;return`<g transform="translate(1 4)">${P(d(),'none',mul(c,.75),w)}</g>`+P(d(),'none',c,w)+P(d(),'none',mul(c,1.4),w*.16)},
zig:a=>{const r=nn(a.r,50),n=nn(a.n,11,3,30),c=co(a.c,'#cfe88c')[0],w=nn(a.w,4,1,20);let d='';for(let i=0;i<n;i++){const t=-r+2*r*i/(n-1),h=Math.sqrt(Math.max(0,(r*1.05)**2-t*t))*(i%2?1:-1);d+=(i?'L':'M')+f(t)+' '+f(h)}return`<g transform="rotate(${nn(a.a,-38)})"><g transform="translate(1 3)">${P(d,'none',mul(c,.62),w)}</g>${P(d,'none',c,w)}</g>`},
dots:(a,q)=>around(a,q).map((p,i)=>{const s=co(a.c,'#e4384f'),z=Array.isArray(a.s)?nn(a.s[i%a.s.length],5,1,40):nn(a.s,5,1,40)*p[2];return glo(p[0],p[1],z,s[i%s.length])}).join(''),
tear:a=>solo(a).map(p=>{const s=nn(a.s,10,2,40)*p[2],c=co(a.c,'#4a1455')[0];return G(p[0],p[1],nn(a.a,25),P('M-10-6a10 10 0 1 1 14 14C14 12 40 14 62 26 34 22-2 22-9 9a10 10 0 0 1-1-15z',c)+E(-4,-5,4,2.4,mul(c,1.6),-30),s/10)}).join(''),
cubes:(a,q)=>{const s=nn(a.s,10,3,40),L=co(a.c,'#ffe9e4');return around({...a,gap:nn(a.gap,s*.86)},q).map((p,i)=>{const c=L[Math.floor(q()*L.length)];return`<g transform="translate(${f(p[0])} ${f(p[1])}) rotate(${f(q()*80-40)})">`+R(-s/2+1,-s/2+2,s,s,1.8,K,'opacity=".22"')+R(-s/2,-s/2+1.2,s,s,1.8,mul(c,.76))+R(-s/2,-s/2,s,s-1.4,1.8,c)+P(`M${f(-s*.28)} ${f(-s*.25)}h${f(s*.32)}`,'none',mul(c,1.55),s*.12)+'</g>'}).join('')},
petals:a=>{const cs=co(a.c,['#b3202f','#a81a2a','#bd2c38']),v=co(a.v,'#f0b3b0')[0];return(a.rings||[[48,48,30,16],[11,46,30,9]]).slice(0,4).map(([r0,L,w,n],j)=>Array.from({length:nn(n,9,1,30)},(_,i)=>{L=nn(L,40);w=nn(w,20);const d=`M0 0C${f(L*.15)} ${f(-w*.75)} ${f(L*.7)} ${f(-w*.8)} ${L} ${f(-w*.12)}C${f(L*1.04)} ${f(w*.5)} ${f(L*.45)} ${f(w*.8)} 0 0z`;return`<g transform="rotate(${f(i*360/n+j*14)}) translate(${nn(r0,0)} 0)">`+`<g opacity=".25" transform="translate(-1 2.6)">${P(d,K)}</g>`+P(d,cs[i%cs.length])+P(`M${f(L*.2)} ${f(-w*.1)}Q${f(L*.5)} ${f(-w*.42)} ${f(L*.84)} ${f(-w*.16)}M${f(L*.35)} ${f(w*.2)}Q${f(L*.6)} ${f(w*.05)} ${f(L*.8)} ${f(w*.2)}`,'none',v,1.2)+'</g>'}).join('')).join('')},
slices:a=>{const n=nn(a.n,5,1,20),w=nn(a.w,30),h=nn(a.h,60),st0=nn(a.step,w*.55),c=co(a.c,'#d23a5a')[0],e=co(a.e,mul(c,.6))[0],cv=nn(a.curve,0),x0=-(n-1)/2*st0;return`<g transform="rotate(${nn(a.a,0)})">`+Array.from({length:n},(_,i)=>{const t=n>1?i/(n-1)*2-1:0;return`<g transform="translate(${f(x0+i*st0)} ${f(cv*t*t)}) rotate(${f(cv*t*.5+nn(a.tilt,8))})">`+R(-w/2+2,-h/2+3,w,h,w*.34,K,'opacity=".28"')+R(-w/2,-h/2,w,h,w*.34,e)+R(-w/2+2.6,-h/2+2.8,w-5.2,h-5.6,w*.28,c)+P(`M${f(-w*.14)} ${f(-h*.3)}q${f(w*.26)} ${f(h*.24)} ${f(-w*.02)} ${f(h*.52)}`,'none',mul(c,1.35),1.4)+'</g>'}).join('')+'</g>'},
disc:a=>{const r=nn(a.r,50),c=co(a.c,'#e2a03f')[0],q=rng(4);let b=C(1.5,4,r*1.01,K,'opacity=".28"')+P(blob(0,0,r,8,nn(a.wob,.015,0,.3),18),mul(c,.78))+P(blob(0,0,r*.95,8,nn(a.wob,.015,0,.3),18),c);if(a.sp)for(let i=0;i<34;i++){const t=q()*TAU,k=r*.93*Math.sqrt(q());b+=E(k*Math.cos(t),k*Math.sin(t),1.6+q()*3,1+q()*1.6,i%2?mul(c,.8):mul(c,1.45),q()*180)}return b},
fil:a=>{const w=nn(a.w,80),h=nn(a.h,44),c=co(a.c,'#e8a14a')[0],k=co(a.k,mul(c,.55))[0];return`<g transform="rotate(${nn(a.a,-18)})">`+R(-w/2+2,-h/2+4,w,h,h*.34,K,'opacity=".28"')+R(-w/2,-h/2+2,w,h,h*.34,mul(c,.7))+R(-w/2,-h/2,w,h,h*.34,c)+(a.marks?[-.3,-.1,.1,.3].map(t=>P(`M${f(w*t-5)} ${f(-h*.36)}l10 ${f(h*.72)}`,'none',k,3.4)).join(''):[-.26,-.02,.22].map(t=>P(`M${f(w*t)} ${f(-h*.38)}q${f(w*.09)} ${f(h*.38)} 0 ${f(h*.76)}`,'none',k,1.8)).join(''))+P(`M${f(-w*.38)} ${f(-h*.26)}q${f(w*.12)} ${f(-h*.1)} ${f(w*.26)} ${f(-h*.1)}`,'none',mul(c,1.6),3)+'</g>'},
chop:a=>solo(a).map((p,i)=>G(p[0],p[1],nn(a.a,-60)+i*nn(a.da,0),P('M14-4 62-22','none',K,7,'opacity=".25" transform="translate(1 4)"')+P('M14-4 62-22','none','#d9b98a',7)+P('M14-4 62-23','none','#fff3e2',4.5)+P('M-26 4C-30-14-10-22 8-18c16 4 22 16 14 28-10 12-30 12-40 6-6-3-7-7-8-12z',K,'','','opacity=".25" transform="translate(1 4)"')+P('M-26 4C-30-14-10-22 8-18c16 4 22 16 14 28-10 12-30 12-40 6-6-3-7-7-8-12z','#7a3a22')+P('M-20 3C-22-9-7-15 5-12c11 3 15 11 9 19-7 8-20 8-27 4-4-2-6-5-7-8z','#a8502f')+P('M-14-8l22 16M-2-12l16 12M-20 0l16 12','none','#4a2014',2.4)+P('M-17-3q4-6 12-7','none','#d98a5a',2),p[2])).join(''),
leaf:(a,q)=>{const c=co(a.c,'#3f9a3c')[0],d=co(a.d,mul(c,1.3))[0];return around({...a,gap:nn(a.gap,6)},q).map(p=>{const s=nn(a.s,1,.2,5)*p[2]*(.85+q()*.3);return`<g transform="translate(${f(p[0])} ${f(p[1])}) rotate(${f(q()*360)}) scale(${f(s*10)/10})">`+P('M0 9C.5 4 0 2 0 0','none','#a8d98d',1.3)+P('M0 0C-7 1-9-3.500-6.500-7-2.500-7.500 0-4 0 0z',c)+P('M0 0C7 .5 8.500-4.500 5.500-7.500 1-7.500-.5-3.500 0 0z',d)+'</g>'}).join('')},
big:(a,q)=>{const c=co(a.c,'#6cc15a')[0];return around({...a,gap:nn(a.gap,16)},q).map(p=>`<g transform="translate(${f(p[0])} ${f(p[1])}) rotate(${f(q()*360)}) scale(${f(nn(a.s,1,.2,5)*p[2])})">`+P('M0 20C-15 14-16-8 0-24 16-8 15 14 0 20z',K,'','','opacity=".2" transform="translate(1 2.500)"')+P('M0 20C-15 14-16-8 0-24 16-8 15 14 0 20z',c)+P('M0 18V-18M0 6l-7-6M0 6l7-6M0-5l-6-5M0-5l6-5','none',mul(c,1.4),1.4)+'</g>').join('')},
bits:(a,q)=>{const L=co(a.c,['#fff3cf','#e9c98a','#2c2024']),s=nn(a.s,1.6,.4,20);return around({...a,gap:nn(a.gap,s*1.3)},q).map(p=>{const c=L[Math.floor(q()*L.length)],z=s*p[2];return a.sq?`<g transform="translate(${f(p[0])} ${f(p[1])}) rotate(${f(q()*90)})">${R(-z,-z+.8,z*2,z*2,z*.4,mul(c,.7))}${R(-z,-z,z*2,z*2-.6,z*.4,c)}</g>`:C(p[0]+.4,p[1]+.8,z,mul(c,.6))+C(p[0],p[1],z,c)}).join('')},
rasp:a=>around(a,rng(3)).map((p,i)=>{const r=nn(a.s,9,2,40)*p[2];let g=C(p[0]+1,p[1]+2,r,K,'opacity=".25"')+C(p[0],p[1],r,'#b3123f');[[.68,9],[.3,4]].forEach(([k,n])=>{for(let j=0;j<n;j++){const t=TAU*j/n+k+i;g+=C(p[0]+r*k*Math.cos(t),p[1]+r*k*Math.sin(t),r*.29,j%2?'#d42455':'#e0305f')+C(p[0]+r*k*Math.cos(t)-r*.08,p[1]+r*k*Math.sin(t)-r*.09,r*.08,'#ffc2d3')}});return g+C(p[0],p[1],r*.13,'#7d0a2a')}).join(''),
half:(a,q)=>around(a,q).map(p=>{const r=nn(a.s,9,2,40)*p[2],c=co(a.c,'#e4384f')[0];return`<g transform="translate(${f(p[0])} ${f(p[1])}) rotate(${f(q()*180)})">`+C(.6,2,r,K,'opacity=".25"')+C(0,0,r,mul(c,.85))+C(0,0,r*.84,mul(c,1.3))+[0,120,240].map(t=>`<g transform="rotate(${t})">`+E(0,-r*.44,r*.27,r*.2,c)+C(-r*.08,-r*.45,r*.05,'#fff0c0')+C(r*.1,-r*.4,r*.05,'#fff0c0')+'</g>').join('')+'</g>'}).join(''),
straw:(a,q)=>around(a,q).map(p=>{const s=nn(a.s,1,.2,5)*p[2];return`<g transform="translate(${f(p[0])} ${f(p[1])}) rotate(${f(q()*360)}) scale(${f(s*10)/10})">`+P('M0 12C-9 7-12-3-8-9-4-13 4-13 8-9 12-3 9 7 0 12z',K,'','','opacity=".22" transform="translate(1 2)"')+P('M0 12C-9 7-12-3-8-9-4-13 4-13 8-9 12-3 9 7 0 12z','#e4384f')+P('M0 8C-5 4-7-2-5-6-2-9 2-9 5-6 7-2 5 4 0 8z','#ff9a9a')+P('M0 5C-2 2-3-2-2-4 0-6 0-6 2-4 3-2 2 2 0 5z','#fff0ea')+'</g>'}).join(''),
rings:(a,q)=>{const c=co(a.c,'#5aa845')[0];return around({...a,gap:nn(a.gap,(+a.s||4)*2)},q).map(p=>{const r=nn(a.s,4,1,60)*p[2]*(.85+q()*.3),w=nn(a.w,r*.45,.5,20);return C(p[0]+.6,p[1]+1.4,r,'none',`stroke="${K}" stroke-opacity=".22" stroke-width="${f(w)}"`)+C(p[0],p[1],r,'none',`stroke="${mul(c,.82)}" stroke-width="${f(w)}"`)+C(p[0],p[1]-w*.1,r,'none',`stroke="${c}" stroke-width="${f(w*.6)}"`)}).join('')},
arcs:(a,q)=>{const L=co(a.c,['#d6246e','#e84a8b','#c01a5e','#f06aa2']);return around({...a,gap:nn(a.gap,2)},q).map(p=>{const r=nn(a.s,14,2,80)*(.7+q()*.6),w=nn(a.w,4,1,20),c=L[Math.floor(q()*L.length)],d=`M${f(-r)} 0A${f(r)} ${f(r)} 0 0 1 ${f(r)} 0`;return`<g transform="translate(${f(p[0])} ${f(p[1])}) rotate(${f(a.a==null?q()*360:nn(a.a,0))})"><g opacity=".2" transform="translate(1 2)">${P(d,'none',K,w)}</g>${P(d,'none',c,w)}${P(d,'none',mul(c,1.6),w*.34)}</g>`}).join('')},
threads:(a,q)=>{const r=nn(a.r,40),L=co(a.c,'#ffd98a'),w=nn(a.w,4,.5,20);let b='';for(let i=0;i<nn(a.n,22,1,90);i++){const t=q()*TAU,k=r*.75*Math.sqrt(q()),l=r*(.4+q()*.6),x=k*Math.cos(t),y=k*Math.sin(t),u=q()*TAU,d=`M${f(x-l/2*Math.cos(u))} ${f(y-l/2*Math.sin(u))}Q${f(x+(q()-.5)*l)} ${f(y+(q()-.5)*l)} ${f(x+l/2*Math.cos(u))} ${f(y+l/2*Math.sin(u))}`,c=L[i%L.length];b+=P(d,'none',mul(c,.7),w+1.4)+P(d,'none',c,w)}return b},
sticks:(a,q)=>{const L=co(a.c,'#7ab648'),w=nn(a.w,5,1,40),h=nn(a.h,50);return around({...a,gap:nn(a.gap,w)},q).map((p,i)=>{const c=L[i%L.length];return`<g transform="translate(${f(p[0])} ${f(p[1])}) rotate(${f(nn(a.a,0)+(q()-.5)*nn(a.j,30))})">`+R(-h/2+1,-w/2+2,h,w,w/2,K,'opacity=".25"')+R(-h/2,-w/2,h,w,w/2,mul(c,.8))+R(-h/2,-w/2,h,w*.66,w/3,c)+'</g>'}).join('')},
prawn:a=>solo(a).map((p,i)=>G(p[0],p[1],nn(a.a,0)+i*nn(a.da,160),`<g transform="translate(-60 -62)">${P('M92 34C64 14 24 28 24 64c0 26 24 38 44 30l-4-16c-14 4-22-6-20-18 2-16 24-20 40-6z',K,'','','opacity=".25" transform="translate(2 6)"')+P('M92 34C64 14 24 28 24 64c0 26 24 38 44 30l-4-16c-14 4-22-6-20-18 2-16 24-20 40-6z','#ff8a5c')+P('M84 32C62 20 32 32 32 62','none','#ffc4a4',5)+P('M46 32l10 14M30 46l16 8M26 66l18-2M36 86l12-12','none','#d9512f',3.4)+P('M68 94l20 8-6-14 10-8-24-2z','#ff6a3d')}</g>`,nn(a.s,.5,.1,3)*p[2])).join(''),
quen:a=>solo(a).map(p=>{const c=co(a.c,'#ffe9bf')[0],d='M-28 0C-18-15 12-17 28-2 14 14-16 14-28 0z';return G(p[0],p[1],nn(a.a,-25),`<g opacity=".25" transform="translate(1.5 4)">${P(d,K)}</g>`+P(d,mul(c,.86))+P('M-25-1C-16-14 11-15 25-2 12 7-14 8-25-1z',c)+P('M-15-6Q0-12 14-6','none',mul(c,1.6),2.4),nn(a.s,1,.2,5)*p[2])}).join(''),
peak:(a,q)=>around(a,q).map(p=>{const r=nn(a.s,12,2,50)*p[2],c=co(a.c,'#fffdf6')[0];return C(p[0]+1,p[1]+2.6,r,K,'opacity=".22"')+C(p[0],p[1],r,mul(c,.88))+C(p[0],p[1]-r*.05,r*.84,c)+P(`M${f(p[0]-r*.55)} ${f(p[1]+r*.1)}q${f(r*.2)} ${f(-r*.7)} ${f(r*.75)} ${f(-r*.5)}q${f(r*.4)} ${f(r*.3)} ${f(-r*.05)} ${f(r*.62)}q${f(-r*.36)} ${f(r*.05)} ${f(-r*.2)} ${f(-r*.28)}`,'none',a.k?co(a.k,'#c98a45')[0]:mul(c,.8),r*.13)}).join(''),
shard:(a,q)=>{const c=co(a.c,'#c9285a')[0];return around(a,q).map((p,i)=>{const s=nn(a.s,18,3,90)*p[2];return`<g transform="translate(${f(p[0])} ${f(p[1])}) rotate(${f(nn(a.a,q()*360)+i*nn(a.da,70))})">`+P(blob(1.4,3,s,i+3,.2,7),K,'','','opacity=".25"')+P(blob(0,0,s,i+3,.2,7),c,mul(c,.7),1.2)+[0,1,2,3,4,5,6].map(()=>C((q()-.5)*s*1.3,(q()-.5)*s*1.3,s*(.05+q()*.09),mul(c,1.45))).join('')+P(`M${f(-s*.6)} ${f(-s*.3)}q${f(s*.3)} ${f(-s*.5)} ${f(s*.8)} ${f(-s*.45)}`,'none',mul(c,1.6),s*.07)+'</g>'}).join('')},
burr:a=>{const r=nn(a.r,36);return C(2,5,r,K,'opacity=".25"')+P(blob(0,0,r,6,.03,12),'#e6e0dc')+P(blob(-1,-2,r*.95,6,.03,12),'#fffefb')+P(`M${f(-r*.6)} ${f(-r*.3)}q${f(r*.2)} ${f(-r*.36)} ${f(r*.5)} ${f(-r*.42)}`,'none','#ffffff',4)+P(`M${f(r*.06)} ${f(r*.06)}q-14-10-5-20 5 6 10 0 9 10-5 20zM${f(-r*.3)} ${f(r*.4)}q${f(r*.4)} ${f(r*.16)} ${f(r*.8)}-4`,'#fffdf8','#d9cfc9',1.8)},
wedge:a=>{const r=nn(a.r,80);return`<g transform="rotate(${nn(a.a,0)})">`+[[K,1,4,' opacity=".25"'],['#3f8f3c',0,0,'']].map(([c,x,y,o])=>`<g transform="translate(${x} ${y-r*.42})"${o}>${P(`M${-r} 0A${r} ${r} 0 0 0 ${r} 0z`,c)}</g>`).join('')+`<g transform="translate(0 ${f(-r*.42)})">`+P(`M${f(-r*.95)} 0A${f(r*.95)} ${f(r*.95)} 0 0 0 ${f(r*.95)} 0z`,'#e4f3cf')+P(`M${f(-r*.88)} 0A${f(r*.88)} ${f(r*.88)} 0 0 0 ${f(r*.88)} 0z`,'#ec4355')+P(`M${f(-r*.7)} 6h${f(r*.5)}`,'none','#ff9aa4',3)+[[-.6,.2],[-.3,.5],[0,.7],[.3,.5],[.6,.2]].map(([x,y])=>E(x*r,y*r,1.8,3,K,x*-50)).join('')+'</g></g>'},
foam:(a,q)=>{const r=nn(a.r,30),c=co(a.c,'#f6f7e6')[0];let b=P(blob(1,3,r,5,.08,12),K,'','','opacity=".2"')+P(blob(0,0,r,5,.08,12),mul(c,.9));spread(q,r*.92,nn(a.n,46,6,140),r*.13).forEach(p=>b+=C(p[0],p[1],r*(.07+q()*.1),c,`stroke="${mul(c,.82)}" stroke-width=".9"`));return b},
bun:a=>solo(a).map(p=>{const r=nn(a.s,22,3,90)*p[2];return C(p[0]+1.4,p[1]+4,r,K,'opacity=".25"')+C(p[0],p[1],r,'#c9731f')+C(p[0]-r*.04,p[1]-r*.07,r*.9,'#df9135')+E(p[0]-r*.12,p[1]-r*.26,r*.6,r*.46,'#eda94c',-12)+P(`M${f(p[0]-r*.56)} ${f(p[1]-r*.3)}q${f(r*.2)} ${f(-r*.38)} ${f(r*.6)} ${f(-r*.42)}`,'none','#ffe0a6',r*.09)}).join(''),
grain:(a,q)=>{const r=nn(a.r,60),L=co(a.c,['#ffd6d0','#fff0ea']);let b=P(blob(1,4,r,7,.05,13),K,'','','opacity=".22"')+P(blob(0,0,r,7,.05,13),mul(L[0],.94));spread(q,r*.93,nn(a.n,170,20,320),r*.075).forEach((p,i)=>b+=E(p[0],p[1],r*.062,r*.036,L[i%L.length],q()*180,`stroke="${mul(L[i%L.length],.8)}" stroke-width=".7"`));return b},
gem:a=>solo(a).map((p,i)=>G(p[0],p[1],nn(a.a,-30)+i*180,P('M0 34C-24 30-26-6-14-26-6-38 6-38 14-26 26-6 24 30 0 34z',K,'','','opacity=".25" transform="translate(1 4)"')+P('M0 34C-24 30-26-6-14-26-6-38 6-38 14-26 26-6 24 30 0 34z','#6cb04a')+P('M0 31C-15 26-17-4-9-20-4-28 4-28 9-20 17-4 15 26 0 31z','#c9e68f')+P('M0 28C-6 20-7 2-3-10-1-15 1-15 3-10 7 2 6 20 0 28z','#f7fbdc')+P('M-13-18q-4 18 0 34M13-18q4 18 0 34','none','#a8d470',1.6),nn(a.s,1,.2,4)*p[2])).join(''),
bottle:a=>{const c=co(a.c,'#4a1455')[0];return`<g transform="translate(${nn(a.x,0)} ${nn(a.y,-40)}) scale(${nn(a.s,.4,.1,2)})">`+P('M-4 0h8l3 58h-14z',c)+P('M-7 0-12-70H12L7 0z','#ffffff',K,4)+P('M-34-70H34v-20H-34z','#ffffff',K,4)+P('M-40-92H40V-262q0-26-40-26t-40 26z','#ffffff',K,4)+P('M-35-96H35V-206q-18-10-36-2t-34-2z',c)+P('M-24-112V-190','none','#ffffff',7,'opacity=".45"')+'</g>'},
siphon:a=>{const c=co(a.c,'#f6f7e6')[0];return`<g transform="translate(${nn(a.x,0)} ${nn(a.y,-40)}) scale(${nn(a.s,.4,.1,2)})">`+P('M-10 0h20l8 50h-36z',c)+P('M-10 2-14-34h28l-4 36z','#ffffff',K,4)+P('M-26-34h52v-26h-52z','#c9d2d8',K,4)+P('M26-50l44-20','none',K,9)+P('M-38-62h76v-120q0-34-38-34t-38 34z','#e4384f',K,4)+P('M-22-84v-86','none','#ffb3bc',9)+'</g>'},
glass:a=>{const L=(a.c||[]).slice(0,6);let y=62,b=P('M-46-62h92l-10 130q-1 8-9 8h-54q-8 0-9-8z','#ffffff',K,3);const H=124/Math.max(1,L.length+.6);L.forEach((c,i)=>{const w0=33+(62-y)*.075,w1=33+(62-y+H)*.075;b+=P(`M${f(-w0)} ${f(y)}h${f(w0*2)}L${f(w1)} ${f(y-H)}h${f(-w1*2)}z`,hx(c));y-=H});return`<g transform="scale(${nn(a.s,1,.2,3)})">${b}${P('M-36-46l6 90','none','#ffffff',5,'opacity=".6"')}</g>`},
};
const at=(s,b)=>s.x||s.y?`<g transform="translate(${nn(s.x,0)} ${nn(s.y,0)})">${b}</g>`:b;
const one=(s,i=0)=>{const F=s&&Object.hasOwn(SHAPE,s.t)&&SHAPE[s.t];return F?(s.t==='bottle'||s.t==='siphon'?F(s):at(s,F(s,rng(nn(s.seed,i*7+11,0,1e6))))):''};
const many=L=>(Array.isArray(L)?L:[]).slice(0,14).map(one).join('');
const plateR=p=>nn(p?.d,26,10,44)*5;
/* the empty plate, seen from above */
function dish(p){const r=plateR(p),c=co(p?.c,'#ffffff')[0],dark=parseInt(c.slice(1,3),16)<130,line=dark?mul(c,1.18):mul(c,.92);return C(2,5,r*1.012,K,'opacity=".16"')+C(0,0,r,c)+C(0,0,r*(p?.deep?.72:.86),p?.deep?(dark?mul(c,1.07):mul(c,.975)):'none',`stroke="${line}" stroke-width="1.4"`)}
const pin=(x,y,n,tx,ty,s)=>P(`M${f(x)} ${f(y)}L${f(tx)} ${f(ty)}`,'none',K,s*.11)+C(tx,ty,s*.22,K)+C(x,y,s,K)+`<text x="${f(x)}" y="${f(y+s*.37)}" font-size="${f(s*1.05)}" font-weight="800" fill="#ffffff" text-anchor="middle">${n}</text>`;
/* plan: pins go to the angle that each layer gives, or evenly round the rim */
function plan(d,pins,label){
  const r=plateR(d.plate),L=(d.layers||[]).slice(0,9),s=r*.068,V=r*(pins?1.2:1.06);let b=dish(d.plate)+L.map(x=>many(x.d)).join('');
  if(pins)L.forEach((x,i)=>{const a=nn(x.pin?.[0],-150+i*360/L.length)*Math.PI/180;b+=pin(r*1.1*Math.cos(a),r*1.1*Math.sin(a),i+1,nn(x.pin?.[1],r*.4*Math.cos(a)),nn(x.pin?.[2],r*.4*Math.sin(a)),s)});
  return svg(b,`${f(-V)} ${f(-V)} ${f(V*2)} ${f(V*2)}`,label);
}
/* exploded view: the same drawings laid flat, one floor for each layer, the lowest at the bottom */
const FLAT=.36;
function floor(x,p){const r=plateR(p),k=100/r;const b=x?many(x.d):dish(p);let u='';if(x&&x.h){SH=.6;const n=Math.min(6,Math.ceil(nn(x.h,0,0,8)*2));for(let i=n;i>0;i--)u+=`<g transform="translate(0 ${f(i*3.2)}) scale(${f(k*100)/100} ${f(k*FLAT*100)/100})">${many(x.d)}</g>`;SH=1}
  return svg(`<path d="M-88 -44V44M88-44V44" fill="none" stroke="${K}" stroke-width="1" stroke-dasharray="2 5" opacity=".55"/>`+(x?'':E(0,8,100,37,K,0,'opacity=".15"'))+u+`<g transform="scale(${+k.toFixed(3)} ${+(k*FLAT).toFixed(3)})">${b}</g>`,'-108 -44 216 88')}
/* from the side: what comes later rests on what is already there; heights are drawn double so that they show */
function side(d,label){
  const r=plateR(d.plate),k=128/r,cm=20,H=new Float32Array(321),q=rng(9),deep=d.plate?.deep,pc=co(d.plate?.c,'#ffffff')[0];
  const put=(x,w,h)=>{let a=Math.max(0,Math.round(x-w+160)),z=Math.min(320,Math.round(x+w+160)),m=0;for(let i=a;i<=z;i++)m=Math.max(m,H[i]);for(let i=a;i<=z;i++)H[i]=m+h;return -m};
  const cube=(x,s,c)=>{const y=put(x,s*.42,s*.92);return`<g transform="rotate(${f(q()*14-7)} ${f(x)} ${f(y-s/2)})">${R(x-s/2,y-s,s,s,2.4,c,`stroke="${mul(c,.72)}" stroke-width="1.2"`)}</g>`};
  const F={
  flat:(w,h,c)=>{h=Math.max(6,h);const y=put(0,w*.94,h*.92);return P(`M${f(-w)} ${f(y)}q2 ${f(-h)} 14 ${f(-h)}H${f(w-14)}q12 0 14 ${f(h)}z`,c,mul(c,.75),1.2)+P(`M${f(-w+16)} ${f(y-h+3)}h${f(w*.5)}`,'none',mul(c,1.5),2)},
  pile:(w,h,c,L)=>{let b='';const s=11,rows=Math.max(1,Math.round(h/s)+1);for(let j=0;j<rows;j++){const ww=w*(1-j*.17),n=Math.max(2,Math.floor(ww*2/s));for(let i=0;i<n;i++)b+=cube(-ww+s/2+i*(ww*2-s)/(n-1),s,L[Math.floor(q()*L.length)])}return b},
  bits:(w,h,c,L)=>{let b='';const n=Math.max(4,Math.round(w/8));for(let i=0;i<n;i++)b+=cube(-w+w*2*(i+.5)/n+(q()-.5)*6,10,L[i%L.length]);return b},
  balls:(w,h,c,L)=>{let b='';const n=Math.max(3,Math.round(w/14));for(let i=0;i<n;i++){const x=-w+w*2*(i+.5)/n,z=L[i%L.length],y=put(x,5,10)-6;b+=C(x,y,6.5,z,`stroke="${mul(z,.7)}" stroke-width="1.2"`)+C(x-2,y-2.4,1.7,mul(z,1.6))}return b},
  dust:(w,h,c,L)=>{let b='';for(let i=0;i<w/2.6;i++){const x=(q()*2-1)*w;b+=C(x,put(x,1,1)-1.2,1.7,L[Math.floor(q()*L.length)])}return b},
  leaf:(w,h,c,L)=>{let b='';for(let i=0;i<4;i++){const x=-w+w*2*i/3,y=put(x,3,0),z=L[i%L.length];b+=`<g transform="translate(${f(x)} ${f(y)}) rotate(${f(x*.7)}) scale(.82)">${P('M0 1V-13','none','#8cc56a',2)+P('M0-13C-11-11-14-20-9-25-2-26 0-20 0-13z',z)+P('M0-13C11-11 14-20 8-26 1-26 0-20 0-13z',mul(z,1.3))}</g>`}return b},
  wave:(w,h,c)=>[0,1,2].map(i=>{const y=put(0,w*.9,h/3+1)-3;let e=`M${f(-w)} ${f(y)}`;for(let j=0;j<14;j++)e+=`q${f(w/14)} ${(j+i)%2?-4:4} ${f(w/7)} 0`;return P(e,'none',[mul(c,.75),c,mul(c,1.3)][i],5)}).join(''),
  folds:(w,h,c,L)=>{let b='';const n=Math.max(4,Math.round(w/9)),t=Math.max(7,h*.6),y0=put(0,w*.96,t*.95)-t/2;for(let i=0;i<n;i++){const x=-w+w*2*(i+.5)/n,y=y0,z=L[i%L.length];b+=P(`M${f(x-w/n-3)} ${f(y+2)}q${f(w/n)} ${-7-i%3*3} ${f(w/n*2+6)} 0`,'none',mul(z,.8),t)+P(`M${f(x-w/n-2)} ${f(y+.5)}q${f(w/n)} ${-7-i%3*3} ${f(w/n*2+4)} 0`,'none',z,t*.68)}return b},
  drip:(w,h,c)=>{let b='';const n=Math.max(4,Math.round(w/12));for(let i=0;i<n;i++){const x=-w+w*2*(i+.5)/n,y=put(x,5,5);b+=E(x,y-2,7,4.4,c,0,`stroke="${mul(c,.72)}" stroke-width="1"`)}return b},
  block:(w,h,c)=>{const y=put(0,w*.96,h);return R(-w,y-h,w*2,h,Math.min(9,h*.35),c,`stroke="${mul(c,.62)}" stroke-width="2"`)+P(`M${f(-w+9)} ${f(y-h+5)}h${f(w*.7)}`,'none',mul(c,1.6),3)},
  dome:(w,h,c)=>{const y=put(0,w*.6,h*.94);for(let x=-w;x<=w;x++){const i=Math.round(x+160);H[i]=Math.max(H[i]-0,-y+h*Math.sqrt(Math.max(0,1-(x/w)**2))*.96)}for(let x=-Math.round(w*.6);x<=w*.6;x++)H[Math.round(x+160)]=-y+h*Math.sqrt(1-(x/w)**2)*.98;return P(`M${f(-w)} ${f(y)}C${f(-w*1.05)} ${f(y-h*1.3)} ${f(w*1.05)} ${f(y-h*1.3)} ${f(w)} ${f(y)}z`,c,mul(c,.8),1.8)+P(`M${f(-w*.62)} ${f(y-h*.5)}q${f(w*.16)} ${f(-h*.32)} ${f(w*.5)} ${f(-h*.36)}`,'none','#ffffff',4)},
  peaks:(w,h,c)=>{let b='';const n=4,z=w/n;for(let i=0;i<n;i++){const x=-w+z*(2*i+1),y=put(x,z*.8,h*.7);b+=P(`M${f(x-z)} ${f(y)}C${f(x-z*1.2)} ${f(y-h*.6)} ${f(x-3)} ${f(y-h*.6)} ${f(x+2)} ${f(y-h)}C${f(x+3)} ${f(y-h*.6)} ${f(x+z*1.2)} ${f(y-h*.6)} ${f(x+z)} ${f(y)}z`,c,'#d9cfc0',1.4)+P(`M${f(x-3)} ${f(y-h*.72)}q5-3 5 ${f(-h*.26)} 1 ${f(h*.2)} 5 ${f(h*.28)}`,'#c9843c')}return b},
  rings:(w,h,c)=>[-.45,.45].map((t,i)=>{const x=w*t,y=put(x,w*.45,8)-6;return E(x,y,w*.5,6,'none',i?-8:6,`stroke="${mul(c,.8)}" stroke-width="7"`)+E(x,y-1,w*.5,6,'none',i?-8:6,`stroke="${c}" stroke-width="4"`)}).join(''),
  prawn:(w,h,c)=>[-1,1].map(t=>{const x=t*w*.5,y=put(x,w*.4,20);return P(`M${f(x-t*w*.42)} ${f(y-3)}q${f(t*w*.1)} -24 ${f(t*w*.46)} -20 ${f(t*w*.34)} 6 ${f(t*w*.26)} 18`,'none',mul(c,.75),12)+P(`M${f(x-t*w*.42)} ${f(y-4)}q${f(t*w*.1)} -23 ${f(t*w*.46)} -19 ${f(t*w*.34)} 6 ${f(t*w*.26)} 18`,'none',c,8.5)}).join(''),
  chops:(w,h,c)=>[-1,0,1].map(t=>{const x=t*w*.55,y=put(x,w*.24,h*.5);return P(`M${f(x+6)} ${f(y-h*.45)}l${f(w*.42)} ${f(-h*1.15)}`,'none','#d9b98a',8)+P(`M${f(x+6)} ${f(y-h*.45)}l${f(w*.42)} ${f(-h*1.15)}`,'none','#fff3e2',5)+E(x,y-h*.36,w*.33,h*.4,c,-14,`stroke="${mul(c,.6)}" stroke-width="2"`)+P(`M${f(x-w*.16)} ${f(y-h*.46)}l${f(w*.2)} ${f(h*.2)}`,'none',mul(c,.5),3)}).join(''),
  };
  let b='';for(const x of(d.layers||[]).slice(0,9)){const [t,w,dx,u]=Array.isArray(x.s)?x.s:[];if(!Object.hasOwn(F,t))continue;const c=co(x.c,'#d98a4a')[0],L=co(x.sc,c).filter(Boolean),W=nn(w,40,6,170)*k*.92,g=()=>F[t](W,nn(x.sh??x.h,.3,0,8)*cm,c,L);
    if(dx){const o=H.slice(),m=Math.round(nn(dx,0,-120,120)*k);for(let i=0;i<=320;i++)H[i]=o[i+m]??0;b+=`<g transform="translate(${m} 0)">${g()}</g>`;const n=H.slice();for(let i=0;i<=320;i++)H[i]=n[i-m]??o[i]}else b+=g()}
  let top=0;for(const h of H)top=Math.max(top,h);top=Math.ceil(top+(d.layers.some(x=>x.s?.[0]==='chops')?62:26));const e=parseInt(pc.slice(1,3),16)>150?'#8a767e':mul(pc,.6);
  const pl=deep?P('M-146-20C-128-19-118 0-88 3H88C118 0 128-19 146-20 136-8 124 14 92 15H-92C-124 14-136-8-146-20z',pc,e,1.8):P('M-146-5C-134-3-124 2-108 3H108C124 2 134-3 146-5 138 6 128 12 104 12H-104C-128 12-138 6-146-5z',pc,e,1.8);
  return svg(E(0,17,120,4,K,0,'opacity=".14"')+pl+`<g transform="translate(0 3)">${b}</g>`+(deep?pl.replace(/fill="[^"]*"/,'fill="none"'):''),`-152 ${-top} 304 ${top+24}`,label);
}
const mini=(d,label)=>{const p=d.plate||{c:'#ffffff',d:24};return svg((d.free?'':dish(p))+many(d.d),`${f(-plateR(p)*1.05)} ${f(-plateR(p)*1.05)} ${f(plateR(p)*2.1)} ${f(plateR(p)*2.1)}`,label)};
/* how a texture should look: small side views on a table line */
const line=P('M-112 50H112','none',K,3.4);
const TEST={
flat:c=>P('M-88 48C-64 32 40 28 88 38q22 6 10 10z',c,mul(c,.72),2.4)+P('M-54 41q56-8 104-3','none',mul(c,1.6),3),
peak:c=>P('M-50 49C-64-14-22-40 0-48q4-10 6 1C30-36 64-12 52 49z',c,mul(c,.72),2.4)+P('M-30 22q4-32 26-46','none',mul(c,1.6),6),
crack:c=>P('M-48 49l-6-32 16-22 10 8 14-34 20 12 16-10 12 32 16 6-2 40z',c,mul(c,.72),2.4)+P('M-28 17l10-14M12-11l8 16M30 25l8-12','none',mul(c,1.6),3),
ball:c=>[-58,0,58].map(x=>C(x,22,26,c,st(2.6))+P(`M${x-14} 14q5-9 13-10`,'none',mul(c,1.6),4)).join(''),
loaf:c=>P('M-80 49Q-94-38-2-46t84 95z',c,K,3)+P('M-54 4q16-28 50-30','none',mul(c,1.6),6),
low:c=>P('M-64 49q-10-38 34-48 48-12 88 6 32 18 18 42z',c,K,3)+P('M-36 20q22-12 50-8','none',mul(c,1.6),5),
moon:c=>[88,70,52,34,16].map(r=>P(`M${-r} 48A${r} ${r} 0 0 1 ${r} 48`,'none',c,11)+P(`M${-r+3} 48A${r-3} ${r-3} 0 0 1 ${r-3} 48`,'none',mul(c,1.65),4)).join(''),
runs:c=>E(0,-14,58,24,'#e6edf1',0,st())+P('M56-22 110-46','none',K,8)+E(0,-14,48,17,c)+P('M-20 6v26M4 8v34M24 6v18','none',c,6)+P('M-24-20q14-8 32-6','none',mul(c,1.6),4),
coats:c=>E(0,-14,58,24,'#e6edf1',0,st())+P('M56-22 110-46','none',K,8)+P('M-52-16C-52 6-30 14-18 12-12 30-2 30 2 12 30 12 52 4 52-16 40-34-40-34-52-16z',c)+P('M-34-20q20-10 44-8','none',mul(c,1.6),5),
sheet:c=>P('M-92 44q30-18 60-4t62-6 58 4','none',c,9)+P('M-86 39q26-14 52-2','none',mul(c,1.6),2.6),
bend:c=>P('M-80 20Q0 78 80 6','none',c,10)+P('M-70 22Q0 66 66 10','none',mul(c,1.6),3),
snap:c=>P('M-84 30 -10 40-16 24M84 26 8 40 14 22','none',c,10)+P('M-2 20V2M-16 14-26 2M12 12 22-2','none',K,3.4),
foam:c=>[[-44,26,24],[-14,10,30],[24,14,28],[50,30,19],[4,34,18],[-24,36,15],[30,38,14]].map(([x,y,r])=>C(x,y,r,c,`stroke="${mul(c,.72)}" stroke-width="2.4"`)+C(x-r*.3,y-r*.35,r*.2,'#ffffff')).join(''),
puddle:c=>P('M-80 48q-6-14 26-14 60-8 110 4 26 6 14 10z',c,mul(c,.72),2.4)+[[-30,30,9],[4,26,12],[30,32,8]].map(([x,y,r])=>C(x,y,r,c,`stroke="${mul(c,.72)}" stroke-width="2.4"`)).join(''),
};
const test=(k,c,l)=>Object.hasOwn(TEST,k)?svg(line+TEST[k](hx(c,'#d98a4a')),'-120 -62 240 118',l):'';
/* ---------- which recipes are dishes and which are parts of a dish ---------- */
const PART=rx(/sauce|σαλτσ|dressing|ντρεσιν|vinaigr|βινεγκρ|\bgel\b|\bjell?y?\b|\bζελε|\bτζελ|puree|πουρε|pickl|πικλ|τουρσ|stock|broth|ζωμο|\bjus\b|\bdemi\b|glaze|γλασο|mayo|μαγιον|aioli|αγιολι|marinad|μαριναδ|\bbrine|\bαλμη|\bbase\b|\bβαση\b|\bpaste\b|\bπαστα (αμυγ|φυστ|φουντ|σκορδ)|powder|\bσκονη|\bοil\b|\bespuma|εσπουμα|αφροσ|\bfoam|chimichur|pesto|πεστο|relish|chutney|τσατν|μαρμελαδ|\bjam\b|compote|κομποστ|coulis|κουλι\b|ganache|γκανασ|cremeux|namelaka|ναμελακα|praline|πραλιν|crumble|\bτριμμα|streusel|\btuile|\bcrisps?\b|cracker|κρακερ|\bdough|ζυμη|\bbuns?\b|\bbread|ψωμι|\bpita\b|\bπιτα\b|\bfocc?acc?ia|\bcondiment|\bconfit\b|κονφι|tapenad|ταπεναντ|romesco|\bsyrup|σιροπ|\bbutter\b|leche de|tiger|\btigre|garum|γαροσ|salsa|\bκρεμα (αρακ|λαγ|αγρ|ζαχ|παγ)|\bmousse|\bμουσ\b|\bmarinated (shi|mush)|\bfarce|γεμιση|εγχειριδιο|\bmix\b|μιγμα|\bκροκοσ αλ|guacam|hummus|χουμουσ|tzatz|τζατζ|teriyaki|ponzu|πονζ|παντεσπαν|\bbiscuit|μαρεγκ|meringue|caramel|\bvanilla cream|whipped cream|sponge|genoise|honeycomb|florentine|\btuill|toffee|marmalade|caramelized|\bκρεμα (σοκολ|λεμον|cheese|βανιλ)|μαρεγκ|\bspice|\brub\b/);
const WHOLE=rx(/\bwith\b|\bμε\b|salad\b|σαλατα|burger|μπεργκ|\btacos?\b|ceviche\b|tartare|ταρταρ|carpaccio|risotto|ριζοτ|pizza|πιτσα|ravioli|ραβιολ|τιραμισ|tiramis|\bcheesecake (?!base)|brulee|μπρουλε|\bpie\b|modern|μοντερν|παγωμεν|πιατο|τουρτα|baklava|μπακλαβ|\bταρτα\b|\btart\b|\bcake\b|κεικ/);
const COMP=['Sauces & Dressings','Bread & Dough'],FULL=['Starters','Salads','Soups','Mains - Meat','Mains - Fish & Seafood','Mains - Poultry','Pasta & Rice','Breakfast','Cocktails & Beverages'];
function kind(r){
  const n=words(r.recipe_name),c=r.category,p=PART.test(n),w=WHOLE.test(n);
  if(c==='Reference')return'';if(COMP.includes(c))return'item';
  if(FULL.includes(c)){if(!p||w)return'dish';const e=n.split(' ').length;return e<=(c.startsWith('Mains')||c==='Salads'||c==='Pasta & Rice'?3:5)?'item':'dish'}
  if(c==='Sides & Vegetables')return w&&!p||/gratin|parmesan¦|πολιτα|gemista|millefeuil|ποτ/.test(n)?'dish':'item';
  if(c==='Other')return w&&!p?'dish':'item';
  if(c==='Desserts')return p&&!w?'item':'dish';
  return p&&!w?'item':c==='Pastries & Sweets'?(p?'item':'dish'):'dish';
}
/* a recipe without its own picture: the drawing of the main ingredient that its name gives, or '' when the name does not say */
const MAIN=new Set('aub carrot beet radish swpot potato aspar brocc artic cauli beans bean mush cucum corn avo tom onion shallot leafs celery bell olive prawn octo shell roe anch salm tuna fishf chick lamb meat saus bacon mince egg tofu rice nood pasta cheese blue burr truf mango pine melon'.split(' ')),
  SEA=new Set('prawn octo shell roe anch salm tuna fishf'.split(' ')),
  BYNAME=new Set(['Starters','Mains - Fish & Seafood','Sides & Vegetables','Other']);
function byName(r){
  if(!BYNAME.has(r.category))return'';
  const w=String(r.recipe_name||'').split(/\s*[/|:—(]/)[0].match(/\p{L}+/gu)||[];
  for(let i=0;i<w.length;i++)for(const y of [w.slice(i,i+2).join(' '),w[i]]){const g=ing(y);if(MAIN.has(g.k)&&!(r.category==='Sides & Vegetables'&&g.k==='meat')&&!(r.category.startsWith('Mains')&&!SEA.has(g.k)))return g.s}
  if(/ceviche/i.test(r.recipe_name)&&!/hongos/i.test(r.recipe_name))return ing('fish').s;
  return'';
}
return{byName,ing,tools,toolName,toolPic,plan,floor,side,mini,test,kind,hx,TOOL};
})();
