/* Real photographs of ingredients, from Wikimedia Commons (free licences).
   P: ingredient kind (from sheets.js) -> [test on the line, file name] in order; first match wins.
   A line that is not clearly the thing itself (powder, puree, sauce ...) keeps its drawing. */
window.Photos=(()=>{
const NOT=/powder|σκον|\bpaste|παστα|puree|πουρε|sauce|σαλτσ|dressing|vinaig|βινεγκ|chips|τσιπσ|crisp|τραγαν|pickl|τουρσι|\bgel\b|ζελε|essence|extract|εκχυλισμ|αρωμα|emuls|sorbet|παγωτ|foam|αφρ|jam\b|μαρμελαδ|syrup|σιροπ|\boil\b|(^|[^χκ])λαδι|vinegar|ξυδι|confit|κονφι|crumble|panacot|πανακοτ|namelak|ναμελακ|mousse|μουσ\b|ganache|γκανασ|κρεμωδ|cremeux|κροκετ|cracker|κραντσ|μπισκοτ|\bbase\b|βαση |ταρτασ|creme brul|στιγμιαι|bouillon|ζωμο|stock|κομποστ|compot|\broot\b/;
/* how it is cut: thin slices, or small pieces */
const SLI=/φετ(α|εσ)|εμινσ|eminc|slice|ζουλιεν|julienne|washer|ροδελ|στη[νσ]? μεση/,CUT=/κομμ|καρε|κυβ|μπρινουαζ|brunoise|dice|chopp|hach|μινσ|minc|(^|\s)ασε(\s|$)|τριμμ|grat|κοφτ|πολτ|mirep|μιρεπ|λιωμ|σπασμ|microplane|μπατον|ταλιατ|τριχα/;
const ANY=/./,P={
garlic:[[/εγκαρσ|μεση/,'Garlic bulbs and cloves.jpg'],[SLI,'Minced garlic at a culinary class in Baozhong Junior High School 2014-11-07.jpg'],[CUT,'Minced garlic at a culinary class in Baozhong Junior High School 2014-11-07.jpg'],[ANY,'Garlic bulbs and cloves.jpg']],
oil:[[/ελαιολαδ|olive|παρθεν|evoo/,'Bottle of olive oil.jpg',1]],
sugar:[[/^(?!.*(isomalt|ισομαλτ|dextr|δεξτρ|meringue|μαρεγκ|vanil|βανιλ|palm)).*$/,'Sucre blanc cassonade complet rapadura.jpg',1]],
salt:[[ANY,'Salt shaker on white background.jpg']],
vin:[[/white|λευκ|ασπρ|apple|μηλ/,''],[/balsam|βαλσαμ|μπαλσαμ/,'Balsamic vinegar (drops).jpg',1]],
lemon:[[/^(?!.*(balm|verbena|λουιζ|grass)).*$/,'Lemon-Whole-Split.jpg']],
lime:[[/^(?!.*(leaf|leaves|φυλλ)).*$/,'Lime-Whole-Split.jpg']],
flour:[[/^(?!.*(αμυγδαλ|almond|corn|κορν|καλαμπ|ρυζ|rice|starch|αμυλ|panko|crumb|φρυγ|semol|σιμιγ|polent|πολεντ|tapioc|ρεβυθ|ρεβιθ|chickpea)).*(αλευρ|flour|flower|farine)/,'All-Purpose Flour (4107895947).jpg']],
onion:[[/fried|τηγαν|caramel|καραμελ/,''],[/^(?=.*(\bred\b|κοκκιν|ξερο κοκ|rouge)).*(φετ|εμινσ|eminc|slice|ζουλιεν|julienne|washer)/,'Sliced red onion.jpg'],[/^(?=.*(\bred\b|κοκκιν|ξερο κοκ|rouge)).*(κομμ|καρε|brunoise|dice|chopp|grat|τριμμ)/,'Chopped red onion.jpg'],
  [/\bred\b|κοκκιν|ξερο κοκ|rouge/,'Red onions 11.jpg'],[SLI,'Onions sliced into rings.jpg'],[CUT,'Chopped onion.jpg'],[ANY,'Mixed onions.jpg']],
butter:[[/^(?!.*(cocoa|κακαο|peanut|φυστικ|brown|noisette|καμεν)).*$/,'Sliced clarified butter.png']],
pepper:[[/white|λευκ|ασπρ|pink|ροζ|sichuan|σετσουαν|αλατι|salt|cayen|καγιεν/,''],[ANY,'Black Peppercorns.jpg',1]],
tom:[[/dried|λιαστ|αποξηρ|sun/,''],
  [/φετ(α|εσ)\b|φετ(α|εσ)($|\s)|ροδελ|slice|μεση|μηκοσ|half|cut(ted)? in/,'Tomato-cut vertical.png'],
  [/κομμ|pico|καρε|κυβ|κον ?κασ|κινκασ|concass|dice|chopp|ζουλιεν|julienne|stripe|τριμμ|grated/,'A sliced tomato on a saucer.jpg'],[/cherry|cherri|ceris|τσερι|ντοματιν|τοματιν/,'Cherry-Tomatoes-in-Pack.jpg'],[ANY,'Tomato je.jpg']],
parsl:[[/seed|σπορ|κοκκ/,''],[/coriand|κολιανδ|cilantr/,'Bunches of coriander leaves.jpg'],[/parsl|μαιντ|persil/,'Italian flat leaf parsley.jpg']],
soy:[[/^(?!.*(ponzu|πονζ|worc|tamarind|ταμαρ)).*(soy|σογια|soja|tamari)/,'Soy sauce 2.jpg',1]],
basil:[[/fresh|φρεσκ/,''],[/oregan|ριγαν/,'Oregano dried.JPG'],[/κινοα|quinoa|thai|ταυλ/,''],[/βασιλικ|basil/,'Fresh green basil leaves (54986224214).jpg']],
milk:[[/coco|καρυδ|almond|αμυγδαλ|condens|εβαπορ|ζαχαρουχ|evapor|soy|σογια|oat/,''],[/milk|γαλα|lait/,'Glass of Milk (33657535532).jpg']],
spirit:[[/mirin|μιριν/,'Mirinbowl.jpg']],
cheese:[
  [/(pecor|πεκορ).*(parm|παρμ)|(parm|παρμ).*(pecor|πεκορ)|(γραβιερ|κασερ).* η |stuffed|γεμιστ|πατατ|κουνουπ|mac &|steak|νιοκ|μαντολατ|skin|paste/,''],
  [/pecor|πεκορ/,'Pecorino romano cheese.jpg'],[/parmes|παρμεζ|parmig/,'Parmigiano reggiano piece.jpg'],[/grana/,'Grana Padano DOP Riserva.jpg'],
  [/cheddar|τσενταρ/,'Somerset-Cheddar.jpg'],[/gruyer/,'Gruyere alpage th wa.jpg'],[/comte/,'Comte AOP.jpg'],[/manchego/,'Queso Manchego. Inauguración del 38º Salón Gourmets (cropped).jpg'],
  [/gouda|γκουντ/,'Chesses gouda affinage.JPG'],[/fontin/,'Fontina DOP.jpg'],[/scam|scarm/,'Scamorza chez un fromager.jpg'],[/ricott|ρικοτ/,'Ricotta fresca.jpg'],
  [/χαλλ?ουμ|hallo?um/,'Halloumislice zoom.jpg'],[/μυζηθρ|mizithr/,'Homemade Mizithra.jpg'],[/μανουρ|manour/,'Manouri.jpg'],[/ανθοτυρ/,'Ανθότυρος.JPG'],[/κεφαλο|kefalo/,''],[/γραβιερ|gravier/,'Graviera Kritis Kraounaki Rethymnou.jpg'],
  [/blue cheese|μπλε τυρ|roquef|ροκφορ|gorgonz|γκοργκ/,'Roquefort Cheese Grenoble.jpg']],
cumin:[[/ground|αλεσμ|τριμμ/,''],[/cumin|κυμινο/,'Seeds of Cumin.jpg']],
egg:[[/ταραμ|αυγοταρ|quail|ορτυκ|bottarga/,''],[ANY,'White-&-Brown-Eggs.jpg']],
choc:[[/white|λευκ|ασπρ|ivoire|blanc/,'Chopped white chocolate chunks.jpg'],[/milk|γαλακ|jivara|dulcey|gianduj|τζαντ|inspiration|ruby|caramel|καραμελ|κουρουν|strawb|passion/,''],[/dark|μαυρ|κουβερτ|couvert|bitter|noir|guanaja|σοκολατα|chocolate/,"Green and Black's dark chocolate bar 2.jpg"]],
gingr:[[/turmer|κουρκουμ|galang|γκαλανγκ|dried|ξερ/,''],[/ginger|τζιντζερ|gingemb|πιπεροριζ/,'Ginger Root (179871501).jpeg']],
chil:[[/flake|νιφαδ|μπουκοβ|dried|ξερ|αποξηρ|smoked|καπνισ|παπρικ/,''],[/chil|τσιλ|καυτερ/,'Madame Jeanette and other chillies.jpg']],
spring:[[/^(?=.*(spring|scallion|κρεμμυδ|cebette|onion)).*(φετ|slice|κομμ|dice|chopp|hach|emin|εμινσ|brunoise|καρε)/,'Sliced green onion by Joshua Rappeneker.jpg'],[/spring|scallion|κρεμμυδακ|κρεμμυδι φρ|cebette|φρεσκ\S* κρεμμυδ|fresh onion/,'CSA-Red-Spring-Onions.jpg']],
must:[[/seed|σπορ|κοκκ|grain|honey|μελι/,''],[ANY,'Mustard.JPG',1]],
syr:[[/glucos|γλυκοζ|glycos/,'Corn syrup.jpg',1]],
carrot:[[/τριμμ|grat/,'Grated carrot for a colslaw.JPG'],[SLI,'Diced carrot.jpg'],[CUT,'Diced carrot.jpg'],[ANY,'Vegetable-Carrot-Bundle-wStalks.jpg']],
yolk:[[ANY,'Raw egg.jpg',1]],
bell:[[/^(?=.*(κιτριν|yellow)).*/,''],[/^(?=.*(red|κοκκιν|φλωριν|florin)).*(κομμ|καρε|κυβ|brunoise|dice|chopp|ζουλιεν|julienne|slice|trimm)/,'Bell pepper cut apart.jpg'],[/^(?=.*(green|πρασιν)).*(κομμ|καρε|κυβ|brunoise|dice|chopp|ζουλιεν|julienne|slice)/,'Sliced Bell pepper.jpg'],[/red|κοκκιν|φλωριν|florin/,'Red-Pepper.jpg'],[/green|πρασιν/,'Green-Bell-Pepper.jpg']],
wine:[[/port|πορτο|marsal|μαρσαλ|sherry|vermou|βερμουτ|madeir|champ|σαμπ|prosec/,''],[/white|λευκ|ασπρ|blanc/,'White Wine Glas.jpg',1],[/red|κοκκιν|rouge/,'Red Wine Glass.jpg',1]],
celery:[[/celeriac|σελινοριζ|root|ριζα|φινοκ|fennel|μαραθ|seed|σπορ|salt|αλατι/,''],[/celer|σελερ|σελιν/,'Celery 1.jpg']],
honey:[[ANY,'Runny hunny.jpg']],
leafs:[[/spinach|σπανακ/,'Fresh Spinach leaves.jpg']],
paprika:[[ANY,'Pimentón Tap de Cortí (cropped).jpg',1]],
orange:[[/blossom|ανθ|dried|αποξηρ/,''],[/orange|πορτοκαλ/,'Oranges - whole-halved-segment.jpg']],
mayo:[[/sriracha|truff|τρουφ|wasabi|yuzu|chipot|garlic|σκορδ|aiol|αιολ|tartar|ταρταρ|holland|ολλανδ|lemon|λεμον/,''],[/mayo|μαγιον/,'Mayonnaise (1).jpg',1]],
rice:[[/paper|φυλλ|black|μαυρ|brown|puff|noodle|quinoa|κινοα|πλιγουρ|bulg|wild/,''],[/rice|ρυζι|riso/,'White rice.jpg']],
thyme:[[ANY,'Thyme-Bundle.jpg']],
hot:[[/mayo|μαγιον/,''],[/srir|σριρ/,'Siracha sauce.jpg',1]],
kaffir:[[/kaffir|καφιρ|curry/,''],[/βοταν|bouquet|garni|herb/,''],[/δαφν|bay|laurier/,'Bay Leaves.JPG']],
nut:[[/pralin|πραλιν|ground|αλεσμ|πουδρ|poudre|τριμμ/,''],[/hazel|φουντουκ|noisette/,'Hazelnuts (Corylus avellana) - whole with kernels (cropped2).jpg'],[/walnut|καρυδι|καρυδο/,'Walnuts - whole and open with halved kernel.jpg'],[/pine|κουκουναρ|pignon/,'Pinoli.jpg']],
dill:[[/seed|σπορ/,''],[/dill|ανηθ/,'Fresh Dill Leaves.JPG']],
mush:[[/shi?itak|σιτακ|shimej|enoki|porcin|πορτσ|king|πλευρ|morel|girol|cepe|βωλιτ|dried|\bdry\b|αποξηρ|αγρι|wild|δασουσ/,''],[/mushroom|μανιταρ|champ/,'Baby-Port-Mushrooms.jpg']],
yuzu:[[/kosho|miso/,''],[/yuzu|γιουζου/,'Yuzu oranges (6459456959).jpg']],
alm:[[/πουδρ|ground|flour|αλευρ|φιλε|flake|slice|milk|γαλα|pralin|πραλιν|αλεσμ/,''],[ANY,'Almonds - in shell, shell cracked open, shelled, blanched.jpg']],
potato:[[/sweet|γλυκ|fries|τηγαν|starch|αμυλ|gnocch/,''],[ANY,'Patates.jpg']],
shallot:[[/fried|τηγαν|crisp/,''],[ANY,'Shallots - sliced and whole.jpg']],
prawn:[[/κεφαλ|head|shell|κελυφ|crab|καβουρ|καραβιδ|lobst|αστακ|dried/,''],[/shrimp|prawn|γαριδ/,'Raw Shrimp.jpg']],
cinn:[[ANY,'Cinnamomum verum spices.jpg',1]],
vanil:[[/ζαχαρ|sugar|υγρ|liquid|bourbon ex/,''],[ANY,'Vanilla 6beans.JPG']],
jala:[[/liquid|habaner|χαμπανερ|τουρσ/,''],[/jalap|χαλαπ/,'Immature jalapeno capsicum annuum var annuum.jpeg']],
icing:[[ANY,'Powdered Sugar - Macro.jpg',1]],
misoI:[[ANY,'Miso 001.jpg',1]],
tomp:[[/paste|πελτ|concentr/,'Tomato paste on spoon.jpg',1]],
cocoa:[[/butter|βουτυρ|nib/,''],[ANY,'Cocoa powder.jpg',1]],
mince:[[/chick|κοτοπ|fish|ψαρ|κοκορ|γαλοπ|turkey|αρνι|lamb|χοιρ|pork/,''],[/κιμα|minced|ground|mince/,'Hackfleisch-1.jpg']],
nori:[[/kombu|κομπου/,'Kombu.jpg'],[/σελιν|anori/,''],[/nori|νορι/,'Nori.jpg']],
truf:[[/white|λευκ/,''],[ANY,'Truffe noire du Périgord.jpg']],
apple:[[/κυδων|quince|πρασιν|green|smith|juice|χυμο|cider|ξυδ|ξιδ|vinegar/,''],[ANY,'Honeycrisp-Apple.jpg']],
sesame:[[/black|μαυρ/,''],[ANY,'White Sesame Seeds.jpg']],
pist:[[/almond|αμυγδ|pralin|πραλιν|αλεσμ|ground|αραπικ|peanut/,''],[ANY,'Pistachio vera.jpg']],
capers:[[/φυλλ|leaves|leaf/,''],[ANY,'Pickled capers.jpg',1]],
ketch:[[/bbq|μπαρμπ/,''],[/ketchup|κετσαπ/,'Ketchup 20160918 181342 (cropped).jpg',1]],
olive:[[/green|πρασιν/,''],[ANY,'Olives in bowl.jpg']],
blue:[[ANY,'Feta Cheese.jpg']],
burr:[[/strac|στρατ|smok|καπν|parm|παρμ|cheeses|φετα|fior/,''],[/burrat|μπουρατ/,'Burrata2.jpg'],[/buff?al|βουβαλ/,'Mozzarella di bufala3.jpg'],[/mozz|μοτ[σζ]/,'Mozzarella cheese.jpg']],
mango:[[ANY,'Mangos - single and halved.jpg']],
straw:[[ANY,'Garden strawberry (Fragaria × ananassa) single2.jpg']],
rasp:[[ANY,'Raspberries (Rubus idaeus).jpg']],
coffee:[[/κοκκ|bean/,'Roasted coffee beans.jpg']],
grapef:[[ANY,'Grapefruits - whole-halved-segments.jpg']],
cauli:[[/purple|μωβ|μοβ/,''],[ANY,'Chou-fleur 02.jpg']],
brocc:[[/ini|ινι|roman|ρομαν/,''],[ANY,'Broccoli and cross section edit.jpg']],
aspar:[[/white|λευκ|γλυκομπ/,''],[ANY,'Asparagus-Bundle.jpg']],
peach:[[/αποξηρ|dried/,''],[/apric|βερικ|abricot/,'Apricot and cross section.jpg']],
avo:[[/γεμιστ|τυρ|guac|γουακ/,''],[ANY,'Avocado Hass - single and halved.jpg']],
pear:[[/pear|poire|αχλαδ/,'Pears.jpg']],
bisc:[[/digest|πτι|petit/,'Digestive biscuits.jpg',1]],
swpot:[[/purple|μωβ|μοβ/,''],[ANY,'Ipomoea batatas 006.JPG']]
};
/* words that mean the line is something made from the ingredient, or another thing with a similar name */
const X={
nori:/kombucha|water|νερο/,spirit:/miso|pork/,flour:/πατατ|tortill|okonom|χαρουπ|ριζα|whole wheat|μαυρο/,kaffir:/old bay|βασιλ|μαυροδ/,pepper:/florin|guaj|chimi|sans|szech|cajun|crunchy|sauce|σαλτσ|espelet|εσπελετ|κοκκινο|αλεπο|πιπερακι|κρεατ|long|κακαο/,oil:/καλαμαρ|χταποδ|ντοματιν|σπαγγετ|κρεμμυδι|onion|tuna|πουδρα|infused|βασιλ|ανηθ/,yolk:/poivron/,garlic:/σκορδολαδ|αγριου|wild|black|μαυρ|fried|frit|granul|σκορδομ|τηγαν|roast|ψητ|butter|βουτυρ/,salt:/αλατισμ|αλατιν|pink|ροζ|κρεατ|smok|καπν|seaweed|celery|truff|τρουφ/,soy:/tamarin|lecit|λεκιθ|φασολ|bean|tofu|milk|γαλα/,
orange:/καροτ|carrot|bitter ch/,butter:/margar|μαργαρ|butter(ed|milk)|sandwich|σαντουιτσ|κρουτον|crouton|bisc|carrot|garlic|σκορδ|lemon|λεμον|almond|lettuce|squash/,
sugar:/χρωστικ|ινβερτ|σαβοιαρ|glace|ιμβερτ|invert|water|νερο|ζαχαριδ|coconut|snap|free/,thyme:/βοταν|herb/,rosem:/βοταν|herb/,celery:/physal|μουσελ|αρακα/,
tom:/κρουστ|πολτ|strain|concentr|συμπυκν|νερο|water|ζυμο|χυμοσ|juice|pulp|πουλπ|blend|leche|confit|semi|ημι|ψητ|roast|consom|tartar|tomatil|πελτ|γεμιστ/,
onion:/λιποσ|ζωμοσ|υλικα|granul|pulp|soubise|sofri|πικλα|spring|green|pearl|σταματ|στιφαδ|ring/,lime:/\bvin\b|bonito|φινγκερ|finger|leche|cordial/,lemon:/σορμπε|μανγκο|βανιλ|χλωρ|παστου|λαδολεμ|αρτυμ|salt|preserv|cake|curd|butter/,
vin:/βινεγκ|vinaigr|λαδοξ|glaz|γλασ|cream|κρεμ/,mayo:/jalap|χαλαπ|spicy|πικαντ|chil|black|μαυρ|tuna|udon|mustard|dijon|μουστ|vegan|curry|καρι|kimch|miso|pepper|saff|herb|lime/,
chil:/chillian|sweet|γλυκο|chilean|guaj|\bdry\b|bean|garlic|σκορδ|jam|con carne/,milk:/tiger|leche|poudre|ξηρο|concentr|συμπυκν|chocol|σοκολ|μοσχαρ|mozz|κρεμα γαλ|butter|ξυνο|κεφιρ/,
gingr:/πικλ|hajik|fried|τηγαν|candied|ale\b|beer|bread/,choc:/βατομ|τσιλβαρ|γαλα|αμυγδαλ|απομιμ|azelia|butter|φιδε|cake|κεικ|brown|milk|biscuit|mousse|κρεμ|τρουφ|φλοι|chip|sorbet/,
must:/σαλτσ|σκον|powder|cress|φυλλ|πικλ|νερο|water|σιναπ|green|dress/,alm:/hazel|poudre|butter|βουτυρ|φυλλ|fried|cake/,basil:/εστραγκ|μαιντ|coriand|κολιανδ|mint|cress|quinoa|κινοα|seed/,
rice:/vermic|crack|venere|σουφλ|flour|αλευρ|vineg|ξυδ|ξιδ|wine|κρασι|gyoza|galet|γεμιστ|cake|sticky|πιλαφ|fried|risot|ριζοτ|crisp/,
mush:/tromp|portob|πορτομπ|ενοκ|γεμιστ|κρεμ|chanter|truff|ragou|mix|μιξ|oyster|maitake/,syr:/powder|σκον|poudre|atomi|maple|dry|ξηρ|agave|vanil/,prawn:/κιμασ|dried|αποξηρ|butter|bisq|μπισκ|tempura|τεμπουρ|crack|panko|dumpl|τηγαν|ραβιολ|ravio/,
misoI:/dress|water|νερο|soup|soupe|σουπα|mayo|butter|caramel|marinat|μαριν|glaz|cod|eggpl/,potato:/κολοκασ|chorizo|massed|ζυμωμ|fried|flake|mash|νιοκ|βρασ|κροκετ|salad|bread|ψωμι|hash|baked|chip|γεμιστ|boil|frit|pave/,
truf:/juice|jus|χυμο|περλ|αλατ|salt|tiger|yuzu|σοκολατ|choc|butter|mayo|honey|μελι|cream/,leafs:/ravio|πιτα|σπανακοπ|cream|κρεμ|butter|goma/,cocoa:/σαλτσ|λευκο|grue/,yuzu:/kosh|κοσο|tobik|marmel|mayo|miso|butter/,
carrot:/purre|σελιν|juice|χυμο|cake|κεικ|\bjus\b|κορδ/,apple:/caram|tart|πιτα/,egg:/salmon|μπακαλ|hardboil|poach|ajitsu|πανκο|noodle|roll|salad|yolk|κροκ|white|ασπραδ|panko|tofu|wash/,parsl:/cress|φυτρ|σπυρι|σπασμ|\bκοκ\b|seed|root|butter|βουτυρ|stalk|κοτσαν|stem|coriander.*parsley|μαιντ.*κολιανδ|κολιανδ.*μαιντ/,
mince:/γαριδ|prawn|shrimp|garlic|ginger|onion|tuna|τονο/,nut:/butter|βουτυρ|cake|φυλλο|milk|\bpepin/,honey:/mustard|μουστ|sauce|cake|dew|butter/,mango:/καραμελ|salad|chutn|τσατν|juice|curry|lassi|passion/,olive:/κραμπλ|tapen|λαδ|cake|ελαιωτ/,
capers:/φυλλ|berr/,straw:/dried|juice/,rasp:/dried|juice/,cauli:/cous|κουσ|rice|cream|κρεμ/,sesame:/panko|crust|mix|κουλουρ|ηλιοσπ|κολοκυθ|παπαρουν|λιναρ|sunfl|pepit|poppy|dress|hemp|chia/,
bell:/stuffed|γεμιστ|roast|ψητ|calabr|jam|oil|juice|leche/,dill:/fennel|φοιν|βασιλ|cress|butter/,swpot:/fried|puree|flour|fries|chips|crisp/,cumin:/fennel|caraw|μαραθ|cardam|curry|clove|καρδαμ|γαρυφ|mix/,cinn:/clove|γαρυφ|nutmeg|μοσχοκ/,vanil:/\bext\b|κανελ|crea|κρεμ|norohy.*tad|ice|παντεσπ/,
coffee:/jelly|ice/,blue:/tart|ταρτ|κρεμ|cream|σαλτσ|sauce|μους|γεμιστ|παναρ|κροκετ|τηγαν|καπνιστ|smok|παξιμ/
};
/* finished dishes: no ingredient photo */
const DISH=/salad|σαλατ|sandwich|ravio|ραβιολ|risott|ριζοτ|burger|μπεργκερ|tempura|τεμπουρ|γεμιστ|stuffed|marinad|μαριναδ|\btart|ταρτα|soup\b|σουπα(?!σ)|gyoza|empanad|taco|curry oil|caramelis|καραμελωμ/;
/* Commons keeps a file under the first digits of the MD5 of its name; H holds them */
const H={"Chopped onion.jpg": "2c", "Onions sliced into rings.jpg": "2b", "Chopped red onion.jpg": "61", "Sliced red onion.jpg": "3e", "Sliced green onion by Joshua Rappeneker.jpg": "e6", "Diced carrot.jpg": "db", "Grated carrot for a colslaw.JPG": "77", "Minced garlic at a culinary class in Baozhong Junior High School 2014-11-07.jpg": "29", "Bell pepper cut apart.jpg": "96", "Sliced Bell pepper.jpg": "6f", "A sliced tomato on a saucer.jpg": "b1", "Tomato-cut vertical.png": "d8", "All-Purpose Flour (4107895947).jpg": "64", "Almonds - in shell, shell cracked open, shelled, blanched.jpg": "37", "Apricot and cross section.jpg": "2a", "Asparagus-Bundle.jpg": "3d", "Avocado Hass - single and halved.jpg": "c9", "Baby-Port-Mushrooms.jpg": "c5", "Balsamic vinegar (drops).jpg": "4e", "Bay Leaves.JPG": "a8", "Black Peppercorns.jpg": "c8", "Bottle of olive oil.jpg": "13", "Broccoli and cross section edit.jpg": "03", "Bunches of coriander leaves.jpg": "b7", "Burrata2.jpg": "f1", "CSA-Red-Spring-Onions.jpg": "da", "Celery 1.jpg": "0d", "Cherry-Tomatoes-in-Pack.jpg": "39", "Chesses gouda affinage.JPG": "fb", "Chopped white chocolate chunks.jpg": "47", "Chou-fleur 02.jpg": "2f", "Cinnamomum verum spices.jpg": "de", "Cocoa powder.jpg": "4d", "Comte AOP.jpg": "2a", "Corn syrup.jpg": "96", "Digestive biscuits.jpg": "47", "Feta Cheese.jpg": "28", "Fontina DOP.jpg": "34", "Fresh Dill Leaves.JPG": "60", "Fresh Spinach leaves.jpg": "56", "Fresh green basil leaves (54986224214).jpg": "5c", "Garden strawberry (Fragaria × ananassa) single2.jpg": "4c", "Garlic bulbs and cloves.jpg": "9a", "Ginger Root (179871501).jpeg": "dd", "Glass of Milk (33657535532).jpg": "a5", "Grana Padano DOP Riserva.jpg": "03", "Grapefruits - whole-halved-segments.jpg": "8c", "Graviera Kritis Kraounaki Rethymnou.jpg": "41", "Green and Black's dark chocolate bar 2.jpg": "cd", "Green-Bell-Pepper.jpg": "b7", "Gruyere alpage th wa.jpg": "d9", "Hackfleisch-1.jpg": "d1", "Halloumislice zoom.jpg": "57", "Hazelnuts (Corylus avellana) - whole with kernels (cropped2).jpg": "54", "Homemade Mizithra.jpg": "fb", "Honeycrisp-Apple.jpg": "07", "Immature jalapeno capsicum annuum var annuum.jpeg": "d6", "Ipomoea batatas 006.JPG": "58", "Italian flat leaf parsley.jpg": "22", "Ketchup 20160918 181342 (cropped).jpg": "f3", "Kombu.jpg": "10", "Lemon-Whole-Split.jpg": "c7", "Lime-Whole-Split.jpg": "68", "Madame Jeanette and other chillies.jpg": "50", "Mangos - single and halved.jpg": "74", "Manouri.jpg": "54", "Mayonnaise (1).jpg": "60", "Mirinbowl.jpg": "e0", "Miso 001.jpg": "3e", "Mixed onions.jpg": "a2", "Mozzarella cheese.jpg": "50", "Mozzarella di bufala3.jpg": "57", "Mustard.JPG": "f4", "Nori.jpg": "be", "Olives in bowl.jpg": "64", "Oranges - whole-halved-segment.jpg": "e3", "Oregano dried.JPG": "f8", "Parmigiano reggiano piece.jpg": "5b", "Patates.jpg": "ab", "Pears.jpg": "cf", "Pecorino romano cheese.jpg": "ee", "Pickled capers.jpg": "51", "Pimentón Tap de Cortí (cropped).jpg": "81", "Pinoli.jpg": "b1", "Pistachio vera.jpg": "b5", "Powdered Sugar - Macro.jpg": "5e", "Queso Manchego. Inauguración del 38º Salón Gourmets (cropped).jpg": "0d", "Raspberries (Rubus idaeus).jpg": "2b", "Raw Shrimp.jpg": "ab", "Raw egg.jpg": "35", "Red Wine Glass.jpg": "c0", "Red onions 11.jpg": "8f", "Red-Pepper.jpg": "87", "Ricotta fresca.jpg": "da", "Roasted coffee beans.jpg": "c5", "Roquefort Cheese Grenoble.jpg": "ba", "Runny hunny.jpg": "cc", "Salt shaker on white background.jpg": "78", "Scamorza chez un fromager.jpg": "6b", "Seeds of Cumin.jpg": "39", "Shallots - sliced and whole.jpg": "22", "Siracha sauce.jpg": "4e", "Sliced clarified butter.png": "dd", "Somerset-Cheddar.jpg": "18", "Soy sauce 2.jpg": "63", "Sucre blanc cassonade complet rapadura.jpg": "3c", "Thyme-Bundle.jpg": "ea", "Tomato je.jpg": "89", "Tomato paste on spoon.jpg": "e8", "Truffe noire du Périgord.jpg": "26", "Vanilla 6beans.JPG": "30", "Vegetable-Carrot-Bundle-wStalks.jpg": "a2", "Walnuts - whole and open with halved kernel.jpg": "b2", "White Sesame Seeds.jpg": "16", "White Wine Glas.jpg": "71", "White rice.jpg": "a3", "White-&-Brown-Eggs.jpg": "f9", "Yuzu oranges (6459456959).jpg": "a6", "Ανθότυρος.JPG": "5f"};
const file=n=>n.replace(/ /g,'_'),url=n=>`https://thumb.wikimedia.org/wikipedia/commons/thumb/${H[n][0]}/${H[n]}/${encodeURIComponent(file(n))}/330px-${encodeURIComponent(file(n))}`,page=n=>'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(file(n));
/* line -> file name, or '' when the drawing should stay. A third value of 1 means "powder", "sauce" etc. is what the photo shows. */
function pick(k,line){
  if(line.length>110)return'';
  const z=String(line).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ς/g,'σ').replace(/\[[^\]]*\]/g,' ').replace(/(χωρισ|without|\bno )[^,()]*?(?=ψιλοκ|κομμ|[,()]|$)/g,' ');
  if(DISH.test(z)||(X[k]&&X[k].test(z)))return'';
  for(const [re,n,own] of P[k]||[])if(re.test(z))return n&&(own||!NOT.test(z))?n:'';
  return'';
}
/* cut-outs on white are shown whole; the rest fill the frame */
const whole=n=>/^(Lemon-W|Lime-W|White-&|Baby-Port|Thyme-B|Vegetable-C|Red-Pep|Green-Bell|CSA-Red|Cherry-Tom|Honeyc|Asparagus-B|Cinnamomum|Broccoli|Salt sh|Piment|Soy sauce|Fresh Dill L|Vanilla 6|Nori|Kombu|Apricot|Tomato je|Tomato-cut|Red Wine|White Wine|Avocado H)/.test(n);
return{pick,url,page,whole,all:[...new Set(Object.values(P).flat().map(x=>x[1]).filter(Boolean))]};
})();
