/* A backup of the recipes in one file: a page that opens anywhere and can be searched without the app, with all the data inside it for putting everything back. No messages, emails or passwords go in. */
window.Backup=(()=>{
/* table, and the columns that put its rows in a fixed order */
const TABLES=[['recipes','id'],['recipe_cards','recipe_id'],['recipe_allergens','recipe_id'],['recipe_versions','id'],['lists','id'],['list_recipes','list_id,recipe_id'],['prep_lists','id'],['prep_items','id'],['prep_ticks','list_id,key'],['ingredient_prices','key,unit,currency']];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
async function rows(sb,tb,by){
  let a=[];for(let i=0;;i+=500){let q=sb.from(tb).select('*');for(const c of by.split(','))q=q.order(c);const r=await q.range(i,i+499);if(r.error)throw r.error;a=a.concat(r.data);if(r.data.length<500)break}
  const n=await sb.from(tb).select('*',{count:'exact',head:true});if(n.error)throw n.error;
  /* half a backup is worse than none */
  if(n.count!==a.length)throw new Error(`backup: ${tb} has ${n.count} rows, got ${a.length}`);
  return a;
}
const b64=b=>new Promise((y,n)=>{const r=new FileReader();r.onload=()=>y(r.result);r.onerror=()=>n(r.error);r.readAsDataURL(b)});
async function make(sb,purl,L){
  const data={};for(const[tb,by]of TABLES)data[tb]=await rows(sb,tb,by);
  const photos={};for(const p of new Set(data.recipes.flatMap(r=>Array.isArray(r.photos)?r.photos:[]))){const r=await fetch(purl(p));if(!r.ok)throw new Error('backup: photo '+p);photos[p]=await b64(await r.blob())}
  const at=new Date(),json=JSON.stringify({app:'recipes-app',made:at.toISOString(),data,photos}).replace(/</g,'\\u003c').replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029');
  const d=new Date(at-at.getTimezoneOffset()*6e4).toISOString().slice(0,10);
  const html=`<!DOCTYPE html><html lang="${esc(L.lang)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(L.title)} ${d}</title>
<style>:root{color-scheme:light dark}body{font:17px/1.5 system-ui,sans-serif;max-width:760px;margin:auto;padding:16px}h1{font-size:1.5rem;margin:0}input{width:100%;box-sizing:border-box;font:inherit;padding:12px;border:2px solid #f57f17;border-radius:12px;margin:14px 0}details{border-bottom:1px solid #8885;padding:10px 0}summary{font-weight:700;cursor:pointer}h3{margin:14px 0 4px;font-size:1rem}ul{margin:0;padding-left:20px}p{white-space:pre-wrap;margin:0}img{max-width:100%;border-radius:12px;margin-top:10px}small{opacity:.7}</style></head><body>
<h1>${esc(L.title)}</h1><small>${esc(L.date)} · ${data.recipes.length}</small><input id="q" type="search" placeholder="${esc(L.search)}"><div id="l"></div>
<script type="application/json" id="backup">${json}</script>
<script>const B=JSON.parse(document.getElementById('backup').textContent),W=${JSON.stringify(L.words).replace(/</g,'\\u003c')};
const f=function(s){return String(s||'').normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase()},el=function(t,x,p){const e=document.createElement(t);if(x!=null)e.textContent=x;if(p)p.appendChild(e);return e},l=document.getElementById('l');
B.data.recipes.sort(function(a,b){return String(a.recipe_name).localeCompare(String(b.recipe_name))}).forEach(function(r){const d=el('details',null,l);el('summary',r.recipe_name,d);r.i=f([r.recipe_name].concat(r.ingredients||[]).join(' '));r.d=d;
d.addEventListener('toggle',function(){if(d.childNodes.length>1)return;(Array.isArray(r.photos)?r.photos:[]).forEach(function(p){if(B.photos[p])el('img',null,d).src=B.photos[p]});if(r.yield_or_portions){el('h3',W[2],d);el('p',r.yield_or_portions,d)}el('h3',W[0],d);const u=el('ul',null,d);(r.ingredients||[]).forEach(function(z){el('li',z,u)});if(r.method){el('h3',W[1],d);el('p',r.method,d)}if(r.notes){el('h3',W[3],d);el('p',r.notes,d)}})});
document.getElementById('q').addEventListener('input',function(e){const w=f(e.target.value).split(' ').filter(Boolean);B.data.recipes.forEach(function(r){r.d.hidden=!w.every(function(x){return r.i.includes(x)})})});</script></body></html>`;
  return{file:new File([html],`recipes-backup-${d}.html`,{type:'text/html'}),n:data.recipes.length,photos:Object.keys(photos).length};
}
return{make,TABLES};
})();
