// Számfestő – web version (iPhone Safari). Same data as the Unity game: kepek/<id>/adat.json + regiok.bin (gzip uint16).
"use strict";
const $ = s => document.querySelector(s);
// self-update: the same link always opens the newest version. verzio.txt (never cached) holds the build of the
// latest publish; if this file is older, reload once on a fresh URL so the phone fetches the new files
const BUILD = "1796319971";
fetch("verzio.txt?" + Date.now(), { cache: "no-store" }).then(r => r.ok ? r.text() : "").then(t => {
  t = t.trim(); if (!t || t === BUILD) return;
  try { if (sessionStorage.getItem("frissit_" + t)) return; sessionStorage.setItem("frissit_" + t, "1"); } catch (e) {}
  location.replace(location.pathname + "?v=" + t + location.hash);
}).catch(() => {});
// ------------------------------------------------------------ language (HU / EN)
// The game is written in Hungarian; in English every text that appears on screen (also later: toasts, sheets,
// version history) is swapped from this table by a watcher. Picture titles stay in their original language.
const NYELV = (() => { try { return localStorage.getItem("nyelv") === "en" ? "en" : "hu"; } catch (e) { return "hu"; } })();
const EN = {
  "Telefonos alkalmazás (Unity): Ajándékok és Barátok – barátkód, barát hozzáadása, barátkérések, kapott ajándék kibontása, festése és törlése, piros pötty az új ajándékra": "Phone app (Unity): Gifts and Friends – friend code, add friends, friend requests, unwrap, paint and delete received gifts, a red dot for new gifts",
  "Darabszám: az „i” gomb a Képtár és a Saját képek csempéjén megmutatja, hány kép van (Festés, Gépi festés, összesen)": "Picture count: the “i” button on the Gallery and My pictures tiles shows how many pictures there are (Painting, Machine painting, total)",
  "Javítás: az Ajándékok csempén nem látszik üres piros pötty, ha nincs új ajándék; a Saját képek darabszáma nem számolja bele a kapott ajándékokat": "Fix: no empty red dot on the Gifts tile when nothing new arrived; the My pictures count no longer includes received gifts",
  "Szebb Saját képek: az arcokat arcfelismerő keresi meg, és rajtuk a szem, a pupilla, a szemöldök, az orr és a száj kicsi arcon is külön mező marad; az embereken és állatokon (kéz, ujjak, mancs, állatarc) is több részlet marad; minden más a régi, bevált módon készül": "Nicer My pictures: a face finder locates faces, where eyes, pupils, brows, nose and mouth stay separate fields even on small faces; people and animals (hands, fingers, paws, animal faces) keep more detail too; everything else is made the old, proven way",
  "Apró javítások: a bombának saját hangja van (fanfár nélkül), a barátok és az ajándékok maguktól frissülnek, és szól, ha elfogadták a barátkérésed, a Boltban is van ▼ fül az érme mellett, a Képtár fülei széles képernyőn nem lógnak ki, ugyanaz a hang nem szól egyszerre többször": "Small fixes: the bomb has its own sound (no fanfare), friends and gifts refresh by themselves and tell you when a friend request is accepted, the ▼ next to the coins is in the Shop too, gallery tabs no longer run off wide screens, the same sound never plays many times at once",
  "Ajándékok és barátok: becenév és barátkód, barát hozzáadása kóddal, a Saját képek elküldhetők ajándékba („Ezt neked készítettem ❤️”), a címzettnél piros pötty és kibontható boríték, a kapott ajándékok törölhetők; a fotós képeken a kifestett mező tiszta, egyszínű (nem látszik át a fotó)": "Gifts and friends: nickname and friend code, add friends by code, send your own pictures as gifts (“I made this for you ❤️”), a red dot and an envelope to unwrap for the recipient, received gifts can be deleted; on photo pictures painted fields are clean, single colours (the photo no longer shows through)",
  "Kapott ajándékok": "Received gifts", "Barátok": "Friends", "🎁 Küldés": "🎁 Send", "Kinek küldöd?": "Who is it for?", "Ezt neked készítettem ❤️": "I made this for you ❤️",
  "🎁 Elküldöm": "🎁 Send it", "Mégse": "Cancel", "Küldés…": "Sending…", "Elküldve! 🎁": "Sent! 🎁", "Nem sikerült elküldeni. Próbáld újra.": "Couldn't send it. Please try again.",
  "Válaszd ki, kinek küldöd": "Choose who it's for", "A barátkódod – add meg a barátodnak": "Your friend code – give it to your friend",
  "+ Hozzáad": "+ Add", "Barátkérelmek": "Friend requests", "Barátaid": "Your friends", "Elküldött kérések": "Sent requests", "Igen": "Yes", "Nem": "No",
  "Elküldve, válaszra vár": "Sent, waiting for an answer", "✎ módosítás": "✎ change", "Mi legyen a beceneved?": "What should your nickname be?",
  "A barátaid ezt látják.": "Your friends see this.", "Kész": "Done", "Új becenév": "New nickname",
  "Barátkérés elküldve ✓": "Friend request sent ✓", "Barátok lettetek! 🎉": "You are friends now! 🎉", "Nincs ilyen kód": "No such code", "Ez a saját kódod 🙂": "That's your own code 🙂",
  "Még nincs barátod. Add meg valakinek a kódodat, vagy írd be az övét.": "No friends yet. Give someone your code, or type in theirs.",
  "Még nincs barátod. Az Ajándékok › Barátok fülön add hozzá a kódjával.": "No friends yet. Add them with their code under Gifts › Friends.",
  "Még nem kaptál ajándékot. Ha egy barátod küld egy képet, itt találod.": "No gifts yet. When a friend sends you a picture, you'll find it here.",
  "Koppints a kibontáshoz": "Tap to unwrap", "Koppints a letöltéshez": "Tap to download", "🎨 Festem!": "🎨 Paint it!",
  "🎁 Ajándékot kaptál!": "🎁 You got a gift!", "👋 Barátkérésed jött!": "👋 You have a friend request!",
  "A szerver most nem érhető el. Próbáld újra később.": "The server can't be reached now. Please try again later.", "A szerver most nem érhető el": "The server can't be reached now",
  "Az ajándékokhoz és a barátokhoz adj meg egy becenevet.": "Choose a nickname for gifts and friends.",
  "Segítségek: 💡 Segéd (1-ért bekapcsolja a kiemelést egy képen, a kép végéig; alapból nincs kiemelés) és 💣 Bomba (becsapódik, és ahol szétfröccsen, ott a mezők kiszíneződnek); a Boltban vehetők, az érme melletti ▼ fül mutatja, mennyi van; tesztidőszakban mindenki kap 3 segédet és 3 bombát": "Helpers: 💡 Helper (one turns on the highlight for a picture, until it's done; no highlight by default) and 💣 Bomb (it lands, and wherever it splashes the fields get coloured); buy them in the Shop, the ▼ next to the coins shows how many you have; everyone gets 3 helpers and 3 bombs during the test period",
  "Segítségek": "Helpers", "érméért": "for coins", "Segéd": "Helper", "Bomba": "Bomb", "Bolt › Segítségek": "Shop › Helpers",
  "1 segéd": "1 helper", "5 segéd": "5 helpers", "1 bomba": "1 bomb", "5 bomba": "5 bombs", "5 képhez": "for 5 pictures", "5 bombázáshoz": "for 5 bomb drops", "5 alkalomra": "for 5 uses",
  "Egy képen kiemeli a kiválasztott szín mezőit, a kép végéig": "Highlights the chosen colour's fields on one picture, until it's done",
  "Becsapódik, és ahol szétfröccsen, ott a mezők kiszíneződnek": "It lands, and wherever it splashes the fields get coloured",
  "Segéd ✓": "Helper ✓", "A segéd már be van kapcsolva ezen a képen": "The helper is already on for this picture",
  "Elfogyott a segéded. Újat a Boltban vásárolhatsz.": "You're out of helpers. You can buy more in the Shop.", "Elfogyott a bombád. Újat a Boltban vásárolhatsz.": "You're out of bombs. You can buy more in the Shop.",
  "Segéd bekapcsolva ezen a képen 💡": "Helper on for this picture 💡", "Koppints oda, ahová a bomba essen": "Tap where the bomb should land",
  "Hangjelzések javítva: rossz mezőnél mindig a jelzőhang szól (nem fest ki helyette egy szomszéd mezőt), minden gomb koppint, a hangok már az első érintésre szólnak": "Sound signals fixed: a wrong field always plays its warning (it no longer paints a neighbouring field instead), every button taps, sounds play from the very first touch",
  // picture titles
  "A citromos udvar": "The Lemon Courtyard",
  "A domboldali sikló": "The Hillside Funicular",
  "A felhők postása": "The Cloud Postman",
  "A felhők vándora": "Wanderer of the Clouds",
  "A fogyatkozás őre": "Guardian of the Eclipse",
  "A hegyek lámpásai": "Lanterns of the Mountains",
  "A holdbánya fényei": "Lights of the Moon Mine",
  "A holdfény hírnöke": "Herald of the Moonlight",
  "A híd őrzője": "Keeper of the Bridge",
  "A hó alatti ösvény": "The Path Under the Snow",
  "A jégbarlang sárkánya": "Dragon of the Ice Cave",
  "A kagyló ajándéka": "The Seashell's Gift",
  "A köd kardja": "Sword of the Mist",
  "A könyvek tornyai": "Towers of Books",
  "A lámpagyújtó sün": "The Lamplighter Hedgehog",
  "A láng őrzője": "Keeper of the Flame",
  "A naplemente kertje": "The Sunset Garden",
  "A nádas kis őre": "Little Guard of the Reeds",
  "A piros postabicikli": "The Red Post Bike",
  "A porcelánmacska": "The Porcelain Cat",
  "A sivatag hajnala": "Desert Dawn",
  "A sivatagi expressz": "The Desert Express",
  "A szilvalekvár titka": "The Secret of Plum Jam",
  "A szüreti pajta": "The Harvest Barn",
  "A város őrzője": "Guardian of the City",
  "Az elsüllyedt állomás": "The Sunken Station",
  "Az út vége": "The End of the Road",
  "Bálnák a mélyben": "Whales in the Deep",
  "Citromos csendélet": "Still Life with Lemons",
  "Csendélet hegedűvel": "Still Life with Violin",
  "Csipkebogyó dérben": "Rose Hips in Frost",
  "Dokkolás a gyűrűknél": "Docking at the Rings",
  "Dáliák kancsóban": "Dahlias in a Jug",
  "Déli fény a jégmezőn": "Southern Lights over the Ice Field",
  "Elefántok az itatónál": "Elephants at the Waterhole",
  "Eső a rózsakertben": "Rain in the Rose Garden",
  "Ezüst autó a viharban": "Silver Car in the Storm",
  "Fehér kaméliák": "White Camellias",
  "Folyóparti óváros": "Riverside Old Town",
  "Galaxis a tó fölött": "Galaxy over the Lake",
  "Gránátalma és füge": "Pomegranate and Fig",
  "Hajnal a gerincen": "Dawn on the Ridge",
  "Hajnal az üvegpalotánál": "Dawn at the Glass Palace",
  "Havas állomás": "Snowy Station",
  "Hidroplán a stégnél": "Seaplane at the Jetty",
  "Holdfényes kikötő": "Moonlit Harbour",
  "Homokvihar őre": "Guardian of the Sandstorm",
  "Híd a hegyek közt": "Bridge Between the Mountains",
  "Hó a pékség előtt": "Snow Outside the Bakery",
  "Jégmadár": "Kingfisher",
  "Kardinálispinty almafán": "Cardinal in an Apple Tree",
  "Kikötő hajnalban": "Harbour at Dawn",
  "Koi a juhar alatt": "Koi Under the Maple",
  "Kékharang-erdő": "Bluebell Wood",
  "Két vörös panda": "Two Red Pandas",
  "Köd a hegyi síneken": "Mist on the Mountain Rails",
  "Körhinta a hóban": "Carousel in the Snow",
  "Kövületek apálykor": "Fossils at Low Tide",
  "Lila fény a fjord fölött": "Purple Light over the Fjord",
  "Lépcsők a kék városban": "Stairs in the Blue Town",
  "Medvék az őszi pataknál": "Bears at the Autumn Stream",
  "Mentőrobot a gyűrűknél": "Rescue Robot at the Rings",
  "Méz a bükkösben": "Honey in the Beech Wood",
  "Mókus a ködben": "Squirrel in the Mist",
  "Naplementés kikötő": "Sunset Harbour",
  "Napvitorla a ködben": "Solar Sail in the Mist",
  "Napvitorlás a felhőváros fölött": "Solar Sailer over the Cloud City",
  "Orchideák az üvegházban": "Orchids in the Greenhouse",
  "Pingvinek a jéghegyeknél": "Penguins by the Icebergs",
  "Pipacsok a szélben": "Poppies in the Wind",
  "Piros sportautó": "Red Sports Car",
  "Sarki fény": "Northern Lights",
  "Smaragd kolibri": "Emerald Hummingbird",
  "Szárny a felhők fölött": "Wings Above the Clouds",
  "Sárkány a dagály felett": "Dragon over the High Tide",
  "Sárkány a romok közt": "Dragon Among the Ruins",
  "Tavaszi alpesi rét": "Spring Alpine Meadow",
  "Tavirózsák alkonya": "Water Lilies at Dusk",
  "Tengerparti világítótorony": "Seaside Lighthouse",
  "Terepjáró az őszi úton": "Off-Roader on the Autumn Road",
  "Tetők az esőben": "Rooftops in the Rain",
  "Téli erdő": "Winter Forest",
  "Téli házikó": "Winter Cottage",
  "Téli lampionvásár": "Winter Lantern Fair",
  "Tóparti ház": "Lakeside House",
  "Tóparti ház (festmény)": "Lakeside House (painting)",
  "Vidrák a ködös parton": "Otters on the Misty Shore",
  "Vihar a viaduktnál": "Storm at the Viaduct",
  "Vihar a világítótoronynál": "Storm at the Lighthouse",
  "Viharhős": "Storm Hero",
  "Világítótorony": "Lighthouse",
  "Virágcsokor": "Bouquet",
  "Vörös alkony": "Red Dusk",
  "Árapály a korallkertben": "Tide in the Coral Garden",
  "Éjféli villamos": "Midnight Tram",
  "Éjszakai teázókocsi": "Night Tea Cart",
  "Őszi vásár": "Autumn Fair",
  "Őzike és nyuszi a forrásnál": "Fawn and Bunny at the Spring",
  "Űrállomás": "Space Station",
  "Fűvön a kutyusával": "On the Grass with Her Puppy",
  "Ketten a kutyussal": "The Two of Us with the Puppy",
  "Vörös hajú portré": "Red-Haired Portrait",
  "Nyelvválasztó a főmenüben (magyar / angol), új érme a számlálóban": "Language selector in the main menu (Hungarian / English), new coin in the counter",
  "Színekre bontva, avagy a számok története": "Colours Unfolded, or the Story of Numbers",
  "Színekre bontva": "Colours Unfolded",
  "Képtár": "Gallery", "Saját képek": "My pictures", "Ajándékok": "Gifts", "Bolt": "Shop",
  "⚙ Beállítások": "⚙ Settings", "Beállítások": "Settings", "🕘 Verziótörténet ·": "🕘 Version history ·", "Verziótörténet": "Version history",
  "Festékérme": "Paint coin", "Festékérmék": "Paint coins", "Betöltés…": "Loading…", "Mentés…": "Saving…", "Nyitás…": "Opening…",
  "Vissza": "Back", "Vissza a menübe": "Back to menu", "Vissza a képtárba": "Back to gallery", "Bezárás": "Close",
  "Kép adatai": "Picture details", "Kész kép megnézése": "View finished picture", "Információ": "Information", "Információ az érmékről": "About coins",
  // categories
  "Mind": "All", "Festmények": "Paintings", "Mesék": "Fairy tales", "Űr": "Space", "Hősök": "Heroes", "Járművek": "Vehicles", "Állatok": "Animals",
  "Virágok": "Flowers", "Tájak": "Landscapes", "Városok": "Cities", "Ünnepek": "Holidays", "Csendéletek": "Still lifes", "Mandalák": "Mandalas",
  "Meglepetés": "Surprise", " Meglepetés": " Surprise", "🎁 Meglepetés": "🎁 Surprise",
  // cards and info
  "Új": "New", "Kész ✓": "Done ✓", "Kész!": "Done!", "Kész! 🎉": "Done! 🎉", "Festés állása": "Progress", "Mezők száma": "Fields", "Színek száma": "Colours",
  "Ez a kép most nem tölthető be": "This picture can't be loaded right now", "Gratulálok, kész a kép! 🎉": "Congratulations, the picture is done! 🎉",
  "Válassz színt lent": "Pick a colour below",
  // settings
  "Számok mérete": "Number size", "Kicsi": "Small", "Közepes": "Medium", "Nagy": "Large",
  "Számok kontrasztja": "Number contrast", "Normál": "Normal", "Erős": "Strong",
  "Kifestendő mezők mintája": "Pattern of fields to paint", "Kockás": "Checkered", "Csíkos": "Striped", "Szürke": "Grey",
  "Kiemelés erőssége": "Highlight strength", "Halvány": "Soft", "Kész szín után a következő": "Next colour when one is done",
  "Hangok": "Sounds", "Be": "On", "Ki": "Off", "Fő hangerő": "Main volume", "Ecsethang": "Brush sound",
  "Jelzőhangok (rossz mező, kész szín, kész kép)": "Signal sounds (wrong field, colour done, picture done)", "Gombok hangja": "Button sound",
  "Haladás törlése (minden kép)": "Reset progress (all pictures)", "Biztosan? Koppints újra": "Sure? Tap again", "Törölve ✓": "Reset ✓",
  // own pictures
  "Saját kép": "My picture", "Válassz egy fotót, és festendő kép lesz belőle. A fotó a telefonodon marad.": "Pick a photo and it becomes a picture to paint. The photo stays on your phone.",
  "Fotó kiválasztása": "Choose a photo", "Másik fotó": "Another photo", "Átalakítás": "Convert", "Válaszd ki, milyen nehéz legyen.": "Choose how hard it should be.",
  "Könnyű": "Easy", "Nehéz": "Hard", "Színek keresése…": "Finding colours…", "Mezők kijelölése…": "Marking fields…", "Számok elhelyezése…": "Placing numbers…",
  "Kész! Festhető a Saját képek között.": "Done! You can paint it under My pictures.", "Ezt a képet nem sikerült átalakítani.": "This picture couldn't be converted.",
  "Törlés": "Delete",
  // surprise
  "Csak nektek. Írjátok be a közös jelszót.": "Just for you two. Type your shared password.", "Jelszó": "Password", "Megnyitás": "Open",
  "Ez nem a jó jelszó.": "That's not the right password.", "Írd be a jelszót.": "Type the password.", "rossz jelszó": "wrong password", "🔒 Lezárás": "🔒 Lock",
  "Itt nem nyitható meg. Használd a nyilvános (https) linket.": "It can't be opened here. Use the public (https) link.",
  // shop
  "🎉 Tesztidőszak: most minden kép ingyenes, nincs szükség érmére": "🎉 Test period: every picture is free now, no coins needed",
  "Prémium · 299 Ft/hó": "Premium · 299 Ft/month", "Minden kép, korlátlan saját kép, ajándékküldés és felhőmentés": "Every picture, unlimited own pictures, gift sending and cloud save",
  "soha nem járnak le": "never expire", "Könnyű kép 5 · Közepes 10 · Nehéz 15 érme": "Easy picture 5 · Medium 10 · Hard 15 coins",
  "Hamarosan! A vásárlás még nem érhető el.": "Coming soon! Purchases aren't available yet.",
  "Tasak": "Pouch", "Ládika": "Chest", "Rekesz": "Crate", "Hordó": "Barrel",
  "Mire jó a festékérme?": "What are paint coins for?", "A zárolt képek feloldására a Képtárban, és segítségek vásárlására a Boltban.": "To unlock locked pictures in the Gallery and to buy helpers in the Shop.",
  "Mennyibe kerül egy kép feloldása?": "How much does it cost to unlock a picture?", "Könnyű 5 · Közepes 10 · Nehéz 15 érme": "Easy 5 · Medium 10 · Hard 15 coins",
  "Lejárnak az érmék?": "Do coins expire?", "Soha. A megvásárolt érmék a tieid maradnak.": "Never. The coins you buy stay yours.",
  "Prémium (299 Ft/hó)": "Premium (299 Ft/month)", "Havi előfizetés: minden kép érmék nélkül is elérhető. Bármikor lemondható.": "Monthly subscription: every picture is available without coins. Cancel any time.",
  "Hogyan fizethetek?": "How can I pay?", "Az érmecsomagok egyszeri vásárlások, nem előfizetések. Telefonon az App Store-ban vagy a Google Playen, weben biztonságos bankkártyás fizetéssel.": "Coin packs are one-time purchases, not subscriptions. On phones through the App Store or Google Play, on the web with secure card payment.",
  // styles
  "Festés": "Painting", "Gépi festés": "Machine painting", "Színezés": "Colouring",
  // version history
  "Minden telefonra és tabletre igazított képernyők (iPhone, iPad, Samsung, Pixel és a többi): a menü, a Képtár, a Bolt és a Beállítások minden kijelzőn rendesen elfér; tableten 3 oszlopos Képtár": "Screens fitted to every phone and tablet (iPhone, iPad, Samsung, Pixel and more): the menu, Gallery, Shop and Settings fit every display; 3-column Gallery on tablets",
  "Új hangok (koppintás, rossz mező, kész szín, kész kép, érme, ajándék, üzenet); a hangerő iPhone-on is működik; a kártyák elsőre is a haladást mutatják; a főmenü és a Beállítások kisebb képernyőn is elfér": "New sounds (tap, wrong field, colour done, picture done, coin, gift, message); volume works on iPhone; cards show your progress right away; the menu and Settings fit smaller screens",
  "Kifestett mezők egyszínűek, a festmény árnyalatával (nincs több vegyes szín egy mezőn belül)": "Painted fields are one colour with the painting's shading (no more mixed colours inside a field)",
  "Hangok: ecsethang festéskor, tompa hang rossz mezőre, csengés ha egy szín vagy a kép kész, koppintás a gombokon; Hangok kapcsoló, külön hangerő-csúszkák (fő, ecset, jelzőhangok, gombok)": "Sounds: brush while painting, soft sound on a wrong field, chime when a colour or the picture is done, tap on buttons; Sounds switch, separate volume sliders (main, brush, signals, buttons)",
  "Apró javítások: nagyobb érmeszámláló és alsó gombok, görgethető verziótörténet, a Beállítások papírhátteret kapott, képtár-kártya javítás": "Small fixes: bigger coin counter and bottom buttons, scrollable version history, paper background in Settings, gallery card fix",
  "Tesztidőszak: minden kép ingyen feloldva": "Test period: every picture unlocked for free",
  "Saját képek külön oldalon, verziótörténet a főmenüben": "My pictures on their own page, version history in the main menu",
  "Új főmenü 4 festett képpel, Bolt (még fizetés nélkül)": "New main menu with 4 painted pictures, Shop (no payment yet)",
  "Saját képek: fotóból festendő kép a telefonon; a kártyákon a valódi haladás látszik": "My pictures: turn a photo into a picture to paint on your phone; cards show your real progress",
  "Meglepetés fül jelszóval; festés közben az eredeti festmény bukkan elő": "Password-protected Surprise tab; the original painting appears as you paint",
  "Olvashatóbb számok, kifesthetetlen apró mezők eltávolítva, kép- és info gomb a kártyákon": "More readable numbers, tiny unpaintable fields removed, picture and info buttons on cards",
  "Új név: Színekre bontva, avagy a számok története; új, festett kinézet": "New name: Colours Unfolded, or the Story of Numbers; new painted look",
  "A vonalas kifestők helyére festett képek kerülnek": "Painted pictures replace the line-art colouring pages",
  "Bővülő festett gyűjtemény, javított arcok és szemek": "Growing painted collection, improved faces and eyes",
  "Stílusok: Festés, Gépi festés, Színezés; a 100-as gyűjtemény első képei": "Styles: Painting, Machine painting, Colouring; first pictures of the 100-piece collection",
  "Nyilvános link; képnevek, szín- és mezőszám a képtárban": "Public link; picture names, colour and field counts in the gallery",
  "Az első festett képek": "The first painted pictures", "Az első változat: vonalas kifestők": "The first version: line-art colouring pages",
};
const EN_MINTA = [
  [/^(.+) ajándékot küldött$/, "$1 sent you a gift"], [/^(.+) elfogadta a barátkérésed 🎉$/, "$1 accepted your friend request 🎉"], [/^Becenév: (.*)$/, "Nickname: $1"], [/^(.+) küldte · „(.+)”$/, "From $1 · “$2”"],
  [/^Nincs elég festékérméd \((\d+) kell\)\. Festékérmét hamarosan a Boltban vásárolhatsz\.$/, "Not enough paint coins ($1 needed). You'll soon be able to buy them in the Shop."], [/^Megvásároltad: (\d+) segéd 💡$/, "Purchased: $1 helper(s) 💡"], [/^Megvásároltad: (\d+) bomba 💣$/, "Purchased: $1 bomb(s) 💣"],
  [/^(\d+) mező$/, "$1 fields"], [/^(\d+) szín$/, "$1 colours"], [/^Ez a (\d+)\. szín mezője$/, "This field is colour $1"],
  [/^Saját kép (\d+)$/, "My picture $1"], [/^Hiba a betöltésnél: (.*)$/, "Loading error: $1"],
  [/^Mezők összevonása… (.*)$/, "Merging fields… $1"], [/^Színek kiosztása… (.*)$/, "Assigning colours… $1"],
];
function forditT(t) {
  const k = t.trim(); if (!k) return null;
  let e = EN[k];
  if (e === undefined && k.endsWith(":") && EN[k.slice(0, -1).trim()] !== undefined) e = EN[k.slice(0, -1).trim()] + ":";
  if (e === undefined) for (const [re, r] of EN_MINTA) if (re.test(k)) { e = k.replace(re, r); break; }
  return e === undefined ? null : t.replace(k, e);
}
function forditFa(gy) {
  if (gy.nodeType === 3) { const u = forditT(gy.nodeValue); if (u !== null && u !== gy.nodeValue) gy.nodeValue = u; return; }
  if (gy.nodeType !== 1 || gy.tagName === "SCRIPT" || gy.tagName === "STYLE") return;
  for (const a of ["aria-label", "placeholder", "alt", "title"]) if (gy.hasAttribute(a)) { const u = forditT(gy.getAttribute(a)); if (u !== null) gy.setAttribute(a, u); }
  for (const c of gy.childNodes) forditFa(c);
}
if (NYELV === "en") {
  document.documentElement.lang = "en"; document.title = EN["Színekre bontva, avagy a számok története"];
  const indul = () => { forditFa(document.body);
    new MutationObserver(ms => { for (const m of ms) { if (m.type === "characterData") forditFa(m.target); else m.addedNodes.forEach(forditFa);
      if (m.type === "attributes") forditFa(m.target); } })
      .observe(document.body, { childList: true, subtree: true, characterData: true }); };
  const logo = () => document.querySelectorAll(".logo").forEach(l => { l.classList.add("szoveges"); l.innerHTML = "<b>Colours Unfolded,</b><i>or the Story of Numbers</i><span class=\"pottyok\"><span style=\"background:#c0735a\"></span><span style=\"background:#1f7a72\"></span><span style=\"background:#e0a94a\"></span></span>"; });
  const kezd = () => { indul(); logo(); }; if (document.body) kezd(); else document.addEventListener("DOMContentLoaded", kezd);
}
function nyelvValt(ny) { try { localStorage.setItem("nyelv", ny); } catch (e) {} location.reload(); }
const KATEGORIAK = ["Mind", "Mesék", "Űr", "Hősök", "Járművek", "Állatok", "Virágok", "Tájak", "Városok", "Ünnepek", "Csendéletek", "Mandalák"];

// ------------------------------------------------------------ settings (saved on the phone)
const B = {
  get(k, d) { try { const v = localStorage.getItem("b_" + k); return v == null ? d : +v; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem("b_" + k, v); } catch (e) {} },
};
const beallitasok = [
  ["szammeret", "Számok mérete", ["Kicsi", "Közepes", "Nagy"], 1],
  ["kontraszt", "Számok kontrasztja", ["Normál", "Erős"], 0],
  ["minta", "Kifestendő mezők mintája", ["Kockás", "Csíkos", "Szürke"], 0],
  ["erosseg", "Kiemelés erőssége", ["Halvány", "Erős"], 0],
  ["autoszin", "Kész szín után a következő", ["Be", "Ki"], 0],
  ["hang", "Hangok", ["Be", "Ki"], 0],
];
// sounds (Codex's CC0 pack): brush on a painted field, chime when the picture is done, soft tap on buttons
// played through Web Audio: iPhone Safari ignores the volume of <audio> elements, a gain node works everywhere
const HANG_NEVEK = ["ecset_1", "ecset_2", "ecset_3", "rossz_mezo", "szin_kesz", "kep_kesz", "gomb", "erme", "ajandek", "uzenet", "bomba"];
const HANGOK = {}; let hangCtx = null;
function hangIndit() {
  if (hangCtx) { if (hangCtx.state !== "running") hangCtx.resume().catch(() => {}); return; }
  try { hangCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
  HANG_NEVEK.forEach(n => fetch(`hangok/${n}.wav?v=7`).then(r => r.arrayBuffer())
    .then(b => new Promise((ok, hiba) => hangCtx.decodeAudioData(b, ok, hiba))).then(buf => { HANGOK[n] = buf; }).catch(() => {}));
}
hangIndit();   // load and decode right away, so the very first tap already has its sound (the context starts on the first touch)
["pointerdown", "touchend", "keydown"].forEach(e => document.addEventListener(e, hangIndit, { capture: true, passive: true }));
hang.utolso = {};
function hang(n, hangero = .7) {
  if (B.get("hang", 0) !== 0) return;
  hangIndit(); if (!hangCtx || !HANGOK[n]) return;
  const kat = n.startsWith("ecset") ? "h_ecset" : n === "gomb" ? "h_gomb" : "h_jelzes";
  const most = performance.now(), kulcs = n.startsWith("ecset") ? "ecset" : n; if (most - (hang.utolso[kulcs] || 0) < 70) return; hang.utolso[kulcs] = most;   // never stack the same sound (e.g. many fields at once)
  const v = Math.min(1, hangero * B.get("hangero", 70) / 70 * B.get(kat, 100) / 100); if (v <= 0) return;   // 70 % = the original level
  try { const f = hangCtx.createBufferSource(), g = hangCtx.createGain(); f.buffer = HANGOK[n]; g.gain.value = v; f.connect(g).connect(hangCtx.destination); f.start(); } catch (e) {}
}
const szamKuszob = () => [20, 15, 11][B.get("szammeret", 1)];   // a number shows only once it is comfortably readable
const szamSzorzo = () => [.85, 1, 1.25][B.get("szammeret", 1)];

// ------------------------------------------------------------ screens
function mutat(id) { document.querySelectorAll(".kepernyo").forEach(e => e.classList.toggle("lat", e.id === id));
  if (id !== "festo") festo.leall(); if (id === "kepter") kepterRajzol(); if (id === "sajat") sajatOldal(); if (id === "beall") beallRajzol(); if (id === "ajandek") ajandekOldal(); if (id === "menu") ajandekPottyFrissit();
  if (id === "kepter" || id === "sajat" || id === "ajandek") $("#festo .vissza").dataset.ugras = id; }
document.addEventListener("click", e => { const b = e.target.closest("[data-ugras]"); if (b) mutat(b.dataset.ugras); });
document.querySelectorAll(".lenyit").forEach(g => g.onclick = e => {   // ▼ next to any coin counter: helpers and bombs
  e.stopPropagation(); const l = $("#keszletLap"), r = g.closest(".erme-szaml").getBoundingClientRect();
  l.style.top = r.bottom + 8 + "px"; l.style.right = Math.max(8, innerWidth - r.right) + "px"; l.hidden = !l.hidden; hang("gomb", .5); });
document.addEventListener("click", e => { if (!e.target.closest("#keszletLap, .lenyit")) $("#keszletLap").hidden = true; });
// hidden admin panel for testing: 5 quick taps on a coin picture
let adminKop = [];
document.addEventListener("click", e => { if (!e.target.closest(".erme-szaml img")) return; const t = performance.now();
  adminKop = adminKop.filter(x => t - x < 2000); adminKop.push(t); if (adminKop.length >= 5) { adminKop = []; adminPanel(); } });
function adminPanel() {
  const f = document.createElement("div"); f.className = "fatyol2";
  const gomb = (felirat, mit) => `<button class="gomb k-masod adm" data-m="${mit}">${felirat}</button>`;
  f.innerHTML = `<div class="infolap"><h3>Admin (teszt)</h3><div class="adm-sorok">
    <div class="s"><span>Festékérme</span><b class="ermeSzam"></b></div>${gomb("+10 érme", "erme:10")}${gomb("+100 érme", "erme:100")}
    <div class="s"><span>💡 Segéd</span><b class="dbSeged"></b></div>${gomb("+5 segéd", "seged:5")}
    <div class="s"><span>💣 Bomba</span><b class="dbBomba"></b></div>${gomb("+5 bomba", "bomba:5")}${gomb("+50 bomba", "bomba:50")}
    ${gomb("Nullázás", "null")}${gomb("Segédek ki", "segedki")}</div>
    <button class="gomb k-masod">Bezárás</button></div>`;
  f.onclick = e => {
    const b = e.target.closest(".adm");
    if (b) { const m = b.dataset.m;
      if (m === "null") { for (const k of ["erme", "seged", "bomba"]) KESZLET.add(k, -KESZLET.get(k)); }
      else if (m === "segedki") { try { Object.keys(localStorage).filter(k => k.startsWith("seged_")).forEach(k => localStorage.removeItem(k)); } catch (e2) {} uzen("Segéd kikapcsolva minden képen"); }
      else { const [k, d] = m.split(":"); KESZLET.add(k, +d); }
      hang("erme", .6); return; }
    if (e.target === f || e.target.closest(".gomb")) f.remove();
  };
  document.body.appendChild(f); keszletFrissit();
}
$("#keszletBolt").onclick = () => { $("#keszletLap").hidden = true; mutat("bolt"); setTimeout(() => { const c = $("#segitsegCim"); if (c) c.scrollIntoView({ behavior: "smooth", block: "start" }); }, 50); };
document.querySelectorAll(".segitseg").forEach(b => b.onclick = () => {
  const ar = +b.dataset.ar, db = +b.dataset.db, f = b.dataset.fajta;
  if (KESZLET.get("erme") < ar) { uzen(`Nincs elég festékérméd (${ar} kell). Festékérmét hamarosan a Boltban vásárolhatsz.`); return; }
  KESZLET.add("erme", -ar); KESZLET.add(f, db); hang("erme", .7); uzen(f === "seged" ? `Megvásároltad: ${db} segéd 💡` : `Megvásároltad: ${db} bomba 💣`);
});
setTimeout(keszletFrissit);   // after the inventory below is defined
// tab rows: drag sideways with the mouse too (fingers can already swipe)
document.querySelectorAll(".fulek").forEach(sor => {
  let le = null;
  sor.addEventListener("pointerdown", e => { if (e.pointerType === "mouse") le = { x: e.clientX, s: sor.scrollLeft, mozgott: false }; });
  addEventListener("pointermove", e => { if (!le) return; const d = e.clientX - le.x; if (Math.abs(d) > 4) le.mozgott = true; sor.scrollLeft = le.s - d; });
  addEventListener("pointerup", () => { if (le && le.mozgott) sor.addEventListener("click", e => { e.stopPropagation(); e.preventDefault(); }, { capture: true, once: true }); le = null; });
});
document.querySelectorAll(".nyelv button").forEach(b => { b.classList.toggle("be", b.dataset.ny === NYELV); b.onclick = () => { if (b.dataset.ny !== NYELV) nyelvValt(b.dataset.ny); }; });
document.addEventListener("click", e => { if (e.target.closest(".csempe, .also-gomb, .vissza, .csomag, .premium, .kisgomb, .tip, .ful, .gomb, .kartya, #paletta .kor, .nyelv button, #beall .sor button, .fatyol2 button")) hang("gomb", .5); });
// ---- inventory: paint coins, helpers (💡) and bombs (💣), kept on the device for now (the server comes later)
const KESZLET = {
  get(k) { try { return +(localStorage.getItem("k_" + k) || 0); } catch (e) { return 0; } },
  add(k, d) { try { localStorage.setItem("k_" + k, Math.max(0, this.get(k) + d)); } catch (e) {} keszletFrissit(); },
};
try { if (!localStorage.getItem("k_ajandek")) { localStorage.setItem("k_ajandek", "1"); localStorage.setItem("k_seged", "3"); localStorage.setItem("k_bomba", "3"); } } catch (e) {}   // test period gift
addEventListener("storage", e => { if (!e.key || e.key.startsWith("k_")) keszletFrissit(); });   // the other game open in another tab spent or got coins
function keszletFrissit() {
  document.querySelectorAll(".ermeSzam").forEach(e => { e.textContent = KESZLET.get("erme"); });
  document.querySelectorAll(".dbSeged").forEach(e => { e.textContent = KESZLET.get("seged"); });
  document.querySelectorAll(".dbBomba").forEach(e => { e.textContent = KESZLET.get("bomba"); });
}
function uzen(s) { const u = $("#uzenet"); u.textContent = s; u.classList.add("lat"); clearTimeout(uzen.t); uzen.t = setTimeout(() => u.classList.remove("lat"), 1600); }

let K = null;   // the open picture (shared with progress saving)
// ------------------------------------------------------------ progress
function haladas(id, db) {
  const k = new Uint8Array(db + 1);
  try { const s = localStorage.getItem("kep_" + id); if (s) { const b = atob(s); for (let r = 1; r <= db; r++) k[r] = (b.charCodeAt(r >> 3) >> (r & 7)) & 1; } } catch (e) {}
  return k;
}
function ment(id, kesz) {
  const n = (kesz.length >> 3) + 1, b = new Uint8Array(n);
  let db = 0, ossz = 0; for (let r = 1; r < kesz.length; r++) { const e = K && K.elo && K.elo[r]; if (!e) ossz++; if (kesz[r]) { b[r >> 3] |= 1 << (r & 7); if (!e) db++; } }
  let s = ""; for (const x of b) s += String.fromCharCode(x);
  try { localStorage.setItem("kep_" + id, btoa(s)); localStorage.setItem("kep_" + id + "_p", (db / Math.max(1, ossz)).toFixed(3)); } catch (e) {}
}
// storage key: a replaced picture (higher "verzio") gets a fresh key, so old progress is not applied to a new field map
const tarolo = kep => kep.id + ((kep.verzio || 1) > 1 ? "v" + kep.verzio : "");
const ELO = {};   // storage key -> blob URL of the progress preview
function eloDb() { return new Promise((ok, hiba) => { const r = indexedDB.open("elonezetek", 1);
  r.onupgradeneeded = () => r.result.createObjectStore("kepek"); r.onsuccess = () => ok(r.result); r.onerror = () => hiba(r.error); }); }
(async () => { try { const db = await eloDb(), st = db.transaction("kepek").objectStore("kepek");
  const kulcsok = await new Promise(ok => { const q = st.getAllKeys(); q.onsuccess = () => ok(q.result); q.onerror = () => ok([]); });
  const ertekek = await new Promise(ok => { const q = st.getAll(); q.onsuccess = () => ok(q.result); q.onerror = () => ok([]); });
  kulcsok.forEach((k, i) => { ELO[k] = URL.createObjectURL(ertekek[i]); }); } catch (e) {}
  eloBetoltve = true;
  if ($("#kepter").classList.contains("lat")) kepterRajzol();
  if ($("#sajat").classList.contains("lat")) sajatOldal(); })();
async function eloMent(tid, blob) {
  if (ELO[tid]) URL.revokeObjectURL(ELO[tid]); ELO[tid] = URL.createObjectURL(blob);
  try { const db = await eloDb(); db.transaction("kepek", "readwrite").objectStore("kepek").put(blob, tid); } catch (e) {}
  if ($("#kepter").classList.contains("lat")) kepterRajzol();   // the preview is ready a moment after leaving the painter
  if ($("#sajat").classList.contains("lat")) sajatOldal();
}
// pictures with progress but no saved preview yet (painted before previews existed, or on first open of the
// gallery): build the preview in the background from the saved progress, one picture at a time
let eloBetoltve = false, eloFut = false; const eloSor = [], eloProbalt = new Set();
function eloPotol(kep) {
  const tid = tarolo(kep); if (!eloBetoltve || ELO[tid] || eloProbalt.has(tid)) return;
  eloProbalt.add(tid); eloSor.push(kep); if (!eloFut) eloKovetkezo();
}
async function eloKovetkezo() { eloFut = true; while (eloSor.length) { try { await eloKeszit(eloSor.shift()); } catch (e) {} } eloFut = false; }
async function eloKeszit(kep) {
  const gz = async b => new Uint16Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());
  let a, reg;
  if (kep.mem) { a = kep.mem.adat; reg = await gz(kep.mem.regiok); }
  else { a = await (await fetch(`kepek/${kep.id}/adat.json`)).json(); reg = await gz(await (await fetch(`kepek/${kep.id}/regiok.bin`)).arrayBuffer()); }
  const W = a.w, H = a.h, R = a.regiok.length, tid = tarolo(kep), kesz = haladas(tid, R), elo = new Uint8Array(R + 1);
  for (const e of (a.elo || [])) elo[e] = 1;
  let ka = null;
  if (a.festmeny && !kep.sajat) {
    const i = await new Promise(ok => { const im = new Image(); im.onload = () => ok(im); im.onerror = () => ok(null); im.src = kep.url ? kep.url.kesz : `kepek/${kep.id}/kesz.jpg`; });
    if (i && i.naturalWidth === W && i.naturalHeight === H) { const c = document.createElement("canvas"); c.width = W; c.height = H; const cx = c.getContext("2d"); cx.drawImage(i, 0, 0); ka = cx.getImageData(0, 0, W, H).data; }
  }
  const pal = a.pal.map(h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]);
  const w = W >> 2, h = H >> 2, c = document.createElement("canvas"); c.width = w; c.height = h;
  const cx = c.getContext("2d"), img = cx.createImageData(w, h), d = img.data;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {   // same look as the preview saved when leaving the painter
    const p = (y * 4 + 2) * W + x * 4 + 2, r = reg[p], o = (y * w + x) * 4;
    if (r && kesz[r] && !elo[r]) {
      if (ka) { d[o] = ka[p * 4]; d[o + 1] = ka[p * 4 + 1]; d[o + 2] = ka[p * 4 + 2]; }
      else { const q = pal[a.regiok[r - 1][0] - 1]; d[o] = q[0]; d[o + 1] = q[1]; d[o + 2] = q[2]; }
    } else { d[o] = d[o + 1] = d[o + 2] = 255; }
    d[o + 3] = 255;
  }
  cx.putImageData(img, 0, 0);
  await new Promise(ok => c.toBlob(b => { if (b) eloMent(tid, b); ok(); }, "image/jpeg", .85));
}
const szazalekOf = id => { try { return +(localStorage.getItem("kep_" + id + "_p") || 0); } catch (e) { return 0; } };

// ------------------------------------------------------------ loading
let katalogus = [];
(async function indul() {
  const csik = $("#savCsik");
  try {
    csik.style.width = "30%";
    katalogus = await (await fetch("kepek/katalogus.json", { cache: "no-store" })).json();   // always the fresh list
    csik.style.width = "70%";
    await new Promise(r => setTimeout(r, 500));
    csik.style.width = "100%"; $("#savSzoveg").textContent = "Kész!";
    await new Promise(r => setTimeout(r, 400));
    mutat("menu");
  } catch (e) { $("#savSzoveg").textContent = "Hiba a betöltésnél: " + e.message; }
})();

// ------------------------------------------------------------ library
const STILUSOK = [["festett", "Festés"], ["gepi", "Gépi festés"], ["kifesto", "Színezés"]];
const stilusa = x => x.festmeny ? (x.stilus || "gepi") : "kifesto";
let aktKat = "Mind", aktTipus = "festett";   // two kinds: paintings (no black lines) and colouring pages (bold black lines)
function kepterRajzol() {
  // top level: the drawing styles (more can be added to STILUSOK)
  const tipus = $("#tipus"); tipus.innerHTML = "";
  for (const [t, nev] of STILUSOK) {
    if (!katalogus.some(x => stilusa(x) === t)) continue;
    const b = document.createElement("button"); b.className = "tip" + (t === aktTipus ? " be" : ""); b.textContent = nev;
    b.onclick = () => { aktTipus = t; aktKat = "Mind"; kepterRajzol(); }; tipus.appendChild(b);
  }
  const ebben = katalogus.filter(x => stilusa(x) === aktTipus);
  const fulek = $("#fulek"); fulek.innerHTML = "";
  for (const k of KATEGORIAK) {
    if (k !== "Mind" && !ebben.some(x => x.kat === k)) continue;
    const b = document.createElement("button"); b.className = "ful" + (k === aktKat ? " be" : ""); b.textContent = k;
    b.onclick = () => { aktKat = k; kepterRajzol(); }; fulek.appendChild(b);
  }
  if (MEG.van) {   // the private, password-locked surprise tab
    const b = document.createElement("button"); b.className = "ful meg" + (aktKat === MEGLEP ? " be" : "");
    b.textContent = (MEG.kulcs ? "🔓" : "🎁") + " Meglepetés"; b.onclick = () => { aktKat = MEGLEP; kepterRajzol(); }; fulek.appendChild(b);
  }
  const racs = $("#racs"); racs.innerHTML = "";
  if (aktKat === MEGLEP) return meglepetesRajzol(racs);
  if (aktKat === SAJAT) aktKat = "Mind";
  for (const kep of ebben) {
    if (aktKat !== "Mind" && kep.kat !== aktKat) continue;
    racs.appendChild(kartya(kep));
  }
}
function kartya(kep) {
    const p = szazalekOf(tarolo(kep)), d = document.createElement("div"); d.className = "kartya";
    // bottom-left: finished colour picture; bottom-right: info sheet (own picture and data on every card)
    const elo = p > 0 && ELO[tarolo(kep)];   // real progress: painted fields in colour, the rest white
    if (p > 0 && !elo) eloPotol(kep);
    d.innerHTML = `<div class="k"><img src="${elo || (kep.url ? kep.url.kicsi : `kepek/${kep.id}/kicsi.jpg`)}" loading="lazy"><div class="feher" style="opacity:${elo ? 0 : p > 0 ? (1 - p) * .92 : 1}"></div>` +
      `<img src="${kep.url ? kep.url.vonal : `kepek/${kep.id}/kicsi_vonal.png`}" loading="lazy" onerror="this.remove()"></div>` +
      `<div class="also"><button class="kisgomb kep${kep.festmeny ? "" : " ures"}" data-m="kep" aria-label="Kész kép megnézése"></button>` +
      `<div><p class="nev">${kep.cim || ""}</p><p class="all${p >= .999 ? " kesz" : ""}">${allapot(p)}</p></div>` +
      `<button class="kisgomb info" data-m="info" aria-label="Kép adatai"></button></div>`;
    d.onclick = e => { const m = e.target.closest("[data-m]"); if (!m) return festo.nyit(kep);
      e.stopPropagation(); if (m.dataset.m === "kep") teljesKep(kep); else infoLap(kep); };
    return d;
}
const allapot = p => p >= .999 ? "Kész ✓" : p > 0 ? Math.round(p * 100) + "%" : "Új";

// full-screen finished painting with the round back arrow
function teljesKep(kep) {
  const f = document.createElement("div"); f.className = "fedo";
  f.innerHTML = `<div class="fejlec"><button class="gomb vissza" aria-label="Vissza"></button><h2></h2><span></span></div>` +
    `<div class="teljes"><img src="${kep.url ? kep.url.kesz : `kepek/${kep.id}/kesz.jpg`}" alt=""></div>`;
  f.querySelector("h2").textContent = kep.cim || "";
  f.querySelector(".vissza").onclick = () => f.remove();
  document.body.appendChild(f);
}
// info sheet: name, progress, colours, fields
function infoLap(kep) {
  const p = szazalekOf(tarolo(kep)), f = document.createElement("div"); f.className = "fatyol2";
  f.innerHTML = `<div class="infolap"><h3></h3>` +
    `<div class="s"><span>Festés állása</span><b>${p >= .999 ? "Kész ✓" : Math.floor(p * 100) + "%"}</b></div>` +
    `<div class="s"><span>Színek száma</span><b>${kep.szin || "–"} szín</b></div>` +
    `<div class="s"><span>Mezők száma</span><b>${kep.mezo || "–"} mező</b></div>` +
    `<button class="gomb k-masod">Bezárás</button></div>`;
  f.querySelector("h3").textContent = kep.cim || "";
  f.onclick = e => { if (e.target === f || e.target.closest(".gomb")) f.remove(); };
  document.body.appendChild(f);
}

// ------------------------------------------------------------ surprise (Meglepetés): password-locked, encrypted pictures
// Files in meglepetes/ are AES-256-GCM encrypted; the key comes from the shared password (PBKDF2-SHA256).
// The password and the key are never stored: reloading the page or tapping "Lezárás" locks it again.
const MEGLEP = "Meglepetés";
const MEG = { van: false, so: null, kulcs: null, index: null };
fetch("meglepetes/so.json", { cache: "no-store" }).then(r => r.ok ? r.json() : null)
  .then(j => { if (j) { MEG.van = true; MEG.so = j; if ($("#kepter").classList.contains("lat")) kepterRajzol(); } }).catch(() => {});
const hexBajt = h => new Uint8Array(h.match(/../g).map(x => parseInt(x, 16)));
async function megFejt(buf) {
  const b = new Uint8Array(buf);
  return new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: b.slice(0, 12) }, MEG.kulcs, b.slice(12)));
}
async function megNyit(jelszo) {
  const alap = await crypto.subtle.importKey("raw", new TextEncoder().encode(jelszo), "PBKDF2", false, ["deriveKey"]);
  MEG.kulcs = await crypto.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt: hexBajt(MEG.so.so), iterations: MEG.so.korok },
    alap, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
  try { MEG.index = JSON.parse(new TextDecoder().decode(await megFejt(await (await fetch("meglepetes/index.bin", { cache: "no-store" })).arrayBuffer()))); }
  catch (e) { MEG.kulcs = null; throw new Error("rossz jelszó"); }
  for (const sz of MEG.index.szekciok) for (const kep of sz.kepek) {   // unpack each bundle: [len][header][parts]
    const b = await megFejt(await (await fetch("meglepetes/" + kep.fajl, { cache: "no-store" })).arrayBuffer());
    const fh = new DataView(b.buffer).getUint32(0, true), fej = JSON.parse(new TextDecoder().decode(b.slice(4, 4 + fh)));
    let o = 4 + fh; const r = {}; for (const [n, l] of fej) { r[n] = b.slice(o, o + l); o += l; }
    const url = (n, t) => URL.createObjectURL(new Blob([r[n]], { type: t }));
    kep.festmeny = true; kep.mem = { adat: JSON.parse(new TextDecoder().decode(r["adat.json"])), regiok: r["regiok.bin"].buffer };
    kep.url = { kesz: url("kesz.jpg", "image/jpeg"), kicsi: url("kicsi.jpg", "image/jpeg"), vonal: url("kicsi_vonal.png", "image/png") };
  }
}
function megZar() {
  if (MEG.index) for (const sz of MEG.index.szekciok) for (const k of sz.kepek) if (k.url) Object.values(k.url).forEach(u => URL.revokeObjectURL(u));
  MEG.kulcs = null; MEG.index = null; kepterRajzol();
}
function meglepetesRajzol(racs) {
  if (!MEG.kulcs) {
    const l = document.createElement("div"); l.className = "zar";
    l.innerHTML = `<div class="lakat">🔒</div><b>Meglepetés</b><p>Csak nektek. Írjátok be a közös jelszót.</p>` +
      `<input type="password" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Jelszó"><p class="hiba"></p><button class="gomb k-masod">Megnyitás</button>`;
    const inp = l.querySelector("input"), gomb = l.querySelector("button"), hiba = l.querySelector(".hiba");
    const probal = async () => {
      const jelszo = inp.value.trim();   // phone keyboards often add a space at the end
      if (!jelszo) { hiba.textContent = "Írd be a jelszót."; return; }
      if (!window.crypto || !crypto.subtle) { hiba.textContent = "Itt nem nyitható meg. Használd a nyilvános (https) linket."; return; }
      gomb.textContent = "Nyitás…"; gomb.disabled = true;
      try { await megNyit(jelszo); kepterRajzol(); }
      catch (e) { hiba.textContent = "Ez nem a jó jelszó."; gomb.textContent = "Megnyitás"; gomb.disabled = false; inp.select(); }
    };
    gomb.onclick = probal; inp.onkeydown = e => { if (e.key === "Enter") probal(); };
    inp.oninput = () => { hiba.textContent = ""; };
    racs.appendChild(l); return;
  }
  for (const sz of MEG.index.szekciok) {
    const h = document.createElement("div"); h.className = "szalagnev"; h.textContent = sz.nev; racs.appendChild(h);
    for (const kep of sz.kepek) racs.appendChild(kartya(kep));
  }
  const z = document.createElement("button"); z.className = "lezar"; z.textContent = "🔒 Lezárás"; z.onclick = megZar; racs.appendChild(z);
}

// ------------------------------------------------------------ own pictures (Saját kép): photo -> paint-by-number, on the phone
// The photo never leaves the device: it is converted here and kept in this browser's IndexedDB.
// Same steps as Eszkozok/kep_atalakito.py: crop 3:4, smooth, k-means colours (Lab), connected fields,
// merge fields under MIN px into the longest-border neighbour (MIN rises until the field count fits),
// number at each field's most inside point.
const SAJAT = "Saját képek";
const SAJ = { kepek: [] };
const SZINTEK_S = { konnyu: [18, 450, "Könnyű"], kozepes: [30, 900, "Közepes"], nehez: [44, 1500, "Nehéz"] };
const SW = 816, SH = 1088;

function sajatDb() {
  return new Promise((ok, hiba) => { const r = indexedDB.open("sajat_kepek", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("kepek", { keyPath: "id" });
    r.onsuccess = () => ok(r.result); r.onerror = () => hiba(r.error); });
}
async function sajatTolt() {
  try {
    const db = await sajatDb();
    const lista = await new Promise((ok, hiba) => { const t = db.transaction("kepek").objectStore("kepek").getAll(); t.onsuccess = () => ok(t.result); t.onerror = () => hiba(t.error); });
    SAJ.kepek = lista.filter(r => r.adat).sort((a, b) => a.ido - b.ido).map(sajatKep);   // photos made only for the jigsaw have no paint data
  } catch (e) { SAJ.kepek = []; }
}
function sajatKep(r) {
  const u = b => URL.createObjectURL(b);
  return { id: r.id, cim: r.cim, festmeny: true, szin: r.adat.pal.length, mezo: r.adat.regiok.length, sajat: true, kapott: !!r.kapott, kuldo: r.kuldo, uzenet: r.uzenet, ajId: r.ajId,
    mem: { adat: r.adat, regiok: r.regiok }, url: { kesz: u(r.kesz), kicsi: u(r.kicsi), vonal: u(r.vonal) } };
}
async function sajatMent(r) {
  const db = await sajatDb();
  await new Promise((ok, hiba) => { const t = db.transaction("kepek", "readwrite"); t.objectStore("kepek").put(r); t.oncomplete = ok; t.onerror = () => hiba(t.error); });
}
async function sajatTorol(id) {
  const db = await sajatDb();
  await new Promise(ok => { const t = db.transaction("kepek", "readwrite"); t.objectStore("kepek").delete(id); t.oncomplete = ok; t.onerror = ok; });
  try { localStorage.removeItem("kep_" + id); localStorage.removeItem("kep_" + id + "_p"); } catch (e) {}
  await sajatTolt(); sajatOldal();
}
sajatTolt();

// ------------------------------------------------------------ server: friends and gifts (Supabase, free tier)
// A player signs in anonymously (no email, no password) and gets a nickname + a friend code. Row Level Security on the
// server: everyone sees only themselves, their friends and the gifts they sent or received.
const SZERVER = { url: "https://vmkqhznhyydcnzskuduc.supabase.co", kulcs: "sb_publishable_3tMOpp2KuwTxzEkYBh1hag_efqpJJ1-" };
const SZ = {
  munkamenet() { try { return JSON.parse(localStorage.getItem("sz_munkamenet") || "null"); } catch (e) { return null; } },
  ment(d) { try { localStorage.setItem("sz_munkamenet", JSON.stringify({ t: d.access_token, r: d.refresh_token, lejar: d.expires_at || (Date.now() / 1000 + (d.expires_in || 3600)) })); } catch (e) {} },
  fej(t) { return { apikey: SZERVER.kulcs, "Content-Type": "application/json", ...(t ? { Authorization: "Bearer " + t } : {}) }; },
  async token() {
    const m = this.munkamenet();
    if (m && m.lejar > Date.now() / 1000 + 60) return m.t;
    if (m && m.r) { const r = await fetch(SZERVER.url + "/auth/v1/token?grant_type=refresh_token", { method: "POST", headers: this.fej(), body: JSON.stringify({ refresh_token: m.r }) });
      if (r.ok) { const d = await r.json(); this.ment(d); return d.access_token; } }
    const r = await fetch(SZERVER.url + "/auth/v1/signup", { method: "POST", headers: this.fej(), body: "{}" });
    if (!r.ok) throw new Error("A szerver most nem érhető el"); const d = await r.json(); this.ment(d); return d.access_token;
  },
  en() { const m = this.munkamenet(); if (!m) return null; try { return JSON.parse(atob(m.t.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))).sub; } catch (e) { return null; } },
  async kerd(ut, opt = {}) {
    const t = await this.token();
    const r = await fetch(SZERVER.url + "/rest/v1/" + ut, { ...opt, headers: { ...this.fej(t), ...(opt.headers || {}) } });
    if (!r.ok) throw new Error(await r.text()); const s = await r.text(); return s ? JSON.parse(s) : null;
  },
  rpc(nev, adat) { return this.kerd("rpc/" + nev, { method: "POST", body: JSON.stringify(adat) }); },
};
const avSzin = s => ["#c0506a", "#3a8fb0", "#e0a94a", "#5d9a5a", "#8a6bc0", "#d9733a"][[...(s || "?")].reduce((a, c) => a + c.charCodeAt(0), 0) % 6];
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const b64 = async x => { const b = x instanceof Blob ? new Uint8Array(await x.arrayBuffer()) : x instanceof ArrayBuffer ? new Uint8Array(x) : new Uint8Array(x.buffer, x.byteOffset, x.byteLength);
  let s = ""; for (let i = 0; i < b.length; i += 32768) s += String.fromCharCode(...b.subarray(i, i + 32768)); return btoa(s); };
const b64Bajt = s => { const t = atob(s), b = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) b[i] = t.charCodeAt(i); return b; };

// my profile: asks for a nickname the first time, returns the friend code
async function profil() {
  try { const k = localStorage.getItem("sz_kod"); if (k) return k; } catch (e) {}
  const nev = await kerdez("Mi legyen a beceneved?", "A barátaid ezt látják.", "pl. Sanyi");
  if (!nev) return null;
  const kod = await SZ.rpc("profil", { p_becenev: nev });
  try { localStorage.setItem("sz_kod", kod); localStorage.setItem("sz_nev", nev); } catch (e) {}
  return kod;
}
function kerdez(cim, szoveg, minta, alap = "") {
  return new Promise(ok => {
    const f = document.createElement("div"); f.className = "fatyol2";
    f.innerHTML = `<div class="infolap kuldlap"><h3>${esc(cim)}</h3><p class="bolt-p">${esc(szoveg)}</p><input maxlength="24" placeholder="${esc(minta)}" value="${esc(alap)}"><button class="gomb k-masod ok">Kész</button></div>`;
    const inp = f.querySelector("input"), vege = v => { f.remove(); ok(v); };
    f.querySelector(".ok").onclick = () => vege(inp.value.trim() || null);
    inp.onkeydown = e => { if (e.key === "Enter") vege(inp.value.trim() || null); };
    f.onclick = e => { if (e.target === f) vege(null); };
    document.body.appendChild(f); setTimeout(() => inp.focus(), 50);
  });
}

// ---- Ajándékok screen: received gifts | friends
let ajFul = "kapott";
document.querySelectorAll("#ajFulek .ful").forEach(b => b.onclick = () => { ajFul = b.dataset.f; document.querySelectorAll("#ajFulek .ful").forEach(x => x.classList.toggle("be", x === b)); ajandekOldal(); });
async function ajandekOldal(csendes) {
  const l = $("#ajLista"); if (!csendes) l.innerHTML = `<p class="aj-ures">Betöltés…</p>`;
  try {
    const kod = await profil(); if (!kod) { l.innerHTML = `<p class="aj-ures">Az ajándékokhoz és a barátokhoz adj meg egy becenevet.</p>`; mutat("menu"); return; }
    if (ajFul === "baratok") await baratokRajzol(l, kod); else await kapottRajzol(l);
  } catch (e) { if (!csendes) l.innerHTML = `<p class="aj-ures">A szerver most nem érhető el. Próbáld újra később.</p>`; }
  if (!csendes) ajandekPottyFrissit();
}
async function baratokLista() {
  const en = SZ.en();
  const sorok = await SZ.kerd("baratsag?select=id,kero,cel,elfogadva,k:jatekosok!baratsag_kero_fkey(becenev,kod),c:jatekosok!baratsag_cel_fkey(becenev,kod)&order=letrehozva.desc");
  return sorok.map(s => { const enKertem = s.kero === en, masik = enKertem ? s.c : s.k;
    return { id: s.id, masikId: enKertem ? s.cel : s.kero, nev: masik?.becenev || "?", kod: masik?.kod || "", elfogadva: s.elfogadva, bejovo: !enKertem && !s.elfogadva, kimeno: enKertem && !s.elfogadva }; });
}
async function baratokRajzol(l, kod) {
  const lista = await baratokLista(), nev = (() => { try { return localStorage.getItem("sz_nev") || ""; } catch (e) { return ""; } })();
  const sor = (b, gombok = "") => `<div class="barat"><span class="av" style="background:${avSzin(b.nev)}">${esc([...b.nev][0] || "?")}</span><span>${esc(b.nev)}${b.kimeno ? "<br><small>Elküldve, válaszra vár</small>" : ""}</span>${gombok}</div>`;
  const bejovo = lista.filter(b => b.bejovo), baratok = lista.filter(b => b.elfogadva), kimeno = lista.filter(b => b.kimeno);
  l.innerHTML = `<div class="aj-kod"><small>A barátkódod – add meg a barátodnak</small><b>${esc(kod)}</b><small>Becenév: ${esc(nev)} <button class="atnevez">✎ módosítás</button></small></div>
    <div class="aj-sor"><input id="baratKod" placeholder="Barát kódja, pl. ECSET-1234" autocapitalize="characters" autocomplete="off"><button id="baratHozzaad">+ Hozzáad</button></div>
    ${bejovo.length ? `<h4 class="aj-h">Barátkérelmek</h4>` + bejovo.map(b => sor(b, `<span class="gk"><button class="igen" data-id="${b.id}">Igen</button><button class="nem" data-id="${b.id}">Nem</button></span>`)).join("") : ""}
    <h4 class="aj-h">Barátaid</h4>${baratok.length ? baratok.map(b => sor(b)).join("") : `<p class="aj-ures">Még nincs barátod. Add meg valakinek a kódodat, vagy írd be az övét.</p>`}
    ${kimeno.length ? `<h4 class="aj-h">Elküldött kérések</h4>` + kimeno.map(b => sor(b)).join("") : ""}`;
  l.querySelector("#baratHozzaad").onclick = async () => {
    const k = l.querySelector("#baratKod").value.trim(); if (!k) return;
    const v = await SZ.rpc("barat_keres", { p_kod: k });
    uzen({ "elküldve": "Barátkérés elküldve ✓", "elfogadva": "Barátok lettetek! 🎉", "nincs ilyen kód": "Nincs ilyen kód", "ez a saját kódod": "Ez a saját kódod 🙂" }[v] || v);
    ajandekOldal();
  };
  l.querySelectorAll(".igen").forEach(b => b.onclick = async () => { await SZ.kerd("baratsag?id=eq." + b.dataset.id, { method: "PATCH", body: '{"elfogadva":true}' }); uzen("Barátok lettetek! 🎉"); ajandekOldal(); });
  l.querySelectorAll(".nem").forEach(b => b.onclick = async () => { await SZ.kerd("baratsag?id=eq." + b.dataset.id, { method: "DELETE" }); ajandekOldal(); });
  l.querySelector(".atnevez").onclick = async () => {
    const uj = await kerdez("Új becenév", "A barátaid ezt látják.", "pl. Sanyi", nev); if (!uj) return;
    await SZ.rpc("profil", { p_becenev: uj }); try { localStorage.setItem("sz_nev", uj); } catch (e) {} ajandekOldal();
  };
}
async function kapottRajzol(l) {
  const en = SZ.en();
  const lista = await SZ.kerd(`ajandekok?select=id,cim,uzenet,kibontva,letrehozva,k:jatekosok!ajandekok_kuldo_fkey(becenev)&cimzett=eq.${en}&adat->>kirako=is.null&order=letrehozva.desc`);
  l.innerHTML = ""; const racs = document.createElement("div"); racs.className = "aj-racs";
  const helyi = new Map(SAJ.kepek.filter(k => k.kapott).map(k => [k.ajId, k]));
  for (const a of lista) {
    const kep = helyi.get(a.id);
    const torlo = (hova, stilus) => { const t = document.createElement("button"); t.className = "torles"; t.textContent = "Törlés"; if (stilus) t.style.cssText = stilus;
      t.onclick = async e => { e.stopPropagation(); if (!t.dataset.k) { t.dataset.k = 1; t.textContent = "Biztos?"; return; }
        try { await SZ.kerd("ajandekok?id=eq." + a.id, { method: "DELETE" }); } catch (e2) {}
        if (kep) await sajatTorol(kep.id); uzen("Törölve ✓"); ajandekOldal(); };
      hova.appendChild(t); };
    if (kep && a.kibontva) { const k = kartya(kep); const s = document.createElement("p"); s.className = "all"; s.textContent = "🎁 " + (a.k?.becenev || ""); k.querySelector(".also div")?.appendChild(s); torlo(k); racs.appendChild(k); continue; }
    const b = document.createElement("button"); b.className = "boritekk";
    b.innerHTML = `<span class="bi">✉️</span><span><b>${esc(a.k?.becenev || "Valaki")} ajándékot küldött</b><small>${a.kibontva ? "Koppints a letöltéshez" : "Koppints a kibontáshoz"}</small></span>`;
    b.onclick = () => kibont(a, !a.kibontva); b.style.position = "relative";
    torlo(b, "top:50%;transform:translateY(-50%);right:10px");
    l.appendChild(b);
  }
  if (racs.children.length) l.appendChild(racs);
  if (!lista.length) l.innerHTML = `<p class="aj-ures">Még nem kaptál ajándékot. Ha egy barátod küld egy képet, itt találod.</p>`;
}
// open a gift: download it, the envelope opens, the picture slides out, then it's saved on the phone to paint
async function kibont(a, animacio) {
  uzen("Nyitás…");
  const [r] = await SZ.kerd(`ajandekok?select=id,cim,uzenet,adat,regiok,kesz,kicsi&id=eq.${a.id}`);
  const adat = r.adat, vonal = adat._vonal; delete adat._vonal;
  const blob = (s, t) => s ? new Blob([b64Bajt(s)], { type: t }) : null;
  const rek = { id: "a_" + r.id, ajId: r.id, cim: r.cim || "Ajándék", ido: Date.now(), kapott: true, kuldo: a.k?.becenev || "", uzenet: r.uzenet || "",
    adat, regiok: b64Bajt(r.regiok).buffer, kesz: blob(r.kesz, "image/jpeg"), kicsi: blob(r.kicsi, "image/jpeg"), vonal: blob(vonal, "image/png") };
  await sajatMent(rek); await sajatTolt();
  if (!a.kibontva) { try { await SZ.kerd("ajandekok?id=eq." + a.id, { method: "PATCH", body: '{"kibontva":true}' }); } catch (e) {} }
  const kep = SAJ.kepek.find(k => k.id === rek.id);
  if (!animacio) { ajandekOldal(); return; }
  const f = document.createElement("div"); f.className = "bontas";
  f.innerHTML = `<div class="bor"><div class="kep"><img src="${kep.url.kicsi}"></div><div class="elo"></div><div class="fedel"></div><span class="pecset">❤</span></div>
    <div class="szoveg">${esc(rek.kuldo)} küldte · „${esc(rek.cim)}”${rek.uzenet ? `<i>„${esc(rek.uzenet)}”</i>` : "<br><br>"}<button class="gomb k-masod">🎨 Festem!</button></div>`;
  document.body.appendChild(f); hang("ajandek", .7);
  const fed = f.querySelector(".fedel"), pe = f.querySelector(".pecset"), kp = f.querySelector(".kep"), sz = f.querySelector(".szoveg");
  pe.animate([{ transform: "translateX(-50%) scale(1)" }, { transform: "translateX(-50%) scale(1.25)" }, { transform: "translateX(-50%) scale(0)" }], { duration: 450, fill: "forwards" });
  fed.animate([{ transform: "rotateX(0)" }, { transform: "rotateX(180deg)" }], { duration: 600, delay: 350, fill: "forwards", easing: "ease-in-out" }).onfinish = () => {
    fed.style.zIndex = 1;
    kp.animate([{ transform: "translateY(0)" }, { transform: "translateY(-150px) scale(1.08)" }], { duration: 700, fill: "forwards", easing: "cubic-bezier(.2,.8,.3,1.1)" });
    sz.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500, delay: 500, fill: "forwards" });
  };
  sz.querySelector(".gomb").onclick = () => { f.remove(); festo.nyit(kep); };
  f.onclick = e => { if (e.target === f) { f.remove(); ajandekOldal(); } };
}
// send one of my pictures to a friend
async function kuldesLap(kep) {
  let lista;
  try { const kod = await profil(); if (!kod) return; lista = (await baratokLista()).filter(b => b.elfogadva); }
  catch (e) { uzen("A szerver most nem érhető el"); return; }
  const f = document.createElement("div"); f.className = "fatyol2";
  f.innerHTML = `<div class="infolap kuldlap"><h3>Kinek küldöd?</h3>` +
    (lista.length ? lista.map(b => `<div class="barat valaszthato" data-id="${b.masikId}"><span class="av" style="background:${avSzin(b.nev)}">${esc([...b.nev][0])}</span>${esc(b.nev)}</div>`).join("") +
      `<textarea maxlength="300">Ezt neked készítettem ❤️</textarea><button class="gomb k-masod kuld">🎁 Elküldöm</button>`
      : `<p class="bolt-p">Még nincs barátod. Az Ajándékok › Barátok fülön add hozzá a kódjával.</p>`) +
    `<button class="gomb k-masod bez">Mégse</button></div>`;
  let cel = null;
  f.querySelectorAll(".valaszthato").forEach(d => d.onclick = () => { cel = d.dataset.id; f.querySelectorAll(".valaszthato").forEach(x => x.classList.toggle("be", x === d)); });
  f.querySelector(".bez").onclick = () => f.remove(); f.onclick = e => { if (e.target === f) f.remove(); };
  const kb = f.querySelector(".kuld");
  if (kb) kb.onclick = async () => {
    if (!cel) { uzen("Válaszd ki, kinek küldöd"); return; }
    kb.disabled = true; kb.textContent = "Küldés…";
    try {
      const r = await new Promise(async (ok, hiba) => { const db = await sajatDb(); const t = db.transaction("kepek").objectStore("kepek").get(kep.id); t.onsuccess = () => ok(t.result); t.onerror = () => hiba(t.error); });
      const adat = { ...r.adat, _vonal: r.vonal ? await b64(r.vonal) : null };
      await SZ.kerd("ajandekok", { method: "POST", body: JSON.stringify({ kuldo: SZ.en(), cimzett: cel, cim: r.cim, uzenet: f.querySelector("textarea").value.trim(),
        adat, regiok: await b64(r.regiok), kesz: r.kesz ? await b64(r.kesz) : null, kicsi: r.kicsi ? await b64(r.kicsi) : null }) });
      f.remove(); hang("ajandek", .7); uzen("Elküldve! 🎁");
    } catch (e) { kb.disabled = false; kb.textContent = "🎁 Elküldöm"; uzen("Nem sikerült elküldeni. Próbáld újra."); }
  };
  document.body.appendChild(f);
}
// red dot on the Ajándékok tile: unopened gifts + friend requests; a sound and a note when something new arrives.
// Also notices when someone accepts my request. Checked every 20 s on the menu, every 6 s on the gifts screen,
// and right away when the player comes back to the game.
let ajAllapot = null;
async function ajandekPottyFrissit() {
  try { if (!localStorage.getItem("sz_kod")) return; } catch (e) { return; }
  try {
    const en = SZ.en(); if (!en) return;
    const [ajak, lista] = await Promise.all([SZ.kerd(`ajandekok?select=id,kibontva&cimzett=eq.${en}&adat->>kirako=is.null`), baratokLista()]);
    const bontatlan = ajak.filter(a => !a.kibontva).length, bejovo = lista.filter(b => b.bejovo).length;
    const db = bontatlan + bejovo, p = $("#ajandekPotty"); p.hidden = db === 0; p.textContent = db;
    const uj = { ajak: ajak.map(a => a.id + (a.kibontva ? "k" : "")).join(","), baratok: lista.map(b => b.id + (b.elfogadva ? "e" : "")).join(",") };
    const elozo = ajAllapot; ajAllapot = uj;
    if (!elozo) { try { const l = +(localStorage.getItem("sz_latott") || 0); if (db > l) { hang("uzenet", .7); uzen(bontatlan ? "🎁 Ajándékot kaptál!" : "👋 Barátkérésed jött!"); } } catch (e) {} }
    else {
      const regiAj = new Set(elozo.ajak.split(",")), regiB = new Set(elozo.baratok.split(","));
      const ujAj = ajak.some(a => !a.kibontva && !regiAj.has(String(a.id)));
      const ujKer = lista.some(b => b.bejovo && !regiB.has(String(b.id)));
      const elfogadott = lista.find(b => b.elfogadva && regiB.has(String(b.id)));   // was pending, now accepted
      if (ujAj) { hang("uzenet", .7); uzen("🎁 Ajándékot kaptál!"); }
      else if (ujKer) { hang("uzenet", .7); uzen("👋 Barátkérésed jött!"); }
      else if (elfogadott) { hang("uzenet", .7); uzen(`${elfogadott.nev} elfogadta a barátkérésed 🎉`); }
      if ((uj.ajak !== elozo.ajak || uj.baratok !== elozo.baratok) && $("#ajandek").classList.contains("lat") && !document.querySelector(".fatyol2, .bontas") && !($("#baratKod") && ($("#baratKod").value || document.activeElement === $("#baratKod")))) ajandekOldal(true);
    }
    try { localStorage.setItem("sz_latott", db); } catch (e) {}
  } catch (e) {}
}
setInterval(() => { if (document.hidden) return; if ($("#ajandek").classList.contains("lat")) ajandekPottyFrissit(); }, 6000);
setInterval(() => { if (!document.hidden && $("#menu").classList.contains("lat")) ajandekPottyFrissit(); }, 20000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) ajandekPottyFrissit(); });
setTimeout(ajandekPottyFrissit, 1500);

const pihen = () => new Promise(r => setTimeout(r, 0));
function labSzin(r, g, b) {
  const f = c => { c /= 255; return c > .04045 ? Math.pow((c + .055) / 1.055, 2.4) : c / 12.92; };
  const R = f(r), G = f(g), B = f(b);
  let x = (R * .4124 + G * .3576 + B * .1805) / .95047, y = R * .2126 + G * .7152 + B * .0722, z = (R * .0193 + G * .1192 + B * .9505) / 1.08883;
  const h = t => t > .008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116; x = h(x); y = h(y); z = h(z);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}

// face finder (TinyFaceDetector, loaded once from the CDN when a photo is converted); returns boxes, or null if unavailable
async function arcokKeres(vaszon) {
  try {
    const ALAP = "https://cdn.jsdelivr.net/npm/@vladmandic/face-api@1.7.13/";
    if (!window.faceapi) await new Promise((ok, hiba) => { const s = document.createElement("script"); s.src = ALAP + "dist/face-api.js"; s.onload = ok; s.onerror = hiba; document.head.appendChild(s); });
    if (!arcokKeres.kesz) { await faceapi.nets.tinyFaceDetector.loadFromUri(ALAP + "model/"); arcokKeres.kesz = true; }
    const talalat = await faceapi.detectAllFaces(vaszon, new faceapi.TinyFaceDetectorOptions({ inputSize: 608, scoreThreshold: .3 }));
    return talalat.map(d => d.box);
  } catch (e) { return null; }
}
// object finder (COCO-SSD, uses the face finder's TensorFlow): people and animals; returns boxes, or null if unavailable
const ELOLENYEK = new Set(["person", "cat", "dog", "bird", "horse", "sheep", "cow", "bear", "teddy bear", "elephant", "zebra", "giraffe"]);
async function targyKeres(vaszon) {
  try {
    if (!window.faceapi) return null;
    if (!window.tf) window.tf = faceapi.tf;
    if (!window.cocoSsd) await new Promise((ok, hiba) => { const s = document.createElement("script"); s.src = "https://cdn.jsdelivr.net/npm/@tensorflow-models/coco-ssd@2.2.3/dist/coco-ssd.min.js"; s.onload = ok; s.onerror = hiba; document.head.appendChild(s); });
    if (!targyKeres.modell) targyKeres.modell = await cocoSsd.load({ base: "lite_mobilenet_v2" });
    const t = await targyKeres.modell.detect(vaszon, 10, .35);
    return t.filter(d => ELOLENYEK.has(d.class)).map(d => ({ x: d.bbox[0], y: d.bbox[1], width: d.bbox[2], height: d.bbox[3] }));
  } catch (e) { return null; }
}
async function atalakit(fajl, szint, jelez) {
  const [K_SZ, MAXM] = SZINTEK_S[szint];
  const bm = await createImageBitmap(fajl);
  const cel = SW / SH; let sx = 0, sy = 0, sw = bm.width, sh = bm.height;
  if (sw / sh > cel) { sw = sh * cel; sx = (bm.width - sw) / 2; } else { sh = sw / cel; sy = (bm.height - sh) / 2; }
  const cv = document.createElement("canvas"); cv.width = SW; cv.height = SH; const cx = cv.getContext("2d");
  cx.drawImage(bm, sx, sy, sw, sh, 0, 0, SW, SH); const eles = cx.getImageData(0, 0, SW, SH).data;   // sharp copy for faces
  jelez("Arcok keresése…"); const arcDobozok = await arcokKeres(cv);   // real face finder (like a phone camera); null = not available
  const targyDobozok = await targyKeres(cv) || [];   // people and animals: hands, paws, animal faces get more detail
  cx.filter = "blur(1.2px)"; cx.drawImage(bm, sx, sy, sw, sh, 0, 0, SW, SH); cx.filter = "none";   // soft, painterly base
  const px = cx.getImageData(0, 0, SW, SH).data, N = SW * SH;
  const targy = new Uint8Array(N);
  for (const b of targyDobozok) for (let y = Math.max(0, b.y | 0); y <= Math.min(SH - 1, b.y + b.height | 0); y++) for (let x = Math.max(0, b.x | 0); x <= Math.min(SW - 1, b.x + b.width | 0); x++) targy[y * SW + x] = 1;
  // FACE RULE (Sanyi): everything as before, only faces get much more detail. Compact, face-sized skin-coloured blobs
  // get a face zone (plus a margin for eyes, brows, hairline). Inside it the photo is used sharp, speckle cleanup is off
  // and small fields (eye, pupil, brow, nostril, mouth) are kept instead of melting into the skin.
  const arc = new Uint8Array(N);
  if (arcDobozok) {   // the face finder's boxes, grown a little so brows, hairline and chin are inside
    for (const b of arcDobozok) { const mx = b.width * .2, my = b.height * .25;
      for (let y = Math.max(0, b.y - my | 0); y <= Math.min(SH - 1, b.y + b.height + my | 0); y++) for (let x = Math.max(0, b.x - mx | 0); x <= Math.min(SW - 1, b.x + b.width + mx | 0); x++) arc[y * SW + x] = 1; }
    for (let i = 0; i < N; i++) if (arc[i]) { px[i * 4] = eles[i * 4]; px[i * 4 + 1] = eles[i * 4 + 1]; px[i * 4 + 2] = eles[i * 4 + 2]; }
  } else { const bor = new Uint8Array(N);   // fallback without the face finder: compact skin-coloured blobs
    for (let i = 0; i < N; i++) { const r = eles[i * 4], g = eles[i * 4 + 1], b = eles[i * 4 + 2];
      const cb = 128 - .168736 * r - .331264 * g + .5 * b, cr = 128 + .5 * r - .418688 * g - .081312 * b, yy = .299 * r + .587 * g + .114 * b;
      bor[i] = cb >= 77 && cb <= 130 && cr >= 135 && cr <= 178 && yy > 45 ? 1 : 0; }
    const lbB = new Int32Array(N), verem = new Int32Array(N); let szam = 0;
    for (let s0 = 0; s0 < N; s0++) { if (!bor[s0] || lbB[s0]) continue; szam++; let t = 0, db = 0, x0 = SW, x1 = 0, y0 = SH, y1 = 0; verem[t++] = s0; lbB[s0] = szam;
      while (t) { const i = verem[--t], x = i % SW, y = (i / SW) | 0; db++; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
        for (const j of [x > 0 ? i - 1 : -1, x < SW - 1 ? i + 1 : -1, i - SW, i + SW]) if (j >= 0 && j < N && bor[j] && !lbB[j]) { lbB[j] = szam; verem[t++] = j; } }
      const w = x1 - x0 + 1, h = y1 - y0 + 1, tomor = db / (w * h), arany = w / h;
      if (db < 120 || db > N * .12 || tomor < .45 || arany < .45 || arany > 1.8) continue;   // only compact, face-sized skin blobs (not walls or roofs)
      const mx = Math.round(w / 3) + 6, my = Math.round(h / 3) + 6;
      for (let y = Math.max(0, y0 - my); y <= Math.min(SH - 1, y1 + my); y++) for (let x = Math.max(0, x0 - mx); x <= Math.min(SW - 1, x1 + mx); x++) arc[y * SW + x] = 1; }
    for (let i = 0; i < N; i++) if (arc[i]) { px[i * 4] = eles[i * 4]; px[i * 4 + 1] = eles[i * 4 + 1]; px[i * 4 + 2] = eles[i * 4 + 2]; }   // sharp inside faces
  }
  jelez("Színek keresése…"); await pihen();
  // k-means on a sample, in Lab
  const lab = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) { const l = labSzin(px[i * 4], px[i * 4 + 1], px[i * 4 + 2]); lab[i * 3] = l[0]; lab[i * 3 + 1] = l[1]; lab[i * 3 + 2] = l[2]; }
  const minta = []; for (let i = 0; i < 24000; i++) minta.push((Math.random() * N) | 0);
  const kp = new Float32Array(K_SZ * 3); { const e = minta[0]; kp.set(lab.subarray(e * 3, e * 3 + 3), 0); }
  for (let k = 1; k < K_SZ; k++) {   // k-means++
    let osszeg = 0; const d = minta.map(i => { let m = 1e9; for (let j = 0; j < k; j++) { const a = lab[i * 3] - kp[j * 3], b = lab[i * 3 + 1] - kp[j * 3 + 1], c = lab[i * 3 + 2] - kp[j * 3 + 2]; m = Math.min(m, a * a + b * b + c * c); } osszeg += m; return m; });
    let r = Math.random() * osszeg, v = 0; while (v < d.length - 1 && (r -= d[v]) > 0) v++;
    kp.set(lab.subarray(minta[v] * 3, minta[v] * 3 + 3), k * 3);
  }
  const legkozelebb = i => { let best = 0, m = 1e9; for (let j = 0; j < K_SZ; j++) { const a = lab[i * 3] - kp[j * 3], b = lab[i * 3 + 1] - kp[j * 3 + 1], c = lab[i * 3 + 2] - kp[j * 3 + 2], e = a * a + b * b + c * c; if (e < m) { m = e; best = j; } } return best; };
  for (let kor = 0; kor < 10; kor++) {
    const s = new Float64Array(K_SZ * 4);
    for (const i of minta) { const j = legkozelebb(i); s[j * 4] += lab[i * 3]; s[j * 4 + 1] += lab[i * 3 + 1]; s[j * 4 + 2] += lab[i * 3 + 2]; s[j * 4 + 3]++; }
    for (let j = 0; j < K_SZ; j++) if (s[j * 4 + 3]) { kp[j * 3] = s[j * 4] / s[j * 4 + 3]; kp[j * 3 + 1] = s[j * 4 + 1] / s[j * 4 + 3]; kp[j * 3 + 2] = s[j * 4 + 2] / s[j * 4 + 3]; }
  }
  let cl = new Uint8Array(N); for (let i = 0; i < N; i++) { cl[i] = legkozelebb(i); if ((i & 262143) === 0) { jelez("Színek kiosztása… " + Math.round(i * 100 / N) + "%"); await pihen(); } }
  // 3x3 majority, twice: removes single-pixel speckles
  for (let pass = 0; pass < 2; pass++) {
    const uj = cl.slice(), db = new Uint8Array(K_SZ);
    for (let y = 1; y < SH - 1; y++) for (let x = 1; x < SW - 1; x++) {
      const i = y * SW + x; let best = cl[i], bm2 = 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const c = cl[i + dy * SW + dx]; if (++db[c] > bm2) { bm2 = db[c]; best = c; } }
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) db[cl[i + dy * SW + dx]] = 0;
      uj[i] = arc[i] ? cl[i] : best;
    }
    cl = uj;
  }
  jelez("Mezők kijelölése…"); await pihen();
  // connected fields (4-neighbour) with union-find
  const lb = new Int32Array(N), szulo = [0];
  const gy = a => { while (szulo[a] !== a) { szulo[a] = szulo[szulo[a]]; a = szulo[a]; } return a; };
  for (let i = 0; i < N; i++) {
    const x = i % SW, bal = x > 0 && cl[i - 1] === cl[i] ? lb[i - 1] : 0, fel = i >= SW && cl[i - SW] === cl[i] ? lb[i - SW] : 0;
    if (bal && fel) { const a = gy(bal), b = gy(fel); lb[i] = Math.min(a, b); if (a !== b) szulo[Math.max(a, b)] = Math.min(a, b); }
    else if (bal || fel) lb[i] = bal || fel;
    else { lb[i] = szulo.length; szulo.push(szulo.length); }
  }
  let n = szulo.length - 1;
  for (let i = 0; i < N; i++) lb[i] = gy(lb[i]);
  // merge tiny fields; raise the minimum until the field count fits the difficulty
  let arcMezo = null, targyMezo = null; const mezoKl = new Int32Array(n + 1); for (let i = 0; i < N; i++) mezoKl[lb[i]] = cl[i];
  for (const MIN of [60, 90, 130, 180, 250, 350, 500, 700, 1000]) {
    for (let kor = 0; kor < 12; kor++) {
      const cnt = new Int32Array(n + 1); for (let i = 0; i < N; i++) cnt[lb[i]]++;
      const hatar = new Map();
      if (!arcMezo) { arcMezo = new Uint8Array(n + 1); targyMezo = new Uint8Array(n + 1); for (let i = 0; i < N; i++) { if (arc[i]) arcMezo[lb[i]] = 1; if (targy[i]) targyMezo[lb[i]] = 1; } }
      const minOf = a => arcMezo[a] ? Math.max(8, MIN * .1) : targyMezo[a] ? Math.max(14, MIN * .3) : MIN;   // faces most, people and animals more, background as before
      const add = (a, b) => { if (cnt[a] > 0 && cnt[a] < minOf(a)) { const k = a * 4194304 + b; hatar.set(k, (hatar.get(k) || 0) + 1); } };
      for (let i = 0; i < N; i++) { const a = lb[i];
        if (i % SW < SW - 1) { const b = lb[i + 1]; if (a !== b) { add(a, b); add(b, a); } }
        if (i < N - SW) { const b = lb[i + SW]; if (a !== b) { add(a, b); add(b, a); } } }
      if (!hatar.size) break;
      const legjobb = new Map();
      for (const [k, d] of hatar) { const a = Math.floor(k / 4194304), b = k % 4194304, l = legjobb.get(a);
        if (!l || d > l[1] || (d === l[1] && cnt[b] > cnt[l[0]])) legjobb.set(a, [b, d]); }
      const cel2 = new Int32Array(n + 1); for (let i = 0; i <= n; i++) cel2[i] = i;
      for (const [a, [b]] of [...legjobb].sort((p, q) => cnt[p[0]] - cnt[q[0]])) { if (cnt[b] < minOf(b) && cnt[b] <= cnt[a]) continue;
        if (targyMezo[a] && !arcMezo[a] && cnt[a] >= 12 && Math.hypot(kp[mezoKl[a] * 3] - kp[mezoKl[b] * 3], kp[mezoKl[a] * 3 + 1] - kp[mezoKl[b] * 3 + 1], kp[mezoKl[a] * 3 + 2] - kp[mezoKl[b] * 3 + 2]) > 20) continue;   // fingers, paws, whiskers, animal eyes: keep
        if (arcMezo[a] && cnt[a] >= 6 && Math.hypot(kp[mezoKl[a] * 3] - kp[mezoKl[b] * 3], kp[mezoKl[a] * 3 + 1] - kp[mezoKl[b] * 3 + 1], kp[mezoKl[a] * 3 + 2] - kp[mezoKl[b] * 3 + 2]) > 14) continue;   // eye, pupil, brow, mouth: keep
        cel2[a] = b; }
      for (let r = 0; r < 4; r++) for (let i = 0; i <= n; i++) cel2[i] = cel2[cel2[i]];
      for (let i = 0; i < N; i++) lb[i] = cel2[lb[i]];
      await pihen();
    }
    const meg = new Set(); for (let i = 0; i < N; i++) meg.add(lb[i]);
    jelez("Mezők összevonása… " + meg.size + " mező"); await pihen();
    if (meg.size <= MAXM) break;
  }
  // compact ids, field colour = majority colour cluster
  const uj = new Int32Array(n + 1); let R = 0; for (let i = 0; i < N; i++) if (!uj[lb[i]]) uj[lb[i]] = ++R;
  const ids = new Uint16Array(N); for (let i = 0; i < N; i++) ids[i] = uj[lb[i]];
  const szam = new Int32Array((R + 1) * K_SZ); for (let i = 0; i < N; i++) szam[ids[i] * K_SZ + cl[i]]++;
  const mezoSzin = new Int32Array(R + 1); for (let r = 1; r <= R; r++) { let b = 0; for (let j = 1; j < K_SZ; j++) if (szam[r * K_SZ + j] > szam[r * K_SZ + b]) b = j; mezoSzin[r] = b; }
  const hasznalt = [...new Set(mezoSzin.slice(1))].sort((a, b) => a - b), sors = new Map(hasznalt.map((c, i) => [c, i + 1]));
  const atl = new Float64Array(K_SZ * 4); for (let i = 0; i < N; i++) { const c = mezoSzin[ids[i]]; atl[c * 4] += px[i * 4]; atl[c * 4 + 1] += px[i * 4 + 1]; atl[c * 4 + 2] += px[i * 4 + 2]; atl[c * 4 + 3]++; }
  const hx = v => Math.round(v).toString(16).padStart(2, "0");
  const pal = hasznalt.map(c => "#" + hx(atl[c * 4] / atl[c * 4 + 3]) + hx(atl[c * 4 + 1] / atl[c * 4 + 3]) + hx(atl[c * 4 + 2] / atl[c * 4 + 3]));
  jelez("Számok elhelyezése…"); await pihen();
  // chamfer distance inside each field -> number position and size
  const d = new Float32Array(N);
  for (let i = 0; i < N; i++) { const x = i % SW, y = (i / SW) | 0, v = ids[i];
    d[i] = (x === 0 || y === 0 || x === SW - 1 || y === SH - 1 || ids[i - 1] !== v || ids[i + 1] !== v || ids[i - SW] !== v || ids[i + SW] !== v) ? 1 : 1e6; }
  for (let y = 1; y < SH; y++) for (let x = 1; x < SW - 1; x++) { const i = y * SW + x; if (d[i] > 1) d[i] = Math.min(d[i], d[i - 1] + 1, d[i - SW] + 1, d[i - SW - 1] + 1.414, d[i - SW + 1] + 1.414); }
  for (let y = SH - 2; y >= 0; y--) for (let x = SW - 2; x > 0; x--) { const i = y * SW + x; if (d[i] > 1) d[i] = Math.min(d[i], d[i + 1] + 1, d[i + SW] + 1, d[i + SW + 1] + 1.414, d[i + SW - 1] + 1.414); }
  const mely = new Float32Array(R + 1), hol = new Int32Array(R + 1); for (let i = 0; i < N; i++) if (d[i] > mely[ids[i]]) { mely[ids[i]] = d[i]; hol[ids[i]] = i; }
  const regiok = []; for (let r = 1; r <= R; r++) regiok.push([sors.get(mezoSzin[r]), hol[r] % SW, (hol[r] / SW) | 0, Math.round(Math.min(40, Math.max(7, mely[r] * 1.1)) * 10) / 10, 0]);
  // finished picture (the soft photo), thumbnails, field-border thumbnail
  jelez("Mentés…"); await pihen();
  const blob = (c, t, q) => new Promise(r => c.toBlob(r, t, q));
  const kesz = await blob(cv, "image/jpeg", .9);
  const kc = document.createElement("canvas"); kc.width = SW >> 2; kc.height = SH >> 2; kc.getContext("2d").drawImage(cv, 0, 0, kc.width, kc.height);
  const kicsi = await blob(kc, "image/jpeg", .85);
  const vc = document.createElement("canvas"); vc.width = SW; vc.height = SH; const vx = vc.getContext("2d"), vi = vx.createImageData(SW, SH);
  for (let i = 0; i < N; i++) if ((i % SW < SW - 1 && ids[i] !== ids[i + 1]) || (i < N - SW && ids[i] !== ids[i + SW])) { vi.data[i * 4] = 90; vi.data[i * 4 + 1] = 90; vi.data[i * 4 + 2] = 100; vi.data[i * 4 + 3] = 255; }
  vx.putImageData(vi, 0, 0); const vk = document.createElement("canvas"); vk.width = SW >> 2; vk.height = SH >> 2; vk.getContext("2d").drawImage(vc, 0, 0, vk.width, vk.height);
  const vonal = await blob(vk, "image/png");
  const gz = await new Response(new Blob([ids.buffer]).stream().pipeThrough(new CompressionStream("gzip"))).arrayBuffer();
  return { adat: { w: SW, h: SH, festmeny: 1, stilus: "festett", pal, regiok, elo: [] }, regiok: gz, kesz, kicsi, vonal };
}

function sajatRajzol(racs) {
  const uj = document.createElement("div"); uj.className = "zar";
  uj.innerHTML = `<div class="lakat">📷</div><b>Saját kép</b><p>Válassz egy fotót, és festendő kép lesz belőle. A fotó a telefonodon marad.</p>` +
    `<input type="file" accept="image/*" hidden><button class="gomb k-masod valaszt">Fotó kiválasztása</button>` +
    `<div class="szintek" hidden></div><button class="gomb k-masod indit" hidden>Átalakítás</button><p class="hiba"></p>`;
  const inp = uj.querySelector("input"), valaszt = uj.querySelector(".valaszt"), szintek = uj.querySelector(".szintek"),
        indit = uj.querySelector(".indit"), allas = uj.querySelector(".hiba");
  let fajl = null, szint = "kozepes";
  valaszt.onclick = () => inp.click();
  inp.onchange = () => { fajl = inp.files[0]; if (!fajl) return; valaszt.textContent = "Másik fotó"; szintek.hidden = false; indit.hidden = false; allas.textContent = "Válaszd ki, milyen nehéz legyen."; };
  // difficulty: pick one (it stays highlighted), then "Átalakítás" starts the conversion
  for (const [k, [, , nev]] of Object.entries(SZINTEK_S)) {
    const b = document.createElement("button"); b.className = "valasz" + (k === szint ? " be" : ""); b.textContent = nev;
    b.onclick = () => { szint = k; szintek.querySelectorAll(".valasz").forEach(x => x.classList.toggle("be", x === b)); };
    szintek.appendChild(b);
  }
  indit.onclick = async () => {
    if (!fajl) return;
    const gombok = [valaszt, indit, ...szintek.querySelectorAll("button")]; gombok.forEach(x => x.disabled = true);
    try {
      const e = await atalakit(fajl, szint, t => { allas.textContent = t; });
      const id = "s_" + Date.now().toString(36), cim = "Saját kép " + (SAJ.kepek.length + 1);
      e.adat.cim = cim; await sajatMent({ id, cim, ido: Date.now(), ...e });
      await sajatTolt(); sajatOldal(); uzen("Kész! Festhető a Saját képek között.");
    } catch (err) { allas.textContent = "Ezt a képet nem sikerült átalakítani."; gombok.forEach(x => x.disabled = false); }
  };
  racs.appendChild(uj);
  for (const kep of SAJ.kepek.filter(k => !k.kapott)) {   // received gifts live under Ajándékok
    const k = kartya(kep);
    const ag = document.createElement("button"); ag.className = "kuld-gomb"; ag.textContent = "🎁 Küldés";
    ag.onclick = e => { e.stopPropagation(); kuldesLap(kep); }; k.appendChild(ag);
    const t = document.createElement("button"); t.className = "torles"; t.textContent = "Törlés"; t.setAttribute("aria-label", kep.cim + " törlése");
    t.onclick = e => { e.stopPropagation(); if (t.dataset.k) sajatTorol(kep.id); else { t.dataset.k = 1; t.textContent = "Biztos?"; } };
    k.appendChild(t); racs.appendChild(k);
  }
}

// ------------------------------------------------------------ version history (one version per day, newest first;
// add the day's changes with their time, rounded to 10 minutes; small fixes go together into one line)
const VERZIOK = [
  ["v1.4", "2026.12.03.", [
    ["23:00", "Egységes betűméretek: a feliratok 3 méretet használnak (kis felirat, szöveg, cím), mindkét játékban ugyanúgy"],
    ["22:20", "A kirakóhoz készült saját fotók és ajándékok nem zavarják a festő listáit"],
    ["21:10", "A vásárlási és bolti szövegek átfogalmazva, pontosabban és udvariasabban; a képek címei a kártyán teljes szélességben, nem vágódnak le; a fejléc címének alsó betűszárai (g, j, y) is látszanak"],
    ["20:45", "Ha a festő és a kirakó két lapon egyszerre van nyitva, az érmék száma mindkettőben azonnal frissül"],
    ["20:30", "A darabszám-panel Bezárás gombja ráhúzva is látszik (zöld, mint a többi gomb)"],
    ["20:10", "Az érmeszámláló a lenyíló segítséglistával most minden képernyőn jobb fent látszik, mint a menüben; a haladás a kép alá került"],
    ["16:50", "Telefonos alkalmazás (Unity): Saját képek – fotó kiválasztása a galériából, átalakítás festendő képpé (Könnyű/Közepes/Nehéz, arcok részletesebben), festés, küldés ajándékba és törlés"],
  ]],
  ["v1.3", "2026.12.02.", [
    ["18:10", "Telefonos alkalmazás (Unity): Ajándékok és Barátok – barátkód, barát hozzáadása, barátkérések, kapott ajándék kibontása, festése és törlése, piros pötty az új ajándékra"],
    ["17:40", "Javítás: az Ajándékok csempén nem látszik üres piros pötty, ha nincs új ajándék; a Saját képek darabszáma nem számolja bele a kapott ajándékokat"],
  ]],
  ["v1.2", "2026.11.29.", [
    ["23:50", "Darabszám: az „i” gomb a Képtár és a Saját képek csempéjén megmutatja, hány kép van (Festés, Gépi festés, összesen)"],
    ["23:30", "Szebb Saját képek: az arcokat arcfelismerő keresi meg, és rajtuk a szem, a pupilla, a szemöldök, az orr és a száj kicsi arcon is külön mező marad; az embereken és állatokon (kéz, ujjak, mancs, állatarc) is több részlet marad; minden más a régi, bevált módon készül"],
    ["22:20", "Apró javítások: a bombának saját hangja van (fanfár nélkül), a barátok és az ajándékok maguktól frissülnek, és szól, ha elfogadták a barátkérésed, a Boltban is van ▼ fül az érme mellett, a Képtár fülei széles képernyőn nem lógnak ki, ugyanaz a hang nem szól egyszerre többször"],
    ["22:10", "Ajándékok és barátok: becenév és barátkód, barát hozzáadása kóddal, a Saját képek elküldhetők ajándékba („Ezt neked készítettem ❤️”), a címzettnél piros pötty és kibontható boríték, a kapott ajándékok törölhetők; a fotós képeken a kifestett mező tiszta, egyszínű (nem látszik át a fotó)"],
    ["21:20", "Segítségek: 💡 Segéd (1-ért bekapcsolja a kiemelést egy képen, a kép végéig; alapból nincs kiemelés) és 💣 Bomba (becsapódik, és ahol szétfröccsen, ott a mezők kiszíneződnek); a Boltban vehetők, az érme melletti ▼ fül mutatja, mennyi van; tesztidőszakban mindenki kap 3 segédet és 3 bombát"],
    ["20:50", "Hangjelzések javítva: rossz mezőnél mindig a jelzőhang szól (nem fest ki helyette egy szomszéd mezőt), minden gomb koppint, a hangok már az első érintésre szólnak"],
    ["15:20", "Nyelvválasztó a főmenüben (magyar / angol), új érme a számlálóban"],
    ["14:20", "Minden telefonra és tabletre igazított képernyők (iPhone, iPad, Samsung, Pixel és a többi): a menü, a Képtár, a Bolt és a Beállítások minden kijelzőn rendesen elfér; tableten 3 oszlopos Képtár"],
  ]],
  ["v1.1", "2026.11.28.", [
    ["13:20", "Új hangok (koppintás, rossz mező, kész szín, kész kép, érme, ajándék, üzenet); a hangerő iPhone-on is működik; a kártyák elsőre is a haladást mutatják; a főmenü és a Beállítások kisebb képernyőn is elfér"],
    ["12:30", "Kifestett mezők egyszínűek, a festmény árnyalatával (nincs több vegyes szín egy mezőn belül)"],
    ["12:10", "Hangok: ecsethang festéskor, tompa hang rossz mezőre, csengés ha egy szín vagy a kép kész, koppintás a gombokon; Hangok kapcsoló, külön hangerő-csúszkák (fő, ecset, jelzőhangok, gombok)"],
    ["12:00", "Apró javítások: nagyobb érmeszámláló és alsó gombok, görgethető verziótörténet, a Beállítások papírhátteret kapott, képtár-kártya javítás"],
    ["11:30", "Tesztidőszak: minden kép ingyen feloldva"],
    ["11:10", "Saját képek külön oldalon, verziótörténet a főmenüben"],
    ["11:00", "Új főmenü 4 festett képpel, Bolt (még fizetés nélkül)"],
    ["09:10", "Saját képek: fotóból festendő kép a telefonon; a kártyákon a valódi haladás látszik"],
    ["09:00", "Meglepetés fül jelszóval; festés közben az eredeti festmény bukkan elő"],
    ["08:40", "Olvashatóbb számok, kifesthetetlen apró mezők eltávolítva, kép- és info gomb a kártyákon"],
    ["07:50", "Új név: Színekre bontva, avagy a számok története; új, festett kinézet"],
    ["06:40", "A vonalas kifestők helyére festett képek kerülnek"],
    ["00:10", "Bővülő festett gyűjtemény, javított arcok és szemek"],
  ]],
  ["v1.0", "2026.11.27.", [
    ["13:00", "Stílusok: Festés, Gépi festés, Színezés; a 100-as gyűjtemény első képei"],
    ["12:20", "Nyilvános link; képnevek, szín- és mezőszám a képtárban"],
    ["05:40", "Az első festett képek"],
    ["00:00", "Az első változat: vonalas kifestők"],
  ]],
];
document.querySelectorAll(".verzioSzam").forEach(e => { e.textContent = VERZIOK[0][0]; });
$("#verzioGomb").onclick = () => {
  const f = document.createElement("div"); f.className = "fatyol2";
  f.innerHTML = `<div class="infolap"><h3>Verziótörténet</h3><div class="vgorgo">` +
    VERZIOK.map(([v, d, tetelek]) => `<div class="vnap"><b>${v}</b><span>${d}</span></div>` +
      tetelek.map(([t, m]) => `<div class="vtetel"><i>${t}</i><p>${m}</p></div>`).join("")).join("") +
    `</div><button class="gomb k-masod">Bezárás</button></div>`;
  f.onclick = e => { if (e.target === f || e.target.closest(".gomb")) f.remove(); };
  document.body.appendChild(f);
};

// ------------------------------------------------------------ main menu tiles
$("#menuSajat").onclick = () => mutat("sajat");
function sajatOldal() { const r = $("#sajatRacs"); r.innerHTML = ""; sajatRajzol(r); }

// ------------------------------------------------------------ shop (prototype: nothing is charged yet)
document.addEventListener("click", e => { if (e.target.closest(".hamarosan")) uzen("Hamarosan! A vásárlás még nem érhető el."); });
$("#boltInfo").onclick = () => {
  const f = document.createElement("div"); f.className = "fatyol2";
  f.innerHTML = `<div class="infolap"><h3>Információ</h3>` +
    `<div class="s"><span>Mire jó a festékérme?</span></div><p class="bolt-p">A zárolt képek feloldására a Képtárban, és segítségek vásárlására a Boltban.</p>` +
    `<div class="s"><span>Mennyibe kerül egy kép feloldása?</span></div><p class="bolt-p">Könnyű 5 · Közepes 10 · Nehéz 15 érme</p>` +
    `<div class="s"><span>Lejárnak az érmék?</span></div><p class="bolt-p">Soha. A megvásárolt érmék a tieid maradnak.</p>` +
    `<div class="s"><span>Hogyan fizethetek?</span></div><p class="bolt-p">Az érmecsomagok egyszeri vásárlások, nem előfizetések. Telefonon az App Store-ban vagy a Google Playen, weben biztonságos bankkártyás fizetéssel.</p>` +
    `<div class="s"><span>Prémium (299 Ft/hó)</span></div><p class="bolt-p">Havi előfizetés: minden kép érmék nélkül is elérhető. Bármikor lemondható.</p>` +
    `<button class="gomb k-masod">Bezárás</button></div>`;
  f.onclick = e => { if (e.target === f || e.target.closest(".gomb")) f.remove(); };
  document.body.appendChild(f);
};

// ------------------------------------------------------------ settings screen
function beallRajzol() {
  const l = $("#beallLista"); l.innerHTML = "";
  for (const [k, cim, opc, alap] of beallitasok) {
    const s = document.createElement("div"); s.className = "sor"; s.innerHTML = `<b>${cim}</b><div class="valaszto"></div>`;
    opc.forEach((o, i) => { const b = document.createElement("button"); b.textContent = o; b.className = B.get(k, alap) === i ? "be" : "";
      b.onclick = () => { B.set(k, i); beallRajzol(); }; s.lastChild.appendChild(b); });
    l.appendChild(s);
  }
  // volume sliders: main volume + one per sound group (each plays a sample when released)
  [["Fő hangerő", "hangero", 70, "kep_kesz"], ["Ecsethang", "h_ecset", 100, "ecset_1"],
   ["Jelzőhangok (rossz mező, kész szín, kész kép)", "h_jelzes", 100, "szin_kesz"], ["Gombok hangja", "h_gomb", 100, "gomb"]].forEach(([cim, k, alap, minta]) => {
    const s = document.createElement("div"); s.className = "sor";
    s.innerHTML = `<b>${cim}: <span>${B.get(k, alap)}%</span></b><input type="range" class="hangero" min="0" max="100" step="5" value="${B.get(k, alap)}">`;
    const r = s.querySelector("input");
    r.oninput = () => { B.set(k, +r.value); s.querySelector("span").textContent = r.value + "%"; };
    r.onchange = () => hang(minta, minta === "gomb" ? .5 : minta.startsWith("ecset") ? .3 : .7);
    l.appendChild(s);
  });
  const t = document.createElement("button"); t.className = "gomb torol"; t.textContent = "Haladás törlése (minden kép)";
  t.onclick = () => { if (t.dataset.k) { for (const x of katalogus) { localStorage.removeItem("kep_" + tarolo(x)); localStorage.removeItem("kep_" + tarolo(x) + "_p"); } t.textContent = "Törölve ✓"; }
    else { t.dataset.k = 1; t.textContent = "Biztosan? Koppints újra"; } };
  l.appendChild(t);
}

// ------------------------------------------------------------ coloring
const festo = (() => {
  const doboz = $("#vaszonDoboz"), cv = $("#vaszon"), ctx = cv.getContext("2d");
  let keszAdat = null, mezoFeny = null, kesz, valasztott = 0, maradek, fill, fillCtx, fillImg, over, overCtx, overImg, vonalKep = null, keszKep = null;
  let regKezd, regPix, bbox, hPix, hA, hB, hKezd, hLista;
  let skala = 1, minSk = 1, tx = 0, ty = 0, dpr = 1, rajzKell = true, fut = false;

  async function gunzip(buf) {
    const ds = new DecompressionStream("gzip");
    return new Uint16Array(await new Response(new Blob([buf]).stream().pipeThrough(ds)).arrayBuffer());
  }
  const kepTolt = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });

  async function nyit(kep) {
    try { await nyitBelso(kep); }
    catch (e) { uzen("Ez a kép most nem tölthető be"); mutat("kepter"); }
  }
  async function nyitBelso(kep) {
    mutat("festo"); $("#festoCim").textContent = kep.cim || ""; $("#szazalek").textContent = "…";
    let a, reg;
    if (kep.mem) { a = kep.mem.adat; reg = await gunzip(kep.mem.regiok); }   // unlocked surprise / own picture: already in memory
    else {
      const va = await fetch(`kepek/${kep.id}/adat.json`, { cache: "no-store" }); if (!va.ok) throw new Error("nincs");
      a = await va.json(); reg = await gunzip(await (await fetch(`kepek/${kep.id}/regiok.bin`)).arrayBuffer());
    }
    const W = a.w, H = a.h, R = a.regiok.length;
    K = { id: kep.id, W, H, R, reg, pal: a.pal, festmeny: !!a.festmeny, lapos: !!kep.sajat,   // own / gifted photos: flat colours, the photo never shows through
          szin: new Uint8Array(R + 1), lx: new Float32Array(R + 1), ly: new Float32Array(R + 1), ls: new Float32Array(R + 1) };
    a.regiok.forEach((r, i) => { K.szin[i + 1] = r[0]; K.lx[i + 1] = r[1]; K.ly[i + 1] = r[2]; K.ls[i + 1] = r[3]; });
    { const m = Array.from(K.ls.slice(1)).sort((x, y) => x - y); K.plafon = m.length ? m[m.length >> 2] * 2 : 40; }   // biggest number at most twice the usual small one
    // pixel lists and bounding boxes per field
    const db = new Uint32Array(R + 2); for (let i = 0; i < reg.length; i++) db[reg[i]]++;
    regKezd = new Uint32Array(R + 2); for (let r = 1; r <= R + 1; r++) regKezd[r] = regKezd[r - 1] + db[r - 1];
    const hely = regKezd.slice(); regPix = new Uint32Array(reg.length);
    bbox = new Int32Array((R + 1) * 4); for (let r = 0; r <= R; r++) { bbox[r * 4] = 1e9; bbox[r * 4 + 1] = 1e9; bbox[r * 4 + 2] = -1; bbox[r * 4 + 3] = -1; }
    for (let i = 0; i < reg.length; i++) { const r = reg[i]; regPix[hely[r]++] = i; const x = i % W, y = (i / W) | 0, o = r * 4;
      if (x < bbox[o]) bbox[o] = x; if (y < bbox[o + 1]) bbox[o + 1] = y; if (x > bbox[o + 2]) bbox[o + 2] = x; if (y > bbox[o + 3]) bbox[o + 3] = y; }
    kesz = haladas(tarolo(kep), R); K.tid = tarolo(kep); maradek = new Int32Array(a.pal.length + 1);
    K.elo = new Uint8Array(R + 1); for (const e of (a.elo || [])) { K.elo[e] = 1; kesz[e] = 1; }   // tiny details: painted from the start, not counted
    for (let r = 1; r <= R; r++) if (!kesz[r]) maradek[K.szin[r]]++;
    // paint layer
    fill = document.createElement("canvas"); fill.width = W; fill.height = H; fillCtx = fill.getContext("2d");
    fillImg = fillCtx.createImageData(W, H); fillImg.data.fill(255);
    K.rgb = a.pal.map(h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]);
    // paintings: load the finished painting first; a correctly painted field then reveals exactly that part of it
    vonalKep = null; over = null; keszKep = null; keszAdat = null; mezoFeny = null;
    if (K.festmeny) {
      keszKep = await kepTolt(kep.url ? kep.url.kesz : `kepek/${kep.id}/kesz.jpg`);
      if (keszKep && keszKep.naturalWidth === W && keszKep.naturalHeight === H) {
        const c = document.createElement("canvas"); c.width = W; c.height = H; const cx = c.getContext("2d"); cx.drawImage(keszKep, 0, 0);
        keszAdat = cx.getImageData(0, 0, W, H).data;
        // average brightness of the painting inside each field: painted fields keep the painting's light and brush
        // texture, but in the field's own palette colour (no blue-and-yellow mix inside one field)
        const ossz = new Float64Array(R + 1), db2 = new Uint32Array(R + 1);
        for (let i = 0; i < reg.length; i++) { const q = reg[i], o = i * 4; ossz[q] += .3 * keszAdat[o] + .59 * keszAdat[o + 1] + .11 * keszAdat[o + 2]; db2[q]++; }
        mezoFeny = new Float32Array(R + 1); for (let q = 1; q <= R; q++) mezoFeny[q] = db2[q] ? ossz[q] / db2[q] : 128;
      }
    }
    for (let r = 1; r <= R; r++) if (kesz[r]) festRegio(r, false);
    fillCtx.putImageData(fillImg, 0, 0);
    // overlay: line art, or helper borders for paintings
    if (K.festmeny) hatarEpit();
    else vonalKep = await kepTolt(`kepek/${kep.id}/vonal.png`);
    bombaMod = false; bombaGomb();
    valasztott = 0; palettaRajzol(); illeszt(); frissitSzazalek(); fut = true; rajzKell = true; requestAnimationFrame(ciklus);
  }

  // ---- painting helpers
  // helper (prototype): the highlight of the chosen colour's fields is on only where the helper was bought for this picture
  const segedBe = () => { try { return localStorage.getItem("seged_" + K.tid) === "1"; } catch (e) { return false; } };
  function mintaSzin(x, y) {
    const er = B.get("erosseg", 0), m = B.get("minta", 0);
    let s = er ? 180 : 214; let sot = m === 0 ? (((x >> 3) + (y >> 3)) & 1) === 0 : m === 1 ? ((((x + y) / 6) | 0) % 2) === 0 : true;
    if (m === 2) s = er ? 196 : 226; return sot ? s : 255;
  }
  function festRegio(r, kiemel) {
    const d = fillImg.data, W = K.W, rgb = kesz[r] ? K.rgb[K.szin[r] - 1] : null;
    for (let i = regKezd[r]; i < regKezd[r + 1]; i++) {
      const p = regPix[i], o = p * 4;
      if (rgb && keszAdat && !K.lapos) {   // palette colour, shaded by the painting's brightness at this pixel (brush texture, one colour)
        const f = Math.min(1.15, Math.max(.85, Math.pow((.3 * keszAdat[o] + .59 * keszAdat[o + 1] + .11 * keszAdat[o + 2] + 8) / (mezoFeny[r] + 8), .5)));   // gentle: ±15% at most, no strong bands
        d[o] = Math.min(255, rgb[0] * f); d[o + 1] = Math.min(255, rgb[1] * f); d[o + 2] = Math.min(255, rgb[2] * f);
      }
      else if (rgb) { d[o] = rgb[0]; d[o + 1] = rgb[1]; d[o + 2] = rgb[2]; }
      else if (kiemel && segedBe()) { const v = mintaSzin(p % W, (p / W) | 0); d[o] = d[o + 1] = d[o + 2] = v; }
      else { d[o] = d[o + 1] = d[o + 2] = 255; }
    }
  }
  function frissitTeglalap(rs) {   // push only the changed area to the canvas
    let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1;
    for (const r of rs) { const o = r * 4; x0 = Math.min(x0, bbox[o]); y0 = Math.min(y0, bbox[o + 1]); x1 = Math.max(x1, bbox[o + 2]); y1 = Math.max(y1, bbox[o + 3]); }
    if (x1 >= 0) fillCtx.putImageData(fillImg, 0, 0, x0, y0, x1 - x0 + 1, y1 - y0 + 1);
    if (over) { for (const r of rs) hatarFrissit(r); }
    rajzKell = true;
  }

  // ---- helper borders for paintings: shown until both neighbouring fields are painted
  function hatarEpit() {
    const W = K.W, reg = K.reg, R = K.R, p = [], a = [], b = [];
    for (let i = 0; i < reg.length; i++) { const v = reg[i], x = i % W;
      if (x < W - 1 && reg[i + 1] !== v) { p.push(i); a.push(v); b.push(reg[i + 1]); }
      else if (i + W < reg.length && reg[i + W] !== v) { p.push(i); a.push(v); b.push(reg[i + W]); } }
    hPix = Uint32Array.from(p); hA = Uint16Array.from(a); hB = Uint16Array.from(b);
    const db = new Uint32Array(R + 2); for (let j = 0; j < hPix.length; j++) { db[hA[j]]++; db[hB[j]]++; }
    hKezd = new Uint32Array(R + 2); for (let r = 1; r <= R + 1; r++) hKezd[r] = hKezd[r - 1] + db[r - 1];
    const hely = hKezd.slice(); hLista = new Uint32Array(hPix.length * 2);
    for (let j = 0; j < hPix.length; j++) { hLista[hely[hA[j]]++] = j; hLista[hely[hB[j]]++] = j; }
    over = document.createElement("canvas"); over.width = K.W; over.height = K.H; overCtx = over.getContext("2d");
    overImg = overCtx.createImageData(K.W, K.H);
    for (let j = 0; j < hPix.length; j++) hatarPont(j);
    overCtx.putImageData(overImg, 0, 0);
  }
  function hatarPont(j) { const o = hPix[j] * 4, d = overImg.data, lat = !(kesz[hA[j]] && kesz[hB[j]]);
    d[o] = 95; d[o + 1] = 93; d[o + 2] = 105; d[o + 3] = lat ? 205 : 0; }
  function hatarFrissit(r) {
    let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1; const W = K.W;
    for (let i = hKezd[r]; i < hKezd[r + 1]; i++) { const j = hLista[i]; hatarPont(j); const p = hPix[j], x = p % W, y = (p / W) | 0;
      if (x < x0) x0 = x; if (y < y0) y0 = y; if (x > x1) x1 = x; if (y > y1) y1 = y; }
    if (x1 >= 0) overCtx.putImageData(overImg, 0, 0, x0, y0, x1 - x0 + 2, y1 - y0 + 2);
  }

  // ---- palette
  function palettaRajzol() {
    const p = $("#paletta"); p.innerHTML = "";
    K.pal.forEach((h, i) => { const c = i + 1, b = document.createElement("button"); b.className = "kor"; b.style.setProperty("--c", h); b.textContent = c;
      const [r, g, bl] = K.rgb[i]; b.style.color = (r * .3 + g * .59 + bl * .11) / 255 > .55 ? "#2b2430" : "#fff";
      b.dataset.c = c; b.onclick = () => valaszt(c); p.appendChild(b); });
    palettaAllapot();
  }
  function palettaAllapot() { document.querySelectorAll("#paletta .kor").forEach(b => { const c = +b.dataset.c;
    b.classList.toggle("be", c === valasztott); b.classList.toggle("kesz", maradek[c] === 0); }); }
  function valaszt(c) {
    if (c === valasztott) return;
    const regi = valasztott; valasztott = c; const valt = [];
    for (let r = 1; r <= K.R; r++) { const s = K.szin[r]; if (!kesz[r] && (s === regi || s === c)) { festRegio(r, s === c); valt.push(r); } }
    frissitTeglalap(valt); palettaAllapot();
    const b = document.querySelector(`#paletta .kor[data-c="${c}"]`); if (b) b.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }

  // ---- view (zoom / pan)
  function meret() { dpr = Math.min(3, window.devicePixelRatio || 1); const r = doboz.getBoundingClientRect(); cv.width = r.width * dpr; cv.height = r.height * dpr; rajzKell = true; }
  function illeszt() { meret(); const r = doboz.getBoundingClientRect(); minSk = Math.min(r.width / K.W, r.height / K.H); skala = minSk;
    tx = (r.width - K.W * skala) / 2; ty = (r.height - K.H * skala) / 2; }
  function korlat() { const r = doboz.getBoundingClientRect(), w = K.W * skala, h = K.H * skala;
    tx = w <= r.width ? (r.width - w) / 2 : Math.min(40, Math.max(r.width - w - 40, tx));
    ty = h <= r.height ? (r.height - h) / 2 : Math.min(40, Math.max(r.height - h - 40, ty)); }
  function nagyit(sz, cx, cy) { const uj = Math.min(minSk * 12, Math.max(minSk, skala * sz)); const k = uj / skala;
    tx = cx - (cx - tx) * k; ty = cy - (cy - ty) * k; skala = uj; korlat(); rajzKell = true; }
  window.addEventListener("resize", () => { if (K) { meret(); korlat(); } });

  function ciklus() {
    if (!fut) return;
    if (rajzKell) { rajzKell = false; rajzol(); }
    requestAnimationFrame(ciklus);
  }
  function rajzol() {
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.setTransform(skala * dpr, 0, 0, skala * dpr, tx * dpr, ty * dpr);
    ctx.imageSmoothingEnabled = skala < 2;
    const mindKesz = maradekOsszes() === 0;
    if (mindKesz && keszKep && !K.lapos) ctx.drawImage(keszKep, 0, 0, K.W, K.H);
    else { ctx.drawImage(fill, 0, 0); if (vonalKep) ctx.drawImage(vonalKep, 0, 0, K.W, K.H); if (over && !mindKesz) ctx.drawImage(over, 0, 0); }
    // numbers: only unpainted fields that are big enough on screen and inside the view
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const kusz = szamKuszob(), szor = szamSzorzo(), eros = B.get("kontraszt", 0) === 1, cw = cv.width, ch = cv.height;
    ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = eros ? "#000" : "#141414";   // plain black, normal weight (canvas text is redrawn sharp at every zoom)
    for (let r = 1; r <= K.R; r++) {
      if (kesz[r]) continue; const px = K.ls[r] * szor * skala; if (px < kusz) continue;
      const x = (tx + K.lx[r] * skala) * dpr, y = (ty + K.ly[r] * skala) * dpr; if (x < -40 || y < -40 || x > cw + 40 || y > ch + 40) continue;
      ctx.font = `500 ${Math.min(px, K.plafon * szor * skala, 44) * dpr}px -apple-system,system-ui,sans-serif`;
      ctx.fillText(K.szin[r], x, y);
    }
  }
  const maradekOsszes = () => { let s = 0; for (let c = 1; c < maradek.length; c++) s += maradek[c]; return s; };
  function frissitSzazalek() { let db = 0, ossz = 0; for (let r = 1; r <= K.R; r++) if (!K.elo[r]) { ossz++; db += kesz[r]; }
    $("#szazalek").textContent = db >= ossz ? "Kész! 🎉" : Math.floor(db * 100 / ossz) + "%"; }

  // ---- tap to paint
  function koppint(cx, cy) {
    if (bombaMod) { bombaLe(cx, cy); return; }
    if (!valasztott) { uzen("Válassz színt lent"); return; }
    const x = Math.floor((cx - tx) / skala), y = Math.floor((cy - ty) / skala);
    if (x < 0 || y < 0 || x >= K.W || y >= K.H) return;
    let r = K.reg[y * K.W + x];
    if (r && !kesz[r] && K.szin[r] !== valasztott) {           // an unpainted field of another colour: that's a wrong tap, never paint a neighbour instead
      uzen(`Ez a ${K.szin[r]}. szín mezője`); hang("rossz_mezo", .6); if (navigator.vibrate) navigator.vibrate(30); return;
    }
    if (!r || kesz[r]) {         // tapped a line or an already painted field: look around a little for the chosen colour
      const rad = Math.max(2, Math.round(6 / skala)); let talalt = 0;
      for (let d = 1; d <= rad && !talalt; d++) for (let dy = -d; dy <= d && !talalt; dy++) for (let dx = -d; dx <= d; dx++) {
        const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= K.W || yy >= K.H) continue;
        const q = K.reg[yy * K.W + xx]; if (q && K.szin[q] === valasztott && !kesz[q]) { talalt = q; break; } }
      if (!talalt) { if (r && !kesz[r]) { uzen(`Ez a ${K.szin[r]}. szín mezője`); hang("rossz_mezo", .6); if (navigator.vibrate) navigator.vibrate(30); } return; }
      r = talalt;
    }
    kesz[r] = 1; maradek[valasztott]--; festRegio(r, false); frissitTeglalap([r]); ment(K.tid, kesz); frissitSzazalek(); palettaAllapot();
    if (maradekOsszes() === 0) hang("kep_kesz", .8); else if (maradek[valasztott] === 0) hang("szin_kesz", .7); else hang("ecset_" + (1 + Math.floor(Math.random() * 3)), .3);
    if (maradek[valasztott] === 0) {
      if (maradekOsszes() === 0) { uzen("Gratulálok, kész a kép! 🎉"); rajzKell = true; }
      else if (B.get("autoszin", 0) === 0) { for (let c = 1; c < maradek.length; c++) if (maradek[c] > 0) { valaszt(c); break; } }
    }
  }

  // ---- touch: one finger pans / taps, two fingers pinch-zoom; mouse wheel zooms on desktop
  const ujjak = new Map(); let le = null, mozgott = false, csipTav = 0, csipKozep = null, voltKetto = false;
  cv.addEventListener("pointerdown", e => { cv.setPointerCapture(e.pointerId); ujjak.set(e.pointerId, { x: e.offsetX, y: e.offsetY });
    if (ujjak.size === 1) { le = { x: e.offsetX, y: e.offsetY, t: performance.now() }; mozgott = false; voltKetto = false; }
    if (ujjak.size === 2) { voltKetto = true; const [a, b] = [...ujjak.values()]; csipTav = Math.hypot(a.x - b.x, a.y - b.y); csipKozep = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; } });
  cv.addEventListener("pointermove", e => { if (!ujjak.has(e.pointerId)) return; const elozo = ujjak.get(e.pointerId); ujjak.set(e.pointerId, { x: e.offsetX, y: e.offsetY });
    if (ujjak.size === 2) { const [a, b] = [...ujjak.values()]; const tav = Math.hypot(a.x - b.x, a.y - b.y), k = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      if (csipTav > 0) nagyit(tav / csipTav, k.x, k.y); tx += k.x - csipKozep.x; ty += k.y - csipKozep.y; korlat(); csipTav = tav; csipKozep = k; rajzKell = true; }
    else if (ujjak.size === 1 && le) { if (Math.hypot(e.offsetX - le.x, e.offsetY - le.y) > 8) mozgott = true;
      if (mozgott) { tx += e.offsetX - elozo.x; ty += e.offsetY - elozo.y; korlat(); rajzKell = true; } } });
  const fel = e => { if (!ujjak.has(e.pointerId)) return; ujjak.delete(e.pointerId);
    if (ujjak.size === 0) { if (!mozgott && !voltKetto && le && performance.now() - le.t < 500) koppint(e.offsetX, e.offsetY); le = null; }
    if (ujjak.size < 2) csipTav = 0; };
  cv.addEventListener("pointerup", fel); cv.addEventListener("pointercancel", fel);
  cv.addEventListener("wheel", e => { e.preventDefault(); nagyit(Math.pow(1.0015, -e.deltaY), e.offsetX, e.offsetY); }, { passive: false });
  document.addEventListener("gesturestart", e => e.preventDefault());   // iOS: no page zoom
  // mouse drag-scroll for the colour row (fingers scroll it natively)
  (function huzhato(el) {
    let le = null, x0 = 0, s0 = 0, huzott = false;
    el.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse") return; le = e.pointerId; x0 = e.clientX; s0 = el.scrollLeft; huzott = false; });
    el.addEventListener("pointermove", e => { if (e.pointerId !== le) return; const d = e.clientX - x0; if (Math.abs(d) > 5) huzott = true; el.scrollLeft = s0 - d; });
    const vege = e => { if (e.pointerId === le) le = null; };
    el.addEventListener("pointerup", vege); el.addEventListener("pointerleave", vege);
    el.addEventListener("click", e => { if (huzott) { e.stopPropagation(); e.preventDefault(); huzott = false; } }, true);
    el.addEventListener("wheel", e => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { el.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false });
  })(document.getElementById("paletta"));

  // progress preview for the library card: quarter size, painted fields from the finished painting, others white
  function eloKep() {
    if (!K || !kesz) return;
    const w = K.W >> 2, h = K.H >> 2, c = document.createElement("canvas"); c.width = w; c.height = h;
    const cx = c.getContext("2d"), img = cx.createImageData(w, h), d = img.data;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const p = (y * 4 + 2) * K.W + x * 4 + 2, r = K.reg[p], o = (y * w + x) * 4;
      if (r && kesz[r] && !K.elo[r]) {
        if (keszAdat && !K.lapos) { d[o] = keszAdat[p * 4]; d[o + 1] = keszAdat[p * 4 + 1]; d[o + 2] = keszAdat[p * 4 + 2]; }
        else { const q = K.rgb[K.szin[r] - 1]; d[o] = q[0]; d[o + 1] = q[1]; d[o + 2] = q[2]; }
      } else { d[o] = d[o + 1] = d[o + 2] = 255; }
      d[o + 3] = 255;
    }
    cx.putImageData(img, 0, 0);
    const tid = K.tid; c.toBlob(b => { if (b) eloMent(tid, b); }, "image/jpeg", .85);
  }
  // ---- bomb (prototype): paints every unpainted field the blast touches, whole, in its own colour
  let bombaMod = false;
  const bombaSugar = () => Math.round(Math.min(K.W, K.H) * .14);    // blast radius in picture pixels
  function bombaGomb() {
    let s = $("#eszkozok"); if (!s) { s = document.createElement("div"); s.id = "eszkozok"; $("#paletta").before(s); }
    s.innerHTML = `<button class="eszk" id="segedGomb"></button><button class="eszk" id="bombaGomb"><span>💣</span>Bomba <b class="dbBomba">0</b></button>`;
    const segedFelirat = () => { const g = $("#segedGomb"); g.classList.toggle("be", segedBe()); g.innerHTML = segedBe() ? "<span>💡</span>Segéd ✓" : `<span>💡</span>Segéd <b class="dbSeged">${KESZLET.get("seged")}</b>`; };
    segedFelirat(); keszletFrissit();
    $("#segedGomb").onclick = () => {
      if (segedBe()) { uzen("A segéd már be van kapcsolva ezen a képen"); return; }
      if (KESZLET.get("seged") <= 0) { uzen("Elfogyott a segéded. Újat a Boltban vásárolhatsz."); return; }
      KESZLET.add("seged", -1); try { localStorage.setItem("seged_" + K.tid, "1"); } catch (e) {}
      segedFelirat(); uzen("Segéd bekapcsolva ezen a képen 💡");
      if (valasztott) { const c = valasztott, valt = []; for (let r = 1; r <= K.R; r++) if (!kesz[r] && K.szin[r] === c) { festRegio(r, true); valt.push(r); } frissitTeglalap(valt); }
    };
    $("#bombaGomb").onclick = () => {
      if (!bombaMod && KESZLET.get("bomba") <= 0) { uzen("Elfogyott a bombád. Újat a Boltban vásárolhatsz."); return; }
      bombaMod = !bombaMod; $("#bombaGomb").classList.toggle("be", bombaMod); if (bombaMod) uzen("Koppints oda, ahová a bomba essen");
    };
  }
  function bombaLe(cx, cy) {
    bombaMod = false; $("#bombaGomb").classList.remove("be"); KESZLET.add("bomba", -1);
    const x = Math.floor((cx - tx) / skala), y = Math.floor((cy - ty) / skala), R = bombaSugar();
    const db = doboz.getBoundingClientRect(), b = document.createElement("div"); b.className = "bombaJel"; b.textContent = "💣"; doboz.appendChild(b);
    b.animate([{ left: cx - 22 + "px", top: "-60px", transform: "rotate(-30deg) scale(.8)" }, { left: cx - 22 + "px", top: cy - 30 + "px", transform: "rotate(20deg) scale(1.1)" }],
      { duration: 520, easing: "cubic-bezier(.5,0,.9,.6)", fill: "forwards" }).onfinish = () => {
      b.remove(); doboz.animate([{ transform: "translate(0,0)" }, { transform: "translate(-6px,4px)" }, { transform: "translate(5px,-4px)" }, { transform: "translate(0,0)" }], { duration: 260 });
      // the fields the blast touches: any pixel inside the circle
      // splat shape (Sanyi: blob-like, not a circle): a core plus random lobes and a few drops around it
      const foltok = [[x, y, R * .55]];
      for (let i = 0; i < 9; i++) { const a = Math.random() * 6.28, d = R * (.35 + Math.random() * .45); foltok.push([x + Math.cos(a) * d, y + Math.sin(a) * d, R * (.18 + Math.random() * .22)]); }
      for (let i = 0; i < 5; i++) { const a = Math.random() * 6.28, d = R * (.85 + Math.random() * .35); foltok.push([x + Math.cos(a) * d, y + Math.sin(a) * d, R * (.06 + Math.random() * .07)]); }
      const benne = (xx, yy) => foltok.some(([fx, fy, fr]) => (xx - fx) ** 2 + (yy - fy) ** 2 <= fr * fr);
      const talalt = new Set(), H2 = Math.ceil(R * 1.35);
      for (let yy = Math.max(0, y - H2); yy <= Math.min(K.H - 1, y + H2); yy++) for (let xx = Math.max(0, x - H2); xx <= Math.min(K.W - 1, x + H2); xx++) {
        if (!benne(xx, yy)) continue; const r = K.reg[yy * K.W + xx]; if (r && !kesz[r]) talalt.add(r); }
      const lista = [...talalt].sort((a, c) => tav(a) - tav(c));
      function tav(r) { const o = r * 4; return Math.hypot((bbox[o] + bbox[o + 2]) / 2 - x, (bbox[o + 1] + bbox[o + 3]) / 2 - y); }
      const szinek = [...new Set(lista.map(r => K.pal[K.szin[r] - 1]))].slice(0, 8);
      // paint drops flying out (screen overlay), fields painted in a quick wave from the centre outwards
      for (let i = 0; i < 18; i++) { const c = document.createElement("i"); c.className = "csepp"; c.style.background = szinek[i % Math.max(1, szinek.length)] || "#e07a3a";
        const a = Math.random() * 6.28, d = R * skala * (.8 + Math.random() * .7), m = 6 + Math.random() * 10; c.style.width = c.style.height = m + "px";
        doboz.appendChild(c); c.animate([{ left: cx + "px", top: cy + "px", opacity: 1 }, { left: cx + Math.cos(a) * d + "px", top: cy + Math.sin(a) * d + "px", opacity: 0 }], { duration: 520, easing: "cubic-bezier(.2,.8,.4,1)" }).onfinish = () => c.remove(); }
      { const fc = document.createElement("canvas"), dr = doboz.getBoundingClientRect(); fc.className = "fold"; fc.width = dr.width; fc.height = dr.height; doboz.appendChild(fc);
        const g = fc.getContext("2d"), szn = szinek.length ? szinek : ["#e07a3a"];
        foltok.forEach(([fx, fy, fr], i) => { g.fillStyle = szn[i % szn.length]; g.globalAlpha = .85; g.beginPath(); g.arc(fx * skala + tx, fy * skala + ty, fr * skala, 0, 6.28); g.fill(); });
        fc.animate([{ opacity: 0, transform: "scale(.6)" }, { opacity: 1, transform: "scale(1.04)", offset: .25 }, { opacity: 0, transform: "scale(1)" }],
          { duration: 650, easing: "ease-out" }).onfinish = () => fc.remove(); fc.style.transformOrigin = `${cx}px ${cy}px`; }
      hang("bomba", .7);
      const t0 = performance.now(); let k = 0;
      (function hullam(t) {
        const meddig = Math.ceil(lista.length * Math.min(1, (t - t0) / 380)), valt = [];
        for (; k < meddig; k++) { const r = lista[k]; kesz[r] = 1; maradek[K.szin[r]]--; festRegio(r, false); valt.push(r); }
        if (valt.length) frissitTeglalap(valt);
        if (k < lista.length) requestAnimationFrame(hullam);
        else { ment(K.tid, kesz); frissitSzazalek(); palettaAllapot(); if (maradekOsszes() === 0) { hang("kep_kesz", .8); uzen("Gratulálok, kész a kép! 🎉"); }
          else if (valasztott && maradek[valasztott] === 0 && B.get("autoszin", 0) === 0) { for (let c = 1; c < maradek.length; c++) if (maradek[c] > 0) { valaszt(c); break; } } }
      })(t0);
    };
  }

  // test hook (used by the automated sound test): tap the middle pixel of field r as a finger would
  function koppintMezo(r) { const n = regKezd[r + 1] - regKezd[r]; const i = regPix[regKezd[r] + (n >> 1)]; koppint((i % K.W + .5) * skala + tx, (((i / K.W) | 0) + .5) * skala + ty); }
  return { nyit, leall() { if (fut) eloKep(); fut = false; }, teszt: () => ({ K, kesz, maradek, valaszt, koppintMezo }) };
})();
