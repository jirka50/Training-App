/* ===== Knihovna: hry z dokumentu „31 her pro baseballový tým U7“ + cviky a rutiny ===== */
const CATS={warm:'Rozehřátí',hazeni:'Házení',chytani:'Chytání',odpal:'Odpal',mety:'Běh po metách',hra:'Pozornost a hra',rutina:'Rutina'};
const FOCUS=['hazeni','chytani','odpal','mety','hra'];
const KINDS={game:'Hra',drill:'Cvik',seq:'Rutina',routine:'Organizace'};
const LL='https://www.littleleague.org/videos/video-tags/tee-ball-drill/';
const A=[
/* --- HRY --- */
{id:'g01',k:'game',n:'Ukliď si zahrádku',v:'Přehazovaná',c:'hazeni',t:['tym'],e:3,min:8,kids:6,
 gear:['Měkké míčky', 'Kužely'],gn:'20–40 míčků; místo kuželů jde i lano na dělicí čáru',dev:'vrchní hod, pohyb paže, krok při hodu, rychlé sebrání míče, koordinace těla, týmová spolupráce',
 d:'Hřiště se rozdělí čárou (kužely nebo lano) na dvě poloviny, každý tým má svoji „zahrádku“. Na obou stranách leží hromada měkkých míčků. Na povel děti sbírají míčky na své straně a házejí je vrchním hodem přes čáru k soupeři. Na zapískání všichni přestanou a spočítá se, kolik míčků zůstalo na každé straně. Vyhrává tým s „čistší zahrádkou“. Hraje se 3–4 kola po 1–2 minutách.',
 va:'Přehazovaná: každý tým má na začátku stejný počet míčů (např. 20) a úkolem je přehodit všechny své míče na stranu soupeře. Pro větší pohyb musí děti před hodem ležet, zvednout se, hodit míč a zase si lehnout.'},
{id:'g02',k:'game',n:'Pirátský poklad',c:'hazeni',e:1,min:8,kids:2,st:1,
 gear:['Měkké míčky', 'Kbelíky', 'Obruče', 'Kužely'],dev:'přesnost hodu, míření na cíl, soustředění',
 d:'Na zemi se rozmístí cíle (kbelíky, obruče, kužely). Každý cíl je „truhla s pokladem“ a má jinou bodovou hodnotu podle vzdálenosti. Děti stojí za vyznačenou čarou ve dvou družstvech a postupně házejí míčky na cíle. Za každý zásah získá družstvo „zlaťáky“. Pro mladší děti lze čáru posunout blíž, pro šikovnější dál.',
 link:LL,lt:'Little League – Hit The Bucket, Team Throwing'},
{id:'g03',k:'game',n:'Štafeta s míčem',v:'Vlak',c:'hazeni',t:['chytani','tym'],e:2,min:8,kids:6,
 gear:['Měkké míčky', 'Rukavice', 'Kbelíky'],gn:'kbelík pro každé družstvo',dev:'hod na spoluhráče, chytání, rychlé přehození, pozornost, držení míče, balanc, týmovost',
 d:'Družstva stojí každé v jedné řadě, mezi dětmi jsou rozestupy 3–4 metry. První hráč hodí míč druhému, ten třetímu a tak dál až k poslednímu, který míč hodí do kbelíku. Když míč spadne, musí se vrátit k hráči, který ho hodil. Vyhrává družstvo, které dopraví do kbelíku více míčků za daný čas.',
 va:'Vlak: děti stojí těsně za sebou v zástupu a míč si předávají dozadu střídavě spodem mezi nohama a horem nad hlavou. Vyhrává družstvo, jehož míč dorazí první na konec zástupu.'},
{id:'g04',k:'game',n:'Raketa (venku)',c:'hazeni',e:2,min:7,kids:1,st:1,out:1,
 gear:['Měkké míčky', 'Kužely'],gn:'kužely na značení vzdáleností',dev:'technika vrchního hodu, práce nohou, síla hodu',
 d:'Děti stojí na čáře a házejí míček co nejdál. Hod se počítá jen tehdy, když dítě udělá krok nohou opačnou k házející ruce a ruku po hodu „dotáhne“ dolů. Místo dopadu se označí kuželem a v dalších pokusech se každé dítě snaží překonat svůj vlastní rekord.'},
{id:'g05',k:'game',n:'Trenérská vybíjená',v:'Míčová lavina',c:'hazeni',t:['warm'],e:3,min:7,kids:4,
 gear:['Malé fotbalové míče', 'Měkké míčky', 'Kužely'],gn:'Míčová lavina: koš měkkých míčků a kužely na území',dev:'házecí dovednosti, odhad vzdálenosti, rychlé starty, kličkování, házení na cíl',
 d:'Děti si vezmou malé fotbalové míče a snaží se vybít trenéra. Za každý trefený míč si počítají body a při zásahu nahlas zakřičí, kolik bodů mají. Trenér může míče chytat nebo se jim vyhýbat jako při vybíjené.',
 va:'Míčová lavina: polovina dětí přebíhá vymezené území, druhá polovina (lovci) stojí po stranách s košem měkkých míčků a míří výhradně na nohy (od kolen dolů). Zasažený si sedne a v dalším kole smí běžce kolem sebe plácnout. Po 2 minutách se týmy prohodí.'},
{id:'g06',k:'game',n:'Horký brambor',v:'Hasičský kroužek',c:'chytani',t:['hazeni'],e:2,min:7,kids:4,st:1,
 gear:['Měkké míčky', 'Malé fotbalové míče', 'Rukavice'],gn:'1–3 míčky; Hasičský kroužek: fotbalové nebo baseballové míče a rukavice',dev:'chytání, rychlé přehození z rukavice do ruky, reakce, zpracování míče, týmová spolupráce',
 d:'Děti stojí v kruhu a přihazují si míček co nejrychleji, jako by pálil. Kdo míč upustí nebo hodí mimo, jde doprostřed kruhu do „hrnce s polévkou“ a vrátí se, až míč upustí někdo další. S každým kolem se tempo zrychluje. U nejmenších dětí se začíná vsedě s podáváním, pak kutálením a teprve potom házením.',
 va:'Hasičský kroužek: týmy po alespoň 6 hráčích stojí v kruzích. V 1. inningu putuje kruhem jeden míč, ve 2. dva, ve 3. tři… Vyhrává tým, u kterého míče projdou kolečkem první. Upuštěný míč se zvedne, hráč se zařadí a podá znovu.',
 link:'https://www.playworks.org/game-library/hot-potato/',lt:'Playworks – Hot Potato'},
{id:'g07',k:'game',n:'Sbírání vajíček',v:'Brankář',c:'chytani',e:2,min:8,kids:2,st:1,
 gear:['Měkké míčky', 'Rukavice', 'Kužely', 'Kbelíky'],gn:'košík na „vajíčka“',dev:'chytání přízemních míčů, postoj polaře, souhra rukavice a druhé ruky, přesun bokem, odvaha postavit se před míč',
 d:'Děti stojí v řadách za kuželi. Trenér kutálí míčky po zemi a dítě je chytá technikou „krokodýlí tlama“: rukavice dole u země, druhá ruka nahoře připravená míč „zaklapnout“. Chycený míček je „vajíčko“, dítě ho hodí trenérovi zpátky a jde na konec řady. Každé vajíčko je bod pro družstvo.',
 va:'Brankář: dítě stojí mezi dvěma kužely asi 2 m od sebe. Trenér z 5–8 m kutálí míče různě do stran a dítě se musí přesunout bokem před míč a chytit ho, aby „nedostalo gól“. Po pěti míčích se děti vystřídají.',
 link:'https://littleleague.org/university/articles/tee-ball-drills-fielding/',lt:'Little League – Fielding'},
{id:'g08',k:'game',n:'Chyť balón',v:'Můj!',c:'chytani',t:['hra'],e:1,min:7,kids:2,st:1,
 gear:['Nafukovací balónky', 'Měkké míčky', 'Rukavice'],dev:'chytání vysokých míčů, sledování míče očima, odhad dráhy letu, komunikace, spolupráce',
 d:'Trenér vyhazuje do vzduchu nafukovací balónek a dítě ho chytá nad hlavou oběma rukama, palce u sebe („okénko“). Balónek padá pomalu, takže dítě má čas se pod něj postavit. Postupně se přechází na velmi měkký míček a pak na chytání do rukavice. Varianta: děti stojí v kruhu a balónek nesmí spadnout.',
 va:'Můj!: dvě děti stojí asi 2 m od sebe, trenér vyhodí míč mezi ně. Chytat smí jen ten, kdo jako první nahlas zavolá „Můj!“, druhé dítě uhne a jistí ho za zády.',link:LL,lt:'Little League – Beach Volleyball Circle'},
{id:'g09',k:'game',n:'Žonglér',c:'chytani',e:1,min:5,kids:1,st:1,
 gear:['Měkké míčky', 'Rukavice'],gn:'pro každé dítě',dev:'koordinace oko–ruka, chytání do rukavice, zakrytí míče',
 d:'Každé dítě si samo vyhazuje měkký míček nad hlavu a chytá ho do rukavice, pak míč přikryje druhou rukou. Počítá se, kolikrát za sebou se to podaří bez upuštění. Pro pokročilé: vyhodit výš, tlesknout před chycením nebo chytit v podřepu.'},
{id:'g10',k:'game',n:'Odpal do zón (venku)',c:'odpal',e:1,min:10,kids:2,st:1,out:1,
 gear:['Tee (stojánek)', 'Pálky', 'Helmy', 'Měkké míčky', 'Kužely'],gn:'barevné kužely na zóny',dev:'švih pálkou, kontakt s míčem, směrování odpalu',
 d:'Pole před domácí metou se kužely rozdělí na 3–4 barevné zóny s různými body (blízko 1, daleko 3, „zlatá zóna“ uprostřed 5). Děti se střídají u tee a každé má 3 odpaly. Body se sčítají za družstvo. Trenér u tee hlídá postoj, úchop pálky a vodorovný švih.',
 link:'https://littleleague.org/?p=11408',lt:'Little League – Tee Hitting'},
{id:'g11',k:'game',n:'Nudle a balónek',c:'odpal',e:2,min:7,kids:1,st:1,
 gear:['Pěnové nudle', 'Nafukovací balónky'],dev:'postoj pálkaře, načasování švihu, sledování míče očima',
 d:'Každé dítě má bazénovou nudli místo pálky a zaujme postoj pálkaře. Trenér nebo spoluhráč mu jemně nahodí nafukovací balónek a dítě ho odpálí. Balónek letí pomalu, takže dítě má čas sledovat ho očima až do kontaktu. Hra je bezpečná i pro větší skupinu najednou.'},
{id:'g12',k:'game',n:'Odpal a běž (venku)',c:'odpal',t:['mety'],e:2,min:10,kids:4,st:1,out:1,
 gear:['Tee (stojánek)', 'Pálky', 'Helmy', 'Měkké míčky', 'Obruče', 'Mety'],dev:'odpal, okamžitý start po odpalu, bezpečnost s pálkou',
 d:'Dítě odpálí míček z tee, odloží pálku do vyznačené obruče vedle mety a běží na první metu. Za správně odloženou pálku (ne odhozenou za sebe) dostane bod navíc. Polaři mezitím míč seberou a hodí ho na první metu.'},
{id:'g13',k:'game',n:'Závody kolem met (venku)',c:'mety',e:3,min:6,kids:2,st:1,out:1,
 gear:['Mety', 'Stopky'],gn:'stopky nepovinné',dev:'běh po metách, správné obíhání a šlapání na mety, rychlost',
 d:'Děti startují po dvojicích z domácí mety a běží kolem všech met proti směru hodinových ručiček. Na každou metu musí šlápnout, jinak se vracejí. Trenér cestou nahlas vyvolává mety („první, druhá, třetí, domů“).',
 va:'Štafeta dvou družstev: jedno startuje z domácí, druhé z druhé mety.',link:LL,lt:'Little League – Run the Bases'},
{id:'g14',k:'game',n:'Chyť běžce',c:'mety',t:['hazeni'],e:3,min:7,kids:3,st:1,
 gear:['Mety', 'Měkké míčky', 'Rukavice'],gn:'2 mety asi 10 m od sebe',dev:'běh a změna směru, tagování běžce, hod pod tlakem',
 d:'Zjednodušený „pickle“. Dva polaři s rukavicí stojí na dvou metách asi 10 m od sebe, mezi nimi je běžec. Polaři si přihazují míč a snaží se běžce dotknout míčem v rukavici. Běžec se snaží bezpečně doběhnout na jednu z met. Po každém kole se role vymění.'},
{id:'g15',k:'game',n:'Autopark na metách',v:'Semafor, Barevné mety',c:'mety',t:['warm','hra'],e:3,min:8,kids:3,
 gear:['Kužely', 'Mety', 'Barevné šátky'],gn:'kužel pro každé dítě jako volant; šátky jen pro variantu Barevné mety',dev:'rychlá reakce, balanc na jedné noze, orientace na hřišti, čísla a barvy met, běh pozpátku, starty a zastavení',
 d:'Každé dítě drží kužel jako volant a jezdí po hřišti. Povely: „Červená!“ = stop a stoj na jedné noze. „Parkovat u mety číslo 1!“ (2, 3) = doběhnout k metě, první šlápne a ostatní se řadí za ním. „Garáž!“ = zacouvat pozpátku na domácí metu. „Zelená!“ = jezdit dál. Kdo parkuje poslední nebo splete metu, udělá 3 dřepy.',
 va:'Semafor (pro nejmenší): jen Zelená (běž k první metě), Červená (stůj), Žlutá (vrať se). Barevné mety: mety označené barvou, trenér volá barvu.'},
{id:'g16',k:'game',n:'Sochy',c:'hra',t:['warm','chytani'],e:2,min:5,kids:2,
 gear:['Kužely'],gn:'kužely jen na vymezení prostoru, nepovinné',dev:'připravený postoj v poli, rovnováha, disciplína',
 d:'Děti volně běhají po vymezeném prostoru. Na povel „Socha!“ musí okamžitě zamrznout v postoji polaře: nohy na šířku ramen, kolena pokrčená, zadek dole, rukavice vpředu u země. Trenér obchází a kontroluje postoje. Varianta: „Pálkař!“ = zamrznout v postoji pálkaře.',
 link:'https://www.greenstone.ca/en/our-government/resources/Tee-Ball-Practice-plan-2.pdf',lt:'Tee Ball plán #2 (PDF)'},
{id:'g50',k:'game',n:'Molekuly',c:'warm',t:['hra','chytani'],e:3,min:5,kids:6,
 gear:['Kužely'],gn:'kužely jen na vymezení prostoru, nepovinné',dev:'rozehřátí, reakce na povel, počítání, spolupráce, připravený postoj',
 d:'Děti jsou „atomy“ a volně běhají po vymezeném prostoru. Trenér zavolá „Molekula tři!“ (nebo ukáže tři prsty) a děti se co nejrychleji chytí za ruce ve skupinkách po třech. Skupinka, která drží pohromadě, zaujme postoj polaře. Kdo zbyde, udělá rychlý baseballový úkol (třeba 3 švihy na sucho nebo oběhne nejbližší metu) a hned hraje dál, nikdo nevypadává. Čísla střídej (2, 3, 4, „celý tým!“) a mezi povely nech děti chvíli běhat.',
 va:'Baseballová molekula: k číslu přidej pozici, např. „Molekula dvě – pálkař!“ (postoj pálkaře) nebo „Molekula čtyři – vláček na metu!“ (skupinka v zástupu doběhne k metě). Pro starší místo čísla jen ukazuj prsty, ať se děti dívají na trenéra.',
 kid:'„Jsme atomy! Molekula tři – chyťte se po třech a postoj polaře!“'},
{id:'g51',k:'game',n:'Na vojáky',c:'hazeni',t:['warm','hra'],e:3,min:7,kids:8,
 gear:['Měkké míčky', 'Velké měkké míče', 'Kužely'],gn:'2–4 měkké nebo velké měkké míče, kužely na vymezení prostoru',dev:'hod na pohyblivý cíl, uhýbání, rychlost, spolupráce a pomoc spoluhráčům',
 d:'Děti se rozdělí na dvě skupiny: vojáky a ostřelovače. Vojáci běhají po vymezeném prostoru, ostřelovači mají měkké nebo velké měkké míče. Ostřelovač se vojáka dotkne míčem, hodem nebo míčem v ruce, a to jen pod ramena. Zasažený voják je zraněný: lehne si na záda a čeká. Zraněného vojáka můžou ostatní vojáci uzdravit: čtyři vojáci ho chytí každý za jednu ruku nebo nohu a společně řeknou „Uzdraven!“. Pak voják vstane a běží dál. Po 1–2 minutách se spočítají ležící vojáci a skupiny si vymění role.',
 va:'Méně dětí: k uzdravení stačí dva vojáci (za ruce). Pro šikovnější: ostřelovači smějí jen házet a nesmějí s míčem v ruce běhat, nebo hrají jen s jedním velkým míčem a přihrávají si.',
 kid:'„Ostřelovači, míř pod ramena! Vojáci, nenechte kamaráda ležet – čtyři ho uzdraví!“'},
{id:'g52',k:'game',n:'Raketa na metu',c:'mety',t:['odpal','hra'],e:3,min:9,kids:2,st:1,
 gear:['Mety', 'Kužely', 'Pálky', 'Obruče'],gn:'domácí a 1. meta, kužel 3 m za první metou, plastové pálky, žíněnka vedle domácí mety (venku místo ní obruč)',dev:'reakce na signál, start z pálkařského postoje, bezpečné odložení pálky, proběhnutí první mety naplno',
 d:'Hraje se v hale s plastovou pálkou. Vedle domácí mety leží žíněnka, kužel stojí asi 3 m za první metou. Děti stojí v řadě kousek za domácí metou. První se postaví do pálkařského postoje a drží pálku nahoře, jako by pálilo. Trenér stojí u nadhazovací mety a dá signál: tleskne nebo zavolá „Raketa!“. Dítě naznačí švih, pálku položí na žíněnku (nikdy ji nehází, hozená pálka znamená návrat a nový pokus) a vyrazí na první metu. Metu proběhne naplno a zastaví se až u kuželu. Zpátky se vrací po vnější straně a zařadí se na konec řady. Každé dítě 4–6 startů s krátkou pauzou mezi nimi. Dívá se na metu, ne na míček, a stačí se mety dotknout.',
 va:'Falešné signály: „Ra… rajče!“ nebo jen jedno tlesknutí místo dvou. Kdo vystartuje, udělá jeden raketový skok na místě, je to legrace, ne trest. Semafor: zelený kužel nahoře znamená běž, červený stůj. Závod ve dvojicích: dvě domácí a dvě první mety vedle sebe. Raketa proti polaři: na signál trenér hodí míček polaři na první metě, stihne to raketa dřív? Když pokládání pálky ještě nejde, hrajte nejdřív bez pálek.',
 kid:'„Raketa startuje na tlesknutí! Pálku polož na žíněnku a proleť první metu až ke kuželu.“'},
{id:'g53',k:'game',n:'Hra dle výběru dětí',c:'hra',t:['hra'],e:2,min:10,kids:2,noauto:1,
 gear:['Kužely'],gn:'pomůcky podle vybrané hry',dev:'radost ze hry, rozhodování a hlasování ve skupině, opakování oblíbených her',
 d:'Děti si samy vyberou hru, kterou si zahrají. Trenér nabídne 2–3 hry, které už děti znají (třeba z dnešního tréninku nebo oblíbené z Historie), a krátce je připomene. Děti hlasují: postaví se ke kuželu nebo trenérovi, který danou hru zastupuje, nebo zvednou ruku. Hraje se hra s nejvíc hlasy, při rovnosti rozhodne trenér nebo „hvězda tréninku“. Hodí se jako odměna na konec tréninku. Pravidla zůstávají jako u původní hry, včetně bezpečnosti v hale.',
 va:'Výběr jednoho dítěte: hru vybírá dítě, které má narozeniny, nebo kdo se ten den nejvíc snažil. Dvojí výběr: když je čas, zahrají se dvě nejoblíbenější hry po 5 minutách.',
 kid:'„Dneska vybíráte vy! Kdo chce hrát … stoupne si sem!“'},
{id:'g54',k:'game',n:'Odpal rukou a míček do kbelíku',c:'hra',t:['odpal','mety','chytani'],e:3,min:10,kids:6,match:1,
 gear:['Mety', 'Měkké míčky', 'Kbelíky', 'Tee (stojánek)'],gn:'měkký míček, kbelík nebo koš kousek od druhé mety (mimo dráhu běžců), mety; tee nepovinné',dev:'odpal rukou, start po odpalu, postup po metách, chytání a rychlá souhra polařů, hra o čas',
 d:'Dvě družstva: jedno pálí, druhé je v poli. Kousek od druhé mety (mimo dráhu běžců) stojí kbelík. Pálkař odpálí měkký míček rukou z domácí mety, buď z tee, nebo si ho sám nadhodí. Po odpalu se pálkař posune na první metu a všichni běžci na metách se posunou o jednu metu dál. Kdo dojde na domácí metu, získá bod. Polaři mají za úkol míček co nejrychleji chytit nebo sebrat a dát ho do kbelíku. Míček si můžou přihrát nebo ho doběhnout. Když je míček v kbelíku dřív, než pálkař doběhne na první metu, získává bod obrana. Pak se míček vrátí k domácí metě a pálí další. Každý v útoku pálí jednou, pak se družstva vymění. Běží se jen o jednu metu, takže na metě nikdy nejsou dva.',
 va:'Bez soupeření: obrana jen zkouší překonat svůj rekord, kolik míčků dá do kbelíku dřív, než pálkař doběhne. Pro šikovnější: míček musí projít rukama aspoň dvou polařů, nebo se odpaluje plastovou pálkou z tee.',
 kid:'„Odpal rukou a běž na další metu! Polaři, míček co nejrychleji do kbelíku!“'},
{id:'g55',k:'game',n:'Štafeta kolem met',c:'mety',t:['hra'],e:3,min:8,kids:6,
 gear:['Mety', 'Kužely'],gn:'4 mety, 2 kužely jako místo pro čekající družstva (vně diamantu); v hale menší čtverec a žíněnky ke stěnám',dev:'běh po metách se šlápnutím na každou metu, rychlost, předávka štafety, týmový duch',
 d:'Dvě družstva. První stojí za domácí metou, druhé za druhou metou, obě mimo dráhu běžců. Na povel vyběhnou první běžci obou družstev současně a oběhnou všechny 4 mety proti směru hodinových ručiček zpátky na svou startovní metu. Na každou metu musí šlápnout, kdo ji mine, vrátí se. Doma plácnou do ruky dalšího běžce svého družstva, a teprve pak smí vyběhnout. Vyhrává družstvo, jehož poslední běžec doběhne jako první. Obě družstva běží stejným směrem, takže se nepotkají čelem. Kdo dobíhá soupeře, předbíhá jen z vnější strany.',
 va:'Kratší verze: každý běžec oběhne jen polovinu (dvě mety) a předá štafetu na protější metě. Pro nejmenší: štafetou je měkký míček nebo šátek, který si běžci předávají z ruky do ruky. Při lichém počtu dětí běží jeden běžec dvakrát.',
 kid:'„Šlápni na všechny mety, plácni kamaráda a fandíme!“'},
{id:'g56',k:'game',n:'Štafeta kolem met (z 1. a 3. mety)',c:'mety',t:['hra'],e:3,min:8,kids:6,
 gear:['Mety', 'Kužely'],gn:'4 mety, 2 kužely jako místo pro čekající družstva u první a třetí mety (vně diamantu); v hale menší čtverec a žíněnky ke stěnám',dev:'běh po metách se šlápnutím na každou metu, rychlost, předávka štafety, týmový duch',
 d:'Dvě družstva. První stojí u první mety, druhé u třetí mety, obě vně diamantu mimo dráhu běžců. Na povel vyběhnou první běžci obou družstev současně a oběhnou celé hřiště proti směru hodinových ručiček zpátky na svou metu. Družstvo z první mety běží přes druhou, třetí a domácí metu, družstvo ze třetí mety přes domácí, první a druhou. Na každou metu musí šlápnout, kdo ji mine, vrátí se. Na své metě plácne do ruky dalšího běžce, teprve pak smí vyběhnout. Vyhrává družstvo, jehož poslední běžec doběhne první. Obě družstva běží stejným směrem a startují naproti sobě, takže se nepotkají čelem. Kdo dobíhá soupeře, předbíhá jen z vnější strany.',
 va:'Kratší verze: každý běžec oběhne jen dvě mety a předá štafetu na protější metě. Pro nejmenší: štafetou je šátek nebo měkký míček, který si běžci předávají z ruky do ruky. Při lichém počtu dětí běží jeden běžec dvakrát.',
 kid:'„Celé kolečko, šlápni na každou metu a plácni kamaráda!“'},
{id:'g57',k:'game',n:'Had – posílání míčku',c:'chytani',t:['hra'],e:1,min:6,kids:4,st:1,
 gear:['Měkké míčky', 'Kužely'],gn:'1 měkký míček nebo malý balon pro každé družstvo, kužel na startovní čáru',dev:'jistý úchop a předání míčku oběma rukama, ohebnost, koordinace, spolupráce v družstvu',
 d:'Děti stojí v zástupu za sebou, asi na délku paže od sebe. První drží míček a posílá ho dozadu tak, jak trenér zavolá: nad hlavou, mezi nohama, bokem (vpravo nebo vlevo) nebo vsedě. Další dítě si míček převezme oběma rukama a pošle ho stejným způsobem dál. Poslední s míčkem doběhne dopředu, postaví se na začátek zástupu a začíná znovu. Když míček spadne, dítě ho zvedne a pokračuje tam, kde upadl. Kolo končí, když se na začátek vrátí ten, kdo začínal. Trenér mezi koly mění způsob nebo je střídá: nahoru, dolů, nahoru, dolů.',
 va:'Závod dvou družstev vedle sebe: kdo dřív dokončí kolo. Pro nejmenší jen nad hlavou a mezi nohama, s velkým měkkým míčem. Pro šikovnější „had“ s dvěma míčky za sebou nebo předávání se zavřenýma očima podle hlasu kamaráda.',
 kid:'„Had má v bříšku míček: nahoru, dolů, nahoru, dolů, a poslední běží dopředu!“'},
{id:'g58',k:'game',n:'Lasery',c:'warm',t:['hra'],e:3,min:6,kids:4,
 gear:['Lano'],gn:'1–2 dlouhá lana (švihadla nebo měkké lano, 6–10 m), lavička pro vyřazené',dev:'reakce, sledování pohybu, rychlá změna směru, podlézání a přeskakování, ohleduplnost k ostatním',
 d:'Dva trenéři drží napnuté lano mezi sebou, každý za jeden konec. Děti jsou rozprostřené po hřišti. Na povel trenéři s lanem pomalu přecházejí přes hřiště a lano je „laser“. Děti před ním musí uhnout: utéct stranou, podlézt ho, nebo ho přeskočit, podle toho, jak vysoko je. Kdo se lana dotkne, jde na lavičku. Když jsou trenéři čtyři, jdou dvě lana najednou a mohou se i křížit. Hraje se, dokud na hřišti nezůstanou 2–3 děti. Ty vyhrávají a začíná se znovu. Lano držte nízko u kolen nebo nad hlavou dětí, nikdy ne v úrovni krku. Na začátku jděte pomalu a lano při dotyku povolte, aby nikoho nepodrazilo.',
 va:'Pro nejmenší: z lavičky se vrací po příštím přechodu lana, ať nikdo nesedí dlouho. Pro šikovnější: trenéři mění výšku lana za chůze (nízko – přeskočit, vysoko – podlézt) nebo se lana pohybují proti sobě. Bez vyřazování: za dotyk jen 5 dřepů a hned zpět do hry.',
 kid:'„Laser tě nesmí chytit! Uteč, podlez nebo přeskoč!“'},
{id:'g59',k:'game',n:'Mini zápas v tělocvičně',c:'odpal',t:['mety','chytani','hra'],e:3,min:15,kids:8,match:1,hala:1,
 gear:['Mety', 'Pálky', 'Měkké míčky', 'Tee (stojánek)', 'Helmy', 'Kužely'],gn:'4 mety ve čtverci asi 8 × 8 m, plastová nebo pěnová pálka, měkké míčky, tee, helmy pro pálkaře a běžce, kužely pro čekající pálkaře a střídající polaře',dev:'odpal ve hře, běh po metách, postup o metu, chytání a vracení míčku, střídání a pořadí pálkařů, pravidla zápasu',
 d:'Zjednodušený zápas v hale. Dva týmy: jeden pálí, druhý je v poli. V poli je vždy 5 polařů: nadhazovač, první, druhá a třetí meta a spojka. Když má tým víc dětí, polaři se střídají: čekající stojí u kuželu a na pokyn trenéra vystřídají polaře na hřišti. Pálkaři jdou podle pořadí v lineupu a odpalují z tee nebo z nadhozu trenéra. Po každém odpalu se postupuje vždy o jednu metu: pálkař doběhne na první metu a běžci, kteří už na metách jsou, postoupí každý o jednu metu dál. Kdo doběhne domů, přinese bod. Polař, který míček chytí nebo sebere, ho vždy hraje na první metu. Auty se nehrají. Když odpálí všichni z lineupu, týmy se vymění a běžci, kteří zůstali na metách, odejdou.',
 va:'Tři týmy: jeden pálí, druhý je v poli a třetí mezitím s trenérem dělá jinou aktivitu, třeba Tee do sítě nebo Chytání do kbelíku. Po odpalu celého lineupu se týmy posunou: pálkaři jdou do pole, polaři na aktivitu a tým z aktivity pálí. Pro šikovnější: když polaři dostanou míček na první metu dřív, než tam pálkař doběhne, získá bod obrana, pálkař ale na metě zůstává.',
 kid:'„Odpal a běž na jednu metu! Kdo je na metě, posune se o jednu dál.“'},
{id:'g17',k:'game',n:'Trenér říká',c:'hra',e:1,min:5,kids:2,
 gear:[],dev:'pozornost, nácvik baseballových pohybů, koordinace',
 d:'Baseballová varianta „Simon říká“. Trenér dává pokyny jako „Trenér říká: švihni pálkou“, „chyť vysoký míč“, „běž na místě“, „hoď na první metu“. Děti pohyb jen předvádějí. Pokud pokyn nezačíná slovy „Trenér říká“, nesmí se pohnout. Kdo se splete, udělá 3 dřepy a hraje dál.'},
{id:'g18',k:'game',n:'Vláček a mini zápas (venku)',c:'hra',t:['odpal','mety'],e:2,min:15,kids:6,match:1,out:1,
 gear:['Mety', 'Tee (stojánek)', 'Pálky', 'Helmy', 'Měkké míčky', 'Rukavice'],dev:'pochopení pravidel, pozice v poli, týmová spolupráce',
 d:'Na začátku tým jako „vláček“ obíhá mety, aby si děti zapamatovaly pořadí. Pak se hraje zjednodušený zápas na 2–3 směny. Každé dítě odpálí jednou z tee, polaři se snaží míč sebrat a hodit na první metu. Nepočítají se auty, všichni se vystřídají na všech pozicích.',link:LL,lt:'Little League – Offense and Defense'},
{id:'g19',k:'game',n:'Přenášení pokladu',c:'hra',e:1,min:6,kids:2,st:1,
 gear:['Pěnové nudle', 'Velké měkké míče'],gn:'2 nudle a 1 míč na dvojici',dev:'koordinace oko–ruka–tělo, orientace v prostoru, týmovost, balanc',
 d:'Dvojice drží mezi sebou dvě pěnové tyče, na kterých leží velký měkký míč („poklad“). Úkolem je přenést poklad z bodu A do bodu B. Pokud spadne, vrací se dvojice na začátek. Po každém kole si prohodí strany.'},
{id:'g20',k:'game',n:'Piškvorky',c:'hra',t:['warm'],e:3,min:8,kids:6,
 gear:['Lano', 'Rukavice', 'Měkké míčky'],gn:'lana na mřížku 3 × 3',dev:'koordinace těla, orientace v prostoru, rychlé rozhodování, běh',
 d:'Dva týmy skládají „piškvorky“ z rukavic a míčů do mřížky 3 × 3. Děti vybíhají po jednom a dávají do mřížky svůj předmět (každý tým má jiný). Vyhrává tým, který první složí řadu tří stejných předmětů.'},
{id:'g21',k:'game',n:'Tahání lana v sedě',c:'hra',e:2,min:4,kids:2,st:1,
 gear:['Lano'],dev:'síla rukou a trupu',
 d:'Dvojice sedí proti sobě a drží lano. Snaží se přetáhnout co největší část lana na svou stranu.'},
{id:'g22',k:'game',n:'Stavitelé a Bořitelé',c:'warm',e:3,min:6,kids:6,
 gear:['Kužely'],gn:'20–30 kuželů',dev:'ohýbání, dřepy a rotace trupu v rychlém tempu',
 d:'Po hřišti se rozházejí kužely, polovina stojí a polovina leží. Děti jsou ve dvou týmech: jedni kužely rukama staví, druzí je shazují na bok (nohama se nesmí). Asi po minutě se spočítají stojící kužely a týmy si prohodí role.'},
{id:'g23',k:'game',n:'Invaze medvědů',c:'warm',e:3,min:6,kids:4,
 gear:['Kužely'],gn:'na vymezení prostoru, stačí i mety',dev:'síla paží a středu těla, obratnost, kličkování, postřeh',
 d:'Honička. Chytající (trenér nebo dítě) začíná jako medvěd a chodí po čtyřech, břichem k zemi. Koho se dotkne, stává se také medvědem. Hraje se do posledního běžícího dítěte. Lze obměnit podle zvířat (žáby, krabi, raci).'},
{id:'g24',k:'game',n:'Letadýlka na ranveji',v:'Vlny (rybičky)',c:'warm',e:3,min:7,kids:5,
 gear:[],gn:'stačí čáry na hřišti nebo v tělocvičně',dev:'kličkování, postřeh, prostorová orientace, obratnost, rychlost, rozehřátí',
 d:'Běžci přebíhají z jedné strany hřiště na druhou. V cestě jim stojí chytající „letadla“ s rozpaženýma rukama, která se smějí pohybovat jen po vyznačených čarách. Chycený se stává dalším letadlem.',
 va:'Vlny: dva až tři trenéři se drží za ruce, vybíhají proti dětem a zvedají a spouštějí ruce. Děti se snaží proběhnout a nenechat se chytit.'},
{id:'g25',k:'game',n:'Chobotnice',c:'warm',t:['hra'],e:3,min:7,kids:6,
 gear:['Měkké míčky', 'Pěnové nudle', 'Kužely'],gn:'kužely na domečky v rozích',dev:'orientace v prostoru, týmová spolupráce, koordinace těla, úchop míče',
 d:'Trenér stojí uprostřed s míčky u nohou a točí pěnovou nudlí jako chapadlem. Děti jsou ve 3–4 týmech v rozích. Vždy vybíhá jeden z týmu, sleduje chapadlo, vezme míček a donese ho do domečku. Když se ho chapadlo dotkne, vrací se bez míčku. Vyhrává tým s nejvíce míčky.'},
{id:'g26',k:'game',n:'Tečovaná',c:'warm',e:3,min:7,kids:4,co:2,
 gear:['Rukavice', 'Měkké míčky', 'Kužely'],gn:'2–3 rukavice pro trenéry',dev:'obratnost, rychlost, bystrost, rozehřátí',
 d:'Dva až tři trenéři mají rukavici a přihazují si míč. Trenér s míčem se nesmí hýbat nohama, jen se natahuje, a tečuje běžce míčem v rukavici. Tečovaný si jde „dobít život“: vyběhne k dalšímu trenérovi mimo plochu, vezme míč, hodí mu ho do rukavice a vrací se do hry.'},
{id:'g27',k:'game',n:'Ocásky',c:'warm',e:3,min:6,kids:4,
 gear:['Látkové pásky na ocásky'],gn:'pro každé dítě, stačí i čepice',dev:'orientace v prostoru, mrštnost, pozornost, běh',
 d:'Každé dítě má vzadu za kalhotami „ocásek“ a běhá po vymezeném prostoru. Děti si navzájem ocásky berou. Vyhrává ten, kdo jich nasbírá nejvíce.'},
{id:'g28',k:'game',n:'Baseballový mrazík',c:'warm',t:['chytani'],e:3,min:7,kids:5,
 gear:['Rukavice', 'Malé fotbalové míče', 'Velké měkké míče'],gn:'velký balón jen pro variantu',dev:'tečování, práce s míčem, orientace v prostoru, rychlost a bystrost',
 d:'Mrazíci mají rukavice a zamrazují tečováním. Sluníčka mají malé fotbalové míče a rozmrazují předáním míče, míč si nechává rozmrazený hráč. Mrazíci se po čase obměňují.',
 va:'Zmrazené dítě rozmrazí podlezení nebo chycený velký měkký balón; kdo balón chytí, stává se sluníčkem.'},
{id:'g29',k:'game',n:'Nemocniční kopaná',c:'warm',e:3,min:7,kids:4,
 gear:['Malé fotbalové míče', 'Kužely'],gn:'kužely na vyznačení nemocnice',dev:'koordinace nohou, pohyb v poli, sledování míče a soupeře, pozice pod míčem',
 d:'Hráči vedou malé fotbalové míče nohama a navzájem se tečují rukou nebo dotykem soupeřova míče. Po první teči se drží za jedno rameno, po druhé za druhé, po třetí jdou do nemocnice: tam si třikrát vyhodí míč nad hlavu a dají hlavičku, pak se vrací.'},
{id:'g30',k:'game',n:'Pirátské ostrovy',c:'warm',t:['mety'],e:3,min:8,kids:6,
 gear:['Malé fotbalové míče', 'Kužely', 'Mety'],dev:'koordinace nohou, pohyb v poli, sledování svého míče i soupeře',
 d:'Z kuželů se kolem met vytvoří 4 ostrovy. Námořníci vedou míče nohama, musí obeplout všechny ostrovy a vrátit se na domácí metu. Dva piráti uprostřed je tečují nebo jim seberou odkopnutý míč. Chycený se stává pirátem. Na ostrovech jsou námořníci v bezpečí.'},
{id:'g31',k:'game',n:'Trenér velí míče na zem!',v:'Na magnety',c:'warm',t:['hra'],e:3,min:6,kids:2,
 gear:['Malé fotbalové míče'],gn:'varianta Na magnety je bez pomůcek',dev:'poslouchání trenéra, soustředění, koordinace, rychlá reakce na povel, padání a zvedání',
 d:'Hráči si chodí po hřišti a vyhazují míče. Trenér zakřičí povel a děti ho co nejrychleji splní, míč vždy položí na zem: „zadek na míč“, „břicho na míč“, „koleno na míč“, „ucho na míč“, „loket na míč“…',
 va:'Na magnety: na píšťalku trenér zavolá třeba „Magnet na kolena!“ a děti se bleskově přilepí ke kamarádovi koleny. Kdo zbude, udělá 3 dřepy.'},
{id:'g32',k:'game',n:'Na babu po metách',c:'warm',t:['mety'],e:3,min:6,kids:4,
 gear:['Mety'],gn:'místo met jdou kužely nebo obruče',dev:'rychlost, změna směru, orientace na hřišti, znalost met',
 d:'Klasická honička, kde jsou mety „domečky“. Jeden nebo dva honiči (podle počtu dětí) chytají ostatní. Kdo stojí na metě, je v bezpečí, ale nejdéle 5 vteřin a na jedné metě smí stát jen jedno dítě. Když přiběhne další, ten první musí metu opustit. Koho honič chytí, stává se honičem.',
 va:'Pojmenované mety: trenér zavolá „první!“ nebo „třetí!“ a ta meta je na chvíli zavřená, nikdo na ní nesmí stát.',
 kid:'„Meta je domeček, ale jen na pět vteřin: pět, čtyři, tři…“'},
{id:'g33',k:'game',n:'Opičí dráha',c:'warm',t:['hazeni'],e:3,min:7,kids:2,
 gear:['Kužely', 'Obruče', 'Měkké míčky', 'Kbelíky'],gn:'4 kužely na slalom, 3 obruče, kbelík na konci',dev:'obratnost, skoky snožmo, koordinace, hod na cíl po pohybu',
 d:'Postav dráhu: slalom mezi 4 kužely, potom 3 obruče za sebou (skoky snožmo), na konci čára, odkud se hází míček do kbelíku. Děti vyrážejí jedno po druhém, další startuje, když je předchozí v obručích. Po hodu dítě míček sebere a běží zpět na konec řady. Postupně se dá přidat podlézání (nudle mezi dvěma kužely) nebo couvání.',
 va:'Závod družstev: dvě stejné dráhy vedle sebe, počítá se, kolik míčků družstvo dostane do kbelíku, než projdou všichni.',
 kid:'„Slalom jako lyžař, skoky jako žabka a na konci trefa do kbelíku!“'},
{id:'g34',k:'game',n:'Kolem met',v:'Čtyři rohy',c:'hazeni',t:['chytani','tym'],e:2,min:7,kids:4,
 gear:['Mety', 'Měkké míčky', 'Rukavice', 'Stopky'],gn:'mety blíž k sobě (8–10 m)',dev:'chytání a rychlý hod na spoluhráče, otočení k cíli, přesnost, týmová spolupráce',
 d:'Na každé metě stojí jedno dítě (na domácí metě taky). Míček putuje od domácí mety na první, druhou, třetí a zpátky domů – to je jedno kolo. Kdo chytí, otočí se k další metě a hodí. Trenér měří, kolik kol tým stihne za minutu, a pak se to snaží překonat. Po každém pokusu se děti posunou o metu dál. Když míček upadne, sebere ho ten, komu byl určen, a hra pokračuje.',
 va:'Čtyři rohy: kužely ve čtverci asi 8 m od sebe, na každém rohu dítě. Kdo hodí, běží za svým míčkem na další roh, takže se děti točí s míčkem dokola.',
 kid:'„Chyť, otoč se k další metě, hoď! Kolik kol dáme?“',
 link:'https://mojo.sport/coachs-corner/10-best-baseball-drills-for-7-and-8-year-olds/',lt:'MOJO – Four Corners'},
{id:'g35',k:'game',n:'Sestřel kužel',c:'hazeni',e:1,min:7,kids:2,st:1,
 gear:['Kužely', 'Měkké míčky', 'Mety'],gn:'kužely nebo helmy postavené na metách či kbelících',dev:'přesnost hodu, míření, vrchní hod s krokem',
 d:'Na metách nebo obrácených kbelících stojí kužely (nebo helmy) asi 5–7 m od čáry. Děti stojí za čarou a házejí vrchním hodem s krokem. Shozený kužel = bod pro družstvo, trenér ho hned postaví zpátky. Blízký kužel stojí bod, vzdálenější dva.',
 va:'Kuželkový král: uprostřed stojí jeden „královský“ kužel, za který jsou 3 body, ale shodit ho smí jen ten, kdo předtím shodil obyčejný.',
 kid:'„Rukavice ukáže na kužel, krok a bum!“'},
{id:'g36',k:'game',n:'Zem nebo nebe',c:'chytani',e:2,min:6,kids:2,st:1,
 gear:['Měkké míčky'],gn:'měkké nebo tenisové míčky, bez rukavic',dev:'chytání holýma rukama, rozlišení přízemního a vysokého míče, postoj polaře',
 d:'Děti stojí v řadě 5–6 m před trenérem, bez rukavic. Trenér střídá přízemní míč („zem“) a vysoký míč („nebe“). Na přízemák dítě zaujme postoj polaře a míček nabere oběma rukama, na vysoký míč dá ruce nahoru, palce k sobě. Míček vrátí trenérovi a jde na konec řady. Trenér předem nehlásí, co přijde.',
 va:'Hlasitá verze: děti musí ještě před chycením zakřičet „zem!“ nebo „nebe!“.',
 kid:'„Zem? Ruce dolů jako krokodýl. Nebe? Ruce nahoru, palečky k sobě!“',
 link:'https://www.mojo.sport/coachs-corner/10-best-baseball-drills-for-9-and-10-year-olds',lt:'MOJO – Grab Bag'},
{id:'g37',k:'game',n:'Běž do pole! (venku)',c:'hra',t:['warm'],e:3,min:6,kids:2,out:1,
 gear:['Kužely'],gn:'tři kužely: levé, střední a pravé pole',dev:'pozice v poli, orientace na hřišti, reakce na povel, rychlost',
 d:'Trenér vezme děti do vnějšího pole a ukáže tři kužely: levé, střední a pravé pole. Pak se všichni vrátí k domácí metě. Trenér zavolá pole a děti tam co nejrychleji doběhnou a zaujmou postoj polaře. Kdo je tam první, může zavolat další pole. Později se dají přidat vnitřní pozice (první, druhá, třetí meta, spojka).',
 va:'Bez ukazování: trenér jen zavolá pozici a děti si samy musí vzpomenout, kde je.',
 kid:'„Levé, střed, nebo pravé? Kdo tam bude první?“',
 link:'https://www.littleleague.org/?p=11401',lt:'Little League – Tee Ball Program'},
{id:'g38',k:'game',n:'Závod s míčkem (venku)',c:'mety',t:['hazeni','chytani'],e:3,min:8,kids:5,out:1,
 gear:['Mety', 'Měkké míčky', 'Rukavice'],dev:'běh kolem met, rychlé přihrávky, chytání, týmová spolupráce',
 d:'Na každé metě stojí polař. Běžec vyrazí z domácí mety a oběhne všechny mety. Ve stejnou chvíli trenér hodí míček na první metu a polaři si ho posílají první – druhá – třetí – domů. Kdo bude doma dřív, běžec, nebo míček? Když míček upadne, musí ho polař sebrat a hodit znovu. Běžci a polaři se střídají.',
 va:'Dva běžci naráz: druhý vybíhá, až je první na druhé metě. Polaři pak musí míček poslat dvakrát dokola.',
 kid:'„Běžče, utíkej! Polaři, rychle chytit a hodit!“'},
{id:'g39',k:'game',n:'Doručte míček',c:'hra',t:['hazeni','chytani'],e:3,min:7,kids:6,
 gear:['Měkké míčky', 'Kužely'],gn:'kužely na hranice hřiště a zónu kapitána',dev:'útok a obrana, přihrávka volnému spoluhráči, pohyb bez míče, komunikace',
 d:'Dvě družstva. Na konci hřiště stojí v zóně z kuželů kapitán útočníků. Útočníci si přihrávají (s míčkem v ruce se nesmí běhat) a snaží se míček dostat až ke kapitánovi. Obránci se snaží přihrávku chytit nebo míček zachytit na zemi. Povedená doručení = bod, pak se role prohodí. Hraje se v malých skupinkách 3 na 3 nebo 4 na 4.',
 va:'Lehčí verze pro začátečníky: obránci smí jen chodit, ne běhat.',
 kid:'„S míčkem stůj, bez míčku běž na volné místo a volej!“',
 link:'https://www.littleleague.org/?p=11401',lt:'Little League – Offense & Defense'},
{id:'g40',k:'game',n:'Odpal a kbelík (venku)',c:'hra',t:['odpal','mety','hazeni'],e:3,min:10,kids:5,out:1,
 gear:['Tee (stojánek)', 'Pálky', 'Helmy', 'Měkké míčky', 'Rukavice', 'Mety', 'Kbelíky', 'Obruče'],gn:'kbelík na místě nadhazovače',dev:'odpal a start, běh kolem met, polaři zpracují míč a hodí do cíle, herní rozhodování',
 d:'Pálkař odpálí z tee, pálku položí do obruče a běží kolem met. Polaři míček co nejrychleji zpracují a hodí (nebo donesou) do kbelíku na místě nadhazovače. Ve chvíli, kdy je míček v kbelíku, trenér zavolá „stop!“ a pálkař dostane bod za každou metu, kterou stihl. Každý pálí 2–3×, pak výměna.',
 va:'Týmová: pálí všichni z jednoho družstva po sobě a body se sčítají, pak se družstva vymění.',
 kid:'„Polaři, míček do kbelíku! Běžče, kolik met stihneš?“'},
{id:'g41',k:'game',n:'Krokodýli na metách',c:'chytani',t:['mety'],e:2,min:7,kids:5,
 gear:['Mety', 'Měkké míčky', 'Rukavice'],gn:'koš míčků pro trenéra',dev:'chytání přízemních míčů, krokodýlí tlama, hod zpět, běh kolem met',
 d:'„Krokodýli“ s rukavicí stojí u každé mety. Trenér uprostřed kutálí míčky ke krokodýlům, ti je „snědí“ krokodýlí tlamou a hodí zpátky. Mezitím druhé družstvo „běžců“ obíhá mety. Krokodýli dostávají bod za každý chycený míček, běžci za každé celé kolo. Po 2 minutách se družstva vymění a porovnají se body.',
 va:'Hladový krokodýl: kdo nechá míček proklouznout mezi nohama, musí si pro něj doběhnout a teprve pak hodit zpět.',
 kid:'„Krokodýl má tlamu u země – ham a míček je snězený!“'},
{id:'g42',k:'game',n:'Baseball5 v tělocvičně',c:'odpal',t:['mety','chytani','hra'],e:3,min:12,kids:6,match:1,
 gear:['Mety', 'Měkké míčky', 'Kužely', 'Obruče'],gn:'1 měkký míček, 3 mety a domácí meta, 2 kužely nebo lano na čáru, 1 obruč u domácí mety',dev:'odpal rukou, běh po metách, chytání a vracení míčku, pravidla hry, týmová spolupráce',
 d:'Zjednodušený Baseball5 bez pálky a bez autů. Mety postav do čtverce asi 8 × 8 m, 2 m před domácí metou vyznač čáru (kužely nebo lano) a k domácí metě polož obruč. Dvě družstva: jedno pálí, druhé je v poli. Pálkař si sám nadhodí míček a odpálí ho dlaní nebo pěstí. Míček musí dopadnout za čáru, jinak zkouší znovu, dokud se to nepovede. Pak běží po metách, jak daleko stihne. Polaři míček co nejrychleji seberou a společně ho vrátí do obruče. Jakmile je míček v obruči, trenér zavolá „STOP!“. Kdo stojí na metě, zůstává tam, kdo je mezi metami, vrací se na metu, odkud vyběhl. Kdo doběhne domů, získá pro družstvo bod. Každé dítě v útoku pálí jednou, pak se družstva vymění. Neskluzuje se, běžci si uhýbají a na metě smí stát jen jeden.',
 va:'Pro šikovnější: polař, který chytí míček ze vzduchu, získá bod pro obranu. Nebo musí míček před vrácením do obruče projít rukama aspoň dvou polařů.',
 kid:'„Nadhoď si míček, plácni ho rukou přes čáru a utíkej! Když trenér řekne STOP, zastav se na metě.“'},
/* --- CVIKY --- */
{id:'g43',k:'game',n:'Odpal a běž (hala)',c:'odpal',t:['mety'],e:2,min:10,kids:4,st:1,hala:1,
 gear:['Tee (stojánek)', 'Pálky', 'Helmy', 'Měkké míčky', 'Obruče', 'Mety', 'Kužely'],gn:'pěnové míčky, žíněnky ke stěně za první metou a před tee',dev:'odpal, okamžitý start po odpalu, bezpečnost s pálkou, brzdění za metou',
 d:'Mety postav do čtverce o straně 6–7 m rovnoběžně se stěnami a natoč ho tak, aby se za první metou běželo ke stěně. Asi 2 m za první metou dej kužel na zabrzdění a za něj ke stěně žíněnku. Tee natoč ke stěně se žíněnkami, nikdy k oknům a světlům, a odpaluj jen pěnové míčky. Dítě odpálí, odloží pálku do obruče vedle mety a běží na první metu, kde u kuželu zabrzdí. Za správně odloženou pálku dostane bod navíc. Polaři míček seberou a donesou nebo krátce hodí na první metu. Polaři stojí stranou od směru odpalu.',
 va:'Bez pálky: dítě si míček nadhodí a odpálí dlaní jako v Baseball5.',
 kid:'„Odpal, pálku do obruče, běž a u kuželu brzdi!“'},
{id:'g44',k:'game',n:'Odpal a kbelík (hala)',c:'hra',t:['odpal','mety','hazeni'],e:3,min:10,kids:5,hala:1,
 gear:['Tee (stojánek)', 'Pálky', 'Helmy', 'Měkké míčky', 'Rukavice', 'Mety', 'Kbelíky', 'Obruče', 'Kužely'],gn:'pěnové míčky, kbelík uprostřed čtverce, žíněnky ke stěnám',dev:'odpal a start, běh kolem met, polaři zpracují míč a hodí do cíle, herní rozhodování',
 d:'Mety postav do čtverce o straně 6–7 m rovnoběžně se stěnami a natoč ho tak, aby se za první metou běželo ke stěně. Asi 2 m za první metou dej kužel na zabrzdění a za něj ke stěně žíněnku. Tee natoč ke stěně se žíněnkami a odpaluj jen pěnové míčky. Uprostřed čtverce stojí kbelík. Pálkař odpálí, položí pálku do obruče a běží kolem met. Polaři míček co nejrychleji seberou a donesou nebo hodí do kbelíku. Jakmile je míček v kbelíku, trenér zavolá „STOP!“ a pálkař dostane bod za každou metu, kterou stihl. Každý pálí 2–3×, pak výměna.',
 va:'Týmová: pálí celé družstvo po sobě a body se sčítají, pak se družstva vymění.',
 kid:'„Polaři, míček do kbelíku! Běžče, kolik met stihneš?“'},
{id:'g45',k:'game',n:'Odpal do zón (hala)',c:'odpal',e:1,min:10,kids:2,st:1,hala:1,
 gear:['Tee (stojánek)', 'Pálky', 'Helmy', 'Měkké míčky', 'Síť nebo plachta'],gn:'pěnové míčky; zóny z lepicí pásky na stěně nebo postavené žíněnky',dev:'švih pálkou, kontakt s míčem, směrování odpalu',
 d:'Tee stojí 4–5 m od stěny, která je chráněná žíněnkami nebo sítí. Na stěně jsou z lepicí pásky nebo žíněnek vyznačené zóny: dole 1 bod, výš 3 body a malá „zlatá zóna“ uprostřed 5 bodů. Odpaluje se jen pěnovými míčky. Děti se střídají u tee a každé má 3 odpaly, body se sčítají za družstvo. Ostatní čekají za čarou stranou od tee. Trenér hlídá postoj, úchop a vodorovný švih.',
 va:'Bez pálky: odpal dlaní z tee nebo z vlastního nadhozu.',
 kid:'„Trefíš zlatou zónu? Oči na míčku až do odpalu!“'},
{id:'g46',k:'game',n:'Raketa na stěnu (hala)',c:'hazeni',e:2,min:7,kids:1,st:1,hala:1,
 gear:['Měkké míčky', 'Kužely'],gn:'terče z lepicí pásky na stěně ve 3 výškách, čára 4–6 m od stěny',dev:'technika vrchního hodu, práce nohou, dotažení paže',
 d:'Na stěně jsou z lepicí pásky tři terče v různých výškách (nízko 1 bod, uprostřed 2, nahoře 3). Děti stojí na čáře 4–6 m od stěny a házejí měkké míčky vrchem. Hod platí jen tehdy, když dítě udělá krok nohou opačnou k házející ruce a ruku po hodu „dotáhne“ dolů. Každé dítě se snaží překonat svůj vlastní počet bodů. Po hodu si míček samo sebere a zařadí se na konec.',
 va:'Pro šikovnější: čáru posunout dál od stěny, nebo trefovat jen horní terč.',
 kid:'„Ukaž, krok a hoď! Ruka dotáhne až ke kolenu.“'},
{id:'g47',k:'game',n:'Běž do pole! (hala)',c:'hra',t:['warm'],e:3,min:6,kids:2,hala:1,
 gear:['Kužely', 'Mety'],gn:'kužely do rohů a ke středu protější stěny, mety na vnitřní pozice',dev:'pozice v poli, orientace na hřišti, reakce na povel, rychlost',
 d:'Domácí meta je uprostřed jedné kratší strany haly. Protější rohy jsou levé a pravé pole, střed protější stěny je střední pole, každé místo označí kužel asi 1 m od stěny. Trenér nejdřív s dětmi všechna místa obejde. Pak zavolá pole a děti tam co nejrychleji doběhnou, u kuželu zabrzdí a zaujmou postoj polaře. Kdo je tam první, může zavolat další pole. Později přidej vnitřní pozice: mety první, druhá, třetí a spojka.',
 va:'Bez ukazování: trenér jen zavolá pozici a děti si samy musí vzpomenout, kde je.',
 kid:'„Levé, střed, nebo pravé? U kuželu brzdi a postoj polaře!“'},
{id:'g48',k:'game',n:'Závody kolem met (hala)',c:'mety',e:3,min:6,kids:2,st:1,hala:1,
 gear:['Mety', 'Kužely', 'Stopky'],gn:'2 sady met, žíněnky ke stěnám, stopky nepovinné',dev:'běh po metách, správné obíhání a šlapání na mety, rychlost',
 d:'V každé polovině haly postav čtverec met o straně 6–7 m. Čtverce natoč tak, aby se za první metou běželo ke stěně, ne doprostřed k druhému čtverci. Ke stěnám dej žíněnky. Závodí dvojice, každé dítě na svém čtverci, startují naráz na povel trenéra a běží proti směru hodinových ručiček. Na každou metu musí šlápnout, jinak se vrací. Trenér nahlas vyvolává mety. Po doběhnutí domů dítě zpomalí a odejde stranou.',
 va:'Štafeta dvou družstev, každé na svém čtverci: kdo doběhne domů, plácne dalšího.',
 kid:'„Šlápni na každou metu! První, druhá, třetí, domů!“'},
{id:'g49',k:'game',n:'Závod s míčkem (hala)',c:'mety',t:['hazeni','chytani'],e:3,min:8,kids:5,hala:1,
 gear:['Mety', 'Měkké míčky', 'Rukavice', 'Kužely'],gn:'měkký míček, žíněnka za první metou',dev:'běh kolem met, rychlé přihrávky, chytání, týmová spolupráce',
 d:'Mety postav do čtverce o straně 6–7 m rovnoběžně se stěnami a natoč ho tak, aby se za první metou běželo ke stěně. Asi 2 m za první metou dej kužel na zabrzdění a za něj ke stěně žíněnku. Na každé metě stojí polař, a to o krok uvnitř čtverce, aby mu běžec nevběhl do cesty. Běžec vyrazí z domácí mety a oběhne všechny mety. Ve stejnou chvíli trenér podá míček polaři na první metě a polaři si ho posílají první – druhá – třetí – domů. Hází se jen měkkým míčkem, na krátkou vzdálenost. Kdo bude doma dřív, běžec, nebo míček? Když míček upadne, polař ho sebere a hodí znovu. Běžci a polaři se střídají.',
 va:'Když míček často padá, polaři si ho můžou podávat z ruky do ruky, jen musí doběhnout.',
 kid:'„Běžče, utíkej! Polaři, rychle chytit a hodit!“'},
{id:'d27',k:'drill',n:'Chytání do kbelíku',c:'chytani',t:['hra'],e:2,min:7,kids:1,st:1,
 gear:['Měkké míčky', 'Kbelíky', 'Kužely'],gn:'kbelík, košík nebo krabice pro každé dítě v řadě, 5–10 měkkých míčků',dev:'sledování letícího míče, odhad dopadu, přesun pod míč, chytání oběma rukama „měkce“',
 d:'Každé dítě drží oběma rukama kbelík, košík nebo krabici. Trenér stojí 3–4 m od dítěte a spodem mu hodí měkký míček vysokým obloukem. Dítě míček sleduje očima, přesune se pod něj a chytí ho do kbelíku. Kbelík nastavuje proti míčku a v posledním okamžiku s ním trochu „povolí“ dolů, aby míček nevyskočil. Každé dítě má 3 pokusy, pak jde na konec řady. Chycený míček je bod. Začni hody přímo na dítě, pak výš, dál a trochu do strany, aby se muselo rozběhnout.',
 va:'Pro starší: místo kbelíku rukavice a míček chytá „oběma rukama nad hlavou“. Soutěž dvojic: kdo chytí víc z 5 hodů. Pro nejmenší: větší míč nebo balonek a velká krabice.',
 kid:'„Kbelík je tvoje velká rukavice! Oči na míček a běž pod něj.“'},
{id:'d28',k:'drill',n:'Kolečko kolem met',c:'mety',e:2,min:6,kids:1,st:1,
 gear:['Mety', 'Kužely'],gn:'4 mety; v hale menší čtverec 6–7 m a žíněnka ke stěně za první metou',dev:'správný směr běhu po metách, šlápnutí na každou metu, plynulé zatáčení',
 d:'Děti stojí v řadě za domácí metou. Po jednom oběhnou všechny mety proti směru hodinových ručiček: první, druhá, třetí a domů. Na každou metu musí šlápnout, kdo ji mine, vrátí se a šlápne. Trenér stojí uprostřed, hlídá směr a šlápnutí a nahlas vyvolává mety. Další dítě vybíhá, když předchozí šlápne na první metu. Nezávodí se. První kolo pomalu klusem, další rychleji, poslední kolo naplno. Doma dítě zpomalí a zařadí se na konec řady.',
 va:'Děti samy hlásí metu, na kterou šlapou („Jedna! Dva! Tři! Doma!“). Pro šikovnější: na metě zatáčet obloukem a šlapat na vnitřní roh mety. Pro nejmenší: trenér nebo rodič stojí u každé mety a dítě mu tam „plácne“.',
 kid:'„Šlápni na každou metu a hlasitě ji řekni: jedna, dva, tři, doma!“'},
{id:'d29',k:'drill',n:'Sbírání míčků lopatkou',c:'chytani',e:1,min:7,kids:1,st:1,
 gear:['Měkké míčky', 'Kbelíky', 'Kužely'],gn:'lopatka na smetí pro každé dítě v řadě, 5–10 míčků, kbelík nebo krabice na míčky',dev:'návyk sbírat míček ze země, postavení před míčem, zavření míčku shora, přendání do házecí ruky a hod',
 d:'Děti stojí v řadě. Každé má na ruce, kde nosí rukavici, lopatku na smetí. Trenér stojí 4–6 m před dítětem a kutálí mu míček po zemi. Dítě vyjde míčku naproti a postaví se před něj. Lopatku položí na zem a nechá míček do ní vkutálet. Házecí rukou ho shora „zavře“ a vyndá. Pak se otočí k připravenému kbelíku 3–4 m stranou a hodí do něj míček házecí rukou. Každé dítě má 3 míčky, pak jde na konec řady. Hlídej, aby lopatka byla dole na zemi a dítě nesbíralo míček jen jednou rukou z boku.',
 va:'Pro šikovnější: rychlejší a trochu do strany kutálené míčky, dítě se musí přesunout. Soutěž: kolik míčků z 5 skončí v kbelíku. Pak stejné cvičení s rukavicí místo lopatky.',
 kid:'„Lopatka dolů na zem, míček do ní vjede, druhou rukou ho zavři a hoď do kbelíku!“'},
{id:'d01',k:'drill',n:'Držení míče',c:'hazeni',e:1,min:5,kids:1,st:1,gear:['Měkké míčky'],gn:'míček pro každé dítě',
 dev:'správný úchop míče, příprava na hod',
 d:'Dítě drží míč dvěma prsty nahoře (ukazovák a prostředník) a palcem dole, z boku je vidět písmeno C. Míč se nedrží v dlani. Trenér řekne „ukaž céčko“ a děti zvednou míč. Pak hledají šev a pokládají prsty přes něj.',
 kid:'„Míček držíme jako vajíčko, dva prstíky nahoře, palec dole. Ukaž mi céčko!“'},
{id:'d02',k:'drill',n:'Hod z kolena',c:'hazeni',e:1,min:6,kids:2,st:1,gear:['Měkké míčky', 'Rukavice'],
 dev:'rotace trupu, práce paže, dotažení hodu',
 d:'Dvojice 4–5 m od sebe. Dítě klečí na koleni na straně házecí ruky, druhá noha vpředu. Rukavice ukáže na partnera, házecí ruka jde dozadu „do kapsy“ a nahoru, hod a ruka dotáhne až ke koleni. 10 hodů, pak výměna.',
 kid:'„Rukavice ukáže na kamaráda, ruka letí nahoru jako letadlo a na konci plácne do kolena.“'},
{id:'d03',k:'drill',n:'Ukaž – krok – hoď',c:'hazeni',e:2,min:7,kids:2,st:1,gear:['Měkké míčky', 'Rukavice', 'Kužely'],
 dev:'krok opačnou nohou, rytmus hodu, přesnost',
 d:'Děti stojí bokem k cíli (trenér nebo síť). Trenér počítá nahlas: „Ukaž“ (rukavice na cíl), „krok“ (krok nohou opačnou k házející ruce), „hoď“ (hod a dotažení). Nejdřív bez míče, pak s míčem. Vzdálenost postupně prodlužovat.',
 kid:'„Ukaž, krok, hoď! Rukavicí míříš, nohou kročíš, rukou hodíš.“'},
{id:'d04',k:'drill',n:'Hod na síť nebo zeď',c:'hazeni',e:2,min:6,kids:1,st:1,gear:['Měkké míčky', 'Síť nebo plachta', 'Kužely'],gn:'koš míčků; místo sítě jde i stěna',
 dev:'opakování hodu, rychlý cyklus „seber–hoď“',
 d:'Každé dítě má u kuželu 3–4 míčky a hází je vrchním hodem na síť nebo zeď z 5–6 m. Po vyházení míčky sesbírá a začíná znovu. Hodně opakování bez čekání, trenér opravuje jednotlivce.',
 kid:'„Kdo dřív vyhází své míčky a správně je sebere?“'},
{id:'d05',k:'drill',n:'Krokodýlí tlama ve dvojicích',c:'chytani',e:1,min:6,kids:2,st:1,gear:['Měkké míčky', 'Rukavice'],
 dev:'chytání přízemních míčů, postoj, souhra obou rukou',
 d:'Dvojice sedí nebo stojí rozkročeně 3–4 m od sebe a kutálí si míček. Chytající má rukavici otevřenou u země („spodní čelist“) a druhou ruku nad ní („horní čelist“). Po chycení tlama zaklapne. Postupně ze stoje a z větší dálky.',
 kid:'„Krokodýl má tlamu dole u země, a když míček přijde – ham!“'},
{id:'d06',k:'drill',n:'Palce a malíčky',c:'chytani',e:1,min:6,kids:1,st:1,gear:['Měkké míčky', 'Rukavice'],
 dev:'postavení rukavice podle výšky míče',
 d:'Trenér hází měkké míčky spodem z 3–4 m. Míč nad pasem chytáme „palci k sobě“ (prsty rukavice nahoru), míč pod pasem „malíčky k sobě“ (prsty dolů). Trenér předem zavolá „palce“ nebo „malíčky“, později už nevolá.',
 kid:'„Vysoko? Palečky! Nízko? Malíčky!“'},
{id:'d07',k:'drill',n:'Krabí krok k míči',c:'chytani',e:2,min:6,kids:2,st:1,gear:['Kužely', 'Měkké míčky', 'Rukavice'],
 dev:'přesun bokem, postavení se před míč',
 d:'Dva kužely 3 m od sebe. Dítě v postoji polaře se posouvá bokem jako krab (nohy se nekříží) a trenér kutálí míč střídavě ke kuželům. Dítě se postaví před míč a chytí ho krokodýlí tlamou.',
 kid:'„Krab běhá bokem a nohy si nepřekříží. Postav se míčku do cesty!“'},
{id:'d08',k:'drill',n:'Chyť a přendej',c:'chytani',t:['hazeni'],e:2,min:6,kids:2,st:1,gear:['Měkké míčky', 'Rukavice'],
 dev:'rychlé přehození míče z rukavice do házecí ruky',
 d:'Dvojice 4 m od sebe. Po chycení dítě obě ruce přitáhne k hrudi („k pupíku“), přendá míč do házecí ruky a hodí zpět. Počítá se, kolik výměn dvojice zvládne za 30 sekund bez upuštění.',
 kid:'„Chyť, přitáhni k bříšku, vezmi a hoď!“'},
{id:'d09',k:'drill',n:'Postoj a úchop pálkaře',c:'odpal',e:1,min:5,kids:1,st:1,gear:['Pálky', 'Mety'],gn:'místo pálek jdou pěnové nudle, místo met kužely',
 dev:'postoj pálkaře, úchop pálky, bezpečná vzdálenost',
 d:'Každé dítě stojí u své mety nebo kuželu. Nohy na šířku ramen, kolena lehce pokrčená, pálka nad zadním ramenem. Úchop „klepání na dveře“: kloubky obou rukou v jedné řadě, ruce u sebe. Trenér kontroluje a děti si to „vyfotí“ (zamrznou).',
 kid:'„Ruce si zaklepou na dveře, pálka sedí na rameni jako papoušek.“'},
{id:'d10',k:'drill',n:'Švih na povel',c:'odpal',e:1,min:5,kids:1,st:1,gear:['Pálky'],gn:'nebo pěnové nudle; velké rozestupy',
 dev:'pořadí pohybu při švihu',
 d:'Děti stojí v řadě s velkými rozestupy, všechny čelem stejným směrem. Trenér volá: „Kouknout“ (hlava k nadhazovači), „krok“ (malý krok přední nohou), „otočit“ (boky a pupík k nadhazovači, švih). Nejdřív pomalu, pak plynule.',
 kid:'„Kouknout, krok, otočit pupík!“'},
{id:'d11',k:'drill',n:'Tee do sítě',c:'odpal',e:1,min:8,kids:1,st:1,gear:['Tee (stojánek)', 'Pálky', 'Helmy', 'Měkké míčky', 'Síť nebo plachta'],gn:'koš míčků',
 dev:'kontakt s míčem, opakování švihu',
 d:'Tee stojí 2–3 m před sítí. Dítě má 5 odpalů za sebou, trenér pokládá míčky na tee a opravuje jednu věc (postoj, oči na míči, dokončení švihu). Ostatní děti mezitím sbírají míčky nebo dělají švihy na sucho mimo dosah.',
 kid:'„Oči na míček až do konce, a pak teprve koukej, kam letí.“'},
{id:'d12',k:'drill',n:'Polož pálku a běž',c:'odpal',t:['mety'],e:2,min:6,kids:2,st:1,gear:['Pálky', 'Obruče', 'Mety'],
 dev:'bezpečné odložení pálky, start po odpalu',
 d:'Dítě udělá švih (s míčem z tee nebo bez), pálku položí do obruče vedle domácí mety a vyrazí na první metu. Pálka, která letí vzduchem, znamená návrat a nový pokus. Trenér stojí bezpečně stranou.',
 kid:'„Pálka si jde lehnout do postýlky, pak teprve utíkáme.“'},
{id:'d13',k:'drill',n:'Proběhni první metu',c:'mety',e:3,min:6,kids:2,st:1,gear:['Mety', 'Kužely'],gn:'kužel 3 m za první metou',
 dev:'běh přes první metu, šlápnutí na metu, zastavení za ní',
 d:'Děti startují od domácí mety a běží přes první metu až ke kuželu za ní. Na metě se nezastavují, jen na ni šlápnou. Za kuželem se otočí doprava a podívají se na trenéra. V hale dej kužel jen 2 m za metu a za něj ke stěně žíněnku, děti u kuželu brzdí.',
 kid:'„První metu probíháme jako cílem, nezastavujeme na ní!“'},
{id:'d14',k:'drill',n:'Banánek kolem met',c:'mety',e:3,min:6,kids:2,st:1,gear:['Mety', 'Kužely'],gn:'kužely na oblouk',
 dev:'obíhání met obloukem, šlapání na vnitřní roh mety',
 d:'Kužely vyznačí oblouk („banánek“) před první metou. Děti běží z domácí mety po oblouku, šlápnou na vnitřní roh první mety a pokračují na druhou. Trenér na metě ukazuje, kam šlápnout.',
 kid:'„Běžíme jako banán, ne do rohu. Šlápni na metu blíž ke hřišti!“'},
{id:'d15',k:'drill',n:'Start na povel',c:'mety',t:['hra'],e:3,min:5,kids:2,st:1,gear:['Mety'],
 dev:'reakce, start z mety a návrat na metu',
 d:'Děti stojí jednou nohou na metě. Trenér volá „Běž!“ (sprint na další metu), „Zpátky!“ (návrat na metu) nebo zvedne ruku (zůstat stát). Povely střídat rychle, aby děti poslouchaly.',
 kid:'„Noha na metě, uši nastražené!“'},
{id:'d16',k:'drill',n:'Kam hodím?',c:'hra',t:['hazeni'],e:2,min:6,kids:3,st:1,gear:['Mety', 'Měkké míčky', 'Rukavice'],
 dev:'herní myšlení, hod na první metu',
 d:'Trenér kutálí míč polaři a nahlas řekne situaci: „Běžec běží na první!“ Polař míč chytí a hodí na první metu, kde stojí spoluhráč nebo trenér. Později trenér situace střídá (domů, na druhou).',
 kid:'„Kdo má míček, myslí rychle: kam ho hodím?“'},
{id:'d17',k:'drill',n:'Připravený polař',c:'chytani',t:['hra'],e:1,min:5,kids:1,st:1,gear:['Rukavice'],
 dev:'postoj polaře, připravenost na míč',
 d:'Děti stojí na svých pozicích v poli. Trenér volá „Připravit!“ a děti zaujmou postoj: nohy od sebe, kolena pokrčená, ruce vpředu, váha na špičkách. Trenér předvede nadhoz na sucho a děti udělají dva malé skoky vpřed („hop-hop“).',
 kid:'„Pilka, kolena, rukavice dolů – a hop-hop!“'},
{id:'d18',k:'drill',n:'Odrazy od zdi',c:'chytani',t:['hazeni'],e:1,min:5,kids:1,st:1,gear:['Měkké míčky', 'Síť nebo plachta'],gn:'tenisák pro každé dítě; potřeba stěna nebo odrazová síť',
 dev:'chytání po odrazu, sledování míče, souhra očí a rukou, samostatné opakování',
 d:'Každé dítě stojí 2–3 m od stěny (v hale) nebo odrazové sítě a hází tenisák spodem proti zdi. Odražený míček chytá oběma rukama, později do rukavice. Počítá, kolikrát za sebou chytí bez upuštění. Pokročilí házejí vrchem, nechají míček jednou odskočit od země nebo chytají jen rukavicí.',
 kid:'„Hoď o zeď, chyť oběma rukama! Kolikrát to dáš za sebou?“'},
{id:'d19',k:'drill',n:'Pohyblivý stojan',c:'odpal',e:1,min:8,kids:1,st:1,gear:['Tee (stojánek)', 'Pálky', 'Helmy', 'Měkké míčky', 'Síť nebo plachta'],gn:'stojan s nastavitelnou výškou',
 dev:'odpal z různých výšek a míst, přizpůsobení švihu, sledování míče',
 d:'Dítě odpaluje z tee do sítě. Po každém odpalu trenér stojan posune: blíž k tělu, dál od těla, výš nebo níž. Dítě si musí najít správný postoj a míček trefit tam, kde zrovna je. Začni velkými změnami, pak jemnějšími. Pálkař vždy v helmě, ostatní za čarou.',
 kid:'„Kde je míček teď? Najdi ho a trefuj!“',
 link:'https://thehittingvault.com/?p=2660',lt:'The Hitting Vault – Moving Tee'},
{id:'d20',k:'drill',n:'Obří míč na tee',c:'odpal',e:1,min:6,kids:1,st:1,gear:['Tee (stojánek)', 'Pálky', 'Helmy', 'Velké měkké míče', 'Měkké míčky'],gn:'velký měkký nebo malý fotbalový míč položený na tee či kužel',
 dev:'první úspěšné odpaly, odvaha švihnout, sledování míče, rovný švih',
 d:'Na tee (nebo kužel) se položí velký měkký míč. Dítě ho švihem shodí co nejdál. Velký cíl znamená jistý zásah, takže se dítě může soustředit na postoj a celý švih. Po několika úspěšných odpalech se míč vymění za menší, až po normální měkký míček.',
 kid:'„Velký míč, velký zásah – a teď zkusíme menší!“'},
{id:'d21',k:'drill',n:'Skoky mezi metami',c:'mety',t:['warm'],e:3,min:5,kids:1,gear:['Mety'],
 dev:'běh po metách ve správném pořadí, koordinace, různé způsoby pohybu, šlápnutí na metu',
 d:'Děti obíhají mety, ale každý úsek jinak: z domácí na první poskoky, z první na druhou snožmo jako žabka, z druhé na třetí bokem jako krab, ze třetí domů sprint. Na každou metu se musí šlápnout. Děti vybíhají po jednom, další startuje, když je předchozí na první metě. Způsoby pohybu se dají střídat (pozpátku, po jedné noze, jako slon).',
 kid:'„Poskoky, žabka, krab a domů sprint! A na každou metu šlápni.“'},
{id:'d22',k:'drill',n:'Aut nebo safe? (venku)',c:'hra',t:['mety'],e:2,min:6,kids:3,st:1,out:1,gear:['Mety', 'Měkké míčky', 'Rukavice', 'Kužely'],gn:'kužely nebo lano na čáry fér',
 dev:'pochopení pravidel: aut, safe, fér a faul; rozhodování, pozornost',
 d:'Trenér ukazuje situace a děti rozhodují. Běžec doběhne na metu dřív než míček do rukavice polaře: všichni ukážou SAFE (ruce do stran). Míček je v rukavici na metě dřív: AUT (pěst nahoru). Pak trenér kutálí nebo odpálí míček a děti hlásí FÉR (míček v poli mezi čarami, skok dopředu) nebo FAUL (mimo čáru, skok dozadu). Děti se střídají v roli běžce a polaře.',
 kid:'„Safe? Ruce do stran! Aut? Pěst nahoru! Fér skok dopředu, faul skok dozadu.“'},
{id:'d26',k:'drill',n:'Aut nebo safe? (hala)',c:'hra',t:['mety'],e:2,min:6,kids:3,st:1,hala:1,gear:['Mety', 'Měkké míčky', 'Rukavice', 'Kužely'],gn:'2 mety, 1 kužel a žíněnka na zabrzdění, měkký míček, 1 rukavice; čáry fér jsou čáry hřiště v hale',
 dev:'pochopení pravidel: aut, safe, fér a faul; rozhodování, pozornost',
 d:'Domácí metu dej do rohu hřiště v hale, první metu 7–8 m od ní po namalované čáře. Čáry hřiště jsou čáry fér. Asi 2 m za první metou kužel na zabrzdění a za ním ke stěně žíněnka. Polař s rukavicí stojí u první mety, trenér 3–4 m od ní. Ostatní děti sedí jako „rozhodčí“ v řadě u stěny mimo dráhu. Běžec vybíhá z domácí mety, trenér ve stejnou chvíli krátce hodí nebo dokutálí míček polaři. Rozhodčí ukážou SAFE (ruce do stran), když byl běžec na metě dřív, nebo AUT (pěst nahoru), když měl polař míček dřív. Pak trenér z domácí mety kutálí míček a děti hlásí FÉR (mezi čarami, skok dopředu) nebo FAUL (za čarou, skok dozadu). Míček se jen kutálí, neodpaluje, aby nelétal do oken a světel. Po každém běhu se vystřídá běžec, polař a jeden rozhodčí.',
 va:'Dvě skupiny: druhá skupina hraje totéž na druhé polovině haly se svým trenérem, každá běží ke své stěně. S jedním trenérem je druhá skupina rozhodčí a po 4 bězích se skupiny vymění.',
 kid:'„Safe? Ruce do stran! Aut? Pěst nahoru! Fér skok dopředu, faul skok dozadu.“'},
{id:'d23',k:'drill',n:'Přenášení míčků bokem',c:'chytani',t:['warm'],e:3,min:6,kids:1,st:1,gear:['Kužely', 'Měkké míčky'],gn:'2 kužely 3–4 m od sebe, u prvního 3–5 míčků; pro závod dvě řady',
 dev:'přesun bokem bez křížení nohou, nízký postoj polaře, sebrání míče oběma rukama, obratnost',
 d:'Dva kužely 3–4 m od sebe, u prvního leží 3–5 míčků. Dítě stojí v postoji polaře, u prvního kuželu sebere míček nízko oběma rukama („krokodýlí tlama“), posunem bokem (nohy se nekříží) ho odnese k druhému kuželu, položí ho a druhým bokem se vrací pro další. Až přenese všechny, nosí je stejně zpátky. Pro starší a šikovnější lze přidat třetí kužel.',
 va:'Závod dvou řad vedle sebe: vyhrává řada, která dřív přenese všechny míčky. Nebo dítě míček u druhého kuželu nepoloží, ale přendá do rukavice a teprve pak položí.',
 kid:'„Krab nosí vajíčka: bokem, nízko a nohy se nekříží!“'},
{id:'d24',k:'drill',n:'Dva kužely',c:'chytani',t:['warm'],e:3,min:6,kids:1,st:1,gear:['Kužely', 'Měkké míčky'],gn:'2 kužely 3–4 m od středu; měkký nebo tenisový míček',
 dev:'přesun bokem, změna směru, chytání po pohybu, hod na trenéra, obratnost',
 d:'Upravený Two Cone Agility Drill pro U7. Dva kužely 3–4 m na každou stranu od středu, trenér stojí 3–4 m před středem s míčkem. Dítě vyrazí ze středu posunem bokem k jednomu kuželu, dotkne se ho a stejně se vrátí doprostřed. Tam chytí míček od trenéra, hodí ho zpět a udělá dřep. Pak totéž k druhému kuželu. 15–20 sekund nebo 2–3 kola na dítě, pak jde na konec řady.',
 va:'Místo posunu bokem lze střídat sprint, běh pozpátku nebo vysoká kolena. Pro starší místo dřepu klik nebo angličák.',
 kid:'„Bokem ke kuželu, ťuk, bokem zpátky – chyť a hoď!“',
 link:'https://www.dugoutcaptain.com/drill/two-cone-agility-drill/',lt:'Dugout Captain – Two Cone Agility Drill'},
{id:'d25',k:'drill',n:'Krokodýlí tlama od trenéra',c:'chytani',e:1,min:6,kids:2,st:1,gear:['Měkké míčky', 'Rukavice'],gn:'koš míčků pro trenéra',
 dev:'chytání přízemních míčů, postoj, souhra obou rukou',
 d:'Děti stojí v řadě vedle sebe s rozestupy 1,5–2 m, trenér stojí 3–4 m před nimi a kutálí míček po zemi postupně každému v řadě. Chytající má rukavici otevřenou u země („spodní čelist“) a druhou ruku nad ní („horní čelist“). Po chycení tlama zaklapne a dítě míček vrátí trenérovi. Postupně ze stoje a z větší dálky.',
 kid:'„Krokodýl má tlamu dole u země, a když míček přijde – ham!“'},
/* --- RUTINY --- */
{id:'r01',k:'routine',n:'Nástup a pozdrav',c:'rutina',slot:'start',min:3,kids:1,gear:[],
 dev:'struktura tréninku, pozornost',
 d:'Děti se postaví do kruhu nebo na čáru. Trenér přivítá každé dítě jménem, řekne jednou větou, co se dnes naučíme, a připomene hlavní pravidlo dne (např. „pálka jen u trenéra“).',kid:'„Ahoj baseballisti! Dnes se naučíme…“'},
{id:'r02',k:'routine',n:'Signály trenéra',c:'rutina',slot:'start',min:2,kids:1,gear:['Píšťalka'],
 dev:'pořádek na hřišti, rychlé ztišení skupiny',
 d:'Na začátku sezony a pak občas připomenout: ruka nahoře = všichni zvednou ruku a ztichnou; píšťalka = míče na zem a stát; „ke mně“ = přiběhnout do kruhu. Nacvičit jako hru na rychlost.',kid:'„Kdo zvedne ruku nejrychleji?“'},
{id:'r03',k:'routine',n:'Rozcvička zvířátka',c:'rutina',slot:'start',t:['warm'],min:4,kids:1,gear:['Kužely'],gn:'dráha 10–15 m',
 dev:'dynamické rozhýbání, koordinace',
 d:'Děti přecházejí po dráze 10–15 m a cestou mění zvířátka: čáp (vysoká kolena), žabka (skoky snožmo), medvěd (po čtyřech), krab (bokem), zajíc (poskoky), plameňák (stoj na jedné noze 3 vteřiny).',kid:'„A teď jsme… žabky!“'},
{id:'r04',k:'routine',n:'Pití a krátké zhodnocení',c:'rutina',slot:'drink',min:3,kids:1,gear:['Lahve s pitím'],
 dev:'odpočinek, pitný režim',
 d:'Všichni si dojdou pro lahev, posadí se a napijí. Trenér pochválí 2–3 konkrétní věci, které se povedly, a řekne, co následuje.',kid:'„Napít, nadechnout a jdeme dál!“'},
{id:'r05',k:'routine',n:'Rotace stanovišť',c:'rutina',slot:'info',min:1,kids:1,gear:['Píšťalka'],
 dev:'plynulý přesun skupin bez prostojů',
 d:'Na písknutí děti odloží pomůcky, skupina se seřadí do vláčku za trenérem a přejde na další stanoviště po směru hodinových ručiček. Trenér zůstává u svého stanoviště a novou skupinu přivítá.',kid:'„Vláček jede na další stanici!“'},
{id:'r06',k:'routine',n:'Závěrečný kruh a pokřik',c:'rutina',slot:'end',min:4,kids:1,gear:[],
 dev:'zpětná vazba, týmovost',
 d:'Děti v kruhu. Trenér se zeptá: „Co se ti dnes povedlo?“ a nechá odpovědět 3–4 děti. Ocení snahu, ne jen výsledek. Všichni dají ruce doprostřed a zakřičí týmový pokřik.',kid:'„Ruce doprostřed: Eagles!“'},
{id:'r07',k:'routine',n:'Protažení na závěr',c:'rutina',slot:'end',min:3,kids:1,gear:[],
 dev:'zklidnění po tréninku',
 d:'Pomalé protažení vsedě a ve stoje: „sahám na špičky“, „kočička a kráva“ (kulatá a prohnutá záda), kroužky rameny, „strom“ (stoj na jedné noze s rukama nahoře).',kid:'„Teď jsme líní lenochodi.“'},
{id:'r08',k:'routine',n:'Úklid jako závod',c:'rutina',slot:'end',min:3,kids:1,gear:['Tašky na pomůcky'],
 dev:'samostatnost, péče o vybavení',
 d:'Každá skupina dostane úkol (míčky, kužely, pálky do tašky, mety). Trenér odpočítává čas a všichni se snaží překonat rekord z minula.',kid:'„Kdo uklidí svoje dřív? Tři, dva, jedna, teď!“'},
{id:'r09',k:'routine',n:'Kontrola rukavic',c:'rutina',slot:'start',t:['chytani'],min:2,kids:1,gear:['Rukavice'],
 dev:'správná ruka, otevírání rukavice',
 d:'Každé dítě si nasadí rukavici, ukáže, že je na správné ruce (na ruce, kterou neházíme), a třikrát ji „otevře a zavře“ jako tlamu. Trenér zkontroluje zapnutí a velikost.',kid:'„Rukavice zívá: otevřít, zavřít!“'}
,
{id:'r10',k:'routine',n:'Bezpečná zóna pálkaře',c:'rutina',slot:'start',t:['odpal'],min:2,kids:1,gear:['Pálky', 'Helmy', 'Obruče', 'Kužely'],gn:'kužely na kruh kolem domácí mety a čáru pro čekající',
 dev:'bezpečnost na hřišti, pravidla kolem pálky, pořádek při odpalech',
 d:'Na začátku tréninku s odpalem se ukážou a nacvičí tři pravidla: 1) kolem domácí mety je kruh pálkaře, dovnitř smí jen pálkař a trenér; 2) čekající stojí za čarou, pálka se bere do ruky jen na povel trenéra; 3) po švihu jde pálka do obruče, nikdy se neháže. Bez helmy se nepálí. Trenér pravidla nechá zopakovat a pak to děti jednou vyzkouší na sucho.',
 kid:'„V kruhu jen pálkař. Pálka jen na povel. Po švihu pálka do postýlky. Helma vždycky!“'},
{id:'r11',k:'routine',n:'Hledání pokladu',c:'rutina',slot:'end',min:3,kids:1,gear:['Měkké míčky', 'Kbelíky'],
 dev:'úklid po tréninku, spolupráce, počítání',
 d:'Na konci tréninku jsou míčky rozházené po hřišti a v trávě – to je ukrytý poklad. Děti je hledají a nosí do kbelíku, každé smí nést jen jeden míček najednou. U kbelíku se nahlas počítá, kolik pokladu už je doma. Trenér řekne, kolik míčků bylo, a když chybí, hledá se dál. Nejlepší hledač může nést kbelík do tašky.',
 kid:'„Kdo najde nejvíc pokladu? Jeden míček, jedna cesta – a počítáme!“'},
/* --- DOVEDNOSTNÍ RUTINY (progrese pro děti do U8) --- */
{id:'s01',k:'seq',n:'Házecí progrese',c:'hazeni',e:2,min:10,kids:2,st:1,gear:['Měkké míčky', 'Rukavice'],gn:'míček pro dvojici',
 dev:'celý pohyb hodu po částech: úchop, „ukaž psovi míček“, mířit rukavicí, krok, dotažení',
 d:'Dvojice stojí proti sobě 5–7 m (začátečníci blíž). Každý krok má zhruba 10–15 hodů, trenér chodí mezi dvojicemi a opravuje vždy jen jednu věc. Rutina se opakuje na každém tréninku, děti ji brzy zvládnou samy.',
 steps:[{n:'Úchop a „ukaž psovi míček“',min:1,d:'Bez hodu: rozdělit ruce, házecí ruka jde dozadu, míček kouká ven od těla („pejsek za tebou ho vidí“). Rukavice míří na kamaráda.'},
  {n:'Z kolena',min:2,d:'Koleno házecí strany na zemi, druhá noha vpředu. Hod jen z trupu a paže, ruka dotáhne ke kolenu.'},
  {n:'Čelem, z místa',min:2,d:'Stoj čelem, nohy na místě. Rozdělit ruce, kroužek paží, mířit, hod, ruka dotáhne až ke kapse na opačné straně.'},
  {n:'„Fotbalový kop“',min:2,d:'Krok nohou opačnou k házející ruce směrem k cíli a hod. Zadní noha se po hodu přetočí dopředu jako po kopu do míče.'},
  {n:'„Zhoupni a pal“',min:3,d:'Bokem k cíli, zhoupnout váhu na zadní nohu a zpět dopředu, z pohybu hod. Na konci obě dvojice o krok dál od sebe.'}],
 kid:'„Ukaž psovi míček, rukavicí miř, krok – a hoď!“',link:'https://www.baseball.bc.ca/uploads/files/8U%20Practice%20Plans%20FINAL%20DOC%202019(1).pdf',lt:'Baseball BC – 8U Practice Plans (PDF)'},
{id:'s02',k:'seq',n:'Chytací progrese',c:'chytani',e:2,min:8,kids:2,st:1,gear:['Měkké míčky', 'Rukavice'],
 dev:'chytání do rukavice z různých směrů, pohyb k míči, komunikace',
 d:'Dvojice nebo trenér proti řadě dětí, 4–6 m. Hody jsou měkké a pomalé, s každým krokem trochu rychlejší. Vždy chytit, zavřít rukavici a přikrýt druhou rukou, míč přitáhnout ke středu těla.',
 steps:[{n:'Z místa na obě strany',min:2,d:'Hody na rukavicovou i druhou stranu těla, nad i pod pasem. Palečky nahoru u vysokých, malíčky dolů u nízkých.'},
  {n:'Pohyb do strany a dopředu',min:2,d:'Hod trochu vedle, dítě se k míči posune bokem nebo vyběhne dopředu, nečeká na místě.'},
  {n:'Pohyb i dozadu',min:2,d:'Míč nad hlavu: otočit se a běžet, necouvat pozpátku.'},
  {n:'Volání „Můj!“',min:2,d:'Dvě děti vedle sebe, míč mezi ně. Chytá jen ten, kdo nahlas zavolá „Můj!“, druhý uhne.'}],
 kid:'„Připrav se, koukej, běž k míči, chyť a přikryj!“',link:'https://www.baseball.bc.ca/uploads/files/8U%20Practice%20Plans%20FINAL%20DOC%202019(1).pdf',lt:'Baseball BC – 8U Practice Plans (PDF)'},
{id:'s03',k:'seq',n:'Pět kroků polaře',c:'chytani',t:['hazeni'],e:2,min:8,kids:1,st:1,gear:['Měkké míčky', 'Rukavice', 'Mety'],gn:'meta jako cíl hodu',
 dev:'celý postup u přízemního míče od přípravy po hod',
 d:'Trenér kutálí míč dítěti, které projde všech pět kroků. Nejdřív pomalu na povely trenéra, pak plynule. Řada max. 3 dětí, ostatní mezitím dělají kroky „na sucho“.',
 steps:[{n:'Plížicí kroky',min:1,d:'Při nadhozu dva malé kroky k pálkaři: nejdřív noha házecí strany, pak rukavicová.'},
  {n:'Sednout na židli',min:1,d:'Pokrčit kolena jako při sedání na židli a zůstat těsně nad ní, rukavice se dotkne země.'},
  {n:'Rukavice vpředu',min:2,d:'Ruce před tělem, dlaň rukavice k pálkaři u země, druhá ruka nad ní: krokodýlí tlama.'},
  {n:'Přitáhnout do bříška',min:2,d:'Chytit vpředu, tlama zaklapne, míč přitáhnout do pupíku a vzít ho do házecí ruky.'},
  {n:'Krok a hod',min:2,d:'Krok házecí nohou, pak rukavicovou k cíli, rameno míří na metu, hod.'}],
 kid:'„Plíž, sedni, tlama, do bříška – a hoď!“',link:'https://www.littleleague.org/?p=11187',lt:'Little League – Five Steps of Fielding'},
{id:'s04',k:'seq',n:'Přízemní míče v řadě',c:'chytani',t:['hazeni'],e:2,min:7,kids:2,st:1,gear:['Měkké míčky', 'Rukavice', 'Mety'],
 dev:'chytání přízemních míčů, přesun bokem, hod na první metu',
 d:'Děti v řadě (max. 3), trenér kutálí nebo lehce odpaluje přízemní míče (v hale jen kutálí). Po chycení hod na trenéra nebo na metu a zařazení na konec řady.',
 steps:[{n:'Přímo na dítě',min:2,d:'Míč přímo na hráče, důraz na krokodýlí tlamu a míč před tělem.'},
  {n:'Vlevo a vpravo',min:2,d:'Míč 1–2 kroky do strany, dítě se posune bokem a postaví se před míč.'},
  {n:'Hod na první metu',min:3,d:'Po chycení krok a hod na trenéra stojícího na první metě. Trenér předvádí natažení na metě.'}],
 kid:'„Postav se míčku do cesty, chyť a hoď na první!“',link:'https://www.baseball.bc.ca/uploads/files/8U%20Practice%20Plans%20FINAL%20DOC%202019(1).pdf',lt:'Baseball BC – 8U Practice Plans (PDF)'},
{id:'s05',k:'seq',n:'Vysoké míče od jednoduchých',c:'chytani',e:2,min:7,kids:1,st:1,gear:['Pytlíky s fazolemi', 'Měkké míčky', 'Rukavice'],gn:'pytlíky jen na první krok, stačí i měkké míčky',
 dev:'odhad letu míče, chytání nad hlavou, pohyb vpřed a vzad',
 d:'Trenér z krátké vzdálenosti vyhazuje měkké míčky nebo pytlíky. Postupně přidává výšku a pohyb.',
 steps:[{n:'Holé ruce',min:2,d:'Pytlík nebo měkký míček, chytání oběma rukama před obličejem, na rukavicové i druhé straně.'},
  {n:'S rukavicí',min:2,d:'Stejně, ale do rukavice. Palečky u sebe, míč chytat nad čelem.'},
  {n:'Dopředu a dozadu',min:2,d:'Míč před dítě i za něj. Dozadu otočit a běžet, ne couvat.'},
  {n:'Dva na jeden míč',min:1,d:'Dvě děti, jeden míč, kdo volá „Můj!“, ten chytá.'}],
 kid:'„Míček nad čelo, palečky k sobě, chyť a přikryj!“',link:'https://www.baseball.bc.ca/uploads/files/8U%20Practice%20Plans%20FINAL%20DOC%202019(1).pdf',lt:'Baseball BC – 8U Practice Plans (PDF)'},
{id:'s06',k:'seq',n:'Pálkařská progrese',c:'odpal',e:1,min:10,kids:1,st:1,gear:['Pálky', 'Tee (stojánek)', 'Helmy', 'Měkké míčky', 'Síť nebo plachta'],
 dev:'postoj, nápřah, rovný švih, sledování míče, načasování',
 d:'Po krocích od švihu bez míče k pohyblivému míči. Pálkař vždy v helmě, ostatní stojí za vyznačenou čarou. Na tee lze dát na míček tečku, na kterou se dítě dívá až do kontaktu.',
 steps:[{n:'Švihy na sucho',min:2,d:'Nohy, ruce, nápřah (síla do zadní nohy), švih, dokončení. Trenér opravuje polohy.'},
  {n:'Z tee',min:3,d:'Rovný švih a vyvážené zakončení. Zadní noha „rozmáčkne brouka“, oči na tečce na míčku.'},
  {n:'Nahoz ze strany',min:3,d:'Trenér klečí bokem a pomalu nahazuje spodem měkké míčky. Stejná technika jako u tee.'},
  {n:'Nahoz zepředu',min:2,d:'Trenér na koleni 5–6 m před pálkařem za ochrannou sítí, pomalý nahoz spodem.'}],
 kid:'„Nápřah, oči na míček, rozmáčkni brouka!“',link:'https://www.littleleague.org/university/articles/hitting-drill-progression/',lt:'Little League – Hitting Drill Progression'},
{id:'s07',k:'seq',n:'Běh po metách krok za krokem (venku)',c:'mety',e:3,min:8,kids:2,st:1,out:1,gear:['Mety', 'Kužely'],
 dev:'probíhání první mety, oblouk, zastavení na metě, start po odpalu',
 d:'Děti startují po jednom z domácí mety, další vybíhá, když je předchozí v polovině. Trenér stojí u mety a ukazuje.',
 steps:[{n:'Přes první metu',min:2,d:'Proběhnout první metu až ke kuželu za ní, na metě nezastavovat.'},
  {n:'Banánek kolem první',min:2,d:'Oblouk před první metou, šlápnout na vnitřní roh a pokračovat na druhou.'},
  {n:'Zastavit na druhé a třetí',min:2,d:'Na druhé a třetí metě se zastavuje a zůstává na ní nohou.'},
  {n:'Start po odpalu',min:2,d:'Dítě stojí na první metě, trenér odpálí nebo hodí míč: start hned po kontaktu.'}],
 kid:'„První probíháme, druhou a třetí držíme!“',link:'https://www.baseball.bc.ca/uploads/files/8U%20Practice%20Plans%20FINAL%20DOC%202019(1).pdf',lt:'Baseball BC – 8U Practice Plans (PDF)'},
{id:'s10',k:'seq',n:'Běh po metách krok za krokem (hala, 2 skupiny)',c:'mety',e:3,min:8,kids:4,st:1,hala:1,gear:['Mety', 'Kužely', 'Měkké míčky'],gn:'2 sady met (8 met), 4 kužely, 2 žíněnky ke stěně, měkký míček a tee nebo jen míček',
 dev:'probíhání první mety a bezpečné zabrzdění, oblouk, zastavení na metě, start na signál',
 d:'Tělocvičnu rozděl na dvě poloviny. V každé postav čtverec met o straně 6–7 m rovnoběžně se stěnami. Natoč ho tak, aby se za první metou běželo ke stěně, ne doprostřed haly k druhé skupině. Asi 2 m za první metou dej kužel na zabrzdění a za něj ke stěně žíněnku. Mety musí být ploché a neklouzat. Každá skupina má svůj čtverec a svého trenéra u první mety, obě běhají stejným směrem a dělají stejný krok. Další dítě vybíhá, když předchozí šlápne na první metu, takže na čtverci jsou nejvýš 2–3 děti.',
 va:'Jeden trenér: stoupne si mezi čtverce a dává signál oběma skupinám. Z každé vybíhá jedno dítě naráz a z dvojic je malý závod. Pro šikovnější štafeta skupin: kdo oběhne čtverec, plácne dalšího v řadě, vyhrává skupina, která se vystřídá dřív.',
 steps:[{n:'Přes první metu',min:2,d:'Proběhnout první metu a zabrzdit u kuželu („letadlo přistává“), ne až u stěny.'},
  {n:'Banánek kolem první',min:2,d:'Kužel stojí asi 1 m vně čáry před první metou. Oběhnout ho obloukem, šlápnout na vnitřní roh mety a běžet na druhou.'},
  {n:'Zastavit na druhé a třetí',min:2,d:'„Zmrzni“ s nohou na metě, trenér zkontroluje a pustí dál.'},
  {n:'Start po odpalu',min:2,d:'Dítě stojí na první metě. Trenér odpálí měkký míček z tee do žíněnky nebo plácne míčkem o zem a dítě vybíhá na zvuk.'}],
 kid:'„První probíháme a brzdíme u kuželu, druhou a třetí držíme!“'},
{id:'s08',k:'seq',n:'Rozcvička hráče',c:'warm',e:2,min:6,kids:1,gear:['Kužely'],gn:'dráha 10–15 m',
 dev:'dynamické rozehřátí nohou, trupu a paží před házením',
 d:'Děti v řadě přecházejí dráhu tam a zpět, každý cvik jednou dráhou. Na konci kroužení pažemi a „objetí“.',
 steps:[{n:'Vysoká kolena',min:1,d:'Kolena co nejvýš, ruce pracují.'},
  {n:'Zakopávání',min:1,d:'Paty k zadku.'},
  {n:'Posunné kroky',min:1,d:'Bokem, nohy se nekříží, cestou zpět druhým bokem.'},
  {n:'Rotace trupu',min:1,d:'Ruce v bok, otáčení do stran při chůzi.'},
  {n:'Krátké sprinty',min:1,d:'Z polovičního dřepu sprint 10 m.'},
  {n:'Paže a „objetí“',min:1,d:'Kroužení pažemi dopředu a dozadu, pak objímání sebe sama.'}],
 kid:'„Kolena až k bradě!“',link:'https://www.baseball.bc.ca/uploads/files/8U%20Practice%20Plans%20FINAL%20DOC%202019(1).pdf',lt:'Baseball BC – 8U Practice Plans (PDF)'},
{id:'s09',k:'seq',n:'Atletická abeceda',c:'warm',t:['mety'],e:2,min:8,kids:1,gear:['Kužely'],gn:'dráha 10–15 m',
 dev:'technika běhu, odraz, koordinace nohou a paží, rytmus',
 d:'Děti stojí v zástupech na začátku dráhy (10–15 m, pro U7 spíš kratší). Každý cvik jednou dráhou, zpět se vrací chůzí po straně. Další dítě vybíhá, když je předchozí ve třetině. Trenér cvik vždy nejdřív předvede a hlídá hlavně vzpřímený trup a práci paží, ne rychlost.',
 steps:[{n:'Liftink',min:1,d:'Drobné rychlé krůčky přes špičky, kolena jen nízko, paže pracují v rytmu.'},
  {n:'Skipink',min:1,d:'Vysoká kolena do pravého úhlu, odraz ze špičky, trup vzpřímený.'},
  {n:'Zakopávání',min:1,d:'Paty k zadku, kolena míří dolů, malé krůčky dopředu.'},
  {n:'Předkopávání',min:1,d:'Napnutá noha vykopává dopředu, došlap na špičku. Pro nejmenší jako pochod „vojáčka“.'},
  {n:'Cval stranou',min:1,d:'Bokem, nohy se nepřekříží, paže do upažení. Tam jedním bokem, zpět druhým.'},
  {n:'Odpichy',min:1,d:'Dlouhé odrazy ze špičky, koleno švihové nohy jde vysoko dopředu. „Přeskakuj kaluže.“'},
  {n:'Poskoky se švihem paží',min:1,d:'Skipink s poskokem, paže se švihají vysoko nad hlavu.'},
  {n:'Rovinka',min:1,d:'Na závěr volný rychlý výběh dráhy, uvolněně, bez křečí.'}],
 kid:'„Hlava nahoře, ruce běží s námi!“'}

];
/* Věková kategorie: návrh pro každou položku. Jen U7 = složitější pravidla, přesnější hod nebo chytání, hra s tagováním. Ostatní se hodí pro U6 i U7. Trenéři to můžou v Knihovně přepsat (kolekce „ages“). */
const AGES=['U6','U7'],U7_ONLY=['g44','g49','d26','s10','g03','g06','g14','g18','g20','g28','g29','g30','d08','d14','d16','s01','s03','s04','s07','g34','g38','g39','g40','g41','d22'];
A.forEach(a=>{a.ag=U7_ONLY.includes(a.id)?['U7']:['U6','U7']});

/* ===== Animace: hřiště shora (děti = tečky), technika = postava z boku ===== */
const TAU=Math.PI*2;
const ez=u=>u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;
function kfAt(p,t,lin){if(!p||!p.length)return[0,0,0];if(t<=p[0][0])return p[0].slice(1);
 for(let i=1;i<p.length;i++){const b=p[i];if(t<=b[0]){const a=p[i-1],r=(t-a[0])/((b[0]-a[0])||1),u=lin?r:ez(r);return a.slice(1).map((v,j)=>v+(b[j+1]-v)*u)}}
 return p[p.length-1].slice(1)}
/* bloudění po ploše (uzavřená smyčka) */
const Wd=(cx,cy,rx,ry,a,b,ph)=>t=>[cx+rx*Math.sin(TAU*a*t+ph),cy+ry*Math.sin(TAU*b*t+ph*1.7+.6),0];
/* let míče: [t0,t1,x0,y0,x1,y1,výška] */
function fly(segs){const p=[];segs.forEach(([t0,t1,x0,y0,x1,y1,h])=>{for(let i=0;i<=8;i++){const u=i/8;p.push([t0+(t1-t0)*u,x0+(x1-x0)*u,y0+(y1-y0)*u,(h||0)*4*u*(1-u)])}});
 if(p[0][0]>0)p.unshift([0].concat(p[p.length-1].slice(1)));if(p[p.length-1][0]<1)p.push([1].concat(p[p.length-1].slice(1)));return p}
const pth=a=>a.map(q=>q.length===3?q.concat([0]):q);
const HM=[50,56],B1=[72,34],B2=[50,12],B3=[28,34];
function around(t0,t1,stop){const d=(t1-t0)/4,p=[[0,...HM],[t0,...HM],[t0+d,...B1],[t0+2*d,...B2]];if(stop!==2){p.push([t0+3*d,...B3],[t1,...HM])}p.push([1,...p[p.length-1].slice(1)]);return pth(p)}
const K_=(f,o)=>Object.assign({t:'k',f},o||{});
const KP=(p,o)=>Object.assign({t:'k',p:pth(p)},o||{});
const BALL=(segs,o)=>Object.assign({t:'b',p:fly(segs),lin:1},o||{});
const ring=(cx,cy,r,n,ph)=>Array.from({length:n},(_,i)=>[cx+r*Math.cos(TAU*i/n+(ph||0)),cy+r*Math.sin(TAU*i/n+(ph||0))]);

/* postava z boku, tvář doprava; úhly od svislice dolů, kladné = dopředu */
const FP={x:40,y:39,lean:0,ls:15,le:-15,rs:-10,re:-15,lh:5,lk:0,rh:-5,rk:0,bat:-999,glove:1,ball:0};
const pz=o=>Object.assign({},FP,o);
function fig(o){const r=d=>d*Math.PI/180,pt=(x,y,a,l)=>[x+l*Math.sin(r(a)),y+l*Math.cos(r(a))];
 const hip=[o.x,o.y],neck=[o.x+14*Math.sin(r(o.lean)),o.y-14*Math.cos(r(o.lean))],head=[neck[0]+4.6*Math.sin(r(o.lean)),neck[1]-4.6*Math.cos(r(o.lean))];
 const le=pt(neck[0],neck[1],o.ls,8),lh=pt(le[0],le[1],o.ls+o.le,8),re=pt(neck[0],neck[1],o.rs,8),rh=pt(re[0],re[1],o.rs+o.re,8);
 const lk=pt(hip[0],hip[1],o.lh,9.5),lf=pt(lk[0],lk[1],o.lh+o.lk,9.5),rk=pt(hip[0],hip[1],o.rh,9.5),rf=pt(rk[0],rk[1],o.rh+o.rk,9.5);
 const be=o.bat>-900?pt(rh[0],rh[1],o.bat,13):null;return{hip,neck,head,le,lh,re,rh,lk,lf,rk,rf,be}}
function poseAt(ps,t){if(t<=ps[0][0])return ps[0][1];for(let i=1;i<ps.length;i++){if(t<=ps[i][0]){const a=ps[i-1],b=ps[i],u=ez((t-a[0])/((b[0]-a[0])||1)),o={};
 Object.keys(b[1]).forEach(k=>{const x=a[1][k],y=b[1][k];o[k]=(x<=-900||y<=-900)?(u<.5?x:y):x+(y-x)*u});return o}}return ps[ps.length-1][1]}
const loopP=ps=>ps.concat([[1,ps[0][1]]]);

/* opakované pózy */
const STAND=pz({});
const THR={
 ready:pz({ls:60,le:80,rs:60,re:80,ball:1}),
 back:pz({lean:-5,ls:95,le:0,rs:-115,re:-35,lh:25,lk:-5,rh:-15,rk:5,ball:1}),
 up:pz({lean:5,ls:70,le:20,rs:-190,re:-15,lh:25,lk:-8,rh:-20,rk:10,ball:1}),
 rel:pz({lean:22,ls:25,le:40,rs:-262,re:0,lh:22,lk:-15,rh:-38,rk:30,ball:0}),
 fin:pz({lean:35,ls:-10,le:60,rs:-335,re:0,lh:20,lk:-20,rh:-52,rk:45,ball:0})};
const BAT={
 st:pz({y:41,lean:5,lh:22,lk:-16,rh:-22,rk:16,ls:-20,le:-150,rs:-30,re:-140,bat:-165,glove:0}),
 load:pz({y:41,lean:-2,lh:18,lk:-10,rh:-28,rk:20,ls:-35,le:-140,rs:-45,re:-130,bat:-150,glove:0}),
 hit:pz({y:41,lean:6,lh:26,lk:0,rh:-14,rk:32,ls:72,le:-12,rs:70,re:-10,bat:-270,glove:0}),
 fin:pz({y:41,lean:4,lh:24,lk:0,rh:-10,rk:40,ls:120,le:-40,rs:125,re:-45,bat:-330,glove:0})};
const READY=pz({y:43,lean:35,lh:50,lk:-60,rh:22,rk:-52,ls:32,le:10,rs:36,re:5});
const KNEEL={x:40,y:48.5,lh:90,lk:-90,rh:0,rk:-90};

/* scény: s = kulisy, a = aktéři (k dítě, k2 druhý tým, x honič, c trenér, b míč), cap = popisky, fig = postava */
const AN={
g01:{d:6,s:[['dash',50,3,50,59],['txt',22,7,'naše zahrádka'],['txt',78,7,'soupeř']],cap:[[0,'Seber míček a vrchním hodem přes čáru']],a:[
 K_(Wd(25,18,8,5,1,2,0)),K_(Wd(20,42,7,6,2,1,1)),K_(Wd(35,30,6,8,1,1,2)),
 K_(Wd(75,20,8,6,2,1,3),{t:'k2'}),K_(Wd(80,42,6,7,1,2,1),{t:'k2'}),K_(Wd(66,32,6,6,1,1,4),{t:'k2'}),
 BALL([[.05,.28,30,22,72,30,14],[.55,.78,72,30,30,22,14]]),BALL([[.3,.52,70,44,28,38,14],[.8,1,30,38,70,44,12]]),BALL([[.18,.4,22,40,78,18,14],[.68,.9,78,18,22,40,14]])]},
g02:{d:5,s:[['dash',16,4,16,58],['bucket',42,18],['txt',42,13,'1'],['hoop',62,40,5],['txt',62,31,'2'],['bucket',84,26],['txt',84,21,'3']],cap:[[0,'Hoď do truhly, vzdálenější = víc zlaťáků']],a:[
 KP([[0,12,31],[.33,12,31],[.36,6,40],[.66,6,40],[.7,12,31],[1,12,31]]),KP([[0,6,40],[.33,6,40],[.36,12,31],[.66,12,31],[.7,6,22],[1,6,22]]),KP([[0,6,22],[.66,6,22],[.7,12,31],[1,12,31]]),
 BALL([[.05,.28,13,30,42,18,10],[.38,.6,13,30,62,40,12],[.72,.95,13,30,84,26,16]])]},
g03:{d:6,s:[['bucket',84,20],['bucket',84,44]],cap:[[0,'Míček putuje řadou až do kbelíku']],a:[
 ...[14,30,46,62].map(x=>KP([[0,x,20]])),...[14,30,46,62].map(x=>KP([[0,x,44]],{t:'k2'})),
 BALL([[0,.2,14,20,30,20,6],[.22,.42,30,20,46,20,6],[.44,.64,46,20,62,20,6],[.66,.86,62,20,84,20,7]]),
 BALL([[.05,.27,14,44,30,44,6],[.3,.5,30,44,46,44,6],[.52,.72,46,44,62,44,6],[.75,.95,62,44,84,44,7]])]},
g04:{d:5,s:[['dash',12,4,12,58],['cone',52,18],['cone',66,32],['cone',80,46],['txt',30,58,'krok + dotažení = platný hod']],cap:[[0,'Hoď co nejdál a překonej svůj kužel']],a:[
 KP([[0,10,18]]),KP([[0,10,32]]),KP([[0,10,46]]),
 BALL([[.05,.3,11,18,56,18,16],[.35,.62,11,32,70,32,18],[.68,.95,11,46,84,46,20]])]},
g46:{d:6,s:[['line',90,4,90,58],['zone',87,40,6,10,'1'],['zone',87,24,6,10,'2'],['zone',87,8,6,10,'3'],['dash',22,4,22,58],['txt',50,58,'krok + dotažení = platný hod']],cap:[[0,'Trefuj terče na stěně, nahoře je víc bodů']],a:[
 KP([[0,18,18]]),KP([[0,18,32]]),KP([[0,18,46]]),
 BALL([[.05,.3,19,46,88,45,10],[.35,.62,19,32,88,29,12],[.68,.95,19,18,88,13,14]])]},
g05:{d:6,s:[['ring',50,31,22]],cap:[[0,'Vybij trenéra a nahlas řekni svoje body']],a:[
 {t:'c',f:Wd(50,31,6,4,1,2,0)},...ring(50,31,22,7).map(([x,y])=>KP([[0,x,y]])),
 BALL([[.05,.25,72,31,52,32,6],[.35,.55,39,50,48,30,6],[.65,.85,32,18,50,30,6]]),BALL([[.2,.4,61,50,51,33,6],[.5,.7,58,10,49,30,6],[.8,1,30,36,51,32,6]])]},
g06:{d:6,s:[['ring',50,31,17],['txt',50,32,'hrnec']],cap:[[0,'Míček pálí – rychle dál!']],a:[
 ...ring(50,31,17,6,-Math.PI/2).map(([x,y])=>KP([[0,x,y]])),
 BALL(ring(50,31,17,6,-Math.PI/2).map((p,i,arr)=>{const q=arr[(i+1)%6];return[i/6,(i+1)/6-.02,p[0],p[1],q[0],q[1],4]}))]},
g07:{d:6,s:[['cone',30,24],['cone',30,38]],cap:[[0,'Krokodýlí tlama: rukavice dole, druhá ruka nahoře'],[.5,'Chycené vajíčko zpět trenérovi, na konec řady']],a:[
 {t:'c',p:pth([[0,82,31]])},KP([[0,30,31],[.55,30,31],[.65,10,31],[1,10,31]]),KP([[0,22,31],[.6,22,31],[.7,30,31],[1,30,31]]),KP([[0,15,31],[.6,15,31],[.7,22,31],[1,22,31]]),
 BALL([[.05,.38,80,31,31,31,0],[.45,.62,31,31,80,31,8]])]},
g08:{d:6,cap:[[0,'Balónek padá pomalu – postav se pod něj'],[.55,'Varianta Můj!: chytá ten, kdo zavolá']],a:[
 {t:'c',p:pth([[0,50,50]])},KP([[0,40,22],[.25,48,22],[.5,48,22],[.6,40,22],[1,40,22]]),KP([[0,60,22],[.55,60,22],[.8,53,22],[1,60,22]],{t:'k2'}),
 BALL([[0,.4,50,48,48,22,30],[.5,.92,48,22,53,22,26]])]},
g09:{d:3,cap:[[0,'Vyhoď, chyť do rukavice a přikryj']],a:[
 ...[[25,31,0],[50,31,.3],[75,31,.6]].flatMap(([x,y,o])=>[KP([[0,x,y]]),BALL([[o*.5,o*.5+.6,x+1,y,x+1,y,22]])])]},
g10:{d:6,s:[['zone',8,30,84,14,'1 bod'],['zone',8,14,84,16,'3 body'],['zone',38,2,24,12,'5']],cap:[[0,'Tři odpaly z tee, body za zónu']],a:[
 KP([[0,46,55]]),{t:'swing',x:47,y:55,at:[[.05,.12],[.38,.45],[.71,.78]]},
 BALL([[.1,.32,50,54,25,37,10],[.43,.65,50,54,70,22,14],[.76,.98,50,54,50,8,18]])]},
g11:{d:4,cap:[[0,'Nudle místo pálky, oči na balónku']],a:[
 {t:'c',p:pth([[0,72,30]])},KP([[0,46,32]]),{t:'swing',x:47,y:32,at:[[.48,.58]]},
 BALL([[0,.5,70,30,50,30,10],[.55,.95,50,30,20,10,16]])]},
g12:{d:6,s:[['diamond'],['hoop',42,58,3]],cap:[[0,'Odpal, pálku do obruče, běž na první']],a:[
 KP([[0,47,56],[.15,47,56],[.25,42,58],[.3,44,56],[.6,72,34],[1,72,34]]),{t:'swing',x:48,y:56,at:[[.04,.12]]},
 KP([[0,56,26],[.3,56,26],[.4,60,24],[1,60,24]],{t:'k2'}),KP([[0,74,30],[.5,73,32],[1,74,30]],{t:'k2'}),
 BALL([[.1,.32,50,55,60,24,8],[.42,.58,60,24,73,32,6]])]},
g13:{d:6,s:[['diamond']],cap:[[0,'Šlápni na každou metu! První, druhá, třetí, domů']],a:[KP(around(0,.9)),KP(around(.06,.96),{t:'k2'})]},
g14:{d:5,s:[['base',18,31],['base',82,31]],cap:[[0,'Polaři si přihrávají a tečují běžce']],a:[
 KP([[0,18,31],[.45,40,31],[.55,40,31],[1,18,31]],{t:'k2'}),KP([[0,82,31],[.3,62,31],[.6,72,31],[1,82,31]],{t:'k2'}),
 KP([[0,50,31],[.2,40,33],[.4,58,30],[.6,46,32],[.8,70,31],[1,50,31]]),
 BALL([[.05,.22,19,31,62,31,8],[.32,.5,62,31,40,31,8],[.6,.8,40,31,72,31,8]])]},
g15:{d:7,s:[['diamond']],cap:[[0,'Zelená! Auta jezdí'],[.4,'Parkovat u mety 1!'],[.75,'Garáž! Couvat domů']],a:[
 ...[0,1,2,3].map(i=>K_(t=>{const w=Wd(48,34,16,12,1+i%2,2-i%2,i*1.4)(t*2.5);if(t<.4)return w;if(t<.75){const u=Math.min(1,(t-.4)/.12);return[w[0]+(72-i*4-w[0])*u,w[1]+(34+i*3-w[1])*u,0]}const u=Math.min(1,(t-.75)/.18),s=[72-i*4,34+i*3];return[s[0]+(50+i*2-s[0])*u,s[1]+(56-s[1])*u,0]}))]},
g16:{d:6,cap:[[0,'Běhej volně…'],[.5,'SOCHA! Postoj polaře']],a:[
 ...[0,1,2,3,4].map(i=>K_(t=>Wd(50,31,30,18,1,2,i*1.3)(Math.min(t,.5)*2)))]},
g50:{d:7,cap:[[0,'Atomy běhají…'],[.5,'„Molekula tři!“ – po třech a postoj polaře']],a:[
 ...[0,1,2,3,4,5].map(i=>{const W=Wd(50,31,32,18,1,2,i*1.1),c=[[32,30],[68,30]][i%2],o=[[0,-5],[-5,4],[5,4]][Math.floor(i/2)];return K_(t=>{const w=W(Math.min(t,.45)/.45*.9);if(t<.45)return w;const u=ez(Math.min(1,(t-.45)/.15));return[w[0]+(c[0]+o[0]-w[0])*u,w[1]+(c[1]+o[1]-w[1])*u,0]},i%2?{t:'k2'}:{})})]},
g51:{d:8,s:[['rect',6,4,88,54]],cap:[[0,'Ostřelovači míří na vojáky'],[.4,'Zasažený voják si lehne'],[.6,'Čtyři vojáci ho uzdraví: „Uzdraven!“']],a:[
 KP([[0,14,10]],{t:'k2'}),KP([[0,86,52]],{t:'k2'}),
 KP([[0,30,40],[.3,48,32],[.38,50,31],[1,50,31]]),
 ...[[30,18,45,31],[70,18,50,27],[72,46,55,31],[28,50,50,35]].map(([x,y,tx,ty],i)=>{const W=Wd(x>50?66:34,31,14,12,1,2,i*1.7);return K_(t=>{const w=W(Math.min(t,.42)/.42*.6);if(t<.45)return w;const u=ez(Math.min(1,(t-.45)/.15));return[w[0]+(tx-w[0])*u,w[1]+(ty-w[1])*u,0]})}),
 BALL([[.18,.34,16,12,48,31,10]],{show:[.18,.4]})]},
g52:{d:7,s:[['diamond'],['rect',35,57,7,4],['cone',80,26]],cap:[[0,'Trenér tleskne: „Raketa!“'],[.2,'Pálku polož na žíněnku'],[.34,'Proběhni první metu až ke kuželu']],a:[
 {t:'c',p:pth([[0,50,40]])},KP([[0,44,61]],{t:'k2'}),KP([[0,39,62]],{t:'k2'}),
 KP([[0,49,56],[.12,49,56],[.2,43,57],[.26,45,56],[.55,72,34],[.63,80,26],[.7,80,26],[.84,84,40],[1,34,63]]),{t:'swing',x:50,y:56,at:[[.05,.13]]}]},
g54:{d:7,s:[['diamond'],['hoop',58,18,3]],cap:[[0,'Odpal rukou z domácí mety'],[.2,'Všichni běžci o jednu metu dál'],[.35,'Polaři: míček rychle do kbelíku u druhé mety']],a:[
 KP([[0,49,57],[.12,49,57],[.45,72,34],[1,72,34]]),KP([[0,72,34],[.12,72,34],[.45,52,13],[1,52,13]]),
 KP([[0,38,24],[.22,38,24],[.32,36,26],[.36,36,26],[.55,56,19],[1,56,19]],{t:'k2'}),KP([[0,66,22]],{t:'k2'}),KP([[0,28,40]],{t:'k2'}),
 BALL([[.05,.1,50,55,50,50,4],[.1,.32,50,50,36,27,9]],{show:[.05,.36]}),BALL([[.36,.55,36,25,57,18,0]],{show:[.36,.58]}),BALL([[.58,.6,58,18,58,18,0]],{show:[.58,1]})]},
g55:{d:8,s:[['diamond']],cap:[[0,'Oba týmy vybíhají najednou'],[.5,'Šlápni na každou metu'],[.92,'Doma plácni dalšího!']],a:[
 KP([[0.00,49,56],[0.06,49,56],[0.27,72,34],[0.48,50,12],[0.69,28,34],[0.90,49,56]]),KP([[0.00,50,12],[0.06,50,12],[0.27,28,34],[0.48,49,56],[0.69,72,34],[0.90,50,12]],{t:'k2'}),KP([[0,44,61]]),KP([[0,39,62]]),KP([[0,55,8]],{t:'k2'}),KP([[0,60,6]],{t:'k2'})]},
g56:{d:8,s:[['diamond']],cap:[[0,'Oba týmy vybíhají z první a třetí mety'],[.5,'Celé kolečko, šlápni na každou metu'],[.92,'Na své metě plácni dalšího!']],a:[
 KP([[0.00,72,34],[0.06,72,34],[0.27,50,12],[0.48,28,34],[0.69,49,56],[0.90,72,34]]),KP([[0.00,28,34],[0.06,28,34],[0.27,49,56],[0.48,72,34],[0.69,50,12],[0.90,28,34]],{t:'k2'}),KP([[0,78,38]]),KP([[0,83,41]]),KP([[0,22,38]],{t:'k2'}),KP([[0,17,41]],{t:'k2'})]},
g57:{d:7,s:[['cone',14,40]],cap:[[0,'Nad hlavou…'],[.18,'…mezi nohama…'],[.36,'…a zase nad hlavou'],[.56,'Poslední běží s míčkem dopředu'],[.88,'…a začíná znovu']],a:[
 {t:'c',p:pth([[0,50,18]])},KP([[0,30,40]]),KP([[0,42,40]]),KP([[0,54,40]]),KP([[0,66,40],[.56,66,40],[.64,72,50],[.8,24,52],[.88,20,40],[1,20,40]]),
 BALL([[.02,.16,30,39,42,39,7],[.2,.34,42,41,54,41,0],[.38,.52,54,39,66,39,7],[.56,.64,66,40,72,50,0],[.64,.8,72,50,24,52,0],[.8,.88,24,52,20,40,0]],{show:[.02,1]})]},
g58:{d:9,s:[['txt',84,60,'lavička']],cap:[[0,'Trenéři nesou napnuté lano přes hřiště'],[.18,'Uteč, podlez nebo přeskoč!'],[.3,'Kdo se dotkne, jde na lavičku'],[.55,'Druhé lano může jít křížem']],a:[
 {t:'c',p:pth([[0,8,5],[.5,92,5],[1,8,5]])},{t:'c',p:pth([[0,8,51],[.5,92,51],[1,8,51]])},{t:'link',a:0,b:1},
 {t:'c',p:pth([[0,4,10],[.25,4,10],[.62,4,46],[1,4,10]])},{t:'c',p:pth([[0,96,10],[.25,96,10],[.62,96,46],[1,96,10]])},{t:'link',a:3,b:4},
 KP([[0,30,30],[.12,26,30],[.18,22,30],[.24,30,24],[.4,40,20],[.7,50,24],[1,30,30]]),
 KP([[0,55,40],[.3,58,40],[.4,48,40],[.55,60,30],[.8,62,40],[1,55,40]]),
 KP([[0,70,22],[.4,74,22],[.48,64,22],[.62,70,36],[.82,74,26],[1,70,22]]),
 KP([[0,42,44],[.22,42,44],[.26,40,44],[.34,70,56],[.4,76,56],[.95,76,56],[1,42,44]],{t:'k2'})]},
g59:{d:7,s:[['diamond'],['cone',88,58],['cone',12,58]],cap:[[0,'Pálkař odpálí…'],[.25,'…doběhne na první metu'],[.25,'Každý běžec postoupí o jednu metu'],[.6,'Polař hraje míček na první metu']],a:[
 {t:'c',p:pth([[0,58,60]])},KP([[0,50,38]]),KP([[0,76,30]]),KP([[0,54,10]]),KP([[0,24,30]]),KP([[0,38,22]]),
 KP([[0,48,57],[.12,48,57],[.45,71,35],[1,71,35]],{t:'k2'}),KP([[0,72,36],[.15,72,36],[.45,51,13],[1,51,13]],{t:'k2'}),KP([[0,86,58]],{t:'k2'}),
 BALL([[.08,.3,50,54,36,24,9],[.55,.75,38,23,75,30,5]],{show:[.08,1]})]},
g17:{d:6,s:[['txt',50,8,'Trenér říká…']],cap:[[0,'„Trenér říká: běž na místě!“ – všichni běží'],[.5,'„Švihni!“ – bez Trenér říká se nehýbáme']],a:[
 {t:'c',p:pth([[0,50,16]])},...[20,35,50,65,80].map((x,i)=>K_(t=>[x,40+(t<.5?Math.sin(t*TAU*8+i)*1.5:0),0]))]},
g18:{d:7,s:[['diamond']],cap:[[0,'Vláček obíhá mety, pak mini zápas']],a:[0,1,2,3,4].map(i=>KP(around(i*.04,.8+i*.04)))},
g19:{d:6,cap:[[0,'Dvojice nese poklad na nudlích z A do B']],s:[['txt',10,8,'A'],['txt',90,8,'B']],a:[
 KP([[0,12,20],[.5,86,20],[1,12,20]]),KP([[0,12,30],[.5,86,30],[1,12,30]]),{t:'link',a:0,b:1},BALL([[0,1,12,25,12,25,0]]),
 KP([[0,12,40],[.55,80,40],[1,12,40]],{t:'k2'}),KP([[0,12,50],[.55,80,50],[1,12,50]],{t:'k2'}),{t:'link',a:4,b:5}]},
g20:{d:7,s:[['grid',40,16,20]],cap:[[0,'Vyběhni, polož do mřížky, vrať se']],a:[
 KP([[0,10,24],[.12,44,20],[.24,10,24],[.5,10,24],[.62,50,26],[.74,10,24],[1,10,24]]),KP([[0,90,36],[.25,90,36],[.37,56,32],[.49,90,36],[.75,90,36],[.87,44,32],[1,90,36]],{t:'k2'}),
 {t:'dot',x:44,y:20,show:.12},{t:'dot',x:56,y:32,show:.37,c:'k2'},{t:'dot',x:50,y:26,show:.62},{t:'dot',x:44,y:32,show:.87,c:'k2'}]},
g21:{d:3,cap:[[0,'Vsedě přetáhni lano k sobě']],a:[K_(t=>[38+Math.sin(t*TAU)*4,31,0]),K_(t=>[62+Math.sin(t*TAU)*4,31,0],{t:'k2'}),{t:'link',a:0,b:1}]},
g22:{d:6,cap:[[0,'Stavitelé staví, bořitelé shazují – jen rukama']],a:[
 ...[[20,15],[40,45],[60,20],[80,40],[30,32],[70,10],[50,52]].map(([x,y],i)=>({t:'cone',x,y,down:i%2?[[.2+i*.05,.55+i*.03]]:[[0,.3+i*.04],[.7,1]]})),
 K_(Wd(40,30,20,14,1,2,0)),K_(Wd(60,30,20,14,2,1,1)),K_(Wd(50,30,25,18,1,1,2),{t:'k2'}),K_(Wd(45,25,18,16,2,1,3),{t:'k2'})]},
g23:{d:8,s:[['rect',10,6,80,50]],cap:[[0,'Medvěd chodí po čtyřech a loví'],[.5,'Chycený se mění v dalšího medvěda']],a:[
 {t:'x',f:Wd(50,31,22,14,1,1,0)},K_(Wd(50,31,34,20,2,1,1),{to:'x',at:.5}),K_(Wd(50,31,30,18,1,2,2)),K_(Wd(50,31,32,16,2,3,3)),K_(Wd(50,31,28,20,3,2,4))]},
g24:{d:6,s:[['line',4,20,96,20],['line',4,31,96,31],['line',4,42,96,42],['txt',50,59,'start'],['txt',50,4,'cíl']],cap:[[0,'Proběhni ranvejí, letadla jezdí jen po čarách']],a:[
 {t:'x',f:t=>[50+Math.sin(TAU*t)*35,20,0]},{t:'x',f:t=>[50+Math.sin(TAU*t*2+1)*30,31,0]},{t:'x',f:t=>[50+Math.sin(TAU*t+2)*35,42,0]},
 KP([[0,25,56],[.6,30,6],[1,25,56]]),KP([[0,50,56],[.1,50,56],[.7,46,6],[1,50,56]]),KP([[0,75,56],[.2,75,56],[.8,70,6],[1,75,56]])]},
g25:{d:6,s:[['cone',8,8],['cone',92,8],['cone',8,54],['cone',92,54]],cap:[[0,'Vyhni se chapadlu, odnes míček domů']],a:[
 {t:'c',p:pth([[0,50,31]])},{t:'spin',x:50,y:31,r:16,rev:2},
 KP([[0,10,10],[.3,45,27],[.35,45,27],[.6,10,10],[1,10,10]]),KP([[0,90,52],[.2,90,52],[.5,56,36],[.55,56,36],[.8,90,52],[1,90,52]],{t:'k2'}),
 BALL([[.32,.6,46,28,11,11,0]]),BALL([[.52,.8,55,35,89,51,0]])]},
g26:{d:6,s:[['rect',15,8,70,46]],cap:[[0,'Trenér s míčem v rukavici tečuje'],[.5,'Tečovaný si jde „dobít život“']],a:[
 {t:'c',p:pth([[0,35,25]])},{t:'c',p:pth([[0,65,38]])},{t:'c',p:pth([[0,94,31]])},
 BALL([[.05,.2,36,25,64,38,6],[.35,.5,64,38,36,25,6],[.65,.8,36,25,64,38,6]]),
 KP([[0,50,40],[.45,40,30],[.5,40,30],[.7,92,31],[.8,92,31],[1,50,40]]),K_(Wd(50,31,30,18,2,1,1)),K_(Wd(50,31,28,16,1,2,3))]},
g27:{d:6,s:[['rect',10,6,80,50]],cap:[[0,'Seber co nejvíc ocásků']],a:[0,1,2,3,4].map(i=>K_(Wd(50,31,34,20,1+i%2,2+i%3,i*1.2),{tail:1,t:i%2?'k2':'k'}))},
g28:{d:6,cap:[[0,'Mrazík zamrazí tečováním'],[.5,'Sluníčko rozmrazí podáním míče']],a:[
 {t:'x',f:Wd(50,31,30,18,1,2,0)},K_(t=>t<.3?Wd(50,31,34,20,2,1,1)(t):Wd(50,31,34,20,2,1,1)(.3)),
 K_(t=>{const f=Wd(50,31,34,20,2,1,1)(.3);const w=Wd(50,31,30,16,1,1,3)(t);if(t<.45)return w;if(t<.6){const u=(t-.45)/.15;return[w[0]+(f[0]+3-w[0])*u,w[1]+(f[1]-w[1])*u,0]}return w},{t:'k2'}),K_(Wd(50,31,28,20,3,1,2))]},
g29:{d:7,s:[['zone',80,44,16,14,'nemocnice']],cap:[[0,'Hlídej si míč u nohou a tečuj ostatní'],[.6,'Třetí teč = nemocnice: 3× nahoru a hlavička']],a:[
 K_(Wd(45,28,26,16,1,2,0)),{t:'b',f:t=>{const w=Wd(45,28,26,16,1,2,0)(t);return[w[0]+2.5,w[1]+1.5,0]}},
 K_(t=>t<.55?Wd(45,28,26,16,2,1,1)(t):[88,51,0]),{t:'b',f:t=>{if(t<.55){const w=Wd(45,28,26,16,2,1,1)(t);return[w[0]+2.5,w[1]+1.5,0]}return[88,51,Math.abs(Math.sin((t-.55)*TAU*3.3))*12]}}]},
g30:{d:8,s:[['diamond'],...[[72,34],[50,12],[28,34],[50,56]].flatMap(([x,y])=>[['cone',x-5,y-4],['cone',x+5,y+4]])],cap:[[0,'Obepluj ostrovy, piráti tečují']],a:[
 KP(around(0,.9)),{t:'b',f:t=>{const p=kfAt(around(0,.9),t);return[p[0]+2.5,p[1]+1.5,0]}},{t:'x',f:Wd(50,34,10,10,1,2,0)},{t:'x',f:Wd(50,34,12,8,2,1,2)}]},
g31:{d:6,cap:[[0,'Vyhazuj si míč a choď'],[.5,'Míče na zem, zadek na míč!']],a:[
 ...[0,1,2].flatMap(i=>{const w=Wd(50,31,30,18,1,1+i%2,i*2);return[K_(t=>w(Math.min(t,.5)*2)),{t:'b',f:t=>{const p=w(Math.min(t,.5)*2);return[p[0]+2,p[1],t<.5?Math.abs(Math.sin(t*TAU*4+i))*8:0]}}]})]},
g32:{d:7,s:[['diamond']],cap:[[0,'Honič loví, mety jsou domečky'],[.5,'Na metě nejdéle 5 vteřin, pak pryč']],a:[
 {t:'x',f:Wd(50,34,18,14,1,2,0)},
 KP([[0,36,22],[.2,28,34],[.45,28,34],[.6,40,46],[.8,62,44],[1,36,22]]),
 KP([[0,72,34],[.3,72,34],[.42,60,20],[.55,50,12],[.8,50,12],[1,72,34]]),
 K_(Wd(50,34,30,20,2,1,2)),K_(Wd(50,34,26,18,1,1,4))]},
g33:{d:8,s:[['cone',16,31],['cone',24,31],['cone',32,31],['cone',40,31],['hoop',52,31,3],['hoop',60,31,3],['hoop',68,31,3],['dash',78,22,78,40],['bucket',92,31],['txt',8,24,'start']],cap:[[0,'Slalom mezi kužely'],[.4,'Skoky snožmo do obručí'],[.62,'Z čáry hod do kbelíku']],a:[
 KP([[0,8,31],[.05,12,31],[.09,16,37],[.13,20,31],[.17,24,25],[.21,28,31],[.25,32,37],[.29,36,31],[.33,40,25],[.37,44,31],[.4,48,31,0],[.42,50,31,5],[.44,52,31,0],[.46,56,31,5],[.48,60,31,0],[.5,64,31,5],[.52,68,31,0],[.58,76,31],[.72,76,31],[.78,70,48],[.95,10,48],[1,8,31]]),
 KP([[0,4,40]]),KP([[0,4,47]]),
 BALL([[.64,.74,77,31,92,31,10]],{show:[.62,.8]})]},
g34:{d:8,s:[['diamond']],cap:[[0,'Chyť, otoč se k další metě, hoď'],[.5,'Kolik kol stihneme za minutu?']],a:[
 {t:'c',p:pth([[0,88,54]])},...[[50,52],[69,34],[50,15],[31,34]].map(([x,y])=>KP([[0,x,y]])),
 BALL([0,1].flatMap(r=>[0,1,2,3].map(i=>{const P=[[50,52],[69,34],[50,15],[31,34]],a=P[i],b=P[(i+1)%4],t=r*.5+i*.12+.01;return[t,t+.1,a[0],a[1],b[0],b[1],5]})))]},
g35:{d:6,s:[['dash',20,4,20,58],['base',62,18],['base',76,31],['base',62,44]],cap:[[0,'Vrchní hod s krokem na kužel'],[.87,'Shozený kužel = bod']],a:[
 KP([[0,14,18]]),KP([[0,14,31]],{t:'k2'}),KP([[0,14,44]]),
 {t:'cone',x:62,y:16,down:[[.27,1]]},{t:'cone',x:76,y:29,down:[[.57,1]]},{t:'cone',x:62,y:42,down:[[.87,1]]},
 BALL([[.07,.27,15,18,62,16,12]],{show:[.07,.4]}),BALL([[.37,.57,15,31,76,29,12]],{show:[.37,.7]}),BALL([[.67,.87,15,44,62,42,12]],{show:[.67,1]})]},
g36:{d:8,cap:[[0,'Zem: holé ruce dolů a nabrat'],[.5,'Nebe: ruce nahoru, palečky k sobě']],a:[
 {t:'c',p:pth([[0,50,52]])},
 KP([[0,50,26],[.4,50,26],[.45,58,21],[.5,50,16],[.9,50,16],[1,50,26]]),
 KP([[0,50,16],[.4,50,16],[.5,50,26],[.88,50,26],[.94,42,21],[1,50,16]],{t:'k2'}),
 BALL([[.03,.2,50,50,50,27,0],[.24,.36,50,27,50,50,5],[.55,.75,50,50,50,27,24],[.78,.88,50,27,50,50,5]])]},
g37:{d:9,s:[['zone',4,4,28,26,'levé'],['zone',36,4,28,26,'střed'],['zone',68,4,28,26,'pravé'],['home',50,57]],cap:[[0,'„Střed!“'],[.33,'„Levé!“'],[.66,'„Pravé!“']],a:[
 {t:'c',p:pth([[0,50,50]])},
 ...[[-4,-2],[4,-2],[-2,3],[3,3]].map(([dx,dy],i)=>{const d=i*.015,L=[18+dx,24+dy],C=[50+dx,24+dy],R=[82+dx,24+dy];return KP([[0,...R],[.02+d,...R],[.15+d,...C],[.35+d,...C],[.48+d,...L],[.68+d,...L],[.81+d,...R],[1,...R]],{t:i%2?'k2':'k'})})]},
g38:{d:8,s:[['diamond']],cap:[[0,'Kdo bude doma dřív – běžec, nebo míček?'],[.88,'Míček! Teď se vyměníme']],a:[
 {t:'c',p:pth([[0,40,48]])},KP([[0,74,31]],{t:'k2'}),KP([[0,52,9]],{t:'k2'}),KP([[0,26,31]],{t:'k2'}),KP([[0,54,59]],{t:'k2'}),
 KP(around(.02,.96)),
 BALL([[.02,.16,40,47,73,32,5],[.2,.4,73,32,52,11,7],[.44,.64,52,11,27,32,7],[.68,.88,27,32,53,57,7]],{show:[.02,.96]})]},
g39:{d:8,s:[['rect',6,6,88,50],['zone',80,22,13,18],['txt',86.5,19,'kapitán']],cap:[[0,'S míčkem stůj, přihraj volnému'],[.9,'Doručeno kapitánovi = bod!']],a:[
 KP([[0,14,20]]),KP([[0,32,42]]),KP([[0,52,22]]),KP([[0,70,40]]),KP([[0,87,31]]),
 K_(Wd(42,30,6,10,1,2,0),{t:'k2'}),K_(Wd(62,30,6,10,2,1,1),{t:'k2'}),K_(Wd(76,31,3,9,1,1,2),{t:'k2'}),
 BALL([[.02,.18,14,20,32,42,6],[.25,.42,32,42,52,22,6],[.5,.66,52,22,70,40,6],[.74,.9,70,40,87,31,6]],{show:[.02,.97]})]},
g40:{d:9,s:[['diamond'],['bucket',50,36],['hoop',42,58,3]],cap:[[0,'Odpal z tee a běž kolem met'],[.48,'Míček v kbelíku: STOP! Bod za každou metu']],a:[
 KP([[0,38,20]],{t:'k2'}),KP([[0,66,16]],{t:'k2'}),KP([[0,30,42]],{t:'k2'}),
 KP([[0,47,56],[.12,47,56],[.16,44,57],[.36,72,34],[.5,62,23],[.75,62,23],[.95,47,56],[1,47,56]]),{t:'swing',x:48,y:56,at:[[.02,.09]],to:[42,58,.14]},
 BALL([[.08,.24,50,55,38,20,10],[.32,.48,38,20,50,36,6]],{show:[.08,.95]})]},
g42:{d:8,s:[['diamond'],['dash',38,47,62,47],['hoop',44,59,3]],cap:[[0,'Nadhoď si míček a odpal ho dlaní přes čáru'],[.5,'Míček v obruči: STOP! Běžec zpět na metu']],a:[
 KP([[0,38,22]],{t:'k2'}),KP([[0,64,20]],{t:'k2'}),KP([[0,32,42]],{t:'k2'}),
 KP([[0,49,57],[.12,49,57],[.16,51,55],[.34,72,34],[.5,62,23],[.56,63,24],[.72,72,34],[1,72,34]]),
 BALL([[.04,.1,50,55,50,49,4],[.1,.26,50,49,38,24,8],[.34,.5,38,24,44,59,6]],{show:[.04,1]})]},
g41:{d:9,s:[['diamond']],cap:[[0,'Krokodýli „snědí“ kutálený míček'],[.5,'Běžci zatím obíhají mety']],a:[
 {t:'c',p:pth([[0,50,36]])},KP([[0,67,34]]),KP([[0,50,17]]),KP([[0,33,34]]),KP([[0,50,51]]),
 KP(around(0,.48),{t:'k2'}),KP(around(.5,.98),{t:'k2'}),
 BALL([[.02,.14,50,38,65,34,0],[.18,.28,65,34,50,38,5],[.34,.46,50,38,50,19,0],[.5,.6,50,19,50,38,5],[.66,.78,50,38,35,34,0],[.82,.92,35,34,50,38,5]])]},
/* cviky */
d27:{d:6,cap:[[0,'Trenér hodí obloukem, oči na míček'],[.5,'Přesuň se pod míček a chyť ho do kbelíku']],a:[
 {t:'c',p:pth([[0,22,31]])},KP([[0,72,40],[.15,72,40],[.38,66,28],[.5,66,28],[.55,72,36],[.65,72,36],[.88,78,24],[1,78,24]]),KP([[0,86,52]],{t:'k2'}),KP([[0,92,46]],{t:'k2'}),
 BALL([[.1,.38,24,30,66,27,22],[.6,.88,24,30,78,23,26]],{show:[.1,1]})]},
d28:{d:8,s:[['diamond']],cap:[[0,'Šlápni na první metu'],[.3,'Druhá…'],[.55,'Třetí…'],[.8,'…a domů!']],a:[
 {t:'c',p:pth([[0,50,34]])},KP([[0,49,57],[.05,49,57],[.28,72,34],[.32,72,34],[.53,50,12],[.57,50,12],[.78,28,34],[.82,28,34],[1,49,56]]),KP([[0,44,61]],{t:'k2'}),KP([[0,39,62]],{t:'k2'})]},
d29:{d:6,s:[['hoop',80,20,4],['txt',80,10,'kbelík']],cap:[[0,'Trenér kutálí míček po zemi'],[.32,'Lopatka dolů, míček do ní vjede'],[.48,'Zavři ho druhou rukou'],[.6,'…a hoď do kbelíku']],a:[
 {t:'c',p:pth([[0,16,34]])},KP([[0,58,38],[.28,50,36],[.6,50,36],[.65,52,34],[.9,52,34],[1,58,38]]),KP([[0,64,48]],{t:'k2'}),KP([[0,70,52]],{t:'k2'}),
 BALL([[.02,.34,19,36,48,37,0],[.62,.85,50,33,80,20,12]],{show:[.02,.9]})]},
d01:{d:4,s:[['big',78,30,'C']],cap:[[0,'Dva prstíky nahoře, palec dole'],[.5,'Ukaž céčko!']],fig:loopP([[0,pz({ball:1,rs:30,re:60})],[.4,pz({ball:1,rs:30,re:60})],[.6,pz({ball:1,rs:120,re:40})],[.9,pz({ball:1,rs:120,re:40})]])},
d02:{d:3.5,cap:[[0,'Koleno dole, rukavice míří'],[.45,'Ruka letí nahoru jako letadlo'],[.7,'…a plácne do kolena']],
 fig:loopP([[0,pz(Object.assign({},KNEEL,{ls:95,le:0,rs:60,re:80,ball:1}))],[.3,pz(Object.assign({},KNEEL,{ls:95,le:0,rs:-115,re:-35,ball:1}))],[.45,pz(Object.assign({},KNEEL,{lean:5,ls:70,le:20,rs:-190,re:-15,ball:1}))],[.55,pz(Object.assign({},KNEEL,{lean:25,ls:30,le:40,rs:-262,re:0}))],[.75,pz(Object.assign({},KNEEL,{lean:35,ls:-10,le:60,rs:-345,re:0}))],[.9,pz(Object.assign({},KNEEL,{ls:95,le:0,rs:60,re:80}))]]),
 a:[BALL([[.55,.85,52,22,96,30,6]],{hide:[0,.55]})]},
d03:{d:4,cap:[[0,'Ukaž'],[.3,'Krok'],[.55,'Hoď!']],fig:loopP([[0,THR.ready],[.3,THR.back],[.45,THR.up],[.55,THR.rel],[.75,THR.fin],[.9,THR.ready]]),a:[BALL([[.55,.85,52,20,96,28,8]],{hide:[0,.55]})]},
d04:{d:5,s:[['net',86,6,86,56],['cone',18,18],['cone',18,44]],cap:[[0,'Vyházej svoje míčky na síť, seber a znovu']],a:[
 KP([[0,20,22]]),KP([[0,20,40]]),BALL([[0,.25,21,22,85,24,12],[.25,.45,85,24,70,26,0],[.5,.75,21,22,85,30,12]]),BALL([[.1,.35,21,40,85,38,12],[.35,.55,85,38,68,40,0],[.6,.85,21,40,85,42,12]])]},
d05:{d:4,cap:[[0,'Kutálej, krokodýl chytá: ham!']],a:[KP([[0,22,20]]),KP([[0,62,20]],{t:'k2'}),KP([[0,22,44]]),KP([[0,62,44]],{t:'k2'}),
 BALL([[0,.45,24,20,60,20,0],[.5,.95,60,20,24,20,0]]),BALL([[.25,.7,60,44,24,44,0],[.75,1,24,44,42,44,0]])]},
d06:{d:4,cap:[[0,'Vysoko? Palečky k sobě!'],[.5,'Nízko? Malíčky k sobě!']],
 fig:loopP([[0,STAND],[.25,pz({ls:150,le:10})],[.4,pz({ls:150,le:10})],[.5,STAND],[.72,pz({y:41,lean:15,ls:45,le:0,lh:12,lk:-12,rh:-8,rk:8})],[.88,pz({y:41,lean:15,ls:45,le:0,lh:12,lk:-12,rh:-8,rk:8})]]),
 a:[{t:'c',p:pth([[0,90,40]])},BALL([[.05,.25,88,32,55,13,6],[.55,.72,88,32,52,40,4]],{hide:[.4,.55]})]},
d07:{d:5,s:[['cone',36,42],['cone',64,42]],cap:[[0,'Krab: bokem, nohy se nekříží'],[.5,'Postav se míčku do cesty']],a:[
 {t:'c',p:pth([[0,50,8]])},KP([[0,50,42],[.3,38,42],[.5,50,42],[.8,62,42],[1,50,42]]),BALL([[.05,.3,50,10,38,40,0],[.3,.55,38,40,50,10,6],[.55,.8,50,10,62,40,0],[.8,1,62,40,50,10,6]])]},
d08:{d:3,cap:[[0,'Chyť, k bříšku, přendej, hoď!']],a:[KP([[0,30,31]]),KP([[0,70,31]],{t:'k2'}),BALL([[.05,.4,32,31,68,31,6],[.55,.9,68,31,32,31,6]])]},
d09:{d:4,cap:[[0,'Nohy na šířku ramen, kolena pokrčená'],[.5,'Ruce klepou na dveře, pálka na rameni']],fig:loopP([[0,BAT.st],[.5,pz(Object.assign({},BAT.st,{y:42}))]]),s:[['home',44,59]]},
d10:{d:4,cap:[[0,'Kouknout'],[.3,'Krok'],[.55,'Otočit pupík!']],fig:loopP([[0,BAT.st],[.3,BAT.load],[.55,BAT.hit],[.7,BAT.fin],[.9,BAT.st]])},
d11:{d:4,s:[['tee',58,52],['net',92,10,92,56]],cap:[[0,'Oči na míček až do kontaktu']],fig:loopP([[0,BAT.st],[.3,BAT.load],[.5,BAT.hit],[.65,BAT.fin],[.9,BAT.st]]),a:[BALL([[.5,.7,58,47,91,32,4]],{hide:[.78,1]})]},
d12:{d:5,s:[['diamond'],['hoop',42,58,3]],cap:[[0,'Pálka si jde lehnout do obruče'],[.35,'…pak teprve utíkáme']],a:[
 KP([[0,47,56],[.15,47,56],[.3,42,58],[.35,44,57],[.8,72,34],[1,72,34]]),{t:'swing',x:48,y:56,at:[[.05,.14]],to:[42,58,.3]}]},
d13:{d:4,s:[['diamond'],['cone',84,26]],cap:[[0,'Probíháme jako cílem, na metě nestavíme']],a:[KP([[0,50,56],[.6,72,34],[.75,84,26],[.85,84,26],[1,84,26]])]},
d14:{d:5,s:[['diamond'],['cone',70,48],['cone',78,40]],cap:[[0,'Banánek: oblouk, šlápni na vnitřní roh']],a:[KP([[0,50,56],[.25,68,52],[.4,78,42],[.55,72,34],[.95,50,12],[1,50,12]])]},
d15:{d:5,s:[['diamond']],cap:[[0,'Běž!'],[.35,'Zpátky!'],[.65,'Stůj (ruka nahoře)']],a:[KP([[0,72,34],[.3,62,23],[.35,62,23],[.6,72,34],[1,72,34]]),KP([[0,50,12],[.3,40,23],[.35,40,23],[.6,50,12],[1,50,12]],{t:'k2'})]},
d16:{d:5,s:[['diamond']],cap:[[0,'Běžec běží na první – kam hodím?']],a:[{t:'c',p:pth([[0,50,50]])},KP([[0,40,26]]),KP([[0,72,34]],{t:'k2'}),
 KP([[0,50,56],[.3,50,56],[.7,72,36],[1,72,36]],{t:'x'}),BALL([[.05,.3,50,48,41,27,0],[.38,.58,41,27,71,34,6]])]},
d17:{d:3,cap:[[0,'Pilka, kolena, rukavice dolů'],[.5,'Hop-hop!']],fig:loopP([[0,STAND],[.3,READY],[.55,pz(Object.assign({},READY,{y:40}))],[.65,READY],[.75,pz(Object.assign({},READY,{y:40,x:42}))],[.85,pz(Object.assign({},READY,{x:42}))]])},
d18:{d:5,s:[['line',86,6,86,56],['txt',92,32,'zeď']],cap:[[0,'Hoď o zeď…'],[.5,'…a chyť oběma rukama']],a:[
 KP([[0,58,20]]),KP([[0,58,42]],{t:'k2'}),
 BALL([[0,.2,60,20,85,20,5],[.2,.45,85,20,60,20,8],[.5,.7,60,20,85,20,5],[.7,.95,85,20,60,20,8]]),
 BALL([[.1,.3,60,42,85,42,5],[.3,.55,85,42,60,42,8],[.6,.8,60,42,85,42,5],[.8,1,85,42,60,42,8]])]},
d19:{d:10,s:[['tee',52,52],['tee',58,52],['tee',64,52]],cap:[[0,'Míček blíž k tělu'],[.333,'Uprostřed'],[.667,'Dál od těla – najdi ho!']],
 fig:loopP([0,1,2].flatMap(i=>{const c=i/3;return[[c,BAT.st],[c+.12,BAT.load],[c+.2,BAT.hit],[c+.26,BAT.fin],[c+.31,BAT.st]]})),
 a:[52,58,64].map((x,i)=>{const c=i/3;return BALL([[c,c+.2,x,47,x,47,0],[c+.2,c+.29,x,47,96,26,6]],{show:[c,c+.31]})})},
d20:{d:8,s:[['tee',58,52]],cap:[[0,'Velký míč = jistý zásah'],[.5,'Pak menší míček']],
 fig:loopP([0,1].flatMap(i=>{const c=i/2;return[[c,BAT.st],[c+.2,BAT.load],[c+.3,BAT.hit],[c+.38,BAT.fin],[c+.46,BAT.st]]})),
 a:[BALL([[0,.3,58,44.8,58,44.8,0],[.3,.42,58,44.8,96,38,4]],{show:[0,.46],r:3.2}),BALL([[.5,.8,58,47,58,47,0],[.8,.9,58,47,96,26,6]],{show:[.5,.96]})]},
d21:{d:10,s:[['diamond']],cap:[[0,'Poskoky na první'],[.24,'Žabka: snožmo na druhou'],[.48,'Krab: bokem na třetí'],[.72,'Sprint domů!']],a:[
 (()=>{const P=around(0,.96);return K_(t=>{const p=kfAt(P,t),s=Math.min(3,Math.floor(t/.24)),u=(t%.24)/.24;return[p[0],p[1],s===0?3*Math.abs(Math.sin(u*Math.PI*7)):s===1?6*Math.abs(Math.sin(u*Math.PI*3)):0]})})(),
 KP([[0,42,60]]),KP([[0,37,60]])]},
d22:{d:12,s:[['diamond'],['dash',50,56,94,12],['dash',50,56,6,12]],cap:[[0,'Běžec dřív = SAFE (ruce do stran)'],[.33,'Míček dřív = AUT (pěst nahoru)'],[.68,'Mezi čarami = FÉR'],[.84,'Za čarou = FAUL']],a:[
 {t:'c',p:pth([[0,58,60]])},KP([[0,41,30]]),KP([[0,75,31]]),
 KP([[0,50,56],[.03,50,56],[.2,72,34],[.3,72,34],[.36,50,56],[.4,50,56],[.6,72,34],[.66,72,34],[.72,50,56],[1,50,56]],{t:'k2'}),
 BALL([[.06,.26,42,30,73,32,5]],{show:[.06,.32]}),BALL([[.4,.5,42,30,73,32,5]],{show:[.4,.66]}),
 BALL([[.7,.8,50,54,38,24,8]],{show:[.7,.83]}),BALL([[.86,.96,50,54,88,46,6]],{show:[.86,1]})]},
d26:{d:12,s:[['home',12,53],['base',62,52],['cone',74,52],['rect',86,45,4,14],['line',12,52,96,52],['line',12,52,12,4],['txt',50,58,'čára hřiště = čára fér']],cap:[[0,'Běžec dřív = SAFE (ruce do stran)'],[.33,'Míček dřív = AUT (pěst nahoru)'],[.68,'Mezi čarami = FÉR'],[.84,'Za čarou = FAUL']],a:[
 {t:'c',p:pth([[0,58,34]])},KP([[0,64,46]]),...[30,40,50,60].map(x=>KP([[0,x,8]],{t:'k2'})),
 KP([[0,12,50],[.03,12,50],[.2,62,50],[.24,72,50],[.3,72,50],[.36,12,50],[.4,12,50],[.6,62,50],[.64,72,50],[.68,72,50],[.72,12,50],[1,12,50]],{t:'k2'}),
 BALL([[.08,.26,58,34,64,46,4]],{show:[.08,.32]}),BALL([[.4,.5,58,34,64,46,4]],{show:[.4,.66]}),
 BALL([[.7,.8,14,49,40,30,0]],{show:[.7,.83]}),BALL([[.86,.96,14,49,9,22,0]],{show:[.86,1]})]},
d23:(()=>{const P=1/3,L=(a,b,u)=>a+(b-a)*u,mv=(s,a,b)=>s<a?0:s>b?1:ez((s-a)/(b-a));
 const lane=(y,cA,cB,ph)=>{const kx=t=>{const s=((t+ph)%1*3)%1;return s<.42?L(cA,cB,mv(s,.08,.42)):L(cB,cA,mv(s,.55,.9))},moving=t=>{const s=((t+ph)%1*3)%1;return(s>.08&&s<.42)||(s>.55&&s<.9)};
  const kid=t=>[kx(t),y,moving(t)?Math.abs(Math.sin(t*TAU*30))*2.2:0],pa=[[cA-6,y-5],[cA-6,y-9],[cA-9.5,y-7]],pb=[[cB+6,y-5],[cB+6,y-9],[cB+9.5,y-7]];
  return{kid,balls:[0,1,2].map(i=>({t:'b',f:t=>{const tt=(t+ph)%1,t0=i*P+.08*P,t1=i*P+.45*P;if(tt<t0)return[...pa[2-i],0];if(tt>t1)return[...pb[i],0];const k=kid(t);return[k[0],k[1]-3,3+k[2]]}}))}};
 const A=lane(31,22,78,0),B=lane(53,22,78,.06),caps=[];[0,1,2].forEach(k=>caps.push([k*P,'Seber míček nízko, oběma rukama'],[k*P+.03,'Bokem ke kuželu – nohy se nekříží'],[k*P+.145,'Polož míček u kuželu'],[k*P+.18,'Druhým bokem zpátky pro další']));
 return{d:12,s:[['cone',22,22],['cone',78,22],['cone',22,44],['cone',78,44],['txt',22,15,'seber'],['txt',78,15,'polož'],['dash',6,38,94,38]],cap:caps,a:[K_(A.kid),...A.balls,K_(B.kid,{t:'k2'}),...B.balls]}})(),
d24:(()=>{const L=(a,b,u)=>a+(b-a)*u,MX=50,MY=28,CX=50,CY=52;
 const kid=t=>{const h=t<.5?0:1,s=(t%.5),tx=h?28.5:71.5;let x=MX,mov=false;
  if(s<.11){x=L(MX,tx,ez(s/.11));mov=true}else if(s<.15){x=tx+(h?-1:1)*Math.sin((s-.11)/.04*Math.PI)*1.2}else if(s<.27){x=L(tx,MX,ez((s-.15)/.12));mov=true}
  const sq=s>.43&&s<.5?Math.sin((s-.43)/.07*Math.PI):0;return[x,MY+sq*1.5,mov?Math.abs(Math.sin(t*TAU*34))*2:0]};
 const ball=t=>{const s=t%.5;if(s>=.28&&s<.35){const u=(s-.28)/.07;return[L(CX+1,MX,u),L(CY-2,MY+1.5,u),8*4*u*(1-u)]}if(s>=.35&&s<.37)return[MX,MY+1.5,0];if(s>=.37&&s<.43){const u=(s-.37)/.06;return[L(MX,CX+1,u),L(MY+1.5,CY-2,u),8*4*u*(1-u)]}return[CX+3,CY-1,0]};
 return{d:12,s:[['cone',26,28],['cone',74,28],['ring',MX,MY,3.6],['txt',MX,22.5,'střed'],['dash',29,33.5,71,33.5]],
  cap:[[0,'Posun bokem ke kuželu, nohy se nekříží'],[.11,'Dotkni se kuželu'],[.15,'Bokem zpátky doprostřed'],[.28,'Chyť míček od trenéra'],[.36,'Hoď ho zpátky'],[.43,'Dřep (starší: klik nebo angličák)'],[.5,'Teď k druhému kuželu'],[.61,'Dotkni se kuželu'],[.65,'Bokem zpátky doprostřed'],[.78,'Chyť míček od trenéra'],[.86,'Hoď ho zpátky'],[.93,'Dřep a znovu od začátku']],
  a:[{t:'c',p:pth([[0,CX,CY]])},K_(kid),{t:'b',f:ball}]}})(),
d25:(()=>{const X=[18,34,50,66,82],Y=20,CX=50,CY=50,n=X.length,seg=[];
 X.forEach((x,i)=>{const t=i/n,d=1/n;seg.push([t+.02*d,t+.45*d,CX,CY-2,x,Y+2,0],[t+.6*d,t+.95*d,x,Y+2,CX,CY-2,6])});
 return{d:10,cap:[[0,'Trenér kutálí míček po zemi postupně každému v řadě'],[.5,'Krokodýlí tlama: rukavice dole – ham! – a míček zpět']],
  a:[{t:'c',p:pth([[0,CX,CY]])},...X.map(x=>KP([[0,x,Y]])),BALL(seg)]}})(),
/* organizace */
r01:{d:5,cap:[[0,'Všichni do kruhu k trenérovi']],a:[{t:'c',p:pth([[0,50,31]])},...ring(50,31,14,6).map(([x,y],i)=>KP([[0,10+i*15,i%2?10:54],[.5,x,y],[1,x,y]]))]},
r02:{d:5,cap:[[0,'Běháme…'],[.5,'Ruka nahoře = ticho, všichni ke mně']],a:[{t:'c',p:pth([[0,50,31]])},...[0,1,2,3,4].map(i=>K_(t=>{const w=Wd(50,31,34,20,1,2,i*1.3)(Math.min(t,.5)*2);if(t<.5)return w;const u=Math.min(1,(t-.5)/.25),q=ring(50,31,9,5)[i];return[w[0]+(q[0]-w[0])*u,w[1]+(q[1]-w[1])*u,0]}))]},
r03:{d:8,s:[['cone',10,10],['cone',90,10],['cone',10,52],['cone',90,52]],cap:[[0,'Čáp: vysoká kolena'],[.25,'Žabka: skoky snožmo'],[.5,'Medvěd: po čtyřech'],[.75,'Krab: bokem']],a:[
 ...[18,31,44].map((y,i)=>K_(t=>{const u=(t*4)%1,x=12+76*(Math.floor(t*4)%2?1-u:u);return[x,y,(t>.25&&t<.5)?Math.abs(Math.sin(u*TAU*3))*5:0]}))]},
r04:{d:5,s:[['bucket',30,10],['bucket',45,10],['bucket',60,10],['bucket',75,10]],cap:[[0,'Napít, posadit, krátká pochvala']],a:[{t:'c',p:pth([[0,52,52]])},...[30,45,60,75].map((x,i)=>KP([[0,x,40],[.4,x,14],[.6,x,14],[1,x-3+i,40]]))]},
r05:{d:9,s:[['ring',25,22,9],['ring',75,22,9],['ring',50,48,9],['txt',25,8,'1'],['txt',75,8,'2'],['txt',50,62,'3']],cap:[[0,'Na písknutí: vláček na další stanoviště'],[.33,'Trenér zůstává u svého stanoviště']],a:[
 {t:'c',p:pth([[0,25,22]])},{t:'c',p:pth([[0,75,22]])},{t:'c',p:pth([[0,50,48]])},
 ...[0,1,2].flatMap(g=>[0,1].map(j=>{const st=[[25,22],[75,22],[50,48]],p=[];for(let r=0;r<3;r++){const s=st[(g+r)%3];p.push([r/3+.02,s[0]+(j?4:-4),s[1]+5],[r/3+.28,s[0]+(j?4:-4),s[1]+5])}const s0=st[g];p.push([1,s0[0]+(j?4:-4),s0[1]+5]);return KP(p,{t:g===1?'k2':g===2?'x':'k'})}))]},
r06:{d:5,cap:[[0,'Co se ti dnes povedlo?'],[.6,'Ruce doprostřed: Eagles!']],a:[...ring(50,31,16,6).map(([x,y])=>KP([[0,x,y],[.6,x,y],[.8,50+(x-50)*.45,31+(y-31)*.45],[1,x,y]]))]},
r07:{d:6,cap:[[0,'Sahám na špičky'],[.5,'Ruce nahoru, protáhnout']],fig:loopP([[0,STAND],[.25,pz({lean:70,ls:0,le:0,rs:0,re:0,glove:0})],[.45,pz({lean:70,ls:0,le:0,rs:0,re:0,glove:0})],[.6,STAND],[.75,pz({ls:180,le:0,rs:-180,re:0,glove:0})],[.9,pz({ls:180,le:0,rs:-180,re:0,glove:0})]])},
r08:{d:6,s:[['bucket',50,52]],cap:[[0,'Kdo uklidí dřív? Tři, dva, jedna…']],a:[...[[20,15],[80,15],[30,35],[70,35]].flatMap(([x,y],i)=>[KP([[0,50,48],[.4,x,y],[.45,x,y],[.85,50,48],[1,50,48]],{t:i%2?'k2':'k'}),BALL([[.42,.85,x+1,y,51,49,0]])])]},
r09:{d:3,cap:[[0,'Rukavice zívá: otevřít…'],[.5,'…zavřít!']],fig:loopP([[0,pz({ls:90,le:-40})],[.5,pz({ls:90,le:20})]])},
r10:{d:10,s:[['ring',48,52,10],['home',48,55],['dash',4,45,32,45],['hoop',35,58,3],['txt',48,40,'kruh pálkaře']],cap:[[0,'V kruhu jen pálkař a trenér'],[.18,'Po švihu pálka do obruče'],[.5,'Čekáme za čarou, pálka jen na povel']],a:[
 {t:'c',p:pth([[0,56,47]])},
 ...[0,1,2,3].map(i=>{const S=[[46,52],[28,40],[20,40],[12,40]],p=[];for(let j=0;j<4;j++){const s=(i-j+4)%4,n=(s+3)%4,t=j*.25;p.push([t+.001,...S[s]],[t+.17,...S[s]]);if(s===0)p.push([t+.2,35,56]);p.push([t+.25,...S[n]])}return KP(p,{t:i%2?'k2':'k'})}),
 ...[0,1,2,3].map(j=>({t:'swing',x:47,y:52,at:[[j*.25+.04,j*.25+.11]],show:[j*.25+.01,j*.25+.17]}))]},
r11:{d:8,s:[['bucket',50,52]],cap:[[0,'Hledej poklad v trávě'],[.6,'Do kbelíku a nahlas počítáme: jedna, dvě…']],a:[
 ...[[18,14],[82,18],[28,40],[74,40]].flatMap(([bx,by],i)=>{const pk=.3+i*.06,bk=.62+i*.07,mx=(50+bx)/2+(i%2?10:-10),my=(48+by)/2;
  return[KP([[0,44+i*4,46],[.15,mx,my],[pk,bx,by],[pk+.05,bx,by],[bk,44+i*4,47],[1,44+i*4,46]],{t:i%2?'k2':'k'}),BALL([[0,pk+.05,bx+1.5,by,bx+1.5,by,0],[pk+.05,bk,bx+1.5,by,50,52,0]])]})]},
/* dovednostní rutiny */
s01:{d:9,cap:[[0,'1 Ukaž psovi míček'],[.2,'2 Z kolena'],[.45,'3–4 Krok a hod („fotbalový kop“)'],[.75,'5 Zhoupni a pal']],
 fig:loopP([[0,THR.ready],[.1,THR.back],[.18,THR.ready],[.22,pz(Object.assign({},KNEEL,{ls:95,le:0,rs:-115,re:-35,ball:1}))],[.3,pz(Object.assign({},KNEEL,{lean:25,ls:30,le:40,rs:-262,re:0}))],[.38,pz(Object.assign({},KNEEL,{lean:35,ls:-10,le:60,rs:-345,re:0}))],
  [.45,THR.ready],[.53,THR.back],[.58,THR.up],[.62,THR.rel],[.7,THR.fin],[.75,pz({lean:-12,lh:15,rh:-25,rk:20,ls:60,le:80,rs:60,re:80,ball:1})],[.82,THR.back],[.86,THR.rel],[.92,THR.fin]]),
 a:[BALL([[.3,.42,50,26,96,30,6]],{hide:[0,.3]}),BALL([[.62,.72,52,20,96,28,8]],{hide:[0,.62]}),BALL([[.86,.97,52,20,96,28,8]],{hide:[0,.86]})]},
s02:{d:8,cap:[[0,'Z místa: na rukavicovou i druhou stranu'],[.3,'Pohyb do strany a dopředu'],[.6,'Dozadu: otočit a běžet'],[.85,'„Můj!“']],a:[
 {t:'c',p:pth([[0,50,52]])},KP([[0,50,24],[.15,50,24],[.3,50,24],[.38,40,24],[.46,50,30],[.6,50,24],[.72,48,10],[1,50,24]]),
 BALL([[0,.1,50,50,46,24,6],[.15,.25,50,50,54,24,6],[.32,.4,50,50,40,24,6],[.42,.47,50,50,50,30,4],[.62,.74,50,50,48,10,14]])]},
s03:{d:8,cap:[[0,'1 Plížicí kroky'],[.15,'2 Sednout na židli'],[.3,'3 Rukavice vpředu'],[.5,'4 Do bříška'],[.65,'5 Krok a hod']],
 fig:loopP([[0,pz({x:34})],[.08,pz({x:37,lh:20,rh:-15})],[.15,pz({x:40})],[.25,READY],[.35,pz(Object.assign({},READY,{ls:45,le:0,rs:50,re:0,lean:40}))],[.5,pz(Object.assign({},READY,{ls:45,le:0,rs:50,re:0,lean:40}))],[.58,pz(Object.assign({},READY,{y:40,lean:15,ls:60,le:80,rs:60,re:80,ball:1}))],[.66,THR.back],[.72,THR.up],[.76,THR.rel],[.85,THR.fin]]),
 a:[{t:'c',p:pth([[0,92,44]])},BALL([[.2,.45,90,57,50,57,0],[.76,.88,54,20,96,30,6]],{hide:[.5,.76]})]},
s04:{d:8,s:[['diamond']],cap:[[0,'Přímo na hráče'],[.35,'Vlevo a vpravo'],[.65,'Chyť a hoď na první metu']],a:[
 {t:'c',p:pth([[0,50,50]])},{t:'c',p:pth([[0,74,32]])},KP([[0,44,24],[.35,44,24],[.45,38,25],[.55,44,24],[.6,50,25],[1,44,24]]),KP([[0,40,18]]),KP([[0,36,13]]),
 BALL([[0,.15,50,48,44,25,0],[.18,.28,44,25,50,48,5],[.35,.45,50,48,38,26,0],[.5,.58,50,48,50,26,0],[.66,.78,50,48,44,25,0],[.82,.95,44,25,73,32,6]])]},
s05:{d:8,cap:[[0,'Holé ruce, pak rukavice'],[.4,'Míč před tebe – vyběhni'],[.7,'Míč za tebe – otoč se a běž']],a:[
 {t:'c',p:pth([[0,50,52]])},KP([[0,50,26],[.4,50,26],[.5,50,32],[.65,50,26],[.75,50,14],[1,50,26]]),
 BALL([[0,.25,50,50,50,26,22],[.4,.5,50,50,50,32,14],[.68,.8,50,50,50,14,26]])]},
s06:{d:9,s:[['tee',58,52]],cap:[[0,'1 Švih na sucho'],[.3,'2 Z tee'],[.6,'3 Nahoz ze strany'],[.82,'4 Nahoz zepředu']],
 fig:loopP([[0,BAT.st],[.08,BAT.load],[.14,BAT.hit],[.2,BAT.fin],[.28,BAT.st],[.36,BAT.load],[.42,BAT.hit],[.48,BAT.fin],[.56,BAT.st],[.62,BAT.load],[.7,BAT.hit],[.76,BAT.fin],[.82,BAT.st],[.88,BAT.load],[.93,BAT.hit],[.97,BAT.fin]]),
 a:[BALL([[.42,.55,58,47,96,30,6]],{hide:[.55,1]}),{t:'c',p:pth([[0,62,60]]),show:[.56,.8]},BALL([[.6,.7,62,57,56,32,4],[.7,.8,56,32,96,24,6]],{hide:[0,.6]}),{t:'c',p:pth([[0,92,52]]),show:[.8,1]},BALL([[.84,.93,90,48,56,32,3],[.93,1,56,32,96,24,4]],{hide:[0,.84]})]},
s07:{d:9,s:[['diamond'],['cone',84,26]],cap:[[0,'1 Přes první metu'],[.3,'2 Banánek'],[.62,'3 Zastavit na druhé'],[.8,'4 Start po odpalu']],a:[
 KP([[0,50,56],[.18,72,34],[.25,84,26],[.3,50,56],[.42,72,34],[.6,50,12],[.65,50,12],[.7,72,34],[.8,72,34],[.95,50,12],[1,50,56]])]},
s10:{d:10,s:[['home',40,51],['base',40,14],['base',12,14],['base',12,50],['cone',43,7],['cone',45,22],['rect',34,1,12,3],['home',60,51],['base',88,50],['base',88,14],['base',60,14],['cone',95,47],['cone',81,55],['rect',97,44,3,12],['dash',50,4,50,58]],cap:[[0,'Dva čtverce: 1 Přes první, brzdi u kuželu (žíněnka u stěny)'],[.32,'2 Banánek kolem kuželu'],[.6,'3 Zastavit na druhé a třetí'],[.8,'4 Start z první na signál']],a:[
 KP([[0,40,50],[0.05,40,50],[0.17,40,14],[0.22,40,7],[0.26,40,7],[0.3,40,50],[0.33,40,50],[0.4,45,22],[0.46,40,14],[0.6,12,14],[0.66,12,14],[0.74,12,50],[0.78,12,50],[0.82,40,14],[0.86,40,14],[0.98,12,14],[1,12,14]]),KP([[0,60,50],[0.05,60,50],[0.17,88,50],[0.22,95,50],[0.26,95,50],[0.3,60,50],[0.33,60,50],[0.4,81,55],[0.46,88,50],[0.6,88,14],[0.66,88,14],[0.74,60,14],[0.78,60,14],[0.82,88,50],[0.86,88,50],[0.98,88,14],[1,88,14]],{t:'k2'})]},
s08:{d:9,s:[['cone',10,14],['cone',90,14],['cone',10,48],['cone',90,48]],cap:[[0,'Vysoká kolena'],[.17,'Zakopávání'],[.33,'Posunné kroky'],[.5,'Rotace trupu'],[.67,'Sprinty'],[.83,'Paže a objetí']],a:[
 ...[20,31,42].map(y=>K_(t=>{const k=Math.floor(t*6),u=(t*6)%1,x=12+76*(k%2?1-u:u);return[x,y+(k===2?Math.sin(u*TAU*5)*1.2:0),k<2?Math.abs(Math.sin(u*TAU*6))*2.5:0]}))]},
s09:{d:12,s:[['cone',10,14],['cone',90,14],['cone',10,48],['cone',90,48]],cap:[[0,'Liftink'],[.125,'Skipink'],[.25,'Zakopávání'],[.375,'Předkopávání'],[.5,'Cval stranou'],[.625,'Odpichy'],[.75,'Poskoky se švihem paží'],[.875,'Rovinka']],a:[
 ...[20,31,42].map((y,i)=>K_(t=>{const k=Math.min(7,Math.floor(t*8)),u=(t*8)%1,x=12+76*(k%2?1-u:u),amp=[1.2,3,2,1.5,2.2,6,4,0][k],fr=[14,9,9,8,8,4,7,0][k];return[x,y+(k===4?Math.sin(u*TAU*8+i)*1.2:0),amp*Math.abs(Math.sin(u*Math.PI*fr+i))]}))]},
};
/* halové verze sdílí animaci s venkovní */
Object.assign(AN,{g43:AN.g12,g44:AN.g40,g45:AN.g10,g47:AN.g37,g48:AN.g13,g49:AN.g38});

/* kreslení */
const NS='http://www.w3.org/2000/svg';
function sv(tag,at,par){const e=document.createElementNS(NS,tag);for(const k in at)e.setAttribute(k,at[k]);if(par)par.appendChild(e);return e}
function drawStatic(g,s){
 const dia=()=>{sv('polygon',{points:[HM,B1,B2,B3].map(p=>p.join(',')).join(' '),fill:'none',stroke:'var(--line-strong)','stroke-width':.6},g);[B1,B2,B3].forEach(p=>sv('rect',{x:p[0]-1.8,y:p[1]-1.8,width:3.6,height:3.6,transform:`rotate(45 ${p[0]} ${p[1]})`,fill:'var(--surface)',stroke:'var(--ink)','stroke-width':.4},g));sv('polygon',{points:'48,55 52,55 52,57 50,58.5 48,57',fill:'var(--surface)',stroke:'var(--ink)','stroke-width':.4},g)};
 (s||[]).forEach(q=>{const [k,a,b,c,d,e]=q;
  if(k==='diamond')dia();
  else if(k==='cone')sv('polygon',{points:`${a},${b-2.2} ${a-1.7},${b+1.4} ${a+1.7},${b+1.4}`,fill:'var(--ball)',stroke:'var(--ball-ink)','stroke-width':.3},g);
  else if(k==='base')sv('rect',{x:a-1.8,y:b-1.8,width:3.6,height:3.6,transform:`rotate(45 ${a} ${b})`,fill:'var(--surface)',stroke:'var(--ink)','stroke-width':.4},g);
  else if(k==='home')sv('polygon',{points:`${a-2.5},${b-2} ${a+2.5},${b-2} ${a+2.5},${b} ${a},${b+1.6} ${a-2.5},${b}`,fill:'var(--surface)',stroke:'var(--ink)','stroke-width':.4},g);
  else if(k==='line'||k==='dash'||k==='net')sv('line',{x1:a,y1:b,x2:c,y2:d,stroke:k==='net'?'var(--muted)':'var(--line-strong)','stroke-width':k==='net'?1.2:.6,'stroke-dasharray':k==='line'?'':k==='net'?'1.5 .8':'2 1.5'},g);
  else if(k==='zone'){sv('rect',{x:a,y:b,width:c,height:d,fill:'var(--field)','fill-opacity':.1,stroke:'var(--field)','stroke-opacity':.4,'stroke-width':.4},g);if(e){const t=sv('text',{x:a+c/2,y:b+d/2+1.2,'text-anchor':'middle','font-size':3.2,fill:'var(--field)','font-weight':700},g);t.textContent=e}}
  else if(k==='rect')sv('rect',{x:a,y:b,width:c,height:d,fill:'none',stroke:'var(--line-strong)','stroke-width':.5,'stroke-dasharray':'2 1.5'},g);
  else if(k==='bucket')sv('rect',{x:a-2.4,y:b-2,width:4.8,height:4,rx:.8,fill:'var(--muted)'},g);
  else if(k==='hoop'||k==='ring')sv('circle',{cx:a,cy:b,r:c,fill:'none',stroke:k==='hoop'?'var(--ball)':'var(--line-strong)','stroke-width':k==='hoop'?.9:.5,'stroke-dasharray':k==='ring'?'2 1.5':''},g);
  else if(k==='tee'){sv('rect',{x:a-.5,y:b-4,width:1,height:7,fill:'var(--muted)'},g);sv('rect',{x:a-2.5,y:b+3,width:5,height:1.2,fill:'var(--muted)'},g)}
  else if(k==='grid'){for(let i=0;i<=3;i++){sv('line',{x1:a+i*c/3,y1:b,x2:a+i*c/3,y2:b+c,stroke:'var(--line-strong)','stroke-width':.5},g);sv('line',{x1:a,y1:b+i*c/3,x2:a+c,y2:b+i*c/3,stroke:'var(--line-strong)','stroke-width':.5},g)}}
  else if(k==='txt'||k==='big'){const t=sv('text',{x:a,y:b,'text-anchor':'middle','font-size':k==='big'?16:3,fill:'var(--muted)','font-weight':700,'font-family':'var(--f-disp)'},g);t.textContent=c}
 })}
function animate(box,id){
 const sp=AN[id];if(!sp)return false;
 box.innerHTML='';const svg=sv('svg',{viewBox:'0 0 100 62',class:'anim',role:'img','aria-label':'Animace průběhu'});box.appendChild(svg);
 sv('rect',{x:0,y:0,width:100,height:62,rx:3,fill:'var(--sunk)'},svg);
 const gs=sv('g',{},svg);drawStatic(gs,sp.s);
 const acts=(sp.a||[]).map(a=>{const g=sv('g',{},svg);let el={g};
  if(a.t==='b'){const br=a.r||1.15;el.sh=sv('ellipse',{rx:br*.95,ry:br*.52,fill:'var(--ink)','fill-opacity':.25},g);el.c=sv('circle',{r:br,fill:'var(--surface)',stroke:'var(--ink)','stroke-width':.35},g)}
  else if(a.t==='c'){el.c=sv('rect',{width:4.6,height:4.6,x:-2.3,y:-2.3,rx:.8,fill:'var(--ink)'},g);const t=sv('text',{y:1.2,'text-anchor':'middle','font-size':3.2,fill:'var(--bg)','font-weight':700},g);t.textContent='T'}
  else if(a.t==='spin'||a.t==='link'||a.t==='swing')el.l=sv('line',{stroke:a.t==='spin'?'var(--ball)':a.t==='link'?'var(--ball)':'var(--muted)','stroke-width':a.t==='spin'?1.4:a.t==='link'?1.2:1.3,'stroke-linecap':'round'},g);
  else if(a.t==='cone'){el.up=sv('polygon',{points:'0,-2.2 -1.7,1.4 1.7,1.4',fill:'var(--ball)',stroke:'var(--ball-ink)','stroke-width':.3},g);el.dn=sv('rect',{x:-2,y:-.8,width:4,height:1.6,rx:.4,fill:'var(--ball)',stroke:'var(--ball-ink)','stroke-width':.3},g)}
  else if(a.t==='dot')el.c=sv('circle',{r:1.6,fill:a.c==='k2'?'var(--team2)':'var(--field)'},g);
  else{if(a.tail)el.tl=sv('rect',{width:1,height:2.4,x:-.5,y:2,fill:'var(--ball)'},g);el.c=sv('circle',{r:2.3,stroke:'var(--surface)','stroke-width':.5},g)}
  return el});
 let fg=null;if(sp.fig){fg={g:sv('g',{},svg)};fg.bones=['M','A','B','L1','L2'].map(()=>sv('path',{fill:'none',stroke:'var(--ink)','stroke-width':1.6,'stroke-linecap':'round','stroke-linejoin':'round'},fg.g));fg.bat=sv('line',{stroke:'var(--muted)','stroke-width':1.6,'stroke-linecap':'round'},fg.g);fg.head=sv('circle',{r:3.4,fill:'var(--surface)',stroke:'var(--ink)','stroke-width':1.4},fg.g);fg.gl=sv('circle',{r:2.2,fill:'var(--muted)'},fg.g);fg.ball=sv('circle',{r:1.1,fill:'var(--surface)',stroke:'var(--ink)','stroke-width':.35},fg.g);sv('line',{x1:5,y1:58.3,x2:95,y2:58.3,stroke:'var(--line-strong)','stroke-width':.5},gs)}
 const cap=document.createElement('div');cap.className='acap';box.appendChild(cap);
 const ctl=document.createElement('button');ctl.className='btn ghost sm aplay';box.appendChild(ctl);
 let t0=performance.now(),paused=matchMedia('(prefers-reduced-motion: reduce)').matches,pt=.35,lastCap='';
 const pos=(a,t)=>a.f?a.f(t):kfAt(a.p,t,a.lin);
 function frame(t){
  (sp.a||[]).forEach((a,i)=>{const el=acts[i];
   const vis=(!a.show||(Array.isArray(a.show)?t>=a.show[0]&&t<=a.show[1]:t>=a.show))&&!(a.hide&&t>=a.hide[0]&&t<a.hide[1]);el.g.style.display=vis?'':'none';if(!vis)return;
   if(a.t==='spin'){const an=TAU*t*(a.rev||1);el.l.setAttribute('x1',a.x);el.l.setAttribute('y1',a.y);el.l.setAttribute('x2',a.x+Math.cos(an)*a.r);el.l.setAttribute('y2',a.y+Math.sin(an)*a.r);return}
   if(a.t==='link'){const p=pos(sp.a[a.a],t),q=pos(sp.a[a.b],t);el.l.setAttribute('x1',p[0]);el.l.setAttribute('y1',p[1]);el.l.setAttribute('x2',q[0]);el.l.setAttribute('y2',q[1]);return}
   if(a.t==='swing'){let an=-2.2;(a.at||[]).forEach(([s,e])=>{if(t>=s&&t<=e)an=-2.2+((t-s)/(e-s))*3.6;else if(t>e&&t<e+.05)an=1.4});let x=a.x,y=a.y;if(a.to&&t>=a.to[2]){el.l.setAttribute('x1',a.to[0]-3);el.l.setAttribute('y1',a.to[1]);el.l.setAttribute('x2',a.to[0]+3);el.l.setAttribute('y2',a.to[1]);return}
    el.l.setAttribute('x1',x);el.l.setAttribute('y1',y);el.l.setAttribute('x2',x+Math.cos(an)*6);el.l.setAttribute('y2',y+Math.sin(an)*6);return}
   if(a.t==='cone'){const d=(a.down||[]).some(([s,e])=>t>=s&&t<e);el.g.setAttribute('transform',`translate(${a.x} ${a.y})`);el.up.style.display=d?'none':'';el.dn.style.display=d?'':'none';return}
   if(a.t==='dot'){el.g.setAttribute('transform',`translate(${a.x} ${a.y})`);return}
   const [x,y,z]=pos(a,t);
   if(a.t==='b'){el.sh.setAttribute('cx',x);el.sh.setAttribute('cy',y+(a.r||1.15)*.52);el.c.setAttribute('cx',x);el.c.setAttribute('cy',y-(z||0)*.6);el.c.setAttribute('r',(a.r||1.15)+(z||0)*.03);return}
   el.g.setAttribute('transform',`translate(${x} ${y-(z||0)*.3})`);
   if(el.c&&a.t!=='c'){const ty=(a.to&&t>=a.at)?a.to:a.t;el.c.setAttribute('fill',ty==='k2'?'var(--team2)':ty==='x'?'var(--warn)':'var(--field)')}
  });
  if(fg){const o=fig(poseAt(sp.fig,t)),P=q=>q[0].toFixed(2)+' '+q[1].toFixed(2);
   fg.bones[0].setAttribute('d',`M${P(o.hip)}L${P(o.neck)}`);fg.bones[1].setAttribute('d',`M${P(o.neck)}L${P(o.le)}L${P(o.lh)}`);fg.bones[2].setAttribute('d',`M${P(o.neck)}L${P(o.re)}L${P(o.rh)}`);
   fg.bones[3].setAttribute('d',`M${P(o.hip)}L${P(o.lk)}L${P(o.lf)}`);fg.bones[4].setAttribute('d',`M${P(o.hip)}L${P(o.rk)}L${P(o.rf)}`);
   fg.head.setAttribute('cx',o.head[0]);fg.head.setAttribute('cy',o.head[1]);const po=poseAt(sp.fig,t);
   fg.gl.style.display=po.glove>.5?'':'none';fg.gl.setAttribute('cx',o.lh[0]);fg.gl.setAttribute('cy',o.lh[1]);
   fg.ball.style.display=po.ball>.5?'':'none';fg.ball.setAttribute('cx',o.rh[0]);fg.ball.setAttribute('cy',o.rh[1]);
   if(o.be){fg.bat.style.display='';fg.bat.setAttribute('x1',o.rh[0]);fg.bat.setAttribute('y1',o.rh[1]);fg.bat.setAttribute('x2',o.be[0]);fg.bat.setAttribute('y2',o.be[1])}else fg.bat.style.display='none'}
  let c='';(sp.cap||[]).forEach(([s,x])=>{if(t>=s)c=x});if(c!==lastCap){cap.textContent=c;lastCap=c}
 }
 const setBtn=()=>{ctl.textContent=paused?'▶ Přehrát':'❚❚ Pauza';ctl.setAttribute('aria-label',paused?'Přehrát animaci':'Pozastavit animaci')};
 ctl.addEventListener('click',e=>{e.stopPropagation();paused=!paused;if(!paused)t0=performance.now()-pt*sp.d*1000;setBtn()});setBtn();
 function loop(now){if(!svg.isConnected)return;if(!paused){pt=((now-t0)/1000/sp.d)%1}frame(pt);requestAnimationFrame(loop)}
 frame(pt);requestAnimationFrame(loop);return true}

/* ===== Šablony délky tréninku ===== */
const TPL={
 30:[['start',2],['warm',6],['skill',14],['game',5],['end',3]],
 45:[['start',3],['warm',6],['skillr',7],['skill',16],['game',8],['end',5]],
 60:[['start',3],['warm',7],['skillr',8],['skill',22],['game',8],['match',7],['end',5]],
 75:[['start',3],['warm',7],['skillr',9],['skill',24],['drink',3],['game',9],['match',14],['end',6]],
 90:[['start',3],['warm',8],['skillr',10],['skill',28],['drink',3],['game',10],['game',8],['match',14],['end',6]]
};
const BT={start:'Nástup',warm:'Rozehřátí',skillr:'Rutina dovedností',skill:'Dovednosti',drink:'Pauza',game:'Hra',match:'Mini zápas',end:'Závěr'};
const GL='ABCDEFGH';
/* úrovně dětí: Orlíci (začátečníci) → Orli → Orliska (nejzkušenější) */
const LVL={n:'Orlíci',m:'Orli',j:'Orliska'};const LVL_NEXT={'':'n',n:'m',m:'j',j:''};

/* ===== Pomocníci ===== */
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const planTitle=p=>(p&&p.name&&p.name.trim())||('Trénink '+fmtDate(p&&p.date));
const fmtDate=s=>{if(!s)return'';const [y,m,d]=s.split('-');return (+d)+'. '+(+m)+'. '+y};
const clone=x=>JSON.parse(JSON.stringify(x));
const ls={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let toastT;function toast(m){const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>t.hidden=true,2600)}

/* ===== Stav ===== */
const S={
 tab:(t=>t==='team'?'set':t)(ls.get('u7-tab','plan')),teamId:ls.get('u7-team',null),
 teams:{},custom:{},plans:{},ready:false,mode:'local',
 draft:Object.assign({week:0,tpl:'',minutes:60,coachSel:{},guests:{},present:{},focus:['hazeni','chytani'],venue:'venku',date:today()},ls.get('u7-draft',{})),
 hist:{fav:false,focus:'all',q:'',sea:true,mine:false},
 tpls:{},tplForm:false,openRate:false,
 pref:Object.assign({theme:'',wake:true,voice:true},ls.get('u7-pref',{})),mv:null,
 plan:ls.get('u7-plan',null),sel:null,lib:{kind:'all',cat:'all',age:'all',q:''},ages:{},gear:{},
 run:Object.assign({i:0,left:null,endAt:null,running:false,auto:true},ls.get('u7-run',{})),
 confirm:null,imp:null,mk:null,addNew:false
};
S.draft.date=today();if(!S.draft.coachSel)S.draft.coachSel={};if(!S.draft.guests)S.draft.guests={};
let prefHook=()=>{};
function savePref(){ls.set('u7-pref',S.pref);prefHook()}
function applyTheme(init){const r=document.documentElement;const t=S.pref.theme||'';if(t)r.dataset.theme=t;else if(!init)delete r.dataset.theme;const b=document.getElementById('sunBtn');if(b){b.classList.toggle('on',t==='sun');b.setAttribute('aria-pressed',String(t==='sun'))}}
const saveDraft=()=>ls.set('u7-draft',S.draft);
/* Víc rozpracovaných tréninků v jednom telefonu: OPEN[id] = {plan, run, gear, at} */
let OPEN=ls.get('u7-open',{})||{};
const saveOpen=()=>ls.set('u7-open',OPEN);
const savePlan=()=>{ls.set('u7-plan',S.plan);if(S.plan&&S.plan.id){OPEN[S.plan.id]=Object.assign({},OPEN[S.plan.id],{plan:S.plan,run:S.run,gear:S.gear,at:Date.now()});saveOpen()}};
const saveRun=()=>{ls.set('u7-run',S.run);if(S.plan&&OPEN[S.plan.id]){OPEN[S.plan.id].run=S.run;saveOpen()}};
if(S.plan&&S.plan.id&&!OPEN[S.plan.id]){OPEN[S.plan.id]={plan:S.plan,run:S.run,at:Date.now()};saveOpen()}
/* naplánovaný (uložený, ještě neproběhl) = st:'plan'; uzavřený = st:'done' nebo bez st (starší) */
const isPlanned=p=>!!p&&p.st==='plan';
const plannedAll=()=>Object.entries(S.plans).filter(([,p])=>isPlanned(p)&&planTeams(p).includes(S.teamId)).sort((a,b)=>(a[1].date||'').localeCompare(b[1].date||''));
const openList=()=>Object.values(OPEN).filter(e=>e&&e.plan&&e.plan.id).sort((a,b)=>(a.plan.date||'').localeCompare(b.plan.date||'')||(a.at||0)-(b.at||0));
function parkCurrent(){if(!S.plan)return;if(S.run.running&&S.run.endAt){S.run.left=Math.max(0,S.run.endAt-Date.now());S.run.running=false;S.run.endAt=null;try{lock(false)}catch(e){}}
 if(OPEN[S.plan.id]){OPEN[S.plan.id].run=clone(S.run);OPEN[S.plan.id].gear=S.gear;saveOpen()}}
function switchPlan(id){const e=OPEN[id];if(!e)return;if(S.plan&&S.plan.id===id)return;parkCurrent();S.plan=e.plan;S.run=Object.assign({i:0,left:null,endAt:null,running:false,auto:true},e.run||{},{running:false,endAt:null});S.gear=e.gear||{};S.sel=null;S.openRate=false;S.confirm=null;
 ls.set('u7-plan',S.plan);ls.set('u7-run',S.run);render(true)}
function closePlan(id){delete OPEN[id];saveOpen();if(S.plan&&S.plan.id===id){const o=openList();const nx=o[o.length-1];if(nx){S.plan=null;switchPlan(nx.plan.id)}else{S.plan=null;S.run={i:0,left:null,endAt:null,running:false,auto:S.run.auto};ls.set('u7-plan',null);ls.set('u7-run',S.run)}}}
const openLabel=p=>(p.age?p.age+' · ':'')+planTeams(p).map(t=>tShort(t)).join('+')+' · '+fmtDate(p.date).replace(/ \d{4}$/,'');
const stale=e=>{const d=new Date(e.plan.date+'T12:00');return (new Date(today()+'T12:00')-d)/864e5>3};
function vOpenBar(){const L=openList();if(L.length<2&&!S.addNew)return '';const old=L.filter(e=>stale(e)&&(!S.plan||e.plan.id!==S.plan.id));
 return `<div class="openbar">${L.map(e=>{const cur=S.plan&&e.plan.id===S.plan.id,r=e.run||{},tm=cur?(S.run.running||S.run.left!=null):(r.left!=null);return `<button class="chip ${cur?'on':''}" data-a="popen" data-v="${esc(e.plan.id)}" aria-pressed="${cur}">${tm?'⏱ ':''}${esc(openLabel(e.plan))}</button>`}).join('')}${canPlan()?'<button class="chip" data-a="pnew">+ Nový</button>':''}
  ${old.length?`<span class="small muted">${old.length} ${old.length===1?'starý trénink':'staré tréninky'}</span><button class="btn ghost sm" data-a="pstale">Smazat staré</button>`:''}</div>`}

let ACT={};
function rebuildActs(){ACT={};A.forEach(a=>ACT[a.id]=a);Object.entries(S.custom).forEach(([id,c])=>{ACT['c_'+id]=Object.assign({},c,{id:'c_'+id,custom:id})})}
rebuildActs();
const acts=()=>Object.values(ACT);
const agDef=a=>a.ag||['U6','U7'];
const agOf=a=>{const o=S.ages&&S.ages[a.id];return o&&Array.isArray(o.ag)&&o.ag.length?o.ag:agDef(a)};
const agTxt=a=>agOf(a).join(' · ');
const actName=id=>{const a=ACT[id];return a?a.n:'(smazaná položka)'};

/* ===== Úložiště: sdílená databáze, jinak prohlížeč ===== */
function syncLine(){const el=$('#sync');el.textContent=PARENT?'Pro rodiče':!W.role?'Přihlášení':S.mode==='err'?'Chybí oprávnění: '+Object.keys(W.denied).filter(k=>k!=='photos').map(k=>DEN_NAME[k]||k).join(', '):whoLabel()+(W.online?'':' · offline, uloží se po připojení');el.dataset.st=PARENT||!W.role?'':S.mode==='err'||!W.online?'off':'on'}
function fixTeam(){const ids=Object.keys(S.teams);if(!ids.length)return;if(!S.teams[S.teamId]){S.teamId=ids.sort((a,b)=>(S.teams[a].name||'').localeCompare(S.teams[b].name||''))[0];ls.set('u7-team',S.teamId)}}
const team=()=>S.teams[S.teamId]||null;
/* hráči bez čísla dresu mají v zápisníku num začínající „~“ */
const noNum=n=>String(n)[0]==='~';
const numShort=n=>noNum(n)?'–':String(n);
const sortPl=list=>list.slice().sort((a,b)=>{const x=noNum(a.num),y=noNum(b.num);if(x!==y)return x?1:-1;if(x)return(a.name||'').localeCompare(b.name||'','cs');return(+a.num)-(+b.num)});
const players=()=>{const t=team();return t&&Array.isArray(t.players)?sortPl(t.players):[]};
/* trenéři týmu: [{id,name}], starší zápis jako pole jmen */
function coachesOf(t){return (t&&Array.isArray(t.coaches)?t.coaches:[]).map((c,i)=>typeof c==='string'?{id:'s'+i+'_'+c,name:c}:c).filter(c=>c&&c.name)}
/* ===== Společný trénink více týmů ===== */
function selTeams(){let s=(S.draft.teamsSel||[]).filter(id=>S.teams[id]);if(!s.length&&S.teams[S.teamId])s=[S.teamId];return s.slice().sort((a,b)=>(S.teams[a].name||'').localeCompare(S.teams[b].name||''))}
const selKey=()=>selTeams().join('+');
const tName=tid=>(S.teams[tid]&&S.teams[tid].name)||'Tým';
const tShort=tid=>{const w=tName(tid).trim().split(/\s+/);return w[w.length-1]};
const plOf=tid=>{const t=S.teams[tid];return t&&Array.isArray(t.players)?sortPl(t.players):[]};
function presentOf(tid){const all=plOf(tid).map(p=>p.num);const p=S.draft.present[tid];return p?all.filter(n=>p.includes(n)):all}
const K=(tid,num)=>tid+'|'+num;
const nameKey=x=>String(x||'').trim().toLowerCase();
/* zobrazované jméno dítěte: přezdívka ze Scorekeeperu, když je vyplněná, jinak jméno */
const dn=p=>p?(String(p.nick||'').trim()||p.name||''):'';
const presentKeys=()=>selTeams().flatMap(tid=>presentOf(tid).map(n=>K(tid,n)));
const planTeams=p=>p&&Array.isArray(p.teams)&&p.teams.length?p.teams:[p&&p.team];
function kid(key,plan){key=String(key);const i=key.indexOf('|');const tid=i<0?((plan&&plan.team)||S.teamId):key.slice(0,i),num=i<0?key:key.slice(i+1);const p=plOf(tid).find(x=>x.num===num);return{tid,num,name:p?p.name:'',dn:p?dn(p):'',lvl:p&&p.lvl||''}}
const normKey=(k,plan)=>{const x=kid(k,plan);return K(x.tid,x.num)};
function coachPool(){const seen=new Set(),out=[];selTeams().forEach(tid=>coachesOf(S.teams[tid]).forEach(c=>{const n=c.name.toLowerCase();if(seen.has(n))return;seen.add(n);out.push({key:K(tid,c.id),name:c.name})}));return out}
function coachSelIds(){const all=coachPool().map(c=>c.key);const s=S.draft.coachSel[selKey()];return s?all.filter(k=>s.includes(k)):all}
const guests=()=>S.draft.guests[selKey()]||[];
function coachNames(){const sel=coachSelIds();const out=coachPool().filter(c=>sel.includes(c.key)).map(c=>c.name).concat(guests());return out.length?out:['Trenér']}
const coachCount=()=>coachNames().length;
/* skupiny: Auto = každý trenér má svou skupinu; ručně = zvolený počet skupin a kdo je u které (S.draft.grp[selKey()]={n,at:{jméno:index}}) */
const gCfg=()=>{const g=S.draft.grp&&S.draft.grp[selKey()];return g&&g.n>=1?g:null};
function groupPlan(){const names=coachNames(),c=gCfg();
 if(!c){const G=names.length>=2?names.length:1;return{G,gco:G>1?names.map(n=>[n]):[names.filter(n=>n!=='Trenér')]}}
 const real=names.filter(n=>n!=='Trenér'),G=Math.min(GL.length,c.n),gco=Array.from({length:G},()=>[]),at=c.at||{},ok=n=>at[n]!=null&&at[n]<G;
 real.filter(ok).forEach(n=>gco[at[n]].push(n));
 real.filter(n=>!ok(n)).forEach(n=>{let gi=0;gco.forEach((g,i)=>{if(g.length<gco[gi].length)gi=i});gco[gi].push(n)});
 return{G,gco}}
/* trenéři u skupiny i (starší tréninky bez p.gco: jeden trenér na skupinu podle pořadí) */
const gCo=(p,i)=>p&&p.gco?(p.gco[i]||[]).join(' + '):(p&&p.coaches||[])[i]||'';
function restoreGrp(p){const k=selKey(),g=S.draft.grp||(S.draft.grp={});if(p&&p.gman&&p.gco){const at={};p.gco.forEach((x,i)=>x.forEach(n=>at[n]=i));g[k]={n:p.gco.length,at}}else delete g[k]}
function vGrpCfg(live){const gp=groupPlan(),c=gCfg(),names=coachNames().filter(n=>n!=='Trenér'),pr=live&&S.plan?(S.plan.present||[]).length:presentKeys().length,max=Math.min(GL.length,Math.max(4,names.length+1));
 return `<div class="field gcfg"><span class="label">Skupiny</span><div class="seg sm" role="group" aria-label="Počet skupin"><button data-a="gn" data-v="0" class="${!c?'on':''}" aria-pressed="${!c}">Auto</button>${Array.from({length:max},(_,i)=>i+1).map(n=>`<button data-a="gn" data-v="${n}" class="${c&&c.n===n?'on':''}" aria-pressed="${!!(c&&c.n===n)}">${n}</button>`).join('')}</div>
  <span class="small muted">${!c?(gp.G>1?'Auto: každý trenér má svou skupinu.':'Auto: jedna skupina, všechny děti spolu.'):gp.G>1?'Počet skupin volíš ty. Klepnutím na písmeno určíš, u které skupiny trenér bude.':'Jedna skupina, všechny děti spolu.'}${gp.G>1&&pr?' Dovednosti ve skupinách: '+splitText(pr,gp.G)+'.':''}</span>
  ${c&&gp.G>1&&names.length?`<div class="gasg">${names.map(n=>{const gi=gp.gco.findIndex(g=>g.includes(n));return `<div class="gasg-r"><span>${esc(n)}</span><div class="seg sm" role="group" aria-label="Skupina pro ${esc(n)}">${gp.gco.map((g,i)=>`<button data-a="gat" data-v="${i}" data-n="${esc(n)}" class="${gi===i?'on':''}" aria-pressed="${gi===i}">${GL[i]}</button>`).join('')}</div></div>`}).join('')}</div>`:''}
  ${gp.G>1?`<span class="small">${gp.gco.map((g,i)=>`<b>${GL[i]}</b> ${g.length?esc(g.join(' + ')):'bez trenéra'}`).join(' · ')}</span>`:''}
  ${gp.G>1&&gp.gco.some(g=>!g.length)?`<p class="warnnote">Skupina ${gp.gco.map((g,i)=>g.length?'':GL[i]).filter(Boolean).join(', ')} nemá trenéra.</p>`:''}</div>`}
const grpChanged=()=>{if(S.tab==='train'&&S.plan)applyCoaches();else render(true)};
/* trenéři z jiných týmů (kategorií) k zapůjčení, když jsou na tréninku méně než 2 trenéři */
const realCoaches=()=>coachSelIds().length+guests().length;
function borrowPool(){const sel=selTeams(),have=new Set(coachPool().map(c=>c.name.toLowerCase()).concat(guests().map(g=>g.toLowerCase()))),out=[],seen=new Set();
 Object.keys(S.teams).filter(t=>!sel.includes(t)).sort((a,b)=>tName(a).localeCompare(tName(b),'cs')).forEach(tid=>coachesOf(S.teams[tid]).forEach(c=>{const n=c.name.toLowerCase();if(have.has(n)||seen.has(n))return;seen.add(n);out.push({name:c.name,tid})}));return out}
function vBorrow(){if(realCoaches()>=2)return'';const b=borrowPool();if(!b.length)return'';
 return `<div class="borrow"><span class="small"><b>Méně než 2 trenéři</b> – můžeš si na tento trénink půjčit trenéra z jiného týmu:</span><div class="kids">${b.map(c=>`<button class="chip coach off" data-a="borrow" data-v="${esc(c.name)}">+ ${esc(c.name)} <span class="guest">${esc(tShort(c.tid))}</span></button>`).join('')}</div></div>`}

/* ===== Generátor ===== */
function recentIds(){const s=new Set(),st=selTeams();Object.values(S.plans).filter(p=>planTeams(p).some(t=>st.includes(t))).sort((a,b)=>(b.date||'').localeCompare(a.date||'')).slice(0,2).forEach(p=>(p.blocks||[]).forEach(b=>(b.items||[]).forEach(i=>s.add(i))));return s}
const teamAge=tid=>/U\s?6/i.test(tName(tid))?'U6':'U7';
const kidAge=(tid,p)=>AGES.includes(p&&p.ag)?p.ag:teamAge(tid);
const autoAge=()=>{const ts=selTeams();if(ts.some(t=>teamAge(t)==='U6'))return'U6';const pr=presentKeys().map(k=>kid(k));return pr.length&&pr.every(x=>kidAge(x.tid,plOf(x.tid).find(q=>q.num===x.num))==='U6')?'U6':'U7'};
const dAge=()=>{const a=(S.draft.ageBy||{})[selKey()];return AGES.includes(a)?a:AGES.includes(S.draft.age)?S.draft.age:''};
const draftAge=()=>dAge()||autoAge();
function ctx(p){const d=S.draft;return{age:(p&&p.age)||draftAge(),kids:presentKeys().length,coaches:coachCount(),groups:groupPlan().G,venue:d.venue,focus:d.focus.length?d.focus:FOCUS.slice(),recent:recentIds(),used:new Set()}}
function fits(a,c,kids){if(c.age&&!agOf(a).includes(c.age))return false;if((a.kids||1)>(kids==null?c.kids:kids))return false;if(a.out&&c.venue==='hala')return false;if(a.hala&&c.venue!=='hala')return false;if((a.co||1)>c.coaches)return false;return true}
function score(a,c,cat){let s=Math.random()*1.5;const tags=[a.c].concat(a.t||[]);
 if(cat){if(a.c===cat)s+=4;else if(tags.includes(cat))s+=2}
 else if(c.focus.includes(a.c))s+=3;else if(tags.some(t=>c.focus.includes(t)))s+=1.5;
 const rt=RS[a.id];if(rt)s+=Math.max(-2,Math.min(2,rt.up-rt.down))*.8;
 if(c.recent.has(a.id))s-=2.5;if(c.used.has(a.id))s-=100;return s}
function best(list,c,cat){list=list.filter(a=>!a.noauto);if(!list.length)return null;let b=null,bs=-1e9;list.forEach(a=>{const s=score(a,c,cat);if(s>bs){bs=s;b=a}});if(b)c.used.add(b.id);return b}
const isWarm=a=>(a.k==='game'||a.k==='seq')&&(a.c==='warm'||(a.t||[]).includes('warm'));
const pools={
 warm:c=>acts().filter(a=>isWarm(a)&&fits(a,c)),
 station:(c,size)=>acts().filter(a=>a.st&&a.k!=='routine'&&a.c!=='warm'&&fits(a,c,size)),
 seq:c=>acts().filter(a=>a.st&&a.k!=='routine'&&a.c!=='warm'&&fits(a,c)),
 skillr:c=>acts().filter(a=>a.k==='seq'&&a.c!=='warm'&&fits(a,c)),
 game:c=>acts().filter(a=>a.k==='game'&&a.c!=='warm'&&!a.match&&!a.st&&fits(a,c)),
 gameAny:c=>acts().filter(a=>a.k==='game'&&!a.match&&fits(a,c)),
 match:c=>acts().filter(a=>a.match&&fits(a,c)),
 start:c=>acts().filter(a=>a.k==='routine'&&a.slot==='start'),
 drink:c=>acts().filter(a=>a.k==='routine'&&a.slot==='drink'),
 end:c=>acts().filter(a=>a.k==='routine'&&a.slot==='end')
};
function groupSize(c){return Math.max(1,Math.floor(c.kids/Math.max(1,c.groups||c.coaches)))}
function pickStations(c,n){const size=groupSize(c),out=[];for(let i=0;i<n;i++){const cat=c.focus[i%c.focus.length];const pool=pools.station(c,size).filter(a=>!c.used.has(a.id));const a=best(pool,c,cat)||best(pools.station(c,1).filter(a=>!c.used.has(a.id)),c,cat);if(a)out.push(a.id)}return out}
function generate(){
 const prevId=S.plan&&S.plan.id;parkCurrent();
 const c=ctx(),gp=groupPlan();const blocks=[],G=gp.G;RS=rateStats();
 if(!c.kids){toast('Označ aspoň jedno přítomné dítě.');return}
 const tp=S.draft.tpl&&S.tpls[S.draft.tpl],struct=tp?tp.blocks.map(b=>[b.type,+b.min||5,b.mode]):TPL[S.draft.minutes];
 const wk=S.draft.week?SEASON[S.draft.week-1]:null,must=(wk?wk.must:[]).filter(id=>ACT[id]&&agOf(ACT[id]).includes(c.age));must.forEach(id=>c.used.add(id));
 const hasR=struct.some(x=>x[0]==='skillr');
 const mSeq=must.filter(id=>ACT[id].k==='seq'&&hasR),mMatch=must.filter(id=>ACT[id].match),mGame=must.filter(id=>ACT[id].k==='game'&&!ACT[id].st&&!ACT[id].match),mSt=must.filter(id=>!mSeq.includes(id)&&!mMatch.includes(id)&&!mGame.includes(id));
 struct.forEach(([type,min])=>{
  let b={id:uid(),type,min,items:[],mode:'same'};
  if(type==='skillr'&&mSeq.length){b.items=[mSeq.shift()];blocks.push(b);return}
  if(type==='match'&&mMatch.length){b.items=[mMatch.shift()];blocks.push(b);return}
  if(type==='game'&&mGame.length){b.items=[mGame.shift()];blocks.push(b);return}
  if(type==='start'){const a=ACT.r01;c.used.add('r01');b.items=[a.id]}
  else if(type==='warm'){const a=best(pools.warm(c),c);if(a)b.items=[a.id]}
  else if(type==='skillr'){const a=best(pools.skillr(c),c);if(a)b.items=[a.id]}
  else if(type==='skill'){
   const pre=mSt.splice(0,G>=2?G:9);
   if(G>=2){b.mode='st';b.items=pre.concat(pickStations(c,G-pre.length))}
   else{b.items=pre.slice();const k=Math.max(1,Math.round(min/8))-pre.length;for(let i=0;i<k;i++){const a=best(pools.seq(c).filter(x=>!c.used.has(x.id)),c,c.focus[i%c.focus.length]);if(a)b.items.push(a.id)}}
  }
  else if(type==='game'){const a=best(pools.game(c).filter(x=>!c.used.has(x.id)),c)||best(pools.gameAny(c).filter(x=>!c.used.has(x.id)),c);if(a)b.items=[a.id]}
  else if(type==='match'){const m=best(pools.match(c),c)||best(acts().filter(a=>['g12','g10','g43','g45'].includes(a.id)&&!(a.out&&c.venue==='hala')&&!(a.hala&&c.venue!=='hala')),c);if(m)b.items=[m.id]}
  else if(type==='drink'){b.items=['r04']}
  else if(type==='end'){b.items=['r06']}
  if(b.items.length)blocks.push(b)
 });
 const names=coachNames();
 const ts=selTeams();S.plan={id:uid(),name:(S.draft.name||'').trim()||(wk?'Týden '+S.draft.week+': '+wk.n:''),week:S.draft.week||0,team:ts[0],teams:ts,date:S.draft.date,minutes:tp?tplMin(tp):S.draft.minutes,age:c.age,season:SEA().name||'',coaches:names,gco:gp.gco,gman:!!gCfg(),focus:S.draft.focus.slice(),venue:S.draft.venue,present:presentKeys(),blocks,groups:makeGroups(presentKeys(),G,S.draft.mix!==false)};
 if(tp)S.plan.blocks.forEach((b,i)=>{const want=(tp.blocks[i]||{}).mode;if(want&&MODEABLE.includes(b.type)&&want!==(b.mode==='st'?'st':'same')&&!(want==='st'&&nG(S.plan)<2))setMode(b,want)});
 S.gear={};S.openRate=false;S.run={i:0,left:null,endAt:null,running:false,auto:S.run.auto};saveRun();if(prevId&&!S.addNew&&prevId!==S.plan.id){delete OPEN[prevId]}const added=S.addNew&&prevId;S.addNew=false;savePlan();actions.tab('train');toast(added?'Další trénink sestaven. Přepínáš nahoře.':'Trénink sestaven.')
}
function selectCoachesByNames(names){const cs=coachPool(),k=selKey();S.draft.coachSel[k]=cs.filter(c=>names.includes(c.name)).map(c=>c.key);S.draft.guests[k]=names.filter(n=>n!=='Trenér'&&!cs.some(c=>c.name===n))}
function makeGroups(keys,n,mix){
 n=Math.max(1,n);const lv=x=>kid(x).lvl;
 const lvOrd=a=>['j','m','','n'].flatMap(l=>shuffle(a.filter(x=>(LVL[lv(x)]?lv(x):'')===l)));
 const tids=[...new Set(keys.map(k=>kid(k).tid))];
 if(mix===false&&tids.length>1){/* týmy zvlášť: skupiny plněné po týmech, stejně velké */
  const ord=tids.flatMap(t=>lvOrd(keys.filter(k=>kid(k).tid===t))),b=Math.floor(ord.length/n),r=ord.length%n,out=[];let i=0;
  for(let gi=0;gi<n;gi++){const sz=b+(gi<r?1:0);out.push(ord.slice(i,i+sz));i+=sz}return out}
 const order=lvOrd(keys);
 const g=Array.from({length:n},()=>[]);let i=0,dir=1;
 order.forEach(x=>{g[i].push(x);if(n>1){i+=dir;if(i===n){i=n-1;dir=-1}else if(i<0){i=0;dir=1}}});
 return g}
const nG=p=>Math.max(1,(p&&p.groups||[]).length);
const MODEABLE=['warm','skill','skillr','game'];
/* režim bloku: 'same' = všichni stejné cvičení (ve skupinách se svým trenérem), 'st' = skupiny, každá jinak (rotace) */
function setMode(b,v){const p=S.plan,G=nG(p);
 if(v==='st'){if(G<2){toast('Stanoviště potřebují aspoň dvě skupiny.');return}
  const c=ctx();p.blocks.forEach(x=>{if(x!==b)x.items.forEach(i=>c.used.add(i))});const keep=b.items.filter(id=>ACT[id]&&ACT[id].k!=='routine').slice(0,G);keep.forEach(i=>c.used.add(i));
  for(let i=keep.length;i<G;i++){const a=best(pools.station(c,1).filter(x=>!c.used.has(x.id)),c,c.focus[i%c.focus.length]);if(a)keep.push(a.id)}
  b.items=keep;b.mode='st'}
 else{b.mode='same';b.items=b.items.slice(0,Math.max(1,Math.floor(b.min/5)))}}
function fitBlocks(){const p=S.plan,G=nG(p);p.blocks.forEach(b=>{if(b.mode==='st'&&b.items.length!==G){if(G<2)setMode(b,'same');else setMode(b,'st')}})}
const stepsHtml=a=>`<ol class="steps-list">${a.steps.map(x=>`<li><b>${esc(x.n)}</b> · ${x.min} min<br><span class="small">${esc(x.d)}</span></li>`).join('')}</ol>`;
function mountAnims(root){if(!root)return;root.querySelectorAll('[data-anim]').forEach(el=>{try{animate(el,el.dataset.anim)}catch(e){el.remove()}})}
function rotInfo(b){const n=b.items.length||1;const rot=Math.min(n,Math.max(1,Math.floor(b.min/5)));const rotMin=Math.floor(b.min/rot);return{n,rot,rotMin,last:b.min-rotMin*(rot-1)}}
const ROUT=['start','drink','end'];
/* any: pro výběr ze seznamu a přidání nabídne u organizačních bloků všechny rutiny, náhodná výměna drží typ (nástup/pauza/závěr) */
function blockPool(b,c,any){
 if(any&&ROUT.includes(b.type))return acts().filter(a=>a.k==='routine');
 if(b.mode==='st')return pools.station(c,groupSize(c));
 if(b.type==='warm')return pools.warm(c);
 if(b.type==='skillr')return pools.skillr(c);
 if(b.type==='skill')return pools.seq(c);
 if(b.type==='game')return pools.gameAny(c);
 if(b.type==='match')return pools.match(c).concat(acts().filter(a=>['g12','g10','g43','g45'].includes(a.id)&&!(a.out&&c.venue==='hala')&&!(a.hala&&c.venue!=='hala')));
 return pools[b.type]?pools[b.type](c):[]}
/* ===== Úprava bloků v Tréninku ===== */
const PICKABLE=['warm','skillr','skill','game','match','start','drink','end'];
const BMIN={start:3,warm:7,skillr:8,skill:15,game:8,match:12,drink:3,end:4};
function fillBlock(b,bi){const p=S.plan,c=ctx(p),G=nG(p);p.blocks.forEach((x,i)=>{if(i!==bi)x.items.forEach(id=>c.used.add(id))});RS=rateStats();b.items=[];b.mode='same';
 if(b.type==='start')b.items=['r01'];else if(b.type==='drink')b.items=['r04'];else if(b.type==='end')b.items=['r06'];
 else if(b.type==='skill'&&G>=2){b.mode='st';b.items=pickStations(c,G)}
 else{const a=best(blockPool(b,c).filter(x=>!c.used.has(x.id)),c);if(a)b.items=[a.id]}
 return b.items.length>0}
function setBlockType(bi,type){const p=S.plan,b=p.blocks[bi];if(!b||!BT[type]||b.type===type)return;const old={type:b.type,items:b.items,mode:b.mode,min:b.min};b.type=type;b.min=BMIN[type]||b.min;
 if(!fillBlock(b,bi)){Object.assign(b,old);toast('Pro tento typ bloku teď není vhodná položka.');}savePlan();render(true)}
function addBlock(type){const p=S.plan;if(!p||!BT[type])return;const B=p.blocks,b={id:uid(),type,min:BMIN[type]||8,items:[],mode:'same'};
 const endI=B.findIndex(x=>x.type==='end'),at=type==='start'?0:type==='end'?B.length:endI<0?B.length:endI;B.splice(at,0,b);
 if(!fillBlock(b,at)){B.splice(at,1);toast('Pro tento typ bloku teď není vhodná položka.');return}savePlan();render(true)}
function openPick(bi,si){const p=S.plan,b=p&&p.blocks[bi];if(!b)return;S.pk={bi,si,q:'',k:'all',cat:'all'};const add=si>=b.items.length,sh=$('#sheet');
 sh.innerHTML=`<div role="dialog" aria-modal="true" aria-label="Vybrat položku"><div class="sumline"><h2>${add?'Přidat':'Vybrat'} · ${esc(BT[b.type]||'')}${b.mode==='st'?' · stanoviště '+(si+1):''}</h2><button class="ib" data-a="close" aria-label="Zavřít">✕</button></div>
  <p class="small muted">Vybrat jde cokoliv z knihovny. ★ = doporučené pro tento blok${p.age?', kategorii '+p.age:''} a počet dětí.</p>
  <input type="search" id="pkq" data-c="pkq" placeholder="Hledat podle názvu" aria-label="Hledat podle názvu" autocomplete="off">
  <div id="pkF" style="max-width:100%;overflow:hidden;display:grid;gap:4px"></div><div class="lib-list" id="pkList"></div></div>`;
 sh.hidden=false;sh.dataset.id='';pkRefresh()}
const pkNorm=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
function pkRefresh(){const P=S.pk,f=$('#pkF');if(!P||!f)return;
 f.innerHTML=`<div class="row hs">${[['all','Vše'],['fit','★ Doporučené'],['game','Hry'],['drill','Cviky'],['seq','Rutiny'],['routine','Organizace']].map(([k,l])=>`<button class="chip ${P.k===k?'on':''}" data-a="pkk" data-v="${k}" aria-pressed="${P.k===k}">${l}</button>`).join('')}</div>
  <div class="row hs">${[['all','Všechny oblasti']].concat(Object.entries(CATS)).map(([k,l])=>`<button class="chip ${P.cat===k?'on':''}" data-a="pkc" data-v="${k}" aria-pressed="${P.cat===k}">${l}</button>`).join('')}</div>`;
 renderPickList()}
function renderPickList(){const P=S.pk,el=$('#pkList'),p=S.plan,b=P&&p&&p.blocks[P.bi];if(!el||!b)return;
 const c=ctx(p),fit=new Set(blockPool(b,c,1).map(a=>a.id)),used=new Set(p.blocks.flatMap(x=>x.items)),cur=b.items[P.si],q=pkNorm(P.q.trim());
 const list=acts().filter(a=>(P.k==='all'||(P.k==='fit'?fit.has(a.id):a.k===P.k))&&(P.cat==='all'||a.c===P.cat||(a.t||[]).includes(P.cat))&&(!q||pkNorm(a.n+' '+(a.v||'')).includes(q)))
  .sort((x,y)=>(y.id===cur)-(x.id===cur)||x.n.localeCompare(y.n,'cs'));
 el.innerHTML=list.length?`<p class="small muted">${list.length} položek</p>`+list.map(a=>`<button class="item ${a.id===cur?'cur':''}" data-a="pickset" data-v="${a.id}" data-b="${P.bi}" data-s="${P.si}"><h3>${fit.has(a.id)?'<span aria-label="doporučené">★</span> ':''}${esc(a.n)}${a.id===cur?' <span class="lvl">teď</span>':''}</h3><span class="kb ${a.k}">${KINDS[a.k]}</span><span class="meta">${CATS[a.c]||''} · ${a.min} min${a.out?' · venku':''}${a.hala?' · hala':''}${a.id!==cur&&used.has(a.id)?' · už v plánu':''}${rateBadge(a.id)}</span></button>`).join(''):'<p class="muted">Nic neodpovídá hledání ani filtru.</p>'}
function swap(bi,si){
 const p=S.plan,b=p.blocks[bi],c=ctx(p);p.blocks.forEach(x=>x.items.forEach(i=>c.used.add(i)));
 const cur=b.items[si];let pool=blockPool(b,c);
 pool=pool.filter(a=>a.id!==cur&&!c.used.has(a.id));
 const cat=ACT[cur]&&(b.type==='skill'||b.type==='skillr'||b.mode==='st')?ACT[cur].c:null;
 const a=best(pool,c,cat);if(!a){toast('Jiná vhodná položka už není.');return}
 b.items[si]=a.id;savePlan();render()
}

/* ===== Hodnocení her a cviků (z uložených tréninků) ===== */
function rateStats(){const m={};Object.values(S.plans).forEach(p=>{const r=p.rate||{};Object.keys(r).forEach(id=>{const x=m[id]||(m[id]={up:0,down:0});if(r[id]>0)x.up++;else if(r[id]<0)x.down++})});return m}
let RS={};
const rateBadge=id=>{const x=RS[id];return x&&(x.up||x.down)?` · 👍 ${x.up}${x.down?' 👎 '+x.down:''}`:''};
/* Po tréninku – na kartě Na hřišti: zhodnocení, info pro rodiče a uzavření */
function vAfter(){const p=S.plan,saved=!!S.plans[p.id],done=saved&&!isPlanned(S.plans[p.id]);
 return `<h2 class="after-h" id="afterH">Po tréninku</h2><p class="small muted after-p">Zhodnoť hry, pošli info rodičům a pak trénink uzavři.</p>`+vRate()+foldCard('par','Pro rodiče',typeof pubOn==='function'&&pubOn(p).length?'✓ zveřejněno na stránce pro rodiče':'shrnutí, WhatsApp, stránka pro rodiče',vParents())+
 `<section class="card">${done?`<div class="row"><button class="btn" data-a="pclose">✓ Zavřít trénink</button></div><p class="small muted">Trénink je uložený v Historii.</p>`:`<div class="row"><button class="btn" data-a="pdone">✓ Trénink proběhl – uzavřít</button></div><p class="small muted">Uzavřený trénink se uloží do Historie a zavře.</p>`}</section>`}
function vRate(){
 const p=S.plan,r=p.rate||{},ids=[...new Set(p.blocks.flatMap(b=>b.items))].filter(id=>ACT[id]&&ACT[id].k!=='routine');
 const open=S.openRate||Object.keys(r).length||p.note;
 return `<section class="card" id="rateCard"><details ${open?'open':''}><summary>Jak trénink dopadl?</summary>
  <div class="dl" style="margin-top:12px"><p class="small muted">Označ, co fungovalo. Generátor pak osvědčené hry vybírá častěji a ty, které nefungovaly, méně.</p>
  ${ids.map(id=>`<div class="rate-row"><span>${esc(actName(id))}</span><span class="row" style="gap:6px;flex-wrap:nowrap"><button class="ib ${r[id]>0?'up':''}" data-a="rate" data-v="${id}" data-r="1" aria-pressed="${r[id]>0}" aria-label="Fungovalo: ${esc(actName(id))}">👍</button><button class="ib ${r[id]<0?'down':''}" data-a="rate" data-v="${id}" data-r="-1" aria-pressed="${r[id]<0}" aria-label="Nefungovalo: ${esc(actName(id))}">👎</button></span></div>`).join('')}
  <div class="field"><span class="label">Poznámka k tréninku</span><textarea id="plan_note" data-c="planote" placeholder="Co příště jinak, kdo se zlepšil…">${esc(p.note||'')}</textarea></div></div></details></section>`}
async function savePlanToHistory(quiet,st){const prev=S.plans[S.plan.id];S.plan.st=st||(prev&&prev.st)||S.plan.st||'done';savePlan();const p=clone(S.plan);p.teams=planTeams(p);p.teamName=p.teams.map(tName).join(' + ');p.savedAt=new Date().toISOString();await Store.put('plans',p.id,p);if(!quiet)toast(p.st==='plan'?'Uloženo mezi naplánované tréninky (menu Naplánované).':'Trénink uložen do historie.')}

/* ===== Dovednosti dětí ===== */
const SK=[
 {id:'h1',c:'hazeni',n:'Správně drží míč'},{id:'h2',c:'hazeni',n:'Při hodu kročí opačnou nohou'},{id:'h3',c:'hazeni',n:'Trefí kamaráda na 6 m'},
 {id:'c1',c:'chytani',n:'Chytí kutálený míč krokodýlí tlamou'},{id:'c2',c:'chytani',n:'Chytí měkký míček do rukavice'},{id:'c3',c:'chytani',n:'Postaví se pod vysoký míč'},
 {id:'o1',c:'odpal',n:'Správný postoj a úchop pálky'},{id:'o2',c:'odpal',n:'Trefí míček z tee'},{id:'o3',c:'odpal',n:'Po odpalu bezpečně odloží pálku'},
 {id:'m1',c:'mety',n:'Zná pořadí met'},{id:'m2',c:'mety',n:'Probíhá první metu'},{id:'m3',c:'mety',n:'Zastaví se na druhé a třetí metě'},
 {id:'a1',c:'hra',n:'Reaguje na povely trenéra'},{id:'a3',c:'hra',n:'Neruší při tréninku ostatní'},{id:'a2',c:'hra',n:'Ví, kam hodit, když běžec běží na první'}];
const skOf=p=>Array.isArray(p&&p.sk)?p.sk.filter(x=>SK.some(s=>s.id===x)):[];
const lvlFor=n=>n<5?'n':n<10?'m':'j';
function catPct(tids){const ps=tids.flatMap(plOf),out={};FOCUS.forEach(f=>{const ids=SK.filter(s=>s.c===f).map(s=>s.id),tot=ps.length*ids.length;out[f]=tot?Math.round(100*ps.reduce((s,p)=>s+skOf(p).filter(x=>ids.includes(x)).length,0)/tot):0});return out}
function weakest(tids){if(!tids.flatMap(plOf).some(p=>skOf(p).length))return null;const pc=catPct(tids);return FOCUS.slice().sort((a,b)=>pc[a]-pc[b])[0]}
/* ===== Odznaky a diplomy ===== */
const BADGE={hazeni:['🎯','Házeč'],chytani:['🧤','Chytač'],odpal:['💥','Pálkař'],mety:['🏃','Běžec'],hra:['🧠','Chytrý hráč']};
const badgesOf=p=>{const h=skOf(p),b=FOCUS.filter(f=>SK.filter(s=>s.c===f).every(s=>h.includes(s.id)));if(h.length===SK.length)b.push('all');return b};
const bIcon=b=>b==='all'?'⭐':BADGE[b][0],bName=b=>b==='all'?'Hvězda týmu':BADGE[b][1];
const bHint=(p,f)=>{const n=SK.filter(s=>s.c===f&&!skOf(p).includes(s.id)).length;return n?'chybí '+n:''};
/* webová verze dodá logo a fotku; tady jen prázdné */
let dipLogo='',kidImg=()=>'',weatherBox=()=>'';
function dipHtml(p,tid){const t=S.teams[tid]||{},h=skOf(p),bs=badgesOf(p),img=kidImg({tid,num:p.num,name:p.name}),yr=new Date().getFullYear(),co=(t.coaches||[]).map(c=>c.name).filter(Boolean);
 return `<section class="dip"><div class="dip-in">
  <div class="dip-top">${dipLogo?`<img class="dip-logo" src="${dipLogo}" alt="">`:'<span class="dip-ball">⚾</span>'}<div><div class="dip-t">Diplom</div><div class="dip-s">${esc(t.name||'')} · ${esc(SEA().name||'sezóna '+yr)}</div></div></div>
  <div class="dip-mid">${img?`<img class="dip-ph" src="${img}" alt="">`:''}<div><div class="dip-n">${esc(dn(p))}</div><div class="dip-s">${[noNum(p.num)?'':'#'+esc(p.num),LVL[p.lvl]?'úroveň '+LVL[p.lvl]:''].filter(Boolean).join(' · ')}</div>
   ${bs.length?`<div class="dip-b">${bs.map(b=>`<span><i>${bIcon(b)}</i>${bName(b)}</span>`).join('')}</div>`:''}</div></div>
  <div class="dip-k"><b>Zvládnuté dovednosti</b><ul>${(h.length?SK.filter(x=>h.includes(x.id)):[]).map(x=>`<li>✓ ${esc(x.n)}</li>`).join('')||'<li>Začínám a bavím se baseballem!</li>'}</ul></div>
  <div class="dip-f"><span>${co.length?esc(co.join(', ')):'&nbsp;'}<br><small>trenéři</small></span><span>${fmtDate(SEA().dip||today())}<br><small>datum</small></span></div>
 </div></section>`}
/* Tisk z menu prohlížeče (Ctrl+P / Sdílet → Tisk) v Tréninku a Na hřišti: místo stránky s ovládáním jen čistý popis tréninku */
if(window.addEventListener){window.addEventListener('beforeprint',()=>{if(document.body.classList.contains('printing')||!S.plan||!['train','field'].includes(S.tab))return;
 let el=document.getElementById('print');if(!el){el=document.createElement('div');el.id='print';document.body.appendChild(el)}el.innerHTML=planPrintHtml(S.plan);document.body.classList.add('printing','autoprint')});
window.addEventListener('afterprint',()=>{if(!document.body.classList.contains('autoprint'))return;document.body.classList.remove('printing','autoprint');const el=document.getElementById('print');if(el)el.innerHTML=''});}
function printHtml(html){let el=document.getElementById('print');if(!el){el=document.createElement('div');el.id='print';document.body.appendChild(el)}
 el.innerHTML=html;document.body.classList.add('printing');
 const done=()=>{document.body.classList.remove('printing');el.innerHTML='';window.removeEventListener('afterprint',done)};window.addEventListener('afterprint',done);
 setTimeout(()=>{try{window.print()}catch(e){done()}},300)}
function printDip(nums){const tid=S.teamId,ps=players().filter(p=>nums.includes(p.num));if(!ps.length){toast('V týmu nejsou žádné děti.');return}printHtml(ps.map(p=>dipHtml(p,tid)).join(''))}
/* ===== Tisk tréninku na A4 ===== */
const clk=(t0,m)=>{if(!t0)return m+'′';const [h,mi]=t0.split(':').map(Number),x=h*60+mi+m;return Math.floor(x/60)+':'+String(x%60).padStart(2,'0')};
const short=(t,n)=>{t=String(t||'');return t.length>n?t.slice(0,n).replace(/\s+\S*$/,'')+'…':t};
function planPrintHtml(p){const t0=SEA().time||'',G=p.groups||[],gear=new Map();let m=0;
 p.blocks.forEach(b=>b.items.forEach(id=>{const a=ACT[id];if(a)gearOf(a).forEach(g=>gear.set(g,1))}));
 const blocks=p.blocks.map(b=>{const st=m;m+=b.min;const its=b.items.map(id=>ACT[id]).filter(Boolean);
  const rot=b.mode==='st'&&G.length>1?(()=>{const ri=rotInfo(b);return `<table class="pr-t"><tr><th>Rotace</th>${G.map((g,gi)=>`<th>Sk. ${GL[gi]}${gCo(p,gi)?' · '+esc(gCo(p,gi)):''}</th>`).join('')}</tr>${Array.from({length:ri.rot},(_,r)=>`<tr><td>${r+1}. · ${ri.rotMin}′</td>${G.map((g,gi)=>`<td>${esc(actName(b.items[(gi+r)%ri.n]))}</td>`).join('')}</tr>`).join('')}</table>`})():'';
  return `<div class="pr-b"><div class="pr-time">${clk(t0,st)}<small>${b.min} min</small></div><div><div class="pr-h">${esc(BT[b.type]||b.type)}${b.mode==='st'?' · stanoviště':G.length>1&&MODEABLE.includes(b.type)?' · všichni':''}</div>
   ${its.map(a=>`<div class="pr-a"><b>${esc(a.n)}</b>${a.gn?` <span class="pr-m">· ${esc(a.gn)}</span>`:''}<div class="pr-d">${esc(short(a.d,260))}</div>${a.steps&&a.steps.length?`<div class="pr-s">Kroky: ${a.steps.map((x,i)=>(i+1)+'. '+esc(x.n)).join(' · ')}</div>`:''}${a.kid?`<div class="pr-k">Řekni dětem: ${esc(a.kid)}</div>`:''}</div>`).join('')}${rot}</div></div>`}).join('');
 return `<section class="pr"><div class="pr-top">${dipLogo?`<img src="${dipLogo}" alt="">`:''}<div><h1>${esc(planTitle(p))}</h1><p>${fmtDate(p.date)}${t0?' · '+esc(t0):''} · ${p.minutes} min · ${p.venue==='hala'?'hala':'venku'}${p.age?' · '+p.age:''} · ${planTeams(p).map(t=>esc(tName(t))).join(' + ')}</p>
  <p>Trenéři: ${(p.coaches||[]).map(esc).join(', ')||'–'} · dětí ${(p.present||[]).length}${p.week&&SEASON[p.week-1]?' · sezónní plán, týden '+p.week+': '+esc(SEASON[p.week-1].n):''}</p></div></div>
  ${blocks}
  ${G.length>1?`<h2>Skupiny</h2><div class="pr-g">${G.map((g,gi)=>`<div><b>Skupina ${GL[gi]}${gCo(p,gi)?' · '+esc(gCo(p,gi)):''}</b><br>${g.map(n=>{const x=kid(n,p);return esc((noNum(x.num)?'':x.num+' ')+(x.dn||x.name||'?'))}).join(', ')}</div>`).join('')}</div>`:''}
  <h2>Pomůcky</h2><p class="pr-gear">${[...gear.keys()].sort((a,b)=>a.localeCompare(b,'cs')).map(esc).join(', ')||'bez pomůcek'}</p>
  ${p.note?`<h2>Poznámka</h2><p>${esc(p.note)}</p>`:''}</section>`}
/* ===== Docházka za sezónu (z tréninků uložených v Historii) ===== */
function attStats(tid){const ps=plOf(tid),seaOn=!!(SEA().from||SEA().to),pl=Object.values(S.plans).filter(p=>!isPlanned(p)&&planTeams(p).includes(tid)&&p.date<=today()&&(!seaOn||inSeason(p.date)));
 const cnt={};pl.forEach(p=>(p.present||[]).forEach(k=>{const x=normKey(k,p);cnt[x]=(cnt[x]||0)+1}));
 const byNum={},names={};ps.forEach(p=>{names[nameKey(p.name)]=p.num});pl.forEach(p=>(p.present||[]).forEach(k=>{const x=kid(k,p);if(x.tid===tid&&!ps.some(q=>q.num===x.num)&&x.name&&names[nameKey(x.name)])byNum[names[nameKey(x.name)]]=(byNum[names[nameKey(x.name)]]||0)+1}));
 return{total:pl.length,of:num=>(cnt[K(tid,num)]||0)+(byNum[num]||0)}}
function vAtt(){const tid=S.teamId,a=attStats(tid),ps=players();if(!a.total)return emptyCard('📊','Docházka','Zatím tu není žádný uložený trénink'+(SEA().name?' v sezóně '+esc(SEA().name):'')+'. Docházka se počítá z tréninků uložených do Historie: sestav trénink, na konci ho ulož a tady uvidíš, kdo jak chodí.',[['Naplánovat trénink','tab','plan',1]]);
 const rows=ps.map(p=>({p,n:a.of(p.num)})).sort((x,y)=>y.n-x.n||(x.p.name||'').localeCompare(y.p.name||'','cs'));
 return `<section class="card"><div class="sumline"><h2>Docházka</h2><span class="small muted">${SEA().name?esc(SEA().name)+' · ':''}${a.total} ${a.total===1?'trénink':a.total<5?'tréninky':'tréninků'}</span></div>
  <div class="att">${rows.map(({p,n})=>`<button class="attrow" data-a="kid" data-v="${esc(p.num)}"><span>${noNum(p.num)?'':'<b>'+esc(p.num)+'</b> '}${esc(dn(p))}</span><span class="pbar"><i style="width:${Math.round(100*n/a.total)}%"></i></span><span class="small">${n}/${a.total}</span></button>`).join('')}</div>
  <p class="small muted">Počítají se tréninky uložené do Historie${SEA().from||SEA().to?' v termínu sezóny':''}.</p></section>`}
function vKids(){
 if(!team())return noTeam();
 const ps=players(),pc=catPct([S.teamId]),w=weakest([S.teamId]);
 return `<section class="card"><h2>Dovednosti · ${esc(team().name)}</h2>
  <p class="small muted">Klepni na dítě a odškrtni, co už zvládá. Podle počtu dovedností aplikace navrhne úroveň: do 4 Orlíci, 5–9 Orli, od 10 Orliska.</p>
  <div class="skg">${FOCUS.map(f=>`<span>${CATS[f]}</span><div class="pbar"><i style="width:${pc[f]}%"></i></div><span class="small muted">${pc[f]} %</span>`).join('')}</div>
  ${w?`<div class="row"><span class="small">Nejslabší oblast: <b>${CATS[w]}</b></span><button class="btn ghost sm" data-a="kidfocus" data-v="${w}">Zaměřit příští trénink</button></div>`:''}</section>
 <section class="card"><h2>Děti · ${ps.length}</h2>${ps.length?`<div class="klist">${ps.map(p=>{const n=skOf(p).length,sg=lvlFor(n),pct=Math.round(100*n/SK.length);return `<button class="krow" data-a="kid" data-v="${esc(p.num)}" style="--p:${pct}%"><span class="kn">${noNum(p.num)?'':'<b>'+esc(p.num)+'</b> '}${esc(dn(p))}${AGES.includes(p.ag)?' <span class="lvl">'+p.ag+'</span>':''}${badgesOf(p).length?` <span class="bdg" title="${esc(badgesOf(p).map(bName).join(', '))}">${badgesOf(p).map(bIcon).join('')}</span>`:''}</span><span class="small muted">${n}/${SK.length}</span><span class="kl ${p.lvl?'on':''}" title="${n&&p.lvl!==sg?'návrh: '+LVL[sg]:''}">${LVL[p.lvl]||'–'}${n&&p.lvl!==sg?' ⇢':''}</span></button>`}).join('')}</div><p class="small muted">⇢ = aplikace navrhuje jinou úroveň, otevři dítě.</p>`:`<p class="muted">Soupiska je prázdná. Děti přidáš v záložce Tým.</p>${hasTab('team')?'<div class="row"><button class="btn sm" data-a="tab" data-v="team">Přidat děti</button></div>':''}`}</section>
 ${vAtt()}
 ${ps.length?`<section class="card"><h2>Diplomy</h2><p class="small muted">Diplom pro každé dítě: jméno, fotka, odznaky a co už umí. Vytiskne se na A4 na šířku, v dialogu tisku jde uložit i jako PDF.</p><button class="btn" data-a="dipall">🖨 Diplomy pro celý tým (${ps.length})</button>
  <p class="small muted">Odznaky: ${FOCUS.map(f=>BADGE[f][0]+' '+BADGE[f][1]+' – všechny dovednosti v oblasti '+CATS[f].toLowerCase()).join(' · ')} · ⭐ Hvězda týmu – všech ${SK.length} dovedností.</p></section>`:''}`}
function openKid(num){const p=players().find(x=>x.num===num);if(!p)return;const has=skOf(p),sg=lvlFor(has.length),sh=$('#sheet');
 sh.innerHTML=`<div role="dialog" aria-modal="true" aria-label="${esc(dn(p))}"><div class="sumline"><span><span class="kb ${p.lvl?'game':'routine'}">${LVL[p.lvl]||'bez úrovně'}</span> <span class="kb drill">${kidAge(S.teamId,p)}</span></span><button class="ib" data-a="close" aria-label="Zavřít">✕</button></div>
  <h2>${esc(dn(p))}${noNum(p.num)?'':' · '+esc(p.num)}</h2>${p.nick&&String(p.nick).trim()?`<p class="small muted">${esc(p.name)}</p>`:''}<p class="small muted">${has.length} z ${SK.length} dovedností · návrh úrovně: <b>${LVL[sg]}</b></p>
  <div class="field"><span class="label">Věková kategorie</span><div class="row" style="gap:6px">${AGES.map(g=>`<button class="chip ${kidAge(S.teamId,p)===g?'on':''}" data-a="kidag" data-v="${g}" data-p="${esc(p.num)}" aria-pressed="${kidAge(S.teamId,p)===g}">${g}</button>`).join('')}<span class="small muted">${AGES.includes(p.ag)?'nastaveno u dítěte':'podle týmu'}</span></div></div>
  ${(()=>{const a=attStats(S.teamId);return a.total?`<p class="small">Docházka${SEA().name?' ('+esc(SEA().name)+')':''}: <b>${a.of(p.num)} z ${a.total}</b> tréninků</p>`:''})()}
  <div class="field"><span class="label">Úroveň</span><div class="row" style="gap:6px">${Object.entries(LVL).map(([k,l])=>`<button class="chip ${p.lvl===k?'on':''}" data-a="kidlvlset" data-v="${k}" data-p="${esc(p.num)}" aria-pressed="${p.lvl===k}">${l}${sg===k&&p.lvl!==k?' ⇠':''}</button>`).join('')}<button class="chip ${!p.lvl?'on':''}" data-a="kidlvlset" data-v="" data-p="${esc(p.num)}" aria-pressed="${!p.lvl}">Bez úrovně</button><span class="small muted">${p.lvl===sg?'odpovídá dovednostem':'podle dovedností: '+LVL[sg]}</span></div></div>
  <div class="field"><span class="label">Odznaky</span><div class="row" style="gap:6px">${FOCUS.map(f=>{const on=badgesOf(p).includes(f);return `<span class="chip badge ${on?'on':'off'}">${BADGE[f][0]} ${BADGE[f][1]}${on?'':' · '+bHint(p,f)}</span>`}).join('')}${badgesOf(p).includes('all')?'<span class="chip badge on">⭐ Hvězda týmu</span>':''}</div></div>
  <div class="row"><button class="btn ghost sm" data-a="dipone" data-v="${esc(p.num)}">🖨 Diplom</button></div>
  ${FOCUS.map(f=>`<div class="field"><span class="label">${CATS[f]}</span><ul class="gear">${SK.filter(s=>s.c===f).map(s=>`<li><label><input type="checkbox" id="sk_${s.id}" data-c="skill" data-v="${s.id}" data-p="${esc(p.num)}" ${has.includes(s.id)?'checked':''}><span>${esc(s.n)}</span></label></li>`).join('')}</ul></div>`).join('')}</div>`;
 sh.hidden=false;sh.dataset.kid=num}

/* ===== Sezónní plán: 10 týdnů ===== */
const SEASON=[
 {n:'Hřiště a mety',f:['mety','hra'],must:['s07','g15'],tip:'Děti poznají mety a pravidla pohybu po hřišti. Hodně běhu a her na povely.'},
 {n:'Úchop a hod',f:['hazeni'],must:['s01','d01'],tip:'Držení míče a hod s krokem. Házecí progrese od teď na každém tréninku.'},
 {n:'Kutálené míče',f:['chytani'],must:['s03','g07'],tip:'Krokodýlí tlama a postavit se míči do cesty.'},
 {n:'Odpal z tee',f:['odpal'],must:['s06','g10'],tip:'Postoj, úchop a rovný švih. Pálka jen u trenéra, ostatní za čarou.'},
 {n:'Hod a chytání ve dvojici',f:['hazeni','chytani'],must:['s02','d08'],tip:'Spojit hod a chytání, rychlé přendání do házecí ruky.'},
 {n:'Vysoké míče',f:['chytani'],must:['s05','g08'],tip:'Od balónků k měkkým míčkům, palečky k sobě, volání „Můj!“.'},
 {n:'Odpal a běh',f:['odpal','mety'],must:['g12','d12'],tip:'Po odpalu pálku do obruče a hned běžet přes první metu.'},
 {n:'Polař a hod na první',f:['chytani','hazeni'],must:['s04','d16'],tip:'Chytit přízemní míč a hodit na první metu. Kam hodím?'},
 {n:'Běh po metách naplno',f:['mety'],must:['s07','g13'],tip:'Probíhat první, banánek, zastavit na druhé a třetí.'},
 {n:'Mini zápas',f:['hra','odpal'],must:['g18','s06'],tip:'Všechno dohromady v zápase, všichni se vystřídají na všech pozicích.'}];
const doneWeeks=tids=>new Set(Object.values(S.plans).filter(p=>p.week&&!isPlanned(p)&&planTeams(p).some(t=>tids.includes(t))).map(p=>p.week));
/* ===== Aktuální sezóna (webová verze ji načte ze sdílených dat; jinak prázdná) ===== */
const SEA=()=>S.season||{};
const DOW=['Ne','Po','Út','St','Čt','Pá','So'],DOWL=['neděle','pondělí','úterý','středa','čtvrtek','pátek','sobota'];
const isoD=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const inSeason=d=>{const s=SEA();return !!d&&(!s.from||d>=s.from)&&(!s.to||d<=s.to)};
/* Zimní příprava: část sezóny s vlastním rozvrhem (dny, čas, délka, prostor) */
const inWinter=iso=>{const w=SEA().winter;return !!(w&&w.from&&w.to&&iso&&iso>=w.from&&iso<=w.to)};
function schedAt(iso){const s=SEA(),w=s.winter||{};if(inWinter(iso))return{winter:true,days:(w.days&&w.days.length?w.days:s.days)||[],time:w.time||s.time||'',minutes:+w.minutes||0,venue:w.venue||'hala'};return{winter:false,days:s.days||[],time:s.time||'',minutes:0,venue:''}}
function nextTraining(from){const s=SEA();let d=new Date((s.from&&s.from>from?s.from:from)+'T12:00');
 for(let i=0;i<15;i++){const iso=isoD(d);if(s.to&&iso>s.to)return null;if((schedAt(iso).days||[]).includes(d.getDay()))return iso;d.setDate(d.getDate()+1)}return null}
function applySched(iso){const sc=schedAt(iso);if(sc.winter){S.draft.venue=sc.venue||'hala';if(sc.minutes&&TPL[sc.minutes]){S.draft.minutes=sc.minutes;S.draft.tpl=''}}}
function seasonWeek(date){const st=SEA().plan;if(!st||!date)return 0;const n=Math.floor((new Date(date+'T12:00')-new Date(st+'T12:00'))/(7*864e5))+1;return n>=1&&n<=SEASON.length?n:0}
const dowShort=iso=>DOW[new Date(iso+'T12:00').getDay()].toLowerCase();
let seaHint=()=>'';
function vSeaHead(){const s=SEA();if(!s.name)return '';const d=S.draft,nx=nextTraining(today()),wk=seasonWeek(d.date);
 const out=s.to&&today()>s.to,pre=s.from&&today()<s.from;
 return `<p class="small sea">📅 <b>${esc(s.name)}</b>${pre?' začíná '+fmtDate(s.from):out?' skončila '+fmtDate(s.to):''}${wk?' · týden '+wk+' z '+SEASON.length:''}${inWinter(d.date)?' · ❄ zimní příprava':''}${nx?` · příští trénink ${dowShort(nx)} ${fmtDate(nx)}${schedAt(nx).time?' v '+esc(schedAt(nx).time):''}${schedAt(nx).winter&&!inWinter(d.date)?' (zimní příprava)':''}`:''}${nx&&d.date!==nx?` <button class="btn ghost sm" data-a="seanext" data-v="${nx}">Naplánovat na ${dowShort(nx)} ${fmtDate(nx).replace(/ \d{4}$/,'')}</button>`:''}</p>`}
function vSeason(){const d=S.draft,dw=doneWeeks(selTeams()),nx=SEASON.findIndex((_,i)=>!dw.has(i+1))+1,w=d.week?SEASON[d.week-1]:null,sug=seasonWeek(d.date)||nx;
 return `<div class="field"><span class="label">Sezónní plán · hotovo ${dw.size} z ${SEASON.length}${sug&&d.week!==sug?' · doporučený týden '+sug:''}</span>
  <div class="row hs"><button class="chip ${!d.week?'on':''}" data-a="week" data-v="0">Bez plánu</button>${SEASON.map((x,i)=>`<button class="chip ${d.week===i+1?'on':''}${sug===i+1&&d.week!==i+1?' sug':''}" data-a="week" data-v="${i+1}" aria-pressed="${d.week===i+1}" title="${esc(x.n)}${sug===i+1?' (doporučený)':''}">${dw.has(i+1)?'✓ ':''}${i+1}</button>`).join('')}</div>
  ${w?`<div class="note"><b>Týden ${d.week}: ${esc(w.n)}</b><br>${esc(w.tip)}<br><span class="small">Zaměření: ${w.f.map(f=>CATS[f]).join(', ')} · v tréninku určitě: ${w.must.map(actName).join(', ')}</span></div>`:''}</div>`}

/* ===== Vlastní šablony struktury tréninku ===== */
const tplList=()=>Object.entries(S.tpls||{}).sort((a,b)=>(a[1].name||'').localeCompare(b[1].name||'','cs'));
const tplMin=t=>(t.blocks||[]).reduce((s,b)=>s+(+b.min||0),0);
function vTplPick(){const L=tplList();if(!L.length)return '';
 return `<div class="field"><span class="label">Šablona struktury</span><div class="row"><button class="chip ${!S.draft.tpl?'on':''}" data-a="tpl" data-v="">Podle délky</button>${L.map(([id,t])=>`<button class="chip ${S.draft.tpl===id?'on':''}" data-a="tpl" data-v="${esc(id)}">${esc(t.name)} · ${tplMin(t)} min</button>`).join('')}</div>
  ${S.draft.tpl&&S.tpls[S.draft.tpl]?`<span class="small muted">${S.tpls[S.draft.tpl].blocks.map(b=>(BT[b.type]||b.type)+' '+b.min+'′').join(' → ')}</span>`:''}</div>`}

/* ===== Hlášení nahlas ===== */
let warnedFor=-1;
const csVoices=()=>{try{return window.speechSynthesis?window.speechSynthesis.getVoices().filter(v=>/^cs/i.test(v.lang)):[]}catch(e){return[]}};
function voiceScore(v){const n=v.name;return(/premium|prémiov/i.test(n)?60:0)+(/natural|neural/i.test(n)?55:0)+(/enhanced|vylepšen/i.test(n)?45:0)+(/online/i.test(n)?20:0)+(/google/i.test(n)?30:0)+(/zuzana|vlasta|antonin|antonín/i.test(n)?8:0)+(/compact|eloquence/i.test(n)?-30:0)+(v.localService?2:0)}
function voiceTag(v){const n=v.name;return/premium|prémiov|natural|neural/i.test(n)?'přirozený':/enhanced|vylepšen|google|online/i.test(n)?'lepší':'základní'}
function bestVoice(){const vs=csVoices();if(S.pref.vname){const f=vs.find(v=>v.name===S.pref.vname);if(f)return f}return vs.slice().sort((a,b)=>voiceScore(b)-voiceScore(a))[0]||null}
let actx=null;
/* písknutí píšťalky před hlášením (Web Audio, bez souboru); vrací, za kolik ms začít mluvit */
function whistle(){try{if(!actx){const AC=window.AudioContext||window.webkitAudioContext;if(AC)actx=new AC()}if(!actx)return 0;if(actx.state==='suspended')actx.resume();
 const t0=actx.currentTime+.02,d=.6,g=actx.createGain(),l=actx.createOscillator(),lg=actx.createGain(),os=[2900,3180].map(f=>{const o=actx.createOscillator();o.type='sine';o.frequency.value=f;o.connect(g);lg.connect(o.frequency);return o});
 l.frequency.value=34;lg.gain.value=170;l.connect(lg);g.connect(actx.destination);
 g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(.22,t0+.03);g.gain.setValueAtTime(.22,t0+d-.07);g.gain.exponentialRampToValueAtTime(.0001,t0+d);
 os.concat(l).forEach(o=>{o.start(t0);o.stop(t0+d+.02)});return 700}catch(e){return 0}}
let sayT=null;
function say(t,force,quiet){if(!force&&S.pref.voice===false)return;try{const sp=window.speechSynthesis;if(!sp)return;sp.cancel();clearTimeout(sayT);const u=new SpeechSynthesisUtterance(t),v=bestVoice();if(v)u.voice=v;u.lang=v?v.lang:'cs-CZ';u.rate=+S.pref.vrate||0.95;u.pitch=1;
 const w=!quiet&&S.pref.whistle!==false?whistle():0;if(w)sayT=setTimeout(()=>{try{sp.speak(u)}catch(e){}},w);else sp.speak(u)}catch(e){}}
try{if(window.speechSynthesis){window.speechSynthesis.getVoices();window.speechSynthesis.addEventListener('voiceschanged',()=>{if(S.tab==='set')render(true)})}}catch(e){}
function voiceSet(){if(!window.speechSynthesis)return'<p class="small muted">Tento prohlížeč hlasová hlášení neumí.</p>';const vs=csVoices().sort((a,b)=>voiceScore(b)-voiceScore(a)),b=vs[0];
 return `<div class="field"><span class="label">Hlas hlášení</span><select id="pf_vname" data-c="vname"><option value="">automaticky${b?' – '+esc(b.name):''}</option>${vs.map(v=>`<option value="${esc(v.name)}" ${S.pref.vname===v.name?'selected':''}>${esc(v.name)} · ${voiceTag(v)}</option>`).join('')}</select></div>
  <div class="field"><span class="label">Tempo řeči</span><select id="pf_vrate" data-c="vrate">${[['0.85','pomalé'],['0.95','klidné'],['1.05','běžné'],['1.15','rychlé']].map(([v,l])=>`<option value="${v}" ${String(S.pref.vrate||'0.95')===v?'selected':''}>${l}</option>`).join('')}</select></div>
  <button class="btn ghost sm" data-a="vtest">▶ Přehrát ukázku</button>
  <p class="small muted">${vs.length?'':'V tomto zařízení není žádný český hlas. '}Přirozenější hlas si stáhneš do telefonu: iPhone → Nastavení → Zpřístupnění → Předčítaný obsah → Hlasy → Čeština → Zuzana (Prémiová nebo Vylepšená). Android → Nastavení → Převod textu na řeč → Google, stáhnout češtinu. Pak tu vyber hlas označený „přirozený“ nebo „lepší“.</p>`}
function announce(){const s=curStep();if(!s)return;const b=S.plan.blocks[s.bi];
 if(s.r!=null)say(s.r===0?'Stanoviště. Každá skupina ke svému trenérovi.':'Střídáme stanoviště! Rotace '+(s.r+1)+'.');
 else say((BT[b.type]||'')+'. '+actName(b.items[s.item])+'. '+s.min+(s.min===1?' minuta.':s.min<5?' minuty.':' minut.'))}

/* ===== Shrnutí pro rodiče ===== */
const HOME={hazeni:'Hoď ponožkový míček do koše nebo krabice ze 2–3 kroků, 10× s krokem opačnou nohou.',chytani:'Vyhoď si měkký míček nebo balónek a chyť ho oběma rukama. Kdo zvládne 10× za sebou?',
 odpal:'Švihy pěnovou nudlí nebo plastovou pálkou na nafukovací balónek, který hází rodič. Oči na balónku!',mety:'V parku poslouží jako mety tři značky (bunda, láhev…). Oběhni je a na každou šlápni.',
 hra:'Zahrajte si doma „Trenér říká“: rodič dává pokyny a dítě předvádí švih, hod nebo chytání.',warm:'Pět minut atletické abecedy na chodníku: liftink, skipink, zakopávání.'};
/* Text ke zkopírování = stejný obsah jako karta tréninku na stránce pro rodiče (pubData). */
function parTxt(d){const L=[`⚾ ${d.title}${d.title.indexOf(fmtDate(d.date))<0?' ('+fmtDate(d.date)+')':''}`];
 if(d.week)L.push(`Sezónní plán, týden ${d.week.n}: ${d.week.name}`);
 if((d.focus||[]).length)L.push(`Trénovali jsme: ${d.focus.join(', ').toLowerCase()}`);
 if((d.items||[]).length){L.push('','Co jsme hráli:');d.items.forEach(a=>L.push('• '+a.n+(a.dev?' – rozvíjí: '+a.dev.charAt(0).toLowerCase()+a.dev.slice(1):'')))}
 if((d.whys||[]).length){L.push('','Proč to děláme:');d.whys.forEach(y=>L.push('• '+(y.c?y.c+': ':'')+y.t))}
 if((d.learn||[]).length)L.push('','Nově se učíme: '+d.learn.map(a=>a.n+' ('+a.steps.join(' → ').toLowerCase()+')').join('; '));
 if(d.hw)L.push('','🏠 Na doma (5 minut): '+d.hw);
 if(d.note)L.push('','💬 '+d.note);
 return L.join('\n')}
function parentsText(p){const f=(p.focus||[])[0]||'hazeni',on=pubOn(p),pv=on.length?W.pub[on[0]][p.id]:null,pd=pv?PJ(pv):null;
 return parTxt(Object.assign(pubData(p,true),{hw:pd&&pd.hw||HOME[f]||HOME.hazeni,note:pd&&pd.note||''}))}
let parentsPub=()=>'';
function vParents(){return `<section class="card"><div class="sumline"><h2>Pro rodiče</h2><span class="row" style="gap:6px">${typeof shareWA==='function'?'<button class="btn sm" data-a="parwa">WhatsApp</button>':''}<button class="btn ghost sm" data-a="copypar">Kopírovat</button></span></div>
 <p class="small muted">Stejný text jako na stránce pro rodiče, bez jmen dětí. Před zkopírováním ho můžeš upravit.</p>
 <textarea id="parentsTxt" rows="14">${esc(parentsText(S.plan))}</textarea>${parentsPub()}</section>`}

/* ===== Vykreslení ===== */
const MENU=[['Trénink',['plan','field','planned','hist']],['Tým',['team','who','kids']],['Knihovna',['lib']],['Nastavení',['set','help']]];
const TABS=[['plan','Plánování'],['train','Trénink'],['field','Na hřišti'],['team','Tým'],['who','Kdo je kdo'],['kids','Dovednosti'],['lib','Hry a cviky'],['planned','Naplánované'],['hist','Historie'],['set','Nastavení'],['help','Návod']];
let pend=false;
function render(force){
 if(PARENT){renderParentPage();return}
 if(!W.role){if(HELPQ){HELPQ=false;W.guestHelp=true}renderLogin();return}
 if(HELPQ){HELPQ=false;S.tab='help'}
 if(TRQ&&S.plans[TRQ]){const id=TRQ;TRQ='';try{history.replaceState(null,'',location.pathname)}catch(e){}setTimeout(()=>actions.load(id),0)}
 const ae=document.activeElement;
 if(!force&&ae&&ae.closest&&ae.closest('#view')&&/^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName)&&!['checkbox','button','file'].includes(ae.type)){pend=true;return}
 pend=false;
 if(!canPlan()&&S.tab==='plan')S.tab='planned';
 const TN=Object.fromEntries(TABS);
 $('#tabs').innerHTML=`<button class="menu-btn" data-a="menu" aria-haspopup="true" aria-expanded="${S.menu?'true':'false'}"><span class="burger" aria-hidden="true"></span><span class="cur">${TN[S.tab]||'Menu'}</span><span class="caret" aria-hidden="true">${S.menu?'▴':'▾'}</span></button>${S.menu?`<div class="menu-list" role="menu">${MENU.map(([h,ks])=>`<div class="menu-h">${h}</div>${ks.filter(k=>k!=='plan'||canPlan()).map(k=>{const on=S.tab===k||(k==='plan'&&S.tab==='train');return `<button role="menuitem" class="${on?'on':''}" data-a="tab" data-v="${k}" ${on?'aria-current="page"':''}>${TN[k]}</button>`}).join('')}`).join('')}</div>`:''}`;
 const ts=Object.entries(S.teams).sort((a,b)=>(a[1].name||'').localeCompare(b[1].name||''));
 $('#teamSel').innerHTML=ts.length?ts.map(([id,t])=>`<option value="${esc(id)}" ${id===S.teamId?'selected':''}>${esc(t.name||'Tým')}</option>`).join(''):'<option>Žádný tým</option>';
 $('#teamSel').disabled=!ts.length;$('#teamSel').hidden=ts.length<2;
 RS=rateStats();
 const v={plan:vPlan,train:vTrain,field:vField,team:vTeam,who:vWho,help:vHelp,kids:vKids,lib:vLib,set:vSet,hist:vHist,planned:vPlannedTab}[S.tab]||vPlan;
 $('#view').innerHTML=v();mountAnims($('#view'));
 if(S.tab==='lib')renderLibList();
 if(S.tab==='hist')renderHistList();
 if(S.tab==='field')tick(true);
}
document.addEventListener('focusout',()=>setTimeout(()=>{if(pend)render()},0));

/* prázdný stav: ikona, nadpis, krátký návod a tlačítka [popis, akce, hodnota, hlavní?] */
const hasTab=t=>TABS.some(x=>x[0]===t);
function emptyCard(ico,title,text,btns){return `<section class="card empty">${ico?`<div class="em-ico" aria-hidden="true">${ico}</div>`:''}<h2>${title}</h2><p class="muted">${text}</p>${(btns||[]).length?`<div class="row">${btns.filter(Boolean).map(([l,a,v,main])=>`<button class="btn ${main?'':'ghost'} sm" data-a="${a}"${v!=null?` data-v="${esc(v)}"`:''}>${l}</button>`).join('')}</div>`:''}</section>`}
function noTeam(){return `<section class="card empty"><h2>Zatím žádný tým</h2><p class="muted">${S.ready?(W.coachId?'Zatím ti nebyl přidělen žádný tým. Požádej správce, aby tě u týmu zaškrtl.':'Týmy zakládá správce ve Scorekeeperu. Jakmile tam budou, objeví se tady.'):'Načítám sestavu…'}</p></section>`}

function planCtx(){const d=S.draft,st=selTeams(),mt=st.length>1,pr=presentKeys(),cs=coachPool(),sel=coachSelIds(),gs=guests();
 const all=Object.entries(S.teams).sort((a,b)=>(a[1].name||'').localeCompare(b[1].name||''));
 const nAll=st.reduce((s,t)=>s+plOf(t).length,0);
 const nC=sel.length+gs.length;
 const per=nC>1&&pr.length?splitText(pr.length,nC):'';
 return{d,st,mt,pr,cs,sel,gs,all,nAll,nC,per}}
function vPlan1(){const {d,st,mt,pr,cs,sel,gs,all,nAll,nC}=planCtx();return `
  ${all.length>1?`<div class="field"><span class="label">Týmy na tréninku</span><div class="row hs">${all.map(([id,x])=>{const on=st.includes(id);return `<button class="chip ${on?'on':''}" data-a="tsel" data-v="${esc(id)}" aria-pressed="${on}">${esc(x.name)} · ${(x.players||[]).length}</button>`}).join('')}</div>${mt?'<span class="small muted">Společný trénink: děti i trenéři ze všech vybraných týmů.</span>':''}</div>`:''}
  <div class="field"><div class="sumline"><span class="label">Trenéři · přijde ${nC}${cs.length?' z '+cs.length:''}</span>${cs.length?`<span class="row"><button class="btn ghost sm" data-a="call">Všichni</button><button class="btn ghost sm" data-a="cnone">Nikdo</button></span>`:''}</div>
   ${cs.length?`<div class="kids">${cs.map(c=>{const on=sel.includes(c.key);return `<button class="chip coach ${on?'on':'off'}" data-a="ctog" data-v="${esc(c.key)}" aria-pressed="${on}">${esc(c.name)}</button>`}).join('')}${gs.map((g,i)=>`<button class="chip coach on" data-a="gdel" data-v="${i}" aria-label="Odebrat hosta ${esc(g)}">${esc(g)} <span class="guest">host ✕</span></button>`).join('')}</div>`
    :`<p class="small muted">${mt?'Vybrané týmy':'Tým'} zatím nemají uložené trenéry. Přidej je v Nastavení, nebo sem zapiš hosta. <button class="btn ghost sm" data-a="tab" data-v="set">Nastavení</button></p>${gs.length?`<div class="kids">${gs.map((g,i)=>`<button class="chip coach on" data-a="gdel" data-v="${i}" aria-label="Odebrat hosta ${esc(g)}">${esc(g)} <span class="guest">host ✕</span></button>`).join('')}</div>`:''}`}
   ${vBorrow()}
   <form id="addGuest" class="row"><input type="text" id="g_name" placeholder="Host na tento trénink" aria-label="Jméno hostujícího trenéra" style="flex:1 1 180px;width:auto"><button class="btn ghost sm" type="submit">Přidat</button></form>
   ${nC?'':'<span class="muted small">Bez trenéra se počítá s jedním trenérem.</span>'}</div>
  ${vGrpCfg()}
  <div class="field">${mt&&groupPlan().G>1?`<label class="row small"><input type="checkbox" id="mix" data-c="mix" ${d.mix!==false?'checked':''}> Promíchat týmy ve skupinách (jinak má každý tým své skupiny)</label>`:''}</div>
  <div class="field"><div class="sumline"><button class="btn ghost sm attfold" data-a="pattf" aria-expanded="${!!S.pattOpen}">Docházka · přítomno ${pr.length} z ${nAll}<span class="chev" aria-hidden="true">${S.pattOpen?'▴':'▾'}</span></button><span class="row"><button class="btn ghost sm" data-a="all">Všichni</button><button class="btn ghost sm" data-a="none">Nikdo</button></span></div>
   ${!S.pattOpen?'':st.map(tid=>{const ps=plOf(tid),po=presentOf(tid);return `${mt?`<div class="sumline"><h3>${esc(tName(tid))} · ${po.length} z ${ps.length}</h3><span class="row"><button class="btn ghost sm" data-a="all" data-v="${esc(tid)}">Všichni</button><button class="btn ghost sm" data-a="none" data-v="${esc(tid)}">Nikdo</button></span></div>`:''}
   ${ps.length?`<div class="kids">${ps.map(p=>{const on=po.includes(p.num);return `<button class="chip kid ${on?'on':'off'}" data-a="att" data-v="${esc(K(tid,p.num))}" aria-pressed="${on}"><b>${esc(numShort(p.num))}</b>${esc(dn(p))}${LVL[p.lvl]?`<span class="lvl">${LVL[p.lvl]}</span>`:''}</button>`}).join('')}</div>`:`<p class="muted small">Soupiska ${esc(tName(tid))} je prázdná. Děti přidáš v záložce Tým.</p>`}`}).join('')}
  </div>
  <div class="row"><button class="btn" data-a="pstep" data-v="2">Dál: Co trénovat →</button><span class="small muted">${pr.length} dětí · ${nC||1} ${nC>1&&nC<5?'trenéři':nC>=5?'trenérů':'trenér'}</span></div>`}
function vPlan2(){const {d,st,pr,nC}=planCtx();return `
  <div class="grid2">
   <div class="field"><span class="label">Datum</span><input type="date" id="pdate" data-c="date" value="${esc(d.date)}"></div>
   <div class="field"><span class="label">Prostor</span><div class="seg">${[['venku','Venku'],['hala','Hala']].map(([k,l])=>`<button data-a="venue" data-v="${k}" class="${d.venue===k?'on':''}">${l}</button>`).join('')}</div></div>
  </div>
  ${weatherBox()}
  <div class="field"><span class="label">Věková kategorie</span><div class="seg">${AGES.map(g=>`<button data-a="age" data-v="${g}" class="${draftAge()===g?'on':''}">${g}</button>`).join('')}</div><span class="small muted">Jen hry vhodné pro ${draftAge()}.</span></div>
  ${vSeason()}
  <div class="field"><span class="label">Délka tréninku</span><div class="seg">${Object.keys(TPL).map(m=>`<button data-a="min" data-v="${m}" class="${!d.tpl&&+m===d.minutes?'on':''}">${m} min</button>`).join('')}</div></div>
  <div class="field"><span class="label">Zaměření dovedností</span><div class="row hs">${FOCUS.map(f=>`<button class="chip ${d.focus.includes(f)?'on':''}" data-a="focus" data-v="${f}" aria-pressed="${d.focus.includes(f)}">${CATS[f]}</button>`).join('')}</div>${(()=>{const w=weakest(st);return w&&!d.focus.includes(w)?`<span class="small muted">Podle dovedností dětí je nejslabší ${CATS[w].toLowerCase()}. <button class="btn ghost sm" data-a="focus" data-v="${w}">Přidat</button></span>`:''})()}</div>
  <div class="field"><button class="btn ghost sm" data-a="pmore" aria-expanded="${!!S.pmore}">Další možnosti<span class="chev" aria-hidden="true">${S.pmore?'▴':'▾'}</span></button></div>
  ${S.pmore?`<div class="grid2">
   <div class="field"><span class="label">Název tréninku (nepovinný)</span><input type="text" id="tr_name" data-c="trname" value="${esc(d.name||'')}" placeholder="např. Házení a mety"></div>
  </div>${vTplPick()}`:''}
  <p class="small muted">${st.map(t=>esc(tName(t))).join(' + ')} · ${pr.length} dětí · ${nC||1} ${nC>1&&nC<5?'trenéři':nC>=5?'trenérů':'trenér'} · <button class="linkbtn" data-a="pstep" data-v="1">upravit</button></p>
  <div class="row">${S.addNew&&S.plan?`<button class="btn" data-a="gen">Sestavit další trénink</button><button class="btn ghost" data-a="pnewno">Zrušit</button>`:(S.plan&&S.confirm==='gen'?`<div class="gen-ask"><p><b>Máš rozpracovaný trénink „${esc(planTitle(S.plan))}“.</b> Co s ním?</p><div class="row"><button class="btn" data-a="genadd">Přidat jako další trénink</button><button class="btn ghost" data-a="gen">Nahradit</button><button class="btn ghost" data-a="noconf">Zrušit</button></div><p class="small muted">${S.plans[S.plan.id]?'Při nahrazení zůstane uložená verze.':'Při nahrazení se neuložený trénink smaže.'}</p></div>`:`<button class="btn" data-a="genask">Sestavit trénink</button>`)}</div>
  ${S.addNew&&S.plan?`<p class="small muted">Rozpracovaný trénink ${esc(openLabel(S.plan))} zůstane, mezi tréninky přepínáš nahoře v Tréninku.</p>`:''}`}
function vPlan(){
 if(!team())return noTeam();
 if(S.draft.date<today()){const nx=nextTraining(today());if(nx){S.draft.date=nx;const w=seasonWeek(nx);if(w)S.draft.week=w;applySched(nx);saveDraft()}}
 if(S.pstep!==2)S.pstep=1;const st=selTeams();
 let h=`<section class="card">
  <div class="sumline"><h2>Nový trénink</h2><span class="muted small">${st.map(t=>esc(tName(t))).join(' + ')}</span></div>
  ${vSeaHead()||seaHint()}
  <div class="seg psteps" role="tablist">${[[1,'1 · Kdo přijde'],[2,'2 · Co trénovat']].map(([n,l])=>`<button data-a="pstep" data-v="${n}" class="${S.pstep===n?'on':''}" role="tab" aria-selected="${S.pstep===n}">${l}</button>`).join('')}</div>
  ${S.pstep===2?vPlan2():vPlan1()}
 </section>`;
 if(S.plan)h+=`<section class="card"><div class="sumline"><div><span class="label">Rozpracovaný trénink</span><p><b>${esc(planTitle(S.plan))}</b> · ${fmtDate(S.plan.date)} · ${S.plan.minutes} min · ${planTeams(S.plan).map(t=>esc(tName(t))).join(' + ')}</p></div><span class="row" style="gap:6px"><button class="btn ghost sm" data-a="tab" data-v="train">Otevřít trénink</button>${!S.plans[S.plan.id]?'<button class="btn sm" data-a="psaveplan">Uložit jako naplánovaný</button>':''}</span></div><p class="small muted">${openList().length>1?'Rozpracováno '+openList().length+' tréninků. ':''}${S.plans[S.plan.id]?(isPlanned(S.plans[S.plan.id])?'Je uložený mezi naplánovanými.':'Je uložený v Historii.'):'„Uložit jako naplánovaný“ ho uloží, aby ho viděli i ostatní trenéři.'}</p></section>`;
 {const n=plannedAll().length;if(n)h+=`<section class="card"><div class="sumline"><span>Naplánované tréninky: <b>${n}</b></span><button class="btn ghost sm" data-a="tab" data-v="planned">Zobrazit</button></div></section>`}
 return h
}
function vPlannedTab(){if(!team())return noTeam();const who=planners().length?planners().join(', '):'správce',note=canPlan()?'':`<p class="small muted" style="margin:0 6px 10px">Tréninky plánuje: ${esc(who)}. Naplánovaný trénink otevřeš, upravíš docházku a spustíš na hřišti.</p>`;
 return (vPlanned()?note+vPlanned():'')||(canPlan()?emptyCard('🗓','Žádný naplánovaný trénink','Sestav trénink v Plánování a ulož ho tlačítkem „Uložit jako naplánovaný“. Uvidí ho i ostatní trenéři.',[['Naplánovat','tab','plan',1]]):emptyCard('🗓','Žádný naplánovaný trénink','Tréninky plánuje: '+esc(who)+'. Jakmile nějaký trénink naplánují, objeví se tady.',[]))}
function vPlanned(){const L=plannedAll();if(!L.length)return'';
 return `<section class="card"><h2>Naplánované tréninky · ${L.length}</h2><p class="small muted">Uložené tréninky, které ještě neproběhly. Po tréninku je uzavři na kartě Na hřišti tlačítkem „Trénink proběhl – uzavřít“ a přesunou se do Historie.</p>
 ${L.map(([id,p])=>`<div class="pl-item"><div class="sumline"><span><b>${esc(planTitle(p))}</b>${p.name?' · '+fmtDate(p.date):''} · ${p.minutes} min${p.week?` <span class="lvl">týden ${p.week}</span>`:''}${S.plan&&S.plan.id===id?' <span class="lvl">otevřený</span>':''}</span></div>
  <p class="small muted">${planTeams(p).map(t=>esc(tName(t))).join(' + ')} · ${(p.present||[]).length} dětí · ${(p.coaches||[]).map(esc).join(', ')}${p.by&&typeof byName==='function'&&byName(p.by)?' · připravil(a) '+esc(byName(p.by)):''}</p>
  ${(p.date||'')<today()?'<p class="warnnote">Datum už uplynulo. Pokud trénink proběhl, otevři ho a uzavři, jinak ho smaž.</p>':''}
  ${S.confirm==='p_'+id?`<div class="row"><span class="warnnote">Smazat tento naplánovaný trénink?</span><button class="btn danger sm" data-a="delplan" data-v="${esc(id)}">Smazat</button><button class="btn ghost sm" data-a="noconf">Ne</button></div>`:`<div class="row"><button class="btn sm" data-a="load" data-v="${esc(id)}">Otevřít</button><button class="btn ghost sm" data-a="hsum" data-v="${esc(id)}">Souhrn</button>${canPlan()?`<button class="btn ghost sm" data-a="askplan" data-v="${esc(id)}">Smazat</button>`:''}</div>${planShare(id)}`}</div>`).join('')}</section>`}
function splitText(k,n){const b=Math.floor(k/n),r=k%n,out=[];for(let i=0;i<n;i++)out.push(b+(i<r?1:0));return out.join(' / ')+' dětí'}

function vTrain(){
 const bar=vOpenBar();
 if(!S.plan)return bar+`<section class="card empty"><div class="em-ico" aria-hidden="true">📋</div><h2>Zatím žádný trénink</h2><p class="muted">Vyber v Plánování délku, týmy, trenéry a přítomné děti a klepni na Sestavit trénink. Nebo otevři uložený trénink z Historie.</p><div class="row" style="justify-content:center">${canPlan()?'<button class="btn" data-a="tab" data-v="plan">Naplánovat</button>':'<button class="btn" data-a="tab" data-v="planned">Naplánované</button>'}<button class="btn ghost" data-a="tab" data-v="hist">Historie</button></div></section>`;
 const saved=!!S.plans[S.plan.id];
 return bar+vPlanOut()+(S.confirm==='replan'?`<section class="card"><p><b>Zahodit tento trénink a naplánovat nový?</b></p><p class="small muted">${saved?'Uložená verze zůstane.':'Trénink není uložený, smaže se úplně.'} Nastavení v Plánování (týmy, trenéři, docházka) zůstane.</p>
  <div class="row"><button class="btn danger" data-a="replango">Ano, naplánovat znovu</button><button class="btn ghost" data-a="noconf">Ne</button></div></section>`:`<p class="small muted" style="margin:4px 6px 0">Zhodnocení, info pro rodiče a uzavření tréninku najdeš dole na kartě Na hřišti.</p>`)
}
function vPlanOut(){
 const p=S.plan;let t=0;const total=p.blocks.reduce((s,b)=>s+b.min,0);
 const blocks=p.blocks.map((b,bi)=>{
  const start=t;t+=b.min;
  const ctr=`<div class="ctrls"><span class="mins"><button class="ib" data-a="m-" data-b="${bi}" aria-label="Zkrátit">−</button>${b.min} min<button class="ib" data-a="m+" data-b="${bi}" aria-label="Prodloužit">+</button></span>
   <button class="ib" data-a="up" data-b="${bi}" aria-label="Posunout výš" ${bi===0?'disabled':''}>↑</button><button class="ib" data-a="down" data-b="${bi}" aria-label="Posunout níž" ${bi===p.blocks.length-1?'disabled':''}>↓</button>
   <button class="ib" data-a="rm" data-b="${bi}" aria-label="Odebrat blok">✕</button>
   <select class="btype" data-c="btype" data-b="${bi}" aria-label="Typ bloku">${Object.entries(BT).map(([k,l])=>`<option value="${k}" ${k===b.type?'selected':''}>${l}</option>`).join('')}</select></div>`;
  let body='';const G=nG(p),cm=MODEABLE.includes(b.type),bk=b.id||('b'+bi),ed=S.openBlk!=null&&S.openBlk===bk;
  const seg=cm?`<div class="seg modeseg" role="group" aria-label="Jak blok proběhne"><button data-a="bmode" data-b="${bi}" data-v="same" class="${b.mode!=='st'?'on':''}" aria-pressed="${b.mode!=='st'}">Všichni</button><button data-a="bmode" data-b="${bi}" data-v="st" class="${b.mode==='st'?'on':''}" aria-pressed="${b.mode==='st'}" ${G<2?'disabled title="Stanoviště potřebují aspoň dvě skupiny"':''}>Stanoviště</button></div>`:'';
  if(b.mode==='st'){const ri=rotInfo(b);
   body=`<p class="small muted">${ri.n} stanoviště · ${ri.rot}× rotace po ${ri.rotMin} min${ri.rot<ri.n?' · na všechna stanoviště nezbude čas, prodluž blok':''}</p>
    <div class="st-list">${b.items.map((id,si)=>`<div class="st"><span class="tag">${si+1} · ${esc(gCo(p,si)||'Trenér '+(si+1))}</span><button class="aname" data-a="open" data-v="${id}">${esc(actName(id))}</button>${ed?`<span class="row" style="gap:4px;flex-wrap:nowrap"><button class="ib" data-a="swap" data-b="${bi}" data-s="${si}" aria-label="Vyměnit stanoviště ${si+1} náhodně">⟳</button><button class="ib" data-a="pickit" data-b="${bi}" data-s="${si}" aria-label="Vybrat stanoviště ${si+1} ze seznamu">☰</button></span>`:''}</div>`).join('')}</div>`}
  else{const multi=b.items.length>1,per=Math.floor(b.min/b.items.length);
   body=`${multi?`<p class="small muted">asi ${per} min na každou položku</p>`:''}<div class="st-list">${b.items.map((id,si)=>`<div class="st"><span class="tag">${multi?si+1:'▶'}</span><button class="aname" data-a="open" data-v="${id}">${esc(actName(id))}</button>${ed?`<span class="row" style="gap:4px;flex-wrap:nowrap"><button class="ib" data-a="swap" data-b="${bi}" data-s="${si}" aria-label="Vyměnit za jinou náhodně">⟳</button>${PICKABLE.includes(b.type)?`<button class="ib" data-a="pickit" data-b="${bi}" data-s="${si}" aria-label="Vybrat ze seznamu">☰</button>`:''}${multi?`<button class="ib" data-a="rmitem" data-b="${bi}" data-s="${si}" aria-label="Odebrat z bloku">✕</button>`:''}</span>`:''}</div>`).join('')}</div>${(cm||ROUT.includes(b.type))&&ed?`<div class="row"><button class="btn ghost sm" data-a="additem" data-b="${bi}">${ROUT.includes(b.type)?'+ Další položka do bloku':'+ Další cvik do bloku'}</button></div>`:''}`}
  return `<div class="blk ${ed?'ed':''}"><div class="clock">${start}′<small>${BT[b.type]||b.type}</small><span class="bmin">${b.min} min${b.mode==='st'?' · stanoviště':cm&&G>1?' · všichni':''}</span></div><div class="bbody">${ed?seg:''}${body}${ed?ctr:''}</div>${canPlan()?`<button class="ib bedit" data-a="bedit" data-v="${esc(bk)}" aria-expanded="${ed}" aria-label="${ed?'Hotovo':'Upravit blok'}">${ed?'✓':'⋯'}</button>`:''}</div>`
 }).join('');
 let h=`<section class="card" id="planCard">
  <div class="sumline"><h2 style="flex:1 1 100%">${esc(planTitle(p))}</h2><span class="total ${total!==p.minutes?'bad':''}">${p.age?p.age+' · ':''}${total} / ${canPlan()?`<select class="pmin" data-c="pmin" aria-label="Délka tréninku v minutách">${[...new Set([30,45,60,75,90,105,120,p.minutes])].sort((a,b)=>a-b).map(m=>`<option value="${m}" ${m===p.minutes?'selected':''}>${m}</option>`).join('')}</select>`:p.minutes} min</span></div>
  <p class="small muted">${fmtDate(p.date)} · ${planTeams(p).length>1?planTeams(p).map(t=>esc(tName(t))).join(' + ')+' · ':''}${p.present.length} dětí · ${p.coaches.length} ${p.coaches.length===1?'trenér':p.coaches.length<5?'trenéři':'trenérů'} · ${p.venue==='hala'?'hala':'venku'} · ${p.focus.map(f=>CATS[f]).join(', ')}</p>
  <div class="tl">${blocks}</div>
  ${!canPlan()?`<p class="small muted">Plán tréninku mění jen ${planners().length?esc(planners().join(', ')):'správce'}. Ty můžeš upravit docházku a trénink spustit.</p>`:''}<div class="row" ${canPlan()?'':'hidden'}><button class="btn ghost sm" data-a="addblk">+ Přidat hru</button><button class="btn ghost sm" data-a="adddrink">+ Pauza na pití</button><select class="btype" data-c="addbtype" aria-label="Přidat blok"><option value="">+ Přidat jiný blok…</option>${Object.entries(BT).filter(([k])=>k!=='drink').map(([k,l])=>`<option value="${k}">${l}</option>`).join('')}</select></div>
 </section>`;
 const nCo=(p.coaches||[]).filter(n=>n!=='Trenér').length,gearN=(()=>{const m=new Set();p.blocks.forEach(b=>b.items.forEach(id=>{const a=ACT[id];if(a)gearOf(a).forEach(g=>m.add(g))}));return m.size})();
 h+=foldCard('att','Docházka',`${(p.present||[]).length} dětí · ${nCo} ${nCo>1&&nCo<5?'trenéři':nCo>=5?'trenérů':'trenér'}`,vAttEdit());
 if(nG(p)>1)h+=foldCard('grp','Skupiny',p.groups.map((g,i)=>GL[i]+' '+esc(gCo(p,i))+' · '+g.length).join(' | '),vGroups());
 h+=foldCard('gear','Pomůcky do tašky',`${gearN} položek${Object.values(S.gear||{}).filter(Boolean).length?' · sbaleno '+Object.values(S.gear).filter(Boolean).length:''}`,vGear());
 {const sv=S.plans[p.id];h+=`<section class="card"><div class="row"><button class="btn" data-a="go">Spustit na hřišti</button>${sv||canPlan()?`<button class="btn ghost" data-a="save">${!sv?'Uložit jako naplánovaný':'Uložit změny'}</button>`:''}<button class="btn ghost" data-a="tmore" aria-expanded="${!!S.tmore}">⋯ Další</button></div>${sv&&isPlanned(sv)?planShare(p.id):''}
  ${S.tmore?`<div class="field tmore" ${canPlan()?'':'hidden'}><span class="label">Název tréninku</span><input type="text" id="plan_name" data-c="planname" value="${esc(p.name||'')}" placeholder="${esc('Trénink '+fmtDate(p.date))}"></div><div class="row">${canPlan()?'<button class="btn ghost sm" data-a="tab" data-v="plan">Upravit nastavení</button><button class="btn ghost sm" data-a="tplform">Uložit jako šablonu</button>':''}<button class="btn ghost sm" data-a="prplan">🖨 Vytisknout</button>${sv&&isPlanned(sv)?'<button class="btn ghost sm" data-a="ppark">Odložit</button>':''}${sv&&!isPlanned(sv)?'<button class="btn ghost sm" data-a="pclose">✓ Zavřít trénink</button>':''}${canPlan()?'<button class="btn ghost sm" data-a="replan">↺ Naplánovat znovu</button>':''}</div>${sv&&isPlanned(sv)?'<p class="small muted">„Odložit“ trénink jen zavře v tomto telefonu, zůstane mezi naplánovanými.</p>':''}`:''}
  ${S.tplForm?`<form id="tplForm" class="row"><input type="text" id="tpl_name" placeholder="Název šablony, např. Hala 60 min" aria-label="Název šablony" style="flex:1 1 200px;width:auto" value="${esc(p.name||'')}"><button class="btn sm" type="submit">Uložit šablonu</button><button class="btn ghost sm" type="button" data-a="tplno">Zrušit</button></form><p class="small muted">Šablona si zapamatuje bloky, jejich délku a volbu Všichni / Stanoviště. Hry se při sestavení vyberou znovu.</p>`:''}</section>`}
 return h
}
/* malá fotka dítěte ve skupinách; webová verze ji dodá ze soupisky */
let kidPh=()=>'';
const faces=(g,p)=>{const ks=g.map(n=>kid(n,p)),ph=ks.map(x=>kidPh(x));if(!ph.some(Boolean))return'';return `<span class="faces">${ks.map((x,i)=>ph[i]||`<span class="kph ini" title="${esc(x.dn||x.name)}">${esc((x.dn||x.name||'?').trim().charAt(0).toUpperCase())}</span>`).join('')}</span>`};
/* ===== Docházka přímo v Tréninku (před spuštěním) ===== */
function vAttEdit(){const p=S.plan,ts=planTeams(p),mt=ts.length>1,pr=new Set((p.present||[]).map(k=>normKey(k,p))),all=ts.reduce((n,t)=>n+plOf(t).length,0);
 return `<section class="card"><div class="sumline"><h2>Docházka · ${pr.size} z ${all}</h2></div>
  <p class="small muted">Klepnutím dítě odebereš nebo přidáš. Přidané dítě se zařadí do nejmenší skupiny, skupiny se jinak nemíchají.</p>
  ${Object.keys(S.teams).length>1?`<h3>Týmy na tréninku</h3><div class="row hs">${Object.entries(S.teams).sort((a,b)=>(a[1].name||'').localeCompare(b[1].name||'','cs')).map(([id,x])=>{const on=ts.includes(id);return `<button class="chip ${on?'on':''}" data-a="ptteam" data-v="${esc(id)}" aria-pressed="${on}">${on?'✓ ':'+ '}${esc(x.name)}</button>`}).join('')}</div><p class="small muted">Přidaný tým přinese své děti a trenéry, skupiny se podle toho upraví.</p>`:''}
  ${(()=>{const cs=coachPool(),sel=coachSelIds(),gs=guests();return `<h3>Trenéři · ${(p.coaches||[]).filter(n=>n!=='Trenér').length}</h3><div class="kids">${cs.map(c=>{const on=sel.includes(c.key);return `<button class="chip coach ${on?'on':'off'}" data-a="pcoach" data-v="${esc(c.key)}" aria-pressed="${on}">${esc(c.name)}</button>`}).join('')}${gs.map((g,i)=>`<button class="chip coach on" data-a="pguest" data-v="${i}" aria-label="Odebrat hosta ${esc(g)}">${esc(g)} <span class="guest">host ✕</span></button>`).join('')}${!cs.length&&!gs.length?'<span class="muted small">Týmy nemají uložené trenéry.</span>':''}</div>
  ${vBorrow()}
  <form id="addGuestT" class="row"><input type="text" id="gt_name" placeholder="Host na tento trénink" aria-label="Jméno hostujícího trenéra" style="flex:1 1 180px;width:auto"><button class="btn ghost sm" type="submit">Přidat</button></form>
  ${vGrpCfg(true)}<p class="small muted">Když se změní počet skupin, děti se znovu rozdělí.</p><h3>Děti · ${pr.size} z ${all}</h3>`})()}
  ${ts.map(tid=>`${mt?`<h3>${esc(tName(tid))}</h3>`:''}<div class="kids">${sortPl(plOf(tid)).map(x=>{const k=K(tid,x.num),on=pr.has(k);return `<button class="chip kid ${on?'on':'off'}" data-a="patt" data-v="${esc(k)}" aria-pressed="${on}">${kidPh({tid,num:x.num,name:x.name})}<b>${esc(numShort(x.num))}</b>${esc(x.dn||x.name)}</button>`}).join('')||'<span class="muted small">soupiska je prázdná</span>'}</div>`).join('')}</section>`}
function applyCoaches(){const p=S.plan;if(!p)return;const oldG=nG(p),gp=groupPlan(),G=gp.G;p.coaches=coachNames();p.gco=gp.gco;p.gman=!!gCfg();
 if(G!==oldG){p.groups=makeGroups(p.present,G,S.draft.mix!==false);fitBlocks();S.sel=null;toast(G>1?'Děti rozděleny do '+G+' skupin.':'Jedna skupina: všechny děti spolu.')}savePlan();render(true)}
/* přidání / odebrání týmu u otevřeného tréninku (před začátkem) */
function pTeamToggle(tid){const p=S.plan;if(!p||!S.teams[tid])return;const ts=planTeams(p).filter(t=>S.teams[t]),i=ts.indexOf(tid);
 const keepNames=(p.coaches||[]).filter(n=>n!=='Trenér'),cfg=gCfg()?JSON.parse(JSON.stringify(gCfg())):null,oldG=nG(p);let added=[];
 if(i>=0){if(ts.length===1){toast('Aspoň jeden tým musí zůstat.');return}ts.splice(i,1);const drop=k=>kid(k,p).tid===tid;p.present=(p.present||[]).filter(k=>!drop(k));p.groups=(p.groups||[[]]).map(g=>g.filter(k=>!drop(k)));if(S.sel&&drop(S.sel))S.sel=null}
 else{ts.push(tid);added=presentOf(tid).map(n=>K(tid,n));p.present=(p.present||[]).concat(added)}
 S.draft.teamsSel=ts;const st=selTeams();p.teams=st;p.team=st[0];
 const newNames=i<0?coachesOf(S.teams[tid]).map(c=>c.name).filter(n=>!keepNames.includes(n)):[],pool=coachPool().map(c=>c.name),gone=i>=0?coachesOf(S.teams[tid]).map(c=>c.name).filter(n=>!pool.includes(n)):[];selectCoachesByNames(keepNames.filter(n=>!gone.includes(n)).concat(newNames));
 const g=S.draft.grp||(S.draft.grp={});if(cfg)g[selKey()]=cfg;else delete g[selKey()];
 const gp=groupPlan();p.coaches=coachNames();p.gco=gp.gco;p.gman=!!gCfg();
 if(gp.G!==oldG){p.groups=makeGroups(p.present,gp.G,S.draft.mix!==false);fitBlocks();S.sel=null}
 else added.forEach(k=>{let gi=0;p.groups.forEach((x,j)=>{if(x.length<p.groups[gi].length)gi=j});p.groups[gi].push(k)});
 saveDraft();savePlan();render(true);toast(i>=0?tName(tid)+' odebrán z tréninku.':tName(tid)+' přidán: '+added.length+' dětí'+(newNames.length?', '+newNames.length+' trenéři':'')+'.')}
function pAttToggle(key){const p=S.plan;if(!p)return;const x=kid(key,p),nk=K(x.tid,x.num),same=k=>normKey(k,p)===nk;p.groups=p.groups&&p.groups.length?p.groups:[[]];
 if((p.present||[]).some(same)){p.present=p.present.filter(k=>!same(k));p.groups=p.groups.map(g=>g.filter(k=>!same(k)));if(S.sel&&same(S.sel))S.sel=null;
  if(S.draft.present[x.tid])S.draft.present[x.tid]=S.draft.present[x.tid].filter(n=>n!==x.num)}
 else{p.present=(p.present||[]).concat([nk]);let gi=0;p.groups.forEach((g,i)=>{if(g.length<p.groups[gi].length)gi=i});p.groups[gi].push(nk);
  const d=S.draft.present[x.tid]||(S.draft.present[x.tid]=[]);if(!d.includes(x.num))d.push(x.num)}
 saveDraft();savePlan();render(true)}
/* sbalitelné karty v Tréninku (stav si pamatuje telefon) */
let FOLD=ls.get('u7-fold',{})||{};S.pattOpen=!!ls.get('u7-pattopen',false);
function foldCard(key,title,summary,html){if(!FOLD[key])return `<section class="card fold"><button class="foldh" data-a="fold" data-v="${key}" aria-expanded="false"><span class="fh">${title}</span><span class="fs small muted">${summary}</span><span class="chev" aria-hidden="true">▾</span></button></section>`;
 return html.replace('<h2>',`<h2 class="fold-t" data-a="fold" data-v="${key}" role="button" tabindex="0" aria-expanded="true"><span class="chev" aria-hidden="true">▴</span>`)}
function vGroups(){
 const p=S.plan,stb=p.blocks.filter(b=>b.mode==='st');
 const changed=JSON.stringify(p.present.map(k=>normKey(k,p)).sort())!==JSON.stringify(presentKeys().slice().sort())||nG(p)!==groupPlan().G;const mt=planTeams(p).length>1;
 const mx=stb.map(b=>{const ri=rotInfo(b);return `<span class="label">Rozpis · ${esc(BT[b.type]||'')}</span><div class="mx-wrap"><table class="mx"><thead><tr><th>Rotace</th>${p.groups.map((g,gi)=>`<th>Skupina ${GL[gi]}</th>`).join('')}</tr></thead><tbody>${Array.from({length:ri.rot},(_,r)=>`<tr><th>${r+1}.</th>${p.groups.map((g,gi)=>{const si=(gi+r)%ri.n;return `<td>${esc(actName(b.items[si]))}<br><span class="muted small">${esc(gCo(p,si))}</span></td>`}).join('')}</tr>`).join('')}</tbody></table></div>`}).join('');
 return `<section class="card"><div class="sumline"><h2>Skupiny</h2><button class="btn ghost sm" data-a="regroup">Zamíchat a přepočítat</button></div>
  ${changed?'<p class="warnnote">Docházka nebo trenéři se od sestavení změnili. Klepni na Zamíchat a přepočítat.</p>':''}
  <p class="small muted">Počet skupin a jejich trenéry nastavíš v Docházce. Klepni na dítě a pak na „Sem“ u jiné skupiny.${stb.length?' U bloků „Stanoviště“ začíná skupina u stanoviště se stejným číslem.':''}</p>
  <div class="groups">${p.groups.map((g,gi)=>`<div class="grp"><div class="grp-h"><h3>Skupina ${GL[gi]} · ${esc(gCo(p,gi))} · ${g.length}</h3>${S.sel&&!g.includes(S.sel)?`<button class="btn ball sm" data-a="moveto" data-v="${gi}">Sem</button>`:''}</div>
   <div class="kids">${g.map(n=>{const x=kid(n,p);return `<button class="chip kid ${S.sel===n?'sel':''}" data-a="pick" data-v="${esc(n)}">${kidPh(x)}<b>${esc(numShort(x.num))}</b>${esc(x.dn||x.name||'?')}${mt?`<span class="lvl">${esc(tShort(x.tid))}</span>`:''}</button>`}).join('')||'<span class="muted small">prázdná</span>'}</div></div>`).join('')}</div>
  ${mx}</section>`
}
/* pomůcky: z volného textu jednotné položky bez duplicit */
const GEAR=[[/tašk/,'Tašky na pomůcky'],[/fotbal/,'Malé fotbalové míče'],[/velk\S* měkk|měkk\S* balón(?!k)/,'Velké měkké míče'],[/nafukovac|balónk/,'Nafukovací balónky'],[/pytlík/,'Pytlíky s fazolemi'],
 [/míč|míček|míčk/,'Měkké míčky'],[/rukavic/,'Rukavice'],[/pálk/,'Pálky'],[/\btee\b/,'Tee (stojánek)'],[/helm/,'Helmy'],[/kužel/,'Kužely'],[/\bmet[aouy]?\b/,'Mety'],
 [/obruč/,'Obruče'],[/kbelík|košík/,'Kbelíky'],[/nudl|žížal/,'Pěnové nudle'],[/\blan[oa]\b/,'Lano'],[/síť|placht|stěn/,'Síť nebo plachta'],[/píšťal/,'Píšťalka'],[/stopk/,'Stopky'],
 [/pásk|čepic/,'Látkové pásky na ocásky'],[/šátk/,'Barevné šátky'],[/lahv/,'Lahve s pitím']];
const GEAR_SKIP=/^(nic|případně|dostatečné|vymezený|čáry|vyznačené|na magnety)/;
function gearItems(txt){const out=[];String(txt||'').toLowerCase().replace(/\([^)]*\)/g,' ').split(/[,;]|\s+a\s+/).forEach(seg=>{
  seg=seg.trim();if(!seg||GEAR_SKIP.test(seg)||/^pro\s/.test(seg))return;const main=seg.split(/\s+nebo\s+/)[0];
  const hit=GEAR.find(([re])=>re.test(main))||GEAR.find(([re])=>re.test(seg));
  out.push(hit?hit[1]:seg.replace(/^[\d–-]+\s*/,'').replace(/^./,c=>c.toUpperCase()))});return[...new Set(out)]}
const GEAR_NAMES=[...new Set(GEAR.map(x=>x[1]))].sort((a,b)=>a.localeCompare(b,'cs'));
const gearOf=a=>Array.isArray(a&&a.gear)?a.gear:gearItems(a&&a.gear);
const gearText=a=>gearOf(a).join(', ')||'bez pomůcek';
function vGear(){
 const m=new Map();S.plan.blocks.forEach(b=>b.items.forEach(id=>{const a=ACT[id];if(!a)return;gearOf(a).forEach(g=>{if(!m.has(g))m.set(g,[]);if(!m.get(g).includes(a.n))m.get(g).push(a.n)})}));
 const items=[...m.entries()].sort((x,y)=>y[1].length-x[1].length||x[0].localeCompare(y[0],'cs'));
 return `<section class="card"><div class="sumline"><h2>Pomůcky do tašky</h2><span class="muted small">${items.length} položek</span></div>
  <ul class="gear">${items.map(([g,w],i)=>`<li><label><input type="checkbox" id="gear${i}" data-c="gear" data-v="${esc(g)}" ${S.gear[g]?'checked':''}><span><b>${esc(g)}</b><br><span class="small muted">${esc(w.join(', '))}</span></span></label></li>`).join('')}</ul></section>`
}

/* ===== Na hřišti ===== */
function steps(){const p=S.plan;if(!p)return[];const out=[];
 p.blocks.forEach((b,bi)=>{
  if(b.mode==='st'){const ri=rotInfo(b);for(let r=0;r<ri.rot;r++)out.push({bi,r,rot:ri.rot,min:r===ri.rot-1?ri.last:ri.rotMin})}
  else if(b.items.length>1){const per=Math.floor(b.min/b.items.length);b.items.forEach((id,i)=>out.push({bi,item:i,min:i===b.items.length-1?b.min-per*(b.items.length-1):per}))}
  else out.push({bi,item:0,min:b.min})});return out}
function stepTitle(s){const b=S.plan.blocks[s.bi];if(s.r!=null)return 'Stanoviště · rotace '+(s.r+1)+'/'+s.rot;return actName(b.items[s.item])}
function vField(){
 const bar=vOpenBar();
 if(!S.plan)return bar+ `<section class="card empty"><div class="em-ico" aria-hidden="true">⏱</div><h2>Žádný plán</h2><p class="muted">${canPlan()?'Sestav trénink v Plánování nebo otevři naplánovaný.':'Otevři naplánovaný trénink.'}</p><button class="btn" data-a="tab" data-v="${canPlan()?'plan':'planned'}">${canPlan()?'Naplánovat':'Naplánované'}</button></section>`;
 const st=steps();if(S.run.i>=st.length)S.run.i=Math.max(0,st.length-1);
 const s=st[S.run.i];if(!s)return `<section class="card empty"><h2>Plán je prázdný</h2></section>`;
 const b=S.plan.blocks[s.bi];let at=0;for(let i=0;i<S.run.i;i++)at+=st[i].min;
 let mid='';
 if(s.r!=null){mid=`<div class="mx-wrap" style="width:100%"><table class="mx"><thead><tr><th>Skupina</th><th>Stanoviště</th><th>Trenér</th></tr></thead><tbody>${S.plan.groups.map((g,gi)=>{const si=(gi+s.r)%b.items.length;return `<tr><th>${GL[gi]} · ${g.length}${faces(g,S.plan)}</th><td><button class="aname" style="font-size:17px" data-a="open" data-v="${b.items[si]}">${esc(actName(b.items[si]))}</button></td><td>${esc(gCo(S.plan,si))}</td></tr>`}).join('')}</tbody></table></div>
  <p class="small muted">${s.r===0?'Skupiny začínají u stanoviště se svým číslem.':'Na písknutí vláček na další stanoviště, trenéři zůstávají.'}</p>`}
 else{const a=ACT[b.items[s.item]],G=nG(S.plan);mid=`${G>1&&MODEABLE.includes(b.type)?`<p class="small">Všechny skupiny dělají totéž: ${S.plan.groups.map((g,gi)=>GL[gi]+' – '+esc(gCo(S.plan,gi))).join(', ')}</p>`:''}<button class="aname" data-a="open" data-v="${a?a.id:''}">${esc(a?a.n:'')}</button>${a&&AN[a.id]?`<div class="animbox" data-anim="${a.id}"></div>`:''}${a&&a.kid?`<div class="cue"><span class="label">Řekni dětem</span><br>${esc(a.kid)}</div>`:''}${a&&a.steps?`<div class="cue"><span class="label">Kroky</span>${stepsHtml(a)}</div>`:''}${a?`<div class="cue small">${esc(a.d)}</div>`:''}`}
 const nx=st[S.run.i+1];
 const fresh=S.run.i===0&&!S.run.running&&S.run.left==null;
 return bar+`<div class="row achk-row"><button class="btn ${fresh?'':'ghost '}sm" data-a="achk">✓ Zkontrolovat docházku</button><span class="small muted">${(S.plan.present||[]).length} dětí · ${nG(S.plan)} ${nG(S.plan)===1?'skupina':nG(S.plan)<5?'skupiny':'skupin'}</span></div><section class="card now">
  <div class="now-l"><span class="label">${esc(planTitle(S.plan))} · ${BT[b.type]||''} · ${at}′–${at+s.min}′ z ${S.plan.minutes}′</span>
  <div class="timer" id="timer">${s.min}:00</div>
  <div class="prog"><i id="prog"></i></div>
  ${nx?`<p class="small muted">Další: <b>${esc(stepTitle(nx))}</b> · ${nx.min} min</p>`:'<p class="small muted">Poslední blok tréninku</p>'}</div>
  <div class="now-r">
  ${mid}
  ${S.plan.groups.flat().length?'<div class="row" style="justify-content:center"><button class="btn ghost sm" data-a="mkopen">✓ Kdo co zvládl</button></div>':''}
  ${nx?'':'<button class="btn ball" data-a="rateopen">Zhodnotit trénink</button>'}</div>
 </section>
 <div class="fbar" role="group" aria-label="Ovládání časovače">
  <button class="fb" data-a="prev" aria-label="Předchozí blok" ${S.run.i===0?'disabled':''}>◀</button>
  <button class="fb main ${S.run.running?'run':''}" data-a="startstop">${S.run.running?'<i>❚❚</i>Pauza':(S.run.left!=null?'<i>▶</i>Dál':'<i>▶</i>Start')}</button>
  <button class="fb" data-a="plus1" aria-label="Přidat minutu">+1′</button>
  <button class="fb" data-a="next" aria-label="Další blok" ${S.run.i>=st.length-1?'disabled':''}>▶</button>
 </div>
 `+foldCard('prub','Průběh',`blok ${S.run.i+1} z ${st.length}`,`<section class="card"><h2>Průběh</h2><div class="steps">${st.map((x,i)=>{let a2=0;for(let j=0;j<i;j++)a2+=st[j].min;return `<button class="stp ${i===S.run.i?'cur':i<S.run.i?'done':''}" data-a="goto" data-v="${i}"><span>${a2}′</span><span>${esc(stepTitle(x))}</span><span>${x.min}′</span></button>`}).join('')}</div></section>`)+vAfter()
}
let beeped=false,wl=null;
function beep(){try{if(!actx)return;[0,.35,.7].forEach(t=>{const o=actx.createOscillator(),g=actx.createGain();o.frequency.value=880;o.connect(g);g.connect(actx.destination);g.gain.setValueAtTime(.001,actx.currentTime+t);g.gain.exponentialRampToValueAtTime(.4,actx.currentTime+t+.02);g.gain.exponentialRampToValueAtTime(.001,actx.currentTime+t+.25);o.start(actx.currentTime+t);o.stop(actx.currentTime+t+.3)})}catch(e){}if(navigator.vibrate)try{navigator.vibrate([200,100,200])}catch(e){}}
function curStep(){return steps()[S.run.i]}
/* ===== Na hřišti: rychlé odškrtnutí zvládnuté dovednosti ===== */
function mkDefault(){const s=curStep(),p=S.plan;let c=null;if(s){const b=p.blocks[s.bi],id=s.r!=null?b.items[s.r%b.items.length]:b.items[s.item],a=ACT[id];c=a&&FOCUS.includes(a.c)?a.c:null}
 c=c||(p.focus||[]).find(f=>FOCUS.includes(f))||'hazeni';const ks=p.groups.flat().map(n=>kid(n,p));
 const sk=SK.filter(x=>x.c===c);return(sk.find(x=>ks.some(k=>!skOf(plOf(k.tid).find(q=>q.num===k.num)).includes(x.id)))||sk[0]).id}
function openMk(){const p=S.plan;if(!p)return;if(!S.mk||!SK.some(x=>x.id===S.mk))S.mk=mkDefault();const sk=SK.find(x=>x.id===S.mk),s=curStep(),sh=$('#sheet');
 const has=k=>{const pl=plOf(k.tid).find(q=>q.num===k.num);return skOf(pl).includes(sk.id)};
 const st=s&&s.r!=null?p.blocks[s.bi]:null;let done=0,tot=0;
 const grp=p.groups.map((g,gi)=>{const ks=g.map(n=>Object.assign(kid(n,p),{key:n}));ks.forEach(k=>{tot++;if(has(k))done++});
  return `<div class="field"><span class="label">Skupina ${GL[gi]}${gCo(p,gi)?' · '+esc(gCo(p,gi)):''}${st?' · '+esc(actName(st.items[(gi+s.r)%st.items.length])):''}</span><div class="kids">${ks.map(k=>`<button class="chip kid mk ${has(k)?'on':''}" data-a="mkkid" data-v="${esc(k.key)}" aria-pressed="${has(k)}">${kidPh(k)}<b>${esc(numShort(k.num))}</b>${esc(k.dn||k.name||'?')}${has(k)?' ✓':''}</button>`).join('')||'<span class="muted small">prázdná</span>'}</div></div>`}).join('');
 sh.innerHTML=`<div role="dialog" aria-modal="true" aria-label="Kdo co zvládl"><div class="sumline"><h2>Kdo co zvládl</h2><button class="ib" data-a="close" aria-label="Zavřít">✕</button></div>
  <div class="field"><span class="label">Dovednost</span><select id="mk_sk" data-c="mksk">${FOCUS.map(f=>`<optgroup label="${esc(CATS[f])}">${SK.filter(x=>x.c===f).map(x=>`<option value="${x.id}" ${x.id===sk.id?'selected':''}>${esc(x.n)}</option>`).join('')}</optgroup>`).join('')}</select></div>
  <p class="small"><b>${done} z ${tot}</b> dětí na tréninku to zvládá. Klepni na dítě, které to dnes předvedlo; dalším klepnutím značku zrušíš.</p>
  ${grp}<p class="small muted">Ukládá se hned do karty dítěte (Dovednosti) a počítá se do návrhu úrovně.</p></div>`;
 sh.hidden=false;sh.dataset.id=''}
async function mkToggle(key){const p=S.plan,x=kid(key,p),t=clone(S.teams[x.tid]);if(!t)return;const pl=(t.players||[]).find(q=>q.num===x.num);if(!pl)return;const sk=skOf(pl),id=S.mk;
 pl.sk=sk.includes(id)?sk.filter(q=>q!==id):sk.concat([id]);await Store.put('teams',x.tid,t);openMk()}
function remaining(){const s=curStep();if(!s)return 0;if(S.run.running&&S.run.endAt)return S.run.endAt-Date.now();return S.run.left!=null?S.run.left:s.min*60000}
function tick(force){
 if(S.tab!=='field'||!S.plan)return;runApply();const s=curStep();if(!s)return;
 let ms=remaining();
 if(S.run.running&&ms<=0&&!beeped){beeped=true;beep();
  if(S.run.auto&&S.run.i<steps().length-1){S.run.i++;const n=curStep();S.run.endAt=(S.run.endAt||Date.now())+n.min*60000;S.run.left=null;beeped=false;saveRun();runPub();render();announce();return}
  say(S.run.i<steps().length-1?'Čas! Pokračujte dalším blokem.':'Konec tréninku. Výborně!')}
 if(S.run.running&&ms<=60000&&ms>0&&warnedFor!==S.run.i&&s.min>=2){warnedFor=S.run.i;say('Ještě minuta.',false,true)}
 const el=$('#timer'),pr=$('#prog');if(!el)return;
 const neg=ms<0,a=Math.abs(ms),m=Math.floor(a/60000),sec=Math.floor(a%60000/1000);
 el.textContent=(neg?'+':'')+m+':'+String(sec).padStart(2,'0');el.classList.toggle('over',neg);el.classList.toggle('last',!neg&&ms<=60000);el.classList.toggle('ok',S.run.running&&ms>60000);if(pr&&pr.parentNode&&pr.parentNode.dataset)pr.parentNode.dataset.st=neg?'over':ms<=60000?'last':'ok';
 if(pr)pr.style.width=Math.min(100,Math.max(0,100-ms/(s.min*600)))+'%'
}
setInterval(tick,250);
async function lock(on){if(on&&S.pref.wake===false)on=false;try{if(on&&navigator.wakeLock&&!wl)wl=await navigator.wakeLock.request('screen');else if(!on&&wl){await wl.release();wl=null}}catch(e){wl=null}}

/* ===== Hry a cviky ===== */
/* obrázky ze Sbírky her Eagles U7 2026 (číslo = strana hry ve sbírce); webová verze má složku img/ */
const GIMG={},GIMGV={},gImg=n=>'img/hra'+String(n).padStart(2,'0')+'.jpg';
[['g01',1],['g02',2],['g03',3],['g04',4],['g06',5],['g07',6],['g08',7],['g09',8],['g25',11],['g19',12],['g20',13],['g28',14],['g21',16],['g26',17],['g27',18],['g22',21],['g23',23],['g24',24],['g15',26],['g05',27],['g30',28],['g29',29],['g31',30]].forEach(([id,n])=>GIMG[id]=gImg(n));
[['g07',9],['g08',10],['g01',15],['g03',19],['g24',20],['g31',22],['g05',25],['g06',31]].forEach(([id,n])=>GIMGV[id]=gImg(n));
function vLib(){
 const L=S.lib;
 return `<section class="card">
  <div class="sumline"><h2>Hry a cviky</h2><button class="btn ghost sm" data-a="newact">+ Vlastní</button></div>
  <input type="search" id="libq" data-c="libq" placeholder="Hledat hru, cvik nebo pomůcku" value="${esc(L.q)}" aria-label="Hledat">
  <div class="row hs">${[['all','Vše'],['game','Hry'],['drill','Cviky'],['seq','Rutiny'],['routine','Organizace']].map(([k,l])=>`<button class="chip ${L.kind===k?'on':''}" data-a="lk" data-v="${k}">${l}</button>`).join('')}</div>
  ${(()=>{const nf=(L.age!=='all'?1:0)+(L.cat!=='all'?1:0);return `<div class="row"><button class="btn ghost sm" data-a="lfilt" aria-expanded="${!!L.f}">Věk a oblast${nf?' · '+[L.age!=='all'?L.age:'',L.cat!=='all'?CATS[L.cat]:''].filter(Boolean).join(', '):''}<span class="chev" aria-hidden="true">${L.f?'▴':'▾'}</span></button>${nf?'<button class="btn ghost sm" data-a="lfreset">Zrušit</button>':''}</div>`})()}
  ${!L.f?'':`<div class="row hs">${[['all','Každý věk'],['U6','Pro U6'],['U7','Pro U7']].map(([k,l])=>`<button class="chip ${L.age===k?'on':''}" data-a="la" data-v="${k}">${l}</button>`).join('')}</div>
  <div class="row hs">${[['all','Všechny oblasti']].concat(Object.entries(CATS)).filter(([k])=>k!=='rutina').map(([k,l])=>`<button class="chip ${L.cat===k?'on':''}" data-a="lc" data-v="${k}">${l}</button>`).join('')}</div>`}
 </section><div class="lib-list" id="libList"></div>`
}
function renderLibList(){
 const L=S.lib,q=L.q.trim().toLowerCase();
 const list=acts().filter(a=>(L.kind==='all'||a.k===L.kind)&&(L.age==='all'||agOf(a).includes(L.age))&&(L.cat==='all'||a.c===L.cat||(a.t||[]).includes(L.cat))&&(!q||(a.n+' '+(a.v||'')+' '+gearText(a)+' '+(a.gn||'')+' '+(a.dev||'')).toLowerCase().includes(q)))
  .sort((a,b)=>a.n.localeCompare(b.n,'cs'));
 const el=$('#libList');if(!el)return;
 el.innerHTML=list.length?`<p class="small muted">${list.length} položek</p>`+list.map(a=>`<button class="item" data-a="open" data-v="${a.id}"><h3>${esc(a.n)}${a.v?` <span class="muted" style="font-weight:500">/ ${esc(a.v)}</span>`:''}</h3><span class="kb ${a.k}">${KINDS[a.k]}</span><span class="meta"><b class="ag">${agTxt(a)}</b> · ${CATS[a.c]||''} · ${a.min} min${a.kids>1?' · od '+a.kids+' dětí':''}${a.st?' · na stanoviště':''}${a.out?' · venku':''}${a.hala?' · hala':''}${a.custom?' · vlastní':''}${rateBadge(a.id)}<br>${esc(gearText(a))}</span></button>`).join(''):`<section class="card empty"><div class="em-ico" aria-hidden="true">🔍</div><h2>Nic nenalezeno</h2><p class="muted">Žádná hra ani cvik neodpovídá ${L.q.trim()?'hledání „'+esc(L.q.trim())+'“ a ':''}vybraným filtrům.</p><div class="row"><button class="btn sm" data-a="libreset">Zrušit filtry</button><button class="btn ghost sm" data-a="newact">+ Přidat vlastní</button></div></section>`
}
function openAct(id){const a=ACT[id];if(!a)return;
 const sh=$('#sheet');
 sh.innerHTML=`<div role="dialog" aria-modal="true" aria-label="${esc(a.n)}">
  <div class="sumline"><span class="kb ${a.k}">${KINDS[a.k]} · ${CATS[a.c]||''}</span><button class="ib" data-a="close" aria-label="Zavřít">✕</button></div>
  <h2>${esc(a.n)}</h2>
  ${GIMG[a.id]?`<img class="gimg" src="${GIMG[a.id]}" alt="Obrázek ke hře ${esc(a.n)}" loading="lazy">`:''}
  ${AN[a.id]?`<div class="animbox" data-anim="${a.id}"></div>`:''}
  <div class="dl">
   <div><span class="label">${a.k==='game'?'Jak se hraje':'Jak na to'}</span><p>${esc(a.d)}</p></div>
   ${a.steps?`<div><span class="label">Kroky rutiny</span>${stepsHtml(a)}</div>`:''}
   ${a.va?`<div><span class="label">Varianta${a.v?' – '+esc(a.v):''}</span>${GIMGV[a.id]?`<img class="gimg" src="${GIMGV[a.id]}" alt="Obrázek k variantě ${esc(a.v||'')}" loading="lazy">`:''}<p>${esc(a.va)}</p></div>`:''}
   ${a.kid?`<div><span class="label">Řekni dětem</span><p>${esc(a.kid)}</p></div>`:''}
   <div><span class="label">Rozvíjí</span><p>${esc(a.dev||'')}</p></div>
   <div><span class="label">Pomůcky</span>${gearOf(a).length?`<div class="row" style="gap:6px">${gearOf(a).map(g=>`<span class="chip">${esc(g)}</span>`).join('')}</div>`:'<p>bez pomůcek</p>'}${a.gn?`<p class="small muted">${esc(a.gn)}</p>`:''}</div>
   <div><span class="label">Vhodné pro</span><div class="row" style="gap:6px">${AGES.map(g=>`<button class="chip ${agOf(a).includes(g)?'on':''}" data-a="agetog" data-v="${g}" aria-pressed="${agOf(a).includes(g)}">${g}</button>`).join('')}${S.ages[a.id]?`<button class="btn ghost sm" data-a="agereset">Vrátit návrh (${agDef(a).join(' · ')})</button>`:''}</div><p class="small muted">${S.ages[a.id]?'Upraveno trenérem.':'Návrh aplikace.'} Klepnutím změníš, platí pro všechny trenéry.</p></div>
   <div><span class="label">Parametry</span><p>${a.min} min · od ${a.kids||1} ${(a.kids||1)===1?'dítěte':'dětí'}${a.co>1?' · aspoň '+a.co+' trenéři':''}${a.st?' · hodí se na stanoviště':''}${a.out?' · jen venku':''}${a.hala?' · do haly':''}${rateBadge(a.id)}</p></div>
   ${a.link?`<div><span class="label">Video a návod</span><p><a href="${esc(a.link)}" target="_blank" rel="noopener">${esc(a.lt||'Odkaz')}</a></p></div>`:''}
  </div>
  ${a.custom?(S.confirm==='act'?`<div class="row"><span class="warnnote">Opravdu smazat?</span><button class="btn danger sm" data-a="delact" data-v="${esc(a.custom)}">Smazat</button><button class="btn ghost sm" data-a="noconf">Ne</button></div>`:`<div class="row"><button class="btn ghost sm" data-a="editact" data-v="${esc(a.custom)}">Upravit</button><button class="btn danger sm" data-a="askdel">Smazat</button></div>`):''}
 </div>`;sh.hidden=false;sh.dataset.id=id;mountAnims(sh)}
/* dlaždice dítěte jako v Kdo je kdo (dodá webová verze) */
/* kdo smí sestavovat a měnit plán tréninku (webová verze: správce nebo trenér s oprávněním) */
/* sdílený průběh tréninku mezi telefony (webová verze): runPub zveřejní, runApply převezme */
let runPub=()=>{},runApply=()=>{};
let canPlan=()=>true,planners=()=>[],planShare=()=>'';
let kidTile=null,kidTileSize=()=>'m',kidTileSeg=()=>'';
/* kontrola docházky na hřišti (nabídka, nic se neotevírá samo) */
function openAttChk(){const p=S.plan;if(!p)return;const ts=planTeams(p),mt=ts.length>1,pr=new Set((p.present||[]).map(k=>normKey(k,p))),cs=coachPool(),sel=coachSelIds(),gs=guests(),G=nG(p),sh=$('#sheet');
 const all=ts.reduce((n,t)=>n+plOf(t).length,0),nc=(p.coaches||[]).filter(n=>n!=='Trenér').length;
 sh.innerHTML=`<div role="dialog" aria-modal="true" aria-label="Kontrola docházky" class="achk"><div class="sumline"><h2>Kontrola docházky</h2><button class="ib" data-a="close" aria-label="Zavřít">✕</button></div>
  <p class="small muted">Klepnutím dítě odebereš nebo přidáš. Odebrané zmizí ze skupiny, přidané jde do nejmenší skupiny.</p>
  <h3>Trenéři · ${nc}</h3><div class="kids">${cs.map(c=>{const on=sel.includes(c.key);return `<button class="chip coach ${on?'on':'off'}" data-a="achkc" data-v="${esc(c.key)}" aria-pressed="${on}">${esc(c.name)}</button>`}).join('')}${gs.map(g=>`<span class="chip coach on">${esc(g)} <span class="guest">host</span></span>`).join('')}</div>
  <div class="sumline"><h3>Děti · ${pr.size} z ${all}</h3>${kidTile?kidTileSeg('achksz'):''}</div>
  ${ts.map(tid=>`${mt?`<h3 class="small muted">${esc(tName(tid))}</h3>`:''}<div class="${kidTile?'who-grid achk-grid '+kidTileSize():'kids'}">${plOf(tid).slice().sort((a,b)=>dn(a).localeCompare(dn(b),'cs')).map(x=>{const k=K(tid,x.num),on=pr.has(k);return kidTile?kidTile(tid,x,on,k,'achkk'):`<button class="chip kid ${on?'on':'off'}" data-a="achkk" data-v="${esc(k)}" aria-pressed="${on}">${kidPh({tid,num:x.num,name:x.name})}${esc(dn(x))}</button>`}).join('')||'<span class="muted small">soupiska je prázdná</span>'}</div>`).join('')}
  <div class="row achk-foot"><span><b>${pr.size} dětí · ${G} ${G===1?'skupina':G<5?'skupiny':'skupin'}</b><br><span class="small muted">${p.groups.map((g,i)=>GL[i]+' '+g.length).join(' · ')}</span></span><button class="btn" data-a="close">Vše sedí</button></div></div>`;
 sh.hidden=false;sh.dataset.id=''}
function closeSheet(){const sh=$('#sheet');sh.hidden=true;sh.innerHTML='';S.confirm=null}
function actForm(cid){const c=cid?S.custom[cid]:{k:'game',c:'hazeni',min:6,kids:2,e:2,st:0};
 const sh=$('#sheet');
 sh.innerHTML=`<div role="dialog" aria-modal="true" aria-label="Vlastní položka"><div class="sumline"><h2>${cid?'Upravit':'Nová'} položka</h2><button class="ib" data-a="close" aria-label="Zavřít">✕</button></div>
  <form id="actForm" class="dl" data-id="${esc(cid||'')}">
   <div class="field"><span class="label">Název</span><input type="text" id="f_n" name="n" required value="${esc(c.n||'')}"></div>
   <div class="grid2">
    <div class="field"><span class="label">Typ</span><select id="f_k" name="k">${Object.entries(KINDS).map(([k,l])=>`<option value="${k}" ${c.k===k?'selected':''}>${l}</option>`).join('')}</select></div>
    <div class="field"><span class="label">Oblast</span><select id="f_c" name="c">${Object.entries(CATS).map(([k,l])=>`<option value="${k}" ${c.c===k?'selected':''}>${l}</option>`).join('')}</select></div>
    <div class="field"><span class="label">Minuty</span><input type="number" id="f_min" name="min" min="1" max="30" value="${c.min||6}"></div>
    <div class="field"><span class="label">Nejméně dětí</span><input type="number" id="f_kids" name="kids" min="1" max="30" value="${c.kids||1}"></div>
   </div>
   <div class="field"><span class="label">Pomůcky</span><div class="row" style="gap:6px">${GEAR_NAMES.map((g,i)=>`<label class="chip" style="display:inline-flex;gap:6px;align-items:center"><input type="checkbox" id="f_g${i}" data-gear="${esc(g)}" ${gearOf(c).includes(g)?'checked':''}>${esc(g)}</label>`).join('')}</div>
    <input type="text" id="f_gear" name="gear" value="${esc(gearOf(c).filter(g=>!GEAR_NAMES.includes(g)).join(', '))}" placeholder="Další pomůcky, oddělené čárkou" aria-label="Další pomůcky">
    <input type="text" id="f_gn" name="gn" value="${esc(c.gn||'')}" placeholder="Poznámka k pomůckám (počty, varianty)" aria-label="Poznámka k pomůckám"></div>
   <div class="field"><span class="label">Popis</span><textarea id="f_d" name="d">${esc(c.d||'')}</textarea></div>
   <div class="field"><span class="label">Řekni dětem (nepovinné)</span><input type="text" id="f_kid" name="kid" value="${esc(c.kid||'')}"></div>
   <div class="field"><span class="label">Rozvíjí</span><input type="text" id="f_dev" name="dev" value="${esc(c.dev||'')}"></div>
   <label class="row"><input type="checkbox" id="f_st" name="st" ${c.st?'checked':''}> Hodí se na stanoviště s jedním trenérem</label>
   <label class="row"><input type="checkbox" id="f_warm" name="warm" ${(c.t||[]).includes('warm')?'checked':''}> Hodí se i na rozehřátí</label>
   <div class="row"><button class="btn" type="submit">Uložit</button></div>
  </form></div>`;sh.hidden=false}

/* ===== Nastavení: tým, soupiska, trenéři, aplikace ===== */
function saveTeam(t){return Store.put('teams',S.teamId,t)}
/* změna čísla dresu: přepsat i docházku a rozpracovaný plán */
function renumber(o,n){const pr=S.draft.present[S.teamId];if(pr){S.draft.present[S.teamId]=pr.map(x=>x===o?n:x);saveDraft()}
 if(S.plan&&planTeams(S.plan).includes(S.teamId)){const ok=K(S.teamId,o),nk=K(S.teamId,n),sw=a=>a.map(x=>normKey(x,S.plan)===ok?nk:x);S.plan.present=sw(S.plan.present||[]);S.plan.groups=(S.plan.groups||[]).map(sw);savePlan()}}

/* ===== Historie ===== */
function vHist(){
 if(!team())return noTeam();
 const list=histAll(),H=S.hist;
 const cnt={};list.slice(0,6).forEach(([,p])=>(p.focus||[]).forEach(f=>cnt[f]=(cnt[f]||0)+1));
 const miss=FOCUS.filter(f=>!cnt[f]),nFav=list.filter(([,p])=>p.fav).length;
 return `<section class="card"><h2>Historie · ${esc(team().name)}</h2>
  ${list.length?`<p class="small">Zaměření posledních ${Math.min(6,list.length)} tréninků: ${FOCUS.filter(f=>cnt[f]).map(f=>CATS[f]+' '+cnt[f]+'×').join(', ')||'–'}${miss.length?`<br><span class="muted">Dlouho se nedělalo: ${miss.map(f=>CATS[f]).join(', ')}</span>`:''}</p>
  <input type="search" id="histq" data-c="histq" placeholder="Hledat podle názvu, hry nebo trenéra" value="${esc(H.q)}" aria-label="Hledat v historii">
  ${(()=>{const nf=(H.sea&&SEA().name&&(SEA().from||SEA().to)?1:0)+(H.mine?1:0)+(H.fav?1:0)+(H.focus!=='all'?1:0);return `<div class="row"><button class="btn ghost sm" data-a="hfilt" aria-expanded="${!!H.f}">Filtr${nf?' · '+nf:''}<span class="chev" aria-hidden="true">${H.f?'▴':'▾'}</span></button>${nf?'<button class="btn ghost sm" data-a="hreset">Zrušit filtry</button>':''}</div>`})()}
  ${!H.f?'':`${SEA().name&&(SEA().from||SEA().to)?`<div class="row"><button class="chip ${H.sea?'on':''}" data-a="hsea" data-v="1">${esc(SEA().name)} · ${list.filter(([,p])=>inSeason(p.date)).length}</button><button class="chip ${!H.sea?'on':''}" data-a="hsea" data-v="0">Všechny sezóny</button></div>`:''}
  ${ME()?`<div class="row"><button class="chip ${!H.mine?'on':''}" data-a="hmine" data-v="0">Všech trenérů</button><button class="chip ${H.mine?'on':''}" data-a="hmine" data-v="1">Moje tréninky · ${list.filter(([,p])=>p.by===ME()).length}</button></div>`:''}
  <div class="row"><button class="chip ${!H.fav?'on':''}" data-a="hfav" data-v="0">Všechny · ${list.length}</button><button class="chip ${H.fav?'on':''}" data-a="hfav" data-v="1">★ Oblíbené · ${nFav}</button></div>
  <div class="row hs">${[['all','Všechna zaměření']].concat(FOCUS.map(f=>[f,CATS[f]])).map(([k,l])=>`<button class="chip ${H.focus===k?'on':''}" data-a="hfocus" data-v="${k}">${l}</button>`).join('')}</div>`}`
  :`<div class="em-ico" aria-hidden="true">📚</div><p class="muted">Uložené tréninky se objeví tady. Po tréninku ho uzavři na kartě Na hřišti tlačítkem <b>Trénink proběhl – uzavřít</b>. Pak tu najdeš souhrn, hodnocení a můžeš trénink použít znovu.</p><div class="row"><button class="btn sm" data-a="tab" data-v="plan">Naplánovat trénink</button></div>`}</section>
 <div id="histList" style="display:grid;gap:16px"></div>`
}
function histAll(){return Object.entries(S.plans).filter(([,p])=>!isPlanned(p)&&planTeams(p).includes(S.teamId)).sort((a,b)=>(b[1].date||'').localeCompare(a[1].date||''))}
/* ===== Souhrn uloženého tréninku ===== */
let sumParents=()=>'';
/* profil trenéra (webová verze): ME() = id přihlášeného trenéra, byName(id) = jeho jméno */
let ME=()=>'',byName=()=>'';
function openSummary(id){const p=S.plans[id];if(!p)return;const sh=$('#sheet'),G=p.groups||[],r=p.rate||{};let t=0;
 const its=[...new Set((p.blocks||[]).flatMap(b=>b.items))].map(i=>ACT[i]).filter(a=>a&&a.k!=='routine');
 const cats=[...new Set(its.map(a=>a.c).filter(c=>FOCUS.includes(c)))],up=Object.values(r).filter(v=>v>0).length,down=Object.values(r).filter(v=>v<0).length;
 const kidsTxt=g=>g.map(n=>{const x=kid(n,p);return esc((noNum(x.num)?'':x.num+' ')+(x.dn||x.name||'?'))}).join(', ');
 sh.innerHTML=`<div role="dialog" aria-modal="true" aria-label="Souhrn tréninku"><div class="sumline"><span class="kb game">Souhrn</span><button class="ib" data-a="close" aria-label="Zavřít">✕</button></div>
  <h2>${esc(planTitle(p))}</h2>
  <p class="small">${fmtDate(p.date)} · ${p.minutes} min · ${p.venue==='hala'?'hala':'venku'}${p.age?' · '+p.age:''}${p.season?' · '+esc(p.season):''} · ${planTeams(p).map(t=>esc(tName(t))).join(' + ')}</p>
  <div class="dl">
   <div><span class="label">Docházka</span><p><b>${(p.present||[]).length} dětí</b> · trenéři: ${(p.coaches||[]).map(esc).join(', ')||'–'}</p>
    ${G.length>1?G.map((g,gi)=>`<p class="small"><b>Skupina ${GL[gi]}${gCo(p,gi)?' · '+esc(gCo(p,gi)):''}:</b> ${kidsTxt(g)}</p>`).join(''):`<p class="small">${kidsTxt(p.present||[])}</p>`}</div>
   <div><span class="label">Zaměření</span><p>${(p.focus||[]).map(f=>CATS[f]).join(', ')||'–'}${p.week&&SEASON[p.week-1]?` · sezónní plán, týden ${p.week}: ${esc(SEASON[p.week-1].n)}`:''}</p>${cats.length?`<p class="small muted">Procvičené oblasti: ${cats.map(c=>CATS[c]).join(', ')}</p>`:''}</div>
   <div><span class="label">Průběh</span>${(p.blocks||[]).map(b=>{const st=t;t+=b.min;return `<p class="small"><b>${st}′ ${esc(BT[b.type]||b.type)}</b> · ${b.min} min${b.mode==='st'?' · stanoviště':''}<br>${b.items.map(i=>esc(actName(i))+(r[i]>0?' 👍':r[i]<0?' 👎':'')).join(', ')}</p>`}).join('')}</div>
   ${up||down?`<div><span class="label">Hodnocení</span><p>👍 ${up} · 👎 ${down}</p></div>`:''}
   ${p.note?`<div><span class="label">Poznámka</span><p>${esc(p.note)}</p></div>`:''}
   ${sumParents(p)}
  </div>
  <div class="row"><button class="btn ghost sm" data-a="hsumload" data-v="${esc(id)}">Otevřít k úpravám</button><button class="btn ghost sm" data-a="hsumpr" data-v="${esc(id)}">🖨 Vytisknout</button></div></div>`;
 sh.hidden=false;sh.dataset.id=''}
function renderHistList(){
 const el=$('#histList');if(!el)return;const H=S.hist,q=H.q.trim().toLowerCase();
 const seaOn=H.sea&&SEA().name&&(SEA().from||SEA().to),all=histAll(),list=all.filter(([,p])=>(!seaOn||inSeason(p.date))&&(!H.fav||p.fav)&&(!H.mine||!ME()||p.by===ME())&&(H.focus==='all'||(p.focus||[]).includes(H.focus)||(p.blocks||[]).some(b=>b.items.some(i=>ACT[i]&&ACT[i].c===H.focus)))&&(!q||(planTitle(p)+' '+(p.coaches||[]).join(' ')+' '+(p.blocks||[]).map(b=>b.items.map(actName).join(' ')).join(' ')).toLowerCase().includes(q)));
 if(!all.length){el.innerHTML='';return}
 el.innerHTML=(list.length?'':`<section class="card empty"><h2>Nic nenalezeno</h2><p class="muted">Žádný trénink neodpovídá filtru.${H.fav?' Hvězdičkou ☆ u tréninku ho přidáš do oblíbených.':''}</p><div class="row"><button class="btn sm" data-a="hreset">Zrušit filtry</button></div></section>`)+list.map(([id,p])=>`<section class="card"><div class="sumline"><h3><button class="hlink" data-a="hsum" data-v="${esc(id)}">${esc(planTitle(p))}</button>${p.name?` <span class="muted" style="font-weight:500">· ${fmtDate(p.date)}</span>`:''} · ${p.minutes} min${p.week?` <span class="lvl">týden ${p.week}</span>`:''}${p.season&&p.season!==SEA().name?` <span class="lvl">${esc(p.season)}</span>`:''}${p.rate&&Object.keys(p.rate).length?' <span class="lvl">zhodnoceno</span>':''}</h3><button class="ib star ${p.fav?'on':''}" data-a="fav" data-v="${esc(id)}" aria-pressed="${!!p.fav}" aria-label="${p.fav?'Odebrat z oblíbených':'Přidat do oblíbených'}">${p.fav?'★':'☆'}</button></div>
  <p class="small muted">${planTeams(p).length>1?'společně s '+planTeams(p).filter(t=>t!==S.teamId).map(t=>esc(tName(t))).join(', ')+' · ':''}${(p.present||[]).length} dětí · ${(p.coaches||[]).map(esc).join(', ')}${p.by&&byName(p.by)?' · připravil(a) '+esc(byName(p.by)):''}${(p.focus||[]).length?' · '+(p.focus||[]).map(f=>CATS[f]).join(', '):''}</p>
  <p class="small">${(p.blocks||[]).map(b=>b.items.map(actName).join(' + ')).join(' → ')}</p>
  ${S.confirm==='p_'+id?`<div class="row"><span class="warnnote">Smazat tento trénink?</span><button class="btn danger sm" data-a="delplan" data-v="${esc(id)}">Smazat</button><button class="btn ghost sm" data-a="noconf">Ne</button></div>`:`<div class="row"><button class="btn sm" data-a="hsum" data-v="${esc(id)}">Souhrn</button><button class="btn ghost sm" data-a="load" data-v="${esc(id)}">Otevřít</button>${canPlan()?`<button class="btn ghost sm" data-a="hmore" data-v="${esc(id)}" aria-expanded="${S.hmore===id}" aria-label="Další možnosti">⋯</button>`:''}</div>${S.hmore===id?`<div class="row tmore"><button class="btn ghost sm" data-a="dup" data-v="${esc(id)}">Použít znovu</button><button class="btn ghost sm" data-a="askplan" data-v="${esc(id)}">Smazat</button></div>`:''}`}
 </section>`).join('')
}

/* ===== Události ===== */
const actions={
 vtest:()=>say('Stanoviště. Každá skupina ke svému trenérovi. Ještě minuta.',true),
 menu:()=>{S.menu=!S.menu;render(true)},
 tab:v=>{S.menu=false;S.tab=v;ls.set('u7-tab',v);S.sel=null;render(true);window.scrollTo(0,0)},
 venue:v=>{S.draft.venue=v;saveDraft();render(true)},seanext:v=>{S.draft.date=v;const w=seasonWeek(v);if(w)S.draft.week=w;applySched(v);saveDraft();render(true)},age:v=>{S.draft.ageBy=Object.assign({},S.draft.ageBy,{[selKey()]:v});S.draft.age='';saveDraft();render(true)},
 min:v=>{S.draft.minutes=+v;S.draft.tpl='';saveDraft();render(true)},
 focus:v=>{const f=S.draft.focus;const i=f.indexOf(v);if(i>=0)f.splice(i,1);else f.push(v);saveDraft();render(true)},
 ctog:v=>{const s=coachSelIds();const i=s.indexOf(v);if(i>=0)s.splice(i,1);else s.push(v);S.draft.coachSel[selKey()]=s;saveDraft();render(true)},
 call:()=>{S.draft.coachSel[selKey()]=coachPool().map(c=>c.key);saveDraft();render(true)},
 cnone:()=>{S.draft.coachSel[selKey()]=[];saveDraft();render(true)},
 gdel:v=>{const g=guests().slice();g.splice(+v,1);S.draft.guests[selKey()]=g;saveDraft();render(true)},
 tsel:v=>{const s=selTeams();const i=s.indexOf(v);if(i>=0){if(s.length===1)return toast('Aspoň jeden tým musí zůstat vybraný.');s.splice(i,1)}else s.push(v);S.draft.teamsSel=s;saveDraft();render(true)},
 cdel:async v=>{const t=clone(team());t.coaches=coachesOf(t).filter(c=>c.id!==v);await saveTeam(t)},
 sun:()=>{S.pref.theme=S.pref.theme==='sun'?'':'sun';savePref();applyTheme();if(S.tab==='set')render(true)},
 mvopen:v=>{S.mv=S.mv===v?null:v;render(true)},
 mvno:()=>{S.mv=null;render(true)},
 mvgo:async v=>{const num=S.mv,sel=$('#mv_t'),tid=sel&&sel.value,src=clone(team()),dst=S.teams[tid]?clone(S.teams[tid]):null;const p=src.players.find(x=>x.num===num);if(!p||!dst)return;
  if(!Array.isArray(dst.players))dst.players=[];
  const clash=noNum(num)?dst.players.find(x=>noNum(x.num)&&(x.name||'').toLowerCase()===(p.name||'').toLowerCase()):dst.players.find(x=>x.num===num);
  if(clash){toast(noNum(num)?p.name+' už v týmu '+dst.name+' je.':'V týmu '+dst.name+' už má číslo '+num+' '+(clash.name||'jiné dítě')+'. Nejdřív jednomu změň číslo.');return}
  dst.players.push({num:p.num,name:p.name,lvl:p.lvl||''});S.mv=null;
  try{await Store.put('teams',tid,dst);if(v!=='1'){src.players=src.players.filter(x=>x.num!==num);await saveTeam(src)}toast((v==='1'?'Zkopírováno do ':'Přesunuto do ')+dst.name+'.');render(true)}catch(e){}},
 att:v=>{const x=kid(v),pr=presentOf(x.tid);const i=pr.indexOf(x.num);if(i>=0)pr.splice(i,1);else pr.push(x.num);S.draft.present[x.tid]=pr;saveDraft();render(true)},
 all:v=>{(v?[v]:selTeams()).forEach(t=>S.draft.present[t]=plOf(t).map(p=>p.num));saveDraft();render(true)},
 none:v=>{(v?[v]:selTeams()).forEach(t=>S.draft.present[t]=[]);saveDraft();render(true)},
 gen:()=>{S.confirm=null;generate()},genask:()=>{if(S.plan){S.confirm='gen';render(true)}else generate()},tmore:()=>{S.tmore=!S.tmore;render(true)},lfilt:()=>{S.lib.f=!S.lib.f;render(true)},lfreset:()=>{S.lib.age='all';S.lib.cat='all';render(true)},hfilt:()=>{S.hist.f=!S.hist.f;render(true)},hmore:v=>{S.hmore=S.hmore===v?null:v;renderHistList()},
 'm-':(v,el)=>{const b=S.plan.blocks[+el.dataset.b];b.min=Math.max(1,b.min-1);savePlan();render(true)},
 'm+':(v,el)=>{const b=S.plan.blocks[+el.dataset.b];b.min=Math.min(60,b.min+1);savePlan();render(true)},
 up:(v,el)=>{const i=+el.dataset.b,B=S.plan.blocks;if(i>0){[B[i-1],B[i]]=[B[i],B[i-1]];savePlan();render(true)}},
 down:(v,el)=>{const i=+el.dataset.b,B=S.plan.blocks;if(i<B.length-1){[B[i+1],B[i]]=[B[i],B[i+1]];savePlan();render(true)}},
 rm:(v,el)=>{S.plan.blocks.splice(+el.dataset.b,1);savePlan();render(true)},
 swap:(v,el)=>swap(+el.dataset.b,+el.dataset.s),
 bmode:(v,el)=>{const b=S.plan.blocks[+el.dataset.b];if(!b||b.mode===v||(v!=='st'&&b.mode!=='st'))return;setMode(b,v);savePlan();render(true)},
 additem:(v,el)=>{const b=S.plan&&S.plan.blocks[+el.dataset.b];if(b)openPick(+el.dataset.b,b.items.length)},
 rmitem:(v,el)=>{const b=S.plan.blocks[+el.dataset.b];if(b&&b.items.length>1){b.items.splice(+el.dataset.s,1);savePlan();render(true)}},
 addblk:()=>{const c=ctx();S.plan.blocks.forEach(b=>b.items.forEach(i=>c.used.add(i)));const a=best(pools.gameAny(c).filter(x=>!c.used.has(x.id)),c);if(!a)return toast('Žádná další vhodná hra.');const endI=S.plan.blocks.findIndex(b=>b.type==='end');S.plan.blocks.splice(endI<0?S.plan.blocks.length:endI,0,{id:uid(),type:'game',min:a.min,items:[a.id]});savePlan();render(true)},
 adddrink:()=>{const B=S.plan.blocks;const i=Math.max(1,Math.floor(B.length/2));B.splice(i,0,{id:uid(),type:'drink',min:3,items:['r04']});savePlan();render(true)},
 regroup:()=>{const p=S.plan,ts=selTeams(),gp=groupPlan(),old=new Set(planTeams(p)),had=Array.isArray(p.present),prev=new Set((p.present||[]).map(k=>normKey(k,p)));
  /* docházka: u týmů, které už v plánu byly, zůstanou jen označené děti; nově přidaný tým bere docházku z plánování */
  p.present=ts.flatMap(tid=>had&&old.has(tid)?plOf(tid).map(x=>K(tid,x.num)).filter(k=>prev.has(k)):presentOf(tid).map(n=>K(tid,n)));p.teams=ts;p.team=ts[0];p.coaches=coachNames();p.gco=gp.gco;p.gman=!!gCfg();p.groups=makeGroups(p.present,gp.G,S.draft.mix!==false);fitBlocks();S.sel=null;savePlan();render(true)},
 pick:v=>{S.sel=S.sel===v?null:v;render(true)},
 moveto:v=>{const g=S.plan.groups;g.forEach(x=>{const i=x.indexOf(S.sel);if(i>=0)x.splice(i,1)});g[+v].push(S.sel);S.sel=null;savePlan();render(true)},
 save:async()=>{const pv=S.plans[S.plan.id];try{await savePlanToHistory(false,!pv||isPlanned(pv)?'plan':'done');if(S.draft.name||S.draft.week){S.draft.name='';S.draft.week=0;saveDraft()}}catch(e){}},
 go:()=>{actions.tab('field')},
 rate:async(v,el)=>{const r=+el.dataset.r,p=S.plan;p.rate=Object.assign({},p.rate);if(p.rate[v]===r)delete p.rate[v];else p.rate[v]=r;savePlan();S.openRate=true;render(true);try{await savePlanToHistory(true)}catch(e){}},
 achk:()=>openAttChk(),ptteam:v=>pTeamToggle(v),achkk:v=>{pAttToggle(v);openAttChk()},achkc:v=>{actions.ctog(v);applyCoaches();openAttChk()},
 rateopen:()=>{S.openRate=true;if(S.tab!=='field')actions.tab('field');else render(true);setTimeout(()=>{const e=$('#rateCard');if(e&&e.scrollIntoView)e.scrollIntoView({behavior:'smooth'})},80)},
 copypar:async()=>{const t=$('#parentsTxt');if(!t)return;try{await navigator.clipboard.writeText(t.value);toast('Zkopírováno. Vlož do skupiny rodičů.')}catch(e){t.focus();t.select();toast('Text je označený, zkopíruj ho.')}},
 kid:v=>openKid(v),
 prplan:()=>{if(S.plan)printHtml(planPrintHtml(S.plan))},dipall:()=>printDip(players().map(p=>p.num)),dipone:v=>{closeSheet();printDip([v])},
 kidag:async(v,el)=>{const n=el.dataset.p,t=clone(team()),p=t.players.find(x=>x.num===n);if(!p)return;p.ag=v===teamAge(S.teamId)?'':v;await saveTeam(t);openKid(n)},
 kidlvlset:async(v,el)=>{const n=el.dataset.p,t=clone(team()),p=t.players.find(x=>x.num===n);if(!p)return;p.lvl=!v||p.lvl===v?'':v;if(!p.lvl)delete p.lvl;await saveTeam(t);openKid(n)},
 kidlvl:async v=>{const t=clone(team()),p=t.players.find(x=>x.num===v);if(!p)return;p.lvl=lvlFor(skOf(p).length);await saveTeam(t);openKid(v)},
 kidfocus:v=>{S.draft.focus=[v];saveDraft();actions.tab('plan');toast('Zaměření nastaveno: '+CATS[v])},
 week:v=>{const w=+v;S.draft.week=w;if(w){S.draft.focus=SEASON[w-1].f.slice()}saveDraft();render(true)},
 tpl:v=>{S.draft.tpl=v||'';saveDraft();render(true)},
 tplform:()=>{S.tplForm=!S.tplForm;render(true);setTimeout(()=>{const e=$('#tpl_name');if(e&&e.focus)e.focus()},50)},
 tplno:()=>{S.tplForm=false;render(true)},
 tplask:v=>{S.confirm='t_'+v;render(true)},
 tpldel:async v=>{S.confirm=null;if(S.draft.tpl===v){S.draft.tpl='';saveDraft()}await Store.del('tpls',v);render(true)},
 open:v=>openAct(v),close:()=>closeSheet(),
 startstop:()=>{if(!actx){try{const AC=window.AudioContext||window.webkitAudioContext;if(AC)actx=new AC()}catch(e){}}
  if(S.run.running){S.run.left=S.run.endAt-Date.now();S.run.running=false;S.run.endAt=null;lock(false)}
  else{const ms=remaining();S.run.endAt=Date.now()+ms;S.run.running=true;S.run.left=null;beeped=ms<=0;lock(true);if(ms>=curStep().min*60000-1000)announce()}saveRun();runPub();render(true)},
 plus1:()=>{if(S.run.running)S.run.endAt+=60000;else S.run.left=remaining()+60000;beeped=false;saveRun();runPub();tick()},
 next:()=>gotoStep(S.run.i+1),prev:()=>gotoStep(S.run.i-1),goto:v=>gotoStep(+v),
 lk:v=>{S.lib.kind=v;render(true)},fold:v=>{FOLD=Object.assign({},FOLD,{[v]:!FOLD[v]});ls.set('u7-fold',FOLD);render(true)},bedit:v=>{S.openBlk=S.openBlk===v?null:v;render(true)},pstep:v=>{S.pstep=+v;render(true);try{window.scrollTo(0,0)}catch(e){}},pmore:()=>{S.pmore=!S.pmore;render(true)},pattf:()=>{S.pattOpen=!S.pattOpen;ls.set('u7-pattopen',S.pattOpen);render(true)},libreset:()=>{S.lib={kind:'all',cat:'all',age:'all',q:''};render(true)},hreset:()=>{S.hist.fav=false;S.hist.mine=false;S.hist.focus='all';S.hist.q='';S.hist.sea=false;render(true);renderHistList()},hsum:v=>openSummary(v),hsumload:v=>{closeSheet();actions.load(v)},hsumpr:v=>{const p=S.plans[v];if(!p)return;closeSheet();printHtml(planPrintHtml(p))},popen:v=>switchPlan(v),pnew:()=>{parkCurrent();S.addNew=true;actions.tab('plan')},pnewno:()=>{S.addNew=false;render(true)},
 pdone:async()=>{if(!S.plan)return;try{await savePlanToHistory(true,'done')}catch(e){toast('Uložení se nepovedlo.');return}const id=S.plan.id;closePlan(id);toast('Trénink uzavřen a uložen do Historie.');if(!S.plan)actions.tab('plan');else render(true)},
 ppark:()=>{if(!S.plan)return;closePlan(S.plan.id);toast('Trénink odložen. Najdeš ho v menu Naplánované.');if(!S.plan)actions.tab('plan');else render(true)},
 psaveplan:async()=>{if(!S.plan)return;try{await savePlanToHistory(false,'plan')}catch(e){}render(true)},
 pclose:()=>{if(!S.plan)return;const id=S.plan.id;closePlan(id);toast('Trénink zavřen. V Historii zůstává.');if(!S.plan)actions.tab('plan');else render(true)},
 pstale:()=>{openList().filter(e=>stale(e)&&(!S.plan||e.plan.id!==S.plan.id)).forEach(e=>delete OPEN[e.plan.id]);saveOpen();render(true)},
 genadd:()=>{S.confirm=null;S.addNew=true;generate()},borrow:v=>{S.draft.guests[selKey()]=guests().concat([v]);saveDraft();if(S.tab==='train'&&S.plan)applyCoaches();else render(true);toast(v+' je na tomto tréninku jako host.')},pcoach:v=>{actions.ctog(v);applyCoaches()},gn:v=>{const k=selKey(),g=S.draft.grp||(S.draft.grp={});if(+v>=1)g[k]={n:+v,at:(g[k]&&g[k].at)||{}};else delete g[k];saveDraft();grpChanged()},gat:(v,el)=>{const k=selKey(),g=S.draft.grp||(S.draft.grp={});if(!g[k])return;g[k].at=Object.assign({},g[k].at,{[el.dataset.n]:+v});saveDraft();grpChanged()},pguest:v=>{const k=selKey(),g=guests().slice();g.splice(+v,1);S.draft.guests[k]=g;saveDraft();applyCoaches()},pickit:(v,el)=>openPick(+el.dataset.b,+el.dataset.s),pkk:v=>{if(S.pk){S.pk.k=v;pkRefresh()}},pkc:v=>{if(S.pk){S.pk.cat=v;pkRefresh()}},pickset:(v,el)=>{const b=S.plan.blocks[+el.dataset.b];if(b){b.items[+el.dataset.s]=v;savePlan()}closeSheet();render(true)},replan:()=>{S.confirm='replan';render(true)},replango:()=>{S.confirm=null;if(S.plan){delete OPEN[S.plan.id];saveOpen()}S.plan=null;S.sel=null;S.gear={};S.openRate=false;savePlan();S.run={i:0,left:null,endAt:null,running:false,auto:S.run.auto};saveRun();lock(false);actions.tab('plan');toast('Trénink zahozen. Naplánuj nový.')},patt:v=>pAttToggle(v),hsea:v=>{S.hist.sea=v==='1';render(true)},mkopen:()=>{S.mk=mkDefault();openMk()},mkkid:v=>mkToggle(v),la:v=>{S.lib.age=v;render(true)},
 agetog:async v=>{const id=$('#sheet').dataset.id,a=ACT[id];if(!a)return;const cur=agOf(a),nx=cur.includes(v)?cur.filter(x=>x!==v):AGES.filter(x=>x===v||cur.includes(x));if(!nx.length){toast('Aspoň jedna kategorie musí zůstat.');return}
  if(nx.join()===agDef(a).join())await Store.del('ages',id);else await Store.put('ages',id,{ag:nx});openAct(id);renderLibList()},
 agereset:async()=>{const id=$('#sheet').dataset.id;await Store.del('ages',id);openAct(id);renderLibList()},lc:v=>{S.lib.cat=v;render(true)},
 newact:()=>actForm(null),editact:v=>actForm(v),askdel:()=>{S.confirm='act';openAct($('#sheet').dataset.id)},
 delact:async v=>{await Store.del('custom',v);closeSheet();toast('Smazáno.')},
 noconf:()=>{const was=S.confirm;S.confirm=null;if(was==='act')openAct($('#sheet').dataset.id);else render(true)},
 team:v=>{S.teamId=v;ls.set('u7-team',v);S.confirm=null;S.mv=null;S.imp=null;render(true)},
 newteam:async()=>{const id='t'+uid();const n=Object.keys(S.teams).length+1;S.teamId=id;ls.set('u7-team',id);await Store.put('teams',id,{name:'Nový tým '+n,players:[],coaches:[]});render(true);setTimeout(()=>{const e=$('#tname');if(e){e.focus();e.select()}},60)},
 askteam:()=>{S.confirm='team';render(true)},
 delteam:async()=>{const id=S.teamId;S.confirm=null;if(S.draft.teamsSel){S.draft.teamsSel=S.draft.teamsSel.filter(t=>t!==id);saveDraft()}await Store.del('teams',id);S.teamId=null;fixTeam();render(true)},
 lvl:async v=>{const t=clone(team());const p=t.players.find(p=>p.num===v);p.lvl=LVL_NEXT[p.lvl||'']??'';await saveTeam(t)},
 pdel:async v=>{const t=clone(team());t.players=t.players.filter(p=>p.num!==v);await saveTeam(t)},
 impinto:async()=>{const t=clone(team());const old=new Map((t.players||[]).map(p=>[p.num,p.lvl||'']));t.players=S.imp.R.players.map(p=>({num:String(p.num),name:p.name||'',lvl:old.get(String(p.num))||''}));S.imp=null;await saveTeam(t);toast('Soupiska převzata.')},
 impnew:async()=>{const id='t'+uid();const r=S.imp.R;S.imp=null;S.teamId=id;ls.set('u7-team',id);await Store.put('teams',id,{name:r.name||'Tým',players:r.players.map(p=>({num:String(p.num),name:p.name||'',lvl:''})),coaches:[]});toast('Tým přidán.')},
 impno:()=>{S.imp=null;render(true)},
 load:v=>{parkCurrent();S.plan=clone(S.plans[v]);S.draft.name=S.plan.name||'';S.draft.week=S.plan.week||0;S.draft.teamsSel=planTeams(S.plan).filter(t=>S.teams[t]);S.draft.minutes=S.plan.minutes;selectCoachesByNames(S.plan.coaches||[]);restoreGrp(S.plan);S.draft.date=S.plan.date;saveDraft();savePlan();S.run={i:0,left:null,endAt:null,running:false,auto:S.run.auto};saveRun();actions.tab('train')},
 dup:v=>{parkCurrent();const p=clone(S.plans[v]);S.draft.teamsSel=planTeams(p).filter(t=>S.teams[t]);p.teams=selTeams();p.team=p.teams[0];p.id=uid();p.date=today();p.present=presentKeys();p.coaches=coachNames();S.plan=p;S.draft.date=p.date;const gp=groupPlan();p.gco=gp.gco;p.gman=!!gCfg();p.groups=makeGroups(p.present,gp.G,S.draft.mix!==false);fitBlocks();saveDraft();savePlan();S.run={i:0,left:null,endAt:null,running:false,auto:S.run.auto};saveRun();actions.tab('train')},
 hfav:v=>{S.hist.fav=v==='1';render(true)},hmine:v=>{S.hist.mine=v==='1';render(true)},
 hfocus:v=>{S.hist.focus=v;render(true)},
 fav:async v=>{const p=clone(S.plans[v]);if(!p)return;p.fav=!p.fav;try{await Store.put('plans',v,p);if(S.plan&&S.plan.id===v){S.plan.fav=p.fav;savePlan()}toast(p.fav?'Přidáno do oblíbených.':'Odebráno z oblíbených.')}catch(e){}},
 askplan:v=>{S.confirm='p_'+v;render(true)},
 delplan:async v=>{S.confirm=null;await Store.del('plans',v);render(true)}
};
function gotoStep(i){const st=steps();if(i<0||i>=st.length)return;S.run.i=i;const s=st[i];beeped=false;if(S.run.running){S.run.endAt=Date.now()+s.min*60000;S.run.left=null;announce()}else S.run.left=null;saveRun();runPub();render(true)}
document.addEventListener('click',e=>{if(S.menu&&!e.target.closest('.menu')){S.menu=false;render(true)}const b=e.target.closest('[data-a]');if(!b){if(e.target.id==='sheet')closeSheet();return}if(b.disabled)return;if(!canPlan()&&PLAN_ONLY.has(b.dataset.a)){e.preventDefault();toast('Plán tréninku mění jen trenér s oprávněním plánovat.');return}const f=actions[b.dataset.a];if(f){e.preventDefault();f(b.dataset.v,b)}});
const PLAN_ONLY=new Set(['gen','genask','genadd','replan','replango','dup','bedit','addblk','adddrink','tplform','askplan','delplan','pnew','m+','m-','up','down','rm','bmode','pickit','swap','additem','rmitem','psaveplan']);
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(S.menu){S.menu=false;render(true)}else if(!$('#sheet').hidden)closeSheet()});
$('#teamSel').addEventListener('change',e=>actions.team(e.target.value));
document.addEventListener('input',e=>{const id=e.target.id;if((id==='parHw'||id==='parNote')&&S.plan){const t=$('#parentsTxt');if(t)t.value=parTxt(pubData(S.plan))}});
document.addEventListener('input',e=>{const el=e.target,c=el.dataset.c;if(!c)return;
 if(c==='libq'){S.lib.q=el.value;renderLibList()}
 else if(c==='pkq'&&S.pk){S.pk.q=el.value;renderPickList()}
 else if(c==='histq'){S.hist.q=el.value;renderHistList()}
});
document.addEventListener('change',async e=>{const el=e.target,c=el.dataset.c;if(!c)return;
 if(c==='date'){S.draft.date=el.value||today();saveDraft();if(S.plan){S.plan.date=S.draft.date;savePlan()}render()}
 else if(c==='trname'){S.draft.name=el.value;saveDraft()}
 else if(c==='planote'){S.plan.note=el.value;savePlan();if(S.plans[S.plan.id])savePlanToHistory(true).catch(()=>{})}
 else if(c==='mksk'){S.mk=el.value;openMk()}
 else if(c==='btype'){setBlockType(+el.dataset.b,el.value)}
 else if(c==='addbtype'){if(el.value)addBlock(el.value);el.value=''}
 else if(c==='pmin'&&S.plan&&canPlan()){const p=S.plan,nw=+el.value,old=p.blocks.reduce((a,b)=>a+b.min,0);if(!(nw>0))return;
  /* délka tréninku: bloky se poměrně přepočítají, zbytek dorovná nejdelší blok */
  if(old>0){p.blocks.forEach(b=>b.min=Math.max(1,Math.round(b.min*nw/old)));const d=nw-p.blocks.reduce((a,b)=>a+b.min,0);if(d){const big=p.blocks.reduce((m,b)=>b.min>m.min?b:m,p.blocks[0]);big.min=Math.max(1,big.min+d)}}
  p.minutes=nw;S.draft.minutes=nw;saveDraft();savePlan();if(S.plans[p.id])savePlanToHistory(true).catch(()=>{});render(true)}
 else if(c==='voice'){S.pref.voice=el.checked;savePref();if(el.checked)say('Hlášení zapnuto.')}
 else if(c==='whistle'){S.pref.whistle=el.checked;savePref();if(el.checked)whistle()}
 else if(c==='vname'){S.pref.vname=el.value;savePref();say('Ahoj děti, jdeme na to!',true)}
 else if(c==='vrate'){S.pref.vrate=el.value;savePref();say('Ještě minuta.',true)}
 else if(c==='skill'){const t=clone(team()),pl=t.players.find(x=>x.num===el.dataset.p);if(!pl)return;const sk=skOf(pl);pl.sk=el.checked?[...new Set(sk.concat([el.dataset.v]))]:sk.filter(x=>x!==el.dataset.v);await saveTeam(t);openKid(el.dataset.p)}
 else if(c==='planname'){S.plan.name=el.value.trim();savePlan();render(true)}
 else if(c==='gear'){S.gear[el.dataset.v]=el.checked}
 else if(c==='auto'){S.run.auto=el.checked;saveRun()}
 else if(c==='tname'){const t=clone(team());t.name=el.value.trim()||'Tým';await saveTeam(t)}
 else if(c==='cname'){const t=clone(team());const cs=coachesOf(t);const x=cs.find(c=>c.id===el.dataset.v);const nv=el.value.trim();if(x&&nv){x.name=nv;t.coaches=cs;await saveTeam(t)}else render(true)}
 else if(c==='theme'){S.pref.theme=el.value;savePref();applyTheme()}
 else if(c==='mix'){S.draft.mix=el.checked;saveDraft()}
 else if(c==='wxh'){S.pref.wx=Object.assign({},S.pref.wx,{h:+el.value});savePref();render(true)}
 else if(c==='wake'){S.pref.wake=el.checked;savePref();if(!el.checked)lock(false)}
 else if(c==='pname'){const t=clone(team());const p=t.players.find(p=>p.num===el.dataset.v);if(p){p.name=el.value.trim();await saveTeam(t)}}
 else if(c==='pnum'){const t=clone(team()),old=el.dataset.v;let nv=el.value.trim().replace(/^0+(?=\d)/,'');
  if(nv&&!/^\d{1,3}$/.test(nv)){toast('Číslo dresu má 1–3 číslice.');render(true);return}
  if(!nv){if(noNum(old))return;nv='~'+uid().slice(-6)}
  if(t.players.some(p=>p.num===nv&&p.num!==old)){toast('Číslo '+nv+' už má někdo jiný.');render(true);return}
  const p=t.players.find(p=>p.num===old);if(!p)return;p.num=nv;renumber(old,nv);await saveTeam(t)}
 else if(c==='imp'){const f=el.files&&el.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const b=JSON.parse(r.result);const R=b&&(b.R||(b.kind==='team'&&b.R));if(!R||!Array.isArray(R.players))throw 0;S.imp={R:{name:R.name||'',players:R.players.filter(p=>p&&p.num!=null)}};render(true)}catch(x){toast('Tohle není soubor týmu ze zápisníku.')}};r.readAsText(f)}
});
document.addEventListener('submit',async e=>{e.preventDefault();const f=e.target;
 if(f.id==='addC'){const name=$('#nc_name').value.trim();if(!name)return toast('Napiš jméno trenéra.');const t=clone(team());const cs=coachesOf(t);if(cs.some(c=>c.name.toLowerCase()===name.toLowerCase()))return toast(name+' už v seznamu je.');const id='c'+uid();cs.push({id,name});t.coaches=cs;
  Object.keys(S.draft.coachSel).forEach(k=>{if(k.split('+').includes(S.teamId))S.draft.coachSel[k].push(K(S.teamId,id))});saveDraft();await saveTeam(t);render(true);const n=$('#nc_name');if(n)n.focus();return}
 if(f.id==='tplForm'){const name=$('#tpl_name').value.trim();if(!name)return toast('Napiš název šablony.');const id='p'+uid();await Store.put('tpls',id,{name,blocks:S.plan.blocks.map(b=>({type:b.type,min:b.min,mode:b.mode==='st'?'st':'same'}))});S.tplForm=false;toast('Šablona uložena. Najdeš ji v Plánování.');render(true);return}
 if(f.id==='addGuest'){const name=$('#g_name').value.trim();if(!name)return;S.draft.guests[selKey()]=guests().concat([name]);saveDraft();render(true);return}
 if(f.id==='addGuestT'){const name=$('#gt_name').value.trim();if(!name)return;S.draft.guests[selKey()]=guests().concat([name]);saveDraft();applyCoaches();return}
 if(f.id==='addP'){const raw=$('#np_num').value.trim().replace(/^0+(?=\d)/,''),name=$('#np_name').value.trim();if(!name)return toast('Napiš jméno dítěte.');if(raw&&!/^\d{1,3}$/.test(raw))return toast('Číslo dresu má 1–3 číslice.');const num=raw||'~'+uid().slice(-6);const t=clone(team());if(t.players.some(p=>p.num===num))return toast('Číslo '+num+' už v soupisce je.');t.players.push({num,name,lvl:''});
  const pr=S.draft.present[S.teamId];if(pr){pr.push(num);saveDraft()}await saveTeam(t);render(true);const n=$('#np_num');if(n)n.focus()}
 if(f.id==='actForm'){const g=id=>$(id).value;const d={n:g('#f_n').trim(),k:g('#f_k'),c:g('#f_c'),min:Math.max(1,+g('#f_min')||5),kids:Math.max(1,+g('#f_kids')||1),gear:[...document.querySelectorAll('#actForm [data-gear]')].filter(x=>x.checked).map(x=>x.dataset.gear).concat(g('#f_gear').split(',').map(x=>x.trim()).filter(Boolean).map(x=>x.replace(/^./,ch=>ch.toUpperCase()))).filter((x,i,arr)=>arr.indexOf(x)===i),gn:g('#f_gn').trim(),d:g('#f_d').trim(),kid:g('#f_kid').trim(),dev:g('#f_dev').trim(),st:$('#f_st').checked?1:0,e:2,t:$('#f_warm').checked?['warm']:[]};
  if(d.k==='routine')d.slot='start';if(!d.n)return toast('Doplň název.');const id=f.dataset.id||uid();await Store.put('custom',id,d);closeSheet();toast('Uloženo.');if(S.tab==='lib')render(true)}
});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&S.run.running)lock(true)});

/* Verze aplikace: při každém vydání zvýšit APP_VERSION a datum (stejně jako ve Scorekeeperu). */
const APP_VERSION='1.5',APP_DATE='2026-11-10';
const verTxt=()=>'verze '+APP_VERSION;
const DEN_NAME={teamlist:'seznam týmů',teams:'soupisky',training:'tréninková data',photos:'fotky'};
const deniedKey=p=>p.split('/')[0];
try{const hv=document.getElementById('hver');if(hv)hv.textContent=verTxt()}catch(e){}
/* =================================================================================
   WEBOVÁ VERZE · Firebase Realtime Database sdílená se Scorekeeperem
   Role: správce (kód správce ze Scorekeeperu) · trenér (osobní kód pinmap/<kód>={role:'coach',coach:<id ze staff>},
         vidí jen své týmy; nebo společný kód bez pole coach, vidí všechny týmy)
   Návštěvy stránky pro rodiče: views/<tid>/<pushId> = {t,uid,dev} · zapisuje kdokoli, čte jen správce
   Historie přihlášení: logins/<pushId> = {t,uid,role,coach,code(4 znaky),dev,kind} · čte jen správce
   Čte:  teamlist/<tid> · teams/<tid>/roster  (spravuje Scorekeeper)
   Píše: training/staff (trenéři a jejich týmy) · training/kids/<tid> · training/{plans,custom,tpls}/<id>
   Obsah ukládáme jako JSON text {ts,json}, aby se zachovaly prázdné hodnoty a pole.
   ================================================================================= */
const FB_CONFIG={apiKey:"AIzaSyDqwd6A6eaeHlczoLhGvaxQlzdp9od-0Pg",authDomain:"eagles-scorekeeper.firebaseapp.com",databaseURL:"https://eagles-scorekeeper-default-rtdb.europe-west1.firebasedatabase.app",projectId:"eagles-scorekeeper",storageBucket:"eagles-scorekeeper.firebasestorage.app",messagingSenderId:"691498301504",appId:"1:691498301504:web:ec05dfb8a51095ec1e87a5"};
const WKEY='u7w-auth',CODE_ABC='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',COLS=['plans','custom','tpls','ages'];
const W={coachId:null,logins:null,lgFilter:'',lgMore:false,lgErr:'',pdel:null,sdel:null,phMsg:'',phDel:null,assign:null,rmove:null,rNoNum:false,rmsg:'',role:null,code:null,uid:null,online:false,msg:'',busy:false,pins:null,pinMsg:'',imp:null,impMsg:'',fb:null,subs:[],denied:{},pub:{},seen:{},loaded:{},raw:{teamlist:{},roster:{},coaches:{},kids:{},photos:{},staff:null}};
const J=v=>JSON.stringify(v);
const PJ=v=>{try{return v&&typeof v.json==='string'?JSON.parse(v.json):null}catch(e){return null}};
const normCode=v=>String(v||'').toUpperCase().replace(/[^A-Z0-9]/g,'').replace(/^(.{4})(.+)$/,'$1-$2');
function genCode(){let c='';const r=crypto.getRandomValues(new Uint32Array(8));for(let i=0;i<8;i++)c+=CODE_ABC[r[i]%CODE_ABC.length];return c.slice(0,4)+'-'+c.slice(4)}
const baseUrl=()=>location.origin+location.pathname;
const isPerm=e=>/permission/i.test(String(e&&(e.code||e.message)));
const ROLE_NAME={admin:'Správce',coach:'Trenér'};
/* ---------- profil trenéra ---------- */
const ME_KEY='u7w-me',PREF_SYNC=['whistle','theme','wake','voice','vrate','wx'];
function meEntry(){if(!W.coachId)return null;if(Array.isArray(W.raw.staff))return W.raw.staff.find(c=>c.id===W.coachId)||null;return ls.get(ME_KEY,null)}
function whoLabel(){if(W.role==='admin')return 'Správce';if(W.coachId){const m=meEntry();return (m&&m.name?m.name:'Trenér')+' · trenér'}return 'Trenér · společný kód'}
/* trenér s osobním kódem vidí jen týmy, u kterých ho správce zaškrtl */
function myTeamFilter(out){if(!W.coachId||W.role==='admin')return out;const m=meEntry(),ok=new Set(m&&m.teams||[]),r={};Object.keys(out).forEach(t=>{if(ok.has(t))r[t]=out[t]});return r}
ME=()=>W.coachId||'';canPlan=()=>W.role==='admin'||(!!W.coachId&&!!W.plan);planners=()=>staffList().filter(c=>c.plan).map(c=>c.name);byName=id=>{const c=staffList().find(x=>x.id===id);return c?c.name:''};
prefHook=()=>{if(!W.coachId||!W.fb||W.role==='admin')return;const o={};PREF_SYNC.forEach(k=>{if(S.pref[k]!==undefined)o[k]=S.pref[k]});const ts=Date.now();ls.set('u7w-prefts',ts);Web.write('training/prefs/'+W.coachId,{ts,json:J(o)})};
/* ---------- historie přihlášení ---------- */
function devLabel(){const u=navigator.userAgent||'';
 const os=/iPhone/.test(u)?'iPhone':/iPad/.test(u)||(/Macintosh/.test(u)&&navigator.maxTouchPoints>1)?'iPad':/Android/.test(u)?'Android':/Windows/.test(u)?'Windows':/Mac OS X|Macintosh/.test(u)?'Mac':/Linux/.test(u)?'Linux':'jiné zařízení';
 const br=/Edg\//.test(u)?'Edge':/SamsungBrowser/.test(u)?'Samsung Internet':/Firefox|FxiOS/.test(u)?'Firefox':/CriOS|Chrome/.test(u)?'Chrome':/Safari/.test(u)?'Safari':'';
 let pwa='';try{if((window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone)pwa=' · z plochy'}catch(e){}
 return (os+(br?', '+br:'')+pwa).slice(0,78)}
function logLogin(kind){if(!W.fb||!W.uid||!W.role)return;const k='u7w-lastlog';if(kind==='open'&&Date.now()-(+ls.get(k,0)||0)<6*3600e3)return;ls.set(k,Date.now());
 W.fb.db.ref('logins').push({t:firebase.database.ServerValue.TIMESTAMP,uid:W.uid,role:W.role,coach:W.coachId||'',code:(W.code||'').slice(0,4),dev:devLabel(),kind}).catch(()=>{})}
const lgKey=x=>x.role==='admin'?'admin':x.coach||'shared';
const lgWho=x=>x.role==='admin'?'Správce':x.coach?(byName(x.coach)||'odebraný trenér'):'Společný kód';
const lgTime=t=>t?new Date(t).toLocaleString('cs-CZ',{day:'numeric',month:'numeric',year:'numeric',hour:'2-digit',minute:'2-digit'}):'–';
function lastSeen(id){const x=(W.logins||[]).find(l=>l.coach===id);return x?lgTime(x.t):''}
/* ---------- WhatsApp zpráva trenérům o naplánovaném tréninku ----------
   phones/<coachId> = "+420…" · čte i zapisuje jen správce */
const appUrl=()=>location.origin+location.pathname;
function coachMsg(p,id){const d=p.date?new Date(p.date+'T12:00:00'):null,t=SEA().time||'',cs=(p.coaches||[]).filter(n=>n&&n!=='Trenér');
 return `🗓 Trénink ${d?['ne','po','út','st','čt','pá','so'][d.getDay()]+' ':''}${fmtDate(p.date)}${t?' v '+t:''} · ${p.venue==='hala'?'hala':'venku'} (${p.minutes} min)${p.name?'\n'+p.name:''}
Týmy: ${planTeams(p).map(tName).join(' + ')} · ${(p.present||[]).length} dětí${cs.length?'\nTrenéři: '+cs.join(', '):''}
Otevřít v aplikaci: ${appUrl()}?trenink=${encodeURIComponent(id)}`}
const waNum=v=>{let d=String(v||'').replace(/[^0-9+]/g,'');if(d.startsWith('+'))d=d.slice(1);else if(d.startsWith('00'))d=d.slice(2);else if(d.length===9)d='420'+d;return d.length>=11?d:''};
async function loadPhones(){if(!W.fb||W.role!=='admin'||W.phones!==undefined)return;W.phones=null;try{W.phones=(await W.fb.db.ref('phones').once('value')).val()||{}}catch(e){W.phones={};W.phErr=isPerm(e)?'Telefonní čísla zatím nejde načíst: ve Firebase je potřeba vložit nová pravidla (database.rules.json).':'Čísla se nepodařilo načíst.'}render(true)}
planShare=id=>{const p=S.plans[id]||(S.plan&&S.plan.id===id?S.plan:null);if(!p)return'';let one='';
 if(W.role==='admin'){if(W.phones===undefined)loadPhones();const ph=W.phones||{},st=staffList(),names=(p.coaches||[]).filter(n=>n&&n!=='Trenér');
  const who=names.map(n=>{const c=st.find(x=>x.name===n);return c&&waNum(ph[c.id])?c:null}).filter(Boolean);
  if(who.length)one=who.map(c=>`<button class="chip sm" data-a="pwa1" data-v="${esc(id)}" data-c2="${esc(c.id)}" aria-label="Poslat ${esc(c.name)} přes WhatsApp">📲 ${esc(c.name)}</button>`).join('')}
 return `<div class="row wa-row"><button class="btn ghost sm" data-a="pwa" data-v="${esc(id)}">📲 Poslat trenérům</button>${one}</div>`};
/* ---------- sdílený průběh tréninku: training/runs/<planId> = {i,running,endS,left,ts,by}
   endS = konec bloku v serverovém čase; každý telefon si ho přepočítá podle svého posunu hodin ---------- */
W.off=0;W.runs={};
runPub=()=>{const p=S.plan;if(!p||!S.plans[p.id]||!W.fb)return;const r=S.run,now=Date.now()+W.off;
 const o={i:r.i,running:!!r.running,endS:r.running&&r.endAt?Math.round(r.endAt+W.off):null,left:r.running?null:(r.left==null?null:Math.round(r.left)),ts:now,by:ME()||W.role||''};
 r.rts=now;W.runs[p.id]=o;W.fb.db.ref('training/runs/'+p.id).set(o).catch(()=>{})};
runApply=()=>{const p=S.plan;if(!p)return false;const o=W.runs&&W.runs[p.id];if(!o||!(o.ts>(S.run.rts||0)))return false;
 if(Date.now()+W.off-o.ts>12*3600e3)return false;
 const prevI=S.run.i,wasRun=S.run.running,n=steps().length;S.run.i=Math.min(Math.max(0,o.i|0),Math.max(0,n-1));S.run.running=!!o.running;
 S.run.endAt=o.running&&o.endS?o.endS-W.off:null;S.run.left=o.running?null:(o.left==null?null:o.left);S.run.rts=o.ts;
 beeped=S.run.running&&S.run.endAt<=Date.now();saveRun();try{lock(S.run.running)}catch(e){}
 if(S.run.running&&(prevI!==S.run.i||!wasRun)&&S.tab==='field')announce();
 return true};
function runsSub(){if(!W.fb||W.runSub)return;W.runSub=1;
 W.fb.db.ref('.info/serverTimeOffset').on('value',x=>{W.off=+x.val()||0});
 Web.on('training/runs',x=>{W.runs=x.val()||{};if(W.role==='admin'&&!W.runClean){W.runClean=1;const old=Date.now()+W.off-7*864e5,u={};Object.entries(W.runs).forEach(([k,o])=>{if(!o||!o.ts||o.ts<old)u[k]=null});if(Object.keys(u).length)W.fb.db.ref('training/runs').update(u).catch(()=>{})}if(S.plan&&W.runs[S.plan.id]&&runApply()&&(S.tab==='field'||S.tab==='train'))render(true)})}
async function loadLogins(){if(!W.fb||W.role!=='admin')return;W.lgErr='';
 try{const v=(await W.fb.db.ref('logins').orderByKey().limitToLast(300).once('value')).val()||{};W.logins=Object.entries(v).map(([id,x])=>Object.assign({id},x)).sort((a,b)=>(b.t||0)-(a.t||0))}
 catch(e){W.logins=[];W.lgErr=isPerm(e)?'Historii zatím nejde načíst: ve Firebase je potřeba vložit nová pravidla (database.rules.json).':'Historii se nepodařilo načíst.'}
 /* úklid: záznamy starší než rok */
 W.fb.db.ref('logins').orderByChild('t').endAt(Date.now()-365*864e5).limitToFirst(200).once('value').then(s=>{const u={};s.forEach(c=>{u[c.key]=null});if(Object.keys(u).length)return W.fb.db.ref('logins').update(u)}).catch(()=>{});
 if(S.tab==='set')render(true)}
function vLogins(){if(W.logins===null){W.logins=undefined;loadLogins()}
 const L=W.logins||[],f=W.lgFilter,list=L.filter(x=>!f||lgKey(x)===f),show=list.slice(0,W.lgMore?300:15);
 const opts=[['','Všichni'],['admin','Správce'],['shared','Společný kód']].concat(staffList().map(c=>[c.id,c.name]));
 return `<section class="card"><div class="sumline"><h2>Historie přihlášení</h2><button class="btn ghost sm" data-a="lgload">Obnovit</button></div>
  <p class="small muted">Kdo se kdy přihlásil kódem nebo otevřel aplikaci (otevření se zapíše nejvýš jednou za 6 hodin na zařízení). Vidí jen správce, záznamy starší než rok se mažou.</p>
  ${W.lgErr?`<p class="warnnote">${esc(W.lgErr)}</p>`:''}
  ${W.logins===undefined?'<p class="small muted">Načítám…</p>':`<div class="field"><span class="label">Kdo</span><select id="lg_f" data-c="lgf">${opts.map(([v,l])=>`<option value="${esc(v)}" ${f===v?'selected':''}>${esc(l)}</option>`).join('')}</select></div>
  ${list.length?`<div class="lglist">${show.map(x=>`<div class="lgrow"><span class="lgt">${lgTime(x.t)}</span><span><b>${esc(lgWho(x))}</b> · ${x.kind==='login'?'přihlášení kódem':'otevření aplikace'}<br><span class="small muted">${esc(x.dev||'')}${x.code?' · kód '+esc(x.code)+'-••••':''}</span></span></div>`).join('')}</div>
  ${list.length>show.length?`<div class="row"><button class="btn ghost sm" data-a="lgmore">Zobrazit další (${list.length-show.length})</button></div>`:''}`:'<p class="small">Zatím žádný záznam.</p>'}`}</section>`}
document.addEventListener('change',e=>{if(e.target.dataset&&e.target.dataset.c==='lgf'){W.lgFilter=e.target.value;W.lgMore=false;render(true)}});

/* ---------- návštěvy stránky pro rodiče: views/<tid>/<pushId> = {t,uid,dev} · zapisuje kdokoli (anonymně), čte jen správce ---------- */
async function loadViews(){if(!W.fb||W.role!=='admin')return;W.vwErr='';
 try{W.views=(await W.fb.db.ref('views').once('value')).val()||{}}
 catch(e){W.views={};W.vwErr=isPerm(e)?'Návštěvy zatím nejde načíst: ve Firebase je potřeba vložit nová pravidla (database.rules.json).':'Návštěvy se nepodařilo načíst.'}
 render(true);
 /* úklid: záznamy starší než 90 dní */
 const old=Date.now()-90*864e5,u={};Object.entries(W.views||{}).forEach(([tid,v])=>Object.entries(v||{}).forEach(([id,x])=>{if(!x||!x.t||x.t<old)u[tid+'/'+id]=null}));
 if(Object.keys(u).length)W.fb.db.ref('views').update(u).catch(()=>{})}
function vViews(){if(W.views===undefined){W.views=null;loadViews()}
 const V=W.views,now=Date.now(),win=[['30 min',30*60e3],['hodina',3600e3],['24 h',864e5],['7 dní',7*864e5],['30 dní',30*864e5]];
 const uniq=(arr,ms)=>new Set(arr.filter(x=>x.t>=now-ms).map(x=>x.uid)).size;
 const rows=V?Object.entries(V).map(([tid,v])=>{const a=Object.values(v||{}).filter(x=>x&&x.t);const last=a.reduce((m,x)=>Math.max(m,x.t),0);return {tid,a,last}}).filter(r=>r.a.length).sort((a,b)=>b.last-a.last):[];
 return `<section class="card"><div class="sumline"><h2>Návštěvy stránky pro rodiče</h2><button class="btn ghost sm" data-a="vwload">Obnovit</button></div>
  <p class="small muted">Počet různých zařízení, která otevřela odkaz pro rodiče (stejné zařízení se započítá nejvýš jednou za 10 minut). Vidí jen správce, záznamy starší než 90 dní se mažou.</p>
  ${W.vwErr?`<p class="warnnote">${esc(W.vwErr)}</p>`:''}
  ${V===null?'<p class="small muted">Načítám…</p>':rows.length?`<div style="overflow-x:auto"><table class="mx"><tr><th>Tým</th>${win.map(w=>`<th>${w[0]}</th>`).join('')}<th>Naposledy</th></tr>${rows.map(r=>`<tr><td>${esc(tName(r.tid))}</td>${win.map(w=>`<td>${uniq(r.a,w[1])}</td>`).join('')}<td class="small">${lgTime(r.last)}</td></tr>`).join('')}</table></div>`:'<p class="small">Zatím žádná návštěva.</p>'}</section>`}
async function logView(){const k='u7w-view-'+PARENT;if(Date.now()-(+ls.get(k,0)||0)<10*60e3)return;
 try{const uid=await signIn();await W.fb.db.ref('views/'+PARENT).push({t:firebase.database.ServerValue.TIMESTAMP,uid,dev:devLabel()});ls.set(k,Date.now())}catch(e){}}

/* ---------- připojení ---------- */
function fbInit(){if(W.fb)return W.fb;if(typeof firebase==='undefined'){W.msg='Nepodařilo se načíst připojení. Zkontroluj internet a obnov stránku.';return null}
 try{/* vlastní pojmenovaná aplikace = vlastní anonymní přihlášení, nepřepíše přihlášení Scorekeeperu na stejné adrese */
  const app=firebase.apps.find(a=>a.name==='planovac')||firebase.initializeApp(FB_CONFIG,'planovac');
  W.fb={db:app.database(),auth:app.auth()};
  W.fb.db.ref('.info/connected').on('value',s=>{W.online=!!s.val();syncLine()})}
 catch(e){W.msg='Připojení se nepodařilo spustit.';W.fb=null}return W.fb}
async function signIn(){const f=fbInit();if(!f)throw{code:'offline'};if(f.auth.currentUser)return f.auth.currentUser.uid;
 const u=await new Promise(res=>{const off=f.auth.onAuthStateChanged(x=>{off();res(x)})});if(u)return u.uid;const c=await f.auth.signInAnonymously();return c.user.uid}
async function claim(code){const uid=await signIn();W.uid=uid;await W.fb.db.ref('claims/'+uid).set(code);
 const p=(await W.fb.db.ref('pinmap/'+code).once('value')).val();if(!p||!p.role)throw{code:'bad'};if(p.role==='scorer')throw{code:'scorer'};if(!ROLE_NAME[p.role])throw{code:'bad'};return p}

/* ---------- úložiště (stejné rozhraní jako verze v Claude) ---------- */
const Store={db:null,
 async start(){Web.boot()},
 async put(col,id,data){
  if(col==='teams')return Web.putTeam(id,data);
  if(col==='plans'){data=Object.assign({},data);data.by=S.plans[id]?(S.plans[id].by||data.by||''):(W.coachId||'')}
  S[col]=Object.assign({},S[col],{[id]:data});ls.set('u7w-'+col,S[col]);if(col==='custom')rebuildActs();render();
  Web.write('training/'+col+'/'+id,{ts:Date.now(),json:J(data)})},
 async del(col,id){
  if(col==='teams'){toast('Týmy spravuje Scorekeeper.');return}
  const m=Object.assign({},S[col]);delete m[id];S[col]=m;ls.set('u7w-'+col,m);if(col==='custom')rebuildActs();render();
  Web.write('training/'+col+'/'+id,null)}
};
const Web={
 boot(){
  if(PARENT){parentBoot();return}
  W.raw.photos=ls.get('u7w-photos',{})||{};S.season=ls.get('u7w-season',{})||{};
  ['teams','plans','custom','tpls','ages'].forEach(c=>S[c]=ls.get('u7w-'+c,{}));rebuildActs();fixTeam();
  const a=ls.get(WKEY,null);if(a&&a.role&&a.code){W.role=a.role;W.code=a.code;W.coachId=a.coach||null;W.plan=!!a.plan}
  S.teams=myTeamFilter(S.teams);fixTeam();
  render();syncLine();
  const f=fbInit();if(!f){render();return}
  (async()=>{
   if(!W.code){try{await signIn()}catch(e){}render();return}
   try{const p=await claim(W.code),cid=p.coach||null;if(!!p.plan!==!!W.plan){W.plan=!!p.plan;ls.set(WKEY,{code:W.code,role:p.role,coach:cid||'',plan:W.plan})}if(p.role!==W.role||cid!==W.coachId){W.role=p.role;W.coachId=cid;ls.set(WKEY,{code:W.code,role:p.role,coach:cid||'',plan:!!p.plan});S.teams=myTeamFilter(S.teams);fixTeam()}Web.subscribe();logLogin('open');render()}
   catch(e){if(e&&e.code==='offline')return;if(isPerm(e)||e.code==='bad'||e.code==='scorer')Web.logout('Kód už neplatí. Přihlas se znovu.')}
  })()},
 write(path,val){if(!W.fb){toast('Bez připojení se nic neuloží.');return}
  const r=W.fb.db.ref(path),p=val===null?r.remove():r.set(val);
  p.catch(e=>{toast(isPerm(e)?'Na tuhle změnu nemáš oprávnění.':'Uložení se nepovedlo. Zkus to znovu.')})},
 putTeam(tid,t){const kids={},old=W.raw.kids[tid]||{};(t.players||[]).forEach(p=>{/* záznam zůstane i prázdný, když už existoval – jinak by kidsCarry vrátil úroveň z jiného týmu */if(p.lvl||p.ag||(p.sk&&p.sk.length)||old[p.num])kids[p.num]={lvl:p.lvl||'',sk:p.sk||[],name:p.name||'',ag:p.ag||''}});
  W.raw.kids[tid]=kids;Web.compose();render();Web.write('training/kids/'+tid,{ts:Date.now(),json:J(kids)})},
 compose(){const tl=W.raw.teamlist||{},out={};
  Object.keys(tl).forEach(tid=>{const R=W.raw.roster[tid]||{},kids=W.raw.kids[tid]||{},kv=Object.values(kids);
   out[tid]={name:R.name||(tl[tid]&&tl[tid].name)||'Tým',coaches:Array.isArray(W.raw.staff)?W.raw.staff.filter(c=>(c.teams||[]).includes(tid)).map(c=>({id:c.id,name:c.name})):(W.raw.coaches[tid]||[]),
    players:(Array.isArray(R.players)?R.players:[]).filter(p=>p&&p.num!=null).map(p=>{const num=String(p.num),k=kids[num]||kv.find(x=>x.name&&x.name===p.name)||{};return{num,name:p.name||'',nick:p.nick||'',lvl:k.lvl||'',ag:k.ag||'',sk:Array.isArray(k.sk)?k.sk:[]}})}});
  S.teams=myTeamFilter(out);ls.set('u7w-teams',S.teams);fixTeam()},
 on(path,cb){const r=W.fb.db.ref(path);const h=r.on('value',cb,e=>{if(!isPerm(e))return;const k=deniedKey(path);W.denied[k]=1;console.warn('Firebase: chybí oprávnění ke čtení',path);if(k!=='photos')S.mode='err';syncLine();render()});W.subs.push(()=>r.off('value',h))},
 subscribe(){if(W.subs.length)return;S.mode='web';syncLine();runsSub();
  Web.on('teamlist',s=>{W.raw.teamlist=s.val()||{};W.loaded.tl=1;Object.keys(W.raw.teamlist).forEach(tid=>{if(W.seen[tid])return;W.seen[tid]=1;
   Web.on('teams/'+tid+'/roster',x=>{W.raw.roster[tid]=PJ(x.val())||{};W.loaded['r_'+tid]=1;migratePhotos(tid);kidsCarry();Web.compose();render()});
   Web.on('training/coaches/'+tid,x=>{W.raw.coaches[tid]=PJ(x.val())||[];W.loaded['c_'+tid]=1;staffMigrate();Web.compose();render()});
   Web.on('public/'+tid+'/training',x=>{W.pub[tid]=x.val()||{};if(S.tab==='train')render()});
   Web.on('training/kids/'+tid,x=>{W.raw.kids[tid]=PJ(x.val())||{};W.loaded['k_'+tid]=1;kidsCarry();Web.compose();render()});
   Web.on('photos/'+tid,x=>{W.raw.photos[tid]=x.val()||{};W.loaded['p_'+tid]=1;phCache();migratePhotos(tid);if(S.tab==='who'||!$('#sheet').hidden)render()})});
   Web.compose();Web.ready();render()});
  Web.on('training/season',x=>{S.season=PJ(x.val())||{};ls.set('u7w-season',S.season);render()});
  Web.on('training/staff',x=>{const v=PJ(x.val());W.raw.staff=Array.isArray(v)?v:null;W.loaded.staff=1;
   if(W.coachId&&W.raw.staff){const m=W.raw.staff.find(c=>c.id===W.coachId);ls.set(ME_KEY,m||{id:W.coachId,name:'',teams:[]})}
   staffMigrate();Web.compose();syncLine();render()});
  if(W.coachId&&W.role!=='admin')Web.on('training/prefs/'+W.coachId,x=>{const v=x.val();if(!v||!(v.ts>(+ls.get('u7w-prefts',0)||0)))return;const o=PJ(v)||{};
   PREF_SYNC.forEach(k=>{if(k in o)S.pref[k]=o[k]});ls.set('u7-pref',S.pref);ls.set('u7w-prefts',v.ts);applyTheme();render()});
  COLS.forEach(col=>Web.on('training/'+col,s=>{const v=s.val()||{},m={};Object.keys(v).forEach(id=>{const d=PJ(v[id]);if(d)m[id]=d});S[col]=m;ls.set('u7w-'+col,m);W.loaded[col]=1;if(col==='custom')rebuildActs();Web.ready();render()}))},
 ready(){if(W.loaded.tl&&COLS.every(c=>W.loaded[c]))S.ready=true},
 logout(msg){try{if(W.fb&&W.uid)W.fb.db.ref('claims/'+W.uid).remove()}catch(e){}
  W.subs.forEach(off=>{try{off()}catch(e){}});W.subs=[];W.runSub=0;W.runs={};W.denied={};W.seen={};W.loaded={};W.pins=null;
  try{[WKEY,ME_KEY,'u7w-prefts'].forEach(k=>localStorage.removeItem(k))}catch(e){}W.role=null;W.code=null;W.coachId=null;W.plan=false;W.logins=null;W.lgFilter='';W.guestHelp=false;W.msg=msg||'';S.ready=false;S.mode='local';render()}
};

/* ---------- přihlášení ---------- */
/* ---------- Stránka pro rodiče: public/<tým>/training/<id> = {ts,json}; čte kdokoli, zapisuje správce a trenér ---------- */
const PARENT=(()=>{try{return new URLSearchParams(location.search).get('rodice')||''}catch(e){return''}})();
const parentUrl=tid=>location.origin+location.pathname+'?rodice='+encodeURIComponent(tid);
const WHY={warm:'Zahřáté tělo se méně zraní a děti se hravou formou naladí na trénink.',
 hazeni:'Správná technika hodu chrání rameno a loket a je základem hry v poli – kdo umí hodit přesně, pomůže týmu zastavit běžce.',
 chytani:'Chytání dává dětem jistotu a odvahu – kdo se nebojí míče, užije si hru v poli a zabrání soupeři v bězích.',
 odpal:'Odpal je pro děti nejvíc zábavný; správný postoj a švih vedou k úspěchu a bezpečné zacházení s pálkou chrání ostatní.',
 mety:'Běh po metách je srdce baseballu – děti se učí pravidla hry, rychlé starty a orientaci na hřišti.',
 hra:'Hry učí poslouchat trenéra, spolupracovat a chápat, co se na hřišti právě děje.'};
const pDev=a=>{const d=String(a.dev||'').trim();return d?d.charAt(0).toUpperCase()+d.slice(1):''};
function pubData(p,noDom){const items=[...new Set(p.blocks.flatMap(b=>b.items))].map(id=>ACT[id]).filter(a=>a&&a.k!=='routine');const f=(p.focus||[])[0]||(items[0]||{}).c||'hazeni';
 const seq=items.filter(a=>a.k==='seq'&&a.c!=='warm'&&a.steps),w=p.week&&SEASON[p.week-1],nt=noDom?null:$('#parNote'),hw=noDom?null:$('#parHw');
 return{date:p.date,title:planTitle(p),teams:planTeams(p).map(tName),focus:(p.focus||[]).map(x=>CATS[x]),week:w?{n:p.week,name:w.n}:null,season:p.season||SEA().name||'',
  items:items.map(a=>({n:a.n,dev:pDev(a)})),whys:[...new Set(items.map(a=>WHY[a.c]?a.c:'hra'))].map(c=>({c:CATS[c]||'',t:WHY[c]})),learn:seq.map(a=>({n:a.n,steps:a.steps.map(x=>x.n)})),hw:hw?hw.value.trim():(HOME[f]||HOME.hazeni),note:nt?nt.value.trim():''}}
const PUBT={};
const pubOn=p=>Object.keys(S.teams).filter(t=>W.pub[t]&&W.pub[t][p.id]);
const pubSel=p=>PUBT[p.id]||[...new Set(planTeams(p).filter(t=>S.teams[t]).concat(pubOn(p)))];
async function pubPlan(){const p=S.plan;if(!p)return;const sel=pubSel(p);if(!sel.length){toast('Vyber aspoň jeden tým.');return}if(!S.plans[p.id]){toast('Nejdřív trénink ulož (jako naplánovaný nebo ho uzavři).');return}
 const d=pubData(p),ts=Date.now();try{for(const tid of pubOn(p).filter(t=>!sel.includes(t)))await W.fb.db.ref('public/'+tid+'/training/'+p.id).remove();
  for(const tid of sel){await W.fb.db.ref('public/'+tid+'/training/'+p.id).set({ts,json:J(d)});
   const all=Object.entries(W.pub[tid]||{}).map(([id,v])=>[id,(PJ(v)||{}).date||'']).concat([[p.id,d.date]]);const keep=new Set(all.sort((a,b)=>b[1].localeCompare(a[1])).slice(0,12).map(x=>x[0]));
   all.forEach(([id])=>{if(!keep.has(id))W.fb.db.ref('public/'+tid+'/training/'+id).remove().catch(()=>{})})}
  toast(sel.length>1?'Zveřejněno pro '+sel.length+' týmy.':'Zveřejněno na stránce pro rodiče.')}catch(e){toast(isPerm(e)?'Zápis odmítnut: ve Firebase je potřeba nahrát nová pravidla (database.rules.json).':'Zveřejnění se nepovedlo. Zkus to znovu.')}}
async function unpubPlan(){const p=S.plan;if(!p)return;try{for(const tid of pubOn(p))await W.fb.db.ref('public/'+tid+'/training/'+p.id).remove();delete PUBT[p.id];toast('Staženo ze stránky pro rodiče.')}catch(e){toast('Nepovedlo se.')}}
parentsPub=()=>{const p=S.plan;if(!p)return'';const f=(p.focus||[])[0]||'hazeni',sel=pubSel(p),on=pubOn(p),pv=on.length?W.pub[on[0]][p.id]:null,pd=pv?PJ(pv):null,all=Object.keys(S.teams).sort((a,b)=>tName(a).localeCompare(tName(b),'cs'));
 return `<div class="field" style="margin-top:12px"><span class="label">Stránka pro rodiče</span>
  <p class="small muted">Veřejná stránka týmu se seznamem posledních tréninků (bez jmen a fotek dětí). Odkaz pošli rodičům jednou, nové tréninky se tam objeví samy.</p>
  <div class="field"><span class="label">Na doma</span><input type="text" id="parHw" value="${esc(pd&&pd.hw||HOME[f]||HOME.hazeni)}"></div>
  <div class="field"><span class="label">Vzkaz rodičům (nepovinný)</span><input type="text" id="parNote" value="${esc(pd&&pd.note||'')}" placeholder="např. Příště s sebou lahev s pitím"></div>
  ${all.length>1?`<div class="field"><span class="label">Zveřejnit pro týmy</span><div class="row" style="gap:6px">${all.map(t=>{const s=sel.includes(t);return `<button class="chip ${s?'on':''}" data-a="pubt" data-v="${esc(t)}" aria-pressed="${s}">${esc(tName(t))}${on.includes(t)?' ✓':''}</button>`}).join('')}</div><span class="small muted">Stejný trénink se objeví na stránce každého vybraného týmu. ✓ = už zveřejněno.</span></div>`:''}
  <div class="row"><button class="btn sm" data-a="pubgo">${pv?'Aktualizovat na stránce':'Zveřejnit pro rodiče'}</button>${pv?'<button class="btn ghost sm" data-a="pubdel">Stáhnout</button>':''}</div>
  ${pv?`<p class="small">✓ Zveřejněno ${new Date(pv.ts).toLocaleString('cs-CZ',{day:'numeric',month:'numeric',hour:'2-digit',minute:'2-digit'})}${on.length>1?' pro '+on.map(t=>esc(tName(t))).join(', '):''}</p>`:''}
  ${sel.map(t=>`<div class="row"><span class="small">Odkaz ${esc(tName(t))}:</span><button class="btn ghost sm" data-a="wcopy" data-v="${esc(parentUrl(t))}">Kopírovat odkaz</button></div>`).join('')}</div>`};
sumParents=p=>{const on=pubOn(p),pv=on.length?W.pub[on[0]][p.id]:null,pd=pv?PJ(pv):null,f=(p.focus||[])[0]||'hazeni';
 const d=pd&&pd.title?pd:Object.assign(pubData(p,true),{hw:HOME[f]||HOME.hazeni,note:''});
 return `<div><span class="label">Shrnutí pro rodiče</span>${on.length?`<p class="small">✓ Zveřejněno pro ${on.map(t=>esc(tName(t))).join(', ')}${pv&&pv.ts?' · '+new Date(pv.ts).toLocaleString('cs-CZ',{day:'numeric',month:'numeric',hour:'2-digit',minute:'2-digit'}):''}</p>`:'<p class="small muted">Zatím nezveřejněno na stránce pro rodiče.</p>'}
  <div class="partxt">${esc(parTxt(d))}</div><div class="row"><button class="btn sm" data-a="sumwa">Poslat do WhatsApp</button><button class="btn ghost sm" data-a="sumcopy">Kopírovat text</button></div></div>`};
/* WhatsApp: nativní sdílení (vybereš WhatsApp a skupinu), jinak odkaz wa.me s předvyplněným textem */
async function shareWA(t){if(!t)return;if(navigator.share){try{await navigator.share({text:t});return}catch(e){if(e&&e.name==='AbortError')return}}
 const u='https://wa.me/?text='+encodeURIComponent(t);try{window.open(u,'_blank','noopener')}catch(e){location.href=u}}
const P={tid:PARENT,list:null,err:false};
function parentBoot(){applyTheme();syncLine();const f=fbInit();if(!f){renderParentPage();return}
 logView();
 f.db.ref('public/'+PARENT+'/training').on('value',s=>{const v=s.val()||{};P.list=Object.entries(v).map(([id,x])=>Object.assign({id,ts:x&&x.ts},PJ(x)||{})).filter(x=>x.date).sort((a,b)=>b.date.localeCompare(a.date)||b.ts-a.ts);renderParentPage()},()=>{P.err=true;renderParentPage()});
 f.db.ref('teamlist/'+PARENT).once('value').then(s=>{const v=s.val();if(v&&v.name){P.name=v.name;renderParentPage()}}).catch(()=>{});renderParentPage()}
function renderParentPage(){$('#tabs').innerHTML='';const ts=$('#teamSel');if(ts){ts.innerHTML='';ts.hidden=true}const sy=$('#sync');if(sy)sy.textContent=P.name||'Pro rodiče';const PT='Eagles na tréninku',br=$('.brand');if(br&&br.firstChild&&br.firstChild.nodeType===3)br.firstChild.nodeValue=PT;document.title=PT+(P.name?' · '+P.name:'');
 const L=P.list,team=P.name||(L&&L[0]&&L[0].teams&&L[0].teams[0])||'';
 $('#view').innerHTML=`<section class="card par-h">${dipLogo?`<img src="${dipLogo}" alt="Eagles">`:''}<div><h2>Co děláme na trénincích</h2><p class="small muted">${esc(team)}${L&&L[0]&&L[0].season?' · '+esc(L[0].season):''}</p></div></section>`+
  (P.err?'<p class="warnnote">Stránku se nepodařilo načíst. Zkontroluj odkaz od trenéra.</p>':L==null?'<p class="muted">Načítám…</p>':!L.length?'<section class="card"><p class="muted">Trenéři sem zatím žádný trénink nezveřejnili.</p></section>':
  L.map((x,i)=>`<section class="card par"><div class="sumline"><h2>${esc(x.title||'Trénink')}</h2><span class="small muted">${fmtDate(x.date)}</span></div>
   ${x.week?`<p class="small">Sezónní plán, týden ${x.week.n}: <b>${esc(x.week.name)}</b></p>`:''}${(x.focus||[]).length?`<p>Trénovali jsme: <b>${x.focus.map(esc).join(', ').toLowerCase()}</b></p>`:''}
   ${i===0||PEXP[x.id]?`${(x.items||[]).length?`<div class="dl">${x.items.map(a=>`<div><span class="label">${esc(a.n)}</span>${a.dev?`<p class="small">Rozvíjí: ${esc(a.dev)}</p>`:`<p class="small">${esc(a.d||'')}</p>`}</div>`).join('')}</div>`:''}
   ${(x.whys||[]).length?`<div class="note"><b>Proč to děláme</b><ul class="why">${x.whys.map(y=>`<li><b>${esc(y.c)}:</b> ${esc(y.t)}</li>`).join('')}</ul></div>`:''}
   ${(x.learn||[]).length?`<p><b>Nově se učíme:</b> ${x.learn.map(a=>esc(a.n)+' ('+a.steps.map(esc).join(' → ').toLowerCase()+')').join('; ')}</p>`:''}`:`<button class="btn ghost sm" data-a="pexp" data-v="${esc(x.id)}">Co jsme hráli</button>`}
   ${x.hw?`<div class="note"><b>🏠 Na doma (5 minut):</b> ${esc(x.hw)}</div>`:''}${x.note?`<p class="note">💬 ${esc(x.note)}</p>`:''}</section>`).join(''))+
  `<p class="small muted ver">Tréninkový plánovač U7 · ${verTxt()}</p>`}
const PEXP={};
function renderLogin(){
 $('#tabs').innerHTML='';const ts=$('#teamSel');ts.innerHTML='';ts.disabled=true;ts.hidden=true;
 if(W.guestHelp){$('#view').innerHTML=`<section class="card"><button class="btn ghost sm" data-a="ghelp" data-v="0">← Přihlášení</button></section>`+vHelp();return}
 $('#view').innerHTML=`<section class="card login"><h2>Přihlášení</h2>
  <p class="small muted">Zadej svůj osobní kód, který ti dal správce (nebo společný kód trenérů). Správce se přihlašuje svým kódem ze Scorekeeperu.</p>
  <form id="wLogin" class="dl"><div class="field"><span class="label">Kód</span><input type="text" id="w_code" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="např. K4PX-7QMR"></div>
  <div class="row"><button class="btn" type="submit" ${W.busy?'disabled':''}>${W.busy?'Přihlašuji…':'Přihlásit'}</button></div></form>
  ${W.msg?`<p class="warnnote">${esc(W.msg)}</p>`:''}</section>
  <section class="card"><div class="sumline"><span class="small muted">Nevíš si rady? Návod se dá přečíst i bez přihlášení.</span><button class="btn ghost sm" data-a="ghelp" data-v="1">📖 Návod</button></div></section>`}
async function doLogin(){const code=normCode($('#w_code').value);if(code.replace('-','').length<8){W.msg='Zadej celý kód.';return render(true)}
 W.busy=true;W.msg='';render(true);
 try{const p=await claim(code);W.busy=false;W.role=p.role;W.code=code;W.coachId=p.coach||null;W.plan=!!p.plan;ls.set(WKEY,{code,role:p.role,coach:p.coach||'',plan:W.plan});
  S.teams=myTeamFilter(S.teams);fixTeam();Web.subscribe();logLogin('login');
  S.tab=p.role==='admin'&&!Object.keys(S.teams).length?'set':S.tab;render(true);toast(p.role==='admin'?'Přihlášeno: Správce.':p.coach?'Přihlášeno osobním kódem.':'Přihlášeno společným kódem trenérů.')}
 catch(e){W.busy=false;try{if(W.uid)W.fb.db.ref('claims/'+W.uid).remove()}catch(x){}
  W.msg=e&&e.code==='offline'?'Bez internetu se nejde přihlásit. Připoj se a zkus to znovu.':e&&e.code==='scorer'?'Tohle je kód zapisovatele pro Scorekeeper. Kód pro trenéry ti dá správce.':'Neplatný kód. Zkontroluj ho a zkus to znovu.';render(true)}}
document.addEventListener('submit',e=>{if(e.target.id==='wLogin'){e.preventDefault();doLogin()}});

/* ---------- správce: kód pro trenéry ---------- */
async function loadPins(){if(!W.fb||W.role!=='admin')return;try{W.pins=(await W.fb.db.ref('pinmap').once('value')).val()||{}}catch(e){W.pins={}}if(S.tab==='set')render()}
/* společný kód = role coach bez pole coach; osobní kód = role coach s id trenéra */
const coachCodes=()=>Object.keys(W.pins||{}).filter(c=>W.pins[c]&&W.pins[c].role==='coach'&&!W.pins[c].coach);
const personalCodes=id=>Object.keys(W.pins||{}).filter(c=>W.pins[c]&&W.pins[c].role==='coach'&&W.pins[c].coach===id);
async function newPersonalPin(id){if(!W.fb||W.role!=='admin')return;const c=staffList().find(x=>x.id===id);if(!c)return;const u={};personalCodes(id).forEach(k=>u[k]=null);const code=genCode();u[code]=c.plan?{role:'coach',coach:id,plan:true}:{role:'coach',coach:id};
 try{await W.fb.db.ref('pinmap').update(u);toast(Object.keys(u).length>1?'Nový kód pro '+c.name+'. Starý přestal platit.':'Kód pro '+c.name+' je vytvořený.')}catch(e){toast(isPerm(e)?'Kód se nepodařilo uložit (oprávnění).':'Kód se nepodařilo vytvořit.')}W.pdel=null;loadPins()}
async function dropPersonalPin(id,quiet){if(!W.fb||W.role!=='admin')return;const u={};personalCodes(id).forEach(k=>u[k]=null);if(!Object.keys(u).length)return;
 try{await W.fb.db.ref('pinmap').update(u);if(!quiet)toast('Přístup zrušen.')}catch(e){if(!quiet)toast('Kód se nepodařilo zrušit.')}W.pdel=null;loadPins()}
function sendPin(id){const c=staffList().find(x=>x.id===id),code=personalCodes(id)[0];if(!c||!code)return;
 shareWA(`Ahoj ${c.name}, tady je tvůj osobní kód do Tréninkového plánovače U7: ${code}\nOtevři ${baseUrl()} a zadej ho při přihlášení. Kód nikomu neposílej.`)}
async function newCoachPin(){if(!W.fb||W.role!=='admin')return;const u={};coachCodes().forEach(c=>u[c]=null);const code=genCode();u[code]={role:'coach'};
 try{await W.fb.db.ref('pinmap').update(u);W.pinMsg='Nový společný kód: '+code+'. Starý společný kód přestal platit.'}catch(e){W.pinMsg=isPerm(e)?'Pravidla databáze zatím roli trenér neznají. Vlož do Firebase nová pravidla (README).':'Kód se nepodařilo vytvořit.'}loadPins()}
async function dropCoachPins(){if(!W.fb||W.role!=='admin')return;const u={};coachCodes().forEach(c=>u[c]=null);try{await W.fb.db.ref('pinmap').update(u);W.pinMsg='Společný kód je zrušený. Trenéři s osobním kódem se přihlašují dál.'}catch(e){W.pinMsg='Kód se nepodařilo zrušit.'}loadPins()}



/* ---------- záložka Tým: stejné funkce jako karta Tým ve Scorekeeperu ---------- */
const jersey=raw=>{const v=String(raw||'').trim().replace(/^0+(?=\d)/,'');return /^\d{1,3}$/.test(v)?v:null};
const numTxt=n=>noNum(n)?'bez č.':'#'+n;
function rosterOf(tid){const R=clone(W.raw.roster[tid]||{name:tName(tid),players:[]});if(!Array.isArray(R.players))R.players=[];return R}
function rosterSave(tid,R){W.raw.roster[tid]=R;Web.compose();Web.write('teams/'+tid+'/roster',{ts:Date.now(),dev:'planovac',json:J(R)})}
/* Dovednosti a úroveň jsou v training/kids/<tým>/<číslo>. Když hráče přesune nebo zkopíruje
   Scorekeeper (nebo se změní číslo), převezmou se z jiného týmu podle jména (a čísla). */
function kidsCarry(){const tids=Object.keys(W.raw.teamlist||{});if(!tids.length||!tids.every(t=>W.loaded['k_'+t]&&W.loaded['r_'+t]))return;
 tids.forEach(tid=>{const R=W.raw.roster[tid],kids=W.raw.kids[tid]||{};if(!R||!Array.isArray(R.players))return;let add=null;
  R.players.forEach(p=>{if(!p||p.num==null||!p.name)return;const num=String(p.num);if(kids[num]&&kids[num].name===p.name)return;
   const nm=nameKey(p.name);if(Object.values(kids).some(k=>k&&k.name&&nameKey(k.name)===nm))return; /* už je tu pod jiným číslem */
   if(kids[num]&&kids[num].name&&nameKey(kids[num].name)!==nm)return; /* číslo patří jinému dítěti – nepřepisovat */
   const src=[];tids.filter(t=>t!==tid).forEach(t=>Object.entries(W.raw.kids[t]||{}).forEach(([n,k])=>{if(k&&k.name&&nameKey(k.name)===nm)src.push({t,n,k})}));
   const hit=src.find(x=>x.n===num)||(src.length===1?src[0]:null);if(!hit||(!hit.k.lvl&&!hit.k.ag&&!(hit.k.sk||[]).length))return;
   add=add||Object.assign({},kids);add[num]={lvl:hit.k.lvl||'',sk:(hit.k.sk||[]).slice(),name:p.name,ag:hit.k.ag||''}});
  if(add)kidsSave(tid,add)})}
function kidsSave(tid,k){W.raw.kids[tid]=k;Web.compose();Web.write('training/kids/'+tid,{ts:Date.now(),json:J(k)})}
function vTeam(){
 const t=team(),tid=S.teamId;if(!t)return noTeam();const ps=players(),adm=W.role==='admin',others=Object.keys(S.teams).filter(x=>x!==tid);
 return `<section class="card">${W.redit?`<div class="field"><span class="label">Název našeho týmu</span><input type="text" id="wt_name" data-c="wtname" value="${esc(t.name)}"></div>`:`<h2>${esc(t.name)}</h2>`}
  <div class="sumline"><span class="label">Soupiska · ${ps.length} hráčů</span><button class="btn ${W.redit?'':'ghost '}sm" data-a="wredit" aria-pressed="${!!W.redit}">${W.redit?'✓ Hotovo':'Upravit soupisku'}</button></div>
  ${ps.length?`<div class="dl ${W.redit?'':'rview'}">${ps.map(p=>`<div class="rrow">
   <b class="rnum">${noNum(p.num)?'–':'#'+esc(p.num)}</b>
   <span class="rname"><button class="aname" data-a="kid" data-v="${esc(p.num)}">${esc(dn(p)||'Hráč')}</button>${p.nick&&String(p.nick).trim()?' <span class="lvl">'+esc(p.name)+'</span>':''}${noNum(p.num)?' <span class="lvl">bez čísla</span>':''}</span>
   ${!W.redit?(LVL[p.lvl]?`<span class="lvl">${LVL[p.lvl]}</span>`:'<span></span>'):`<button class="chip" data-a="lvl" data-v="${esc(p.num)}" title="Úroveň">${LVL[p.lvl]||'úroveň'}</button>
   <span class="row" style="gap:4px;flex-wrap:nowrap">${noNum(p.num)?`<button class="btn ghost sm" data-a="wrass" data-v="${esc(p.num)}">Přidělit číslo</button>`:''}${adm&&others.length?`<button class="ib" data-a="wrmv" data-v="${esc(p.num)}" aria-label="Přesunout do jiného týmu" title="Přesunout do jiného týmu">⇄</button>`:''}<button class="ib" data-a="wrdel" data-v="${esc(p.num)}" aria-label="Odebrat ze soupisky">✕</button></span>`}
   ${W.assign===p.num?`<form id="wAss" class="row" style="grid-column:1/-1"><input type="text" inputmode="numeric" maxlength="3" id="w_assnum" placeholder="Číslo pro ${esc(dn(p))}" aria-label="Číslo dresu" style="flex:1 1 140px;width:auto"><button class="btn sm" type="submit">Uložit</button><button class="btn ghost sm" type="button" data-a="wrassno">Zrušit</button></form>`:''}
   ${W.rmove===p.num?`<div class="row" style="grid-column:1/-1"><select id="w_mvt" aria-label="Cílový tým" style="flex:1 1 160px;width:auto">${others.map(x=>`<option value="${esc(x)}">${esc(tName(x))}</option>`).join('')}</select><button class="btn sm" data-a="wrmvgo" data-v="0">Přesunout</button><button class="btn ghost sm" data-a="wrmvgo" data-v="1" title="Hráč zůstane i tady">Přidat i tam</button><button class="btn ghost sm" data-a="wrmvno">Zrušit</button></div>`:''}
  </div>`).join('')}</div>`:'<p class="muted">Soupiska je zatím prázdná. Přidej první hráče.</p>'}
  ${W.redit||!ps.length?`<form id="wAddP" class="row"><input type="text" inputmode="numeric" maxlength="3" id="wn_num" placeholder="Č." aria-label="Číslo dresu" style="flex:0 0 76px;width:76px" ${W.rNoNum?'disabled':''}><input type="text" id="wn_name" placeholder="Jméno" aria-label="Jméno hráče" style="flex:1 1 140px;width:auto"><button class="btn sm" type="submit">Přidat</button></form>
  <label class="row small"><input type="checkbox" id="wn_nonum" data-c="wnonum" ${W.rNoNum?'checked':''}> zatím bez čísla (číslo přidělíš později)</label>
  <p class="small muted">Zadáním stejného čísla změníš jméno. Tlačítkem úrovně ji přepneš, ✕ dítě odebere.</p>`:''}
  ${W.rmsg?`<p class="small"><b>${esc(W.rmsg)}</b></p>`:''}
  <p class="small muted">Soupiska je společná se Scorekeeperem. Klepnutím na jméno otevřeš dovednosti dítěte.</p></section>`}
function addRosterW(){const tid=S.teamId,name=($('#wn_name').value||'').trim(),R=rosterOf(tid);
 if(W.rNoNum){if(!name){W.rmsg='Hráče bez čísla zadej aspoň jménem.';return render(true)}if(R.players.some(p=>noNum(p.num)&&(p.name||'').toLowerCase()===name.toLowerCase())){W.rmsg=name+' už na soupisce je.';return render(true)}
  const num='~'+uid().slice(-6);R.players.push({num,name});rosterSave(tid,R);if(S.draft.present[tid]){S.draft.present[tid].push(num);saveDraft()}W.rmsg='';render(true);const f=$('#wn_name');if(f&&f.focus)f.focus();return}
 const num=jersey($('#wn_num').value);if(!num){W.rmsg='Zadej číslo dresu, nebo zaškrtni „zatím bez čísla“.';return render(true)}
 const ex=R.players.find(p=>String(p.num)===num);if(ex)ex.name=name;else{R.players.push({num,name});if(S.draft.present[tid]){S.draft.present[tid].push(num);saveDraft()}}
 rosterSave(tid,R);W.rmsg=ex?'Jméno u #'+num+' změněno.':'';render(true);const f=$('#wn_num');if(f&&f.focus)f.focus()}
function assignNumberW(old,raw){const tid=S.teamId,num=jersey(raw),R=rosterOf(tid),p=R.players.find(x=>String(x.num)===old);if(!p)return;
 if(!num){W.rmsg='Zadej číslo dresu.';return render(true)}if(R.players.some(x=>String(x.num)===num)){W.rmsg='Číslo #'+num+' už má někdo jiný.';return render(true)}
 p.num=num;p.was=old;rosterSave(tid,R); /* Scorekeeper podle „was“ přepíše číslo i v zápasech */
 const k=Object.assign({},W.raw.kids[tid]||{});if(k[old]){k[num]=k[old];delete k[old];kidsSave(tid,k)}
 const ok=K(tid,old),nk=K(tid,num),sw=a=>Array.isArray(a)?a.map(x=>normKey(x,{team:tid})===ok?nk:x):a;
 if(S.draft.present[tid]){S.draft.present[tid]=S.draft.present[tid].map(x=>x===old?num:x);saveDraft()}
 if(S.plan){S.plan.present=sw(S.plan.present);S.plan.groups=(S.plan.groups||[]).map(sw);savePlan()}
 Object.entries(S.plans).forEach(([id,pl])=>{if(!planTeams(pl).includes(tid))return;const before=J([pl.present,pl.groups]),q=clone(pl);q.present=sw(q.present);q.groups=(q.groups||[]).map(sw);if(J([q.present,q.groups])!==before)Store.put('plans',id,q)});
 W.assign=null;W.rmsg=dn(p)+' má teď číslo #'+num+'. Změna se propsala i do zápasů.';render(true)}
function movePlayerW(copy){const tid=S.teamId,num=W.rmove,R=rosterOf(tid),p=R.players.find(x=>String(x.num)===num),sel=$('#w_mvt'),to=sel&&sel.value;if(!p||!to||to===tid||!S.teams[to])return;
 const T=rosterOf(to),clash=noNum(num)?T.players.find(x=>noNum(x.num)&&(x.name||'').toLowerCase()===(p.name||'').toLowerCase()):T.players.find(x=>String(x.num)===num);
 if(clash){W.rmsg=noNum(num)?dn(p)+' už v týmu '+tName(to)+' je.':'V týmu '+tName(to)+' už má #'+num+' '+(clash.name||'jiný hráč')+'. Nejdřív jednomu z nich změň číslo.';return render(true)}
 T.players.push(Object.assign({},p));rosterSave(to,T);
 const kf=(W.raw.kids[tid]||{})[num];if(kf){const kt=Object.assign({},W.raw.kids[to]||{});kt[num]=Object.assign({},kf,{name:p.name||kf.name||''});kidsSave(to,kt);if(!copy){const ks=Object.assign({},W.raw.kids[tid]||{});delete ks[num];kidsSave(tid,ks)}}
 if(!copy){R.players=R.players.filter(x=>String(x.num)!==num);rosterSave(tid,R)}
 W.rmove=null;W.rmsg=(p.name||numTxt(num))+(copy?' je teď i v týmu ':' přesunut do týmu ')+tName(to)+'.'+(copy?'':' Odehrané zápasy a statistiky zůstávají tady.');render(true)}
document.addEventListener('submit',e=>{const id=e.target.id;if(id==='wAddP'){e.preventDefault();addRosterW()}else if(id==='wAss'){e.preventDefault();assignNumberW(W.assign,$('#w_assnum').value)}});
document.addEventListener('change',e=>{const el=e.target,c=el.dataset&&el.dataset.c;
 if(c==='wnonum'){W.rNoNum=el.checked;render(true);const f=$(el.checked?'#wn_name':'#wn_num');if(f&&f.focus)f.focus()}
 else if(c==='stphone'){const id=el.dataset.id,v=el.value.trim();if(v&&!waNum(v)){toast('Zadej číslo i s předvolbou, např. +420 777 123 456.');return}W.phones=Object.assign({},W.phones,{[id]:v||null});if(!v)delete W.phones[id];W.fb&&W.fb.db.ref('phones/'+id).set(v||null).then(()=>toast(v?'Číslo uloženo.':'Číslo smazáno.')).catch(e=>toast(isPerm(e)?'Číslo nejde uložit: vlož nová pravidla do Firebase.':'Číslo se nepodařilo uložit.'))}
 else if(c==='wtname'){const v=el.value.trim(),tid=S.teamId,R=rosterOf(tid);R.name=v;rosterSave(tid,R);if(v&&W.role==='admin'){W.raw.teamlist[tid]=Object.assign({},W.raw.teamlist[tid],{name:v});Web.compose();Web.write('teamlist/'+tid+'/name',v)}render(true)}});


/* ---------- Návod (Menu → Nastavení → Návod) ---------- */
const HELP=[
 ['start','Začínáme',`<p>Plánovač pomáhá připravit a odvést trénink baseballu pro děti do 7 let. Týmy a soupisky se berou ze Scorekeeperu, takže stačí jedna sada dětí pro obě aplikace.</p>
<ol><li><b>Přihlášení:</b> zadej svůj osobní kód, který ti dal správce. Kód zapisovatele ze Scorekeeperu tady nefunguje.</li>
<li><b>Instalace do telefonu:</b> v Safari Sdílet → Přidat na plochu, v Chrome ⋮ → Přidat na plochu / Nainstalovat. Aplikace pak funguje i na hřišti bez signálu, změny se odešlou po připojení.</li>
<li><b>Menu</b> je vpravo nahoře. Tým přepínáš rozbalovacím seznamem v hlavičce (když jich vidíš víc).</li>
<li><b>Šipky ▾ / ▴</b> u karet je sbalují a rozbalují. Telefon si pamatuje, co máš sbalené.</li></ol>
<p class="small muted">S osobním kódem vidíš jen týmy, u kterých tě správce zaškrtl. Vzhled a hlasová hlášení se ukládají k tvému profilu, takže je máš stejné v každém zařízení.</p>`],
 ['plan','Plánování tréninku',`<p>Plánovat smí správce a trenéři s oprávněním <b>Plánuje tréninky</b>. Ostatní kartu Plánování nevidí a pracují s menu <b>Naplánované</b>.</p>
<p>Nový trénink se skládá ve dvou krocích.</p>
<h3>1 · Kdo přijde</h3><ul>
<li><b>Týmy na tréninku:</b> u společného tréninku vyber víc týmů, děti i trenéři se spojí.</li>
<li><b>Trenéři:</b> klepnutím označ, kdo přijde. Hosta zapíšeš do políčka „Host na tento trénink“. Když máš méně než 2 trenéry, aplikace nabídne půjčit trenéra z jiného týmu.</li>
<li><b>Skupiny:</b> <b>Auto</b> = každý trenér má svou skupinu. Když zvolíš počet (1, 2, 3…), klepnutím na písmeno A / B / C určíš, který trenér je u které skupiny. U jedné skupiny může být i víc trenérů.</li>
<li><b>Docházka:</b> klepnutím označ přítomné děti (Všichni / Nikdo pro rychlé označení).</li></ul>
<h3>2 · Co trénovat</h3><ul>
<li><b>Datum a prostor</b> (venku / hala). U data se ukáže předpověď počasí.</li>
<li><b>Věková kategorie</b> U6 / U7 – vybírají se jen hry vhodné pro daný věk.</li>
<li><b>Sezónní plán:</b> týden plánu přidá povinné hry toho týdne.</li>
<li><b>Délka tréninku</b> a <b>Zaměření dovedností</b> (házení, chytání, odpal, běh po metách, pozornost a hra). Aplikace upozorní na nejslabší oblast dětí.</li>
<li><b>Další možnosti:</b> název tréninku a vlastní šablona struktury.</li></ul>
<p>Klepni na <b>Sestavit trénink</b>. Když trénink připravuješ dopředu, ulož ho tlačítkem <b>Uložit jako naplánovaný</b>. Uvidí ho i ostatní trenéři v menu <b>Naplánované</b>. Tlačítkem <b>📲 Poslat trenérům</b> jim pošleš zprávu do WhatsAppu (datum, čas, místo, týmy, počet dětí, trenéři a odkaz, který trénink rovnou otevře). Když už máš jiný trénink rozpracovaný, aplikace se zeptá, jestli ho <b>nahradit</b>, nebo nový <b>přidat jako další</b> – mezi rozpracovanými tréninky pak přepínáš nahoře v Tréninku.</p>`],
 ['train','Úpravy tréninku',`<p>Po klepnutí na Sestavit trénink se otevře <b>Trénink</b> s celým plánem po blocích, který můžeš upravit před odchodem na hřiště. Zpátky se k němu dostaneš z Plánování tlačítkem <b>Otevřít trénink</b>.</p><ul>
<li><b>⋯ u bloku:</b> délka, posun výš / níž, typ bloku, <b>Všichni / Stanoviště</b>, ⟳ náhodná výměna hry, ☰ výběr ze seznamu, odebrání.</li>
<li><b>Všichni</b> = všechny skupiny dělají totéž se svým trenérem. <b>Stanoviště</b> = každá skupina jinou hru a po čase se točí (potřebuje aspoň 2 skupiny).</li>
<li>Pod plánem přidáš hru, pauzu na pití nebo jiný blok. Součet minut se hlídá nahoře u názvu.</li>
<li><b>Docházka:</b> ještě před tréninkem odebereš nebo přidáš dítě či trenéra, <b>přidáš další tým</b> (přijde se svými dětmi a trenéry) a změníš skupiny. Přidané dítě jde do nejmenší skupiny.</li>
<li><b>Skupiny:</b> klepni na dítě a pak na „Sem“ u jiné skupiny. „Zamíchat a přepočítat“ rozdělí děti znovu.</li>
<li><b>Pomůcky do tašky:</b> seznam všeho, co bude potřeba, s odškrtáváním.</li>
<li><b>Odložit</b> naplánovaný trénink jen zavře v telefonu, zůstane mezi naplánovanými.</li>
<li>Dole: <b>Spustit na hřišti</b> a <b>Uložit</b>. Pod <b>⋯ Další</b> je Upravit nastavení, Uložit jako šablonu, 🖨 Vytisknout, Odložit / Zavřít trénink a Naplánovat znovu.</li></ul>`],
 ['field','Na hřišti',`<ul>
<li><b>✓ Zkontrolovat docházku</b> nahoře: před startem rychle odškrtneš, kdo opravdu přišel, a upravíš trenéry. Skupiny se samy upraví.</li>
<li><b>Více telefonů najednou:</b> u uloženého (naplánovaného) tréninku se start, pauza, +1 min a přepnutí bloku propíšou do telefonů všech trenérů, kteří mají trénink otevřený. Všichni tak vidí stejný blok i čas.</li>
<li>Velký <b>časovač</b> odpočítává aktuální blok. Barva ukazuje, kolik času zbývá. Na šířku je časovač vlevo a stanoviště vpravo.</li>
<li>Lišta dole: <b>◀ ▶</b> předchozí / další blok, <b>Start / Pauza</b>, <b>+1 min</b> a zkrácení / prodloužení.</li>
<li>„Automaticky na další blok“ a „Hlásit střídání nahlas“ zapneš v Nastavení → Aplikace a hlas, tam je i hlas a tempo řeči. Seznam bloků je v kartě <b>Průběh</b>.</li>
<li>U stanovišť tabulka ukazuje, která skupina je kde a který trenér stanoviště vede. Na písknutí se skupiny posunou, trenéři zůstávají.</li>
<li>U hry vidíš animaci, „Řekni dětem“ a kroky. Klepnutím na název otevřeš celý popis.</li>
<li><b>✓ Kdo co zvládl</b> – rovnou na hřišti odškrtáš dovednosti dětem.</li>
<li><b>Po tréninku</b> (dole na kartě Na hřišti): <b>Jak trénink dopadl?</b> 👍 / 👎 u her (generátor pak osvědčené hry vybírá častěji) a poznámka, karta <b>Pro rodiče</b> a nakonec <b>✓ Trénink proběhl – uzavřít</b>, které trénink uloží do Historie.</li>
<li><b>☀</b> v hlavičce zapne režim na slunce s vysokým kontrastem.</li></ul>`],
 ['par','Rodiče a WhatsApp',`<p>Na kartě Na hřišti (část Po tréninku) i v Historii je karta <b>Pro rodiče</b>.</p><ul>
<li><b>WhatsApp / Kopírovat:</b> hotový text o tom, co děti hrály, co to rozvíjí, co je nového, tip na doma a tvůj vzkaz.</li>
<li><b>Zveřejnit pro rodiče:</b> trénink se objeví na veřejné stránce týmu <b>Eagles na tréninku</b> (bez jmen a fotek dětí). Odkaz pošli rodičům jednou, další tréninky se tam přidají samy. U společného tréninku vybereš, pro které týmy.</li>
<li><b>Stáhnout</b> trénink ze stránky kdykoli odebere.</li></ul>`],
 ['hist','Historie',`<ul>
<li>Jen uzavřené tréninky týmu (ty, které proběhly). Naplánované jsou zvlášť v menu Naplánované. Nahoře vidíš zaměření posledních tréninků a co se dlouho nedělalo.</li>
<li>Hledání podle názvu, hry nebo trenéra. Pod tlačítkem <b>Filtr</b> je sezóna, ★ oblíbené, <b>Moje tréninky</b> a zaměření.</li>
<li><b>Souhrn</b> ukáže trénink bez otevírání (i text pro rodiče a tisk). <b>Otevřít</b> ho načte do Tréninku včetně skupin. Pod <b>⋯</b> je <b>Použít znovu</b> (zopakuje ho s dnešní docházkou a trenéry) a Smazat.</li></ul>`],
 ['team','Tým, Kdo je kdo, Dovednosti',`<ul>
<li><b>Tým:</b> soupiska se jmény a čísly (stejná jako ve Scorekeeperu). Tlačítkem <b>Upravit soupisku</b> změníš název týmu, úroveň dítěte (Orlíci / Orli / Orliska), přidáš nebo odebereš dítě a přidělíš číslo dresu.</li>
<li><b>Kdo je kdo:</b> fotky dětí, aby noví trenéři poznali jména. Fotka se ukládá i do Scorekeeperu.</li>
<li><b>Dovednosti:</b> klepni na dítě a odškrtni, co zvládá. Tam mu taky nastavíš <b>úroveň</b> (Orlíci / Orli / Orliska). Podle počtu dovedností aplikace navrhne úroveň. Za celou oblast dítě dostane odznak, za všechno ⭐ Hvězdu týmu. Uvidíš i docházku za sezónu.</li>
<li><b>Diplomy:</b> pro jedno dítě nebo celý tým, tisk na A4 na šířku nebo uložení jako PDF.</li>
<li><b>Věková kategorie</b> U6 / U7 jde nastavit u každého dítěte zvlášť.</li></ul>`],
 ['lib','Hry a cviky',`<ul>
<li>Knihovna všech her, cviků, rutin a organizačních bloků s animacemi. Filtry podle druhu, věku a oblasti, hledání i podle pomůcky.</li>
<li>V detailu najdeš popis, „Řekni dětem“, kroky, pomůcky, varianty a odkaz na video.</li>
<li><b>+ Vlastní</b> přidá vlastní hru nebo cvik, uvidí ji všichni trenéři.</li></ul>`],
 ['set','Nastavení',`<ul>
<li>Karty se rozbalují šipkou. <b>Aplikace a hlas:</b> vzhled (podle telefonu, světlý, tmavý, na slunce), chování na hřišti (nezhasínat obrazovku, automaticky další blok, hlášení nahlas, písknutí před hlášením), hlas a tempo řeči, místo pro počasí.</li>
<li><b>Sezóna:</b> název, termín, tréninkové dny a čas, zimní příprava. Podle ní se předvyplní datum dalšího tréninku a týden plánu. Mění ji správce.</li>
<li><b>Šablony tréninku:</b> vlastní struktura bloků (třeba „90 min hala“), vybíráš ji v Plánování → Další možnosti.</li>
<li><b>Trenéři</b> tvých týmů a <b>Účet</b> s odhlášením.</li></ul>`],
 ['admin','Pro správce',`<ul>
<li>Přihlášení kódem správce ze Scorekeeperu.</li>
<li><b>Plánuje tréninky:</b> tréninky sestavují a mění jen trenéři, kterým v Nastavení → Trenéři zapneš <b>Plánuje tréninky</b> (a správce). Ostatní naplánovaný trénink otevřou, upraví docházku, spustí a uzavřou.</li>
<li><b>Trenéři:</b> u každého zaškrtni týmy, kde trénuje. <b>Vytvořit kód</b> vyrobí osobní kód, <b>Poslat</b> ho pošle trenérovi, <b>Nový kód</b> starý zneplatní, <b>Zrušit</b> přístup vypne.</li>
<li><b>Společný kód pro trenéry</b> je přechodný – až mají všichni osobní kód, zruš ho.</li>
<li><b>Telefony trenérů:</b> v Trenérech doplníš číslo pro WhatsApp. U naplánovaného tréninku se pak objeví tlačítka se jmény trenérů, která otevřou WhatsApp rovnou s nimi. Čísla vidí jen správce.</li>
<li><b>Historie přihlášení:</b> kdo a kdy se přihlásil a z jakého zařízení.</li>
<li><b>Týmy:</b> přehled týmů a export soupisek do Excelu. V záložce Tým přesun dítěte do jiného týmu (⇄). Nové týmy se zakládají ve Scorekeeperu.</li>
<li><b>Sezóna:</b> nastavuje ji jen správce a platí pro všechny trenéry. Na konci sezóny „Začít novou sezónu“.</li></ul>`]];
const HOPEN=new Set(['start']);
/* snímky obrazovky k návodu (testovací tým s vymyšlenými jmény) */
const HIMG={start:[['start','Přihlášení']],plan:[['plan','Plánování, krok 1'],['planned','Naplánované tréninky']],train:[['train','Trénink s bloky']],field:[['field','Na hřišti']],par:[['after','Po tréninku: Pro rodiče']],hist:[['hist','Historie']],team:[['kids','Dovednosti']],lib:[['lib','Detail hry s animací']],set:[['set','Nastavení']],admin:[['admin','Trenéři a oprávnění']]};
const helpFigs=k=>(HIMG[k]||[]).length?`<div class="help-figs">${HIMG[k].map(([f,t])=>`<figure><img src="img/help/${f}.jpg" alt="Snímek obrazovky: ${t}" loading="lazy" width="260" height="480"><figcaption>${t}</figcaption></figure>`).join('')}</div>`:'';
/* návod bez přihlášení: tlačítko na přihlašovací stránce nebo odkaz s ?navod */
/* odkaz na naplánovaný trénink: ?trenink=<id> (po přihlášení ho otevře) */
let TRQ=(()=>{try{return new URLSearchParams(location.search).get('trenink')||''}catch(e){return''}})();
let HELPQ=(()=>{try{return new URLSearchParams(location.search).has('navod')}catch(e){return false}})();
const helpUrl=()=>location.origin+location.pathname+'?navod';
function vHelp(){return `<section class="card"><h2>Návod</h2><p class="small muted">Jak plánovač používat. Klepnutím na kapitolu ji rozbalíš. · ${esc(verTxt())}</p>${W.role?`<div class="row"><button class="btn ghost sm" data-a="wcopy" data-v="${esc(helpUrl())}">Kopírovat odkaz na návod</button></div><p class="small muted">Odkaz otevře návod i bez přihlášení, můžeš ho poslat novým trenérům.</p>`:''}</section>`+
 HELP.filter(([k])=>k!=='admin'||W.role==='admin').map(([k,t,h])=>`<section class="card help"><details data-h="${k}" ${HOPEN.has(k)?'open':''}><summary><h2>${t}</h2></summary><div class="help-b">${helpFigs(k)}${h}</div></details></section>`).join('')+
 (W.role?`<section class="card"><div class="row"><button class="btn" data-a="tab" data-v="plan">Naplánovat trénink</button><button class="btn ghost" data-a="tab" data-v="lib">Hry a cviky</button></div></section>`:`<section class="card"><div class="row"><button class="btn" data-a="ghelp" data-v="0">Přihlásit se</button></div></section>`)}
document.addEventListener('toggle',e=>{const d=e.target;if(!d||!d.dataset||!d.dataset.h)return;if(d.open)HOPEN.add(d.dataset.h);else HOPEN.delete(d.dataset.h)},true);
/* ---------- Kdo je kdo: fotka je u hráče v soupisce (player.photo), stejně jako ve Scorekeeperu.
   Starší fotky z plánovače (photos/<tid>/<číslo>) se jednou přesunou do soupisky. ---------- */
let phT=null;const phCache=()=>{clearTimeout(phT);phT=setTimeout(()=>ls.set('u7w-photos',W.raw.photos),800)};
const phKey=n=>String(n).replace(/[.#$[\]/]/g,'_');
const rosterPl=(tid,num)=>{const R=W.raw.roster[tid];return R&&Array.isArray(R.players)?R.players.find(x=>x&&String(x.num)===String(num)):null};
function photoOf(tid,p){const rp=rosterPl(tid,p.num);if(rp&&rp.photo)return rp.photo;const m=W.raw.photos[tid]||{},d=m[phKey(p.num)];if(d&&d.img)return d.img;const f=Object.values(m).find(x=>x&&x.name&&x.name===p.name&&x.img);return f?f.img:''}
const WHO=Object.assign({teams:[],size:'m'},ls.get('u7w-who',{}));const whoSave=()=>ls.set('u7w-who',WHO);
const initials=n=>String(n||'?').trim().split(/\s+/).map(w=>w[0]||'').join('').slice(0,2).toUpperCase();
function whoTeams(){let t=(WHO.teams||[]).filter(x=>S.teams[x]);if(!t.length&&S.teams[S.teamId])t=[S.teamId];return t}
function vWho(){
 if(!team())return noTeam();const den='';const sel=whoTeams(),all=Object.entries(S.teams).sort((a,b)=>(a[1].name||'').localeCompare(b[1].name||'','cs'));
 const n=sel.reduce((s,t)=>s+(S.teams[t].players||[]).length,0),nf=sel.reduce((s,t)=>s+(S.teams[t].players||[]).filter(p=>photoOf(t,p)).length,0);
 return den+`<section class="card who-f"><div class="sumline"><h2>Kdo je kdo</h2><span class="small muted">${n} dětí · ${nf} s fotkou</span></div>
  <div class="row hs" style="gap:6px">${all.length>1?all.map(([id,x])=>{const on=sel.includes(id);return `<button class="chip sm ${on?'on':''}" data-a="whot" data-v="${esc(id)}" aria-pressed="${on}">${esc(x.name)}</button>`}).join(''):''}
   <div class="seg sm" role="group" aria-label="Velikost fotek" style="margin-left:auto">${[['s','S','Malé'],['m','M','Střední'],['l','L','Velké']].map(([k,l,t])=>`<button data-a="whosz" data-v="${k}" class="${WHO.size===k?'on':''}" title="${t}" aria-label="${t}">${l}</button>`).join('')}</div></div></section>
 ${sel.map(tid=>{const ps=(S.teams[tid].players||[]).slice().sort((a,b)=>dn(a).localeCompare(dn(b),'cs'));return `${sel.length>1?`<h3 class="who-h">${esc(tName(tid))} · ${ps.length}</h3>`:''}
  ${ps.length?`<div class="who-grid ${WHO.size}">${ps.map(p=>{const img=photoOf(tid,p);return `<button class="who" data-a="whoopen" data-v="${esc(K(tid,p.num))}" aria-label="${esc(dn(p))}${noNum(p.num)?'':', číslo '+esc(p.num)}">
   <span class="ph">${img?`<img src="${img}" alt="" loading="lazy">`:`<span class="ini">${esc(initials(dn(p)))}</span>`}${noNum(p.num)?'':`<b class="wn">${esc(p.num)}</b>`}</span><span class="wname">${esc(dn(p))}</span></button>`}).join('')}</div>`:'<p class="muted">Soupiska je prázdná.</p>'}`}).join('')}`}
kidTileSize=()=>WHO.size||'m';
kidTileSeg=act=>`<div class="seg sm" role="group" aria-label="Velikost dlaždic">${[['s','S','Malé'],['m','M','Střední'],['l','L','Velké']].map(([k,l,t])=>`<button data-a="${act}" data-v="${k}" class="${(WHO.size||'m')===k?'on':''}" title="${t}" aria-label="${t}" aria-pressed="${(WHO.size||'m')===k}">${l}</button>`).join('')}</div>`;
kidTile=(tid,p,on,k,act)=>{const img=photoOf(tid,p);return `<button class="who ${on?'':'off'}" data-a="${act}" data-v="${esc(k)}" aria-pressed="${on}" aria-label="${esc(dn(p))}${on?', přítomen':', chybí'}">
 <span class="ph">${img?`<img src="${img}" alt="" loading="lazy">`:`<span class="ini">${esc(initials(dn(p)))}</span>`}${noNum(p.num)?'':`<b class="wn">${esc(p.num)}</b>`}${on?'<span class="ok" aria-hidden="true">✓</span>':''}</span><span class="wname">${esc(dn(p))}</span></button>`};
function openWho(key){const x=kid(key),tid=x.tid,p=(S.teams[tid]&&S.teams[tid].players||[]).find(q=>q.num===x.num);if(!p)return;const img=photoOf(tid,p),sh=$('#sheet');
 sh.innerHTML=`<div role="dialog" aria-modal="true" aria-label="${esc(dn(p))}"><div class="sumline"><span class="kb game">${esc(tName(tid))}</span><button class="ib" data-a="close" aria-label="Zavřít">✕</button></div>
  <div class="who-big">${img?`<img src="${img}" alt="Fotka: ${esc(dn(p))}">`:`<span class="ini">${esc(initials(dn(p)))}</span>`}${noNum(p.num)?'':`<b class="wn">${esc(p.num)}</b>`}</div>
  <h2>${esc(dn(p))}${noNum(p.num)?' <span class="lvl">bez čísla</span>':''}</h2>${LVL[p.lvl]?`<p class="small">Úroveň: <b>${LVL[p.lvl]}</b></p>`:''}<p class="small">Kategorie: <b>${kidAge(tid,p)}</b>${AGES.includes(p.ag)?'':' (podle týmu)'}</p>
  <div class="row"><label class="btn sm" for="who_file">${img?'Vyměnit fotku':'Vyfotit nebo nahrát fotku'}</label><input type="file" id="who_file" accept="image/*" data-k="${esc(key)}" hidden>
   ${img?(W.phDel===key?`<button class="btn danger sm" data-a="whodelgo" data-v="${esc(key)}">Opravdu odebrat</button><button class="btn ghost sm" data-a="whodelno" data-v="${esc(key)}">Ne</button>`:`<button class="btn ghost sm" data-a="whodel" data-v="${esc(key)}">Odebrat fotku</button>`):''}
   <button class="btn ghost sm" data-a="whokid" data-v="${esc(key)}">Dovednosti</button></div>
  ${W.phMsg?`<p class="small"><b>${esc(W.phMsg)}</b></p>`:''}<p class="small muted">Fotka se zmenší na čtverec 256 × 256 px a je společná se Scorekeeperem – změna se projeví v obou aplikacích.</p></div>`;
 sh.hidden=false;sh.dataset.id=''}
function shrinkPhoto(file){return new Promise((res,rej)=>{const url=URL.createObjectURL(file),im=new Image();
 im.onload=()=>{try{const S2=256,c=document.createElement('canvas');c.width=S2;c.height=S2;const g=c.getContext('2d'),w=im.naturalWidth,h=im.naturalHeight,m=Math.min(w,h);
  g.drawImage(im,(w-m)/2,(h-m)/3,m,m,0,0,S2,S2);URL.revokeObjectURL(url);let q=.82,d=c.toDataURL('image/jpeg',q);while(d.length>45000&&q>.4){q-=.12;d=c.toDataURL('image/jpeg',q)}res(d)}catch(e){rej(e)}};
 im.onerror=()=>{URL.revokeObjectURL(url);rej(new Error('img'))};im.src=url})}
kidPh=x=>{const img=x&&x.tid?photoOf(x.tid,{num:x.num,name:x.name}):'';return img?`<img class="kph" src="${img}" alt="" loading="lazy">`:''};
dipLogo='logo.png';kidImg=x=>x&&x.tid?photoOf(x.tid,{num:x.num,name:x.name}):'';
/* ---------- Počasí na den tréninku (Open-Meteo, bez klíče) ---------- */
const WX_DEF={lat:50.034,lon:14.435,name:'Eagles Park, Krč',h:17};
const wxPref=()=>{const P=Object.assign({},WX_DEF,S.pref.wx||{}),t=schedAt(S.draft&&S.draft.date||today()).time;if(t&&/^\d{1,2}:/.test(t))P.h=Math.min(21,+t.split(':')[0]);return P};
const WX={data:null,key:'',at:0,busy:false,err:false};
function wxLoad(){const P=wxPref(),key=P.lat.toFixed(2)+','+P.lon.toFixed(2);
 if(!WX.data&&!WX.key){const c=ls.get('u7w-wx',null);if(c&&c.key){WX.data=c.data;WX.key=c.key;WX.at=c.at}}
 if(WX.busy||(WX.key===key&&Date.now()-WX.at<3600e3)||(WX.errKey===key&&Date.now()-WX.errAt<300e3)||typeof fetch!=='function')return;WX.busy=true;
 fetch('https://api.open-meteo.com/v1/forecast?latitude='+P.lat+'&longitude='+P.lon+'&hourly=temperature_2m,precipitation_probability,precipitation,weather_code,wind_speed_10m&timezone=Europe%2FPrague&forecast_days=16')
  .then(r=>r.ok?r.json():Promise.reject(r.status)).then(j=>{WX.data=j.hourly;WX.key=key;WX.at=Date.now();WX.err=false;ls.set('u7w-wx',{data:WX.data,key,at:WX.at})})
  .catch(()=>{WX.err=true;WX.errKey=key;WX.errAt=Date.now()}).finally(()=>{WX.busy=false;if(S.tab==='plan')render(true)})}
const WMO=c=>c>=95?['⛈','bouřka']:c>=85?['🌨','sněhové přeháňky']:c>=80?['🌧','přeháňky']:c>=71?['🌨','sněžení']:c>=61?['🌧','déšť']:c>=51?['🌦','mrholení']:c>=45?['🌫','mlha']:c>=3?['☁️','zataženo']:c>=1?['🌤','polojasno']:['☀️','jasno'];
function wxFor(date){const d=WX.data,P=wxPref();if(!d||!d.time)return null;const hs=[P.h,P.h+1].map(h=>date+'T'+String(h).padStart(2,'0')+':00').map(t=>d.time.indexOf(t)).filter(i=>i>=0);if(!hs.length)return null;
 const g=k=>hs.map(i=>d[k][i]).filter(v=>v!=null);const T=g('temperature_2m'),pp=g('precipitation_probability'),pr=g('precipitation'),cd=g('weather_code'),wd=g('wind_speed_10m');
 return{tmin:Math.round(Math.min(...T)),tmax:Math.round(Math.max(...T)),prob:pp.length?Math.max(...pp):0,mm:pr.reduce((a,b)=>a+b,0),code:cd.length?Math.max(...cd):0,wind:wd.length?Math.round(Math.max(...wd)):0}}
weatherBox=()=>{const d=S.draft,date=d.date||today(),P=wxPref(),days=Math.round((new Date(date)-new Date(today()))/864e5);if(days<0)return'';
 if(days>15)return `<div class="wx small muted">🌦 Předpověď počasí pro ${P.name} bude k dispozici asi 15 dní před tréninkem.</div>`;
 wxLoad();const w=wxFor(date);if(!w)return `<div class="wx small muted">${WX.err?'Počasí se teď nepodařilo načíst.':'Načítám počasí…'}</div>`;
 const [ic,tx]=WMO(w.code),wet=w.prob>=60||w.mm>=1||w.code>=95,cold=w.tmax<4,rec=wet||cold?'hala':'venku';
 const why=w.code>=95?'hrozí bouřka':wet?'pravděpodobně bude pršet':cold?'bude zima':w.prob>=30?'může sprchnout, vezměte bundy':'hrát se dá venku';
 return `<div class="wx"><div class="sumline"><span><b class="big">${ic} ${w.tmin===w.tmax?w.tmax:w.tmin+'–'+w.tmax} °C</b> ${tx}</span><span class="small muted">${esc(P.name)} · ${P.h}–${P.h+2} h</span></div>
  <span class="small">Srážky ${w.prob} %${w.mm>=.1?' · '+w.mm.toFixed(1).replace('.',',')+' mm':''} · vítr ${w.wind} km/h${w.wind>=40?' – silný vítr':''}</span>
  <span class="small">Doporučení: <b>${rec==='hala'?'hala':'venku'}</b> – ${why}.</span>${rec!==d.venue?`<div class="row"><button class="btn ghost sm" data-a="venue" data-v="${rec}">Přepnout na ${rec==='hala'?'halu':'venku'}</button></div>`:''}</div>`};
function wxSet(){const P=wxPref();return `<div class="field"><span class="label">Počasí: místo tréninku</span><div class="row"><span><b>${esc(P.name)}</b></span><button class="btn ghost sm" data-a="wxgeo">📍 Použít polohu telefonu</button>${S.pref.wx&&S.pref.wx.lat!=null?'<button class="btn ghost sm" data-a="wxreset">Eagles Park</button>':''}</div></div>
  ${SEA().time?`<p class="small muted">Předpověď je pro ${P.h}–${P.h+2} h podle času tréninku v kartě Sezóna.</p>`:`<div class="field"><span class="label">Obvyklý začátek tréninku</span><select id="pf_wxh" data-c="wxh">${[14,15,16,17,18,19].map(h=>`<option value="${h}" ${P.h===h?'selected':''}>${h}:00</option>`).join('')}</select></div>`}`}
/* ---------- Export týmu do Excelu (SheetJS z cdnjs, načte se až při exportu) ---------- */
let XLSXp=null;
function loadXLSX(){if(window.XLSX)return Promise.resolve(window.XLSX);return XLSXp||(XLSXp=new Promise((ok,bad)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js';s.onload=()=>window.XLSX?ok(window.XLSX):bad();s.onerror=()=>{XLSXp=null;bad()};document.head.appendChild(s)}))}
const xlsRows=tid=>sortPl(plOf(tid)).map(p=>({'Jméno':p.name||'','Kategorie':kidAge(tid,p),'Úroveň':LVL[p.lvl]||''}));
const safeSheet=n=>String(n||'Tým').replace(/[\\/?*[\]:]/g,' ').slice(0,31)||'Tým';
async function exportXls(tids){if(!tids.length)return;toast('Připravuji soubor…');let X;try{X=await loadXLSX()}catch(e){toast('Export potřebuje připojení k internetu.');return}
 const wb=X.utils.book_new(),multi=tids.length>1,rows=multi?tids.flatMap(tid=>xlsRows(tid).map(r=>Object.assign({'Tým':tName(tid)},r))):xlsRows(tids[0]);
 const ws=X.utils.json_to_sheet(rows,{header:(multi?['Tým']:[]).concat(['Jméno','Kategorie','Úroveň'])});ws['!cols']=(multi?[{wch:24}]:[]).concat([{wch:28},{wch:11},{wch:11}]);
 X.utils.book_append_sheet(wb,ws,multi?'Všechny týmy':safeSheet(tName(tids[0])));
 X.writeFile(wb,(tids.length>1?'Týmy':tName(tids[0])).replace(/[\\/:*?"<>|]/g,' ')+' – '+today()+'.xlsx')}
seaHint=()=>W.role==='admin'&&!SEA().name&&!ls.get('u7-seahint-x',false)?`<div class="hint"><span class="small">📅 <b>Nastav sezónu</b> – aplikace pak sama předvyplní datum dalšího tréninku, týden plánu a čas pro počasí.</span><span class="row" style="gap:6px"><button class="btn ghost sm" data-a="gofold" data-v="s_sea">Nastavit</button><button class="ib" data-a="seahintx" aria-label="Skrýt upozornění" title="Skrýt">✕</button></span></div>`:'';
function legacyDel(tid,keys){const m=Object.assign({},W.raw.photos[tid]||{});keys.forEach(k=>{if(m[k]){delete m[k];Web.write('photos/'+tid+'/'+k,null)}});W.raw.photos[tid]=m;phCache()}
function photoSet(tid,num,img){const R=rosterOf(tid),p=R.players.find(x=>String(x.num)===String(num));if(!p)return;if(img)p.photo=img;else delete p.photo;rosterSave(tid,R);legacyDel(tid,[phKey(num)])}
function migratePhotos(tid){if(!W.loaded['r_'+tid]||!W.loaded['p_'+tid]||!W.raw.roster[tid])return;const m=W.raw.photos[tid]||{},keys=Object.keys(m);if(!keys.length)return;
 const R=rosterOf(tid),done=[];let ch=false;
 keys.forEach(k=>{const d=m[k];if(!d||!d.img)return done.push(k);const p=R.players.find(x=>phKey(x.num)===k)||R.players.find(x=>d.name&&x.name===d.name);if(!p)return;if(!p.photo){p.photo=d.img;ch=true}done.push(k)});
 if(ch)rosterSave(tid,R);if(done.length)legacyDel(tid,done)}
document.addEventListener('change',async e=>{if(e.target.id!=='who_file')return;const f=e.target.files&&e.target.files[0],key=e.target.dataset.k;if(!f||!key)return;
 const x=kid(key);W.phMsg='Ukládám fotku…';openWho(key);
 try{const img=await shrinkPhoto(f);photoSet(x.tid,x.num,img);W.phMsg='';toast('Fotka uložena.')}catch(err){W.phMsg='Tuhle fotku se nepodařilo načíst. Zkus jinou.'}
 openWho(key);if(S.tab==='who')render(true)});


/* ---------- trenéři: jeden seznam, u každého týmy, kde trénuje (training/staff) ---------- */
function staffList(){if(Array.isArray(W.raw.staff))return W.raw.staff;const m=[];Object.entries(W.raw.coaches||{}).forEach(([tid,cs])=>(cs||[]).forEach((c,i)=>{const nm=String(c&&c.name||c||'').trim();if(!nm)return;let x=m.find(y=>nameKey(y.name)===nameKey(nm));if(!x){x={id:c.id||('c'+tid+i),name:nm,teams:[]};m.push(x)}if(!x.teams.includes(tid))x.teams.push(tid)}));return m}
function staffSave(list){W.raw.staff=list;Web.compose();render(true);Web.write('training/staff',{ts:Date.now(),json:J(list)})}
let staffDone=false;
function staffMigrate(){/* jednorázově: staré seznamy trenérů po týmech -> společný seznam */
 if(staffDone||!W.loaded.staff||!W.loaded.tl||Array.isArray(W.raw.staff))return;if(!Object.keys(W.raw.teamlist).every(t=>W.loaded['c_'+t]))return;
 staffDone=true;const m=staffList();if(m.length)Web.write('training/staff',{ts:Date.now(),json:J(m)})}
function vStaff(){if(W.role==='admin'&&W.phones===undefined)loadPhones();const list=staffList(),teams=Object.entries(S.teams).sort((a,b)=>(a[1].name||'').localeCompare(b[1].name||'','cs')),adm=W.role==='admin';
 if(W.coachId&&!adm){const mine=list.filter(c=>(c.teams||[]).some(t=>S.teams[t]));
  return `<section class="card"><div class="sumline"><h2>Trenéři tvých týmů · ${mine.length}</h2></div>
   ${mine.length?`<div class="dl">${mine.map(c=>`<div><b>${esc(c.name)}</b>${c.id===W.coachId?' (ty)':''}<br><span class="small muted">${(c.teams||[]).filter(t=>S.teams[t]).map(t=>esc(tName(t))).join(', ')}</span></div>`).join('')}</div>`:'<p class="muted">Zatím nikdo.</p>'}
   <p class="small muted">Seznam trenérů, jejich týmy a přístupové kódy spravuje správce.</p></section>`}
 return `<section class="card"><div class="sumline"><h2>Trenéři · ${list.length}</h2></div>
  <p class="small muted">U každého trenéra zaškrtni týmy, kde trénuje. Tlačítkem <b>Plánuje tréninky</b> mu povolíš sestavovat a měnit tréninky, ostatní je jen spouštějí. Na začátku tréninku se nabídnou trenéři vybraných týmů.${adm?' Trenér s osobním kódem uvidí jen zaškrtnuté týmy.':''}</p>
  ${list.length?`<div class="stafflist">${list.map(c=>`<div class="staff">
   <div class="pl" style="grid-template-columns:1fr auto"><input type="text" id="st_${esc(c.id)}" data-c="stname" data-v="${esc(c.id)}" value="${esc(c.name)}" aria-label="Jméno trenéra">
   ${W.sdel===c.id?`<span class="row" style="gap:4px;flex-wrap:nowrap"><button class="btn danger sm" data-a="stdelgo" data-v="${esc(c.id)}">Odebrat</button><button class="btn ghost sm" data-a="stdelno">Ne</button></span>`:`<button class="ib" data-a="stdel" data-v="${esc(c.id)}" aria-label="Odebrat ${esc(c.name)}">✕</button>`}</div>
   <div class="row" style="gap:6px">${teams.map(([id,x])=>{const on=(c.teams||[]).includes(id);return `<button class="chip sm ${on?'on':''}" data-a="stteam" data-v="${esc(c.id)}" data-t="${esc(id)}" aria-pressed="${on}">${esc(x.name)}</button>`}).join('')}${(c.teams||[]).filter(id=>S.teams[id]).length?'':'<span class="small warnnote">Bez týmu, v tréninku se nenabídne.</span>'}</div>
   ${adm?`<div class="row" style="gap:6px"><input type="tel" inputmode="tel" class="stphone" data-c="stphone" data-id="${esc(c.id)}" value="${esc((W.phones||{})[c.id]||'')}" placeholder="Telefon pro WhatsApp" aria-label="Telefon ${esc(c.name)} pro WhatsApp" autocomplete="off"></div>`:''}
   ${adm?`<div class="row" style="gap:6px"><button class="chip sm ${c.plan?'on':''}" data-a="stplan" data-v="${esc(c.id)}" aria-pressed="${!!c.plan}">${c.plan?'✓ ':''}Plánuje tréninky</button><span class="small muted">${c.plan?'sestavuje a mění tréninky':'jen spouští naplánované'}</span></div>`+vPinRow(c):''}
  </div>`).join('')}</div>`:'<p class="muted">Zatím žádný trenér.</p>'}
  <form id="wAddC" class="pl" style="grid-template-columns:1fr auto"><input type="text" id="wc_name" placeholder="Jméno nového trenéra" aria-label="Jméno trenéra"><button class="btn sm" type="submit">Přidat</button></form>
  <p class="small muted">Nový trenér se přidá k týmu ${esc(team()?team().name:'')}, další týmy zaškrtneš.</p></section>`}
function vPinRow(c){const pc=personalCodes(c.id),seen=lastSeen(c.id);
 if(W.pins===undefined||W.pins===null)return '<p class="small muted">Načítám kód…</p>';
 return `<div class="row pinrow" style="gap:6px">${pc.length?`<span class="small">Osobní kód <code class="code">${esc(pc[0])}</code></span>
  <button class="btn sm" data-a="pinsend" data-v="${esc(c.id)}">Poslat</button>
  ${W.pdel===c.id?`<button class="btn danger sm" data-a="pindropgo" data-v="${esc(c.id)}">Zrušit přístup</button><button class="btn ghost sm" data-a="pindropno">Ne</button>`:`<button class="btn ghost sm" data-a="pinnew" data-v="${esc(c.id)}">Nový kód</button><button class="btn ghost sm" data-a="pindrop" data-v="${esc(c.id)}">Zrušit</button>`}`
  :`<span class="small muted">Bez osobního kódu</span><button class="btn sm" data-a="pinnew" data-v="${esc(c.id)}">Vytvořit kód</button>`}</div>
  ${seen?`<span class="small muted">Naposledy v aplikaci: ${seen}</span>`:''}`}
document.addEventListener('submit',e=>{if(e.target.id!=='wAddC')return;e.preventDefault();const nm=($('#wc_name').value||'').trim();if(!nm)return toast('Napiš jméno trenéra.');
 const list=clone(staffList());if(list.some(c=>nameKey(c.name)===nameKey(nm)))return toast(nm+' už v seznamu je.');
 const id='c'+uid();list.push({id,name:nm,teams:S.teamId?[S.teamId]:[]});staffSave(list);
 Object.keys(S.draft.coachSel).forEach(k=>{if(k.split('+').includes(S.teamId))S.draft.coachSel[k].push(K(S.teamId,id))});saveDraft();
 setTimeout(()=>{const f=$('#wc_name');if(f&&f.focus)f.focus()},30)});
document.addEventListener('change',e=>{const el=e.target;if(!el.dataset||el.dataset.c!=='stname')return;const v=el.value.trim();if(!v){render(true);return}
 const list=clone(staffList()),c=list.find(x=>x.id===el.dataset.v);if(!c||c.name===v)return;c.name=v;staffSave(list)});

/* ---------- Sezóna (training/season, společná pro všechny trenéry) ---------- */
function seaSave(patch){if(W.role!=='admin'){toast('Sezónu nastavuje správce.');return}S.season=Object.assign({},SEA(),patch);ls.set('u7w-season',S.season);Web.write('training/season',{ts:Date.now(),json:J(S.season)});render(true)}
function vSeaSet(){const s=SEA(),y=new Date().getFullYear(),days=s.days||[],wi=s.winter||{};
 if(W.role!=='admin')return `<section class="card"><div class="sumline"><h2>Sezóna</h2></div>${s.name?`<p><b>${esc(s.name)}</b>${s.from||s.to?' · '+(s.from?fmtDate(s.from):'…')+' – '+(s.to?fmtDate(s.to):'…'):''}</p>
  <p class="small">${days.length?'Tréninky: '+[1,2,3,4,5,6,0].filter(d=>days.includes(d)).map(d=>DOWL[d]).join(', '):'Tréninkové dny nejsou nastavené'}${s.time?' v '+esc(s.time):''}${s.plan?' · týden 1 plánu od '+fmtDate(s.plan):''}</p>`:'<p class="small">Sezóna zatím není nastavená.</p>'}
  <p class="small muted">Sezónu nastavuje správce.</p></section>`;
 return `<section class="card"><div class="sumline"><h2>Sezóna</h2>${s.name?`<span class="small muted">${esc(s.name)}</span>`:''}</div>
  <p class="small muted">Platí pro všechny trenéry. Podle sezóny se předvyplní datum dalšího tréninku, týden sezónního plánu, čas pro počasí, filtr v Historii a údaje na diplomech.</p>
  <div class="grid2">
   <div class="field"><span class="label">Název sezóny</span><input type="text" id="sea_name" data-c="seaname" value="${esc(s.name||'')}" placeholder="Sezóna ${y}"></div>
   <div class="field"><span class="label">Čas tréninku</span><input type="time" id="sea_time" data-c="seatime" value="${esc(s.time||'')}"></div>
   <div class="field"><span class="label">Začátek sezóny</span><input type="date" id="sea_from" data-c="seafrom" value="${esc(s.from||'')}"></div>
   <div class="field"><span class="label">Konec sezóny</span><input type="date" id="sea_to" data-c="seato" value="${esc(s.to||'')}"></div>
  </div>
  <div class="field"><span class="label">Tréninkové dny</span><div class="row" style="gap:6px">${[1,2,3,4,5,6,0].map(d=>{const on=days.includes(d);return `<button class="chip ${on?'on':''}" data-a="seaday" data-v="${d}" aria-pressed="${on}" title="${DOWL[d]}">${DOW[d]}</button>`}).join('')}</div></div>
  <div class="grid2">
   <div class="field"><span class="label">Týden 1 sezónního plánu</span><input type="date" id="sea_plan" data-c="seaplan" value="${esc(s.plan||'')}"><span class="small muted">${s.plan?'Týden '+(seasonWeek(today())||'–')+' z '+SEASON.length+' podle dnešního data.':'Od tohoto dne se počítá 10 týdnů plánu.'}</span></div>
   <div class="field"><span class="label">Datum na diplomech</span><input type="date" id="sea_dip" data-c="seadip" value="${esc(s.dip||'')}"><span class="small muted">${s.dip?'':'Když nevyplníš, dá se datum tisku.'}</span></div>
  </div>
  <div class="field winter"><span class="label">❄ Zimní příprava</span><p class="small muted">Část sezóny, kdy se trénuje jinak (např. v hale). Ve dnech zimní přípravy se použije tento rozvrh.</p>
   <div class="grid2"><div class="field"><span class="label">Začátek</span><input type="date" id="seaw_from" data-c="seawfrom" value="${esc(wi.from||'')}"></div>
   <div class="field"><span class="label">Konec</span><input type="date" id="seaw_to" data-c="seawto" value="${esc(wi.to||'')}"></div></div>
   <div class="field"><span class="label">Tréninkové dny v přípravě</span><div class="row" style="gap:6px">${[1,2,3,4,5,6,0].map(d=>{const on=(wi.days||[]).includes(d);return `<button class="chip ${on?'on':''}" data-a="seawday" data-v="${d}" aria-pressed="${on}" title="${DOWL[d]}">${DOW[d]}</button>`}).join('')}</div>${(wi.days||[]).length?'':'<span class="small muted">Když nevybereš, platí dny sezóny.</span>'}</div>
   <div class="grid2"><div class="field"><span class="label">Čas tréninku</span><input type="time" id="seaw_time" data-c="seawtime" value="${esc(wi.time||'')}"></div>
   <div class="field"><span class="label">Délka tréninku</span><select id="seaw_min" data-c="seawmin"><option value="">jako obvykle</option>${Object.keys(TPL).map(m=>`<option value="${m}" ${String(wi.minutes||'')===m?'selected':''}>${m} min</option>`).join('')}</select></div></div>
   <div class="field"><span class="label">Prostor</span><div class="seg">${[['hala','Hala'],['venku','Venku']].map(([k,l])=>`<button data-a="seawvenue" data-v="${k}" class="${(wi.venue||'hala')===k?'on':''}">${l}</button>`).join('')}</div></div>
   ${wi.from&&wi.to?`<p class="small">Zimní příprava ${fmtDate(wi.from)} – ${fmtDate(wi.to)}${inWinter(today())?' · <b>právě probíhá</b>':''}</p>`:''}</div>
  ${s.name?(W.seaConf?`<div class="note"><b>Začít ${esc(seaNext())}?</b><br><span class="small">Vymaže se začátek, konec, týden 1 plánu a datum na diplomech. Tréninkové dny a čas zůstanou. Staré tréninky zůstanou v Historii pod „${esc(s.name)}“.</span><div class="row" style="margin-top:8px"><button class="btn sm" data-a="seanext2">Začít novou sezónu</button><button class="btn ghost sm" data-a="seanextno">Zrušit</button></div></div>`:`<div class="row"><button class="btn ghost sm" data-a="seanextask">Začít novou sezónu…</button></div>`):`<div class="row"><button class="btn sm" data-a="seanew" data-v="${y}">Založit sezónu ${y}</button></div>`}</section>`}
function seaNext(){const n=SEA().name||'',m=n.match(/(\d{4})(?!.*\d{4})/),y=new Date().getFullYear();if(m){const ny=Math.max(+m[1]+1,y);return n.replace(/(\d{4})(?!.*\d{4})/,String(ny))}return 'Sezóna '+(y+1)}
document.addEventListener('change',e=>{const el=e.target,c=el.dataset&&el.dataset.c;if(!c||!/^seaw/.test(c))return;
 const k={seawfrom:'from',seawto:'to',seawtime:'time',seawmin:'minutes'}[c];if(!k)return;const v=(el.value||'').trim(),wi=Object.assign({},SEA().winter);
 if((k==='from'&&wi.to&&v&&v>wi.to)||(k==='to'&&wi.from&&v&&v<wi.from)){toast('Konec zimní přípravy musí být po začátku.');render(true);return}
 wi[k]=k==='minutes'?(+v||''):v;seaSave({winter:wi})});
document.addEventListener('change',e=>{const el=e.target,c=el.dataset&&el.dataset.c;if(!c||!/^sea/.test(c)||/^seaw/.test(c))return;
 const k={seaname:'name',seatime:'time',seafrom:'from',seato:'to',seaplan:'plan',seadip:'dip'}[c];if(!k)return;const v=(el.value||'').trim();
 if(k==='name'&&!v){toast('Sezóna musí mít název.');render(true);return}
 if((k==='from'&&SEA().to&&v&&v>SEA().to)||(k==='to'&&SEA().from&&v&&v<SEA().from)){toast('Konec sezóny musí být po začátku.');render(true);return}
 seaSave({[k]:v})});

/* ---------- Nastavení (web) ---------- */
function vSet(){
 const t=team(),adm=W.role==='admin';
 let h=`<section class="card"><div class="sumline"><h2>Účet</h2><button class="btn ghost sm" data-a="wlogout">Odhlásit</button></div>
  <p class="small">Přihlášen jako <b>${esc(whoLabel())}</b>${W.code?` · ${W.role==='admin'?'kód správce':W.coachId?'osobní kód':'společný kód'} ${esc(W.code.slice(0,4))}-••••`:''} · ${W.online?'online':'offline, změny se uloží po připojení'}</p>
  ${W.coachId&&W.role!=='admin'?'<p class="small muted">Vidíš jen týmy, u kterých tě správce zaškrtl. Vzhled a hlasová hlášení se ukládají k tvému profilu, takže je máš stejné v každém zařízení.</p>':''}</section>`;
 let adm1='';
 if(adm){const cc=coachCodes();if(W.pins===null){W.pins=undefined;loadPins()}
  adm1+=`<section class="card"><h2>Společný kód pro trenéry</h2>
  <p class="small muted">Platí pro trenéry, kteří ještě nemají osobní kód, a vidí s ním všechny týmy. Osobní kódy vytváříš níže v seznamu Trenéři. Až budou mít všichni svůj, společný kód zruš.</p>
  ${W.pins===undefined?'<p class="small muted">Načítám…</p>':cc.length?`<div class="row">${cc.map(c=>`<code class="code">${esc(c)}</code>`).join(' ')}</div>`:'<p class="small">Zatím žádný kód.</p>'}
  <div class="row"><button class="btn sm" data-a="wpinnew">${cc.length?'Vyměnit kód':'Vytvořit kód'}</button>${cc.length?'<button class="btn ghost sm" data-a="wpindrop">Zrušit kód</button>':''}<button class="btn ghost sm" data-a="wcopy" data-v="${esc(baseUrl())}">Kopírovat odkaz na plánovač</button></div>
  ${W.pinMsg?`<p class="small"><b>${esc(W.pinMsg)}</b></p>`:''}<p class="small muted">„Vyměnit kód“ zruší starý společný kód a kdo s ním byl přihlášený, bude se muset přihlásit novým. Osobních kódů se to netýká.</p></section>`}
 if(adm)adm1+=`<section class="card"><div class="sumline"><h2>Týmy</h2></div>
  ${Object.keys(S.teams).length?`<div class="row">${Object.entries(S.teams).sort((a,b)=>(a[1].name||'').localeCompare(b[1].name||'')).map(([id,x])=>`<button class="chip ${id===S.teamId?'on':''}" data-a="team" data-v="${esc(id)}">${esc(x.name)} · ${(x.players||[]).length}</button>`).join('')}</div>`:`<p class="muted">${S.ready?'Ve Scorekeeperu zatím není žádný tým.':'Načítám týmy…'}</p>`}
  <p class="small muted">Týmy jsou společné se Scorekeeperem. Soupisku upravíš v záložce Tým, nový tým založíš ve Scorekeeperu.</p>
  ${Object.keys(S.teams).length?`<div class="field"><span class="label">Export do Excelu</span><div class="row"><button class="btn ghost sm" data-a="xlsone">⬇ ${esc(team()?team().name:'')}</button>${Object.keys(S.teams).length>1?'<button class="btn ghost sm" data-a="xlsall">⬇ Všechny týmy</button>':''}</div><span class="small muted">Jméno, kategorie a úroveň dětí. Všechny týmy = jeden list se sloupcem Tým.</span></div>`:''}</section>`;
 const tplH=`${tplList().length?`<section class="card"><h2>Šablony tréninku</h2><div class="dl">${tplList().map(([id,tp])=>`<div class="sumline"><span><b>${esc(tp.name)}</b> · ${tplMin(tp)} min<br><span class="small muted">${tp.blocks.map(b=>BT[b.type]||b.type).join(' → ')}</span></span>${S.confirm==='t_'+id?`<span class="row"><button class="btn danger sm" data-a="tpldel" data-v="${esc(id)}">Smazat</button><button class="btn ghost sm" data-a="noconf">Ne</button></span>`:`<button class="ib" data-a="tplask" data-v="${esc(id)}" aria-label="Smazat šablonu ${esc(tp.name)}">✕</button>`}</div>`).join('')}</div></section>`:''}`;
 const appH=`<section class="card"><h2>Aplikace v tomto telefonu</h2>
  <div class="field"><span class="label">Vzhled</span><select id="pf_theme" data-c="theme">${[['','podle telefonu'],['light','světlý'],['dark','tmavý'],['sun','na slunce (vysoký kontrast)']].map(([v,l])=>`<option value="${v}" ${(S.pref.theme||'')===v?'selected':''}>${l}</option>`).join('')}</select></div>
  <span class="label">Na hřišti</span>
  <label class="row"><input type="checkbox" id="pf_wake" data-c="wake" ${S.pref.wake!==false?'checked':''}> Během tréninku na hřišti nenechat obrazovku zhasnout</label>
  <label class="row"><input type="checkbox" id="auto" data-c="auto" ${S.run.auto?'checked':''}> Po skončení času automaticky na další blok</label>
  <label class="row"><input type="checkbox" id="voice" data-c="voice" ${S.pref.voice!==false?'checked':''}> Hlásit střídání nahlas${window.speechSynthesis?'':' (tento prohlížeč neumí)'}</label>
  <label class="row"><input type="checkbox" id="whistle" data-c="whistle" ${S.pref.whistle!==false?'checked':''}> Před každým hlášením písknout (píšťalka)</label>
  ${voiceSet()}
  ${wxSet()}
  <p class="small muted">Aplikaci si můžeš přidat na plochu telefonu (v prohlížeči Sdílet → Přidat na plochu). Tlačítko ☀ nahoře zapne režim na slunce.</p></section>`;
 const nT=tplList().length,nS=t?staffList().filter(x=>(x.teams||[]).includes(S.teamId)).length:0,th={'':'podle telefonu',light:'světlý',dark:'tmavý',sun:'na slunce'}[S.pref.theme||'']||'';
 h+=foldCard('s_app','Aplikace a hlas',esc(th)+' · hlášení '+(S.pref.voice!==false?'zapnuté':'vypnuté'),appH);
 if(nT)h+=foldCard('s_tpl','Šablony tréninku',nT+(nT===1?' šablona':nT<5?' šablony':' šablon'),tplH);
 if(t)h+=foldCard('s_staff','Trenéři',nS+' u týmu '+esc(t.name||''),vStaff());
 if(adm){const s=SEA();h+=`<h2 class="sect">Správa <span class="small muted">jen správce</span></h2>`+foldCard('s_sea','Sezóna',s.name?esc(s.name)+(s.from?' · od '+fmtDate(s.from):''):'zatím nenastavená',vSeaSet())+foldCard('s_adm','Kódy, týmy a přehledy','společný kód, export, přihlášení, návštěvy rodičů',adm1+vLogins()+vViews())}
 h+=`<p class="small muted ver">Tréninkový plánovač U7 · ${verTxt()} · ${new Date(APP_DATE).toLocaleDateString('cs-CZ')}</p>`;
 return h}
Object.assign(actions,{
 sumwa:()=>{const el=document.querySelector('#sheet .partxt');if(el)shareWA(el.textContent)},
 parwa:()=>{const t=$('#parentsTxt');if(t)shareWA(t.value)},
 sumcopy:async()=>{const el=document.querySelector('#sheet .partxt');if(!el)return;try{await navigator.clipboard.writeText(el.textContent);toast('Zkopírováno. Vlož do skupiny rodičů.')}catch(e){toast('Text se nepodařilo zkopírovat.')}},
 pubt:v=>{const p=S.plan;if(!p)return;const s=pubSel(p).slice(),i=s.indexOf(v);if(i>=0)s.splice(i,1);else s.push(v);PUBT[p.id]=s;render(true)},
 xlsone:()=>exportXls([S.teamId]),xlsall:()=>exportXls(Object.keys(S.teams).sort((a,b)=>tName(a).localeCompare(tName(b),'cs'))),
 pubgo:()=>pubPlan(),pubdel:()=>unpubPlan(),pexp:v=>{PEXP[v]=1;renderParentPage()},
 seawday:v=>{const wi=Object.assign({},SEA().winter),ds=(wi.days||[]).slice(),d=+v,i=ds.indexOf(d);if(i>=0)ds.splice(i,1);else ds.push(d);wi.days=ds.sort();seaSave({winter:wi})},
 seawvenue:v=>seaSave({winter:Object.assign({},SEA().winter,{venue:v})}),
 seaday:v=>{const d=+v,ds=(SEA().days||[]).slice();const i=ds.indexOf(d);if(i>=0)ds.splice(i,1);else ds.push(d);seaSave({days:ds.sort()})},
 seanextask:()=>{W.seaConf=true;render(true)},seanextno:()=>{W.seaConf=false;render(true)},
 seanext2:()=>{const nm=seaNext();W.seaConf=false;S.hist.sea=true;seaSave({name:nm,from:'',to:'',plan:'',dip:'',winter:Object.assign({},SEA().winter,{from:'',to:''})});toast(nm+' začala.')},
 seanew:v=>seaSave({name:'Sezóna '+v,days:SEA().days||[],time:SEA().time||''}),
 wxgeo:()=>{if(!navigator.geolocation){toast('Telefon polohu nepodporuje.');return}navigator.geolocation.getCurrentPosition(pos=>{S.pref.wx=Object.assign({},S.pref.wx,{lat:+pos.coords.latitude.toFixed(3),lon:+pos.coords.longitude.toFixed(3),name:'u tebe (poloha telefonu)'});savePref();WX.at=0;toast('Poloha uložena.');render(true)},()=>toast('Polohu se nepodařilo zjistit.'),{timeout:10000})},
 wxreset:()=>{const h=wxPref().h;S.pref.wx={h};savePref();WX.at=0;render(true)},
 wlogout:()=>Web.logout(''),
 wpinnew:()=>newCoachPin(),wpindrop:()=>dropCoachPins(),
 seahintx:()=>{ls.set('u7-seahint-x',true);render(true)},
 wredit:()=>{W.redit=!W.redit;W.rmsg='';render(true)},
 gofold:v=>{FOLD=Object.assign({},FOLD,{[v]:1});ls.set('u7-fold',FOLD);actions.tab('set')},
 achksz:v=>{WHO.size=v;whoSave();openAttChk()},
 pwa:v=>{const p=S.plans[v]||(S.plan&&S.plan.id===v?S.plan:null);if(p)shareWA(coachMsg(p,v))},
 pwa1:(v,el)=>{const p=S.plans[v]||(S.plan&&S.plan.id===v?S.plan:null),n=waNum((W.phones||{})[el.dataset.c2]);if(!p||!n)return;const u='https://wa.me/'+n+'?text='+encodeURIComponent(coachMsg(p,v));try{window.open(u,'_blank','noopener')}catch(e){location.href=u}},
 ghelp:v=>{W.guestHelp=v==='1';render(true);window.scrollTo(0,0)},
 wcopy:async v=>{try{await navigator.clipboard.writeText(v);toast('Odkaz zkopírován.')}catch(e){toast(v)}},
 wrdel:v=>{const tid=S.teamId,R=rosterOf(tid);R.players=R.players.filter(p=>String(p.num)!==v);rosterSave(tid,R);W.rmsg='';render(true)},
 wrass:v=>{W.assign=v;W.rmove=null;W.rmsg='';render(true);const f=$('#w_assnum');if(f&&f.focus)f.focus()},wrassno:()=>{W.assign=null;render(true)},
 wrmv:v=>{W.rmove=v;W.assign=null;W.rmsg='';render(true)},wrmvno:()=>{W.rmove=null;render(true)},wrmvgo:v=>movePlayerW(v==='1'),
 whot:v=>{let t=whoTeams().slice();const i=t.indexOf(v);if(i>=0){if(t.length>1)t.splice(i,1)}else t.push(v);WHO.teams=t;whoSave();render(true)},
 whosz:v=>{WHO.size=v;whoSave();render(true)},
 whoopen:v=>{W.phMsg='';W.phDel=null;openWho(v)},whodel:v=>{W.phDel=v;openWho(v)},whodelno:v=>{W.phDel=null;openWho(v)},
 whodelgo:v=>{const x=kid(v);W.phDel=null;photoSet(x.tid,x.num,null);openWho(v);if(S.tab==='who')render(true);toast('Fotka odebrána.')},
 whokid:v=>{const x=kid(v);if(S.teamId!==x.tid){S.teamId=x.tid;ls.set('u7-team',x.tid)}openKid(x.num)},
 stplan:async v=>{const list=clone(staffList()),c=list.find(x=>x.id===v);if(!c)return;c.plan=!c.plan;if(!c.plan)delete c.plan;staffSave(list);if(!W.fb||W.role!=='admin')return;if(W.pins==null)await loadPins();const u={};personalCodes(v).forEach(k=>u[k+'/plan']=c.plan?true:null);if(Object.keys(u).length){try{await W.fb.db.ref('pinmap').update(u);await loadPins()}catch(e){toast('Oprávnění se nepodařilo uložit do kódů.')}}toast(c.name+(c.plan?' teď může plánovat tréninky.':' už nemůže plánovat tréninky.'))},
 stteam:(v,el)=>{const list=clone(staffList()),c=list.find(x=>x.id===v),t=el.dataset.t;if(!c)return;c.teams=c.teams||[];const i=c.teams.indexOf(t);if(i>=0)c.teams.splice(i,1);else c.teams.push(t);staffSave(list)},
 stdel:v=>{W.sdel=v;render(true)},stdelno:()=>{W.sdel=null;render(true)},stdelgo:v=>{W.sdel=null;if(W.role==='admin')dropPersonalPin(v,true);staffSave(clone(staffList()).filter(c=>c.id!==v));toast('Trenér odebrán.')},
 pinnew:v=>newPersonalPin(v),pinsend:v=>sendPin(v),pindrop:v=>{W.pdel=v;render(true)},pindropno:()=>{W.pdel=null;render(true)},pindropgo:v=>dropPersonalPin(v),
 lgload:()=>{W.logins=undefined;render(true);loadLogins()},vwload:()=>{W.views=null;render(true);loadViews()},lgmore:()=>{W.lgMore=true;render(true)}
});

applyTheme(true);syncLine();Store.start();
