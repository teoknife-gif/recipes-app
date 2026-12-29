/* The 14 allergens that must be declared in Europe, looked for in the words of a recipe.
   A help for the kitchen, not a guarantee: every rule prefers to say one too many. 2 = the ingredient is or holds it, 1 = it often does, look at the label. */
window.Allergens=(()=>{
const flat=s=>' '+String(s??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ς/g,'σ').replace(/œ/g,'oe').replace(/[’`´]/g,"'").replace(/\s+/g,' ')+' ';
/* < and > in a rule stand for the start and the end of a word, in any alphabet */
const L='[^a-zα-ω]',rx=s=>new RegExp(s.replace(/</g,`(?:^|${L})`).replace(/>/g,`(?=${L}|$)`),'g');
/* words that only look like an allergen are taken out first; what stands in their place still counts */
const OUT=[
 [/(?:χωρισ|διχωσ|without|sans)\s+(?:γλουτεν\S*|γαλα\S*|λακτοζ\S*|αυγ\S*|gluten|milk|dairy|lactose|egg\S*|nuts?|ξηρ\S*)/,' '],[/(?:gluten|dairy|lactose|egg|nut|soy)[- ]free/,' '],
 [/(?:γαλα|κρεμα|γιαουρτι)\s+(?:απο\s+)?(?:καρυδα\S*|ινδοκαρυδ\S*)|(?:coconut|coco)\s+(?:milk|cream|yog\w*)|(?:lait|creme)\s+de\s+coco/,' '],
 [/(?:γαλα)\s+(?:απο\s+)?αμυγδαλ\S*|almond\s+(?:or\s+cashew\s+)?milk/,' almond cashew '],[/γαλα\s+σογια\S*|soy\s+milk/,' soy '],[/γαλα\s+βρωμη\S*|oat\s+milk/,' oat '],
 [/(?:leche de tigre|tiger'?s? milk|lait de tigre)/,' ceviche '],[/(?:μοσχαρ\S*|μπριζολ\S*|χοιρ\S*|αρν\S*|κατσικ\S*)\s+γαλακτοσ/,' '],[/γαλακτοσ\s+(?:μοσχαρ\S*|αρν\S*)/,' '],
 [/(?:βουτυρο\s+κακαο|cocoa\s+butter|beurre\s+de\s+cacao)/,' '],[/peanut\s+butter|φ[υι]στικοβουτυρ\S*|beurre\s+de\s+cacahu\S*/,' peanut '],[/almond\s+butter|βουτυρο\s+αμυγδαλ\S*/,' almond '],[/butternut|butter\s*nut/,' '],
 [/(?:beurre|βουτυρο|butter)\s+noisette|noisette\s+(?:butter|βουτυρο)/,' butter '],[/nutmeg|coconuts?|doughnuts?|chest\s?nuts?/,' '],[/eggplants?/,' '],
 [/(?:αυγα?|αβγα?|eggs?)\s+(?:μπακαλ\S*|σολομ\S*|λευκου\s+ταραμ\S*|ταραμ\S*|πεστροφ\S*)|salmon\s+eggs?|αυγοταραχ\S*/,' fish roe '],
 [/(?:corn|rice|potato|chick\s?pea|gram|tapioca|coconut|buckwheat)\s+(?:flour|flower|starch)|cornflou?r|corn\s?starch|(?:αλευρι|αμυλο|νιφαδεσ)\s+(?:απο\s+)?(?:καλαμποκι\S*|ρυζι\S*|πατατ\S*|ρεβ[υι]θι\S*|ταπιοκ\S*|φαγοπυρ\S*|χαρουπ\S*)|ρυζαλευρ\S*|καλαμποκαλευρ\S*|χαρουπαλευρ\S*|κορν\s?φλα\S*|fecule/,' '],
 [/(?:αλευρι|πουδρα)\s+αμυγδαλ\S*|almond\s+(?:flour|powder|meal)/,' almond '],
 [/rice\s+(?:noodles?|vermicelli|crackers?|paper)|vermicelle\s+de\s+riz/,' '],[/(?:king\s+)?oyster\s+mushrooms?|king\s+oyster|πλευρωτ\S*/,' '],[/calamarata|καλαμαρατα/,' pasta '],
 [/kochi|krokos?\s+koz\S*|κροκ\S+\s+κοζ\S*/,' '],[/κροκετ\S*/,' panko '],[/φετ(?:α|εσ)\s+(?:απο\s+)?(?:ψωμ\S*|προζυμ\S*)/,' bread '],
 [/φετα\s+(?:απο\s+)?(?:λεμον\S*|λαιμ\S*|πορτοκαλ\S*|μπεικον|ντοματ\S*|αγγουρ\S*|καρπουζ\S*)/,' '],[/cream\s+of\s+tartar/,' '],[/μοσχοκαρυδ\S*/,' '],[/(?:oyster|sword|cat)\s?leaf/,' '],[/ποτηρ\S*\s+κρασιου|wine\s+glass/,' '],
 [/φασολια σογια\S*|soy\s?beans?/,' edamame '],[/(?:lecithine?|λεκιθινη)\s+(?:de\s+)?(?:soy|soja|σογια\S*)|soy\s+lecithin\S*/,' lecithin tofu '],
 [/φυλλο\s+ζελατ\S*|ζελατιν\S*[^α-ω]+φυλλο/,' ζελατινη '],[/φυλλο\s+(?:δαφν\S*|χρυσ\S*|μπανανα\S*|kaffir|λαιμ\S*|δυοσμ\S*|βασιλικ\S*|μαρουλ\S*|νορι|nori|ασημ\S*|λαχαν\S*|φασκομηλ\S*|\[τσιπ\S*)|σπασμεν\S*\s+φυλλο|\d\s*φυλλο\s*$|μην ψαρι|sucre\s+roux|cream\s+gel|κακαο\s+βουτυρο|(?:tomato|tomate|strained tomato)\s+poulpe/,' '],
 [/ταλιατελ\S*\s+καροτ\S*|καροτ[^,]*ταλιατελ\S*/,' ']
].map(([r,w])=>[new RegExp(r.source,'g'),w]);
const R={
gluten:[`<soy>|<soya>|<soja>|<σογιασ?>|αλευρ|flour|farine|σιμιγδ|semol|πλιγουρ|bulgur|bulghur|κουσ\\s?κουσ|cous\\s?cous|κριθαρ|barley|<orge>|σικαλ|<rye>|σιταρ|<wheat|<ble>|<ζεα|spelt|<oats?>|βρωμη|<malt(?!o)|βυνη|seitan|ψωμ|bread|<pain>|baguett|μπαγκετ|<buns?>|<bao>|brioch|μπριοσ|<pita>|<πιτ(?:α|εσ|ακι|ακια)>|focacc|foccac|φοκατσ|pizza|πιτσα|pinza|panko|πανκο|φρυγαν|γαλετ(?:α|εσ)|crumbs|crouton|κρουτον|παξιμαδ|crostini|μπρουσκετ|bruschett|croissant|κρουασ|<pasta>|ζυμαρ|μακαρ(?:ον|αν)|macaron[i]|spagh|σπαγγ|σπαγετ|linguin|λιγκουιν|tagliat|tagliolin|ταλιατελ|pappardel|παπαρδελ|fettuc|penne|πεν+εσ|rigat|ριγ+ατ|paccher|πακερ|<orzo>|fregol|φρεγκολ|φρεγολ|gnocc|νιοκι|lasagn|λαζαν|canel+on|cannel+on|κανελον|raviol|ραβιολ|tortel+|capel+et|cappel+|χυλοπιτ|hilopit|noodle|<ramen>|<udon>|<soba>|yakisob|κανταιφ|kadaif|kataif|phyl+o|<fil+o>|φυλλο\\s(?:κρουστ|βηρυτ|σφολ)|φυλλα\\s(?:κρουστ|βηρυτ)|filo|σφολιατ|puff|feuillet|feuille de br|<ζυμη|<ζυμεσ|προζυμ|sourdough|levain|dough|σαμπλε|sable|crumble|κραμπλ|streusel|biscuit|μπισκοτ|cookie|digestive|savoiard|σαβαγιαρ|cake|κεικ|παντεσπ|sponge|genois|tempura|τεμπουρ|κουρκουτ|batter|wonton|gyoza|dumpling|spring roll|empanad|beer|μπυρα|μπιρα|<ρου>|<roux>|μπεσαμελ|bechamel|soy sauce|soya sauce|sauce soja|σογια σωσ|yamasa|kikkoman|usuk?uchi|teriyaki|hoisin|yakiniku|tonkatsu|bulldog|oyster sauce|gochujang|gochu|kochujang|gojud|barley miso|okonomiyaki|<τραχανα|(?:all purpose|self rais\\w*|bread|wheat|strong|plain|cake) flower|<τουρτ|crepe|κρεπ|<κρεπα|pate a choux|πατα σου|<φυλλο>|τραγαν\\S* φυλλο|φεγι[εαντι]+ν|<φιδε|tenkasu|tempura|κουλουρ|σνιτσελ|schnitz|στροιζελ|toastinet|maggi|maggy|τεριγιακι|buldog|peking sauce|mapo|φαρινα|lbp sauce|πολυσπορο`,
 `tamari(?!n)|<miso>|ponzu|worces|sausage|λουκαν|chorizo|salami|σαλαμι|burger|μπιφτεκ|keftede|meat ?balls?|κεφτεδ|tortil+a|<tacos?>|tostada|cracker|κρακερ|tuile|τουιλ|<pie>|<tarts?>|<ταρτ(?:α|εσ|ακι|ακια)>|κρουστα|bouillon|κυβοσ|surimi|falafel|φαλαφελ|αμυλο|starch|baking powder|μπεικιν|crispy (?:chicken|cod|fried|onions?|shallots?)|éclat|eclat|ouzo|ουζο|whisk|ουισκ|vodka|<koji|<ντεμι|demi.?glace|wafu|<φαρσα`],
crust:[`γαριδ|γαμπαρ|shrimp|prawn|crevette|gambas|καραβιδ|langoust|crayfish|scampi|αστακ|lobster|homard|καβουρ(?!δ|ντ)|<crabs?>|<crabe|carabin|bisque|<μπισκ>|krill|<xo>|<χο παστα`,
 `κακαβια|bouillabais|μπουγιαμπεσ|curry paste|kimchi|κιμτσι|tom yum|tom yam|θαλασσιν|seafood|fruits? de mer|shellfish|οστρακ|surimi`],
egg:[`αυγ(?:ο|α|ου|ων)|αβγ(?:ο|α|ου|ων)|<eggs?>|<oeufs?>|ασπραδ|κροκ(?:οσ|οι|ουσ|ο|ων|ου)>|yolk|albumin|αλβουμιν|mayo|μαγιον|aioli|αγιολ|αιολι|kewpie|hollandais|ολλανδεζ|bearnais|μπεαρνεζ|tartar sauce|σαλτσα ταρταρ|meringu|μαρεγκ|custard|κασταρντ|anglaise|αγγλεζ|patissi|πατισερι|sabayon|σαμπαγιον|brule|μπρουλε|tamago|genois|παντεσπ|savoiard|σαβαγιαρ|brioch|μπριοσ|caesar|ceasar|σιζαρ|pate a choux|πατα σου`,
 `<pasta>|ζυμαρ|tagliat|ταλιατελ|pappardel|fettuc|gnocc|νιοκι|raviol|ραβιολ|noodle|<ramen>|cake|κεικ|biscuit|μπισκοτ|cookie|crepe|κρεπ|tempura|batter|panko|πανκο|burger|μπιφτεκ|κεφτεδ|meat ?balls?|keftede|ice cream|παγωτ|mousse|μουσ>|cremeux|κρεμωδ|<buns?>|lecith|λεκιθ|remoulade|crumble|coleslaw|coslaw|σνιτσελ|schnitz|ταρταριν|toastinet|<τουρτ`],
fish:[`ψαρ(?:ι|ια|ιου|οσ|ακ|ιων)|(?:πετρο|αφρο)ψαρ|ψαροζουμ|<fish|(?:sword|monk|king|moon|cat|gold)fish|<cod>|<cobia|bacalao|bacalhau|μπακαλ|bass>|λαβρακ|branzino|<bream|τσιπουρ|dorad[ae]|φαγκρι|fagri|<pargo|lubina|snapper|συναγρ|σφυριδ|grouper|ροφοσ|<sole>|<turbot|καλκαν|halibut|salmon|σολ[οω]μ|saumon|tuna|<τον(?:οσ|ο|ου)>|<thon>|<atun>|hamachi|yellowtail|kampach|seriole|corvina|κορβιν|mackerel|σκουμπρ|<eel>|unagi|trout|πεστροφ|omble|herring|ρεγγ|sardin(?!ia)|σαρδελ|anchov|αντζουγ|<γαυρο|bonito|katsuob|dashi|ντασι|μπαρμπουν|ξιφια|πεσκανδριτσ|πεσκαντριτσ|caviar|χαβιαρ|oscietr|<roe>|tobiko|ikura|taram|ταραμ|bottarga|αυγοταρ|garum|<γαρο|nam pla|worces|ceviche|σεβιτσε|poisson|κακαβια|bouillabais|μπουγιαμπεσ|surimi|caesar dressing|σαλτσα σιζαρ|(?:chifa|classico|criollo) tiger|dry bonit|<bonit|karazuki|karasumi|wafu base|tosazu`,
 `ponzu|kimchi|κιμτσι|tom yum|tom yam|caesar|ceasar|σιζαρ|θαλασσιν|seafood|fruits? de mer|curry paste|gelatin|ζελατιν|furikake|squid sauce|tapenad|ταπεναντ|puttanesca|peking sauce`],
peanut:[`peanut|cacahu|αραπικ`,`satay|φ[υι]στικι>(?! αιγιν)|<nuts>|ξηρ\\S+ καρπ`],
soy:[`<soy|<soja|σογι|tofu|τοφου|edamam|ενταμαμ|εδαμαμ|<miso|<μισο>(?= (?:παστ|yuzu|shiro))|tamari(?!n)|ponzu|πονζου|teriyaki|hoisin|yakiniku|gochu|kochujang|gojud|kikkoman|yamasa|usuk?uchi|natto|tempeh|okonomiyaki|oyster sauce|tonkatsu|kewpie|mapo|τεριγιακι|buldog|bulldog|peking sauce|wafu|tosazu`,
 `lecith|λεκιθ|chocol|σοκολατ|κουβερτουρ|couvertur|worces|margarin|μαργαρ|kimchi|mayo|μαγιον|bulldog|xo sauce|burger bun|surimi|maggi|maggy`],
milk:[`<γαλα>|<γαλατοσ|<γαλακτοσ|γαλακτο|ξυνογαλ|<milk|buttermilk|<lait>|butter|βουτυρ|βουτηρ|beurre|<ghee|cream|κρεμα γαλ|κρεμασ γαλ|<κρεμα τυρ|creme|τυρι|<τυρια|cheese|fromage|<φετα(?:σ)?>|<feta>|parm[ei]|παρμεζ|pecorin|πεκορ|mozz|μοτ[σζ]αρ|μποκοντσιν|bocconc|bur+ata|μπουρατ|stracciat|στρατσιατ|fior di|ricott|ρικοτ|mascarp|μασκαρπ|gouda|γκουντα|γραβιερ|gruy|comte|manchego|cheddar|τσενταρ|fontin|provol|scam?orz|scarmorz|grana pad|<emm?ent|raclet|halloum|χαλλ?ουμ|μυζηθρ|μιζηθρ|ανθοτυρ|μανουρ|manour|κασερ|κεφαλοτ|κεφαλογρ|τσαλαφουτ|roquef|ροκφορ|gorgonz|philad|φιλαδ|yogh?[ou]|γιαουρτ|labneh|λαμπνε|κεφιρ|kefir|whey|ορο γαλ|εβαπορ|evaporat|ζαχαρουχ|condensed|παγωτ|ice cream|gelato|bechamel|μπεσαμελ|ganache|γκανα[σζ]|namelaka|ναμελακα|cremeux|κρεμωδ|panna|πανακοτ|πανα κοτ|chantil|σαντιγ|jivara|τζιβαρα|ivoire|dulcey|caramelia|azelia|opalys|bahibe|white choc|λευκη σοκολατ|σοκολατα (?:λευκη|γαλακτ)|μπεαρν|bearnais|holland|ολλανδ|brioch|μπριοσ|tzatz|τζατζ|toffee|beurr|<compte>|ξυγαλο|<staka|<στακα|procrema|pro sorbet|huancain|<κουβερτουρα γαλ|φεγι[εαντι]+ν`,
 `<κρεμα|chocol|σοκολατ|κουβερτουρ|couvertur|caramel(?!i[sz])|καραμελ(?!ωμ)|<pesto|πεστο|mousse|<μουσ>|cake|κεικ|biscuit|μπισκοτ|croissant|puff|σφολιατ|feuillet|margarin|μαργαρ|<buns?>|cookie|crumble|κραμπλ|σαμπλε|sable|gianduj|τζιαντουγ|chorizo|sausage|risott|ριζοτ|πουρεσ? πατατ|(?:potato|pomme de terre) puree|puree pomme|gratin|ογκρατ|<φαρσα|στροιζελ|toastinet|κουλουρ|crepe|κρεπ|πατα σου|pate a choux|guanaja|γκουαναχα|illanka|<τουρτ`],
nuts:[`παστα φιστικ|almond|αμυγδαλ|amande|amaret|marzip|hazeln|φουντουκ|noisett|walnut|<καρυδι|καρυδοψ|cashew|κασιου|pecan|πεκαν|pistach|(?:φ[υι]στικ\\S*) αιγιν|αιγινησ|macadam|brazil nut|pralin|πραλιν|gianduj|τζιαντουγ|nougat|νουγκα|nutella|frangipan|<nuts?>|ξηρ\\S+ καρπ|orgeat`,
 `φ[υι]στικι>|<pesto|πεστο|eclat d'or|pine nut|pine seed|κουκουναρ|pinoli|<pignon|chocol|σοκολατ|κουβερτουρ|romesco|dukkah|muesli|γκρανολ|granola|baklav|μπακλαβ|λουκουμι|<τουρτ|φεγι[εαντι]+ν`],
celery:[`celer[yi]|celeri|σελ[ειη]ρ[υι]|σελιν`,
 `bouillon|<stock|stock>|broth|ζωμ(?:οσ|ο|ου)>|fond (?:de|blanc|brun)|demi.?glace|mirepoix|μιρεπουα|worces|sausage|<v8|bloody|<ντεμι|<demi>(?! harr| rond)|jus de via|<jus viande|meat jus|maggi|maggy|bolognes|μπολον|λαχανικων`],
mustard:[`mustard|μουσταρδ|moutard|dijon|ντιζον|σιναπ`,
 `mayo|μαγιον|vinaigrett|βινεγκρ|curry|καρυ>|καρι>|dressing|remoulade|sausage|burger sauce|piccalil|pickle|caesar|ceasar|σιζαρ|coleslaw|coslaw|<κιμα sauce`],
sesame:[`sesam|σουσαμ|σησαμ|σουσαμελ|tahin|tachin|thaini|ταχιν|<goma|hum+us|χουμουσ|χαλβα|halva|za[' ]?at+ar|ζαταρ|gomasio|furikake|shichimi|togarashi|hoisin|<παστελι|sichimi`,
 `falafel|φαλαφελ|dukkah|<buns?>|burger|bagel|κουλουρ|gochu|kochujang|yakiniku|<παστελι|τεριγιακι|teriyaki|πολυσπορο|peking sauce|wafu`],
sulph:[`<wines?>|<κρασ(?:ι|ια|ιου)|<vin (?:blanc|rouge)|champagn|σαμπαν|prosecc|<porto?>|<πορτο>|marsala|μαρσαλ|madeir|sherry|jerez|vermout|βερμουτ|μαυροδαφν|vinsanto|βινσαντο|ρετσιν|ασυρτικ|ximen|balsam|βαλσαμ|xeres|wine vinegar|vinaigre de vin|κρασοξ[υι]δ|ξυδι (?:κρασ|xeres|λευκ|κοκκιν)|sulph|sulfi|θειωδ|bisulf`,
 `vinegar|vinaigre|ξ[υι]δ(?:ι|ο)|<raisins?>|σταφιδ|(?:dried|dry|αποξηραμεν\\S*) (?:fruit|fig|apric|φρουτ|συκ|βερ[ιυ]κ)|δαμασκην|prune|dates?>|χουρμα|petimez|cider|μηλιτ|beer|μπυρα|pickle|wasabi|horserad|mirin|<sake|<σακε>|cognac|κονιακ|κρανμπερ|cranber|<ντεμι|demi.?glace|jus de via|<jus viande`],
lupin:[`lupin|λουπιν`,`$^`],
moll:[`<μυδ(?:ι|ια|ιων|οπ)|mussel|<moules?>|στρειδ|<oysters?|huitre|αχιβαδ|<clams?|<vongol|χτεν(?:ι|ια|ιων)|scallop|saint.?jacques|κυδωνια θαλ|octop|χταποδ|<poulpe(?! στρ)|pulpo|squid|calam|καλαμαρ|σουπι(?:α|εσ|ασ|ων)|cuttlef|μελανι|squid ink|<encre|snail|escargot|σαλιγκαρ|χοχλι|abalon|<xo>|<χο παστα|αμμοσωλην|tentacle|πλοκαμ|<θραψαλ`,
 `θαλασσιν|seafood|fruits? de mer|shellfish|οστρακ|bouillabais|μπουγιαμπεσ|κακαβια|tuile μελ`]
};
const K=Object.keys(R),RX=K.map(k=>[k,rx(R[k][0]),rx(R[k][1])]),HEAD=/^--\s*(.*?)\s*--$/;
/* one line -> {gluten:2, milk:1 ...} */
function line(s){
  let z=flat(s);for(const [r,w] of OUT)z=z.replace(r,w);
  const o={};for(const [k,a,b] of RX){a.lastIndex=b.lastIndex=0;if(a.test(z))o[k]=2;else if(b.test(z))o[k]=1}
  /* a soup called κρέμα or a "cream" of vegetables is only a maybe; "φέτα" with a number of pieces is a slice */
  if(o.milk===2&&/ [1-9] φετα /.test(z)&&!/φετα (?:τυρ|τριμ|ηπειρ)|feta/.test(z))o.milk=1;
  return o;
}
/* a whole recipe: what each allergen comes from. The name and the method can only add a "maybe" */
function recipe(r){
  const o={},put=(k,v,t)=>{const e=o[k]??={v:0,from:[]};if(v>e.v)e.v=v;if(t&&!e.from.some(q=>q[0]===t))e.from.push([t,v])};
  (r.ingredients||[]).forEach((s,i)=>{const h=HEAD.exec(String(s).trim()),l=line(s);for(const k in l)put(k,h?1:l[k],h?h[1]:String(s).trim())});
  const n=line(r.recipe_name);for(const k in n)if(!o[k])put(k,1,r.recipe_name);
  for(const s of String(r.method||'').split(/[.\n;:]+/)){const l=line(s);for(const k in l)if(l[k]===2&&!o[k]?.from.some(q=>q[1]>0&&q[2]!==1))put(k,1,s.trim().slice(0,140))}
  return o;
}
return{K,line,recipe};
})();
