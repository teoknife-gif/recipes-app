/* Portions: finds the amounts in an ingredient line and multiplies them.
   Percentages, temperatures, times, sizes, page numbers and "pieces of 55 g" are not amounts and stay as they are. */
window.Scale=(()=>{
/* same length as the text, so that positions agree: lower case, no accents */
const flat=s=>Array.from({length:s.length},(_,i)=>{const c=s[i].normalize('NFD')[0].toLowerCase()[0];return c==='ς'?'σ':c}).join('');
const FR={'½':.5,'¼':.25,'¾':.75,'⅓':1/3,'⅔':2/3,'⅛':.125};
const N='(?:\\d+\\s+[1-7]\\/(?:[2-6]|8|16)(?![\\d\\/])|\\d{1,2}\\/(?:[2-6]|8|16)(?![\\d\\/.,])|\\d+\\s?[½¼¾⅓⅔⅛]|[½¼¾⅓⅔⅛]|\\d+(?:[.,]\\d+)*)';
const END='(?![a-zα-ω])';
const G=new RegExp('^\\s?(?:γραμμαρια|γραμμ|γραμ|γρμ|γρ|γ|grammes?|grammi|grammo|grama|gram|grams|grms?|grs?|gms?|g|グラム|ml|μλ|mls|millilit(?:er|re)s?|ミリリットル|cc)'+END);
const KG=new RegExp('^\\s?(?:κιλα|κιλο|κιλ|κg|kgr?s?|kilos?|kilogram(?:me)?s?|キロ(?:グラム)?|lt?r?s?|lit(?:er|re|ro|ri|ra|ar)s?|litara?|λιτρ(?:ο|α|ου|ων)|λιτ|λτρ?|リットル)'+END);
const UN=new RegExp('^\\s?(?:cl|κλ|dl|κγ|κσ|κ\\.?\\s?(?:σουπ|γλυκ|[γσ](?:\\.|(?=\\s)|$))|κουτ|κουταλ|tbsp?|tsp|tbs|tablespoon|teaspoon|c\\.?\\s?(?:a\\.?\\s?)?[sc](?:\\.|\\s|$)|cups?|φλ|oz|ounces?|lbs?|τεμ|τμχ|τχ|pcs?|pieces?|pz|sts?\\b|σκ|φυλλ|ματσ|κλων|πρεζ|pinch|bunch|bqt|bott?e|φακελ|κεφ|head|clove|glove|gousse|sheet|leaves|leaf|stick|sprig|drops?|σταγον|cans?\\b|slices?|φετ(?:α|εσ)|ξυλ(?:ο|α)|(?:table|tea|big|small)\\s?spoons?|spoons?|fillets?|seeds?|springs?|gouttes|bounch|gl\\b|pods?|each|[pbt](?![a-z])|τμ|px|tin\\b|ποτηρ|x\\s?(?=[a-zα-ω]))');
const POR=/^\s?(?:x\s?)?(?:μεριδ|ατομα?|pax|portion|serving|people|person|porcij|osob|porzion|人)/;
/* what follows a number that is not an amount */
const NO=/^\s?(?:%|°|º|˚|℃|βαθμ|deg|λεπτ|min(?![a-z])|minutes|mn(?![a-z])|ωρ(?:α|εσ)|hours?|hrs?(?![a-z])|h(?![a-z])|sec|s(?![a-z])|δευτ|days?|jours?|ημερ|μερ(?:α|εσ)(?![a-zα-ω])|εβδομ|weeks?|μην(?:α|εσ)|cm|εκατ|mm|χιλ(?:ιοστ|\.)|inch|φορ(?:α|εσ)(?![a-zα-ω])|times|€|\$|euro|part(?![a-z])|λ(?![a-zα-ω.])|c(?=\)|,|$|\s*-)|\)|分|時間|度|日|x\s?\d|\*\s?\d|'(?!'))/;
/* what comes before a number that is not an amount */
const PRE=/(?:^|[^a-zα-ω])(?:σελ\.?|page|no\.?|n°|νο\.?|#|τυπου|type|pz|t|step|ομαδα|group|size|στουσ|για|for|speed|lvl|στα|σε|in|into|στη|at)\s?$/,
  EACH=/(?:^|[^a-zα-ω])(?:των|απο|of|each|each portion|εκαστ[οη]|de|ανα|per|max|x|×|\*|a|@)\s?$/,OK=/(?:χυμ\S*|ξυσμ\S*|ζεστ|φλουδ\S*|ξυστ\S*|juice|zest|jus|zestes?|bunch\S*|handful|pinch\S*|ματσ\S*|χουφτ\S*)\s(?:απο|of|from|de|του)\s?$/,
  AFTER=/^[^,;()]{0,14}?(?:\beach|\/\s?(?:pc|τεμ|portion|μεριδ)|εκαστ|το ενα|η καθεμι|το καθε|per (?:portion|piece|pers)|ανα (?:μεριδ|ατομ|τεμ))/;
const val=(s,big)=>{s=s.trim();let m;
  if(m=/^(\d+)\s+(\d+)\/(\d+)$/.exec(s))return+m[1]+m[2]/m[3];
  if(m=/^(\d+)\/(\d+)$/.exec(s))return m[2]>0?m[1]/m[2]:NaN;
  if(m=/^(\d*)\s?([½¼¾⅓⅔⅛])$/.exec(s))return(+m[1]||0)+FR[m[2]];
  if(/^[1-9]\d{0,2}([.,]\d{3})+$/.test(s)&&(!big||/[.,].*[.,]/.test(s)))return+s.replace(/[.,]/g,'');
  return/[.,].*[.,]/.test(s)?NaN:+s.replace(',','.')};
/* -> [{s}] pieces of text, and {s,v,k,o} amounts: v value, k 'g' small unit, 'kg' large unit, 'n' count; o position */
function parse(line){
  line=String(line);const z=flat(line),out=[];let last=0,skip=-1;
  /* inside brackets are remarks and handwritten corrections; a whole line in brackets is not a remark */
  const inB=i=>{const o=z.lastIndexOf('[',i);return o>=0&&z.indexOf(']',o)>i&&/[a-zα-ω]{3}/.test(z.replace(/\[[^\]]*\]/g,''))},inP=i=>{const o=z.lastIndexOf('(',i);return o>0&&z.lastIndexOf(')',i)<o};
  /* "1 x 2 kg piece": only the number of pieces changes */
  const two=/^(\d+)\s?x\s\d/.exec(z);if(two)return[{s:two[1],v:+two[1],w:null,mid:'',k:'n',c:false},{s:line.slice(two[1].length)}];
  const rng=new RegExp(`(${N})(?:(\\s?(?:-|–|με|to|εωσ|ή|η)\\s?)(${N}))?`,'g');let m;
  while(m=rng.exec(z)){
    const i=m.index,b=z.slice(0,i),p=b.slice(-1);let e=i+m[0].length,A=m[1],B=m[3],mid=m[2]||'';
    if(/[a-zα-ω\/.,]/.test(p)&&!/(?:^|\s)x$/.test(b)&&!/(?:^|\s)[a-zα-ω]{3,}[.,]$/.test(b)&&!/[a-zα-ω]\/$/.test(b)){continue}
    if(z[e]==='/'&&/\d/.test(z[e+1]||'')){rng.lastIndex=e+1+/^[\d.,\/]*/.exec(z.slice(e+1))[0].length;continue}
    let r=z.slice(e);
    /* "1. bread", "2- avocado", "3) ..." number the items */
    const start=/(?:^|[:=→|;,(\[]|\s\+\s|\s(?:η|or|και|and|&)\s|\s[-—–]|--|\bετσι)\s*(?:[~≈②①③]|περιπου|about|no(?=\s))?\s*$/.test(b)||/(?:^|\s)x$/.test(b);
    if(start&&!B&&/^\d{1,2}$/.test(A)&&(/^\.\s+(?!σκ|κ\.|τεμ)[a-zα-ω(\[]/.test(r)||/^[-)]\s*[a-zα-ω]/.test(r)))continue;
    if(B&&/^\s?(?:-|–)/.test(mid)&&/^\d\d\/\d/.test(B)){B=null;e=i+A.length;rng.lastIndex=e;r=z.slice(e)}
    const por=POR.test(r);let k=null;
    if(por)k='p';
    else if(start&&+A.replace(',','.')<=10&&/^\s?λ\s[a-zα-ω]/.test(r)&&!/^\s?λ\s(?:στ|σε|για)/.test(r))k='kg';
    else if(NO.test(r)||inB(i))continue;
    else if(EACH.test(b)&&!OK.test(b)&&!/(?:^|\s)x$/.test(b)||AFTER.test(r)&&!/^\s?each/.test(r)||skip>=0&&/^\s?\(\s?$/.test(z.slice(skip,i).replace(G,'').replace(KG,''))||inP(i)&&/^[^()]{0,24}(?:^|\s)ανα\s\d/.test(r)){skip=e;continue}
    else if(G.test(r))k='g';else if(KG.test(r))k='kg';
    else if(PRE.test(b)&&!start)continue;
    else if(UN.test(r)||/^\s?\(?(?:gr|γρ)\)?/.test(r))k='n';
    else if(inP(i))continue;
    else if(start&&(/^\s*(?:$|[a-zα-ω\[(→"'«])/.test(r)||/^\s*[-–—]\s*[a-zα-ω]/.test(r)))k='n';
    else if(/^\s*(?:$|[(→=,;|])/.test(r)&&/[a-zα-ω)\]"]\s*[-—–:]?\s*$/.test(b)&&!/^\d+\/1$/.test(A)&&!/^(?:19|20)\d\d$/.test(A))k='n';
    else if(OK.test(b)||/(?:χυμ\S*|juice|zest|ξυσμ\S*|ξυστ\S*|ζεστα?|φλουδ\S*)\s$/.test(b))k='n';
    if(!k||!r.trim()&&/,\s?$/.test(b)&&out.length)continue;
    const v=val(A,k==='kg'),w=B?val(B,k==='kg'):null;if(!(v>0)||B&&!(w>0))continue;
    if(i>last)out.push({s:line.slice(last,i)});
    out.push({s:line.slice(i,e),v,w,mid:line.slice(i+A.length,e-(B||'').length),k,c:/,\d{1,2}(?!\d)/.test(A+' '+(B||''))||!/\.\d{1,2}(?!\d)/.test(A)&&/[α-ω]/.test(z)});last=e;rng.lastIndex=Math.max(rng.lastIndex,e);
  }
  if(last<line.length)out.push({s:line.slice(last)});
  /* "110gr - 2pc": two pieces of 110 g, so only the pieces change */
  const am=out.filter(q=>q.v&&q.k!=='p');if(am.length===2&&am[0].k==='g'&&/\d\s?gr?s?\s-\s\d+\s?(?:pcs?|τεμ|τμχ)/.test(z)){delete am[0].v}
  return out;
}
const dec=(x,d,c)=>{const s=String(+x.toFixed(d));return c?s.replace('.',','):s};
function show(x,k,c){
  if(k==='g')return dec(x,x<10?2:x<100?1:0,c);
  if(k==='kg')return dec(x,x<10?3:2,c);
  const n=Math.floor(x+1e-9),r=x-n;if(r<.02)return String(n);if(r>.98)return String(n+1);
  if(n<20)for(const f of['½','¼','¾','⅓','⅔'])if(Math.abs(r-FR[f])<.015)return(n||'')+f;
  return dec(x,x<10?2:1,c);
}
/* the line with its amounts multiplied, as pieces; notes that already give other sizes are left out */
function pieces(line,f){return parse(String(line).replace(/\s*\((?:also |κλιμακα )?scaled[^)]*\)/gi,'')).map(q=>q.v&&f!==1?{...q,s:show(q.v*f,q.k,q.c)+(q.w?q.mid+show(q.w*f,q.k,q.c):'')}:q)}
/* how many portions the recipe says it makes; null when it does not say, or says it for each part apart */
function base(y){
  const z=flat(String(y||'')).trim(),S=new Set(),re=/(\d+)(?:\s?(?:-|–|με|η|to)\s?\d+)?\s?(?:x\s?)?(?:μεριδ|ατομ|pax|portions?(?![a-z])|servings?|people|persons?|επιδορπ)|(?:μεριδεσ|serves|servings)\s?:?\s?(\d+)/g;let m;
  while(m=re.exec(z))S.add(+(m[1]||m[2]));if(!S.size&&/^\d{1,3}$/.test(z)&&+z<=500)S.add(+z);const v=[...S][0];return S.size===1&&v>0&&v<2000?v:null;
}
return{parse,pieces,base,show,text:(l,f)=>pieces(l,f).map(q=>q.s).join(''),count:l=>parse(l).filter(q=>q.v).length};
})();
