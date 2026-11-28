// KOPFNUSS – Paket 6: Woher weißt du das?!
(() => {
const { gen, rows, sh } = window.KN_GEN;
const Q = window.QUESTIONS;
const add = (cat, arr) => { Q.mc[cat] = (Q.mc[cat] || []).concat(arr); };

const PHOB = rows(`
Coulrophobie|Clowns
Pogonophobie|Bärten
Xanthophobie|Der Farbe Gelb
Hippopotomonstrosesquippedaliophobie|Langen Wörtern
Somniphobie|Dem Einschlafen
Chronophobie|Dem Vergehen der Zeit
Anatidaephobie|Einer Ente, die einen beobachtet
Turophobie|Käse
Lachanophobie|Gemüse
Ablutophobie|Waschen & Baden
Omphalophobie|Bauchnabeln
Pteronophobie|Mit Federn gekitzelt zu werden
Spektrophobie|Spiegeln
Phasmophobie|Geistern
Selenophobie|Dem Mond
Heliophobie|Sonnenlicht
Chiroptophobie|Fledermäusen
Apiphobie|Bienen
Ornithophobie|Vögeln
Thalassophobie|Tiefem Meer
Arithmophobie|Zahlen
Bibliophobie|Büchern
Didaskaleinophobie|Der Schule
Ergasiophobie|Arbeit & Verantwortung
Koumpounophobie|Knöpfen
`);
gen('wtf', PHOB, r => `Wovor fürchtet sich jemand mit ${r[0]}?`);
gen('wtf', PHOB, r => `Wie heißt die Angst vor ${r[1]}?`, 0);

const LAT = rows(`
Ceterum censeo|Im Übrigen meine ich
Do ut des|Ich gebe, damit du gibst
In memoriam|Zur Erinnerung an
Mea culpa|Meine Schuld
Post scriptum|Nachgeschrieben
Ad hoc|Aus dem Augenblick heraus
Ad absurdum|Bis zur Sinnlosigkeit
Alter Ego|Das andere Ich
Carpe noctem|Nutze die Nacht
Cui bono?|Wem nützt es?
Deus ex machina|Gott aus der Maschine (überraschende Lösung)
Homo sapiens|Der weise Mensch
In dubio pro reo|Im Zweifel für den Angeklagten
Lapsus linguae|Versprecher
Non scholae, sed vitae discimus|Nicht für die Schule, für das Leben lernen wir
Pecunia non olet|Geld stinkt nicht
Summa cum laude|Mit höchstem Lob
Terra incognita|Unbekanntes Land
Veni, vidi, vino? |X
Vox populi|Stimme des Volkes
Corpus delicti|Beweisstück
Habemus Papam|Wir haben einen Papst
`).filter(r => r[1] !== 'X');
gen('wtf', LAT, r => `Was bedeutet „${r[0]}“ übersetzt?`);
gen('wtf', LAT, r => `Welche lateinische Wendung bedeutet: ${r[1]}?`, 0);

const GROUP = rows(`
Elefanten|a parade
Bären|a sloth
Kamele|a caravan
Hyänen|a cackle
Leoparden|a leap
Tiger|an ambush
Hasen|a fluffle
Igel|an array
Möwen|a squabble
Schildkröten|a bale
Spatzen|a host
Stare|a murmuration
Pfauen|an ostentation
Ameisen|a colony
Bienen|a hive
`);
gen('wtf', GROUP, r => `Wie nennt man im Englischen eine Gruppe von ${r[0]}?`);

const WORD = rows(`
Donaudampfschifffahrtsgesellschaftskapitän|Ein berühmtes deutsches Bandwurmwort
Schnapsleiche|Jemand, der betrunken eingeschlafen ist
Fingerspitzengefühl|Feines Gespür
Kuddelmuddel|Durcheinander
Schlafmütze|Träger oder verschlafener Mensch
Pantoffelheld|Mann, der zu Hause nichts zu sagen hat
Naseweis|Vorlautes Kind
Zappelphilipp|Unruhiges Kind
Erbsenzähler|Kleinlicher Mensch
Hasenfuß|Feigling
Dreikäsehoch|Kleines Kind
Schattenparker|Weichei
Plaudertasche|Jemand, der viel redet
Brückentag|Arbeitstag zwischen Feiertag und Wochenende
Fernweh|Sehnsucht nach der Ferne
Geborgenheit|Gefühl von Sicherheit & Wärme
Feierabendbier|Bier nach der Arbeit
Ohrwurm|Lied, das nicht aus dem Kopf geht
Zeitgeist|Geist der Epoche
Kopfkissenbuch? |X
Schadenfreude|Freude über das Pech anderer
Weichei|Ängstlicher, zimperlicher Mensch
Kuddelmuddel2? |X
Luftschloss|Unrealistischer Traum
Wolkenkuckucksheim|Fantasiewelt
`).filter(r => r[1] !== 'X');
gen('wtf', WORD, r => `Was ist bzw. bedeutet „${r[0]}“?`);

const IDIOM = rows(`
Tomaten auf den Augen haben|Etwas Offensichtliches nicht sehen
Die Katze im Sack kaufen|Etwas ungeprüft kaufen
Den Nagel auf den Kopf treffen|Genau das Richtige sagen
Ins Fettnäpfchen treten|Eine Peinlichkeit begehen
Jemandem einen Bären aufbinden|Jemanden anlügen
Blau machen|Schwänzen
Auf dem Holzweg sein|Sich irren
Schwein haben|Glück haben
Die Kuh vom Eis holen|Ein Problem lösen
Da steppt der Bär|Da ist richtig was los
Den Teufel an die Wand malen|Unheil heraufbeschwören
Mit jemandem ein Hühnchen rupfen|Einen Streit austragen
Etwas auf die lange Bank schieben|Etwas aufschieben
Nur Bahnhof verstehen|Gar nichts verstehen
Das ist nicht mein Bier|Das geht mich nichts an
Jemandem auf den Keks gehen|Jemanden nerven
Die Nase voll haben|Genug haben
Hals- und Beinbruch|Viel Glück
Kohldampf haben|Großen Hunger haben
Das ist für die Katz|Das ist umsonst
Perlen vor die Säue werfen|Wertvolles an Unwürdige verschwenden
Wissen, wo der Hase im Pfeffer liegt|Den Kern des Problems kennen
Jemandem reinen Wein einschenken|Jemandem die Wahrheit sagen
Ein Brett vor dem Kopf haben|Etwas Einfaches nicht kapieren
Sich zum Affen machen|Sich lächerlich machen
`);
gen('wtf', IDIOM, r => `Was bedeutet die Redewendung „${r[0]}“?`);
gen('wtf', IDIOM, r => `Welche Redewendung bedeutet: ${r[1]}?`, 0);

const PROV = rows(`
Wer anderen eine Grube gräbt|fällt selbst hinein
Lügen haben|kurze Beine
Morgenstund hat|Gold im Mund
Der Apfel fällt nicht|weit vom Stamm
Wer zuletzt lacht|lacht am besten
Übung macht|den Meister
Viele Köche|verderben den Brei
Ohne Fleiß|kein Preis
Hunde, die bellen|beißen nicht
Wer A sagt|muss auch B sagen
Aller guten Dinge|sind drei
Der frühe Vogel|fängt den Wurm
Stille Wasser|sind tief
Was Hänschen nicht lernt|lernt Hans nimmermehr
Wo ein Wille ist|ist auch ein Weg
Kleinvieh macht|auch Mist
Den Letzten beißen|die Hunde
Wie man in den Wald hineinruft|so schallt es heraus
Reden ist Silber|Schweigen ist Gold
In der Kürze liegt|die Würze
Wer nicht wagt|der nicht gewinnt
Ende gut|alles gut
Eile mit|Weile
Steter Tropfen|höhlt den Stein
Wer im Glashaus sitzt|sollte nicht mit Steinen werfen
`);
gen('wtf', PROV, r => `Wie geht das Sprichwort weiter? „${r[0]} …“`);

const GR = ['Alpha', 'Beta', 'Gamma', 'Delta', 'Epsilon', 'Zeta', 'Eta', 'Theta', 'Iota', 'Kappa', 'Lambda', 'My', 'Ny', 'Xi', 'Omikron', 'Pi', 'Rho', 'Sigma', 'Tau', 'Ypsilon', 'Phi', 'Chi', 'Psi', 'Omega'];
Q.mc.wtf = Q.mc.wtf || [];
GR.slice(0, -1).forEach((g, i) => { const wrong = sh(GR.filter((x, k) => k !== i + 1 && k !== i)).slice(0, 3); Q.mc.wtf.push([`Welcher griechische Buchstabe folgt auf ${g}?`, GR[i + 1], ...wrong]); });

const ROMN = [[1984, 'MCMLXXXIV'], [2025, 'MMXXV'], [1999, 'MCMXCIX'], [2000, 'MM'], [1066, 'MLXVI'], [1492, 'MCDXCII'], [1789, 'MDCCLXXXIX'], [1945, 'MCMXLV'], [1989, 'MCMLXXXIX'], [2010, 'MMX'], [444, 'CDXLIV'], [999, 'CMXCIX'], [49, 'XLIX'], [14, 'XIV'], [90, 'XC'], [400, 'CD'], [1500, 'MD'], [1666, 'MDCLXVI'], [2024, 'MMXXIV'], [1871, 'MDCCCLXXI']];
ROMN.forEach(([n, r]) => { const near = sh([n + 10, n - 10, n + 1, n - 1, n + 100, n - 100].filter(x => x > 0)).slice(0, 3); Q.mc.wtf.push([`Welche Zahl ist die römische Zahl ${r}?`, String(n), ...near.map(String)]); });

const ZOD = rows(`
5. April|Widder
3. Mai|Stier
10. Juni|Zwillinge
5. Juli|Krebs
10. August|Löwe
5. September|Jungfrau
10. Oktober|Waage
5. November|Skorpion
10. Dezember|Schütze
5. Januar|Steinbock
5. Februar|Wassermann
5. März|Fische
`);
gen('wtf', ZOD, r => `Welches Sternzeichen hat jemand, der am ${r[0]} Geburtstag hat?`);
const CHIN = rows(`
2024|Drache
2025|Schlange
2023|Hase
2022|Tiger
2021|Büffel
2020|Ratte
2019|Schwein
2018|Hund
2017|Hahn
2016|Affe
2015|Ziege
2014|Pferd
`);
gen('wtf', CHIN, r => `Welches Tier gehört im chinesischen Horoskop zum Jahr ${r[0]}?`);

const GODS = rows(`
Zeus|Jupiter
Hera|Juno
Poseidon|Neptun
Ares|Mars
Aphrodite|Venus
Hermes|Merkur
Athene|Minerva
Artemis|Diana
Hades|Pluto
Hephaistos|Vulcanus
Dionysos|Bacchus
Demeter|Ceres
Eros|Amor
Hestia|Vesta
Kronos|Saturn
`);
gen('wtf', GODS, r => `Wie heißt der griechische Gott ${r[0]} bei den Römern?`.replace('der griechische Gott Hera', 'die griechische Göttin Hera').replace('der griechische Gott Aphrodite', 'die griechische Göttin Aphrodite').replace('der griechische Gott Athene', 'die griechische Göttin Athene').replace('der griechische Gott Artemis', 'die griechische Göttin Artemis').replace('der griechische Gott Demeter', 'die griechische Göttin Demeter').replace('der griechische Gott Hestia', 'die griechische Göttin Hestia'));
const DOM = rows(`
Zeus|Göttervater, Himmel & Blitz
Poseidon|Meer & Erdbeben
Hades|Unterwelt
Ares|Krieg
Aphrodite|Liebe & Schönheit
Hermes|Götterbote & Händler
Athene|Weisheit
Apollon|Licht, Musik & Dichtkunst
Artemis|Jagd
Dionysos|Wein & Rausch
Hephaistos|Schmiedekunst & Feuer
Nike|Sieg
Odin|Göttervater der Germanen
Thor|Donner
Loki|List & Chaos
Freya|Liebe & Fruchtbarkeit (germanisch)
Ra|Sonne (Ägypten)
Anubis|Totengott mit Schakalkopf
Osiris|Jenseits & Wiedergeburt
Horus|Himmelsgott mit Falkenkopf
Thot|Weisheit & Schreiber (Ägypten)
`);
gen('wtf', DOM, r => `Wofür ist ${r[0]} in der Mythologie zuständig?`);
gen('wtf', DOM, r => `Welcher Gott bzw. welche Göttin passt: ${r[1]}?`, 0);

const FAKE = rows(`
Handy|Mobile phone bzw. cell phone
Beamer|Projector
Oldtimer|Vintage car
Smoking|Tuxedo
Showmaster|Host
Mobbing|Bullying
Shooting (Fotos)|Photo shoot
Dressman|Male model
Messie|Hoarder
Public Viewing|Öffentliches Fußballschauen heißt so nicht – im US-Englisch ist es eine Totenaufbahrung
Body Bag (Tasche)|Im Englischen ein Leichensack
Home-Office|Im Britischen das Innenministerium
`);
gen('wtf', FAKE.slice(0, 9), r => `Wie sagt man zum deutschen „${r[0]}“ auf echtem Englisch?`);
gen('wtf', FAKE.slice(9), r => `Was ist das Lustige am deutschen Wort „${r[0]}“?`);

const MONTH = rows(`
Januar|Janus, Gott der Türen & Anfänge
März|Mars, Gott des Krieges
Juni|Juno, Göttin der Ehe
Juli|Julius Caesar
August|Kaiser Augustus
September|Lateinisch „sieben“ (früher 7. Monat)
Oktober|Lateinisch „acht“ (früher 8. Monat)
Dezember|Lateinisch „zehn“ (früher 10. Monat)
Donnerstag|Donar (Thor), Gott des Donners
Freitag|Frigg bzw. Freya
Dienstag|Thing (Volksversammlung) bzw. Gott Tyr
Samstag|Sabbat
`);
gen('wtf', MONTH, r => `Woher hat der ${r[0]} seinen Namen?`);

add('wtf', [
  ['Wie viele Tasten hat ein normales Klavier?', '88', '52', '100', '76'],
  ['Wie viele Herzen hat ein Oktopus?', '3', '1', '2', '8'],
  ['Welche Farbe hat das Blut eines Oktopus?', 'Blau', 'Rot', 'Grün', 'Gelb'],
  ['Welches Tier kann nicht rückwärts laufen?', 'Känguru', 'Hund', 'Katze', 'Pferd'],
  ['Welches Tier schläft im Stehen?', 'Pferd', 'Katze', 'Hund', 'Schwein'],
  ['Welche Frucht wächst nicht auf Bäumen, obwohl viele das denken?', 'Banane', 'Apfel', 'Kirsche', 'Mango'],
  ['Wie viele Zeitzonen hat Frankreich (inkl. Überseegebiete)?', '12', '1', '3', '6'],
  ['Welches Land hat die meisten Inseln?', 'Schweden', 'Griechenland', 'Indonesien', 'Philippinen'],
  ['Welcher Kontinent hat keine Schlangen in freier Natur?', 'Antarktis', 'Europa', 'Australien', 'Afrika'],
  ['Wie heißt die Hauptstadt mit dem längsten Namen (Kurzform: Bangkok)?', 'Krung Thep Maha Nakhon …', 'Ulaanbaatar', 'Ouagadougou', 'Antananarivo'],
  ['Wie viele Kilometer ist die Chinesische Mauer (mit allen Abschnitten) ungefähr lang?', 'Über 20.000 km', 'Rund 500 km', 'Rund 2.000 km', 'Rund 100 km'],
  ['Kann man die Chinesische Mauer mit bloßem Auge vom Mond sehen?', 'Nein', 'Ja, ganz deutlich', 'Nur nachts', 'Nur bei Vollmond'],
  ['Was war Coca-Cola ursprünglich?', 'Ein Medizin-Getränk', 'Ein Waschmittel', 'Ein Haarwasser', 'Ein Bier'],
  ['Wie wurde der Post-it-Zettel erfunden?', 'Durch einen „misslungenen“ Kleber', 'Als Geschenkpapier', 'Für Schultafeln', 'Als Briefmarke'],
  ['Wodurch entdeckte Percy Spencer die Mikrowelle?', 'Ein Schokoriegel schmolz in seiner Tasche', 'Ein Ei explodierte', 'Popcorn platzte im Labor', 'Ein Toast verbrannte'],
  ['Wie entdeckte Alexander Fleming das Penicillin?', 'Schimmel auf einer vergessenen Bakterienschale', 'In einem Bergwerk', 'Beim Brotbacken', 'In Meerwasser'],
  ['Welches Wort ist das längste im Duden (ohne Zusammensetzungen gesucht, oft genannt)?', 'Kraftfahrzeug-Haftpflichtversicherung', 'Donaudampfschiff', 'Streichholzschächtelchen', 'Rindfleischetikettierung'],
  ['Wie viele Buchstaben hat das hawaiianische Alphabet?', '13', '26', '8', '30'],
  ['Welcher Buchstabe kommt in deutschen Texten am häufigsten vor?', 'E', 'A', 'S', 'N'],
  ['Welches dieser Wörter ist ein Palindrom?', 'Rentner', 'Reiter', 'Ritter', 'Rinder'],
  ['Wie lange dauerte der kürzeste Krieg der Geschichte (Britannien gegen Sansibar 1896) ungefähr?', 'Rund 40 Minuten', 'Rund 4 Tage', 'Rund 4 Wochen', 'Rund 4 Jahre'],
  ['Wie viele Jahre dauerte der Hundertjährige Krieg wirklich?', '116', '100', '99', '120'],
  ['Wie viele Kinder hatte Johann Sebastian Bach?', '20', '2', '7', '12'],
  ['Welcher Komponist war zum Ende seines Lebens taub?', 'Ludwig van Beethoven', 'Wolfgang Amadeus Mozart', 'Johann Sebastian Bach', 'Joseph Haydn'],
  ['Wie viele Sinne hat der Mensch laut Wissenschaft mehr als die klassischen fünf?', 'Deutlich mehr, z. B. Gleichgewicht & Temperatur', 'Genau keine', 'Nur einen', 'Genau zehn'],
  ['Was zählt man mit dem Wort „Dutzend“?', '12 Stück', '10 Stück', '20 Stück', '100 Stück'],
  ['Wie viele Stück sind ein „Schock“?', '60', '12', '144', '100'],
  ['Wie viele Stück sind ein „Gros“?', '144', '12', '60', '1.000'],
  ['Wie viel ist eine „Billion“ im Deutschen?', 'Eine Million Millionen', 'Tausend Millionen', 'Eine Million', 'Hundert Millionen'],
  ['Wie heißt die Zahl mit einer 1 und 100 Nullen?', 'Googol', 'Milliarde', 'Zillion', 'Infinitum'],
  ['Wie viele Seiten hat ein Ikosaeder?', '20', '12', '8', '6'],
  ['Wie viele Ecken hat ein Würfel?', '8', '6', '12', '4'],
  ['Welche Augenzahl liegt auf einem normalen Würfel gegenüber der 6?', '1', '2', '3', '5'],
  ['Wie viele Punkte hat ein normaler Spielwürfel insgesamt?', '21', '18', '24', '36'],
  ['Wie viele Karten hat ein Skatblatt?', '32', '52', '36', '40'],
  ['Wie viele Felder hat ein Monopoly-Spielbrett?', '40', '36', '52', '64'],
]);

const MOON = rows(`
Phobos & Deimos|Mars
Titan|Saturn
Io, Europa & Ganymed|Jupiter
Triton|Neptun
Charon|Pluto
Miranda & Titania|Uranus
`);
gen('wtf', MOON, r => `Um welchen Himmelskörper kreisen die Monde ${r[0]}?`.replace('die Monde Titan', 'der Mond Titan').replace('die Monde Triton', 'der Mond Triton').replace('die Monde Charon', 'der Mond Charon').replace('kreisen der', 'kreist der'));
const BRAND = rows(`
Haribo|Hans Riegel aus Bonn
Adidas|Adi Dassler
Lego|Dänisch „leg godt“ – spiel gut
Ikea|Ingvar Kamprad, Elmtaryd, Agunnaryd
Aldi|Albrecht Diskont
Edeka|Einkaufsgenossenschaft der Kolonialwarenhändler
Hanuta|Haselnusstafel
Nivea|Lateinisch „niveus“ – schneeweiß
Persil|Perborat & Silikat
Tesa|Mitarbeiterin Elsa Tesmer
Audi|Lateinisch „Horch!“ (Gründer August Horch)
Google|Die Zahl Googol
Amazon|Der Fluss Amazonas
Pepsi|Das Verdauungsenzym Pepsin
Rewe|Revisionsverband der Westkauf-Genossenschaften
Wikipedia|Hawaiisch „wiki“ (schnell) + Enzyklopädie
Bluetooth|Wikingerkönig Harald Blauzahn
Starbucks|Steuermann aus „Moby Dick“
Volvo|Lateinisch „ich rolle“
Asics|„Anima sana in corpore sano“
Hertha BSC|Ein Ausflugsdampfer
Häagen-Dazs|Ausgedachter, skandinavisch klingender Fantasiename
`);
gen('wtf', BRAND, r => `Woher stammt der Name „${r[0]}“?`);
gen('wtf', BRAND, r => `Welcher Markenname steckt hinter: ${r[1]}?`, 0);
add('wtf', [
  ['Warum sind Flamingos rosa?', 'Durch Farbstoffe in ihrer Nahrung', 'Sie werden so geboren', 'Wegen der Sonne', 'Wegen kaltem Wasser'],
  ['Welches Tier hat Fingerabdrücke, die menschlichen sehr ähneln?', 'Koala', 'Hund', 'Pferd', 'Igel'],
  ['Was machen Seeotter oft beim Schlafen?', 'Händchen halten', 'Singen', 'Tauchen', 'Im Kreis schwimmen'],
  ['Welche Farbe hat die Zunge einer Giraffe?', 'Blau-schwarz', 'Rosa', 'Gelb', 'Grün'],
  ['Welche Farbe hat die Haut eines Eisbären unter dem Fell?', 'Schwarz', 'Weiß', 'Rosa', 'Grau-blau'],
  ['Welches große Säugetier kann nicht springen?', 'Elefant', 'Pferd', 'Kuh', 'Giraffe'],
  ['Wie schnell kann das Herz eines Kolibris schlagen?', 'Über 1.000 Mal pro Minute', 'Rund 60 Mal pro Minute', 'Rund 10 Mal pro Minute', 'Rund 200 Mal pro Stunde'],
  ['Was kann ein Krokodil nicht?', 'Die Zunge herausstrecken', 'Schwimmen', 'Tauchen', 'Laufen'],
  ['Wie schlafen Delfine?', 'Mit einer Gehirnhälfte', 'Gar nicht', 'Nur an Land', 'Kopfüber am Grund'],
  ['Welchen Geschmack können Katzen nicht wahrnehmen?', 'Süß', 'Salzig', 'Sauer', 'Bitter'],
  ['Mit welchem Tier ist das Huhn näher verwandt?', 'Tyrannosaurus rex', 'Krokodil', 'Schlange', 'Schildkröte'],
  ['Wie lange können Faultiere die Luft anhalten?', 'Bis zu 40 Minuten', 'Höchstens 1 Minute', 'Bis zu 5 Stunden', 'Gar nicht'],
  ['Was ist bei jedem Hund einzigartig – wie ein Fingerabdruck?', 'Der Nasenabdruck', 'Die Pfotenfarbe', 'Die Schwanzlänge', 'Das Bellen'],
  ['Was können Menschen nicht gleichzeitig?', 'Atmen und schlucken', 'Lachen und weinen', 'Gehen und reden', 'Blinzeln und sehen'],
  ['Wann ist man im Laufe des Tages am größten?', 'Morgens', 'Mittags', 'Abends', 'Nachts'],
  ['Welcher Körperteil hat keine Blutgefäße?', 'Hornhaut des Auges', 'Zunge', 'Lippe', 'Ohrläppchen'],
  ['Wie viel Prozent der Menschen sind ungefähr Linkshänder?', 'Rund 10 %', 'Rund 1 %', 'Rund 30 %', 'Rund 50 %'],
  ['Wer war der größte Mensch der Geschichte (2,72 m)?', 'Robert Wadlow', 'Sultan Kösen', 'André the Giant', 'Shaquille O’Neal'],
  ['Wie alt wurde Jeanne Calment, der älteste dokumentierte Mensch?', '122 Jahre', '109 Jahre', '135 Jahre', '115 Jahre'],
  ['Wie tief ist der Marianengraben ungefähr?', 'Rund 11.000 Meter', 'Rund 3.000 Meter', 'Rund 25.000 Meter', 'Rund 500 Meter'],
  ['Wo wurde die höchste Lufttemperatur der Erde offiziell gemessen?', 'Death Valley (USA)', 'Sahara (Libyen)', 'Dubai', 'Outback (Australien)'],
  ['Wo wurde die kälteste Temperatur der Erde gemessen?', 'Wostok-Station (Antarktis)', 'Sibirien', 'Grönland', 'Nordpol'],
  ['Welches Album ist das meistverkaufte aller Zeiten?', '„Thriller“ von Michael Jackson', '„Abbey Road“ von den Beatles', '„21“ von Adele', '„1989“ von Taylor Swift'],
  ['Welches ist das meistgesehene Video auf YouTube?', '„Baby Shark Dance“', '„Gangnam Style“', '„Despacito“', '„See You Again“'],
  ['Welches Auto ist das meistverkaufte Modell aller Zeiten?', 'Toyota Corolla', 'VW Käfer', 'Ford Model T', 'VW Golf'],
  ['Welche Sprache hat die meisten Muttersprachler?', 'Mandarin-Chinesisch', 'Englisch', 'Spanisch', 'Hindi'],
  ['Welcher ist der kleinste Staat der Welt?', 'Vatikanstadt', 'Monaco', 'San Marino', 'Liechtenstein'],
  ['Welche ist die größte Insel der Welt (ohne Kontinente)?', 'Grönland', 'Borneo', 'Madagaskar', 'Neuguinea'],
  ['Wo liegt der höchste Wasserfall der Welt?', 'Venezuela (Salto Ángel)', 'USA (Niagara)', 'Simbabwe (Victoriafälle)', 'Norwegen'],
  ['Wie viele olympische Medaillen hat Michael Phelps gewonnen?', '28', '12', '18', '40'],
  ['Wie schnell lief Usain Bolt den Weltrekord über 100 Meter?', '9,58 Sekunden', '9,85 Sekunden', '10,02 Sekunden', '9,12 Sekunden'],
  ['Welche Stadt hat (als Großraum) die meisten Einwohner?', 'Tokio', 'New York', 'Berlin', 'Paris'],
]);


add('wtf', [
  ['Auf welchem Planeten dauert ein Tag länger als ein Jahr?', 'Venus', 'Mars', 'Jupiter', 'Merkur'],
  ['Welcher Planet könnte (theoretisch) auf Wasser schwimmen, weil er so leicht ist?', 'Saturn', 'Jupiter', 'Erde', 'Mars'],
  ['Wie heißt der höchste bekannte Berg im Sonnensystem (auf dem Mars)?', 'Olympus Mons', 'Mount Everest', 'Maxwell Montes', 'Valles Marineris'],
  ['Welcher Planet hat den Großen Roten Fleck – einen riesigen Sturm?', 'Jupiter', 'Mars', 'Saturn', 'Neptun'],
  ['Wie viele Monde hat die Erde?', '1', '0', '2', '3'],
  ['Welcher Planet hat keine Monde?', 'Venus', 'Erde', 'Mars', 'Neptun'],
  ['Wie heißt unsere Galaxie?', 'Milchstraße', 'Andromeda', 'Sombrero', 'Whirlpool'],
  ['Wie heißt die Nachbargalaxie, die mit der Milchstraße kollidieren wird?', 'Andromeda', 'Orion', 'Kassiopeia', 'Pegasus'],
  ['Wie heißt der hellste Stern am Nachthimmel?', 'Sirius', 'Polarstern', 'Beteigeuze', 'Wega'],
  ['Wie heißt der Stern, der fast genau im Norden steht?', 'Polarstern', 'Sirius', 'Abendstern', 'Aldebaran'],
  ['Welcher Himmelskörper wird oft „Abendstern“ genannt?', 'Venus', 'Mars', 'Sirius', 'Jupiter'],
  ['Wie viele Menschen sind bisher auf dem Mond gelaufen?', '12', '2', '24', '1'],
  ['In welchem Jahr landeten Menschen zum ersten Mal auf dem Mond?', '1969', '1957', '1972', '1981'],
  ['Wie hieß die Mission der ersten Mondlandung?', 'Apollo 11', 'Apollo 13', 'Gemini 4', 'Sputnik 1'],
  ['Wie hieß der erste künstliche Satellit (1957)?', 'Sputnik 1', 'Explorer 1', 'Apollo 1', 'Hubble'],
  ['Welches Land hat die Form eines Stiefels?', 'Italien', 'Chile', 'Norwegen', 'Portugal'],
  ['Welches Land ist das längste und schmalste der Welt?', 'Chile', 'Norwegen', 'Italien', 'Vietnam'],
  ['In welchem Land gibt es mehr Schafe als Menschen (rund 5 pro Person)?', 'Neuseeland', 'Deutschland', 'Japan', 'Frankreich'],
  ['Welche Stadt liegt auf zwei Kontinenten?', 'Istanbul', 'Kairo', 'Moskau', 'Athen'],
  ['Welches Land hat eine Flagge, die nicht rechteckig ist?', 'Nepal', 'Schweiz', 'Japan', 'Kanada'],
  ['Welcher Staat liegt komplett innerhalb von Italien (neben dem Vatikan)?', 'San Marino', 'Monaco', 'Andorra', 'Malta'],
  ['Welches Land liegt komplett innerhalb von Südafrika?', 'Lesotho', 'Botswana', 'Namibia', 'Simbabwe'],
  ['Auf welchem Kontinent liegen die meisten Länder?', 'Afrika', 'Europa', 'Asien', 'Südamerika'],
  ['Welche Farbe hatte die Freiheitsstatue ursprünglich?', 'Kupferbraun', 'Grün', 'Weiß', 'Gold'],
  ['Wofür wurde der Eiffelturm ursprünglich gebaut?', 'Für die Weltausstellung 1889', 'Als Funkturm im Krieg', 'Als Kirchturm', 'Als Aussichtsturm für den König'],
  ['Wie lange sollte der Eiffelturm ursprünglich stehen bleiben?', '20 Jahre', 'Für immer', '1 Jahr', '100 Jahre'],
  ['Welches Tier war im alten Ägypten heilig?', 'Katze', 'Hund', 'Pferd', 'Schwein'],
  ['Woraus waren die Zähne von George Washingtons Prothesen u. a.?', 'Aus Elfenbein und Tierzähnen', 'Aus Holz', 'Aus Gold allein', 'Aus Glas'],
  ['Wer malte die „Mona Lisa“?', 'Leonardo da Vinci', 'Michelangelo', 'Raffael', 'Botticelli'],
  ['In welchem Museum hängt die „Mona Lisa“?', 'Louvre', 'Uffizien', 'Prado', 'British Museum'],
  ['Wie hieß das Schiff, mit dem Kolumbus 1492 Amerika erreichte (Flaggschiff)?', 'Santa María', 'Mayflower', 'Victoria', 'Titanic'],
  ['In welchem Jahr sank die Titanic?', '1912', '1905', '1921', '1898'],
  ['Wie hieß das Schiff der Pilgerväter 1620?', 'Mayflower', 'Santa María', 'Endeavour', 'Bounty'],
  ['Wer war der erste Kaiser des Römischen Reiches?', 'Augustus', 'Julius Caesar', 'Nero', 'Konstantin'],
  ['Wie viele Ehefrauen hatte Heinrich VIII.?', '6', '2', '4', '8'],
]);

})();
