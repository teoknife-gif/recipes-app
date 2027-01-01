/* Search that forgives: Greek typed with Latin letters, small mistakes, and the same ingredient in another language. */
window.Finder=(()=>{
const flat=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/ς/g,'σ').replace(/đ/g,'dj');
/* how a word sounds, the same for Greek and Latin letters */
const G=[[/αυ(?=[θκξπστφχψ])/g,'av'],[/αυ/g,'av'],[/ευ/g,'ev'],[/ου/g,'u'],[/αι/g,'e'],[/(?:ει|οι|υι)/g,'i'],[/γ[κγ]/g,'g'],[/μπ/g,'p'],[/ντ/g,'t'],[/τ[ζσ]/g,'ts']],
  M={α:'a',β:'v',γ:'g',δ:'t',ε:'e',ζ:'s',η:'i',θ:'t',ι:'i',κ:'k',λ:'l',μ:'m',ν:'n',ξ:'h',ο:'o',π:'p',ρ:'r',σ:'s',τ:'t',υ:'i',φ:'v',χ:'h',ψ:'ps',ω:'o'},
  L=[[/(?:ou|oy|oo)/g,'u'],[/a[iy]/g,'e'],[/(?:ei|oi|ey|ee|ie)/g,'i'],[/au/g,'av'],[/eu/g,'ev'],[/ph/g,'v'],[/th/g,'t'],[/(?:ch|kh|ks|x)/g,'h'],[/g[kg]|ng(?=[aeiou])/g,'g'],[/mp/g,'p'],[/nt/g,'t'],[/t[zs]/g,'ts'],[/c(?=[eiy])/g,'s'],[/[cq]/g,'k'],[/b/g,'p'],[/d/g,'t'],[/f/g,'v'],[/z/g,'s'],[/[yj]/g,'i'],[/w/g,'o'],[/8/g,'t'],[/3/g,'h']];
function sound(w,alt){
  let s=flat(w);for(const[a,b]of G)s=s.replace(a,b);s=s.replace(/[α-ω]/g,c=>M[c]||c);
  /* h may stand for η, b for β, u for υ, x for ξ: a second reading */
  if(alt&&/^[a-z0-9]+$/.test(flat(w)))s=s.replace(/([^cptsk]|^)h/g,'$1i').replace(/b/g,'v').replace(/([^o]|^)u/g,'$1i');
  for(const[a,b]of L)s=s.replace(a,b);return s.replace(/(.)\1+/g,'$1');
}
/* the same thing in the languages of the team, as beginnings of words */
const SAME=`χταποδ octopus poulpe hobotnic タコ|καλαμαρ squid calamar lignj イカ|γαριδ prawn shrimp crevett škamp kozic エビ|αστακ lobster homard jastog|καβουρ crab crabe rak カニ|μυδι mussel moule dagnj|χτενι scallop saint-jacques|σολομ salmon saumon losos サーモン 鮭|τονο tuna thon マグロ|λαβρακ seabass bass bar brancin|τσιπουρ bream dorade orad|μπακαλιαρ cod cabillaud morue bakalar タラ|αντζουγ anchov anchois inćun|ψαρι fish poisson rib 魚|κοτοπουλ chicken poulet pilet 鶏|μοσχαρ beef veal bœuf boeuf veau govedin junetin teletin 牛|αρν lamb agneau jagnj 羊|χοιριν pork porc svinj 豚|παπια duck canard patk 鴨|κιμα mince ground haché mleven ひき肉|μπεικον bacon slanin|λουκανικ sausage saucisse kobasic|αυγ egg oeuf œuf jaj 卵|γαλα milk lait mlek 牛乳|βουτυρ butter beurre puter maslac バター|κρεμα cream crème pavlak クリーム|τυρι cheese fromage sir チーズ|φετα feta|παρμεζαν parmesan parmezan|γιαουρτ yogurt yaourt jogurt ヨーグルト|ντοματ tomato tomate paradajz トマト|πατατ potato pomme-de-terre krompir じゃがいも|κρεμμυδ onion oignon luk 玉ねぎ|σκορδ garlic ail beli 大根 にんにく|καροτ carrot carotte šargarep にんじん|πιπερια pepper poivron paprik ピーマン|μελιτζαν aubergine eggplant plavi patlidžan なす|κολοκυθ zucchini courgette tikvic ズッキーニ|αγγουρ cucumber concombre krastav きゅうり|μανιταρ mushroom champignon pečurk gljiv きのこ|σπανακ spinach épinard spanać ほうれん草|μαρουλ lettuce laitue salat|παντζαρ beet betterave cvekl|καλαμποκ corn maïs kukuruz|αβοκαντ avocado avokado アボカド|λεμον lemon citron limun レモン|λαιμ lime ライム|πορτοκαλ orange pomorandž オレンジ|μηλο apple pomme jabuk りんご|αχλαδ pear poire krušk|φραουλ strawberr fraise jagod いちご|βατομουρ raspberr framboise malin|καρπουζ watermelon pastèque lubenic|μανγκο mango マンゴー|ανανα pineapple ananas|μπανανα banana banane バナナ|ρυζι rice riz pirinač 米|ζυμαρικ pasta pâtes testenin パスタ|ψωμι bread pain hleb パン|ζυμη dough pâte test 生地|αλευρ flour farine brašn 小麦粉|ζαχαρη sugar sucre šećer 砂糖|αλατι salt sel 塩|μελι honey miel med 蜂蜜|σοκολατ chocolat čokolad チョコ|καφε coffee café kaf コーヒー|βανιλια vanill vanil バニラ|αμυγδαλ almond amande badem アーモンド|καρυδ walnut noix orah くるみ|φουντουκ hazelnut noisette lešnik|φιστικ pistachi pistache kikiriki ピスタチオ|σουσαμ sesam susam ごま|βασιλικ basil basilic bosiljak バジル|μαιντανο parsley persil peršun パセリ|κολιανδρ coriander cilantro coriandre korijander パクチー|δυοσμ mint menthe nan ミント|τζιντζερ ginger gingembre đumbir 生姜|σαλτσα sauce sos ソース|σουπα soup supa čorb スープ|σαλατα salad salade サラダ|μπιφτεκ burger バーガー|παγωτ ice-cream glace sladoled アイス|ελια olive maslin オリーブ|λαδι oil huile ulj 油|ξυδι vinegar vinaigre sirće 酢|φασολ bean haricot pasulj 豆`.split('|').map(l=>l.split(' ').map(flat).map(x=>x.replace(/-/g,' ')));
/* Spanish, added to the groups above. A word with = is short and common inside other words: it counts only whole, and only for someone who uses the app in Spanish */
const ONLY=new Map();`χταποδ pulpo|γαριδ camaron|αστακ langosta|καβουρ cangrejo jaiba|μυδι mejillon|χτενι vieira|μπακαλιαρ bacalao|ψαρι pescado|κοτοπουλ pollo|μοσχαρ ternera =res|αρν cordero|χοιριν cerdo puerco|παπια =pato|κιμα molida|μπεικον tocino|λουκανικ salchicha|αυγ huevo|γαλα =leche|βουτυρ mantequilla|κρεμα =crema|τυρι queso|παρμεζαν parmesano|γιαουρτ yogur|ντοματ jitomate|πατατ =papa =papas|κρεμμυδ cebolla|σκορδ =ajo =ajos|καροτ zanahoria|πιπερια pimiento|μελιτζαν berenjena|κολοκυθ calabacin calabacita|αγγουρ pepino|μανιταρ hongo champinon|σπανακ espinaca|μαρουλ lechuga|παντζαρ betabel remolacha|καλαμποκ =maiz elote|αβοκαντ aguacate|λεμον =limon|πορτοκαλ naranja|μηλο manzana|αχλαδ =pera =peras|φραουλ =fresa =fresas|βατομουρ frambuesa|καρπουζ sandia|ανανα =pina|μπανανα platano|ρυζι arroz|ψωμι =pan|ζυμη =masa|αλευρ harina|ζαχαρη azucar|αλατι =sal|μελι =miel|αμυγδαλ almendra|καρυδ =nuez nueces|φουντουκ avellana|φιστικ pistache|σουσαμ ajonjoli|βασιλικ albahaca|μαιντανο perejil|δυοσμ =menta hierbabuena|τζιντζερ jengibre|σαλτσα =salsa|σουπα =sopa|σαλατα ensalada|μπιφτεκ hamburguesa|παγωτ helado|ελια aceituna|λαδι aceite|ξυδι vinagre|φασολ frijol`.split('|').forEach(l=>{const[k,...x]=l.split(' '),g=SAME.find(z=>z[0]===flat(k));for(const w of x)w[0]==='='?ONLY.set(w.slice(1),g):g.push(w)});
let es=false;const others=w=>{if(es&&ONLY.has(w))return ONLY.get(w).filter(x=>x!==w&&x.length>2);const s=sound(w),o=new Set();if(w.length<3&&!/[ぁ-ヿ一-龯]/.test(w))return[];for(const g of SAME)if(g.some(x=>w.length>=x.length?w.startsWith(x)&&w.length<x.length+6:x.length-w.length<2&&x.startsWith(w)||w===x)||w.length>4&&sound(g[0])===s.slice(0,sound(g[0]).length)&&s.length<sound(g[0]).length+5)g.forEach(x=>{if(x!==w&&x.length>2||/[ぁ-ヿ一-龯]/.test(x))o.add(x)});return[...o]};
/* one small mistake in short words, two in long ones; the beginning of a longer word also counts */
function near(a,b){
  const k=a.length>7?2:a.length>3?1:0;if(!k||b.length<a.length-k)return 9;b=b.slice(0,a.length+k);
  let p=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){const c=[i];let lo=i;for(let j=1;j<=b.length;j++){c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));if(c[j]<lo)lo=c[j]}if(lo>k)return 9;p=c}
  const m=Math.min(...p.slice(Math.max(0,a.length-k)));return m<=k?m:9;
}
let S=null,of=null;
/* R: [{_n: name, _x: name and ingredients}] */
function ready(R){if(of===R&&S)return;of=R;S=new Map();for(const r of R){const w=r._x.match(/[a-zα-ω0-9]{3,}/g)||[];r._w=new Set(w.map(x=>{let s=S.get(x);if(!s)S.set(x,s=sound(x));return s}));r._s=' '+[...r._w].join(' ');r._sn=' '+(r._n.match(/[a-zα-ω0-9]{3,}/g)||[]).map(x=>S.get(x)||sound(x)).join(' ')}}
/* for every typed word: the recipes that have it, or something that sounds or is written almost the same, or means the same */
function run(q,R,has0,lang){
  es=lang==='es';const has=(r,w)=>es&&ONLY.has(w)?new RegExp('(?:^|[^a-z])'+w+'(?![a-z])').test(r._x):has0(r,w);
  const W=flat(q).split(/\s+/).filter(Boolean);if(!W.length)return{R,like:false};
  let like=false;const sets=W.map(w=>{
    const hit=new Set(R.filter(r=>has(r,w)));for(const o of others(w))for(const r of R)if(!hit.has(r)&&(/^[a-z]/.test(o)?new RegExp('(?:^|[^a-z])'+o).test(r._x):r._x.includes(o)))hit.add(r);
    if(hit.size>2||w.length<3||es&&ONLY.has(w)&&hit.size)return hit;ready(R);const a=sound(w),b=sound(w,1),n0=hit.size;
    if(a.length>2)for(const r of R)if(r._s.includes(' '+a)||a.length>4&&r._s.includes(a)||b!==a&&b.length>2&&r._s.includes(' '+b))hit.add(r);
    if(!hit.size){const ok=new Map();let best=9;for(const s of new Set(S.values())){const d=Math.min(near(a,s),b!==a?near(b,s):9);if(d<9){ok.set(s,d);if(d<best)best=d}}for(const r of R)for(const s of r._w)if(ok.get(s)===best){hit.add(r);break}}
    if(hit.size&&!n0)like=true;return hit});
  ready(R);const O=W.map(w=>[w,others(w),sound(w)]),inN=(n,o)=>/^[a-z]/.test(o)?(' '+n).replace(/[^a-z]+/g,' ').includes(' '+o):n.includes(o);
  /* the name first: as typed, then in another language or spelling; then the ingredients */
  const pts=r=>O.reduce((a,[w,o,s])=>a+(r._n.includes(w)?4:o.some(x=>inN(r._n,x))||s.length>3&&r._sn.includes(' '+s)?3:has(r,w)?1:0),0);
  return{R:R.filter(r=>sets.every(s=>s.has(r))).map((r,i)=>[pts(r),i,r]).sort((a,b)=>b[0]-a[0]||a[1]-b[1]).map(x=>x[2]),like};
}
return{run,sound,others,ready,forget(){of=null;S=null}};
})();
