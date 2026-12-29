/* Cook mode with timers, day lists, orders, cost and labels. C gives access to the app's own data and helpers. */
window.Kitchen=C=>{
const{$,esc,t,num,loc,sb,ok,err,toast,twice,nameOf}=C,O=window.Order;if(!O)return null;
const W={
el:{cp:"Αντιγράφηκε",cook:"Μαγείρεψε",day:"Λίστες ημέρας",dayB:"Ημέρα",toDay:"Στη λίστα ημέρας",cost:"Κόστος",label:"Ετικέτα",more:"Περισσότερα",recent:"Πρόσφατα",mise:"Ετοίμασε τα υλικά",step:"Βήμα {n} από {m}",prev:"Πίσω",next:"Επόμενο",start:"Ξεκίνα",fin:"Τέλος",ingB:"Υλικά",noSt:"Η συνταγή δεν έχει γραμμένη εκτέλεση. Εδώ είναι τα υλικά της.",awake:"Η οθόνη μένει ανοιχτή όσο μαγειρεύεις.",tmN:"Το χρονόμετρο χτυπάει όσο η εφαρμογή είναι ανοιχτή στην οθόνη.",tmUp:"Τέλος χρόνου",stop:"Σταμάτα",need:"Για αυτό το βήμα",addT:"Χρονόμετρο",mins:"Λεπτά",go2:"Ξεκίνα",
newDay:"Νέα λίστα",dName:"Όνομα, π.χ. Parea βραδινό",dDate:"Ημερομηνία",noDays:"Δεν υπάρχει λίστα ακόμα. Φτιάξε μία και βάλε τις συνταγές που θα ετοιμάσει η ομάδα.",old:"Παλιές λίστες",tPrep:"Ετοιμασίες",tOrd:"Παραγγελία",addR:"Συνταγή",addW:"Δουλειά",what:"Τι πρέπει να γίνει;",howM:"Πόσες μερίδες;",howX:"Πόσες φορές η συνταγή;",whoD:"Ποιος θα το κάνει",any:"Όποιος μπορεί",note:"Σημείωση",rmI:"Βγάλε από τη λίστα",sure:"Σίγουρα;",copyD:"Αντίγραφο για αύριο",delD:"Σβήσε τη λίστα",send:"Στείλε",print:"Εκτύπωση",por:"μερίδες",doneN:"{n} από {m} έτοιμα",doneBy:"Έτοιμο από {n}",noItems:"Η λίστα είναι άδεια. Πρόσθεσε συνταγές ή δουλειές.",ordN:"Τα υλικά όλων των συνταγών της λίστας, μαζεμένα. Τσέκαρε ό,τι έχετε ή παραγγείλατε.",ordC:"Τα ποσά βγαίνουν αυτόματα από τις συνταγές. Ρίξε μια ματιά πριν παραγγείλεις.",noOrd:"Βάλε πρώτα συνταγές στη λίστα.",qs:"όσο χρειαστεί",onlyO:"Μόνο όσα λείπουν",added:"Μπήκε στη λίστα",today:"Σήμερα",tomor:"Αύριο",which:"Σε ποια λίστα;",openR:"Άνοιξε τη συνταγή",edit:"Αλλαγή",
s:{veg:"Λαχανικά και φρούτα",meat:"Κρέατα",fish:"Ψάρια και θαλασσινά",milk:"Γαλακτοκομικά και αυγά",dry:"Ξηρά και άλλα"},u:{kg:"κιλό",l:"λίτρο",pc:"τεμ.",clove:"σκελ.",bunch:"ματσ.",leaf:"φύλλα",stick:"κλων.",head:"κεφ.",can:"κουτιά",pinch:"πρέζες",cup:"φλιτζ."},
costN:"Γράψε την τιμή ανά κιλό, λίτρο ή τεμάχιο. Η τιμή μένει και μπαίνει μόνη της σε κάθε συνταγή με το ίδιο υλικό. Τη βλέπουν μόνο διαχειριστές και όσοι έχουν πλήρη επεξεργασία.",total:"Σύνολο υλικών",per:"Ανά μερίδα",miss:"Λείπουν {n} τιμές, άρα το πραγματικό κόστος είναι μεγαλύτερο.",noQ:"χωρίς ποσότητα",goal:"Στόχος κόστους %",sugg:"Τιμή πώλησης για αυτόν τον στόχο",noP:"Συμπλήρωσε τις μερίδες στη συνταγή για να βγει κόστος ανά μερίδα.",saved:"Η τιμή αποθηκεύτηκε",priceOf:"Τιμή ανά {u}",
lName:"Όνομα",lMade:"Ημ. παρασκευής",lUse:"Ανάλωση έως",lDays:"Ημέρες ζωής, μαζί με τη σημερινή",lBy:"Από",lQty:"Ποσότητα",lKeep:"Διατήρηση",kF:"Στο ψυγείο",kZ:"Στην κατάψυξη",kN:"Τίποτα",lLang:"Γλώσσα ετικέτας",lCon:"Περιέχει",lAl:"Αλλεργιογόνα στην ετικέτα",lAuto:"Τα αλλεργιογόνα βρέθηκαν αυτόματα και δεν τα έχει ελέγξει κανείς. Έλεγξέ τα πριν βάλεις την ετικέτα.",lMay:"ίσως",lCop:"Αντίτυπα",lPic:"Σαν εικόνα",l7:"Στις ΗΠΑ τα έτοιμα προς κατανάλωση που μένουν στο ψυγείο έχουν όριο 7 ημέρες, με πρώτη την ημέρα παρασκευής.",keepF:"Διατηρείται στο ψυγείο",keepZ:"Διατηρείται στην κατάψυξη",lNo:"Χωρίς δηλωμένα αλλεργιογόνα",
off:"Χωρίς ίντερνετ. Βλέπεις τις συνταγές όπως ήταν στις {d}.",offS:"Χωρίς ίντερνετ. Αυτό θα γίνει όταν επιστρέψει το σήμα.",offI:"Οι συνταγές ανοίγουν και χωρίς ίντερνετ σε αυτό το κινητό."},
en:{cp:"Copied",cook:"Cook",day:"Day lists",dayB:"Day",toDay:"Add to day list",cost:"Cost",label:"Label",more:"More",recent:"Recent",mise:"Get the ingredients ready",step:"Step {n} of {m}",prev:"Back",next:"Next",start:"Start",fin:"Finish",ingB:"Ingredients",noSt:"This recipe has no written method. Here are its ingredients.",awake:"The screen stays on while you cook.",tmN:"The timer rings while the app is open on the screen.",tmUp:"Time is up",stop:"Stop",need:"For this step",addT:"Timer",mins:"Minutes",go2:"Start",
newDay:"New list",dName:"Name, for example Parea dinner",dDate:"Date",noDays:"There is no list yet. Make one and add the recipes the team will prepare.",old:"Older lists",tPrep:"Prep",tOrd:"Order",addR:"Recipe",addW:"Task",what:"What needs doing?",howM:"How many portions?",howX:"How many times the recipe?",whoD:"Who will do it",any:"Anyone",note:"Note",rmI:"Remove from the list",sure:"Sure?",copyD:"Copy for tomorrow",delD:"Delete the list",send:"Send",print:"Print",por:"portions",doneN:"{n} of {m} ready",doneBy:"Done by {n}",noItems:"The list is empty. Add recipes or tasks.",ordN:"The ingredients of every recipe on the list, added up. Tick what you have or have ordered.",ordC:"The amounts are worked out from the recipes. Look them over before you order.",noOrd:"Add recipes to the list first.",qs:"as needed",onlyO:"Only what is missing",added:"Added to the list",today:"Today",tomor:"Tomorrow",which:"Which list?",openR:"Open the recipe",edit:"Change",
s:{veg:"Vegetables and fruit",meat:"Meat",fish:"Fish and seafood",milk:"Dairy and eggs",dry:"Dry goods and other"},u:{kg:"kg",l:"l",pc:"pc",clove:"cloves",bunch:"bunch",leaf:"leaves",stick:"sprigs",head:"heads",can:"cans",pinch:"pinches",cup:"cups"},
costN:"Write the price per kilo, litre or piece. It is kept and used in every recipe with the same ingredient. Only admins and people with full editing see it.",total:"Ingredients in total",per:"Per portion",miss:"{n} prices are missing, so the real cost is higher.",noQ:"no amount",goal:"Food cost target %",sugg:"Selling price for this target",noP:"Fill in the portions in the recipe to get the cost per portion.",saved:"Price saved",priceOf:"Price per {u}",
lName:"Name",lMade:"Made",lUse:"Use by",lDays:"Days it keeps, counting today",lBy:"By",lQty:"Quantity",lKeep:"Storage",kF:"Fridge",kZ:"Freezer",kN:"None",lLang:"Label language",lCon:"Contains",lAl:"Allergens on the label",lAuto:"The allergens were found automatically and nobody has checked them. Check them before you use the label.",lMay:"maybe",lCop:"Copies",lPic:"As a picture",l7:"In the US, ready-to-eat food kept in the fridge has a limit of 7 days, counting the day it was made.",keepF:"Keep refrigerated",keepZ:"Keep frozen",lNo:"No allergens declared",
off:"No internet. These are the recipes as they were on {d}.",offS:"No internet. Try this again when the signal is back.",offI:"The recipes also open without internet on this phone."},
fr:{cp:"Copié",cook:"Cuisiner",day:"Listes du jour",dayB:"Jour",toDay:"Ajouter à la liste du jour",cost:"Coût",label:"Étiquette",more:"Plus",recent:"Récentes",mise:"Préparez les ingrédients",step:"Étape {n} sur {m}",prev:"Retour",next:"Suivant",start:"Commencer",fin:"Terminer",ingB:"Ingrédients",noSt:"Cette recette n'a pas de méthode écrite. Voici ses ingrédients.",awake:"L'écran reste allumé pendant que vous cuisinez.",tmN:"Le minuteur sonne tant que l'application est ouverte à l'écran.",tmUp:"Temps écoulé",stop:"Arrêter",need:"Pour cette étape",addT:"Minuteur",mins:"Minutes",go2:"Démarrer",
newDay:"Nouvelle liste",dName:"Nom, par exemple Parea soir",dDate:"Date",noDays:"Aucune liste pour l'instant. Créez-en une et ajoutez les recettes que l'équipe va préparer.",old:"Anciennes listes",tPrep:"Mise en place",tOrd:"Commande",addR:"Recette",addW:"Tâche",what:"Que faut-il faire ?",howM:"Combien de portions ?",howX:"Combien de fois la recette ?",whoD:"Qui s'en charge",any:"N'importe qui",note:"Note",rmI:"Retirer de la liste",sure:"Sûr ?",copyD:"Copier pour demain",delD:"Supprimer la liste",send:"Envoyer",print:"Imprimer",por:"portions",doneN:"{n} sur {m} prêts",doneBy:"Fait par {n}",noItems:"La liste est vide. Ajoutez des recettes ou des tâches.",ordN:"Les ingrédients de toutes les recettes de la liste, additionnés. Cochez ce que vous avez ou avez commandé.",ordC:"Les quantités sont calculées à partir des recettes. Vérifiez avant de commander.",noOrd:"Ajoutez d'abord des recettes à la liste.",qs:"selon besoin",onlyO:"Seulement ce qui manque",added:"Ajouté à la liste",today:"Aujourd'hui",tomor:"Demain",which:"Dans quelle liste ?",openR:"Ouvrir la recette",edit:"Modifier",
s:{veg:"Légumes et fruits",meat:"Viandes",fish:"Poissons et fruits de mer",milk:"Produits laitiers et œufs",dry:"Épicerie et autres"},u:{kg:"kg",l:"l",pc:"pièce",clove:"gousses",bunch:"bottes",leaf:"feuilles",stick:"branches",head:"têtes",can:"boîtes",pinch:"pincées",cup:"tasses"},
costN:"Écrivez le prix au kilo, au litre ou à la pièce. Il est gardé et utilisé dans chaque recette avec le même ingrédient. Seuls les administrateurs et les personnes avec modification complète le voient.",total:"Total des ingrédients",per:"Par portion",miss:"Il manque {n} prix, le coût réel est donc plus élevé.",noQ:"sans quantité",goal:"Objectif de coût matière %",sugg:"Prix de vente pour cet objectif",noP:"Indiquez les portions dans la recette pour obtenir le coût par portion.",saved:"Prix enregistré",priceOf:"Prix par {u}",
lName:"Nom",lMade:"Préparé le",lUse:"À consommer avant le",lDays:"Jours de conservation, aujourd'hui compris",lBy:"Par",lQty:"Quantité",lKeep:"Conservation",kF:"Réfrigérateur",kZ:"Congélateur",kN:"Rien",lLang:"Langue de l'étiquette",lCon:"Contient",lAl:"Allergènes sur l'étiquette",lAuto:"Les allergènes ont été trouvés automatiquement et personne ne les a vérifiés. Vérifiez-les avant d'utiliser l'étiquette.",lMay:"peut-être",lCop:"Copies",lPic:"En image",l7:"Aux États-Unis, les aliments prêts à consommer gardés au réfrigérateur ont une limite de 7 jours, jour de préparation compris.",keepF:"À conserver au réfrigérateur",keepZ:"À conserver au congélateur",lNo:"Aucun allergène déclaré",
off:"Pas d'internet. Voici les recettes telles qu'elles étaient le {d}.",offS:"Pas d'internet. Réessayez quand le réseau revient.",offI:"Les recettes s'ouvrent aussi sans internet sur ce téléphone."},
sr:{cp:"Kopirano",cook:"Kuvaj",day:"Dnevne liste",dayB:"Dan",toDay:"Dodaj na dnevnu listu",cost:"Cena",label:"Etiketa",more:"Još",recent:"Nedavno",mise:"Pripremi sastojke",step:"Korak {n} od {m}",prev:"Nazad",next:"Dalje",start:"Počni",fin:"Kraj",ingB:"Sastojci",noSt:"Ovaj recept nema napisan postupak. Ovo su sastojci.",awake:"Ekran ostaje uključen dok kuvaš.",tmN:"Tajmer zvoni dok je aplikacija otvorena na ekranu.",tmUp:"Vreme je isteklo",stop:"Zaustavi",need:"Za ovaj korak",addT:"Tajmer",mins:"Minuti",go2:"Počni",
newDay:"Nova lista",dName:"Naziv, npr. Parea večera",dDate:"Datum",noDays:"Još nema liste. Napravi je i dodaj recepte koje će tim pripremiti.",old:"Starije liste",tPrep:"Priprema",tOrd:"Porudžbina",addR:"Recept",addW:"Zadatak",what:"Šta treba uraditi?",howM:"Koliko porcija?",howX:"Koliko puta recept?",whoD:"Ko će to uraditi",any:"Bilo ko",note:"Napomena",rmI:"Ukloni sa liste",sure:"Sigurno?",copyD:"Kopija za sutra",delD:"Obriši listu",send:"Pošalji",print:"Štampaj",por:"porcija",doneN:"{n} od {m} gotovo",doneBy:"Uradio/la {n}",noItems:"Lista je prazna. Dodaj recepte ili zadatke.",ordN:"Sastojci svih recepata sa liste, sabrani. Obeleži šta imate ili ste poručili.",ordC:"Količine su izračunate iz recepata. Pregledaj ih pre poručivanja.",noOrd:"Prvo dodaj recepte na listu.",qs:"po potrebi",onlyO:"Samo ono što nedostaje",added:"Dodato na listu",today:"Danas",tomor:"Sutra",which:"Na koju listu?",openR:"Otvori recept",edit:"Izmeni",
s:{veg:"Povrće i voće",meat:"Meso",fish:"Riba i morski plodovi",milk:"Mlečni proizvodi i jaja",dry:"Suva roba i ostalo"},u:{kg:"kg",l:"l",pc:"kom",clove:"čena",bunch:"veza",leaf:"listova",stick:"grančica",head:"glavica",can:"konzervi",pinch:"prstohvata",cup:"šolja"},
costN:"Upiši cenu po kilogramu, litru ili komadu. Cena se čuva i koristi u svakom receptu sa istim sastojkom. Vide je samo administratori i oni sa punim uređivanjem.",total:"Sastojci ukupno",per:"Po porciji",miss:"Nedostaje {n} cena, pa je stvarni trošak veći.",noQ:"bez količine",goal:"Ciljni trošak hrane %",sugg:"Prodajna cena za ovaj cilj",noP:"Upiši broj porcija u recept da bi se dobio trošak po porciji.",saved:"Cena je sačuvana",priceOf:"Cena po {u}",
lName:"Naziv",lMade:"Napravljeno",lUse:"Upotrebiti do",lDays:"Broj dana, računajući današnji",lBy:"Napravio/la",lQty:"Količina",lKeep:"Čuvanje",kF:"Frižider",kZ:"Zamrzivač",kN:"Ništa",lLang:"Jezik etikete",lCon:"Sadrži",lAl:"Alergeni na etiketi",lAuto:"Alergeni su nađeni automatski i niko ih nije proverio. Proveri ih pre upotrebe etikete.",lMay:"možda",lCop:"Kopija",lPic:"Kao slika",l7:"U SAD hrana spremna za jelo koja se čuva u frižideru ima rok od 7 dana, računajući dan pripreme.",keepF:"Čuvati u frižideru",keepZ:"Čuvati u zamrzivaču",lNo:"Nema navedenih alergena",
off:"Nema interneta. Ovo su recepti kakvi su bili {d}.",offS:"Nema interneta. Pokušaj ponovo kad se signal vrati.",offI:"Recepti se na ovom telefonu otvaraju i bez interneta."},
ja:{cp:"コピーしました",cook:"調理する",day:"本日のリスト",dayB:"本日",toDay:"リストに追加",cost:"原価",label:"ラベル",more:"その他",recent:"最近",mise:"材料を準備",step:"手順 {n} / {m}",prev:"戻る",next:"次へ",start:"開始",fin:"終了",ingB:"材料",noSt:"このレシピには作り方が書かれていません。材料はこちらです。",awake:"調理中は画面が消えません。",tmN:"タイマーは、アプリが画面に開いている間に鳴ります。",tmUp:"時間です",stop:"止める",need:"この手順で使うもの",addT:"タイマー",mins:"分",go2:"開始",
newDay:"新しいリスト",dName:"名前（例：Parea ディナー）",dDate:"日付",noDays:"まだリストがありません。作成して、チームが仕込むレシピを追加してください。",old:"過去のリスト",tPrep:"仕込み",tOrd:"発注",addR:"レシピ",addW:"作業",what:"何をしますか？",howM:"何人分ですか？",howX:"レシピの何倍ですか？",whoD:"担当者",any:"誰でも",note:"メモ",rmI:"リストから外す",sure:"よろしいですか？",copyD:"明日用にコピー",delD:"リストを削除",send:"送る",print:"印刷",por:"人分",doneN:"{m}件中{n}件完了",doneBy:"{n}が完了",noItems:"リストは空です。レシピか作業を追加してください。",ordN:"リストの全レシピの材料を合計したものです。在庫があるもの、発注済みのものにチェックを入れてください。",ordC:"数量はレシピから自動計算されています。発注前に確認してください。",noOrd:"先にレシピをリストに追加してください。",qs:"適量",onlyO:"足りないものだけ",added:"リストに追加しました",today:"今日",tomor:"明日",which:"どのリスト？",openR:"レシピを開く",edit:"変更",
s:{veg:"野菜・果物",meat:"肉",fish:"魚介",milk:"乳製品・卵",dry:"乾物・その他"},u:{kg:"kg",l:"L",pc:"個",clove:"片",bunch:"束",leaf:"枚",stick:"本",head:"株",can:"缶",pinch:"つまみ",cup:"カップ"},
costN:"1kg、1L、または1個あたりの価格を入力してください。保存され、同じ材料を使うすべてのレシピに反映されます。管理者と全編集権限のある人だけが見られます。",total:"材料費合計",per:"1人分",miss:"価格が{n}件足りないため、実際の原価はこれより高くなります。",noQ:"分量なし",goal:"目標原価率 %",sugg:"この目標での販売価格",noP:"1人分の原価を出すには、レシピに人数を入力してください。",saved:"価格を保存しました",priceOf:"{u}あたりの価格",
lName:"品名",lMade:"製造日",lUse:"使用期限",lDays:"保存日数（当日を含む）",lBy:"担当",lQty:"数量",lKeep:"保存方法",kF:"冷蔵",kZ:"冷凍",kN:"なし",lLang:"ラベルの言語",lCon:"含む",lAl:"ラベルのアレルゲン",lAuto:"アレルゲンは自動で検出され、まだ誰も確認していません。ラベルを使う前に確認してください。",lMay:"可能性",lCop:"枚数",lPic:"画像にする",l7:"米国では、冷蔵保存するそのまま食べられる食品の期限は、製造日を含めて7日です。",keepF:"要冷蔵",keepZ:"要冷凍",lNo:"表示対象のアレルゲンなし",
off:"インターネットに接続されていません。{d}時点のレシピを表示しています。",offS:"インターネットに接続されていません。電波が戻ってからもう一度お試しください。",offI:"このスマートフォンでは、レシピはオフラインでも開けます。"}};
const w=(k,l=C.lang)=>W[l]?.[k]??W.en[k],fill=(k,o,l)=>w(k,l).replace(/\{(\w)\}/g,(_,a)=>o[a]);
const mem=(k,v)=>{try{return v===undefined?JSON.parse(localStorage.getItem(k)||'null'):localStorage.setItem(k,JSON.stringify(v))}catch{return null}};
const btn=(a,l,c='btn',x='')=>`<button type="button" class="${c}" data-k="${a}" ${x}>${l}</button>`;
const I=(p,s=22)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const IC={cook:'<path d="M4 11h13v3a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6zM17 12h4M8 3v3M12 3v3"/>',day:'<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M8 3v4M16 3v4M8.500 13l2.300 2.300 4.700-4.800"/>',cost:'<circle cx="12" cy="12" r="9"/><path d="M15.500 8.500a4.500 4.500 0 1 0 0 7M7 11h6M7 13.500h5"/>',label:'<path d="M4 4h8l8 8-8 8-8-8z"/><circle cx="8.500" cy="8.500" r="1"/>',clock:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.500 2M9 2h6"/>',more:'<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3.600"/>',l:'<path d="M15 5l-7 7 7 7"/>',r:'<path d="M9 5l7 7-7 7"/>',list:'<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',out:'<path d="M12 15V4M8 7.500 12 3.500l4 4M5 12v8h14v-8"/>',print:'<path d="M7 9V4h10v5M7 17H4v-6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v6h-3M7 14h10v6H7z"/>',plus:'<path d="M12 5v14M5 12h14"/>'};
const Q=(v,u,l)=>{if(u==='kg'&&v<1)return num(Math.max(v*1000<10?+(v*1000).toFixed(1):Math.round(v*1000),0))+' g';if(u==='l'&&v<1)return num(Math.max(v*1000<10?+(v*1000).toFixed(1):Math.round(v*1000),0))+' ml';return num(+v.toFixed(v<10?2:1))+' '+(u==='kg'?'kg':u==='l'?'l':w('u',l)[u])};
const send=async(title,text,files)=>{try{if(files&&navigator.canShare?.({files})){await navigator.share({files});return}if(!files&&navigator.share){await navigator.share({title,text});return}if(files){for(const f of files){const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click()}return}await navigator.clipboard.writeText(text);toast(w('cp'))}catch(x){if(x?.name!=='AbortError'){try{await navigator.clipboard.writeText(text||'');toast(w('cp'))}catch{toast(t('errAny'))}}}};
const papers=(css,html)=>{$('paper').innerHTML=`<style>${css}</style>`+html;setTimeout(()=>window.print(),60)};
const nett=e=>/fetch|network|load failed/i.test(e?.message||'')||navigator.onLine===false,bad=e=>toast(nett(e)?w('offS'):err(e));

/* ---- timers: they keep their end time, so they stay right after a reload ---- */
let T=(mem('recipes-timers')||[]).filter(x=>x.end>Date.now()-3600e3),au=null,beep=0;
const saveT=()=>mem('recipes-timers',T),clock=s=>{s=Math.max(0,Math.ceil(s));const h=Math.floor(s/3600),m=Math.floor(s/60)%60,c=String(s%60).padStart(2,'0');return h?`${h}:${String(m).padStart(2,'0')}:${c}`:`${m}:${c}`};
const wakeAu=()=>{try{au??=new(window.AudioContext||window.webkitAudioContext)();au.resume?.()}catch{}};
function ring(){try{const n=au.currentTime;for(const d of[0,.22,.44]){const o=au.createOscillator(),g=au.createGain();o.type='square';o.frequency.value=940;g.gain.setValueAtTime(.0001,n+d);g.gain.exponentialRampToValueAtTime(.22,n+d+.02);g.gain.exponentialRampToValueAtTime(.0001,n+d+.17);o.connect(g).connect(au.destination);o.start(n+d);o.stop(n+d+.2)}}catch{}try{navigator.vibrate?.([220,90,220,90,220])}catch{}}
function addT(sec,label,rid){wakeAu();T.push({id:Date.now()+''+Math.random(),end:Date.now()+sec*1000,label,rid});saveT();tick()}
function tick(){
  const n=Date.now(),html=T.map(x=>{const up=x.end<=n;return `<div class="tm${up?' up':''}">${I(IC.clock,20)}<b>${up?esc(w('tmUp')):clock((x.end-n)/1000)}</b><span>${esc(x.label)}</span><button type="button" data-tm="${x.id}" aria-label="${esc(w('stop'))}">✕</button></div>`}).join('');
  document.querySelectorAll('.tms').forEach(e=>{if(e._h!==html){e._h=html;e.innerHTML=html}e.hidden=!T.length});
  if(T.some(x=>x.end<=n&&n-x.end<90e3)&&n-beep>1900){beep=n;ring()}
}
setInterval(()=>{if(T.length)tick()},500);
document.addEventListener('click',e=>{const b=e.target.closest('[data-tm]');if(b){T=T.filter(x=>x.id!==b.dataset.tm);saveT();tick()}});

/* ---- cook mode ---- */
const cook=$('cook');let ck=null,lock=null;
const awake=async()=>{try{if(cook.open&&document.visibilityState==='visible'){lock=await navigator.wakeLock?.request('screen')}}catch{}};
document.addEventListener('visibilitychange',awake);
function openCook(r,x,f,say){
  const st=O.steps(x.method),old=mem('recipes-cook'),same=old&&old.id===r.id&&Date.now()-old.at<12*3600e3;
  ck={r,x,f,say,st,i:same?Math.min(old.i,st.length):0,did:new Set(same?old.did:[]),all:false};drawCook();if(!cook.open)cook.showModal();wakeAu();awake();
}
const L=k=>{const z=String(ck.x.ingredients[k]??ck.r.ingredients[k]);return C.qText(z,String(ck.r.ingredients[k]),ck.f)};
function drawCook(){
  const{r,x,st,i}=ck,n=st.length,s=st[i-1];mem('recipes-cook',{id:r.id,i,did:[...ck.did],at:Date.now()});
  const li=(k,b)=>{const h=C.HEAD.exec(r.ingredients[k].trim());return h?`<p class="ckh">${esc((C.HEAD.exec(String(x.ingredients[k]??'').trim())||h)[1])}</p>`:`<label class="cki"><input type="checkbox" value="${k}" ${ck.did.has(k)?'checked':''}><span>${esc(L(k))}</span></label>`};
  const all=r.ingredients.map((_,k)=>k).filter(k=>r.ingredients[k].trim());
  let B='';
  if(!i)B=`<h3>${esc(w('mise'))}</h3>${ck.say?`<p class="ckq">${esc(ck.say)}</p>`:''}${n?'':`<p class="note" style="margin:0 0 14px">${esc(w('noSt'))}</p>`}${all.map(k=>li(k)).join('')}<p class="hint">${esc(w('awake'))}</p>`;
  else{
    const m=O.about(s.text+' '+s.head,r.ingredients.map((z,k)=>C.HEAD.test(z.trim())?'':z+' '+'')),tr=x!==r?O.about(s.text+' '+s.head,x.ingredients.map(z=>C.HEAD.test(String(z).trim())?'':String(z))):[],K=[...new Set([...m,...tr])].sort((a,b)=>a-b).slice(0,14),tm=O.times(s.text);
    B=`${s.head?`<p class="ckh">${esc(s.head)}</p>`:''}<p class="ckt">${esc(s.text)}</p>${tm.length?`<div class="row">${tm.map(q=>btn('tm',I(IC.clock)+' '+esc(q[1]),'btn main big',`data-s="${q[0]}"`)).join('')}</div>`:''}
    ${K.length&&!ck.all?`<div class="ckn"><h4>${esc(w('need'))}</h4>${K.map(k=>`<p>${esc(L(k))}</p>`).join('')}</div>`:''}${ck.all?`<div class="ckn"><h4>${esc(w('ingB'))}</h4>${all.map(k=>li(k)).join('')}</div>`:''}<p class="hint">${tm.length?esc(w('tmN')):''}</p>`;
  }
  cook.innerHTML=`<div class="bar"><h2 id="ckT">${esc(x.recipe_name||r.recipe_name)}</h2>${btn('tmx',I(IC.clock),'btn round',`aria-label="${esc(w('addT'))}"`)}${i?btn('all',I(IC.list),'btn round',`aria-label="${esc(w('ingB'))}" aria-pressed="${ck.all}"`):''}<button class="btn round" type="button" data-close aria-label="${esc(t('close'))}">✕</button></div>
  ${n?`<div class="ckp" role="img" aria-label="${esc(i?fill('step',{n:i,m:n}):w('mise'))}">${Array.from({length:n},(_,k)=>`<i class="${k<i?'on':''}"></i>`).join('')}</div>`:''}
  <div class="ckb" tabindex="-1">${i?`<p class="ckc" role="status">${esc(fill('step',{n:i,m:n}))}</p>`:''}${B}</div><div class="tms" hidden></div>
  <div class="ckf">${i?btn('prev',I(IC.l,26)+`<span>${esc(w('prev'))}</span>`,'btn big'):''}${n?i<n?btn('next',`<span>${esc(w(i?'next':'start'))}</span>`+I(IC.r,26),'btn main big'):btn('fin',`<span>${esc(w('fin'))}</span>`,'btn main big'):btn('fin',`<span>${esc(t('close'))}</span>`,'btn main big')}</div>`;
  tick();
}
const move=d=>{const j=ck.i+d;if(j<0||j>ck.st.length)return false;ck.i=j;ck.all=false;drawCook();cook.querySelector('.ckb').scrollTop=0;return true};
cook.addEventListener('click',e=>{
  const b=e.target.closest('[data-k]');if(!b||!ck)return;const k=b.dataset.k;
  if(k==='next'){move(1);cook.querySelector('.ckf .main')?.focus({preventScroll:true})}if(k==='prev')move(-1);if(k==='all'){ck.all=!ck.all;drawCook()}
  if(k==='tm')addT(+b.dataset.s,ck.x.recipe_name||ck.r.recipe_name,ck.r.id);
  if(k==='tmx')C.box(w('addT'),`<form><label><span class="lab">${esc(w('mins'))}</span><input id="tmin" inputmode="decimal" required autocomplete="off" value="10"></label><div class="qc" style="margin:0 0 14px">${[1,3,5,10,15,20,30,45,60].map(m=>`<button type="button" class="btn" data-b="m" data-v="${m}">${m}</button>`).join('')}</div><button class="btn main">${esc(w('go2'))}</button><p class="hint">${esc(w('tmN'))}</p></form>`,(f,a)=>{const v=a==='click'?+f.dataset.v:a==='submit'?C.qNum($('tmin').value):0;if(!v)return;$('box').close();addT(Math.min(v,720)*60,ck?.x.recipe_name||'',ck?.r.id)});
  if(k==='fin'){mem('recipes-cook',null);cook.close()}
});
cook.addEventListener('change',e=>{const k=+e.target.value;if(e.target.type!=='checkbox')return;e.target.checked?ck.did.add(k):ck.did.delete(k);mem('recipes-cook',{id:ck.r.id,i:ck.i,did:[...ck.did],at:Date.now()})});
cook.addEventListener('close',()=>{if(cook.open)return;lock?.release?.().catch(()=>{});lock=null});
cook.addEventListener('keydown',e=>{if(e.target.closest('input'))return;if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)});
let sx=null;cook.addEventListener('touchstart',e=>{sx=e.touches.length===1?[e.touches[0].clientX,e.touches[0].clientY]:null},{passive:true});
cook.addEventListener('touchend',e=>{if(!sx)return;const p=e.changedTouches[0],d=p.clientX-sx[0];if(d<-70&&Math.abs(p.clientY-sx[1])<-d*.6)move(1);sx=null});

/* ---- day lists ---- */
const kd=$('kd');let D=[],It=[],Tk=[],view=null,dId=null,tab='prep',only=false,pr=null,cur=mem('recipes-cur')||(/^America/.test(Intl.DateTimeFormat().resolvedOptions().timeZone||'')?'USD':'EUR'),lb=null,cs=null;
const canW=()=>C.role()!=='viewer',canL=d=>C.role()==='admin'||C.role()==='editor'||canW()&&d.created_by===C.uid,canCost=()=>['admin','editor'].includes(C.role());
const iso=(n=0)=>{const d=new Date();d.setDate(d.getDate()+n);return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const dayS=d=>d===iso()?w('today'):d===iso(1)?w('tomor'):new Date(d+'T12:00').toLocaleDateString(loc(),{weekday:'short',day:'numeric',month:'short'});
async function loadDay(){
  const id=C.uid;try{const since=iso(-21),[a,b,c]=await Promise.all([ok(sb.from('prep_lists').select('*').gte('day',since).order('day')),pg('prep_items','created_at'),pg('prep_ticks','key')]);
    if(C.uid!==id)return;D=a;const S=new Set(D.map(x=>x.id));It=b.filter(x=>S.has(x.list_id));Tk=c.filter(x=>S.has(x.list_id));C.keep('day',{D,It,Tk})}
  catch(x){if(!D.length){const o=await C.kept('day');if(o&&C.uid===id)({D,It,Tk}=o)}}
  strip();if(kd.open&&(view==='days'||view==='day'))draw();
}
async function pg(tb,o){let a=[];for(let i=0;;i+=1000){const d=await ok(sb.from(tb).select('*').order(o).range(i,i+999));a=a.concat(d);if(d.length<1000)return a}}
let later=0;const soon=()=>{clearTimeout(later);later=setTimeout(loadDay,500)};
const items=id=>It.filter(x=>x.list_id===id),done=L=>L.filter(x=>x.done_at).length;
/* today's list, on the main page */
function strip(){const e=$('today');if(!e)return;const L=D.filter(d=>d.day===iso());e.hidden=!L.length;e.innerHTML=L.map(d=>{const x=items(d.id),n=done(x);return `<button type="button" data-k="open" data-id="${d.id}">${I(IC.day,26)}<span><b>${esc(d.name)}</b><em>${esc(w('today'))} · ${esc(fill('doneN',{n:num(n),m:num(x.length)}))}</em><i style="--p:${x.length?n/x.length*100:0}%"></i></span>${I(IC.r)}</button>`}).join('')}
$('today').onclick=e=>{const b=e.target.closest('[data-id]');if(b)openDay(b.dataset.id)};
function show(v,title){view=v;$('kdT').textContent=title;$('kdB').hidden=v==='days'||(v!=='day'&&!dId);draw();if(!kd.open)kd.showModal()}
function openDays(){dId=null;show('days',w('day'));loadDay()}
function openDay(id){dId=id;tab='prep';show('day',D.find(x=>x.id===id)?.name||'')}
$('kdB').onclick=()=>back();
/* true when a step back was made inside the dialog */
function back(){if(view==='day'){openDays();kd.scrollTop=0;return true}if(dId&&view!=='days'){openDay(dId);return true}return false}
const amt=x=>x.recipe_id?[x.portions?num(+x.portions)+' '+w('por'):'',+x.factor!==1||!x.portions?'×'+num(+(+x.factor).toFixed(2)):''].filter(Boolean).join(' · '):'';
const orders=id=>{const T0=new Set(Tk.filter(x=>x.list_id===id).map(x=>x.key));return O.sum(items(id).map(x=>({r:C.find(x.recipe_id),f:+x.factor||1})).filter(x=>x.r)).map(o=>({...o,on:T0.has(o.key)}))};
const oq=o=>[...Object.entries(o.q).map(([u,v])=>Q(v,u)),o.some&&!Object.keys(o.q).length?w('qs'):''].filter(Boolean).join(' + ');
function draw(){
  const e=$('kdb'),st=kd.scrollTop;
  if(view==='days'){
    const c=d=>{const x=items(d.id),n=done(x);return `<button type="button" class="dl" data-k="open" data-id="${d.id}"><span><b>${esc(d.name)}</b><em>${esc(dayS(d.day))} · ${esc(fill('doneN',{n:num(n),m:num(x.length)}))}</em><i style="--p:${x.length?n/x.length*100:0}%"></i></span>${I(IC.r)}</button>`},a=D.filter(d=>d.day>=iso()),b=D.filter(d=>d.day<iso()).reverse();
    e.innerHTML=`${canW()?btn('new',I(IC.plus)+' '+esc(w('newDay')),'btn main big'):''}${a.map(c).join('')||(b.length?'':`<p class="note">${esc(w('noDays'))}</p>`)}${b.length?`<p class="lab" style="margin:26px 0 6px">${esc(w('old'))}</p>${b.map(c).join('')}`:''}`;
  }
  if(view==='day'){
    const d=D.find(x=>x.id===dId);if(!d){openDays();return}$('kdT').textContent=d.name;const X=items(dId);
    let B='';
    if(tab==='prep'){
      B=(X.length?[...X].sort((a,b)=>!!a.done_at-!!b.done_at).map(x=>{const r=C.find(x.recipe_id),who=C.people[x.who];return `<div class="pi${x.done_at?' ok':''}"><label><input type="checkbox" data-i="${x.id}" ${x.done_at?'checked':''} ${canW()?'':'disabled'}><span class="vh">${esc(x.title)}</span></label><button type="button" data-k="item" data-id="${x.id}"><b>${esc(r?.recipe_name||x.title)}</b>${amt(x)?`<strong>${esc(amt(x))}</strong>`:''}${x.note?`<em>${esc(x.note)}</em>`:''}${x.done_at?`<em>${esc(fill('doneBy',{n:nameOf(C.people[x.done_by])}))}</em>`:who?`<em>→ ${esc(nameOf(who))}</em>`:''}</button></div>`}).join(''):`<p class="note">${esc(w('noItems'))}</p>`)
        +(canW()?`<div class="row">${btn('addR',I(IC.plus)+' '+esc(w('addR')),'btn main')}${btn('addW',I(IC.plus)+' '+esc(w('addW')))}</div>`:'');
    }else{
      const A=orders(dId),V=only?A.filter(o=>!o.on):A;
      B=A.length?`<p class="hint" style="margin:0 0 10px">${esc(w('ordN'))}</p><label class="ck"><input type="checkbox" id="only" ${only?'checked':''}><span>${esc(w('onlyO'))}</span></label>${O.ORDER.map(k=>{const G=V.filter(o=>o.sec===k).sort((a,b)=>a.name.localeCompare(b.name,loc()));return G.length?`<h3 class="os">${esc(w('s')[k])}</h3>${G.map(o=>`<label class="oi${o.on?' ok':''}"><input type="checkbox" data-o="${esc(o.key)}" ${o.on?'checked':''} ${canW()?'':'disabled'}><span><b>${esc(o.name)}</b><small>${esc([...o.from].slice(0,3).join(' · '))}${o.from.size>3?' +'+(o.from.size-3):''}</small></span><strong>${esc(oq(o))}</strong></label>`).join('')}`:''}).join('')}<p class="hint">${esc(w('ordC'))}</p>`:`<p class="note">${esc(w('noOrd'))}</p>`;
    }
    e.innerHTML=`<p class="hint" style="margin:0">${esc(dayS(d.day))}</p><div class="tabs" style="margin:10px 0 14px">${[['prep','tPrep'],['ord','tOrd']].map(([k,n])=>`<button type="button" data-k="tab" data-v="${k}" aria-pressed="${tab===k}">${esc(w(n))}</button>`).join('')}</div>${B}
    <div class="row" style="margin-top:26px;border-top:1px solid var(--line);padding-top:16px">${btn('send',I(IC.out)+' '+esc(w('send')))}${btn('print',I(IC.print)+' '+esc(w('print')))}${canW()?btn('copy',esc(w('copyD'))):''}${canL(d)?btn('ren',esc(w('edit')))+btn('delD',esc(w('delD'))):''}</div>`;
  }
  if(view==='cost')drawCost(e);if(view==='label')drawLabel(e);
  kd.scrollTop=st;
}
const lines=()=>{const d=D.find(x=>x.id===dId),h=`${d.name} · ${dayS(d.day)}`;if(tab==='prep')return[h+' · '+w('tPrep'),items(dId).map(x=>[(x.done_at?'✓ ':'☐ ')+(C.find(x.recipe_id)?.recipe_name||x.title),amt(x),x.who&&nameOf(C.people[x.who]),x.note].filter(Boolean).join(' · '))];
  const A=orders(dId).filter(o=>!o.on),o=[];for(const k of O.ORDER){const G=A.filter(z=>z.sec===k);if(G.length)o.push('',w('s')[k].toLocaleUpperCase(loc()),...G.sort((a,b)=>a.name.localeCompare(b.name,loc())).map(z=>'• '+z.name+(oq(z)?': '+oq(z):'')))}return[h+' · '+w('tOrd'),o]};
function dayForm(d,after){C.box(w(d?'edit':'newDay'),`<form><label><span class="lab">${esc(w('lName'))}</span><input id="dn" maxlength="80" required autocomplete="off" placeholder="${esc(w('dName'))}" value="${esc(d?.name||'')}"></label><label><span class="lab">${esc(w('dDate'))}</span><input id="dd" type="date" required value="${d?.day||iso()}"></label><button class="btn main">${esc(t(d?'save':'create'))}</button></form>`,async(f,k)=>{
  if(k!=='submit')return;const name=$('dn').value.trim(),day=$('dd').value;if(!name||!day)return;const b=f.querySelector('button');b.disabled=true;
  try{if(d){await ok(sb.from('prep_lists').update({name,day}).eq('id',d.id).select('id'),1);Object.assign(d,{name,day})}else{d=(await ok(sb.from('prep_lists').insert({name,day,created_by:C.uid}).select()))[0];D.push(d);D.sort((a,b)=>a.day<b.day?-1:1)}$('box').close();strip();after?after(d):openDay(d.id)}catch(x){bad(x);b.disabled=false}})}
/* how much of a recipe goes on the list */
function amount(r,x,fn){
  const base=x?.portions&&x.factor?x.portions/x.factor:C.base(r),v=x?(base?x.portions??base*x.factor:x.factor):base||1;
  C.box(r.recipe_name,`<form><label><span class="lab">${esc(w(base?'howM':'howX'))}</span><input id="am" inputmode="decimal" required autocomplete="off" value="${esc(num(+(+v).toFixed(2)))}"></label><label><span class="lab">${esc(w('whoD'))}</span><select id="aw"><option value="">${esc(w('any'))}</option>${Object.values(C.people).sort((a,b)=>nameOf(a).localeCompare(nameOf(b))).map(p=>`<option value="${p.id}" ${x?.who===p.id?'selected':''}>${esc(nameOf(p))}</option>`).join('')}</select></label><label><span class="lab">${esc(w('note'))}</span><input id="an" maxlength="500" autocomplete="off" value="${esc(x?.note||'')}"></label><div class="row">${x?`<button type="button" class="btn" data-b="see">${esc(w('openR'))}</button><button type="button" class="btn" data-b="rm">${esc(w('rmI'))}</button>`:''}<button class="btn main">${esc(t('save'))}</button></div></form>`,(f,k)=>{
    if(k==='click'){if(f.dataset.b==='see'){$('box').close();C.openAt(r.id,+x.factor||1);return}if(f.dataset.b==='rm')rm(x);return}
    if(k!=='submit')return;const n=C.qNum($('am').value);if(!n)return;fn({factor:+(base?n/base:n).toFixed(6),portions:base?n:null,who:$('aw').value||null,note:$('an').value.trim()||null},f.querySelector('.main'))});
}
async function rm(x){try{await ok(sb.from('prep_items').delete().eq('id',x.id).select('id'),1);It=It.filter(y=>y!==x);$('box').close();strip();draw()}catch(e){bad(e)}}
async function put(d,r,o,b){if(b)b.disabled=true;try{const n=(await ok(sb.from('prep_items').insert({list_id:d.id,recipe_id:r?.id||null,title:(r?.recipe_name||o.title).slice(0,300),factor:1,created_by:C.uid,...o}).select()))[0];It.push(n);$('box').close();toast(w('added'));strip();if(kd.open)draw()}catch(x){bad(x);if(b)b.disabled=false}}
function toDay(r,f){
  const go=d=>amount(r,{factor:f||1,portions:C.base(r)?C.base(r)*(f||1):null},(o,b)=>put(d,r,o,b)),A=D.filter(d=>d.day>=iso());
  const am=d=>{amount(r,null,(o,b)=>put(d,r,o,b));if(f&&f!==1){const v=C.base(r);$('am').value=num(+((v||1)*f).toFixed(2))}};
  if(!A.length){dayForm(null,am);return}
  C.box(w('which'),A.map(d=>`<button type="button" class="dl" data-b="${d.id}"><span><b>${esc(d.name)}</b><em>${esc(dayS(d.day))}</em></span></button>`).join('')+`<button type="button" class="btn" data-b="new" style="margin-top:14px">+ ${esc(w('newDay'))}</button>`,(b,k)=>{if(k!=='click')return;b.dataset.b==='new'?dayForm(null,am):am(D.find(d=>d.id===b.dataset.b))});
}
kd.addEventListener('click',async e=>{
  const b=e.target.closest('[data-k]');if(!b)return;const k=b.dataset.k,d=D.find(x=>x.id===dId);
  if(k==='open')openDay(b.dataset.id);if(k==='new')dayForm();if(k==='tab'){tab=b.dataset.v;draw();kd.querySelector('.tabs [aria-pressed=true]')?.focus({preventScroll:true})}
  if(k==='addR')C.pickRecipe(r=>amount(r,null,(o,z)=>put(d,r,o,z)));
  if(k==='addW'||k==='item'){
    const x=It.find(y=>y.id===b.dataset.id),r=x&&C.find(x.recipe_id);
    if(r){if(canW())amount(r,x,async(o,z)=>{z.disabled=true;try{await ok(sb.from('prep_items').update(o).eq('id',x.id).select('id'),1);Object.assign(x,o);$('box').close();draw()}catch(y){bad(y);z.disabled=false}});else C.openAt(r.id,+x.factor||1);return}
    if(!canW())return;C.box(w('addW'),`<form><label><span class="lab">${esc(w('what'))}</span><input id="aj" maxlength="300" required autocomplete="off" value="${esc(x?.title||'')}"></label><label><span class="lab">${esc(w('whoD'))}</span><select id="aw"><option value="">${esc(w('any'))}</option>${Object.values(C.people).map(p=>`<option value="${p.id}" ${x?.who===p.id?'selected':''}>${esc(nameOf(p))}</option>`).join('')}</select></label><div class="row">${x?`<button type="button" class="btn" data-b="rm">${esc(w('rmI'))}</button>`:''}<button class="btn main">${esc(t('save'))}</button></div></form>`,async(f,a)=>{
      if(a==='click'){rm(x);return}if(a!=='submit')return;const o={title:$('aj').value.trim(),who:$('aw').value||null},z=f.querySelector('.main');if(!o.title)return;
      if(!x){put(d,null,o,z);return}z.disabled=true;try{await ok(sb.from('prep_items').update(o).eq('id',x.id).select('id'),1);Object.assign(x,o);$('box').close();draw()}catch(y){bad(y);z.disabled=false}});
  }
  if(k==='send'){const[h,l]=lines();send(h,h+'\n\n'+l.join('\n').trim())}
  if(k==='print'){const[h,l]=lines();papers('@page{margin:14mm}#paper{font:12.5pt/1.5 sans-serif;color:#000}#paper h1{font-size:19pt;margin:0 0 5mm}#paper p{margin:0;padding:1.6mm 0;border-bottom:1px solid #bbb;break-inside:avoid}#paper h2{font-size:13pt;margin:5mm 0 0}',`<h1>${esc(h)}</h1>`+l.map(z=>!z?'':/^[•✓☐]/.test(z)?`<p>${esc(z.replace(/^•/,'☐'))}</p>`:`<h2>${esc(z)}</h2>`).join(''))}
  if(k==='ren')dayForm(d,()=>{draw();strip()});
  if(k==='delD')twice(b,w('sure'),async()=>{try{await ok(sb.from('prep_lists').delete().eq('id',d.id).select('id'),1);D=D.filter(x=>x!==d);strip();openDays()}catch(x){bad(x)}});
  if(k==='copy'){b.disabled=true;try{const n=(await ok(sb.from('prep_lists').insert({name:d.name,day:iso(1),created_by:C.uid}).select()))[0],X=items(d.id);D.push(n);if(X.length)It.push(...await ok(sb.from('prep_items').insert(X.map(x=>({list_id:n.id,recipe_id:x.recipe_id,title:x.title,factor:x.factor,portions:x.portions,note:x.note,who:x.who,created_by:C.uid}))).select()));strip();openDay(n.id);toast(w('tomor'))}catch(x){bad(x);b.disabled=false}}
  if(k==='cur'){cur=b.dataset.v;mem('recipes-cur',cur);draw()}
  if(k==='lp')printLabel();if(k==='li')picLabel(b);if(k==='lk'){lb.keep=b.dataset.v;draw()}
});
kd.addEventListener('change',async e=>{
  const x=e.target;
  if(x.dataset.i){const y=It.find(z=>z.id===x.dataset.i),o=x.checked?{done_by:C.uid,done_at:new Date().toISOString()}:{done_by:null,done_at:null},was={done_by:y.done_by,done_at:y.done_at};Object.assign(y,o);strip();setTimeout(draw,180);try{await ok(sb.from('prep_items').update(o).eq('id',y.id).select('id'),1)}catch(z){Object.assign(y,was);draw();strip();bad(z)}}
  if(x.id==='only'){only=x.checked;draw()}
  if(x.dataset.o){const key=x.dataset.o,on=x.checked,l=dId;if(on)Tk.push({list_id:l,key,by:C.uid});else Tk=Tk.filter(z=>z.list_id!==l||z.key!==key);x.closest('.oi').classList.toggle('ok',on);if(only)setTimeout(draw,250);
    try{await ok(on?sb.from('prep_ticks').upsert({list_id:l,key,by:C.uid},{onConflict:'list_id,key',ignoreDuplicates:true}):sb.from('prep_ticks').delete().eq('list_id',l).eq('key',key))}catch(z){on?Tk=Tk.filter(a=>a.list_id!==l||a.key!==key):Tk.push({list_id:l,key,by:C.uid});draw();bad(z)}}
  if(x.dataset.p)price(x);if(x.id==='goal'){const v=C.qNum(x.value);if(v&&v<100){mem('recipes-goal',v);draw()}}
  if(x.dataset.l){const k=x.dataset.l;lb[k]=x.type==='checkbox'?x.checked:x.value;if(k==='days')lb.days=Math.min(365,Math.max(1,C.qNum(x.value)||7));if(k==='copies')lb.copies=Math.min(50,Math.max(1,Math.round(C.qNum(x.value)||1)));draw()}
  if(x.dataset.al){x.checked?lb.al.add(x.dataset.al):lb.al.delete(x.dataset.al);draw()}
});

/* ---- cost ---- */
async function openCost(r,f,base){cs={r,f,base};dId=null;pr=null;show('cost',w('cost'));$('kdB').hidden=true;try{pr={};(await pg('ingredient_prices','key')).forEach(p=>pr[p.key+'|'+p.unit+'|'+p.currency]=+p.price);C.keep('price',pr)}catch(x){pr=await C.kept('price')||{};bad(x)}if(view==='cost')draw()}
/* a price per kilo also serves litres of the same thing, and the other way round */
const priceFor=(k,u)=>pr[`${k}|${u}|${cur}`]??(u==='kg'?pr[`${k}|l|${cur}`]:u==='l'?pr[`${k}|kg|${cur}`]:undefined);
const cash=v=>v.toLocaleString(loc(),{style:'currency',currency:cur,maximumFractionDigits:v<.1&&v>0?3:2});
function drawCost(e){
  if(!pr){e.innerHTML='<div class="sk"></div>';return}const{r,f,base}=cs;let tot=0,miss=0;
  const R=r.ingredients.map(l=>[l,O.item(l,f)]).filter(z=>z[1]).map(([l,x])=>{const p=x.qty==null?undefined:priceFor(x.key,x.unit),c=p===undefined?null:p*x.qty;if(c!=null)tot+=c;else if(x.qty!=null)miss++;return `<div class="cr"><span><b>${esc(x.name)}</b><small>${x.qty==null?esc(w('noQ')):esc(Q(x.qty,x.unit))}</small></span>${x.qty==null?'':`<label><input inputmode="decimal" autocomplete="off" data-p="${esc(x.key)}" data-u="${x.unit}" value="${p===undefined?'':esc(num(p))}" aria-label="${esc(x.name+': '+fill('priceOf',{u:w('u')[x.unit]}))}"><small>/${esc(w('u')[x.unit])}</small></label>`}<strong>${c==null?'–':esc(cash(c))}</strong></div>`}).join('');
  const n=base?base*f:0,g=mem('recipes-goal')||30;
  e.innerHTML=`<h3 style="margin:0 0 4px">${esc(r.recipe_name)}</h3><p class="hint" style="margin:0 0 12px">${esc([n?num(+n.toFixed(1))+' '+w('por'):'',f!==1?'×'+num(+f.toFixed(2)):''].filter(Boolean).join(' · '))}</p>
  <div class="cbox"><div><small>${esc(w('total'))}</small><b>${esc(cash(tot))}</b></div>${n?`<div><small>${esc(w('per'))}</small><b>${esc(cash(tot/n))}</b></div>`:''}</div>${n?`<div class="qr" style="margin:12px 0"><label>${esc(w('goal'))} <input id="goal" inputmode="numeric" value="${g}" class="nin"></label></div><p style="margin:0">${esc(w('sugg'))}: <b>${esc(cash(tot/n/g*100))}</b></p>`:`<p class="note">${esc(w('noP'))}</p>`}${miss?`<p class="note">⚠ ${esc(fill('miss',{n:num(miss)}))}</p>`:''}
  <div class="tabs" style="margin:18px 0 10px;max-width:220px">${['EUR','USD'].map(c=>`<button type="button" data-k="cur" data-v="${c}" aria-pressed="${cur===c}">${c==='EUR'?'€':'$'}</button>`).join('')}</div>${R||`<p class="none">${esc(t('noIng'))}</p>`}<p class="hint">${esc(w('costN'))}</p>`;
}
async function price(i){
  const key=i.dataset.p,unit=i.dataset.u,id=`${key}|${unit}|${cur}`,v=i.value.trim()===''?null:i.value.trim()==='0'?0:C.qNum(i.value);if(v===null&&i.value.trim()){draw();return}const was=pr[id];
  if(v===null)delete pr[id];else pr[id]=v;setTimeout(()=>{if(view==='cost'&&!(document.activeElement?.dataset?.p))draw();else if(view==='cost'){const k=document.activeElement.dataset.p,u=document.activeElement.dataset.u;draw();const n=[...kd.querySelectorAll('[data-p]')].find(z=>z.dataset.p===k&&z.dataset.u===u);n?.focus({preventScroll:true});n?.select()}},120);
  try{v===null?await ok(sb.from('ingredient_prices').delete().eq('key',key).eq('unit',unit).eq('currency',cur)):await ok(sb.from('ingredient_prices').upsert({key,unit,currency:cur,price:v,updated_by:C.uid,updated_at:new Date().toISOString()},{onConflict:'key,unit,currency'}).select('key'),1)}catch(x){if(was===undefined)delete pr[id];else pr[id]=was;draw();bad(x)}
}

/* ---- labels ---- */
function openLabel(r){const a=C.alOf(r);dId=null;lb={r,name:r.recipe_name,days:7,by:nameOf(C.people[C.uid]),qty:'',keep:'F',lang:mem('recipes-llang')||C.lang,al:new Set(Object.keys(a.m).filter(k=>a.m[k].v===2)),may:new Set(Object.keys(a.m).filter(k=>a.m[k].v===1)),ok:a.ok,copies:1};show('label',w('label'));$('kdB').hidden=true}
const dStr=(n,l)=>{const d=new Date();d.setDate(d.getDate()+n);return d.toLocaleDateString(l==='sr'?'sr-Latn':l,{day:'2-digit',month:'short',year:'numeric'})};
const lab=()=>{const l=lb.lang,al=C.ALG.K.filter(k=>lb.al.has(k)).map(k=>C.alN(k,l));return{name:lb.name,rows:[[w('lMade',l),dStr(0,l)],[w('lUse',l),dStr(lb.days-1,l)],[w('lBy',l),lb.by],[w('lQty',l),lb.qty]].filter(z=>z[1]),con:al.length?w('lCon',l)+': '+al.join(', '):w('lNo',l),any:al.length,keep:lb.keep==='F'?w('keepF',l):lb.keep==='Z'?w('keepZ',l):''}};
const labH=()=>{const x=lab();return `<div class="lbl"><b class="ln">${esc(x.name)}</b>${x.rows.map(([a,b],i)=>`<div class="${i===1?'u':''}"><span>${esc(a)}</span><b>${esc(b)}</b></div>`).join('')}<p class="${x.any?'c':''}">${esc(x.con)}</p>${x.keep?`<p>${esc(x.keep)}</p>`:''}</div>`};
function drawLabel(e){
  mem('recipes-llang',lb.lang);const F=(k,n,x='')=>`<label><span class="lab">${esc(w(n))}</span><input data-l="${k}" autocomplete="off" value="${esc(lb[k])}" ${x}></label>`;
  e.innerHTML=`${labH()}<div class="row" style="margin:14px 0 20px">${btn('lp',I(IC.print)+' '+esc(w('print')),'btn main')}${btn('li',I(IC.out)+' '+esc(w('lPic')))}</div>${lb.ok?'':`<p class="note" style="margin:0 0 18px">⚠ ${esc(w('lAuto'))}</p>`}
  <form onsubmit="return false">${F('name','lName','maxlength="120"')}<div class="g2">${F('days','lDays','inputmode="numeric"')}${F('copies','lCop','inputmode="numeric"')}${F('by','lBy','maxlength="40"')}${F('qty','lQty','maxlength="40"')}</div><p class="hint" style="margin:0 0 16px">${esc(w('l7'))}</p>
  <span class="lab">${esc(w('lKeep'))}</span><div class="tabs" style="margin:0 0 16px">${[['F','kF'],['Z','kZ'],['','kN']].map(([k,n])=>`<button type="button" data-k="lk" data-v="${k}" aria-pressed="${lb.keep===k}">${esc(w(n))}</button>`).join('')}</div>
  <label><span class="lab">${esc(w('lLang'))}</span><select data-l="lang">${Object.entries(C.LANGS).map(([k,n])=>`<option value="${k}" ${k===lb.lang?'selected':''}>${n}</option>`).join('')}</select></label></form>
  <span class="lab">${esc(w('lAl'))}</span>${C.ALG.K.map(k=>`<label class="ck"><input type="checkbox" data-al="${k}" ${lb.al.has(k)?'checked':''}>${C.alIco(k)}<span>${esc(C.alN(k,C.lang))}${lb.may.has(k)?` (${esc(w('lMay'))})`:''}</span></label>`).join('')}`;
}
const printLabel=()=>papers('@page{size:62mm 58mm;margin:0}#paper{color:#000;font-family:sans-serif}#paper .lbl{width:62mm;min-height:57mm;padding:3mm;box-sizing:border-box;break-after:page;font-size:9.5pt;line-height:1.3;border:0;border-radius:0;max-width:none}#paper .ln{font-size:14pt}#paper .u b{font-size:13pt}',labH().repeat(lb.copies));
async function picLabel(b){
  b.disabled=true;try{const x=lab(),W0=732,P=34,c=document.createElement('canvas'),g=c.getContext('2d'),ff='"M PLUS Rounded 1c","Noto Sans JP",system-ui,sans-serif',wrap=(s,f,m)=>{g.font=f;const o=[];let l='';for(const q of s.split(/(\s+)/)){if(g.measureText(l+q).width>m&&l.trim()){o.push(l.trim());l=q.trimStart()}else l+=q}while(l&&g.measureText(l).width>m){let n=l.length;while(n>1&&g.measureText(l.slice(0,n)).width>m)n--;o.push(l.slice(0,n));l=l.slice(n)}if(l.trim())o.push(l.trim());return o};
    const A=[];let y=P;const T0=(L,f,h,x1=P,al='left')=>L.forEach(s=>{A.push([s,f,x1,y,al]);y+=h});T0(wrap(x.name,`800 50px ${ff}`,W0-2*P),`800 50px ${ff}`,58);y+=14;
    x.rows.forEach(([a,v],i)=>{const f=`800 ${i===1?46:34}px ${ff}`,h=i===1?60:48;A.push([a,`500 28px ${ff}`,P,y+(i===1?14:4),'left']);const m=wrap(v,f,W0*.6)[0];A.push([m,f,W0-P,y,'right']);y+=h;A.push(['-',0,0,y-6]);y+=4});y+=12;
    T0(wrap(x.con,`800 32px ${ff}`,W0-2*P),`800 32px ${ff}`,40);if(x.keep){y+=8;T0(wrap(x.keep,`500 28px ${ff}`,W0-2*P),`500 28px ${ff}`,36)}
    c.width=W0;c.height=y+P;g.fillStyle='#fff';g.fillRect(0,0,W0,c.height);g.fillStyle='#000';g.textBaseline='top';for(const[s,f,x1,y1,al]of A){if(!f){g.fillRect(P,y1,W0-2*P,2);continue}g.font=f;g.textAlign=al;g.fillText(s,x1,y1)}
    const B=await new Promise(r=>c.toBlob(r,'image/png'));await send('','',[new File([B],'label.png',{type:'image/png'})])}catch(x){bad(x)}b.disabled=false;
}
return{W,w,I,IC,openCook,openDays,openDay,toDay,openCost,openLabel,loadDay,soon,strip,back,canCost,fill,tick,reset(){D=[];It=[];Tk=[];pr=null;strip()},
  /* a swipe to the right: the step before, or the list before */
  stepBack(d){if(d===cook&&ck&&ck.i>0){move(-1);return true}return d===kd&&back()},redraw(){strip();if(kd.open){if(view==='days')$('kdT').textContent=w('day');draw()}if(cook.open)drawCook()}};
};
