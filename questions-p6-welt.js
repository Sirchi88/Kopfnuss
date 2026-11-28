// KOPFNUSS – Paket 6: Welt & Reisen + Erdkunde
(() => {
const { gen, rows, sh } = window.KN_GEN;
const Q = window.QUESTIONS;

/* ===== WELT ===== */
const CITY = rows(`
Salamanca|Spanien
Bilbao|Spanien
Toledo|Spanien
Córdoba|Spanien
Alicante|Spanien
Pisa|Italien
Siena|Italien
Genua|Italien
Bari|Italien
Rimini|Italien
Sorrent|Italien
Catania|Italien
Coimbra|Portugal
Lagos (Algarve)|Portugal
Avignon|Frankreich
Cannes|Frankreich
Toulouse|Frankreich
Lille|Frankreich
Nantes|Frankreich
Chamonix|Frankreich
Lugano|Schweiz
Zermatt|Schweiz
St. Moritz|Schweiz
Davos|Schweiz
Interlaken|Schweiz
Hallstatt|Österreich
Kitzbühel|Österreich
Bregenz|Österreich
Klagenfurt|Österreich
Ischgl|Österreich
Posen|Polen
Lodz|Polen
Karlsbad|Tschechien
Krummau|Tschechien
Debrecen|Ungarn
Brașov|Rumänien
Sibiu (Hermannstadt)|Rumänien
Varna|Bulgarien
Plowdiw|Bulgarien
Zadar|Kroatien
Pula|Kroatien
Rovinj|Kroatien
Kotor|Montenegro
Budva|Montenegro
Mostar|Bosnien und Herzegowina
Ohrid|Nordmazedonien
Saranda|Albanien
Heraklion|Griechenland
Patras|Griechenland
Bodrum|Türkei
Alanya|Türkei
Kappadokien (Göreme)|Türkei
Uppsala|Schweden
Kiruna|Schweden
Trondheim|Norwegen
Tromsø|Norwegen
Odense|Dänemark
Turku|Finnland
Rovaniemi|Finnland
Tartu|Estland
Kaunas|Litauen
Edinburgh|Vereinigtes Königreich
Oxford|Vereinigtes Königreich
Cambridge|Vereinigtes Königreich
Brighton|Vereinigtes Königreich
Belfast|Vereinigtes Königreich
Galway|Irland
Maastricht|Niederlande
Haarlem|Niederlande
Groningen|Niederlande
Lüttich|Belgien
Esch-sur-Alzette|Luxemburg
Agadir|Marokko
Fès|Marokko
Hurghada|Ägypten
Scharm El-Scheich|Ägypten
Sousse|Tunesien
Durban|Südafrika
Mombasa|Kenia
Sansibar-Stadt|Tansania
Tel Aviv|Israel
Petra (Wadi Musa)|Jordanien
Isfahan|Iran
Samarkand|Usbekistan
Goa (Panaji)|Indien
Jaipur|Indien
Agra|Indien
Kathmandu|Nepal
Siem Reap|Kambodscha
Hoi An|Vietnam
Da Nang|Vietnam
Krabi|Thailand
Pattaya|Thailand
Penang (George Town)|Malaysia
Cebu|Philippinen
Yogyakarta|Indonesien
Hiroshima|Japan
Nara|Japan
Sapporo|Japan
Xi'an|China
Guilin|China
Macau|China
Perth|Australien
Brisbane|Australien
Cairns|Australien
Queenstown|Neuseeland
Rotorua|Neuseeland
Quebec|Kanada
Calgary|Kanada
Boston|USA
New Orleans|USA
Nashville|USA
Honolulu|USA
Orlando|USA
San Diego|USA
Tulum|Mexiko
Guadalajara|Mexiko
Cartagena|Kolumbien
Valparaíso|Chile
Mendoza|Argentinien
Ushuaia|Argentinien
Salvador da Bahia|Brasilien
Florianópolis|Brasilien
Montevideo|Uruguay
La Paz|Bolivien
Quito|Ecuador
Trinidad (Kuba)|Kuba
Varadero|Kuba
Montego Bay|Jamaika
Oranjestad|Aruba (Niederlande)
`);
gen('welt', CITY, r => `In welchem Land liegt ${r[0]}?`);

const WONDER = rows(`
Machu Picchu|Peru
Angkor Wat|Kambodscha
Petra|Jordanien
Taj Mahal|Indien
Chichén Itzá|Mexiko
Stonehenge|England
Akropolis|Griechenland
Sagrada Família|Spanien
Schloss Neuschwanstein|Deutschland
Uluru (Ayers Rock)|Australien
Moai-Statuen der Osterinsel|Chile
Great Barrier Reef|Australien
Halong-Bucht|Vietnam
Borobudur|Indonesien
Mont-Saint-Michel|Frankreich
Atomium|Belgien
Golden Gate Bridge|USA
Opernhaus von Sydney|Australien
Hagia Sophia|Türkei
Pamukkale|Türkei
Meteora-Klöster|Griechenland
Cliffs of Moher|Irland
Plitvicer Seen|Kroatien
Schloss Bran („Dracula-Schloss“)|Rumänien
Salzbergwerk Wieliczka|Polen
Blaue Lagune|Island
Galápagos-Inseln|Ecuador
Salar de Uyuni (Salzwüste)|Bolivien
Serengeti|Tansania
Tempel von Abu Simbel|Ägypten
Sphinx von Gizeh|Ägypten
Mount Fuji|Japan
Chinesische Mauer|China
Terrakotta-Armee|China
Tempelstadt Bagan|Myanmar
Yellowstone-Nationalpark|USA
Grand Canyon|USA
Banff-Nationalpark|Kanada
Tafelberg|Südafrika
Iguazú-Wasserfälle|Argentinien & Brasilien
Niagarafälle|Kanada & USA
Victoriafälle|Sambia & Simbabwe
Alhambra|Spanien
Kölner Dom|Deutschland
Wartburg|Deutschland
Sanssouci|Deutschland
Schloss Versailles|Frankreich
Mont Blanc-Gipfelbahn Aiguille du Midi|Frankreich
Big Ben|England
Edinburgh Castle|Schottland
Giant's Causeway|Nordirland
Fjord Geirangerfjord|Norwegen
Nyhavn|Dänemark
Kremlin & Roter Platz|Russland
Burj Khalifa|Vereinigte Arabische Emirate
Scheich-Zayid-Moschee|Vereinigte Arabische Emirate
Freiheitsstatue|USA
Mount Rushmore|USA
Christusstatue Cristo Redentor|Brasilien
Teotihuacán-Pyramiden|Mexiko
`);
gen('welt', WONDER, r => `In welchem Land befindet sich: ${r[0]}?`);

const KFZ = rows(`
D|Deutschland
A|Österreich
CH|Schweiz
F|Frankreich
I|Italien
E|Spanien
NL|Niederlande
B|Belgien
L|Luxemburg
PL|Polen
CZ|Tschechien
H|Ungarn
GB (bzw. UK)|Vereinigtes Königreich
IRL|Irland
DK|Dänemark
S|Schweden
N|Norwegen
FIN|Finnland
GR|Griechenland
TR|Türkei
HR|Kroatien
SLO|Slowenien
P|Portugal
RO|Rumänien
BG|Bulgarien
SK|Slowakei
SRB|Serbien
BIH|Bosnien und Herzegowina
M|Malta
IS|Island
FL|Liechtenstein
MC|Monaco
V|Vatikanstadt
RUS|Russland
UA|Ukraine
`);
gen('welt', KFZ, r => `Zu welchem Land gehört das Auto-Länderkennzeichen „${r[0]}“?`);
gen('welt', KFZ, r => `Welches Länderkennzeichen hat ein Auto aus ${r[1] === 'Vereinigtes Königreich' ? 'dem Vereinigten Königreich' : r[1] === 'Vatikanstadt' ? 'der Vatikanstadt' : r[1] === 'Slowakei' ? 'der Slowakei' : r[1] === 'Ukraine' ? 'der Ukraine' : r[1] === 'Türkei' ? 'der Türkei' : r[1] === 'Schweiz' ? 'der Schweiz' : r[1] === 'Niederlande' ? 'den Niederlanden' : r[1]}?`, 0);

const TLD = rows(`
.de|Deutschland
.at|Österreich
.ch|Schweiz
.es|Spanien
.fr|Frankreich
.it|Italien
.nl|Niederlande
.be|Belgien
.pl|Polen
.cz|Tschechien
.se|Schweden
.no|Norwegen
.dk|Dänemark
.fi|Finnland
.uk|Vereinigtes Königreich
.ie|Irland
.pt|Portugal
.gr|Griechenland
.tr|Türkei
.ru|Russland
.cn|China
.jp|Japan
.in|Indien
.br|Brasilien
.mx|Mexiko
.ca|Kanada
.au|Australien
.nz|Neuseeland
.za|Südafrika
.eg|Ägypten
.ar|Argentinien
.tv|Tuvalu
.me|Montenegro
.ly|Libyen
.hr|Kroatien
.hu|Ungarn
`);
gen('welt', TLD, r => `Zu welchem Land gehört die Internet-Endung „${r[0]}“?`);

const FLAG = rows(`
Rot-Weiß-Rot waagerecht|Österreich
Rotes Ahornblatt|Kanada
Roter Kreis auf Weiß|Japan
Weißes quadratisches Kreuz auf Rot|Schweiz
Weißes skandinavisches Kreuz auf Rot|Dänemark
Blaues Kreuz auf Weiß|Finnland
Gelbes Kreuz auf Blau|Schweden
Blaues Kreuz mit weißem Rand auf Rot|Norwegen
Rotes Kreuz mit weißem Rand auf Blau|Island
Grüne Zeder zwischen roten Streifen|Libanon
Blauer Davidstern auf Weiß|Israel
Schwarz-Rot-Gold waagerecht|Deutschland
Schwarz-Gelb-Rot senkrecht|Belgien
Grün-Weiß-Rot senkrecht|Italien
Blau-Weiß-Rot senkrecht|Frankreich
Rot-Weiß-Blau waagerecht|Niederlande
Grün-Weiß-Orange senkrecht|Irland
Weiß-Rot waagerecht|Polen
Weißer Halbmond mit Stern auf Rot|Türkei
Grün mit gelber Raute und blauer Himmelskugel|Brasilien
Roter Kreis auf Grün|Bangladesch
Safran-Weiß-Grün mit blauem Rad|Indien
Adler auf einem Kaktus in der Mitte|Mexiko
Fünf gelbe Sterne auf Rot|China
Kreis aus Rot und Blau mit vier schwarzen Zeichen|Südkorea
Blau-Gelb waagerecht|Ukraine
Rot-Weiß-Blau mit rot-weißem Schachbrettwappen|Kroatien
Hellblau-Weiß-Hellblau mit Sonne|Argentinien
Blau-weiße Streifen mit Kreuz in der Ecke|Griechenland
Sternenbanner mit 50 Sternen|USA
`);
gen('welt', FLAG, r => `Welches Land hat diese Flagge: ${r[0]}?`);

const AIR = rows(`
FRA|Frankfurt
MUC|München
BER|Berlin
HAM|Hamburg
DUS|Düsseldorf
CGN|Köln/Bonn
STR|Stuttgart
LHR|London-Heathrow
CDG|Paris
JFK|New York
LAX|Los Angeles
DXB|Dubai
AMS|Amsterdam
IST|Istanbul
PMI|Palma de Mallorca
BCN|Barcelona
MAD|Madrid
FCO|Rom
VIE|Wien
ZRH|Zürich
CPH|Kopenhagen
SIN|Singapur
BKK|Bangkok
SYD|Sydney
ORD|Chicago
MIA|Miami
LIS|Lissabon
ATH|Athen
AYT|Antalya
HRG|Hurghada
DOH|Doha
NCE|Nizza
LPA|Gran Canaria
TFS|Teneriffa Süd
HND|Tokio-Haneda
`);
gen('welt', AIR, r => `Zu welcher Stadt gehört der Flughafen-Code „${r[0]}“?`);
gen('welt', AIR, r => `Welchen Flughafen-Code hat ${r[1]}?`, 0);

const ISLE = rows(`
Ibiza|Spanien
Menorca|Spanien
Lanzarote|Spanien
Fuerteventura|Spanien
La Palma|Spanien
Sardinien|Italien
Sizilien|Italien
Capri|Italien
Elba|Italien
Ischia|Italien
Korsika|Frankreich
Martinique|Frankreich
Réunion|Frankreich
Kreta|Griechenland
Rhodos|Griechenland
Korfu|Griechenland
Mykonos|Griechenland
Zakynthos|Griechenland
Kos|Griechenland
Naxos|Griechenland
Madeira|Portugal
Azoren|Portugal
Sylt|Deutschland
Rügen|Deutschland
Fehmarn|Deutschland
Norderney|Deutschland
Helgoland|Deutschland
Bornholm|Dänemark
Grönland|Dänemark
Färöer|Dänemark
Gotland|Schweden
Spitzbergen|Norwegen
Krk|Kroatien
Hvar|Kroatien
Djerba|Tunesien
Sansibar|Tansania
Bali|Indonesien
Lombok|Indonesien
Koh Samui|Thailand
Koh Phangan|Thailand
Langkawi|Malaysia
Boracay|Philippinen
Hokkaido|Japan
Okinawa|Japan
Tasmanien|Australien
Hawaii (Big Island)|USA
Key West|USA
Galápagos|Ecuador
Osterinsel|Chile
Isla Margarita|Venezuela
`);
gen('welt', ISLE, r => `Zu welchem Land gehört die Insel ${r[0]}?`);

const FEST = rows(`
Oktoberfest|Deutschland
La Tomatina (Tomatenschlacht)|Spanien
Holi (Fest der Farben)|Indien
Diwali (Lichterfest)|Indien
Día de los Muertos|Mexiko
Karneval in Rio|Brasilien
Thanksgiving|USA
Songkran (Wasserfest)|Thailand
Hanami (Kirschblütenfest)|Japan
Mittsommerfest|Schweden
St. Patrick's Day|Irland
Guy Fawkes Night|England
Las Fallas|Spanien
San Fermín (Stierlauf)|Spanien
Koningsdag|Niederlande
Burns Night|Schottland
Inti Raymi (Sonnenfest)|Peru
Karneval von Venedig|Italien
Chinesisches Neujahr (Frühlingsfest)|China
Cannstatter Wasen|Deutschland
`);
gen('welt', FEST, r => `Wo wird ${r[0]} traditionell gefeiert?`);

const GREET = rows(`
Hola|Spanisch
Bonjour|Französisch
Ciao|Italienisch
Olá|Portugiesisch
Hallo / Goedendag|Niederländisch
Hej|Schwedisch
Merhaba|Türkisch
Dzień dobry|Polnisch
Dobrý den|Tschechisch
Jó napot|Ungarisch
Kalimera|Griechisch
Namaste|Hindi
Konnichiwa|Japanisch
Ni hao|Chinesisch
Annyeong|Koreanisch
Sawasdee|Thailändisch
Jambo|Suaheli
Shalom|Hebräisch
Salam|Arabisch & Persisch
Privet|Russisch
Aloha|Hawaiisch
Kia ora|Maori
Moin|Norddeutsch
Grüezi|Schweizerdeutsch
Servus|Bairisch & Österreichisch
`);
gen('welt', GREET, r => `In welcher Sprache grüßt man mit „${r[0]}“?`);

/* ===== ERDKUNDE ===== */
const RIVER = rows(`
Köln|Rhein
Düsseldorf|Rhein
Bonn|Rhein
Mainz|Rhein
Basel|Rhein
Ludwigshafen|Rhein
Dresden|Elbe
Hamburg|Elbe
Magdeburg|Elbe
Frankfurt am Main|Main
Würzburg|Main
Berlin|Spree
Regensburg|Donau
Ulm|Donau
Wien|Donau
Budapest|Donau
Belgrad|Donau
Bratislava|Donau
München|Isar
Hannover|Leine
Bremen|Weser
Stuttgart|Neckar
Heidelberg|Neckar
Trier|Mosel
Paris|Seine
London|Themse
Rom|Tiber
Prag|Moldau
Warschau|Weichsel
Florenz|Arno
Lissabon|Tejo
Kairo|Nil
Bagdad|Tigris
New York|Hudson
Sankt Petersburg|Newa
Kiew|Dnipro
Bordeaux|Garonne
Sevilla|Guadalquivir
Nürnberg|Pegnitz
Augsburg|Lech
Innsbruck|Inn
Salzburg|Salzach
Zürich|Limmat
Bern|Aare
Kassel|Fulda
Erfurt|Gera
Saarbrücken|Saar
Halle (Saale)|Saale
Jena|Saale
Potsdam|Havel
Rostock|Warnow
Lübeck|Trave
Essen|Ruhr
Frankfurt (Oder)|Oder
Göttingen|Leine
Münster|Aa
`);
gen('erdkunde', RIVER, r => `An welchem Fluss liegt ${r[0]}?`);

const PEAK = rows(`
Mount Everest|Nepal & China
K2|Pakistan & China
Kilimandscharo|Tansania
Matterhorn|Schweiz & Italien
Großglockner|Österreich
Zugspitze|Deutschland
Ätna|Italien
Vesuv|Italien
Fuji|Japan
Aconcagua|Argentinien
Denali|USA
Mount Kenia|Kenia
Elbrus|Russland
Olymp|Griechenland
Teide|Spanien
Ararat|Türkei
Aoraki/Mount Cook|Neuseeland
Eiger|Schweiz
Dachstein|Österreich
Triglav|Slowenien
Ben Nevis|Vereinigtes Königreich
Rysy|Polen & Slowakei
Galdhøpiggen|Norwegen
Pico de Orizaba|Mexiko
Mount Logan|Kanada
`);
gen('erdkunde', PEAK, r => `In welchem Land bzw. welchen Ländern liegt der Berg ${r[0]}?`);
const RANGE = rows(`
Zugspitze|Wettersteingebirge
Brocken|Harz
Feldberg (höchster Berg Baden-Württembergs)|Schwarzwald
Fichtelberg|Erzgebirge
Großer Arber|Bayerischer Wald
Wasserkuppe|Rhön
Watzmann|Berchtesgadener Alpen
Mount Everest|Himalaya
Aconcagua|Anden
Kahler Asten|Rothaargebirge
Großer Feldberg|Taunus
Hohe Acht|Eifel
Schneekoppe|Riesengebirge
Großer Inselsberg|Thüringer Wald
Mont Blanc|Alpen
Mulhacén|Sierra Nevada
`);
gen('erdkunde', RANGE, r => `Zu welchem Gebirge gehört ${r[0].startsWith('Feldberg') ? 'der Feldberg' : r[0]}?`);

const SEA = rows(`
Rügen|Ostsee
Sylt|Nordsee
Helgoland|Nordsee
Kiel|Ostsee
Danzig|Ostsee
Riga|Ostsee
Tallinn|Ostsee
Warnemünde|Ostsee
Cuxhaven|Nordsee
Wilhelmshaven|Nordsee
Bergen|Nordsee
Aberdeen|Nordsee
Mallorca|Mittelmeer
Kreta|Mittelmeer
Sizilien|Mittelmeer
Barcelona|Mittelmeer
Cannes|Mittelmeer
Malta|Mittelmeer
Teneriffa|Atlantik
Lissabon|Atlantik
Miami|Atlantik
Madeira|Atlantik
Island|Atlantik
Honolulu|Pazifik
San Francisco|Pazifik
Fidschi|Pazifik
Krim|Schwarzes Meer
Odessa|Schwarzes Meer
Warna|Schwarzes Meer
Batumi|Schwarzes Meer
Hurghada|Rotes Meer
Eilat|Rotes Meer
Dschidda|Rotes Meer
Venedig|Adria
Dubrovnik|Adria
Split|Adria
Rimini|Adria
Malediven|Indischer Ozean
Seychellen|Indischer Ozean
Mauritius|Indischer Ozean
Jamaika|Karibik
Aruba|Karibik
Cancún|Karibik
`);
gen('erdkunde', SEA, r => `An bzw. in welchem Meer liegt ${r[0]}?`);

// Nachbarländer
const NB = {
  Deutschland: ['Dänemark', 'Polen', 'Tschechien', 'Österreich', 'Schweiz', 'Frankreich', 'Luxemburg', 'Belgien', 'Niederlande'],
  Österreich: ['Deutschland', 'Tschechien', 'Slowakei', 'Ungarn', 'Slowenien', 'Italien', 'Schweiz', 'Liechtenstein'],
  Schweiz: ['Deutschland', 'Frankreich', 'Italien', 'Österreich', 'Liechtenstein'],
  Spanien: ['Portugal', 'Frankreich', 'Andorra'],
  Polen: ['Deutschland', 'Tschechien', 'Slowakei', 'Ukraine', 'Belarus', 'Litauen', 'Russland'],
  Ungarn: ['Österreich', 'Slowakei', 'Ukraine', 'Rumänien', 'Serbien', 'Kroatien', 'Slowenien'],
  Frankreich: ['Belgien', 'Luxemburg', 'Deutschland', 'Schweiz', 'Italien', 'Spanien', 'Andorra', 'Monaco'],
  Norwegen: ['Schweden', 'Finnland', 'Russland'],
  Portugal: ['Spanien'],
  Belgien: ['Frankreich', 'Luxemburg', 'Deutschland', 'Niederlande'],
  Griechenland: ['Albanien', 'Nordmazedonien', 'Bulgarien', 'Türkei'],
  Kroatien: ['Slowenien', 'Ungarn', 'Serbien', 'Bosnien und Herzegowina', 'Montenegro'],
  Mexiko: ['USA', 'Guatemala', 'Belize'],
  Kanada: ['USA'],
  China: ['Russland', 'Mongolei', 'Indien', 'Nepal', 'Vietnam', 'Nordkorea', 'Pakistan', 'Kasachstan'],
  Brasilien: ['Argentinien', 'Uruguay', 'Paraguay', 'Bolivien', 'Peru', 'Kolumbien', 'Venezuela'],
  Ägypten: ['Libyen', 'Sudan', 'Israel'],
  Thailand: ['Myanmar', 'Laos', 'Kambodscha', 'Malaysia'],
};
const ALL_C = ['Deutschland', 'Österreich', 'Schweiz', 'Spanien', 'Portugal', 'Frankreich', 'Italien', 'Belgien', 'Niederlande', 'Polen', 'Ungarn', 'Norwegen', 'Schweden', 'Finnland', 'Dänemark', 'Griechenland', 'Kroatien', 'Türkei', 'Rumänien', 'Bulgarien', 'Irland', 'Island', 'Mexiko', 'Kanada', 'USA', 'China', 'Japan', 'Indien', 'Brasilien', 'Argentinien', 'Chile', 'Ägypten', 'Marokko', 'Thailand', 'Vietnam', 'Australien', 'Südkorea', 'Peru', 'Kolumbien', 'Libyen', 'Israel', 'Russland', 'Slowenien', 'Serbien', 'Albanien', 'Tschechien', 'Luxemburg', 'Großbritannien'];
Q.mc.erdkunde = Q.mc.erdkunde || [];
for (const [c, nbs] of Object.entries(NB)) {
  const non = sh(ALL_C.filter(x => x !== c && !nbs.includes(x)));
  sh(nbs).slice(0, 3).forEach((n, k) => {
    const txt = ['Welches Land ist ein Nachbar von ', 'Welches dieser Länder grenzt an ', 'Mit welchem Land hat eine gemeinsame Grenze: '][k] + c + '?';
    Q.mc.erdkunde.push([txt, n, ...non.slice(k * 3, k * 3 + 3)]);
  });
}

const HIGH = rows(`
Deutschland|Zugspitze
Österreich|Großglockner
Schweiz|Dufourspitze
Frankreich|Mont Blanc
Spanien|Teide
Japan|Fuji
USA|Denali
Kanada|Mount Logan
Afrika|Kilimandscharo
Australien (Festland)|Mount Kosciuszko
Griechenland|Olymp
Türkei|Ararat
Russland|Elbrus
Polen|Rysy
Tschechien|Schneekoppe
Norwegen|Galdhøpiggen
Vereinigtes Königreich|Ben Nevis
Slowenien|Triglav
Neuseeland|Aoraki/Mount Cook
Südamerika|Aconcagua
Mexiko|Pico de Orizaba
Europa (umstritten, oft genannt)|Elbrus
`);
gen('erdkunde', HIGH, r => `Wie heißt der höchste Berg von ${r[0]}?`);

const LAKE = rows(`
Gardasee|Italien
Comer See|Italien
Plattensee (Balaton)|Ungarn
Chiemsee|Deutschland
Müritz|Deutschland
Starnberger See|Deutschland
Ammersee|Deutschland
Königssee|Deutschland
Steinhuder Meer|Deutschland
Baikalsee|Russland
Ladogasee|Russland
Loch Ness|Schottland
Bleder See|Slowenien
Wolfgangsee|Österreich
Hallstätter See|Österreich
Vierwaldstättersee|Schweiz
Vänern|Schweden
Saimaa|Finnland
Titicacasee|Peru & Bolivien
Genfersee|Schweiz & Frankreich
Lago Maggiore|Italien & Schweiz
Neusiedler See|Österreich & Ungarn
Totes Meer|Israel & Jordanien
Ohridsee|Nordmazedonien & Albanien
Bodensee|Deutschland, Österreich & Schweiz
`);
gen('erdkunde', LAKE, r => `In welchem Land bzw. welchen Ländern liegt der ${r[0].replace('Totes Meer', 'See „Totes Meer“')}?`.replace('der See „Totes Meer“', 'das „Tote Meer“').replace('der Loch Ness', 'Loch Ness').replace('der Steinhuder Meer', 'das Steinhuder Meer').replace('der Müritz', 'die Müritz').replace('der Vänern', 'der Vänern').replace('der Saimaa', 'der Saimaa'));

const DESERT = rows(`
Sahara|Nordafrika
Gobi|Mongolei & China
Atacama|Chile
Namib|Namibia
Kalahari|Botswana & Nachbarländer
Mojave|USA
Rub al-Chali|Arabische Halbinsel
Thar|Indien & Pakistan
Taklamakan|China
Simpsonwüste|Australien
`);
gen('erdkunde', DESERT, r => `Wo liegt die Wüste ${r[0]}?`);

const STRAIT = rows(`
Straße von Gibraltar|Europa und Afrika
Bosporus|Europa und Asien (in Istanbul)
Ärmelkanal|England und Frankreich
Beringstraße|Russland und Alaska
Panamakanal|Atlantik und Pazifik
Suezkanal|Mittelmeer und Rotes Meer
Nord-Ostsee-Kanal|Nordsee und Ostsee
Straße von Messina|Sizilien und das italienische Festland
Magellanstraße|Südamerika und Feuerland
Kattegat|Dänemark und Schweden
Straße von Hormus|Persischer Golf und Golf von Oman
Öresund|Dänemark und Schweden (Kopenhagen–Malmö)
`);
gen('erdkunde', STRAIT, r => `Was verbindet bzw. trennt ${['Bosporus', 'Ärmelkanal', 'Panamakanal', 'Suezkanal', 'Nord-Ostsee-Kanal', 'Kattegat', 'Öresund'].includes(r[0]) ? 'der' : 'die'} ${r[0]}?`);

const USCAP = rows(`
Kalifornien|Sacramento
Texas|Austin
Florida|Tallahassee
New York (Bundesstaat)|Albany
Illinois|Springfield
Washington (Bundesstaat)|Olympia
Nevada|Carson City
Arizona|Phoenix
Colorado|Denver
Georgia|Atlanta
Massachusetts|Boston
Pennsylvania|Harrisburg
Ohio|Columbus
Michigan|Lansing
Louisiana|Baton Rouge
Hawaii|Honolulu
Alaska|Juneau
Oregon|Salem
Tennessee|Nashville
Utah|Salt Lake City
Minnesota|Saint Paul
Virginia|Richmond
New Jersey|Trenton
Kentucky|Frankfort
Wisconsin|Madison
Indiana|Indianapolis
Maryland|Annapolis
Oklahoma|Oklahoma City
`);
gen('erdkunde', USCAP, r => `Was ist die Hauptstadt des US-Bundesstaats ${r[0]}?`);

const ATCAP = rows(`
Tirol|Innsbruck
Kärnten|Klagenfurt
Steiermark|Graz
Oberösterreich|Linz
Niederösterreich|St. Pölten
Vorarlberg|Bregenz
Burgenland|Eisenstadt
`);
gen('erdkunde', ATCAP, r => `Was ist die Landeshauptstadt des österreichischen Bundeslands ${r[0]}?`);
gen('erdkunde', ATCAP, r => `${r[1]} ist Landeshauptstadt von welchem österreichischen Bundesland?`, 0);
const DECAP = rows(`
Bayern|München
Baden-Württemberg|Stuttgart
Hessen|Wiesbaden
Nordrhein-Westfalen|Düsseldorf
Niedersachsen|Hannover
Schleswig-Holstein|Kiel
Mecklenburg-Vorpommern|Schwerin
Sachsen|Dresden
Sachsen-Anhalt|Magdeburg
Thüringen|Erfurt
Brandenburg|Potsdam
Rheinland-Pfalz|Mainz
Saarland|Saarbrücken
`);
gen('erdkunde', DECAP, r => `${r[1]} ist Landeshauptstadt welches Bundeslandes?`, 0);

const REGION = rows(`
Allgäu|Bayern
Franken|Bayern
Chiemgau|Bayern
Bayerischer Wald|Bayern
Schwarzwald|Baden-Württemberg
Breisgau|Baden-Württemberg
Hohenlohe|Baden-Württemberg
Kraichgau|Baden-Württemberg
Sauerland|Nordrhein-Westfalen
Ruhrgebiet|Nordrhein-Westfalen
Münsterland|Nordrhein-Westfalen
Siegerland|Nordrhein-Westfalen
Spreewald|Brandenburg
Uckermark|Brandenburg
Erzgebirge|Sachsen
Vogtland|Sachsen
Sächsische Schweiz|Sachsen
Lüneburger Heide|Niedersachsen
Ostfriesland|Niedersachsen
Altes Land|Niedersachsen
Emsland|Niedersachsen
Pfalz|Rheinland-Pfalz
Hunsrück|Rheinland-Pfalz
Taunus|Hessen
Vogelsberg|Hessen
Rheingau|Hessen
Wetterau|Hessen
Mecklenburgische Seenplatte|Mecklenburg-Vorpommern
Fischland-Darß|Mecklenburg-Vorpommern
Holsteinische Schweiz|Schleswig-Holstein
Altmark|Sachsen-Anhalt
Thüringer Wald|Thüringen
`);
gen('erdkunde', REGION, r => `In welchem Bundesland liegt die Region ${r[0]}?`);

const CAP2 = rows(`
Kanada|Ottawa|Amerika
Australien|Canberra|Ozeanien
Neuseeland|Wellington|Ozeanien
Brasilien|Brasília|Amerika
Argentinien|Buenos Aires|Amerika
Peru|Lima|Amerika
Mexiko|Mexiko-Stadt|Amerika
USA|Washington, D.C.|Amerika
Indien|Neu-Delhi|Asien
Südkorea|Seoul|Asien
Vietnam|Hanoi|Asien
Kenia|Nairobi|Afrika
Tansania|Dodoma|Afrika
Elfenbeinküste|Yamoussoukro|Afrika
Demokratische Republik Kongo|Kinshasa|Afrika
Eritrea|Asmara|Afrika
Somalia|Mogadischu|Afrika
Tschad|N'Djamena|Afrika
Niger|Niamey|Afrika
Burkina Faso|Ouagadougou|Afrika
Mauretanien|Nouakchott|Afrika
Gabun|Libreville|Afrika
Togo|Lomé|Afrika
Liberia|Monrovia|Afrika
Sierra Leone|Freetown|Afrika
Guinea|Conakry|Afrika
Malawi|Lilongwe|Afrika
Lesotho|Maseru|Afrika
Turkmenistan|Aschgabat|Asien
Kirgisistan|Bischkek|Asien
Tadschikistan|Duschanbe|Asien
Jemen|Sanaa|Asien
Kuwait|Kuwait-Stadt|Asien
Bahrain|Manama|Asien
Türkei|Ankara|Asien
Brunei|Bandar Seri Begawan|Asien
Osttimor|Dili|Asien
Malediven|Malé|Asien
Schweiz|Bern|Europa
Belize|Belmopan|Amerika
El Salvador|San Salvador|Amerika
Bahamas|Nassau|Amerika
Trinidad und Tobago|Port of Spain|Amerika
Barbados|Bridgetown|Amerika
Samoa|Apia|Ozeanien
Tonga|Nukuʻalofa|Ozeanien
Vanuatu|Port Vila|Ozeanien
Salomonen|Honiara|Ozeanien
Guyana|Georgetown|Amerika
Suriname|Paramaribo|Amerika
`);
gen('erdkunde', CAP2, r => `Wie heißt die Hauptstadt von ${r[0]}?`, 1, 2);
gen('erdkunde', CAP2, r => `${r[1]} ist die Hauptstadt welches Landes?`, 0, 2);

const CONT2 = rows(`
Eritrea|Afrika
Somalia|Afrika
Tschad|Afrika
Niger|Afrika
Burkina Faso|Afrika
Mauretanien|Afrika
Gabun|Afrika
Togo|Afrika
Liberia|Afrika
Malawi|Afrika
Lesotho|Afrika
Angola|Afrika
Sambia|Afrika
Turkmenistan|Asien
Kirgisistan|Asien
Tadschikistan|Asien
Jemen|Asien
Kuwait|Asien
Bahrain|Asien
Brunei|Asien
Malediven|Asien
Sri Lanka|Asien
Belize|Nordamerika
El Salvador|Nordamerika
Bahamas|Nordamerika
Barbados|Nordamerika
Trinidad und Tobago|Südamerika
Chile|Südamerika
Peru|Südamerika
Argentinien|Südamerika
Salomonen|Ozeanien
Kiribati|Ozeanien
Nauru|Ozeanien
Andorra|Europa
San Marino|Europa
Bosnien und Herzegowina|Europa
Nordmazedonien|Europa
`);
gen('erdkunde', CONT2, r => `Zu welchem Kontinent gehört ${r[0]}?`);

const MONEY2 = rows(`
in der Schweiz|Franken
im Vereinigten Königreich|Pfund Sterling
in Bulgarien|Lew
in Serbien|Dinar
in Marokko|Dirham
in Tunesien|Tunesischer Dinar
in Chile|Chilenischer Peso
in Kolumbien|Kolumbianischer Peso
auf den Philippinen|Philippinischer Peso
in Malaysia|Ringgit
in Singapur|Singapur-Dollar
in Neuseeland|Neuseeland-Dollar
in Kenia|Kenia-Schilling
in Georgien|Lari
in Albanien|Lek
in der Ukraine|Hrywnja
in Peru|Sol
in Katar|Katar-Riyal
in Jordanien|Jordanischer Dinar
in Nigeria|Naira
in Bosnien und Herzegowina|Konvertible Mark
in Moldau|Moldauischer Leu
in Argentinien|Argentinischer Peso
in Japan|Yen
`);
gen('welt', MONEY2, r => `Welche Währung gilt ${r[0]}?`);
const VOLC = rows(`
Stromboli|Italien
Eyjafjallajökull|Island
Hekla|Island
Krakatau|Indonesien
Merapi|Indonesien
Mount St. Helens|USA
Kīlauea|USA
Mauna Loa|USA
Pinatubo|Philippinen
Popocatépetl|Mexiko
Cotopaxi|Ecuador
Villarrica|Chile
Nyiragongo|Demokratische Republik Kongo
Sakurajima|Japan
Piton de la Fournaise (Réunion)|Frankreich
Laacher See (Vulkansee)|Deutschland
Mount Erebus|Antarktis
Kilimandscharo (ruhender Vulkan)|Tansania
Ararat (ruhender Vulkan)|Türkei
Teide (Vulkan auf Teneriffa)|Spanien
`);
gen('erdkunde', VOLC, r => `Wo liegt der Vulkan ${r[0]}?`);

})();
