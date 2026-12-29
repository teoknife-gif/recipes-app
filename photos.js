/* Real photographs of ingredients, from Wikimedia Commons (free licences).
   P: ingredient kind (from sheets.js) -> [test on the line, file name] in order; first match wins.
   A line that is not clearly the thing itself (powder, puree, sauce ...) keeps its drawing. */
window.Photos=(()=>{
const NOT=/powder|σκον|\bpaste|παστα|puree|πουρε|sauce|σαλτσ|dressing|vinaig|βινεγκ|chips|τσιπσ|crisp|τραγαν|pickl|τουρσι|\bgel\b|ζελε|essence|extract|εκχυλισμ|αρωμα|emuls|sorbet|παγωτ|foam|αφρ|jam\b|μαρμελαδ|syrup|σιροπ|\boil\b|λαδι|vinegar|ξυδι|confit|κονφι|crumble|panacot|πανακοτ|namelak|ναμελακ|mousse|μουσ\b|ganache|γκανασ|κρεμωδ|cremeux|κροκετ|cracker|κραντσ|μπισκοτ|\bbase\b|βαση |ταρτασ|creme brul|στιγμιαι|bouillon|ζωμο|stock|κομποστ|compot|\broot\b/;
const ANY=/./,P={
garlic:[[ANY,'Garlic bulbs and cloves.jpg']],
oil:[[/ελαιολαδ|olive|παρθεν|evoo/,'Bottle of olive oil.jpg',1]],
sugar:[[/^(?!.*(isomalt|ισομαλτ|dextr|δεξτρ|meringue|μαρεγκ|vanil|βανιλ|palm)).*$/,'Sucre blanc cassonade complet rapadura.jpg',1]],
salt:[[ANY,'Salt shaker on white background.jpg']],
vin:[[/white|λευκ|ασπρ|apple|μηλ/,''],[/balsam|βαλσαμ|μπαλσαμ/,'Balsamic vinegar (drops).jpg',1]],
lemon:[[/^(?!.*(balm|verbena|λουιζ|grass)).*$/,'Lemon-Whole-Split.jpg']],
lime:[[/^(?!.*(leaf|leaves|φυλλ)).*$/,'Lime-Whole-Split.jpg']],
flour:[[/^(?!.*(αμυγδαλ|almond|corn|κορν|καλαμπ|ρυζ|rice|starch|αμυλ|panko|crumb|φρυγ|semol|σιμιγ|polent|πολεντ|tapioc|ρεβυθ|ρεβιθ|chickpea)).*(αλευρ|flour|farine)/,'All-Purpose Flour (4107895947).jpg']],
onion:[[/fried|τηγαν|caramel|καραμελ/,''],[/\bred\b|κοκκιν|ξερο κοκ/,'Red onions 11.jpg'],[ANY,'Mixed onions.jpg']],
butter:[[/^(?!.*(cocoa|κακαο|peanut|φυστικ|brown|noisette|καμεν)).*$/,'Sliced clarified butter.png']],
pepper:[[/white|λευκ|ασπρ|pink|ροζ|sichuan|σετσουαν|αλατι|salt|cayen|καγιεν/,''],[ANY,'Black Peppercorns.jpg',1]],
tom:[[/dried|λιαστ|αποξηρ|sun/,''],[/cherry|cherri|τσερι|ντοματιν|τοματιν/,'Cherry-Tomatoes-in-Pack.jpg'],[ANY,'Tomato je.jpg']],
parsl:[[/seed|σπορ|κοκκ/,''],[/coriand|κολιανδ|cilantr/,'Bunches of coriander leaves.jpg'],[/parsl|μαιντ|persil/,'Italian flat leaf parsley.jpg']],
soy:[[/^(?!.*(ponzu|πονζ|worc|tamarind|ταμαρ)).*(soy|σογια|soja|tamari)/,'Soy sauce 2.jpg',1]],
basil:[[/fresh|φρεσκ/,''],[/oregan|ριγαν/,'Oregano dried.JPG'],[/κινοα|quinoa|thai|ταυλ/,''],[/βασιλικ|basil/,'Fresh green basil leaves (54986224214).jpg']],
milk:[[/coco|καρυδ|almond|αμυγδαλ|condens|εβαπορ|ζαχαρουχ|evapor|soy|σογια|oat/,''],[/milk|γαλα|lait/,'Glass of Milk (33657535532).jpg']],
spirit:[[/mirin|μιριν/,'Mirinbowl.jpg']],
cheese:[[/parmes|παρμεζ|parmig/,'Parmigiano Reggiano, Italien, Europäische Union.jpg']],
cumin:[[/ground|αλεσμ|τριμμ/,''],[/cumin|κυμινο/,'Seeds of Cumin.jpg']],
egg:[[/ταραμ|αυγοταρ|quail|ορτυκ|bottarga/,''],[ANY,'White-&-Brown-Eggs.jpg']],
choc:[[/white|λευκ|ασπρ|ivoire|blanc/,'Chopped white chocolate chunks.jpg'],[/milk|γαλακ|jivara|dulcey|gianduj|τζαντ|inspiration|ruby|caramel|καραμελ|κουρουν|strawb|passion/,''],[/dark|μαυρ|κουβερτ|couvert|bitter|noir|guanaja|σοκολατα|chocolate/,"Green and Black's dark chocolate bar 2.jpg"]],
gingr:[[/turmer|κουρκουμ|galang|γκαλανγκ|dried|ξερ/,''],[/ginger|τζιντζερ|gingemb|πιπεροριζ/,'Ginger Root (179871501).jpeg']],
chil:[[/flake|νιφαδ|μπουκοβ|dried|ξερ|αποξηρ|smoked|καπνισ|παπρικ/,''],[/chil|τσιλ|καυτερ/,'Madame Jeanette and other chillies.jpg']],
spring:[[/spring|scallion|κρεμμυδακ|κρεμμυδι φρ|cebette/,'CSA-Red-Spring-Onions.jpg']],
must:[[/seed|σπορ|κοκκ|grain|honey|μελι/,''],[ANY,'Mustard.JPG',1]],
syr:[[/glucos|γλυκοζ|glycos/,'Corn syrup.jpg',1]],
carrot:[[ANY,'Vegetable-Carrot-Bundle-wStalks.jpg']],
yolk:[[ANY,'Raw egg.jpg',1]],
bell:[[/red|κοκκιν|φλωριν/,'Red-Pepper.jpg'],[/green|πρασιν/,'Green-Bell-Pepper.jpg']],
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
jala:[[/habaner|χαμπανερ|τουρσ/,''],[/jalap|χαλαπ/,'Immature jalapeno capsicum annuum var annuum.jpeg']],
icing:[[ANY,'Powdered Sugar - Macro.jpg',1]],
misoI:[[ANY,'Miso 001.jpg',1]],
tomp:[[/paste|πελτ|concentr/,'Tomato paste on spoon.jpg',1]],
cocoa:[[/butter|βουτυρ|nib/,''],[ANY,'Cocoa powder.jpg',1]],
mince:[[/chick|κοτοπ|fish|ψαρ|κοκορ|γαλοπ|turkey|αρνι|lamb|χοιρ|pork/,''],[/κιμα|minced|ground|mince/,'Hackfleisch-1.jpg']],
nori:[[/kombu|κομπου/,'Kombu.jpg'],[/σελιν|anori/,''],[/nori|νορι/,'Nori.jpg']],
truf:[[/white|λευκ/,''],[ANY,'Truffe noire du Périgord.jpg']],
apple:[[/κυδων|quince|πρασιν|green|smith|juice|χυμο|cider|ξυδ|ξιδ|vinegar/,''],[ANY,'Honeycrisp-Apple.jpg']],
sesame:[[/black|μαυρ/,''],[ANY,'White Sesame Seeds.jpg']],
pist:[[/pralin|πραλιν|αλεσμ|ground|αραπικ|peanut/,''],[ANY,'Pistachio vera.jpg']],
capers:[[/φυλλ|leaves|leaf/,''],[ANY,'Pickled capers.jpg',1]],
ketch:[[/bbq|μπαρμπ/,''],[/ketchup|κετσαπ/,'Ketchup 20160918 181342 (cropped).jpg',1]],
olive:[[/green|πρασιν/,''],[ANY,'Olives in bowl.jpg']],
blue:[[ANY,'Feta Cheese.jpg']],
burr:[[/burr|μπουρ|strac|στρατ/,''],[/mozz|μοτσ/,'Mozzarella di bufala3.jpg']],
mango:[[ANY,'Mangos - single and halved.jpg']],
straw:[[ANY,'Garden strawberry (Fragaria × ananassa) single2.jpg']],
rasp:[[ANY,'Raspberries (Rubus idaeus).jpg']],
coffee:[[/κοκκ|bean/,'Roasted coffee beans.jpg']],
grapef:[[ANY,'Grapefruits - whole-halved-segments.jpg']],
cauli:[[/purple|μωβ|μοβ/,''],[ANY,'Chou-fleur 02.jpg']],
brocc:[[/ini|ινι|roman|ρομαν/,''],[ANY,'Broccoli and cross section edit.jpg']],
aspar:[[/white|λευκ|γλυκομπ/,''],[ANY,'Asparagus-Bundle.jpg']],
peach:[[/αποξηρ|dried/,''],[/apric|βερικ|abricot/,'Apricot and cross section.jpg']],
swpot:[[/purple|μωβ|μοβ/,''],[ANY,'Ipomoea batatas 006.JPG']]
};
/* Commons keeps a file under the first digits of the MD5 of its name; H holds them */
const H={"All-Purpose Flour (4107895947).jpg": "64", "Almonds - in shell, shell cracked open, shelled, blanched.jpg": "37", "Apricot and cross section.jpg": "2a", "Asparagus-Bundle.jpg": "3d", "Baby-Port-Mushrooms.jpg": "c5", "Balsamic vinegar (drops).jpg": "4e", "Bay Leaves.JPG": "a8", "Black Peppercorns.jpg": "c8", "Bottle of olive oil.jpg": "13", "Broccoli and cross section edit.jpg": "03", "Bunches of coriander leaves.jpg": "b7", "CSA-Red-Spring-Onions.jpg": "da", "Celery 1.jpg": "0d", "Cherry-Tomatoes-in-Pack.jpg": "39", "Chopped white chocolate chunks.jpg": "47", "Chou-fleur 02.jpg": "2f", "Cinnamomum verum spices.jpg": "de", "Cocoa powder.jpg": "4d", "Corn syrup.jpg": "96", "Feta Cheese.jpg": "28", "Fresh Dill Leaves.JPG": "60", "Fresh Spinach leaves.jpg": "56", "Fresh green basil leaves (54986224214).jpg": "5c", "Garden strawberry (Fragaria × ananassa) single2.jpg": "4c", "Garlic bulbs and cloves.jpg": "9a", "Ginger Root (179871501).jpeg": "dd", "Glass of Milk (33657535532).jpg": "a5", "Grapefruits - whole-halved-segments.jpg": "8c", "Green and Black's dark chocolate bar 2.jpg": "cd", "Green-Bell-Pepper.jpg": "b7", "Hackfleisch-1.jpg": "d1", "Hazelnuts (Corylus avellana) - whole with kernels (cropped2).jpg": "54", "Honeycrisp-Apple.jpg": "07", "Immature jalapeno capsicum annuum var annuum.jpeg": "d6", "Ipomoea batatas 006.JPG": "58", "Italian flat leaf parsley.jpg": "22", "Ketchup 20160918 181342 (cropped).jpg": "f3", "Kombu.jpg": "10", "Lemon-Whole-Split.jpg": "c7", "Lime-Whole-Split.jpg": "68", "Madame Jeanette and other chillies.jpg": "50", "Mangos - single and halved.jpg": "74", "Mayonnaise (1).jpg": "60", "Mirinbowl.jpg": "e0", "Miso 001.jpg": "3e", "Mixed onions.jpg": "a2", "Mozzarella di bufala3.jpg": "57", "Mustard.JPG": "f4", "Nori.jpg": "be", "Olives in bowl.jpg": "64", "Oranges - whole-halved-segment.jpg": "e3", "Oregano dried.JPG": "f8", "Parmigiano Reggiano, Italien, Europäische Union.jpg": "d1", "Patates.jpg": "ab", "Pickled capers.jpg": "51", "Pimentón Tap de Cortí (cropped).jpg": "81", "Pinoli.jpg": "b1", "Pistachio vera.jpg": "b5", "Powdered Sugar - Macro.jpg": "5e", "Raspberries (Rubus idaeus).jpg": "2b", "Raw Shrimp.jpg": "ab", "Raw egg.jpg": "35", "Red Wine Glass.jpg": "c0", "Red onions 11.jpg": "8f", "Red-Pepper.jpg": "87", "Roasted coffee beans.jpg": "c5", "Runny hunny.jpg": "cc", "Salt shaker on white background.jpg": "78", "Seeds of Cumin.jpg": "39", "Shallots - sliced and whole.jpg": "22", "Siracha sauce.jpg": "4e", "Sliced clarified butter.png": "dd", "Soy sauce 2.jpg": "63", "Sucre blanc cassonade complet rapadura.jpg": "3c", "Thyme-Bundle.jpg": "ea", "Tomato je.jpg": "89", "Tomato paste on spoon.jpg": "e8", "Truffe noire du Périgord.jpg": "26", "Vanilla 6beans.JPG": "30", "Vegetable-Carrot-Bundle-wStalks.jpg": "a2", "Walnuts - whole and open with halved kernel.jpg": "b2", "White Sesame Seeds.jpg": "16", "White Wine Glas.jpg": "71", "White rice.jpg": "a3", "White-&-Brown-Eggs.jpg": "f9", "Yuzu oranges (6459456959).jpg": "a6"};
const file=n=>n.replace(/ /g,'_'),url=n=>`https://thumb.wikimedia.org/wikipedia/commons/thumb/${H[n][0]}/${H[n]}/${encodeURIComponent(file(n))}/330px-${encodeURIComponent(file(n))}`,page=n=>'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(file(n));
/* line -> file name, or '' when the drawing should stay. A third value of 1 means "powder", "sauce" etc. is what the photo shows. */
function pick(k,line){
  if(line.length>110)return'';
  const z=String(line).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ς/g,'σ').replace(/\[[^\]]*\]/g,' ').replace(/(χωρισ|without|\bno )[^,()]*/g,' ');
  for(const [re,n,own] of P[k]||[])if(re.test(z))return n&&(own||!NOT.test(z))?n:'';
  return'';
}
/* cut-outs on white are shown whole; the rest fill the frame */
const whole=n=>/^(Lemon-W|Lime-W|White-&|Baby-Port|Thyme-B|Vegetable-C|Red-Pep|Green-Bell|CSA-Red|Cherry-Tom|Honeyc|Asparagus-B|Cinnamomum|Broccoli|Salt sh|Piment|Soy sauce|Fresh Dill L|Vanilla 6|Nori|Kombu|Apricot|Tomato je|Red Wine|White Wine)/.test(n);
return{pick,url,page,whole,all:[...new Set(Object.values(P).flat().map(x=>x[1]).filter(Boolean))]};
})();
