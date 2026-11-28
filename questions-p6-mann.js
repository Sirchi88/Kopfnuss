// KOPFNUSS – Paket 6: Alles rund um den Mann
(() => {
const { gen, rows } = window.KN_GEN;
const Q = window.QUESTIONS;
const add = (cat, arr) => { Q.mc[cat] = (Q.mc[cat] || []).concat(arr); };

const MODEL = rows(`
Corvette|Chevrolet
Camaro|Chevrolet
Charger|Dodge
Challenger|Dodge
Wrangler|Jeep
Supra|Toyota
Land Cruiser|Toyota
Prius|Toyota
Hilux|Toyota
GT-R|Nissan
Micra|Nissan
MX-5|Mazda
Impreza|Subaru
Jimny|Suzuki
Tucson|Hyundai
Sportage|Kia
500 („Cinquecento“)|Fiat
Uno|Fiat
Mégane|Renault
Kangoo|Renault
2CV („Ente“)|Citroën
DS („Göttin“)|Citroën
Käfer|VW
Bulli (T1)|VW
Tiguan|VW
Scirocco|VW
Manta|Opel
Kadett|Opel
Capri|Ford
Escort|Ford
Transit|Ford
Quattro (Ur-Quattro)|Audi
R8|Audi
X5|BMW
G-Klasse|Mercedes-Benz
Sprinter|Mercedes-Benz
Boxster|Porsche
Taycan|Porsche
Diablo|Lamborghini
Urus|Lamborghini
F40|Ferrari
Model S|Tesla
Cybertruck|Tesla
Defender|Land Rover
DB5|Aston Martin
Veyron|Bugatti
Chiron|Bugatti
P601|Trabant
353|Wartburg
`);
gen('mann', MODEL, r => `Welche Marke baute bzw. baut das Modell „${r[0]}“?`);

const BEER = rows(`
Beck's|Bremen
Jever|Jever (Friesland)
Krombacher|Kreuztal
Warsteiner|Warstein
Veltins|Meschede (Sauerland)
Bitburger|Bitburg
Radeberger|Radeberg
Paulaner|München
Augustiner|München
Erdinger|Erding
Flensburger|Flensburg
Astra|Hamburg
Holsten|Hamburg
Früh Kölsch|Köln
Reissdorf|Köln
Diebels|Issum (Niederrhein)
Rothaus|Grafenhausen (Schwarzwald)
Licher|Lich
Binding|Frankfurt am Main
Köstritzer|Bad Köstritz
Ur-Krostitzer|Krostitz
Hasseröder|Wernigerode
Wernesgrüner|Wernesgrün (Vogtland)
Sternburg|Leipzig
Berliner Kindl|Berlin
Störtebeker|Stralsund
Lübzer|Lübz
Einbecker|Einbeck
Herrenhäuser|Hannover
Weihenstephaner|Freising
Andechser|Andechs
Tegernseer|Tegernsee
Kulmbacher|Kulmbach
Schneider Weisse|Kelheim
Guinness|Dublin
Heineken|Amsterdam
Carlsberg|Kopenhagen
Pilsner Urquell|Pilsen
Budweiser Budvar|Budweis
Stella Artois|Löwen (Leuven)
Corona|Mexiko
Peroni|Rom
Tsingtao|China
Asahi|Japan
`);
gen('mann', BEER, r => `Woher kommt die Biermarke ${r[0]}?`);

const CLUBC = rows(`
FC Schalke 04|Blau-Weiß
Borussia Dortmund|Schwarz-Gelb
FC Bayern München|Rot-Weiß
Werder Bremen|Grün-Weiß
FC St. Pauli|Braun-Weiß
Bayer 04 Leverkusen|Schwarz-Rot
Borussia Mönchengladbach|Schwarz-Weiß-Grün
VfL Wolfsburg|Grün-Weiß
Hertha BSC|Blau-Weiß
TSG Hoffenheim|Blau-Weiß
Dynamo Dresden|Gelb-Schwarz
1. FC Union Berlin|Rot-Weiß
FC Augsburg|Rot-Grün-Weiß
`);
gen('mann', CLUBC, r => `Welche Vereinsfarben hat ${r[0]}?`);

const PART = rows(`
Kardanwelle|Überträgt die Kraft vom Getriebe zur Hinterachse
Ladeluftkühler|Kühlt die vom Turbo verdichtete Luft
Bremsscheibe|Bremst das Rad zusammen mit den Bremsbelägen
Einspritzdüse|Spritzt Kraftstoff fein in den Motor
Zylinderkopfdichtung|Dichtet Motorblock und Zylinderkopf ab
Ölwanne|Sammelt das Motoröl unten im Motor
Kühler|Gibt Motorwärme an die Luft ab
Lambdasonde|Misst den Sauerstoff im Abgas
Servolenkung|Macht das Lenken leichter
Achsmanschette|Schützt das Antriebsgelenk vor Schmutz
Spurstange|Verbindet Lenkung und Räder
Schalldämpfer|Macht den Auspuff leiser
Zahnriemen|Steuert Nockenwelle synchron zur Kurbelwelle
Glühkerze|Hilft dem Diesel beim Kaltstart
Vergaser|Mischte früher Benzin und Luft
Kurbelwelle|Wandelt die Kolbenbewegung in Drehung um
Kolben|Bewegt sich im Zylinder auf und ab
Ventile|Öffnen und schließen die Brennräume
`);
gen('mann', PART, r => `Wofür ist ${['Kardanwelle', 'Bremsscheibe', 'Einspritzdüse', 'Zylinderkopfdichtung', 'Ölwanne', 'Lambdasonde', 'Servolenkung', 'Achsmanschette', 'Spurstange', 'Glühkerze', 'Kurbelwelle'].includes(r[0]) ? 'die' : r[0] === 'Ventile' ? '' : 'der'} ${r[0]} da?`.replace('Wofür ist  Ventile da', 'Wofür sind die Ventile da'));
gen('mann', PART, r => `Welches Autoteil ist gemeint: ${r[1]}?`, 0);

const ACTION = rows(`
Terminator|Arnold Schwarzenegger
Predator|Arnold Schwarzenegger
Total Recall (1990)|Arnold Schwarzenegger
Con Air|Nicolas Cage
John Wick|Keanu Reeves
Die Bourne Identität|Matt Damon
Mad Max (1979)|Mel Gibson
The Expendables|Sylvester Stallone
Cliffhanger|Sylvester Stallone
Crank|Jason Statham
Jack Reacher|Tom Cruise
Beverly Hills Cop|Eddie Murphy
Ip Man|Donnie Yen
Bloodsport|Jean-Claude Van Damme
RoboCop (1987)|Peter Weller
Blade|Wesley Snipes
The Equalizer|Denzel Washington
Man on Fire|Denzel Washington
Der Soldat James Ryan|Tom Hanks
Kingsman|Taron Egerton
Casino Royale (2006)|Daniel Craig
Goldfinger|Sean Connery
GoldenEye|Pierce Brosnan
Leben und sterben lassen|Roger Moore
Armageddon|Bruce Willis
Jumanji: Willkommen im Dschungel|Dwayne Johnson
San Andreas|Dwayne Johnson
`);
gen('mann', ACTION, r => `Wer ist der Held im Actionfilm „${r[0]}“?`);

const PLANE = rows(`
Concorde|Überschall-Passagierjet
Boeing 747|Der „Jumbo-Jet“
Airbus A380|Größtes Passagierflugzeug der Welt
Spitfire|Britisches Jagdflugzeug im Zweiten Weltkrieg
Eurofighter Typhoon|Kampfjet der Bundeswehr
Hindenburg|Luftschiff, das 1937 in Lakehurst verbrannte
Ju 52|„Tante Ju“ – Wellblech-Flugzeug
Space Shuttle|Wiederverwendbarer Raumgleiter der NASA
SR-71 Blackbird|Schnellstes Flugzeug mit Strahltriebwerk
Harrier|Senkrechtstarter-Kampfjet
`);
gen('mann', PLANE, r => `Was ist bzw. war die ${r[0]}?`.replace('die Boeing', 'die Boeing').replace('die Space Shuttle', 'das Space Shuttle').replace('die Hindenburg', 'die „Hindenburg“').replace('die Harrier', 'der Harrier').replace('die Eurofighter', 'der Eurofighter').replace('die SR-71', 'die SR-71').replace('die Airbus', 'der Airbus'));
gen('mann', PLANE, r => `Welches Fluggerät ist gemeint: ${r[1]}?`, 0);

const SHIP = rows(`
Gorch Fock|Segelschulschiff der Deutschen Marine
Bismarck|Deutsches Schlachtschiff, 1941 versenkt
Queen Mary 2|Berühmter Transatlantik-Liner
Black Pearl|Piratenschiff von Jack Sparrow
Nautilus|U-Boot von Kapitän Nemo
Enterprise|Raumschiff aus „Star Trek“
Millennium Falke|Raumschiff von Han Solo
Bounty|Schiff mit berühmter Meuterei 1789
Pequod|Walfänger aus „Moby Dick“
Costa Concordia|Kreuzfahrtschiff, 2012 vor Giglio gekentert
`);
gen('mann', SHIP, r => `Was ist bzw. war die „${r[0]}“?`.replace('die „Enterprise“', 'die „Enterprise“').replace('die „Millennium Falke“', 'der „Millennium Falke“'));
gen('mann', SHIP, r => `Welches Schiff ist gemeint: ${r[1]}?`, 0);

const GAME = rows(`
Master Chief|Halo
Kratos|God of War
Link|The Legend of Zelda
Geralt von Riva|The Witcher
Ezio Auditore|Assassin's Creed
Solid Snake|Metal Gear Solid
Steve|Minecraft
CJ (Carl Johnson)|GTA: San Andreas
Arthur Morgan|Red Dead Redemption 2
Joel|The Last of Us
Crash|Crash Bandicoot
Cloud Strife|Final Fantasy VII
Leon S. Kennedy|Resident Evil
Marcus Fenix|Gears of War
Nathan Drake|Uncharted
Mario|Super Mario
Sonic|Sonic the Hedgehog
Pikachu|Pokémon
Kirby|Kirby
Samus Aran|Metroid
`);
gen('mann', GAME, r => `Aus welcher Videospiel-Reihe stammt ${r[0]}?`);
gen('mann', GAME.filter(r => !['Mario', 'Sonic', 'Kirby', 'Crash'].includes(r[0])), r => `Wie heißt eine Hauptfigur in „${r[1]}“?`, 0);

const STUDIO = rows(`
FIFA bzw. EA Sports FC|EA Sports
Call of Duty|Activision
GTA|Rockstar Games
Fortnite|Epic Games
Minecraft|Mojang
The Witcher|CD Projekt Red
Assassin's Creed|Ubisoft
Elden Ring|FromSoftware
League of Legends|Riot Games
Counter-Strike|Valve
World of Warcraft|Blizzard
Anno|Ubisoft Blue Byte
Crysis|Crytek
Gothic|Piranha Bytes
Tetris|Alexei Paschitnow (Erfinder)
`);
gen('mann', STUDIO, r => `Wer steckt hinter dem Spiel bzw. der Reihe „${r[0]}“?`);

const WATCH = rows(`
Rolex|Schweiz
Omega|Schweiz
TAG Heuer|Schweiz
Patek Philippe|Schweiz
Swatch|Schweiz
Breitling|Schweiz
Seiko|Japan
Casio|Japan
Citizen|Japan
Glashütte Original|Deutschland
A. Lange & Söhne|Deutschland
Junghans|Deutschland
Nomos|Deutschland
Cartier|Frankreich
Fossil|USA
Timex|USA
`);
gen('mann', WATCH, r => `Aus welchem Land kommt die Uhrenmarke ${r[0]}?`);

const BIKE = rows(`
Harley-Davidson|USA
Indian|USA
Ducati|Italien
Moto Guzzi|Italien
Aprilia|Italien
Vespa|Italien
KTM|Österreich
Kawasaki|Japan
Yamaha|Japan
Suzuki|Japan
Triumph|England
Simson|Deutschland (DDR)
MZ|Deutschland (DDR)
Husqvarna|Schweden
`);
gen('mann', BIKE, r => `Aus welchem Land stammt die Motorradmarke ${r[0]}?`);

const BEARD = rows(`
Dreitagebart|Kurze, gleichmäßige Stoppeln
Schnauzer|Bart nur über der Oberlippe
Goatee|Kinnbart rund um den Mund
Koteletten|Bart an den Wangenseiten vor dem Ohr
Henriquatre|Schnurrbart mit spitzem Kinnbart
Walrossbart|Sehr buschiger, herabhängender Schnurrbart
Vollbart|Bart an Wangen, Kinn & Oberlippe
Ziegenbart|Schmaler Bart nur am Kinn
Chevron|Dicker, breiter Schnurrbart
Bartöl|Pflegt Haut & Barthaare
`);
gen('mann', BEARD, r => `Was ist ein ${r[0]}?`.replace('ein Koteletten', 'mit „Koteletten“ gemeint').replace('Was ist mit', 'Was ist mit').replace('ein Bartöl', 'Bartöl'));
gen('mann', BEARD, r => `Wie heißt dieser Bartstil bzw. diese Pflege: ${r[1]}?`, 0);

const GYM = rows(`
Bankdrücken|Brust
Kniebeugen|Beine & Po
Kreuzheben|Rücken & hintere Beinkette
Klimmzüge|Breiter Rücken
Liegestütze|Brust & Trizeps
Plank|Rumpf
Bizeps-Curls|Bizeps
Dips|Trizeps
Crunches|Bauch
Schulterdrücken|Schultern
Wadenheben|Waden
Rudern am Kabel|Mittlerer Rücken
`);
gen('mann', GYM, r => `Welchen Muskel bzw. Bereich trainieren ${r[0]} vor allem?`.replace('trainieren Bankdrücken', 'trainiert Bankdrücken').replace('trainieren Kreuzheben', 'trainiert Kreuzheben').replace('trainieren Plank', 'trainiert die Plank').replace('trainieren Schulterdrücken', 'trainiert Schulterdrücken').replace('trainieren Wadenheben', 'trainiert Wadenheben').replace('trainieren Rudern', 'trainiert Rudern'));

add('mann', [
  ['Wie breit ist ein Fußballtor?', '7,32 Meter', '5 Meter', '8,50 Meter', '6 Meter'],
  ['Wie hoch ist ein Fußballtor?', '2,44 Meter', '2 Meter', '3 Meter', '1,80 Meter'],
  ['Wie weit ist der Elfmeterpunkt vom Tor entfernt?', '11 Meter', '9 Meter', '16 Meter', '7 Meter'],
  ['Wie weit muss die Mauer beim Freistoß mindestens entfernt sein?', '9,15 Meter', '5 Meter', '11 Meter', '7 Meter'],
  ['Wie heißt der Strafraum umgangssprachlich?', 'Sechzehner', 'Fünfer', 'Elfer', 'Achter'],
  ['Wie viele Auswechslungen sind heute pro Team im Profifußball normal erlaubt?', '5', '3', '7', 'Unbegrenzt'],
  ['Wofür steht VAR im Fußball?', 'Video Assistant Referee', 'Very Active Runner', 'Virtual Attack Rule', 'Visual Area Range'],
  ['Wie lange darf ein Torwart den Ball laut Regel höchstens in der Hand halten?', '6 Sekunden', '3 Sekunden', '10 Sekunden', '30 Sekunden'],
  ['Wie viele WM-Tore schoss Miroslav Klose – Rekord?', '16', '10', '14', '19'],
  ['Wie viele Tore schoss Robert Lewandowski in der Bundesliga-Saison 2020/21 (Rekord)?', '41', '40', '35', '45'],
  ['Wessen Rekord brach Lewandowski damit?', 'Gerd Müller (40 Tore)', 'Klaus Fischer', 'Jupp Heynckes', 'Uwe Seeler'],
  ['Welcher Verein ist Rekordmeister in Deutschland?', 'FC Bayern München', 'Borussia Dortmund', '1. FC Nürnberg', 'Schalke 04'],
  ['Wie heißt das Duell Dortmund gegen Schalke?', 'Revierderby', 'Nordderby', 'Rheinderby', 'Südderby'],
  ['Wie heißt das Duell Werder Bremen gegen den HSV?', 'Nordderby', 'Revierderby', 'Ostderby', 'Elbderby'],
  ['Wie heißt das große Spiel Real Madrid gegen FC Barcelona?', 'El Clásico', 'Derby della Madonnina', 'Der Klassiker', 'Superclásico'],
  ['Wie heißt das Spiel Bayern gegen Dortmund in den Medien oft?', 'Der Klassiker', 'El Clásico', 'Das Revierderby', 'Der Gipfel'],
  ['Was ist die „Grüne Hölle“?', 'Die Nürburgring-Nordschleife', 'Das Stadion von Werder Bremen', 'Ein Dschungel in Brasilien', 'Eine Achterbahn'],
  ['Wofür steht DTM?', 'Deutsche Tourenwagen-Masters', 'Deutsche Turbo-Meisterschaft', 'Daimler Turbo Motor', 'Deutsche Traktor-Meile'],
  ['Wie heißt die US-Rennserie mit Ovalkursen und Stockcars?', 'NASCAR', 'DTM', 'WRC', 'MotoGP'],
  ['Wie heißt die Rennserie für Elektro-Formelautos?', 'Formel E', 'Formel V', 'Formel Strom', 'E-Cup'],
  ['Welche Rallye führt traditionell durch Wüsten und heißt nach einer Stadt im Senegal?', 'Rallye Dakar', 'Rallye Monte Carlo', 'Safari-Rallye', 'Paris–Peking'],
  ['Welche Schraubenkopf-Art hat einen sechszackigen Stern?', 'Torx', 'Kreuzschlitz', 'Schlitz', 'Innensechskant'],
  ['Wie nennt man den Innensechskant-Schlüssel umgangssprachlich?', 'Inbus', 'Torx', 'Ringschlüssel', 'Gabelschlüssel'],
  ['Welches Holz ist das leichteste und wird im Modellbau genutzt?', 'Balsa', 'Eiche', 'Buche', 'Ebenholz'],
  ['Welches Holz ist sehr wetterfest und beliebt für Gartenmöbel & Bootsdecks?', 'Teak', 'Fichte', 'Pappel', 'Balsa'],
  ['Welches Holz ist fast schwarz und sehr schwer?', 'Ebenholz', 'Ahorn', 'Birke', 'Kiefer'],
  ['Was ist die höchste Hand beim Poker?', 'Royal Flush', 'Vierling', 'Full House', 'Straight'],
  ['Was ist beim Poker höher: Flush oder Straße?', 'Flush', 'Straße', 'Beide gleich', 'Kommt aufs Blatt an'],
  ['Was ist beim Poker höher: Full House oder Flush?', 'Full House', 'Flush', 'Beide gleich', 'Zwei Paare'],
  ['Woraus besteht ein Full House beim Poker?', 'Drilling und Paar', 'Zwei Paare', 'Fünf gleiche Farben', 'Vier gleiche Karten'],
  ['Was ist beim Skat der „Grand“?', 'Ein Spiel, bei dem nur die Buben Trumpf sind', 'Ein Spiel ohne Trumpf', 'Ein Strafspiel', 'Die höchste Karte'],
  ['Wie heißt beim Skat ein Spiel, bei dem man keinen Stich machen darf?', 'Null', 'Grand', 'Ramsch', 'Kontra'],
  ['Wie viele Augen braucht man beim Skat mindestens zum Gewinnen?', '61', '50', '60', '66'],
  ['Was bedeutet „Schneider“ beim Skat?', 'Die Gegner haben 30 Augen oder weniger', 'Man hat alle Stiche', 'Man hat keinen Buben', 'Das Spiel wurde abgebrochen'],
  ['Bei welcher Kerntemperatur ist ein Rindersteak ungefähr „medium“?', 'Rund 56 °C', 'Rund 40 °C', 'Rund 75 °C', 'Rund 90 °C'],
  ['Bei welcher Kerntemperatur wird Pulled Pork zart zum Zupfen?', 'Rund 92–95 °C', 'Rund 60 °C', 'Rund 70 °C', 'Rund 120 °C'],
  ['Welche Kerntemperatur sollte Hähnchen mindestens erreichen?', 'Rund 75 °C', 'Rund 50 °C', 'Rund 60 °C', 'Rund 100 °C'],
  ['Wie heißt die chemische Reaktion, die Fleisch beim Anbraten bräunt?', 'Maillard-Reaktion', 'Karamellisierung', 'Oxidation', 'Fermentation'],
  ['Was ist „Reverse Searing“?', 'Erst sanft garen, dann scharf anbraten', 'Erst scharf anbraten, dann ruhen', 'Fleisch rückwärts schneiden', 'Grillen ohne Hitze'],
  ['Was ist ein „Rub“ beim Grillen?', 'Trockene Gewürzmischung zum Einreiben', 'Eine Grillzange', 'Ein Kohleanzünder', 'Eine Soße'],
  ['Was brennt länger: Holzkohle oder Briketts?', 'Briketts', 'Holzkohle', 'Beide gleich', 'Keins von beiden'],
  ['Wofür nutzt man einen Anzündkamin?', 'Kohle schnell und ohne Spiritus durchglühen', 'Bier kalt stellen', 'Fleisch räuchern', 'Den Rost reinigen'],
  ['Woher muss ein „Scotch“ stammen?', 'Schottland', 'Irland', 'USA', 'England'],
  ['Woher stammt Bourbon?', 'USA', 'Schottland', 'Irland', 'Kanada'],
  ['Was bedeutet „Single Malt“?', 'Nur Gerstenmalz aus einer einzigen Destillerie', 'Ein Whisky, der nur einmal destilliert ist', 'Ein Whisky aus einem einzigen Fass', 'Whisky ohne Wasser'],
  ['Für welchen Geschmack ist Whisky von der Insel Islay berühmt?', 'Rauchig-torfig', 'Süß-fruchtig', 'Salzig-sauer', 'Bitter-schokoladig'],
  ['Was ist ein „Supersatz“ im Krafttraining?', 'Zwei Übungen direkt hintereinander', 'Einen Satz mit 100 Wiederholungen', 'Zehn Sätze', 'Einen Satz bis zum Umfallen'],
  ['Wofür steht HIIT?', 'High Intensity Interval Training', 'Heavy Iron Intense Training', 'Hard Inner Impact Test', 'Healthy Intense Indoor Training'],
  ['Wie viel Eiweiß pro kg Körpergewicht empfehlen viele Experten für Muskelaufbau?', 'Rund 1,6–2 g', 'Rund 0,2 g', 'Rund 5 g', 'Rund 10 g'],
]);

const STYLE = rows(`
Pils|Pilsen (Tschechien)
Kölsch|Köln
Altbier|Düsseldorf
Berliner Weisse|Berlin
Gose|Goslar
Rauchbier|Bamberg
Stout|Irland
India Pale Ale|England
Trappistenbier|Belgien
Lambic|Belgien
Bockbier|Einbeck
Weißbier|Bayern
`);
gen('mann', STYLE, r => `Woher stammt der Bierstil ${r[0]} ursprünglich?`);
const HQ = rows(`
VW|Wolfsburg
BMW|München
Audi|Ingolstadt
Mercedes-Benz|Stuttgart
Porsche|Stuttgart-Zuffenhausen
Opel|Rüsselsheim
Ford (Deutschland)|Köln
Ferrari|Maranello
Lamborghini|Sant'Agata Bolognese
Fiat|Turin
Volvo|Göteborg
Škoda|Mladá Boleslav
Seat|Martorell
Toyota|Toyota City
Tesla|Austin
Bugatti|Molsheim
Trabant (früher)|Zwickau
Wartburg (früher)|Eisenach
`);
gen('mann', HQ, r => `Wo hat ${r[0]} seinen Hauptsitz bzw. sein Stammwerk?`);
const FOUNDC = rows(`
Ferrari|Enzo Ferrari
Lamborghini|Ferruccio Lamborghini
Ford|Henry Ford
Opel|Adam Opel
Honda|Soichiro Honda
Toyota|Kiichiro Toyoda
Chevrolet|Louis Chevrolet & William Durant
Bugatti|Ettore Bugatti
Chrysler|Walter Chrysler
Dodge|John & Horace Dodge
Citroën|André Citroën
Renault|Louis Renault (mit Brüdern)
Peugeot|Armand Peugeot (Autosparte)
`);
gen('mann', FOUNDC, r => `Wer gründete die Automarke ${r[0]}?`);
const SPIR = rows(`
Jägermeister|Wolfenbüttel
Underberg|Rheinberg
Asbach|Rüdesheim
Ramazzotti|Mailand
Campari|Mailand
Aperol|Padua
Pastis (Ricard)|Marseille
Jack Daniel's|Lynchburg (Tennessee)
Jim Beam|Kentucky
Johnnie Walker|Schottland
Jameson|Irland
Havana Club|Kuba
Absolut Vodka|Schweden
Bombay Sapphire|England
Hendrick's Gin|Schottland
Malibu|Barbados
Baileys|Irland
Kahlúa|Mexiko
`);
gen('mann', SPIR, r => `Woher stammt ${r[0]}?`);
const COCK2 = rows(`
Long Island Iced Tea|Mehrere Spirituosen & Cola
Bloody Mary|Wodka & Tomatensaft
Tequila Sunrise|Tequila, Orangensaft & Grenadine
Espresso Martini|Wodka, Kaffeelikör & Espresso
Old Fashioned|Whiskey, Zucker & Bitter
Daiquiri|Rum, Limette & Zucker
Cosmopolitan|Wodka, Cranberry & Limette
Hugo|Holunderblütensirup, Minze & Prosecco
Whiskey Sour|Whiskey, Zitrone & Zucker
Zombie|Mehrere Rumsorten & Fruchtsäfte
`);
gen('mann', COCK2, r => `Was gehört typischerweise in einen ${r[0]}?`.replace('in einen Bloody Mary', 'in eine Bloody Mary'));
const CUT2 = rows(`
Tomahawk|Rib-Eye mit langem Rippenknochen
Flat Iron|Zartes Steak aus der Schulter
Porterhouse|Großes T-Bone mit viel Filet
Entrecôte|Zwischenrippenstück vom Rind
Hüftsteak|Steak aus der Rinderhüfte
Bavette|Steak aus der Flanke
Short Ribs|Kurze Rinderrippen zum Schmoren
Schäufele|Schweineschulter mit Knochen (Franken)
Haxe|Unterschenkel vom Schwein
Kotelett|Rippenstück mit Knochen vom Schwein
`);
gen('mann', CUT2, r => `Was ist ${['Short Ribs'].includes(r[0]) ? '' : ['Haxe'].includes(r[0]) ? 'eine' : r[0] === 'Schäufele' ? 'ein' : 'ein'} ${r[0]}?`.replace('Was ist  Short Ribs', 'Was sind Short Ribs'));
add('mann', [
  ['Seit wann gilt das bayerische Reinheitsgebot?', '1516', '1616', '1871', '1416'],
  ['Welche Zutaten erlaubt das Reinheitsgebot (heute)?', 'Wasser, Malz, Hopfen & Hefe', 'Wasser, Zucker, Hopfen', 'Nur Wasser & Malz', 'Wasser, Weizen, Honig'],
  ['Aus welchem Glas trinkt man Kölsch?', 'Stange', 'Maßkrug', 'Tulpe', 'Humpen'],
  ['Aus welchem Glas trinkt man Altbier typischerweise?', 'Becher', 'Stange', 'Weizenglas', 'Maß'],
  ['Wie viel passt in eine Maß?', '1 Liter', '0,5 Liter', '2 Liter', '0,75 Liter'],
  ['Was ist ein „Herrengedeck“ in Norddeutschland oft?', 'Bier und ein Schnaps', 'Sekt und Kaviar', 'Kaffee und Kuchen', 'Wein und Käse'],
  ['Wie heißen die drei Teilstreitkräfte der Bundeswehr klassisch?', 'Heer, Luftwaffe & Marine', 'Armee, Flotte & Garde', 'Infanterie, Panzer & Artillerie', 'Polizei, Zoll & Heer'],
  ['In welchem Jahr wurde die Wehrpflicht in Deutschland ausgesetzt?', '2011', '2001', '1990', '2020'],
  ['Was treibt eine Automatikuhr an?', 'Die Bewegung des Handgelenks', 'Eine Batterie', 'Solarstrom', 'Ein Ladekabel'],
  ['Was treibt eine Quarzuhr an?', 'Eine Batterie mit Quarzkristall', 'Ein Pendel', 'Die Handgelenkbewegung allein', 'Wasser'],
  ['Wie heißt die Komplikation, die bei einer Uhr Stoppfunktionen bietet?', 'Chronograph', 'Tourbillon', 'Mondphase', 'Datum'],
  ['Wofür steht „wasserdicht 100 m“ bei Uhren in der Praxis meist?', 'Schwimmen & Schnorcheln ok', 'Tauchen bis 100 m sicher', 'Nur Spritzwasser', 'Duschen verboten'],
  ['Welche Schraube ist der „Allrounder“ für Holz in vielen Werkstätten?', 'Spanplattenschraube (z. B. Spax)', 'Maschinenschraube M8', 'Blechschraube', 'Gewindestange'],
  ['Wofür braucht man einen Dübel?', 'Schrauben in Mauerwerk festen Halt geben', 'Holz verleimen', 'Fliesen schneiden', 'Rohre abdichten'],
  ['Mit welchem Werkzeug prüft man, ob etwas gerade ist?', 'Wasserwaage', 'Zollstock', 'Schraubzwinge', 'Feile'],
  ['Wofür nutzt man einen Phasenprüfer?', 'Prüfen, ob Strom an einer Leitung anliegt', 'Wasserdruck messen', 'Holzfeuchte messen', 'Reifendruck prüfen'],
  ['Was ist eine Schraubzwinge?', 'Klemme zum Festhalten von Werkstücken', 'Schraubenzieher mit Ratsche', 'Spezialbohrer', 'Dübelsorte'],
  ['Welcher Reifendruck-Fehler erhöht den Spritverbrauch?', 'Zu niedriger Druck', 'Zu hoher Druck', 'Gar keiner', 'Neue Reifen'],
  ['Wie oft sollte man beim Auto ungefähr das Motoröl wechseln (Faustregel)?', 'Alle 15.000–30.000 km bzw. jährlich', 'Alle 1.000 km', 'Nie', 'Alle 200.000 km'],
  ['Was bedeutet die rote Öl-Warnleuchte im Auto?', 'Zu wenig Öldruck – sofort anhalten', 'Tank ist leer', 'Reifen platt', 'Licht ist an'],
  ['Wofür steht „PS“ beim Auto?', 'Pferdestärke', 'Power Speed', 'Pro Sekunde', 'Pferdeschub'],
  ['Wie viel Kilowatt entspricht ungefähr 100 PS?', 'Rund 74 kW', 'Rund 100 kW', 'Rund 136 kW', 'Rund 50 kW'],
  ['Was bedeutet „Hubraum“?', 'Volumen aller Zylinder', 'Platz im Kofferraum', 'Höhe der Karosserie', 'Größe des Tanks'],
]);


const BRAND2 = rows(`
Cupra|Spanien
Dacia|Rumänien
Lada|Russland
Tata|Indien
Mahindra|Indien
Polestar|Schweden
Koenigsegg|Schweden
Pagani|Italien
Lancia|Italien
Lotus|England
Mini|England
Rimac|Kroatien
Genesis|Südkorea
Kia|Südkorea
Infiniti|Japan
Lincoln|USA
Buick|USA
Hummer|USA
Rivian|USA
Alpine|Frankreich
Borgward|Deutschland
Maybach|Deutschland
Wiesmann|Deutschland
Škoda|Tschechien
NIO|China
Geely|China
`);
gen('mann', BRAND2, r => `Aus welchem Land kommt die Automarke ${r[0]}?`);

})();
