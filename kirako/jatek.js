// Darabokra bontva (jigsaw, sister of Színekre bontva) – web version, shares gui/, kepek/, hangok/ and the coins (iPhone Safari). Same data as the Unity game: kepek/<id>/adat.json + regiok.bin (gzip uint16).
"use strict";
const $ = s => document.querySelector(s);
// self-update: the same link always opens the newest version. verzio.txt (never cached) holds the build of the
// latest publish; if this file is older, reload once on a fresh URL so the phone fetches the new files
const BUILD = "1796320346";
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
  "Koppints a kibontáshoz": "Tap to unwrap", "Koppints a letöltéshez": "Tap to download", "🎨 Festem!": "🎨 Paint it!", "🧩 Kirakom!": "🧩 Solve it!", "Elkészítem…": "Making it…", "Ez az ajándék csak a Színekre bontva játékban nyitható meg": "This gift can only be opened in the painting game", "Ezt a képet nem sikerült megnyitni. Próbálj egy másikat.": "Couldn't open this picture. Try another one.",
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
  "Jelzőhangok (rossz hely, kész kép)": "Signal sounds (wrong field, colour done, picture done)", "Gombok hangja": "Button sound",
  "Haladás törlése (minden kép)": "Reset progress (all pictures)", "Biztosan? Koppints újra": "Sure? Tap again", "Törölve ✓": "Reset ✓",
  // own pictures
  "Saját kép": "My picture", "Válassz egy fotót, és kirakós lesz belőle. A fotó a telefonodon marad.": "Pick a photo and it becomes a picture to paint. The photo stays on your phone.",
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
  "Új hangok (koppintás, rossz hely, kész kép, érme, ajándék, üzenet); a hangerő iPhone-on is működik; a kártyák elsőre is a haladást mutatják; a főmenü és a Beállítások kisebb képernyőn is elfér": "New sounds (tap, wrong field, colour done, picture done, coin, gift, message); volume works on iPhone; cards show your progress right away; the menu and Settings fit smaller screens",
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
  [/^Nincs elég festékérméd \((\d+) kell\)\. Festékérmét hamarosan a Boltban vásárolhatsz\.$/, "Not enough paint coins ($1 needed). You'll soon be able to buy them in the Shop."], [/^Megvásároltad: (\d+) Szám segítség$/, "Purchased: $1 Number helper(s)"], [/^Megvásároltad: (\d+) Kép segítség$/, "Purchased: $1 Picture helper(s)"], [/^(\d+) festékérme levonva$/, "$1 paint coin(s) deducted"], [/^Elfogyott a (Szám|Kép) segítséged, és nincs elég festékérméd \((\d+) kell\)\. A Boltban vásárolhatsz\.$/, "You're out of $1 helpers and don't have enough paint coins ($2 needed). You can buy more in the Shop."], [/^Megvásároltad: (\d+) segéd 💡$/, "Purchased: $1 helper(s) 💡"], [/^Megvásároltad: (\d+) bomba 💣$/, "Purchased: $1 bomb(s) 💣"],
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
  document.documentElement.lang = "en"; document.title = "Broken into Pieces, or the Story of Pictures";
  const indul = () => { forditFa(document.body);
    new MutationObserver(ms => { for (const m of ms) { if (m.type === "characterData") forditFa(m.target); else m.addedNodes.forEach(forditFa);
      if (m.type === "attributes") forditFa(m.target); } })
      .observe(document.body, { childList: true, subtree: true, characterData: true }); };
  const logo = () => document.querySelectorAll(".logo").forEach(l => { l.style.backgroundImage = "url(../gui/cimlogo_kirako_en.png)"; });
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
const HANG_NEVEK = ["illeszt_1", "illeszt_2", "illeszt_3", "rossz_mezo", "szin_kesz", "kep_kesz", "gomb", "erme", "ajandek", "uzenet", "bomba"];
const HANGOK = {}; let hangCtx = null;
function hangIndit() {
  if (hangCtx) { if (hangCtx.state !== "running") hangCtx.resume().catch(() => {}); return; }
  try { hangCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
  HANG_NEVEK.forEach(n => fetch(`../hangok/${n}.wav?v=8`).then(r => r.arrayBuffer())
    .then(b => new Promise((ok, hiba) => hangCtx.decodeAudioData(b, ok, hiba))).then(buf => { HANGOK[n] = buf; }).catch(() => {}));
}
hangIndit();   // load and decode right away, so the very first tap already has its sound (the context starts on the first touch)
["pointerdown", "touchend", "keydown"].forEach(e => document.addEventListener(e, hangIndit, { capture: true, passive: true }));
hang.utolso = {};
function hang(n, hangero = .7) {
  if (B.get("hang", 0) !== 0) return;
  hangIndit(); if (!hangCtx || !HANGOK[n]) return;
  const kat = n.startsWith("illeszt") ? "h_ecset" : n === "gomb" ? "h_gomb" : "h_jelzes";
  const most = performance.now(), kulcs = n.startsWith("illeszt") ? "illeszt" : n; if (most - (hang.utolso[kulcs] || 0) < 70) return; hang.utolso[kulcs] = most;   // never stack the same sound (e.g. many fields at once)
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
  KESZLET.add("erme", -ar); KESZLET.add(f, db); hang("erme", .7); uzen(f === "kszam" ? `Megvásároltad: ${db} Szám segítség` : `Megvásároltad: ${db} Kép segítség`);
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
try { if (!localStorage.getItem("k_ajandek_kirako")) { localStorage.setItem("k_ajandek_kirako", "1"); localStorage.setItem("k_kszam", "3"); localStorage.setItem("k_kkep", "3"); } } catch (e) {}   // jigsaw helpers: welcome gift
try { if (!localStorage.getItem("k_ajandek")) { localStorage.setItem("k_ajandek", "1"); localStorage.setItem("k_seged", "3"); localStorage.setItem("k_bomba", "3"); } } catch (e) {}   // test period gift
addEventListener("storage", e => { if (!e.key || e.key.startsWith("k_")) keszletFrissit(); });   // the other game open in another tab spent or got coins
function keszletFrissit() {
  document.querySelectorAll(".ermeSzam").forEach(e => { e.textContent = KESZLET.get("erme"); });
  document.querySelectorAll(".dbSeged").forEach(e => { e.textContent = KESZLET.get("seged"); });
  document.querySelectorAll(".dbBomba").forEach(e => { e.textContent = KESZLET.get("bomba"); });
  document.querySelectorAll(".dbKszam").forEach(e => { e.textContent = KESZLET.get("kszam"); });
  document.querySelectorAll(".dbKkep").forEach(e => { e.textContent = KESZLET.get("kkep"); });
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
  else { a = await (await fetch(`../kepek/${kep.id}/adat.json`)).json(); reg = await gz(await (await fetch(`../kepek/${kep.id}/regiok.bin`)).arrayBuffer()); }
  const W = a.w, H = a.h, R = a.regiok.length, tid = tarolo(kep), kesz = haladas(tid, R), elo = new Uint8Array(R + 1);
  for (const e of (a.elo || [])) elo[e] = 1;
  let ka = null;
  if (a.festmeny && !kep.sajat) {
    const i = await new Promise(ok => { const im = new Image(); im.onload = () => ok(im); im.onerror = () => ok(null); im.src = kep.url ? kep.url.kesz : `../kepek/${kep.id}/kesz.jpg`; });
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
    katalogus = await (await fetch("../kepek/katalogus.json", { cache: "no-store" })).json();   // always the fresh list
    csik.style.width = "70%";
    await new Promise(r => setTimeout(r, 500));
    csik.style.width = "100%"; $("#savSzoveg").textContent = "Kész!";
    await new Promise(r => setTimeout(r, 400));
    mutat("menu");
  } catch (e) { $("#savSzoveg").textContent = "Hiba a betöltésnél: " + e.message; }
})();

// ------------------------------------------------------------ library
// difficulty = number of pieces (columns x rows on the 3:4 pictures)
const KSZINTEK = [["Gyerek", 4, 6], ["Könnyű", 9, 12], ["Közepes", 15, 20], ["Nehéz", 21, 28], ["Mester", 28, 36]];
let kSzint = (() => { try { const v = +(localStorage.getItem("kirako_szint") ?? 1); return v >= 0 && v < KSZINTEK.length ? v : 1; } catch (e) { return 1; } })();
const kKulcs = (kep, sz = kSzint) => "kirako_" + tarolo(kep) + "_" + sz;
const kSzazalek = (kep, sz = kSzint) => { try { return +(localStorage.getItem(kKulcs(kep, sz) + "_p") || 0); } catch (e) { return 0; } };
let aktKat = "Mind";
// the five difficulty tabs (piece counts); the choice is shared by the Képtár and the Saját képek
function szintFulek(hova, ujra) {
  KSZINTEK.forEach(([nev, o, s], i) => {
    const b = document.createElement("button"); b.className = "tip" + (i === kSzint ? " be" : ""); b.innerHTML = `${nev}<small>${o * s} darab</small>`;
    b.onclick = () => { kSzint = i; try { localStorage.setItem("kirako_szint", i); } catch (e) {} ujra(); }; hova.appendChild(b);
  });
}
function kepterRajzol() {
  const tipus = $("#tipus"); tipus.innerHTML = ""; szintFulek(tipus, kepterRajzol);
  const fulek = $("#fulek"); fulek.innerHTML = "";
  for (const k of KATEGORIAK) {
    if (k !== "Mind" && !katalogus.some(x => x.kat === k)) continue;
    const b = document.createElement("button"); b.className = "ful" + (k === aktKat ? " be" : ""); b.textContent = k;
    b.onclick = () => { aktKat = k; kepterRajzol(); }; fulek.appendChild(b);
  }
  if (MEG.van) {
    const b = document.createElement("button"); b.className = "ful meg" + (aktKat === MEGLEP ? " be" : "");
    b.textContent = (MEG.kulcs ? "🔓" : "🎁") + " Meglepetés"; b.onclick = () => { aktKat = MEGLEP; kepterRajzol(); }; fulek.appendChild(b);
  }
  const racs = $("#racs"); racs.innerHTML = "";
  if (aktKat === MEGLEP) return meglepetesRajzol(racs);
  if (aktKat === SAJAT) aktKat = "Mind";
  for (const kep of katalogus) if (aktKat === "Mind" || kep.kat === aktKat) racs.appendChild(kartya(kep));
}
function kartya(kep) {
  const p = kSzazalek(kep), d = document.createElement("div"); d.className = "kartya";
  d.innerHTML = `<div class="k"><img src="${kep.url ? kep.url.kicsi : `../kepek/${kep.id}/kicsi.jpg`}" loading="lazy"></div>` +
    `<div class="also"><button class="kisgomb kep" data-m="kep" aria-label="Kész kép megnézése"></button>` +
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
    `<div class="teljes"><img src="${kep.url ? kep.url.kesz : `../kepek/${kep.id}/kesz.jpg`}" alt=""></div>`;
  f.querySelector("h2").textContent = kep.cim || "";
  f.querySelector(".vissza").onclick = () => f.remove();
  document.body.appendChild(f);
}
// info sheet: name, progress, colours, fields
function infoLap(kep) {
  const f = document.createElement("div"); f.className = "fatyol2";
  f.innerHTML = `<div class="infolap"><h3></h3>` + KSZINTEK.map(([nev, o, sz], i) => { const p = kSzazalek(kep, i);
    return `<div class="s"><span>${nev} · ${o * sz} darab</span><b>${p >= .999 ? "Kész ✓" : p > 0 ? Math.floor(p * 100) + "%" : "–"}</b></div>`; }).join("") +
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
    SAJ.kepek = lista.filter(r => r.kesz).sort((a, b) => a.ido - b.ido).map(sajatKep);
  } catch (e) { SAJ.kepek = []; }
}
function sajatKep(r) {
  const u = b => URL.createObjectURL(b);
  // painter pictures (with paint data) and jigsaw-only photos share this store; the jigsaw needs only the finished picture
  return { id: r.id, cim: r.cim, festmeny: true, sajat: true, kapott: !!r.kapott, kuldo: r.kuldo, uzenet: r.uzenet, ajId: r.ajId,
    url: { kesz: u(r.kesz), kicsi: u(r.kicsi || r.kesz) } };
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
  const lista = await SZ.kerd(`ajandekok?select=id,cim,uzenet,kibontva,letrehozva,k:jatekosok!ajandekok_kuldo_fkey(becenev)&cimzett=eq.${en}&order=letrehozva.desc`);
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
  const blob = (s, t) => s ? new Blob([b64Bajt(s)], { type: t }) : null;
  const rek = { id: "a_" + r.id, ajId: r.id, cim: r.cim || "Ajándék", ido: Date.now(), kapott: true, kuldo: a.k?.becenev || "", uzenet: r.uzenet || "",
    kesz: blob(r.kesz, "image/jpeg"), kicsi: blob(r.kicsi, "image/jpeg") };
  if (!rek.kesz) { uzen("Ez az ajándék csak a Színekre bontva játékban nyitható meg"); return; }
  if (r.adat && !r.adat.kirako) { const adat = r.adat, vonal = adat._vonal; delete adat._vonal;   // a painter gift: keep its paint data so the painter can open it too
    Object.assign(rek, { adat, regiok: b64Bajt(r.regiok).buffer, vonal: blob(vonal, "image/png") }); }
  await sajatMent(rek); await sajatTolt();
  if (!a.kibontva) { try { await SZ.kerd("ajandekok?id=eq." + a.id, { method: "PATCH", body: '{"kibontva":true}' }); } catch (e) {} }
  const kep = SAJ.kepek.find(k => k.id === rek.id);
  if (!animacio) { ajandekOldal(); return; }
  const f = document.createElement("div"); f.className = "bontas";
  f.innerHTML = `<div class="bor"><div class="kep"><img src="${kep.url.kicsi}"></div><div class="elo"></div><div class="fedel"></div><span class="pecset">❤</span></div>
    <div class="szoveg">${esc(rek.kuldo)} küldte · „${esc(rek.cim)}”${rek.uzenet ? `<i>„${esc(rek.uzenet)}”</i>` : "<br><br>"}<button class="gomb k-masod">🧩 Kirakom!</button></div>`;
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
      const festo = !!r.adat;   // a painter picture goes with its paint data, a jigsaw photo only as a picture
      const adat = festo ? { ...r.adat, _vonal: r.vonal ? await b64(r.vonal) : null } : { kirako: true };
      await SZ.kerd("ajandekok", { method: "POST", body: JSON.stringify({ kuldo: SZ.en(), cimzett: cel, cim: r.cim, uzenet: f.querySelector("textarea").value.trim(),
        adat, regiok: festo ? await b64(r.regiok) : "", kesz: r.kesz ? await b64(r.kesz) : null, kicsi: r.kicsi ? await b64(r.kicsi) : null }) });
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
    const [ajak, lista] = await Promise.all([SZ.kerd(`ajandekok?select=id,kibontva&cimzett=eq.${en}`), baratokLista()]);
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
async function fotoKirakonak(fajl) {
  const bm = await createImageBitmap(fajl, { imageOrientation: "from-image" });
  const cel = 3 / 4; let sx = 0, sy = 0, sw = bm.width, sh = bm.height;
  if (sw / sh > cel) { sw = sh * cel; sx = (bm.width - sw) / 2; } else { sh = sw / cel; sy = (bm.height - sh) / 2; }
  const kep = (w, h, q) => { const c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d"); x.imageSmoothingQuality = "high";
    x.drawImage(bm, sx, sy, sw, sh, 0, 0, w, h); return new Promise((ok, hiba) => c.toBlob(b => b ? ok(b) : hiba(new Error("kép")), "image/jpeg", q)); };
  const W = Math.min(1200, Math.round(sw / 3) * 3);
  return { kesz: await kep(W, W * 4 / 3, .9), kicsi: await kep(300, 400, .82) };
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
  const fsor = document.createElement("div"); fsor.className = "tipus sajat-tipus"; szintFulek(fsor, sajatOldal); racs.appendChild(fsor);
  const uj = document.createElement("div"); uj.className = "zar";
  uj.innerHTML = `<div class="lakat">📷</div><b>Saját kép</b><p>Válassz egy fotót, és máris kirakós lesz belőle. A fotó a telefonodon marad.</p>` +
    `<input type="file" accept="image/*" hidden><button class="gomb k-masod valaszt">Fotó kiválasztása</button><p class="hiba"></p>`;
  const inp = uj.querySelector("input"), valaszt = uj.querySelector(".valaszt"), allas = uj.querySelector(".hiba");
  valaszt.onclick = () => inp.click();
  inp.onchange = async () => {
    const fajl = inp.files[0]; if (!fajl) return;
    valaszt.disabled = true; allas.textContent = "Elkészítem…";
    try {
      const e = await fotoKirakonak(fajl);
      const id = "s_" + Date.now().toString(36), cim = "Saját kép " + (SAJ.kepek.filter(k => !k.kapott).length + 1);
      await sajatMent({ id, cim, ido: Date.now(), kirako: true, ...e });
      await sajatTolt(); sajatOldal(); uzen("Kész! Kirakható a Saját képek között.");
    } catch (err) { allas.textContent = "Ezt a képet nem sikerült megnyitni. Próbálj egy másikat."; valaszt.disabled = false; }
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
  ["v1.0", "2026.12.03.", [
    ["23:10", "A tálcán a darabot biztosan fel lehet venni: ha magára a darabra nyomsz, bármerre húzod, felemeled (a szám körére nyomva is); a tálcát az üres részen húzva vagy egérgörgővel görgetheted"],
    ["23:00", "Egységes betűméretek: a feliratok 3 méretet használnak (kis felirat, szöveg, cím), mindkét játékban ugyanúgy"],
    ["22:50", "Illesztőfülek: a szabálytalan darabok között klasszikus kerek fülek és a hozzájuk illő mélyedések vannak, mint egy igazi kirakón"],
    ["22:20", "Saját képek: a fotóból pár másodperc alatt kirakós lesz, nem kell átalakításra várni; a nehézség-fülek itt is ott vannak; ajándékba küldhető és kapható kirakós kép (🧩 Kirakom!), a festős ajándékok is kirakhatók"],
    ["21:50", "Új, kellemesebb illesztéshang: igazi kirakódarabok halk koppanása"],
    ["21:30", "Egérrel a megfogott darab közepe a mutató alatt van (ujjal továbbra is kicsit fölötte, hogy látsszon)"],
    ["21:10", "A vásárlási és bolti szövegek átfogalmazva, pontosabban és udvariasabban; a képek címei a kártyán teljes szélességben, nem vágódnak le; a fejléc címének alsó betűszárai (g, j, y) is látszanak"],
    ["20:45", "Ha a festő és a kirakó két lapon egyszerre van nyitva, az érmék száma mindkettőben azonnal frissül"],
    ["20:30", "Az „i” gombok szintenként mutatják, hány képet raktál már ki; a panel Bezárás gombja ráhúzva is látszik"],
    ["20:10", "Az érmeszámláló a lenyíló segítséglistával most minden képernyőn jobb fent látszik, mint a menüben; a haladás a kép alá került"],
    ["19:40", "A Szám és a Kép segítség úgy működik, mint a Számfestő segédje: gombjukon látszik, hány van, mellettük az érmék száma; a Boltban vehetők (1 Szám 1 érme, 1 Kép 3 érme), kezdésnek 3+3 ajándék; saját 123-as és kép ikonjuk van; az érméid jobb fent látszanak, mint a menüben, a kirakott darabok száma (pl. 12/108) a kép alatt középen"],
    ["19:20", "Saját illesztéshang: halk fa-klikk, amikor a darab a helyére pattan (festés hang helyett)"],
    ["19:00", "Megszületett a Darabokra bontva, a Színekre bontva testvérjátéka: ugyanazok a képek, menü, érmék és beállítások, de festés helyett kirakás. Szabálytalan alakú darabok, 5 szint (Gyerek 24, Könnyű 108, Közepes 300, Nehéz 588, Mester 1008 darab), két ujjas nagyítás, tálca a darabokkal, mentés képenként és szintenként. Segítség érméért: Szám (1 érme, 1 darab), Kép (3 érme, 3 darab helye)"],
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
  [["Fő hangerő", "hangero", 70, "kep_kesz"], ["Illesztés hangja", "h_ecset", 100, "illeszt_1"],
   ["Jelzőhangok (rossz hely, kész kép)", "h_jelzes", 100, "szin_kesz"], ["Gombok hangja", "h_gomb", 100, "gomb"]].forEach(([cim, k, alap, minta]) => {
    const s = document.createElement("div"); s.className = "sor";
    s.innerHTML = `<b>${cim}: <span>${B.get(k, alap)}%</span></b><input type="range" class="hangero" min="0" max="100" step="5" value="${B.get(k, alap)}">`;
    const r = s.querySelector("input");
    r.oninput = () => { B.set(k, +r.value); s.querySelector("span").textContent = r.value + "%"; };
    r.onchange = () => hang(minta, minta === "gomb" ? .5 : minta.startsWith("illeszt") ? .8 : .7);
    l.appendChild(s);
  });
  const t = document.createElement("button"); t.className = "gomb torol"; t.textContent = "Haladás törlése (minden kép)";
  t.onclick = () => { if (t.dataset.k) { try { Object.keys(localStorage).filter(k => k.startsWith("kirako_") && k !== "kirako_szint").forEach(k => localStorage.removeItem(k)); } catch (e) {} t.textContent = "Törölve ✓"; }
    else { t.dataset.k = 1; t.textContent = "Biztosan? Koppints újra"; } };
  l.appendChild(t);
}

// ------------------------------------------------------------ jigsaw
// Pieces are free-form blobs, like the fields of Színekre bontva: every piece grows around a jittered seed point and
// the borders are bent by smooth noise. The cut comes from a saved random seed, so a started jigsaw reopens the same.
// Board: one finger moves, two fingers zoom (mouse wheel too); tray: swipe sideways, pull a piece up to take it.
const festo = (() => {
  const doboz = $("#vaszonDoboz"), vaszon = $("#vaszon"), cx = vaszon.getContext("2d");
  let J = null, L = null, dpr = 1, kerKert = false, nyitas = 0;
  const rnd32 = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const ERME = `<img src="../gui/bolt/erme.png?v=5" alt="">`;

  function kiir(t) {
    dpr = Math.min(devicePixelRatio || 1, 2.5); vaszon.width = doboz.clientWidth * dpr; vaszon.height = doboz.clientHeight * dpr;
    cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, doboz.clientWidth, doboz.clientHeight);
    cx.fillStyle = "#225c55"; cx.font = "800 18px -apple-system,Segoe UI,sans-serif"; cx.textAlign = "center"; cx.textBaseline = "middle";
    cx.fillText(t, doboz.clientWidth / 2, doboz.clientHeight / 2);
  }

  function nyit(kep) {
    mutat("festo"); $("#festoCim").textContent = kep.cim || ""; $("#szazalek").textContent = "";
    let es = $("#eszkozok"); if (!es) { es = document.createElement("div"); es.id = "eszkozok"; $("#paletta").before(es); }
    es.innerHTML =
      `<button class="eszk" data-f="szam"><img class="ik" src="../gui/ikon_szam.png" alt="">Szám <b class="dbKszam">0</b></button>` +
      `<button class="eszk" data-f="kep"><img class="ik" src="../gui/ikon_kep.png" alt="">Kép <b class="dbKkep">0</b></button>`;
    es.querySelector('[data-f="szam"]').onclick = () => segit("szam", "kszam", 1, 1);
    es.querySelector('[data-f="kep"]').onclick = () => segit("kep", "kkep", 3, 3);
    keszletFrissit();
    J = null; L = null; const sajat = ++nyitas;
    requestAnimationFrame(() => kiir("Darabokra vágom…"));
    const sz = kSzint, [, O, S] = KSZINTEK[sz], kulcs = kKulcs(kep, sz);
    let ment = null; try { ment = JSON.parse(localStorage.getItem(kulcs) || "null"); } catch (e) {}
    if (!ment || !ment.m) ment = { m: (Math.random() * 2147483647) | 0, h: [] };
    const img = new Image();
    img.onload = () => setTimeout(() => {
      if (sajat !== nyitas || !$("#festo").classList.contains("lat")) return;
      const rnd = rnd32(ment.m);
      const mag = []; for (let s = 0; s < S; s++) for (let o = 0; o < O; o++) mag.push([o + .5 + (rnd() - .5) * .6, s + .5 + (rnd() - .5) * .6]);
      const ZW = O * 4 + 6, ZH = S * 4 + 6, zaj = [0, 1, 2, 3].map(() => Float32Array.from({ length: ZW * ZH }, () => rnd() * 2 - 1));
      const darabok = mag.map((m, id) => ({ id, helyen: false }));
      const tal = darabok.map(d => d.id); for (let i = tal.length - 1; i > 0; i--) { const j = rnd() * (i + 1) | 0; [tal[i], tal[j]] = [tal[j], tal[i]]; }
      J = { kep, kulcs, seed: ment.m, img, O, S, mag, zaj, ZW, darabok, talca: tal, tx: 0, mutat: new Map(), fogott: null, V: null, kesz: false };
      felvag();
      const tg = J.tabla.getContext("2d");
      for (const id of ment.h || []) { const d = J.darabok[id]; if (!d || d.helyen) continue; d.helyen = true; tg.drawImage(d.kep, d.x0, d.y0); }
      J.talca = J.talca.filter(id => !J.darabok[id].helyen);
      allapotKi(); meretez();
    }, 30);
    img.onerror = () => kiir("A kép nem tölthető be");
    img.src = kep.url ? kep.url.kesz : `../kepek/${kep.id}/kesz.jpg`;
  }
  function mentes() {
    const h = J.darabok.filter(d => d.helyen).map(d => d.id);
    try { localStorage.setItem(J.kulcs, JSON.stringify({ m: J.seed, h })); localStorage.setItem(J.kulcs + "_p", h.length / J.darabok.length); } catch (e) {}
  }
  function allapotKi() { const db = J.darabok.filter(d => d.helyen).length; $("#szazalek").textContent = `${db}/${J.darabok.length}`; }

  // a helper shows only a few pieces: Szám (1 coin) = 1 piece numbered on the tray and on its place, Kép (3 coins) = 3 places get their picture
  // uses one from the stock; with none left it costs coins (Szám 1, Kép 3), like buying it in the shop
  function segit(fajta, kulcs, ar, db) {
    if (!J || !L) return;
    const van = KESZLET.get(kulcs) > 0;
    if (!van && KESZLET.get("erme") < ar) { uzen(`Elfogyott a ${fajta === "szam" ? "Szám" : "Kép"} segítséged, és nincs elég festékérméd (${ar} kell). A Boltban vásárolhatsz.`); return; }
    const { rek } = talcaMeret(), i0 = Math.max(0, Math.floor((J.tx - 8) / rek)), i1 = Math.min(J.talca.length, Math.ceil((J.tx + L.W) / rek));
    const sor = [...J.talca.slice(i0, i1), ...J.talca.slice(0, i0), ...J.talca.slice(i1)].filter(id => !J.mutat.has(id)).slice(0, db);
    if (!sor.length) { uzen("Nincs több darab"); return; }
    if (van) KESZLET.add(kulcs, -1); else { KESZLET.add("erme", -ar); uzen(`${ar} festékérme levonva`); } hang("erme", .7);
    for (const id of sor) J.mutat.set(id, fajta);
    const d = J.darabok[sor[0]], V = J.V, x = V.x + (d.x0 + d.kx) * V.z, y = V.y + (d.y0 + d.ky) * V.z;   // bring its place into view
    if (x < 20 || x > L.W - 20 || y < 20 || y > L.talcaY - 20) { V.x += L.W / 2 - x; V.y += L.talcaY / 2 - y; korlat(); }
    rajzol();
  }

  function zajf(c, u, v) {
    const Z = J.zaj[c], W = J.ZW, i = Math.floor(u), j = Math.floor(v), fu = u - i, fv = v - j;
    const su = fu * fu * (3 - 2 * fu), sv = fv * fv * (3 - 2 * fv), a = (j + 1) * W + i + 1;
    return (Z[a] * (1 - su) + Z[a + 1] * su) * (1 - sv) + (Z[a + W] * (1 - su) + Z[a + W + 1] * su) * sv;
  }
  // classic jigsaw knobs: on every long enough shared edge one piece gets a round tab (with a narrower neck) that
  // sits in a matching hollow of its neighbour; the side is chosen by the seed, and a tab that would reach into a
  // third piece or off the board is tried the other way round or left out
  function fulek(lab, BW, BH, cw, ch) {
    const P = J.darabok.length, el = new Map(), cx = new Float64Array(P), cy = new Float64Array(P), cn = new Float64Array(P);
    for (let y = 0; y < BH; y++) for (let x = 0; x < BW; x++) {
      const a = lab[y * BW + x]; cx[a] += x; cy[a] += y; cn[a]++;
      for (const q of [x < BW - 1 ? lab[y * BW + x + 1] : a, y < BH - 1 ? lab[(y + 1) * BW + x] : a]) {
        if (q === a) continue; const k = Math.min(a, q) * P + Math.max(a, q); let e = el.get(k); if (!e) el.set(k, e = { sx: 0, sy: 0, n: 0, px: [] });
        e.sx += x; e.sy += y; e.n++; if (e.n % 3 === 0) e.px.push(x, y);
      }
    }
    const m = Math.min(cw, ch), rnd = rnd32(J.seed ^ 0x5bd1e995), jelolt = [];
    for (const [k, e] of [...el].sort((a, b) => a[0] - b[0])) {
      if (e.n < m * .55) continue;
      const a = Math.floor(k / P), b = k % P, ex = e.sx / e.n, ey = e.sy / e.n;
      let Mx = ex, My = ey, be = 1e18;   // the edge point nearest the middle of the shared edge
      for (let i = 0; i < e.px.length; i += 2) { const d = (e.px[i] - ex) ** 2 + (e.px[i + 1] - ey) ** 2; if (d < be) { be = d; Mx = e.px[i]; My = e.px[i + 1]; } }
      const r = Math.min(m * .15, e.n * .2), elso = rnd() < .5;
      for (const [f, t] of elso ? [[a, b], [b, a]] : [[b, a], [a, b]]) {
        let nx = cx[t] / cn[t] - cx[f] / cn[f], ny = cy[t] / cn[t] - cy[f] / cn[f]; const nl = Math.hypot(nx, ny) || 1; nx /= nl; ny /= nl;
        const Cx = Mx + nx * r * 1.05, Cy = My + ny * r * 1.05, R = r * 1.1;
        const x0 = Math.floor(Math.min(Mx, Cx) - R - 2), x1 = Math.ceil(Math.max(Mx, Cx) + R + 2), y0 = Math.floor(Math.min(My, Cy) - R - 2), y1 = Math.ceil(Math.max(My, Cy) + R + 2);
        if (x0 < 1 || y0 < 1 || x1 > BW - 2 || y1 > BH - 2) continue;
        const pix = []; let idegen = 0;
        for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
          const dx = x - Mx, dy = y - My, along = dx * nx + dy * ny, side = Math.abs(dx * -ny + dy * nx);
          const fej = (x - Cx) ** 2 + (y - Cy) ** 2 <= r * r, nyak = along > -r * .35 && along < r * 1.05 && side < r * .55;
          if (!fej && !nyak) continue;
          const l = lab[y * BW + x]; if (l === t) pix.push(y * BW + x); else if (l !== f) idegen++;
        }
        if (idegen > pix.length * .02 || pix.length < r * r) continue;
        for (const p of pix) lab[p] = f; jelolt.push(t); break;
      }
    }
  }
  function felvag() {
    const img = J.img, sk = Math.min(1, 1600 / Math.max(img.width, img.height));
    const BW = Math.round(img.width * sk), BH = Math.round(img.height * sk), O = J.O, S = J.S, cw = BW / O, ch = BH / S, N = BW * BH;
    const lab = new Int16Array(N), mag = J.mag;
    for (let y = 0; y < BH; y++) for (let x = 0; x < BW; x++) {
      const u = x / cw, v = y / ch;
      const wu = u + .3 * zajf(0, u * 1.4, v * 1.4) + .1 * zajf(2, u * 3.5, v * 3.5);
      const wv = v + .3 * zajf(1, u * 1.4, v * 1.4) + .1 * zajf(3, u * 3.5, v * 3.5);
      const ci = Math.min(O - 1, Math.max(0, Math.floor(wu))), cj = Math.min(S - 1, Math.max(0, Math.floor(wv)));
      let best = 1e18, bi = cj * O + ci;
      for (let j = Math.max(0, cj - 1); j <= Math.min(S - 1, cj + 1); j++) for (let i = Math.max(0, ci - 1); i <= Math.min(O - 1, ci + 1); i++) {
        const m = mag[j * O + i], dx = (wu - m[0]) * cw, dy = (wv - m[1]) * ch, e = dx * dx + dy * dy;
        if (e < best) { best = e; bi = j * O + i; }
      }
      lab[y * BW + x] = bi;
    }
    // tiny cut-off islands join the piece around them, so every piece is one solid shape
    const latott = new Uint8Array(N), sor = new Int32Array(N), kicsi = cw * ch * .25;
    const szigetek = () => { latott.fill(0); for (let p0 = 0; p0 < N; p0++) {
      if (latott[p0]) continue;
      const id = lab[p0]; let n = 0, h = 0, uj = -1; sor[n++] = p0; latott[p0] = 1;
      while (h < n) {
        const p = sor[h++], x = p % BW;
        if (x > 0) { const q = p - 1; if (lab[q] === id) { if (!latott[q]) { latott[q] = 1; sor[n++] = q; } } else uj = lab[q]; }
        if (x < BW - 1) { const q = p + 1; if (lab[q] === id) { if (!latott[q]) { latott[q] = 1; sor[n++] = q; } } else uj = lab[q]; }
        if (p >= BW) { const q = p - BW; if (lab[q] === id) { if (!latott[q]) { latott[q] = 1; sor[n++] = q; } } else uj = lab[q]; }
        if (p < N - BW) { const q = p + BW; if (lab[q] === id) { if (!latott[q]) { latott[q] = 1; sor[n++] = q; } } else uj = lab[q]; }
      }
      if (n < kicsi && uj >= 0) for (let i = 0; i < n; i++) lab[sor[i]] = uj;
    } };
    szigetek(); fulek(lab, BW, BH, cw, ch); szigetek();
    const kc = document.createElement("canvas"); kc.width = BW; kc.height = BH;
    const kg = kc.getContext("2d", { willReadFrequently: true }); kg.drawImage(img, 0, 0, BW, BH);
    const px = kg.getImageData(0, 0, BW, BH).data;
    const dob = J.darabok.map(() => ({ x0: 1e9, y0: 1e9, x1: -1, y1: -1, sx: 0, sy: 0, n: 0 }));
    for (let y = 0; y < BH; y++) for (let x = 0; x < BW; x++) { const b = dob[lab[y * BW + x]]; if (x < b.x0) b.x0 = x; if (x > b.x1) b.x1 = x; if (y < b.y0) b.y0 = y; if (y > b.y1) b.y1 = y; b.sx += x; b.sy += y; b.n++; }
    const vc = document.createElement("canvas"); vc.width = BW; vc.height = BH; const vg = vc.getContext("2d"), vd = vg.createImageData(BW, BH);
    for (let y = 0; y < BH - 1; y++) for (let x = 0; x < BW - 1; x++) { const a = lab[y * BW + x]; if (a !== lab[y * BW + x + 1] || a !== lab[(y + 1) * BW + x]) { const i = (y * BW + x) * 4; vd.data[i] = 190; vd.data[i + 1] = 168; vd.data[i + 2] = 130; vd.data[i + 3] = 255; } }
    vg.putImageData(vd, 0, 0);
    const tc = document.createElement("canvas"); tc.width = BW; tc.height = BH;
    let maxW = 0, maxH = 0;
    for (const d of J.darabok) {
      const b = dob[d.id], w = b.x1 - b.x0 + 1, h = b.y1 - b.y0 + 1, c = document.createElement("canvas"); c.width = w; c.height = h;
      const g = c.getContext("2d"), im = g.createImageData(w, h), id = d.id;
      for (let y = b.y0; y <= b.y1; y++) for (let x = b.x0; x <= b.x1; x++) {
        const p = y * BW + x; if (lab[p] !== id) continue;
        const sz = x === 0 || y === 0 || x === BW - 1 || y === BH - 1 || lab[p - 1] !== id || lab[p + 1] !== id || lab[p - BW] !== id || lab[p + BW] !== id;
        const s = p * 4, t = ((y - b.y0) * w + x - b.x0) * 4, k = sz ? .45 : 1;
        im.data[t] = px[s] * k; im.data[t + 1] = px[s + 1] * k; im.data[t + 2] = px[s + 2] * k; im.data[t + 3] = 255;
      }
      g.putImageData(im, 0, 0);
      let mx = Math.round(b.sx / b.n), my = Math.round(b.sy / b.n);
      if (lab[my * BW + mx] !== id) { let be = 1e18, bx = mx, by = my;
        for (let y = b.y0; y <= b.y1; y++) for (let x = b.x0; x <= b.x1; x++) if (lab[y * BW + x] === id) { const e = (x - mx) ** 2 + (y - my) ** 2; if (e < be) { be = e; bx = x; by = y; } }
        mx = bx; my = by; }
      Object.assign(d, { kep: c, x0: b.x0, y0: b.y0, w, h, kx: mx - b.x0, ky: my - b.y0 });
      maxW = Math.max(maxW, w); maxH = Math.max(maxH, h);
    }
    Object.assign(J, { BW, BH, cw, ch, vonal: vc, tabla: tc, maxW, maxH });
  }

  function meretez() {
    if (!J) return;
    dpr = Math.min(devicePixelRatio || 1, 2.5);
    const W = doboz.clientWidth, H = doboz.clientHeight; if (!W || !H) return;
    vaszon.width = W * dpr; vaszon.height = H * dpr;
    const talcaH = Math.max(96, Math.min(160, H * .22)), talcaY = H - talcaH;
    const tablaY = talcaY - 34;   // a strip above the tray holds the "placed / all" counter
    $("#szazalek").style.top = (talcaY - 17) + "px";
    const z0 = Math.min((W - 16) / J.BW, (tablaY - 16) / J.BH), zmax = Math.max(z0 * 1.5, 80 / Math.min(J.cw, J.ch));
    L = { W, H, talcaH, talcaY, tablaY, z0, zmax };
    if (!J.V || J.V.z < z0) J.V = { z: z0, x: (W - J.BW * z0) / 2, y: (tablaY - J.BH * z0) / 2 };
    korlat(); rajzol();
  }
  addEventListener("resize", () => { if (J && $("#festo").classList.contains("lat")) meretez(); });
  function korlat() {
    const V = J.V, bw = J.BW * V.z, bh = J.BH * V.z, aw = L.W, ah = L.tablaY;
    V.x = bw <= aw - 16 ? (aw - bw) / 2 : Math.min(8, Math.max(aw - 8 - bw, V.x));
    V.y = bh <= ah - 16 ? (ah - bh) / 2 : Math.min(8, Math.max(ah - 8 - bh, V.y));
  }
  function zoom(nz, kx, ky) {
    const V = J.V; nz = Math.max(L.z0, Math.min(L.zmax, nz));
    const ix = (kx - V.x) / V.z, iy = (ky - V.y) / V.z; V.z = nz; V.x = kx - ix * nz; V.y = ky - iy * nz; korlat(); rajzol();
  }
  function szamJel(x, y, n, r) {
    cx.beginPath(); cx.arc(x, y, r, 0, 7); cx.fillStyle = "#fbf1dfe6"; cx.fill(); cx.strokeStyle = "#225c55"; cx.lineWidth = Math.max(1, r * .12); cx.stroke();
    cx.fillStyle = "#263b35"; cx.font = `800 ${r * (n > 99 ? .8 : 1.05)}px -apple-system,Segoe UI,sans-serif`; cx.textAlign = "center"; cx.textBaseline = "middle";
    cx.fillText(n, x, y + r * .05);
  }
  function rajzol() { if (!kerKert) { kerKert = true; requestAnimationFrame(() => { kerKert = false; rajz(); }); } }
  function talcaMeret() { const kt = Math.min(J.V.z, (L.talcaH - 20) / J.maxH, 1.2); return { kt, rek: J.maxW * kt + 6 }; }
  function rajz() {
    if (!J || !L) return;
    const { W, H, talcaY, talcaH } = L, V = J.V, z = V.z, bw = J.BW * z, bh = J.BH * z, r = Math.min(J.cw, J.ch) * .2 * z;
    cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, W, H);
    cx.save(); cx.beginPath(); cx.rect(0, 0, W, talcaY); cx.clip();
    cx.fillStyle = "#fff"; cx.fillRect(V.x, V.y, bw, bh);
    cx.imageSmoothingQuality = "high";
    cx.drawImage(J.vonal, V.x, V.y, bw, bh);
    cx.drawImage(J.tabla, V.x, V.y, bw, bh);
    for (const [id, f] of J.mutat) {
      const d = J.darabok[id]; if (d.helyen) continue;
      if (f === "kep") { cx.globalAlpha = .4; cx.drawImage(d.kep, V.x + d.x0 * z, V.y + d.y0 * z, d.w * z, d.h * z); cx.globalAlpha = 1; }
      else szamJel(V.x + (d.x0 + d.kx) * z, V.y + (d.y0 + d.ky) * z, id + 1, Math.max(9, r));
    }
    cx.restore();
    cx.fillStyle = "#efe2cb"; cx.fillRect(0, talcaY, W, talcaH); cx.fillStyle = "#d9bf94"; cx.fillRect(0, talcaY, W, 2);
    const tal = J.talca.filter(id => !J.fogott || J.fogott.d.id !== id), { kt, rek } = talcaMeret();
    J.tx = Math.max(0, Math.min(J.tx, tal.length * rek + 16 - W));
    const i0 = Math.max(0, Math.floor((J.tx - 8) / rek)), i1 = Math.min(tal.length, Math.ceil((J.tx + W) / rek));
    for (let i = i0; i < i1; i++) {
      const d = J.darabok[tal[i]], x = 8 + i * rek - J.tx + (rek - 6 - d.w * kt) / 2, y = talcaY + (talcaH - d.h * kt) / 2;
      cx.drawImage(d.kep, x, y, d.w * kt, d.h * kt);
      if (J.mutat.get(d.id) === "szam") szamJel(x + d.kx * kt, y + d.ky * kt, d.id + 1, Math.max(9, Math.min(J.cw, J.ch) * .2 * kt));
    }
    if (!tal.length && !J.fogott) { cx.fillStyle = "#6f7d77"; cx.font = "700 15px -apple-system,Segoe UI,sans-serif"; cx.textAlign = "center"; cx.textBaseline = "middle"; cx.fillText("Minden darab a helyén", W / 2, talcaY + talcaH / 2); }
    if (J.fogott) {
      const f = J.fogott; cx.save(); cx.shadowColor = "#0006"; cx.shadowBlur = 14; cx.shadowOffsetY = 6;
      cx.drawImage(f.d.kep, f.x, f.y, f.d.w * z, f.d.h * z); cx.restore();
      if (J.mutat.get(f.d.id) === "szam") szamJel(f.x + f.d.kx * z, f.y + f.d.ky * z, f.d.id + 1, Math.max(9, r));
    }
  }

  const ujjak = new Map(); let mozd = null;
  const pont = e => { const r = vaszon.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  vaszon.addEventListener("pointerdown", e => {
    if (!J || !L) return;
    try { vaszon.setPointerCapture(e.pointerId); } catch (_) { }
    const [x, y] = pont(e); ujjak.set(e.pointerId, [x, y]);
    if (ujjak.size === 2 && (!mozd || mozd.mod !== "fog")) {
      const [a, b] = [...ujjak.values()];
      mozd = { mod: "csip", d0: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, z0: J.V.z, mx: (a[0] + b[0]) / 2, my: (a[1] + b[1]) / 2, vx: J.V.x, vy: J.V.y }; return;
    }
    if (ujjak.size > 1) return;
    mozd = { id: e.pointerId, eger: e.pointerType === "mouse", x0: x, y0: y, tx0: J.tx, vx: J.V.x, vy: J.V.y, mod: null, darab: null, talcan: y >= L.talcaY };
    if (mozd.talcan) { const { kt, rek } = talcaMeret(), i = Math.floor((x + J.tx - 8) / rek);
      if (i >= 0 && i < J.talca.length) { const d = J.darabok[J.talca[i]]; mozd.darab = d;
        // did the press land on the piece itself (not the empty space around it)? then it is picked up whichever way it moves
        const px = (x - (8 + i * rek - J.tx + (rek - 6 - d.w * kt) / 2)) / kt, py = (y - (L.talcaY + (L.talcaH - d.h * kt) / 2)) / kt;
        if (px >= 0 && py >= 0 && px < d.w && py < d.h) { try { mozd.rajta = d.kep.getContext("2d").getImageData(px | 0, py | 0, 1, 1).data[3] > 0; } catch (e2) {} }
        if (J.mutat.get(d.id) === "szam" && Math.hypot(px - d.kx, py - d.ky) * kt < Math.max(9, Math.min(J.cw, J.ch) * .2 * kt) + 2) mozd.rajta = true; } }
  });
  vaszon.addEventListener("pointermove", e => {
    if (!mozd || !ujjak.has(e.pointerId)) return;
    const [x, y] = pont(e); ujjak.set(e.pointerId, [x, y]); const m = mozd;
    if (m.mod === "csip") {
      if (ujjak.size < 2) return; const [a, b] = [...ujjak.values()];
      const d = Math.hypot(a[0] - b[0], a[1] - b[1]), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
      const V = J.V, nz = Math.max(L.z0, Math.min(L.zmax, m.z0 * d / m.d0)), ix = (m.mx - m.vx) / m.z0, iy = (m.my - m.vy) / m.z0;
      V.z = nz; V.x = mx - ix * nz; V.y = my - iy * nz; korlat(); rajzol(); return;
    }
    if (e.pointerId !== m.id) return;
    const dx = x - m.x0, dy = y - m.y0;
    if (!m.mod && Math.hypot(dx, dy) > 6) m.mod = m.talcan ? (m.darab && (m.rajta || Math.abs(dy) > Math.abs(dx) * .6) ? "fog" : "gorget") : "mozgat";
    if (m.mod === "gorget") { J.tx = m.tx0 - dx; rajzol(); }
    if (m.mod === "mozgat") { J.V.x = m.vx + dx; J.V.y = m.vy + dy; korlat(); rajzol(); }
    if (m.mod === "fog") { const d = m.darab, z = J.V.z; if (!J.fogott) J.fogott = { d }; J.fogott.x = x - d.kx * z; J.fogott.y = y - d.ky * z - (m.eger ? 0 : 50); rajzol(); }
  });
  function elenged(e) {
    if (!ujjak.has(e.pointerId)) return;
    ujjak.delete(e.pointerId);
    const m = mozd; if (!m) return;
    if (m.mod === "csip") { if (!ujjak.size) mozd = null; return; }
    if (e.pointerId !== m.id) return;
    if (J && J.fogott) {
      const f = J.fogott, d = f.d, V = J.V, ix = (f.x - V.x) / V.z, iy = (f.y - V.y) / V.z;
      if (Math.hypot(ix - d.x0, iy - d.y0) < Math.min(J.cw, J.ch) * .35) {   // close enough: it snaps in
        d.helyen = true; J.talca = J.talca.filter(id => id !== d.id); J.mutat.delete(d.id);
        J.tabla.getContext("2d").drawImage(d.kep, d.x0, d.y0);
        hang("illeszt_" + (1 + (d.id % 3)), .8); if (navigator.vibrate) navigator.vibrate(15);
        mentes(); allapotKi();
      } else if (f.y + d.ky * V.z < L.talcaY) hang("rossz_mezo", .35);
      J.fogott = null; rajzol();
      if (!J.kesz && J.darabok.every(x => x.helyen)) kesz();
    }
    mozd = null;
  }
  vaszon.addEventListener("pointerup", elenged); vaszon.addEventListener("pointercancel", elenged);
  vaszon.addEventListener("wheel", e => { if (!J || !L) return; e.preventDefault(); const [x, y] = pont(e);
    if (y >= L.talcaY) { J.tx += e.deltaY + e.deltaX; rajzol(); return; }   // over the tray the wheel scrolls the pieces
    zoom(J.V.z * Math.exp(-e.deltaY * .0015), x, y); }, { passive: false });

  function kesz() {
    J.kesz = true; hang("kep_kesz", .8);
    const V = J.V; V.z = L.z0; korlat(); rajzol();
    setTimeout(() => {
      const f = document.createElement("div"); f.className = "fatyol2";
      f.innerHTML = `<div class="infolap"><h3>Kész! 🎉</h3><p class="bolt-p">${J ? J.darabok.length : ""} darab a helyén.</p><button class="gomb k-masod">Vissza</button></div>`;
      f.onclick = e => { if (e.target === f || e.target.closest(".gomb")) { f.remove(); mutat($("#festo .vissza").dataset.ugras || "kepter"); } };
      document.body.appendChild(f);
    }, 600);
  }
  return { nyit, leall() { J = null; L = null; mozd = null; ujjak.clear(); }, teszt: () => ({ J, L, talcaMeret }) };
})();
