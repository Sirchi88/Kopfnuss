// KOPFNUSS – Paket 7: Mode & Style
(() => {
const { gen, rows } = window.KN_GEN;
const Q = window.QUESTIONS;
const add = (cat, arr) => { Q.mc[cat] = (Q.mc[cat] || []).concat(arr); };

const FOUNDER = rows(`
Gucci|Guccio Gucci
Prada|Mario Prada
Versace|Gianni Versace
Armani|Giorgio Armani
Dolce & Gabbana|Domenico Dolce & Stefano Gabbana
Valentino|Valentino Garavani
Fendi|Adele & Edoardo Fendi
Dior|Christian Dior
Givenchy|Hubert de Givenchy
Balenciaga|Cristóbal Balenciaga
Lacoste|René Lacoste
Ralph Lauren|Ralph Lauren
Tommy Hilfiger|Tommy Hilfiger
Calvin Klein|Calvin Klein
Hugo Boss|Hugo Boss
JOOP!|Wolfgang Joop
Levi's|Levi Strauss
Nike|Phil Knight & Bill Bowerman
Zara|Amancio Ortega
H&M|Erling Persson
Uniqlo|Tadashi Yanai
Moschino|Franco Moschino
Stella McCartney|Stella McCartney
Alexander McQueen|Alexander McQueen
Marc Jacobs|Marc Jacobs
Michael Kors|Michael Kors
Kenzo|Kenzo Takada
Issey Miyake|Issey Miyake
Jean Paul Gaultier|Jean Paul Gaultier
Mugler|Thierry Mugler
Pierre Cardin|Pierre Cardin
Chanel|Coco Chanel
Schiaparelli|Elsa Schiaparelli
Burberry|Thomas Burberry
Fred Perry|Fred Perry
Off-White|Virgil Abloh
Fenty Beauty|Rihanna
Yeezy|Kanye West
Ivy Park|Beyoncé
Rare Beauty|Selena Gomez
Goop|Gwyneth Paltrow
Tom Ford|Tom Ford
Diesel|Renzo Rosso
Benetton|Luciano Benetton
Birkenstock|Familie Birkenstock
Dr. Martens|Klaus Märtens & Herbert Funck
Lululemon|Chip Wilson
Supreme|James Jebbia
`);
gen('mode', FOUNDER, r => `Wer gründete das Modelabel ${r[0]}?`);
gen('mode', FOUNDER.filter(r => r[0] !== r[1] && !r[1].startsWith('Familie')), r => `Welches Label gründete ${r[1]}?`, 0);

const ORIGIN = rows(`
Valentino|Italien
Fendi|Italien
Moschino|Italien
Missoni|Italien
Max Mara|Italien
Bottega Veneta|Italien
Miu Miu|Italien
Benetton|Italien
Diesel|Italien
Givenchy|Frankreich
Lacoste|Frankreich
Kenzo|Frankreich
Jean Paul Gaultier|Frankreich
Celine|Frankreich
Longchamp|Frankreich
Petit Bateau|Frankreich
Fred Perry|England
Dr. Martens|England
Barbour|England
Mulberry|England
Superdry|England
Alexander McQueen|England
Stella McCartney|England
Hunter (Gummistiefel)|Schottland
Levi's|USA
Nike|USA
Converse|USA
Vans|USA
Timberland|USA
Gap|USA
Abercrombie & Fitch|USA
Coach|USA
Kate Spade|USA
Birkenstock|Deutschland
Puma|Deutschland
Adidas|Deutschland
s.Oliver|Deutschland
Tom Tailor|Deutschland
Wolford|Österreich
Swarovski|Österreich
Fjällräven|Schweden
Bershka|Spanien
Pull&Bear|Spanien
Desigual|Spanien
Loewe|Spanien
Camper|Spanien
Havaianas|Brasilien
Onitsuka Tiger|Japan
Comme des Garçons|Japan
Canada Goose|Kanada
Lululemon|Kanada
Pandora|Dänemark
Ecco|Dänemark
`);
gen('mode', ORIGIN, r => `Aus welchem Land kommt die Marke ${r[0]}?`);

const NAME = rows(`
Jeans|Der Stadt Genua (franz. „Gênes“)
Denim|Der Stadt Nîmes („de Nîmes“)
Bikini|Dem Bikini-Atoll im Pazifik
Cardigan|Dem Earl of Cardigan
Trenchcoat|Den Schützengräben (engl. „trench“) im Ersten Weltkrieg
Panamahut|Dem Panamakanal (gefertigt in Ecuador)
Bermudashorts|Den Bermuda-Inseln
Jodhpur-Hose|Der indischen Stadt Jodhpur
Balaklava|Der Stadt Balaklawa auf der Krim
Tuxedo (Smoking)|Dem Ort Tuxedo Park bei New York
Jersey|Der Kanalinsel Jersey
Mackintosh|Dem Erfinder Charles Macintosh
Raglanärmel|Lord Raglan
Stetson|Dem Hutmacher John B. Stetson
Dufflecoat|Der belgischen Stadt Duffel
Capri-Hose|Der Insel Capri
T-Shirt|Der T-Form
Polohemd|Dem Polosport
Blazer|Den knallroten Jacken eines Ruderclubs („blaze“ = Flamme)
`);
gen('mode', NAME, r => `Woher hat ${['Jeans'].includes(r[0]) ? 'die' : ['Denim', 'T-Shirt', 'Polohemd', 'Jersey'].includes(r[0]) ? 'das' : r[0].endsWith('hose') || r[0] === 'Balaklava' || r[0].endsWith('-Hose') ? 'die' : r[0] === 'Bermudashorts' || r[0] === 'Raglanärmel' ? 'die' : 'der'} ${r[0]} ${['Bermudashorts', 'Raglanärmel', 'Jeans'].includes(r[0]) ? 'ihren' : r[0].endsWith('hose') || r[0] === 'Balaklava' || r[0].endsWith('-Hose') ? 'ihren' : 'seinen'} Namen?`.replace('die Jeans ihren', 'die Jeans ihren'));

const MAT = rows(`
Seide|Kokons der Seidenraupe
Merinowolle|Merinoschaf
Alpakawolle|Alpaka
Kaschmir|Kaschmirziege
Viskose|Zellulose aus Holz
Polyester|Erdöl
Nylon|Erdöl (Polyamid)
Lyocell (Tencel)|Holz, z. B. Eukalyptus
Wildleder|Angeraute Innenseite von Leder
Kunstleder|Kunststoff wie PU
Kork|Rinde der Korkeiche
Baumwolle|Samenhaare der Baumwollpflanze
Leinen|Flachspflanze
Jute|Jutepflanze
Elasthan|Dehnbare Kunstfaser
Fleece|Polyester
Tweed|Grobe Schafwolle
Daunen|Feine Unterfedern von Enten & Gänsen
`);
gen('mode', MAT, r => `Woraus wird ${r[0]} gewonnen?`);

const PATTERN = rows(`
Paisley|Tropfenförmige, persische Ornamente
Tartan|Schottisches Karomuster
Pepita|Kleines Hahnentrittmuster
Argyle|Rautenmuster, z. B. auf Socken & Pullis
Fischgrät|Zickzack aus schrägen Streifen
Glencheck|Feines Karo auf Anzügen
Nadelstreifen|Ganz feine Längsstreifen
Polka Dots|Gleichmäßige Punkte
Camouflage|Tarnmuster
Batik|Gefärbt mit Wachs- oder Abbindetechnik
Chevron|Zickzackmuster aus Winkeln
Vichy-Karo|Kleines, zweifarbiges Karo
Bretonische Streifen|Blau-weiße Ringel im Marine-Stil
Leopardenmuster|Animal-Print mit Flecken
`);
gen('mode', PATTERN, r => `Was ist das Muster „${r[0]}“?`);
gen('mode', PATTERN, r => `Wie heißt dieses Muster: ${r[1]}?`, 0);

const HAT = rows(`
Fedora|Weicher Filzhut mit Mittelkniff
Trilby|Fedora mit schmalerer Krempe
Melone|Runder, steifer Hut (Bowler)
Zylinder|Hoher, flacher Hut für Gala & Zauberer
Baskenmütze|Flache, runde Wollmütze
Beanie|Eng anliegende Strickmütze
Bucket Hat|Fischerhut mit runder Krempe
Sombrero|Mexikanischer Hut mit riesiger Krempe
Fes|Roter Kegelstumpf-Hut mit Quaste
Schiebermütze|Flache Kappe mit kleinem Schirm (Flat Cap)
Cloche|Glockenförmiger Damenhut der 20er
Pillbox|Kleiner, runder Hut ohne Krempe
Basecap|Kappe mit Schirm
Panamahut|Leichter Strohhut aus Ecuador
Cowboyhut|Breite Krempe, hohe Krone
`);
gen('mode', HAT, r => `Was ist ${['Melone', 'Baskenmütze', 'Beanie', 'Schiebermütze', 'Cloche', 'Basecap'].includes(r[0]) ? 'eine' : 'ein'} ${r[0]}?`.replace('eine Beanie', 'eine Beanie').replace('ein Bucket Hat', 'ein Bucket Hat'));
gen('mode', HAT, r => `Welcher Hut ist gemeint: ${r[1]}?`, 0);

const SHOE = rows(`
Brogues|Schnürschuhe mit Lochmuster
Oxford|Eleganter Schnürschuh mit geschlossener Schnürung
Derby|Schnürschuh mit offener Schnürung
Mokassins|Weiche Schlupfschuhe mit Naht vorne
Clogs|Holzschuhe bzw. Schuhe mit dicker Holzsohle
Pantoletten|Hinten offene Schlappen
Flip-Flops|Zehentrenner-Sandalen
Chucks|Kultige Canvas-Sneaker von Converse
Doc Martens|Boots mit gelber Naht & Luftpolstersohle
UGG Boots|Gefütterte Lammfellstiefel
Crocs|Kunststoff-Clogs mit Löchern
Mary Janes|Damenschuhe mit Riemchen über dem Spann
Budapester|Robuster, gelochter Herrenschuh
Gladiator-Sandalen|Sandalen mit vielen Riemen am Bein
Plateauschuhe|Schuhe mit dicker, durchgehender Sohle
Espadrilles|Leinenschuhe mit Bastsohle
`);
gen('mode', SHOE, r => `Was sind ${r[0]}?`.replace('Was sind Oxford', 'Was ist ein Oxford').replace('Was sind Derby', 'Was ist ein Derby'));
gen('mode', SHOE, r => `Welche Schuhe sind gemeint: ${r[1]}?`, 0);

const DECADE = rows(`
Petticoats & Pferdeschwanz|50er
Minirock & Twiggy-Look|60er
Schlaghosen & Plateauschuhe|70er
Schulterpolster & Neonfarben|80er
Grunge & Flanellhemden|90er
Hüftjeans & Trucker Caps|2000er
Flapper-Kleider mit Fransen|20er
Dior „New Look“ mit Wespentaille|40er/50er
Punk mit Sicherheitsnadeln|70er
Leggings & Aerobic-Stirnbänder|80er
`);
gen('mode', DECADE, r => `Welches Jahrzehnt verbindet man mit: ${r[0]}?`);

const STYLE = rows(`
Streetwear|Lässige Mode aus Skate- & Hip-Hop-Kultur
Athleisure|Sportmode für den Alltag
Normcore|Bewusst unauffällige Basics
Boho|Fließende Stoffe, Fransen & Hippie-Flair
Preppy|Adretter College-Look mit Polo & Pullunder
Gothic|Ganz in Schwarz, düster-romantisch
Minimalismus|Klare Schnitte, wenig Farben
Oversize|Bewusst viel zu weite Kleidung
Layering|Mehrere Lagen übereinander
Color Blocking|Kräftige Farbflächen kombiniert
Monochrom|Ein Look in nur einer Farbe
Y2K|Mode im Stil der frühen 2000er
Cottagecore|Romantischer Landhaus-Look
Old Money|Zurückhaltender, edler Look ohne Logos
Quiet Luxury|Teure Qualität ohne sichtbare Marken
Dark Academia|Tweed, Brauntöne & Bibliotheks-Look
Business Casual|Gepflegt, aber ohne Krawattenzwang
Black Tie|Smoking bzw. Abendkleid
White Tie|Frack – die förmlichste Kleiderordnung
Smart Casual|Schick-lässig, z. B. Chino & Hemd
`);
gen('mode', STYLE, r => `Was bedeutet der Begriff „${r[0]}“?`);
gen('mode', STYLE, r => `Welcher Stil bzw. Dresscode passt: ${r[1]}?`, 0);

const MODEL = rows(`
Claudia Schiffer|Deutschland
Heidi Klum|Deutschland
Toni Garrn|Deutschland
Nadja Auermann|Deutschland
Gisele Bündchen|Brasilien
Adriana Lima|Brasilien
Naomi Campbell|England
Kate Moss|England
Cara Delevingne|England
Twiggy|England
Cindy Crawford|USA
Christy Turlington|USA
Tyra Banks|USA
Bella Hadid|USA
Gigi Hadid|USA
Kendall Jenner|USA
Linda Evangelista|Kanada
Karolína Kurková|Tschechien
Natalia Vodianova|Russland
Iman|Somalia
Doutzen Kroes|Niederlande
Miranda Kerr|Australien
Elle Macpherson|Australien
`);
gen('mode', MODEL, r => `Aus welchem Land stammt das Model ${r[0]}?`);

const LOGO = rows(`
Ein Krokodil|Lacoste
Ein Polo-Spieler auf einem Pferd|Ralph Lauren
Ein Lorbeerkranz|Fred Perry
Ein doppeltes G|Gucci
Ein doppeltes C|Chanel
Ein Medusa-Kopf|Versace
Zwei verschränkte F|Fendi
Ein Swoosh-Haken|Nike
Drei Streifen|Adidas
Eine Tatze|Jack Wolfskin
Eine stilisierte Berg-Halbkuppel|The North Face
Ein springendes Raubtier|Puma
Ein roter Flügel-Schriftzug „Superdry“? |X
Ein Stern auf weißem Grund (All Star)|Converse
`).filter(r => r[1] !== 'X');
gen('mode', LOGO, r => `Welche Marke hat dieses Logo: ${r[0]}?`);

const ICON = rows(`
Wayfarer & Aviator|Ray-Ban
Kelly Bag & Birkin Bag|Hermès
2.55-Tasche mit Kettenriemen|Chanel
Love-Armreif mit Schraubenmuster|Cartier
Kleine blaue Schmuckschachtel|Tiffany & Co.
Chuck Taylor All Star|Converse
Air Force 1 & Air Jordan|Nike
Stan Smith & Superstar|Adidas
1460-Boot mit 8 Ösen|Dr. Martens
Arizona-Sandale mit zwei Riemen|Birkenstock
501-Jeans|Levi's
Rote Schuhsohlen|Christian Louboutin
Speedy-Tasche mit Monogramm|Louis Vuitton
Trenchcoat mit Karo-Futter|Burberry
Daunenjacke mit Wappen-Patch|Moncler
Kristall-Schmuck mit Schwan-Logo|Swarovski
`);
gen('mode', ICON, r => `Von welcher Marke stammt der Klassiker: ${r[0]}?`);

const PEOPLE = rows(`
Anna Wintour|Chefredakteurin der US-„Vogue“
Karl Lagerfeld|Chanel-Designer mit Zopf & Sonnenbrille
Virgil Abloh|Off-White & Louis-Vuitton-Herrenmode
Donatella Versace|Leitete Versace nach dem Tod ihres Bruders
Miuccia Prada|Machte Prada weltberühmt & gründete Miu Miu
Guido Maria Kretschmer|Designer & Gesicht von „Shopping Queen“
Harald Glööckler|„Prince of Pompöös“
Wolfgang Joop|Designer aus Potsdam (JOOP!, Wunderkind)
Iris Apfel|Exzentrische Stilikone mit riesiger Brille
Vivienne Westwood|Mutter des Punk-Looks
Alessandro Michele|Machte Gucci verspielt-retro
Tom Ford|Rettete Gucci in den 90ern & dreht Filme
Pharrell Williams|Musiker & Kreativdirektor bei Louis Vuitton
`);
gen('mode', PEOPLE, r => `Wofür ist ${r[0]} in der Modewelt bekannt?`);
gen('mode', PEOPLE, r => `Wer ist gemeint: ${r[1]}?`, 0);

const TERM = rows(`
Haute Couture|Exklusive, handgefertigte Maßmode
Prêt-à-porter|Konfektionsmode „fertig zum Tragen“
Laufsteg (Catwalk)|Bühne für Modenschauen
Lookbook|Bildband mit den Outfits einer Kollektion
Musterteil (Sample)|Erstes Probe-Exemplar eines Kleidungsstücks
Kollektion|Zusammengehörige Mode einer Saison
Capsule Collection|Kleine Sonderkollektion
Kollaboration (Collab)|Gemeinsame Kollektion zweier Marken
Drop|Überraschender Verkaufsstart in kleiner Stückzahl
Upcycling|Aus Altem etwas Neues, Hochwertigeres machen
Fast Fashion|Billige, schnell wechselnde Massenmode
Slow Fashion|Langlebige, fair produzierte Mode
Vintage|Hochwertige Second-Hand-Mode aus früheren Jahrzehnten
Fashion Week|Woche mit den großen Modenschauen
Front Row|Erste Reihe bei der Modenschau
It-Bag|Gerade extrem angesagte Handtasche
Must-have|Teil, das man „unbedingt haben muss“
Saum|Umgenähter Rand von Stoff
Abnäher|Genähte Falte für die Passform
Futter|Innenstoff einer Jacke oder eines Rocks
`);
gen('mode', TERM, r => `Was bedeutet in der Mode „${r[0]}“?`);
gen('mode', TERM, r => `Welcher Modebegriff passt: ${r[1]}?`, 0);

const EVENT = rows(`
Met Gala|New York
Pitti Uomo (Herrenmode)|Florenz
Haute-Couture-Woche|Paris
Berlin Fashion Week|Berlin
London Fashion Week|London
Milano Moda Donna|Mailand
Victoria's Secret Fashion Show (klassisch)|New York
Festival von Cannes (roter Teppich)|Cannes
`);
gen('mode', EVENT, r => `Wo findet ${r[0]} statt?`);

const BODY = rows(`
Kleidergröße 36 (Damen)|S
Kleidergröße 40 (Damen)|L
Kleidergröße 44 (Damen)|XXL
Herrengröße 48|S
Herrengröße 52|L
Herrengröße 56|XXL
`);
gen('mode', BODY, r => `Welcher Buchstabengröße entspricht ungefähr ${r[0]}?`);

add('mode', [
  ['Wann findet die Met Gala traditionell statt?', 'Am ersten Montag im Mai', 'An Silvester', 'Am Valentinstag', 'Am 1. September'],
  ['Wer ist seit Jahrzehnten Gastgeberin der Met Gala?', 'Anna Wintour', 'Heidi Klum', 'Kim Kardashian', 'Donatella Versace'],
  ['Wofür steht „W32 L34“ bei Jeans?', 'Bundweite 32 & Beinlänge 34 Zoll', 'Gewicht & Länge in cm', 'Größe 32/34 in Europa', 'Waschtemperatur & Länge'],
  ['Wie viele Zentimeter ist ein Zoll ungefähr?', '2,54 cm', '1 cm', '5 cm', '10 cm'],
  ['Welche Farbe kürt das Pantone-Institut jedes Jahr?', 'Die „Farbe des Jahres“', 'Die Farbe der Saison im Winter', 'Die Farbe der Flagge', 'Die Lieblingsfarbe der Queen'],
  ['Was ist das „kleine Schwarze“?', 'Ein schlichtes, kurzes schwarzes Kleid', 'Eine schwarze Handtasche', 'Ein schwarzer Lippenstift', 'Ein Abendanzug'],
  ['Wer machte das „kleine Schwarze“ in den 1920ern berühmt?', 'Coco Chanel', 'Christian Dior', 'Elsa Schiaparelli', 'Yves Saint Laurent'],
  ['Welche Schauspielerin trug das berühmteste kleine Schwarze in „Frühstück bei Tiffany“?', 'Audrey Hepburn', 'Marilyn Monroe', 'Grace Kelly', 'Elizabeth Taylor'],
  ['Welches Kleid trug Marilyn Monroe über dem U-Bahn-Schacht?', 'Ein weißes Neckholder-Kleid', 'Ein rotes Ballkleid', 'Ein schwarzes Etuikleid', 'Ein blaues Sommerkleid'],
  ['Welche Farbe hat der berühmte Teppich bei Filmpremieren?', 'Rot', 'Blau', 'Gold', 'Schwarz'],
  ['Welches Kleidungsstück erfand Levi Strauss mit Jacob Davis (Nieten)?', 'Die Bluejeans', 'Das T-Shirt', 'Die Lederjacke', 'Den Trenchcoat'],
  ['Wie viele Taschen hat eine klassische Five-Pocket-Jeans?', '5', '3', '4', '6'],
  ['Wofür war die kleine Tasche in der rechten Jeans-Vordertasche ursprünglich gedacht?', 'Für die Taschenuhr', 'Für Münzen beim Kaugummiautomaten', 'Für Streichhölzer', 'Für den Ehering'],
  ['Woran erkennt man Selvedge-Denim?', 'An der eingewebten Webkante an der Naht', 'Am roten Etikett', 'Am Gewicht', 'An der Farbe Schwarz'],
  ['Was bedeutet „Stonewashed“?', 'Mit Steinen gewaschen für einen Used-Look', 'Auf Steinen getrocknet', 'Aus Steinfasern', 'Mit Stein bestickt'],
  ['Wie heißt der Schmuck, der eng am Hals anliegt?', 'Choker', 'Anhänger', 'Brosche', 'Creole'],
  ['Wie heißen große, ringförmige Ohrringe?', 'Creolen', 'Stecker', 'Klipps', 'Chandeliers'],
  ['Was ist eine Brosche?', 'Schmucknadel zum Anstecken', 'Armband', 'Fußkette', 'Haarreif'],
  ['Was ist ein Fascinator?', 'Kleiner, auffälliger Haarschmuck-Hut', 'Ein Gürtel', 'Ein Schal', 'Ein Lippenstift'],
  ['Bei welchem Pferderennen sind ausgefallene Hüte Pflicht-Tradition?', 'Royal Ascot', 'Kentucky Derby? – auch, aber berühmter ist Ascot', 'Hamburger Derby', 'Melbourne Cup'],
  ['Was trägt ein Mann traditionell zum Schottenrock?', 'Sporran (Felltasche)', 'Gürteltasche aus Plastik', 'Hosenträger', 'Krawatte'],
  ['Wie heißt der Schottenrock?', 'Kilt', 'Sarong', 'Tartan', 'Lederhose'],
  ['Wie heißt die bayerische Tracht für Männer?', 'Lederhose', 'Kilt', 'Dirndl', 'Kaftan'],
  ['Auf welcher Seite binden unverheiratete Frauen die Dirndl-Schleife (Tradition)?', 'Links', 'Rechts', 'Hinten', 'Vorne mittig'],
  ['Was bedeutet eine Dirndl-Schleife rechts?', 'Vergeben bzw. verheiratet', 'Single', 'Witwe', 'Kellnerin'],
  ['Wie heißt die Bluse unter dem Dirndl?', 'Dirndlbluse', 'Kasack', 'Tunika', 'Bolero'],
  ['Woher stammt der Kimono?', 'Japan', 'China', 'Korea', 'Vietnam'],
  ['Woher stammt der Sari?', 'Indien', 'Thailand', 'Ägypten', 'Indonesien'],
  ['Woher stammt der Poncho ursprünglich?', 'Südamerika', 'Mexiko allein', 'Spanien', 'Kanada'],
  ['Was ist ein Kaschmir-Pullover?', 'Pullover aus der Wolle der Kaschmirziege', 'Pullover aus Seide', 'Pullover aus Kunstfaser', 'Pullover aus Alpaka'],
  ['Welches Material ist besonders atmungsaktiv und kühlt im Sommer?', 'Leinen', 'Polyester', 'Leder', 'Fleece'],
  ['Welches Material kratzt bei vielen Menschen?', 'Grobe Schafwolle', 'Seide', 'Baumwolle', 'Satin'],
  ['Was zeigt die Pflegesymbol-Hand im Waschbottich?', 'Handwäsche', 'Nicht waschen', 'Chemische Reinigung', 'Nur bügeln'],
  ['Bei wie viel Grad wäscht man Feinwäsche meist?', '30 °C', '60 °C', '90 °C', '95 °C'],
  ['Warum dreht man Jeans vor dem Waschen auf links?', 'Damit die Farbe länger hält', 'Damit sie schneller trocknen', 'Damit sie weicher werden', 'Damit sie einlaufen'],
  ['Was passiert mit Wollpullovern bei zu heißer Wäsche?', 'Sie verfilzen und laufen ein', 'Sie werden größer', 'Sie werden weich', 'Nichts'],
  ['Was ist ein Lint Roller (Fusselrolle)?', 'Klebrolle gegen Fussel & Haare', 'Ein Bügeleisen', 'Ein Nähgerät', 'Eine Kleiderbürste aus Holz'],
  ['Was ist ein Steamer?', 'Dampfglätter für Kleidung', 'Ein Haartrockner', 'Ein Schuhspanner', 'Ein Kleiderbügel'],
  ['Wofür nutzt man Schuhspanner?', 'Damit Schuhe die Form behalten', 'Damit Schuhe schneller trocknen', 'Damit Schuhe größer werden', 'Zum Schnüren'],
  ['Wie viele Löcher hat der Doc-Martens-Klassiker „1460“?', '8', '6', '10', '12'],
  ['Wofür steht „Vegan“ bei Schuhen?', 'Ohne tierische Materialien wie Leder', 'Aus Gemüse hergestellt', 'Für Veganer gemacht, aus Leder', 'Ohne Schnürsenkel'],
  ['Welches Accessoire hält eine Krawatte am Hemd?', 'Krawattennadel', 'Manschettenknopf', 'Einstecktuch', 'Hosenträger'],
  ['Wofür braucht man Manschettenknöpfe?', 'Zum Schließen von Hemdärmeln', 'Für die Hose', 'Für die Krawatte', 'Für Schuhe'],
  ['Was steckt man in die Brusttasche des Sakkos?', 'Einstecktuch', 'Krawatte', 'Fliege', 'Schal'],
  ['Wie nennt man die Schleife, die man statt Krawatte trägt?', 'Fliege', 'Schlips', 'Plastron', 'Halstuch'],
  ['Wie heißt der bekannteste Krawattenknoten?', 'Windsorknoten', 'Kreuzknoten', 'Seemannsknoten', 'Bandknoten'],
  ['Welcher Teil eines Sakkos ist das „Revers“?', 'Der umgeschlagene Kragen vorne', 'Der Ärmelaufschlag', 'Die Rückennaht', 'Das Futter'],
  ['Was ist ein Zweireiher?', 'Sakko mit zwei Knopfreihen', 'Hose mit zwei Bundfalten', 'Hemd mit zwei Taschen', 'Weste mit zwei Lagen'],
  ['Welchen Knopf lässt man beim Sakko traditionell offen?', 'Den untersten', 'Den obersten', 'Alle', 'Den mittleren'],
  ['Wie viele Schritte hat Heidi Klums „Walk“-Regel? – Spaß: Was ist ein „Walk“?', 'Das Laufen auf dem Laufsteg', 'Ein Fotoshooting', 'Ein Kleid', 'Ein Make-up-Trick'],
]);
add('mode', [
  ['Welche Königin machte das weiße Brautkleid populär?', 'Queen Victoria', 'Elisabeth I.', 'Marie Antoinette', 'Kaiserin Sisi'],
  ['Was ist Strass?', 'Glitzernde Glas-Imitation von Edelsteinen', 'Ein Stoff aus Seide', 'Ein Schuhabsatz', 'Ein Haarschnitt'],
  ['Was sind Pailletten?', 'Glänzende Plättchen zum Aufnähen', 'Kleine Perlen aus Holz', 'Spitzenborten', 'Knöpfe aus Metall'],
  ['Was ist ein Volant?', 'Eine Stoffrüsche am Saum', 'Ein Gürtel', 'Ein Ärmelschnitt', 'Ein Schmuckstück'],
  ['Unter welchem Markennamen kennt man den Klettverschluss?', 'Velcro', 'Zipper', 'Snap', 'Tesa'],
  ['Was bedeutet „bespoke“ bei Anzügen?', 'Komplett nach Maß gefertigt', 'Von der Stange', 'Gebraucht', 'Gemietet'],
  ['In welcher Londoner Straße sitzen die berühmten Maßschneider?', 'Savile Row', 'Oxford Street', 'Carnaby Street', 'Baker Street'],
  ['Welche Pariser Straße ist berühmt für Luxusmode?', 'Rue du Faubourg Saint-Honoré', 'Rue de Rivoli', 'Boulevard Haussmann', 'Rue Mouffetard'],
  ['Welche Straße in Mailand ist die Luxus-Modemeile?', 'Via Montenapoleone', 'Via Roma', 'Corso Italia', 'Via Veneto'],
  ['Welche New Yorker Straße ist berühmt fürs Luxus-Shopping?', 'Fifth Avenue', 'Wall Street', 'Broadway', 'Canal Street'],
  ['Wie heißt Düsseldorfs berühmte Luxus-Einkaufsstraße?', 'Königsallee', 'Zeil', 'Kaufingerstraße', 'Mönckebergstraße'],
  ['Welche Münchner Straße ist für Luxusmarken bekannt?', 'Maximilianstraße', 'Leopoldstraße', 'Sonnenstraße', 'Ludwigstraße'],
  ['Welche Berliner Einkaufsstraße ist am bekanntesten?', 'Kurfürstendamm', 'Unter den Linden', 'Karl-Marx-Allee', 'Oranienstraße'],
  ['Welche Hamburger Straße ist die Luxusmeile?', 'Neuer Wall', 'Reeperbahn', 'Elbchaussee', 'Ost-West-Straße'],
  ['Welche Wiener Gasse ist bekannt für Luxusgeschäfte?', 'Kohlmarkt', 'Mariahilfer Straße', 'Praterstraße', 'Naschmarkt'],
  ['Was ist ein Outlet?', 'Geschäft, das Markenware günstiger verkauft', 'Eine Modenschau', 'Ein Nähkurs', 'Eine Kleiderspende'],
  ['Was ist ein Showroom in der Modebranche?', 'Ausstellungsraum für Kollektionen', 'Ein Laufsteg', 'Eine Umkleide', 'Ein Lager'],
]);
Q.mc.mode = Q.mc.mode.filter(q => !String(q[0]).includes('Spaß:') && !q.some(x => String(x).includes('? –')));

Q.mc.mode.forEach(q => { q[0] = q[0].replace('Woher hat die Bermudashorts ihren', 'Woher haben die Bermudashorts ihren').replace('Woher hat die Raglanärmel ihren', 'Woher haben Raglanärmel ihren').replace('Woher hat das Denim', 'Woher hat der Denim'); });
Q.sort = Q.sort || {};
Q.sort.mode = [
  ['Sortiere nach Gründungsjahr der Marke.', ['Louis Vuitton', 'Burberry', 'Chanel', 'Gucci'], 'älteste'],
  ['Sortiere die Modetrends nach Jahrzehnt.', ['Flapper-Kleid', 'Minirock', 'Schulterpolster', 'Grunge'], 'frühester'],
  ['Sortiere die Kleidergrößen.', ['XXL', 'L', 'M', 'XS'], 'größte'],
  ['Sortiere nach Härte (Mohs-Skala).', ['Diamant', 'Saphir', 'Quarz', 'Perle'], 'härteste'],
  ['Sortiere die Dresscodes nach Förmlichkeit.', ['White Tie', 'Black Tie', 'Business', 'Casual'], 'am förmlichsten'],
  ['Sortiere die Hochzeitstage.', ['Rosenhochzeit', 'Porzellanhochzeit', 'Silberne Hochzeit', 'Goldene Hochzeit'], 'frühester'],
];
})();
