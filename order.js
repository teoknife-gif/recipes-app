/* Orders and cost: turns an ingredient line into {name, key, qty, unit}, adds equal things together, and splits a method into steps.
   Units: kg, l, or a count (pc, clove, bunch, leaf, stick, head, can, pinch, cup). Spoons become litres (15 and 5 ml). */
window.Order=(()=>{
const flat=s=>Array.from({length:s.length},(_,i)=>{const c=s[i].normalize('NFD')[0].toLowerCase()[0];return c==='ς'?'σ':c}).join('');
const E='(?![a-zα-ω])',U=[
  ['kg',1,'κιλα|κιλο|κιλ|κg|kgr?s?|kilos?|kilogram(?:me)?s?|κγ|κilo|キロ(?:グラム)?'],['kg',.001,'γραμμαρια|γραμμ|γραμ|γρμ|γρ|γ|grammes?|grams?|gram|grms?|grs?|gms?|g|グラム'],
  ['l',.001,'ml|μλ|mls|millilit(?:er|re)s?|cc|ミリリットル'],['l',.01,'cl|κλ'],['l',.1,'dl'],['l',1,'lt?r?s?|lit(?:er|re|ro|ri|ra|ar)s?|litara?|λιτρ(?:ο|α|ου|ων)|λιτ|λτρ?|λ|リットル'],
  ['kg',.02835,'oz|ounces?'],['kg',.4536,'lbs?'],
  ['l',.015,'κσ|κ\\.\\s?σ\\.?|κουταλι(?:α|εσ)\\s?(?:τησ\\s)?(?:σουπασ)?|κουτ\\.?\\s?σουπ\\S*|κ\\.?\\s?σουπ\\S*|κοκ\\.?\\s?σουπ\\S*|tbsp?|tbs|table\\s?spoons?|c\\.?\\s?(?:a\\.?\\s?)?s\\.?'],
  ['l',.005,'κγλ|κ\\.\\s?γ\\.?|κουταλακι(?:α)?(?:\\sτου\\sγλυκου)?|κ\\.?\\s?γλυκ\\S*|tsp|tea\\s?spoons?|c\\.?\\s?(?:a\\.?\\s?)?c\\.?'],
  ['clove',1,'σκελιδ(?:α|εσ)|σκλ|σκ\\.?|cloves?|gloves?|gousses?'],['bunch',1,'ματσακι(?:α)?|ματσ(?:ο|α)|bunch(?:es)?|botte?s?|bqt'],['leaf',1,'φυλλ(?:ο|α)|leaf|leaves|sheets?|feuilles?'],
  ['stick',1,'κλωναρι(?:α)?|κλων(?:οσ|οι)|ξυλ(?:ο|α|ακι)|στικ|sticks?|sprigs?|stems?|branches?'],['head',1,'κεφαλι(?:α)?|κεφ|heads?|bulbs?'],['can',1,'κονσερβ(?:α|εσ)|κουτι(?:α)?|cans?|tins?'],
  ['pinch',1,'πρεζ(?:α|εσ)|pinch(?:es)?|pincee'],['cup',1,'φλιτζανι(?:α)?|φλ|cups?|κουπ(?:α|εσ)|ποτηρι(?:α)?'],['pc',1,'τεμαχι(?:ο|α)|τεμ|τμχ|τχ|τμ|pcs?|pieces?|pz|each|x']
].map(([u,f,r])=>[u,f,new RegExp('^\\s?(?:\\(\\s?)?(?:'+r+')'+E+'\\.?\\s?\\)?')]);
/* the same thing under another name; the first name is the key */
const SAME=[['αλατι','salt','sel','fine salt','αλατι ψιλο','ψιλο αλατι','αλατι χοντρο','χοντρο αλατι','sea salt','table salt'],['ζαχαρη','sugar','sucre','caster sugar','castor sugar','white sugar','ζαχαρη κρυσταλλικη','κρυσταλλικη ζαχαρη','granulated sugar'],
  ['ελαιολαδο','olive oil','extra virgin olive oil','evoo','evo oil','huile d olive','εξτρα παρθενο ελαιολαδο','παρθενο ελαιολαδο'],['βουτυρο','butter','beurre','unsalted butter','βουτυρο αναλατο','αναλατο βουτυρο'],['αλευρι','flour','farine','αλευρι γ ο χ','αλευρι για ολεσ τισ χρησεισ','all purpose flour','plain flour'],
  ['γαλα','milk','lait','whole milk','γαλα πληρεσ','πληρεσ γαλα','full fat milk'],['σκορδο','σκορδου','garlic half','garlic','ail','garlic clove','garlic cloves'],['κρεμμυδι','κρεμμυδια','onion','onions','white onion','κρεμμυδι ξερο','ξερο κρεμμυδι','κρεμμυδια ξερα'],
  ['αυγα','αυγο','αβγα','αβγο','egg','eggs','whole eggs','ολοκληρα αυγα','αυγα ολοκληρα','oeufs'],['κροκοι','κροκοσ','κροκοι αυγων','κροκοσ αυγου','egg yolk','egg yolks','yolk'],['ασπραδια','ασπραδι','egg white','egg whites','ασπραδια αυγων'],
  ['πιπερι','μαυρο πιπερι','πιπερι μαυρο','black pepper','pepper'],['χυμοσ λεμονι','χυμο λεμονι','χυμοσ λεμονιου','χυμο λεμονιου','lemon juice','jus de citron'],['χυμοσ λαιμ','χυμο λαιμ','χυμοσ lime','lime juice','jus de citron vert'],['λεμονια','λεμονι','lemon','lemons'],['λαιμ','lime','limes'],
  ['κρεμα γαλακτοσ','κρεμα','cream','heavy cream','double cream','whipping cream','κρεμα γαλακτοσ 35%','cream 35%','creme'],['σογια','σογια σωσ','soy sauce','soya sauce','soy','soya','light soy sauce'],['μαιντανοσ','μαιντανο','parsley','persil'],['κολιανδροσ','κολιανδρο','coriander','cilantro','coriandre'],
  ['βασιλικοσ','βασιλικο','basil'],['δυοσμοσ','δυοσμο','δυοσμου','mint'],['θυμαρι','thyme','thym'],['ανηθοσ','ανηθο','dill'],['καροτο','καροτα','carrot','carrots'],['σελερι','σελινο','celery'],['ντοματα','ντοματεσ','τοματα','τοματεσ','tomato','tomatoes'],['ντοματινια','τοματινια','cherry tomatoes','cherry tomato'],
  ['πατατα','πατατεσ','potato','potatoes'],['εσαλοτ','shallot','shallots','κρεμμυδια εσαλοτ','εσαλωτ'],['μελι','honey','miel'],['παρμεζανα','parmesan','parmesan cheese'],['μαγιονεζα','mayo','mayonnaise'],['ηλιελαιο','sunflower oil'],['τζιντζερ','ginger','gingembre','πιπεροριζα'],['κυμινο','cumin'],['γλυκοζη','glucose','σιροπι γλυκοζησ','glucose syrup'],['βανιλια','vanilla'],['σουσαμι','sesame','sesame seeds','white sesame seeds'],['δαφνη','δαφνησ','δαφνοφυλλα','bay leaf','bay leaves','bay','laurel'],['δεντρολιβανο','rosemary','δενδρολιβανο'],['ζελατινη','ζελατινησ','gelatin','gelatine'],['ριγανη','oregano'],['αβοκαντο','avocado','avocados'],['γιαουρτι','yogurt','yoghurt']];
const KEY={};for(const a of SAME)for(const n of a)KEY[n]=a[0];
const CUTS=/(?:^|\s)(?:ψιλοκομμεν|χοντροκομμεν|κομμεν|τριμμεν|λιωμεν|λειωμεν|σπασμεν|αλεσμεν|καθαρισμεν|ξεφλουδισμεν|πολτοποιημεν|χτυπημεν|στυμμεν|chopped|diced|sliced|grated|gratted|minced|peeled|crushed|finely|roughly|thinly|freshly|melted|squeezed|brunoise|julienne|emince|εμινσε|κονκασε|καρε|ζουλιεν|μπρινουαζ|λιγ|περιπου|about|approx|roughly|hache)[a-zα-ω]*(?=\s|$)/g;
const WATER=/^(?:κρυο|ζεστο|cold|hot|warm|ice|χλιαρο|βραστο)?\s?(?:νερο|water|eau)(?:\s(?:κρυο|ζεστο|χλιαρο|βραστο|cold|hot))?$/;
/* -> null for headings, remarks and water */
function item(line,f=1){
  const L=String(line).replace(/\[[^\]]*\]/g,' ').replace(/\s+/g,' ').trim();if(!L||/^-{2,}|-{2,}$/.test(L)||/^[^\d]{2,60}\d?:$/.test(L))return null;
  const P=window.Scale?window.Scale.parse(L):[{s:L}],i=P.findIndex(p=>p.v&&p.k!=='p');let qty=null,unit='',cut='';
  if(i>=0){
    const v=(P[i].w||P[i].v)*f,r=P.slice(i+1).map(p=>p.s).join(''),z=flat(r);let hit=null;for(const[u,m,re]of U){const x=re.exec(z);if(x&&x[0].trim()){hit=[u,m,x[0].length];break}}
    qty=hit?v*hit[1]:v;unit=hit?hit[0]:'pc';if(!hit&&(P[i].w||P[i].v)>=50){qty=v/1000;unit='kg'}cut=P.slice(0,i).map(p=>p.s).join('')+' '+r.slice(hit?hit[2]:0);
  }else cut=L;
  let name=cut.replace(/\([^)]*\)/g,' ').replace(/[(){}]/g,' ').replace(/^\s*(?:[-•*→:=.,]|και\s|of\s|de\s)+\s*/i,'').replace(/^(?:of|de|από|απο)\s+/i,'');
  /* "-- sauce: salt": the part's name in front is not the ingredient */
  name=name.replace(/^[^:\d]{3,40}:\s+(?=\S)/,'').replace(/\s*(?:\d[\d.,/]*\s?(?:%|γρ|gr?|ml|kg)?\.?)\s*$/,'').replace(/[\s\-–:=→,.;]+$/,'').replace(/\s+/g,' ').trim();
  if(!/[a-zα-ωぁ-ヿ一-龯]/.test(flat(name)))name=L;
  const n0=flat(name).replace(/[,;].*$/,'').replace(/[^a-zα-ω0-9%ぁ-ヿ一-龯]+/g,' ').replace(CUTS,' ').replace(CUTS,' ').replace(/\s(?:και\s)?(?:χωρισ|δεμεν|με σπαγκο|without|with)\s?.*$/,'').replace(/\s+/g,' ').trim()||flat(name);
  if(WATER.test(n0))return null;
  return{name,key:(KEY[n0]||n0).slice(0,180),qty,unit};
}
const SEC={veg:'garlic lemon onion tom parsl basil lime spring gingr chil leafs carrot celery thyme bell orange cucum aji potato mush kaffir shallot dill yuzu corn avo rosem jala radish apple veg aub passion mango berr beet straw lgrass cress swpot pomeg pear flowr grapef aspar artic brocc cauli banan rasp peach melon melon2 cherr rhub grape truf',
  meat:'meat chick bacon mince lamb saus',fish:'fishf fishs prawn octo oyst anch salm tuna shell roe',milk:'cream butter cheese milk egg yolk yog white burr blue icing_'};
const S1={};for(const k in SEC)SEC[k].split(' ').forEach(x=>S1[x]=k);
const ORDER=['veg','meat','fish','milk','dry'];
const section=k=>S1[k]||'dry';
/* jobs: [{r: recipe, f: times}] -> one line per thing, with the amounts added up per unit */
function sum(jobs){
  const M=new Map();
  for(const{r,f}of jobs)for(const l of r.ingredients){
    const x=item(l,f);if(!x)continue;let o=M.get(x.key);if(!o)M.set(x.key,o={key:x.key,name:x.name,q:{},some:false,from:new Set(),sec:section(window.Sheets?window.Sheets.ing(l).k:'')});
    if(x.name.length<o.name.length)o.name=x.name;o.from.add(r.recipe_name);if(x.qty==null)o.some=true;else o.q[x.unit]=(o.q[x.unit]||0)+x.qty}
  return[...M.values()];
}
/* a method as steps: its own numbers and lines first, then sentences when a part is long */
const ABB=/(?:^|[^a-zα-ω])(?:γρ|κ|σ|γ|τεμ|min|approx|περ|πχ|κλπ|no|vs|etc|sec|gr|ml|tbsp|tsp|cm|kg|lt|λ)\.$/;
function steps(m){
  const o=[];let head='';
  for(let ln of String(m||'').split(/\n+/)){
    ln=ln.trim().replace(/^[•*·]\s*/,'');if(!ln)continue;
    const h=/^-{2,}\s*(.+?)\s*-{2,}$/.exec(ln)||(ln.length<70&&/^([^.!?]{2,68}):$/.exec(ln));if(h){head=h[1];continue}
    if(ln.length<34&&/[A-ZΑ-Ω]{3}/.test(ln)&&ln===ln.toUpperCase()&&!/[.!]$/.test(ln)||/^\[?(?:blank|method|step \d+|εκτελεση)\]?$/i.test(ln)){head=/blank|method|εκτελ/i.test(ln)?'':ln;continue}
    /* 1) … 2) … inside one paragraph */
    const cutAt=[];let want=null;const re=/(^|\s)(\d{1,2})[.)]\s?(?=[^\d\s])/g;let x;
    while(x=re.exec(ln)){const n=+x[2];if(want===null?n<=2||x.index===0:n===want){cutAt.push([x.index+x[1].length,x.index+x[0].length]);want=n+1}}
    let P=[];if(cutAt.length>1||cutAt.length===1&&cutAt[0][0]===0){if(cutAt[0][0]>0)P.push(ln.slice(0,cutAt[0][0]));cutAt.forEach((c,i)=>P.push(ln.slice(c[1],cutAt[i+1]?.[0])))}else P=[ln.replace(/^(?:step|βημα)\s?\d+\s?[:.)-]\s?/i,'')];
    for(let p of P){
      p=p.trim();if(!p)continue;let title='';const t0=/^([^.!?:]{3,45}):\s+(?=\S{2,})/.exec(p);if(t0&&p.length>t0[0].length+20&&!/\d/.test(t0[1])){title=t0[1];p=p.slice(t0[0].length)}
      const S=[];if(p.length>210){let a=0;const r2=/[.!;?]\s+(?=[A-ZΑ-ΩΆΈΉΊΌΎΏÀ-Ž])/g;let y;while(y=r2.exec(p)){if(ABB.test(flat(p.slice(a,y.index+1))))continue;S.push(p.slice(a,y.index+1));a=y.index+y[0].length}S.push(p.slice(a))}else S.push(p);
      const G=[];for(const s of S){const l=G[G.length-1];if(l&&(l+' '+s).length<=170)G[G.length-1]=l+' '+s;else G.push(s)}
      G.forEach((g,i)=>{o.push({head:i?'':[head,title].filter(Boolean).join(' · '),text:g.trim()});if(!i)head=''});
    }
  }
  return o.filter(s=>s.text);
}
/* times in a step that can be counted down: [[seconds, words]] */
function times(s){
  const z=flat(s),re=/(\d+(?:[.,]\d+)?|½|μιση|μιαμιση)\s?(?:(?:-|–|εωσ|με|to|η|ή|a|à)\s?\d+(?:[.,]\d+)?\s?)?(λεπτ[α-ω]*|λεπ|min(?:utes?|s)?|mn|分|δευτ[α-ω]*|sec(?:onds?|s)?|ωρ(?:α|εσ|ων)|hours?|hrs?|heures?|h|時間|minuta?|sati?)(?![a-zα-ω])/g,o=[];let m;
  while(m=re.exec(z)){const n=m[1]==='½'||m[1]==='μιση'?.5:m[1]==='μιαμιση'?1.5:+m[1].replace(',','.'),u=m[2],k=/^(?:δευτ|sec)/.test(u)?1:/^(?:ωρ|h|時|sat)/.test(u)?3600:60,x=Math.round(n*k);if(x>=5&&x<=12*3600&&!o.some(q=>q[0]===x))o.push([x,s.slice(m.index,m.index+m[0].length).trim()])}
  return o.slice(0,4);
}
/* which ingredient lines a step talks about */
const STOP=/^(?:νερο|για|μεχρι|καλα|λιγο|ολα|with|from|until|into|then|well|cold|fresh|φρεσκ|μεγαλ|μικρ|ψιλο|κομμ|white|black|red|green|μαυρ|λευκ|λευκο|κοκκι|πρασι|sauce|σαλτσ|chop|sous|dice|slic|gram|κουτα|powde|juice|χυμο)/;
function about(step,L){
  const z=flat(step),W=new Set((z.match(/[a-zα-ω]{4,}/g)||[]).map(w=>w.slice(0,5)));
  return L.map((l,k)=>{const x=item(l);if(!x)return-1;const w=(flat(x.name).match(/[a-zα-ω]{4,}/g)||[]).filter(a=>!STOP.test(a)).slice(0,3);return w.some(a=>W.has(a.slice(0,5)))?k:-1}).filter(k=>k>=0);
}
return{item,sum,steps,times,about,flat,ORDER,section};
})();
