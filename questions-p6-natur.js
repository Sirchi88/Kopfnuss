// KOPFNUSS – Paket 6: Tiere & Garten + Körper & Gesundheit
(() => {
const { gen, rows } = window.KN_GEN;
const Q = window.QUESTIONS;
const add = (cat, arr) => { Q.mc[cat] = (Q.mc[cat] || []).concat(arr); };

/* ===== NATUR ===== */
const CLS = rows(`
Elch|Säugetier
Otter|Säugetier
Biber|Säugetier
Dachs|Säugetier
Luchs|Säugetier
Gämse|Säugetier
Murmeltier|Säugetier
Walross|Säugetier
Orca|Säugetier
Pottwal|Säugetier
Seekuh|Säugetier
Gürteltier|Säugetier
Ameisenbär|Säugetier
Tapir|Säugetier
Hyäne|Säugetier
Erdmännchen|Säugetier
Lemur|Säugetier
Siebenschläfer|Säugetier
Spitzmaus|Säugetier
Wombat|Säugetier
Kranich|Vogel
Reiher|Vogel
Storch|Vogel
Albatros|Vogel
Pelikan|Vogel
Tukan|Vogel
Emu|Vogel
Kakadu|Vogel
Rotkehlchen|Vogel
Eisvogel|Vogel
Kuckuck|Vogel
Mauersegler|Vogel
Uhu|Vogel
Wanderfalke|Vogel
Kondor|Vogel
Pfau|Vogel
Leguan|Reptil
Waran|Reptil
Kobra|Reptil
Python|Reptil
Klapperschlange|Reptil
Alligator|Reptil
Gavial|Reptil
Ringelnatter|Reptil
Meeresschildkröte|Reptil
Feuersalamander|Amphibie
Bergmolch|Amphibie
Laubfrosch|Amphibie
Unke|Amphibie
Pfeilgiftfrosch|Amphibie
Ochsenfrosch|Amphibie
Blindwühle|Amphibie
Thunfisch|Fisch
Lachs|Fisch
Karpfen|Fisch
Hecht|Fisch
Wels|Fisch
Kabeljau|Fisch
Piranha|Fisch
Schwertfisch|Fisch
Walhai|Fisch
Kugelfisch|Fisch
Zander|Fisch
Stör|Fisch
Hornisse|Insekt
Wespe|Insekt
Gottesanbeterin|Insekt
Stabheuschrecke|Insekt
Maikäfer|Insekt
Mistkäfer|Insekt
Zitronenfalter|Insekt
Stechmücke|Insekt
Floh|Insekt
Kakerlake|Insekt
Hirschkäfer|Insekt
Kreuzspinne|Spinnentier
Schwarze Witwe|Spinnentier
Wolfsspinne|Spinnentier
Hausstaubmilbe|Spinnentier
Weinbergschnecke|Weichtier
Nacktschnecke|Weichtier
Auster|Weichtier
Miesmuschel|Weichtier
Nautilus|Weichtier
Sepia|Weichtier
`);
gen('natur', CLS, r => `Zu welcher Tierklasse gehört: ${r[0]}?`);

const CONT = rows(`
Elch|Europa, Asien & Nordamerika
Eisbär|Arktis
Walross|Arktis
Moschusochse|Arktis
Kaiserpinguin|Antarktis
Kiwi|Neuseeland
Kea (Bergpapagei)|Neuseeland
Kakapo|Neuseeland
Koala|Australien
Schnabeltier|Australien
Ameisenigel|Australien
Dingo|Australien
Emu|Australien
Kookaburra (Lachender Hans)|Australien
Lama|Südamerika
Vikunja|Südamerika
Ara|Südamerika
Anakonda|Südamerika
Piranha|Südamerika
Tukan|Südamerika
Pfeilgiftfrosch|Südamerika
Bison|Nordamerika
Waschbär (ursprünglich)|Nordamerika
Grizzlybär|Nordamerika
Klapperschlange|Amerika
Weißkopfseeadler|Nordamerika
Opossum|Amerika
Löwe|Afrika
Spitzmaulnashorn|Afrika
Gnu|Afrika
Warzenschwein|Afrika
Schimpanse|Afrika
Fennek (Wüstenfuchs)|Afrika
Gorilla|Afrika
Großer Panda|Asien
Tiger|Asien
Orang-Utan|Asien
Indischer Elefant|Asien
Yak|Asien
Komodowaran|Asien
Gibbon|Asien
Steinbock|Europa
Gämse|Europa
Rothirsch|Europa
Feuersalamander|Europa
`);
gen('natur', CONT, r => `Wo ist dieses Tier ursprünglich zu Hause: ${r[0]}?`);

const FEM = rows(`
Pferd|Stute
Schwein|Sau
Huhn|Henne
Ziege|Geiß
Reh|Ricke
Rothirsch|Hirschkuh
Wildschwein|Bache
Rind|Kuh
Schaf|Aue (Mutterschaf)
Fuchs|Fähe
Hase|Häsin
Esel|Eselin
`);
gen('natur', FEM, r => `Wie heißt das weibliche Tier ${['Ziege'].includes(r[0]) ? 'bei der ' + r[0] : 'beim ' + r[0]}?`);

const FAM2 = rows(`
Kohlrabi|Kreuzblütler
Grünkohl|Kreuzblütler
Rosenkohl|Kreuzblütler
Meerrettich|Kreuzblütler
Raps|Kreuzblütler
Sojabohne|Hülsenfrüchtler
Lupine|Hülsenfrüchtler
Klee|Hülsenfrüchtler
Pastinake|Doldenblütler
Kerbel|Doldenblütler
Kümmel|Doldenblütler
Koriander|Doldenblütler
Pfirsich|Rosengewächse
Aprikose|Rosengewächse
Brombeere|Rosengewächse
Mandel|Rosengewächse
Quitte|Rosengewächse
Chili|Nachtschattengewächse
Tabak|Nachtschattengewächse
Physalis|Nachtschattengewächse
Melone|Kürbisgewächse
Gurke|Kürbisgewächse
Artischocke|Korbblütler
Endivie|Korbblütler
Ringelblume|Korbblütler
Gänseblümchen|Korbblütler
Basilikum|Lippenblütler
Minze|Lippenblütler
Rosmarin|Lippenblütler
Thymian|Lippenblütler
Lavendel|Lippenblütler
Salbei|Lippenblütler
Oregano|Lippenblütler
`);
gen('natur', FAM2, r => `Zu welcher Pflanzenfamilie zählt ${r[0]}?`);

const NAT = rows(`
Deutschland (Wappentier)|Adler
USA|Weißkopfseeadler
Australien|Känguru
Neuseeland|Kiwi
Kanada|Biber
Schottland|Einhorn
Wales|Drache
Frankreich|Gallischer Hahn
Indien|Bengal-Tiger
China|Großer Panda
Russland|Braunbär
Berlin (Wappentier)|Bär
Thailand|Elefant
Südafrika|Springbock
`);
gen('natur', NAT, r => `Welches Tier gilt als Nationaltier bzw. Wappentier von ${r[0]}?`);

const GROUPDE = rows(`
Wölfe|Rudel
Wildschweine|Rotte
Bienen|Volk
Fische|Schwarm
Jagdhunde|Meute
Pinguine|Kolonie
Rebhühner|Kette
Rinder|Herde
Rehe|Sprung
Wildgänse in V-Formation|Keil
Löwen|Rudel?
`).filter(r => !r[1].includes('?'));
gen('natur', GROUPDE, r => `Wie nennt man auf Deutsch eine Gruppe von ${r[0]}?`);

const EATS = rows(`
Koala|Eukalyptusblätter
Großer Panda|Bambus
Ameisenbär|Ameisen & Termiten
Seidenraupe|Maulbeerblätter
Flamingo|Kleinkrebse & Algen
Blauwal|Krill
Kolibri|Nektar
Vampirfledermaus|Blut
Mistkäfer|Dung
Seeotter|Seeigel & Muscheln
Raupe des Kohlweißlings|Kohlblätter
Marienkäfer|Blattläuse
Geier|Aas
`);
gen('natur', EATS, r => `Was frisst ${['Seidenraupe', 'Raupe des Kohlweißlings'].includes(r[0]) ? 'die' : 'der'} ${r[0]} hauptsächlich?`);

const REC = rows(`
der größte Vogel der Welt|Strauß
der größte Fisch der Welt|Walhai
die längste Schlange der Welt|Netzpython
die schwerste Schlange der Welt|Grüne Anakonda
das lauteste Tier der Welt|Pottwal
das größte Landraubtier|Eisbär
die größte Hirschart|Elch
der Vogel mit der größten Flügelspannweite|Wanderalbatros
das Säugetier, das fliegen kann|Fledermaus
der größte Eulenvogel Europas|Uhu
der kleinste Vogel Europas|Wintergoldhähnchen
das giftigste Tier der Welt (oft genannt)|Seewespe (Würfelqualle)
`);
gen('natur', REC, r => `Was ist ${r[0]}?`);

const SORT = rows(`
Boskoop|Apfel
Elstar|Apfel
Granny Smith|Apfel
Pink Lady|Apfel
Williams Christ|Birne
Conference|Birne
Hass|Avocado
Cavendish|Banane
Linda|Kartoffel
Annabelle|Kartoffel
Bintje|Kartoffel
San Marzano|Tomate
Ochsenherz|Tomate
Schattenmorelle|Kirsche
Mirabelle|Pflaume
Hokkaido|Kürbis
Butternut|Kürbis
Pak Choi|Kohl
Romanesco|Kohl
Champagner-Rhabarber? |X
`).filter(r => r[1] !== 'X');
gen('natur', SORT, r => `„${r[0]}“ ist eine Sorte von …?`);

const GARDEN = rows(`
Mulchen|Boden mit Rasenschnitt, Rinde o. Ä. bedecken
Pikieren|Junge Keimlinge vereinzeln und umsetzen
Veredeln|Edelreis auf eine Unterlage pfropfen
Ausgeizen|Seitentriebe bei Tomaten entfernen
Vertikutieren|Rasen anritzen und Moos entfernen
Kompostieren|Gartenabfälle zu Humus verrotten lassen
Fruchtfolge|Jedes Jahr wechselnde Kulturen auf einem Beet
Mischkultur|Passende Pflanzen nebeneinander anbauen
Stecklinge|Abgeschnittene Triebe, die Wurzeln bilden
Abhärten|Jungpflanzen langsam an draußen gewöhnen
Anhäufeln|Erde um die Pflanze anhäufen, z. B. bei Kartoffeln
Ausdünnen|Zu dicht stehende Pflanzen oder Früchte entfernen
Rückschnitt|Pflanzen kräftig zurückschneiden
Gründüngung|Pflanzen aussäen, um sie als Dünger unterzugraben
`);
gen('natur', GARDEN, r => `Was bedeutet „${r[0]}“ im Garten?`);
gen('natur', GARDEN, r => `Wie nennt man das im Garten: ${r[1]}?`, 0);

const DOG = rows(`
Dackel|Deutschland
Deutscher Schäferhund|Deutschland
Dobermann|Deutschland
Rottweiler|Deutschland
Boxer|Deutschland
Deutsche Dogge|Deutschland
Weimaraner|Deutschland
Schnauzer|Deutschland
Chihuahua|Mexiko
Siberian Husky|Russland
Samojede|Russland
Bernhardiner|Schweiz
Berner Sennenhund|Schweiz
Dalmatiner|Kroatien
Shiba Inu|Japan
Akita|Japan
Mops|China
Shih Tzu|China
Chow-Chow|China
Pekinese|China
Beagle|England
Englische Bulldogge|England
Yorkshire Terrier|England
Jack Russell Terrier|England
Collie|Schottland
Golden Retriever|Schottland
Irish Setter|Irland
Afghanischer Windhund|Afghanistan
Französische Bulldogge|Frankreich
Neufundländer|Kanada
Malinois|Belgien
Australian Shepherd|USA
`);
gen('natur', DOG, r => `Aus welchem Land stammt die Hunderasse ${r[0]}?`);
const CAT = rows(`
Perserkatze|Iran
Siamkatze|Thailand
Maine Coon|USA
Ragdoll|USA
Norwegische Waldkatze|Norwegen
Kartäuser|Frankreich
Britisch Kurzhaar|Großbritannien
Russisch Blau|Russland
Sphynx|Kanada
Türkisch Van|Türkei
`);
gen('natur', CAT, r => `Aus welchem Land stammt die Katzenrasse ${r[0]}?`);

const GROW = rows(`
Erdnuss|Unter der Erde
Ananas|Auf einer bodennahen Staude
Banane|An einer Staude (kein Baum)
Kiwi|An einer Kletterpflanze
Kakao|Direkt am Stamm des Kakaobaums
Kaffee|Als Kirschen an Sträuchern
Vanille|An einer Kletter-Orchidee
Cashew|An einem Fruchtstiel (Cashewapfel)
Pfeffer|In Rispen an einer Kletterpflanze
Brokkoli|Als Blütenknospen an der Pflanze
`);
gen('natur', GROW, r => `Wie bzw. wo wächst ${r[0]}?`);

const FAMILY = rows(`
Löwe|Katzen
Tiger|Katzen
Luchs|Katzen
Gepard|Katzen
Puma|Katzen
Wolf|Hunde
Fuchs|Hunde
Kojote|Hunde
Dingo|Hunde
Schakal|Hunde
Zebra|Pferde
Esel|Pferde
Orca|Delfine
Eisbär|Bären
Großer Panda|Bären
Elch|Hirsche
Rentier|Hirsche
Reh|Hirsche
Biber|Nagetiere
Eichhörnchen|Nagetiere
Hamster|Nagetiere
Meerschweinchen|Nagetiere
Gorilla|Menschenaffen
Schimpanse|Menschenaffen
Orang-Utan|Menschenaffen
Seehund|Robben
Walross|Robben
Seelöwe|Robben
`);
gen('natur', FAMILY, r => `Zu welcher Tierfamilie bzw. -gruppe gehört ${['Zebra', 'Reh', 'Rentier', 'Eichhörnchen', 'Meerschweinchen', 'Walross'].includes(r[0]) ? 'das' : 'der'} ${r[0]}?`);

const FLOWER = rows(`
Kirschblüte|Japan
Ahornblatt|Kanada
Kleeblatt (Shamrock)|Irland
Tulpe|Niederlande
Lotusblume|Indien
Rose|England
Distel|Schottland
Lilie (Fleur-de-Lis)|Frankreich
Edelweiß|Österreich & Schweiz
`);
gen('natur', FLOWER, r => `Welches Land verbindet man mit dem Pflanzen-Symbol: ${r[0]}?`);

const HUNT = rows(`
Ohren beim Hasen|Löffel
Schwanz beim Hasen|Blume
Schwanz beim Fuchs|Lunte
Augen beim Wild|Lichter
Beine beim Wild|Läufe
Blut beim Wild|Schweiß
Fell beim Reh|Decke
Eckzähne beim Keiler|Hauer
Geweih beim Rehbock|Gehörn
Schwanz beim Biber|Kelle
Schwanz beim Wildschwein|Pürzel
Rüssel beim Wildschwein|Gebrech
`);
gen('natur', HUNT, r => `Jägersprache: Wie heißen die ${r[0]}?`.replace('heißen die Schwanz', 'heißt der Schwanz').replace('heißen die Fell', 'heißt das Fell').replace('heißen die Geweih', 'heißt das Geweih').replace('heißen die Blut', 'heißt das Blut').replace('heißen die Rüssel', 'heißt der Rüssel'));

const CHAR = rows(`
Legt seine Eier in fremde Nester|Kuckuck
Kann rückwärts fliegen|Kolibri
Kann den Kopf um rund 270 Grad drehen|Eule
Hämmert Höhlen in Baumstämme|Specht
Schläft sogar im Flug|Mauersegler
Steht oft auf einem Bein und ist rosa|Flamingo
Kann menschliche Wörter nachsprechen|Graupapagei
Klappert mit dem Schnabel|Storch
Trägt das Junge in einem Beutel|Känguru
Hat einen Schnabel und legt Eier, ist aber ein Säugetier|Schnabeltier
Kann seine Farbe wechseln|Chamäleon
Wirft bei Gefahr den Schwanz ab|Eidechse
Hat drei Herzen und blaues Blut|Krake
Schläft kopfüber hängend|Fledermaus
Kann ohne Kopf noch tagelang leben|Kakerlake
Männchen bekommt die Jungen|Seepferdchen
Hält Winterschlaf in einer Kugel aus Stacheln|Igel
Kann bis zu 20 Stunden am Tag schlafen|Koala
Baut Dämme aus Holz|Biber
Kann Ultraschall zur Orientierung nutzen|Fledermaus?
Hat schwarz-weiß gestreiftes Fell|Zebra
Hat den längsten Hals|Giraffe
Spuckt, wenn es sich ärgert|Lama
Spritzt Tinte zur Tarnung|Tintenfisch
Leuchtet nachts im Gras|Glühwürmchen
Rollt sich bei Gefahr zu einer Panzerkugel|Gürteltier
Stinkt bei Gefahr fürchterlich|Stinktier
Hat einen Rüssel zum Greifen|Elefant
`).filter(r => !r[1].includes('?'));
gen('natur', CHAR, r => `Welches Tier ist gemeint? ${r[0]}.`);

add('natur', [
  ['Welcher Nützling frisst im Garten besonders viele Blattläuse?', 'Marienkäfer', 'Maikäfer', 'Kartoffelkäfer', 'Borkenkäfer'],
  ['Welches Tier ist im Garten ein Schneckenjäger?', 'Igel', 'Maulwurf', 'Wühlmaus', 'Eichhörnchen'],
  ['Welcher Schädling frisst Wurzeln und wirft Erdhügel auf?', 'Wühlmaus', 'Igel', 'Regenwurm', 'Laufkäfer'],
  ['Wofür ist der Regenwurm im Garten gut?', 'Er lockert und düngt den Boden', 'Er frisst Blattläuse', 'Er bestäubt Blüten', 'Er vertreibt Schnecken'],
  ['Welche Farbe hat Chlorophyll?', 'Grün', 'Gelb', 'Rot', 'Blau'],
  ['Was brauchen Pflanzen für die Fotosynthese NICHT?', 'Sauerstoff aus der Luft', 'Licht', 'Wasser', 'Kohlendioxid'],
  ['Was geben Pflanzen bei der Fotosynthese ab?', 'Sauerstoff', 'Kohlendioxid', 'Stickstoff', 'Methan'],
  ['Wie heißt der Vorgang, bei dem Bienen Blüten befruchten?', 'Bestäubung', 'Keimung', 'Veredelung', 'Verdunstung'],
  ['Welcher Baum verliert im Herbst als Nadelbaum seine Nadeln?', 'Lärche', 'Fichte', 'Tanne', 'Kiefer'],
  ['Welcher pH-Wert gilt als neutral?', '7', '1', '10', '14'],
  ['Welche Pflanze lieben Rhododendren als Boden?', 'Sauren Boden', 'Kalkhaltigen Boden', 'Reinen Sand', 'Lehm mit viel Kalk'],
  ['Was ist ein Hochbeet?', 'Ein erhöhtes, gefülltes Beet', 'Ein Beet auf dem Dach', 'Ein Beet im Gewächshaus', 'Ein Beet nur für Blumen'],
  ['Wann sät man Kresse am schnellsten erntereif?', 'Nach etwa einer Woche', 'Nach einem Monat', 'Nach drei Monaten', 'Nach einem Jahr'],
  ['Welche Blume dreht ihren Kopf jung nach der Sonne?', 'Sonnenblume', 'Tulpe', 'Rose', 'Lilie'],
  ['Welches Insekt macht Honig?', 'Honigbiene', 'Hummel', 'Wespe', 'Hornisse'],
  ['Wie viele Augen hat eine Biene?', '5', '2', '3', '8'],
  ['Wie lange lebt eine Arbeiterbiene im Sommer ungefähr?', 'Rund 6 Wochen', '1 Tag', '1 Jahr', '5 Jahre'],
  ['Was ist eine Drohne bei den Bienen?', 'Ein männliches Tier', 'Die Königin', 'Eine Wächterbiene', 'Eine Larve'],
  ['Wie heißt die Schutzschicht der Schnecke?', 'Gehäuse', 'Panzer', 'Schale', 'Rüstung'],
  ['Wie viele Mägen hat eine Kuh (Vormägen + Labmagen)?', '4', '1', '2', '6'],
]);

/* ===== KÖRPER ===== */
const LAT = rows(`
Cor|Herz
Pulmo|Lunge
Hepar|Leber
Ren|Niere
Gaster|Magen
Cerebrum|Großhirn
Cerebellum|Kleinhirn
Oculus|Auge
Auris|Ohr
Nasus|Nase
Dens|Zahn
Lingua|Zunge
Cutis|Haut
Vesica urinaria|Harnblase
Manus|Hand
Pes|Fuß
Digitus|Finger
Caput|Kopf
Collum|Hals
Thorax|Brustkorb
Abdomen|Bauch
Genu|Knie
Cubitus|Ellenbogen
Lien|Milz
Pancreas|Bauchspeicheldrüse
Vena|Vene
Arteria|Arterie
Sanguis|Blut
Musculus|Muskel
Intestinum|Darm
`);
gen('koerper', LAT, r => `Welches Körperteil bzw. Organ bezeichnet der lateinische Begriff „${r[0]}“?`);
gen('koerper', LAT, r => `Wie lautet der lateinische Fachbegriff für: ${r[1]}?`, 0);

const BONE2 = rows(`
Sacrum|Kreuzbein
Atlas|Erster Halswirbel
Axis|Zweiter Halswirbel
Talus|Sprungbein
Os hyoideum|Zungenbein
Malleus|Hammer (Gehörknöchelchen)
Incus|Amboss (Gehörknöchelchen)
Stapes|Steigbügel (Gehörknöchelchen)
Maxilla|Oberkiefer
Os frontale|Stirnbein
Os occipitale|Hinterhauptsbein
Os temporale|Schläfenbein
Os parietale|Scheitelbein
Os nasale|Nasenbein
Os zygomaticum|Jochbein
Os ilium|Darmbein
Os pubis|Schambein
Os ischii|Sitzbein
Carpus|Handwurzel
Tarsus|Fußwurzel
Metacarpus|Mittelhand
`);
gen('koerper', BONE2, r => `Welcher Knochen bzw. welche Knochengruppe heißt „${r[0]}“?`);
gen('koerper', BONE2, r => `Wie lautet der Fachbegriff für: ${r[1]}?`, 0);

const MUS = rows(`
Bizeps|Oberarm (vorne)
Trizeps|Oberarm (hinten)
Quadrizeps|Oberschenkel (vorne)
Gluteus maximus|Gesäß
Deltamuskel|Schulter
Wadenmuskel (Gastrocnemius)|Unterschenkel (hinten)
Großer Brustmuskel|Brust
Gerader Bauchmuskel („Sixpack“)|Bauch
Latissimus|Rücken (seitlich)
Trapezmuskel|Nacken & oberer Rücken
Zwerchfell|Zwischen Brust- und Bauchraum
Kaumuskel|Kiefer
Beinbeuger (Hamstrings)|Oberschenkel (hinten)
Herzmuskel|Herz
`);
gen('koerper', MUS, r => `Wo sitzt der ${r[0]}?`);

const CAUSE = rows(`
Grippe (Influenza)|Virus
Masern|Virus
Windpocken|Virus
Mumps|Virus
Röteln|Virus
Covid-19|Virus
Tollwut|Virus
Kinderlähmung (Polio)|Virus
Gürtelrose|Virus
Tuberkulose|Bakterium
Scharlach|Bakterium
Borreliose|Bakterium
Cholera|Bakterium
Pest|Bakterium
Tetanus|Bakterium
Salmonellose|Bakterium
Keuchhusten|Bakterium
Malaria|Parasit (Einzeller)
Toxoplasmose|Parasit (Einzeller)
Bandwurm-Befall|Parasit (Wurm)
Fußpilz|Pilz
Nagelpilz|Pilz
Soor|Pilz
`);
gen('koerper', CAUSE, r => `Wodurch wird ${r[0]} ausgelöst?`);

const ORGAN = rows(`
Grauer Star|Augenlinse
Grüner Star|Sehnerv (Auge)
Asthma|Bronchien
Gicht|Gelenke
Nierensteine|Niere
Gallensteine|Gallenblase
Parkinson|Gehirn
Alzheimer|Gehirn
Schuppenflechte|Haut
Neurodermitis|Haut
Mittelohrentzündung|Ohr
Bandscheibenvorfall|Wirbelsäule
Krampfadern|Venen
Herzinfarkt|Herz
Leberzirrhose|Leber
Arthrose|Gelenkknorpel
Kropf|Schilddrüse
Zöliakie|Dünndarm
Grauer Schleier vor dem Auge? |X
`).filter(r => r[1] !== 'X');
gen('koerper', ORGAN, r => `Welcher Körperteil ist bei ${r[0]} betroffen?`);

const SYM = rows(`
Windpocken|Juckende Bläschen am ganzen Körper
Mumps|Geschwollene Ohrspeicheldrüse („Hamsterbacken“)
Scharlach|Himbeerzunge & Ausschlag
Keuchhusten|Anfallsartiger, bellender Husten
Migräne|Oft halbseitiger, pochender Kopfschmerz
Heuschnupfen|Niesen & juckende Augen
Gicht|Schmerz im Großzehengrundgelenk
Borreliose|Ringförmige Wanderröte
Diabetes|Starker Durst & häufiges Wasserlassen
Gürtelrose|Schmerzhafter, halbseitiger Bläschengürtel
Bindehautentzündung|Rote, tränende Augen
Hörsturz|Plötzlicher Hörverlust auf einem Ohr
Schlaganfall|Hängender Mundwinkel & Sprachstörung
Tetanus|Muskelkrämpfe bis zur Kiefersperre
Gelbsucht|Gelbliche Haut & Augen
Unterzuckerung|Zittern, Schwitzen & Heißhunger
Sonnenstich|Kopfschmerz & steifer Nacken nach Sonne
Hand-Fuß-Mund-Krankheit|Bläschen an Händen, Füßen & im Mund
`);
gen('koerper', SYM, r => `Was ist ein typisches Anzeichen für ${r[0]}?`);
gen('koerper', SYM, r => `Zu welcher Erkrankung passt: ${r[1]}?`, 0);

const DEV = rows(`
EKG|Herzströme
EEG|Hirnströme
MRT|Schnittbilder mit Magnetfeld
CT|Schnittbilder mit Röntgenstrahlen
Ultraschall (Sonografie)|Bilder mit Schallwellen
Endoskop|Blick ins Körperinnere per Kamera
Stethoskop|Herz & Lunge abhören
Spirometer|Lungenfunktion
Audiometer|Hörvermögen
Pulsoximeter|Sauerstoffsättigung im Blut
Defibrillator|Herzrhythmus per Stromstoß wiederherstellen
Otoskop|Ins Ohr schauen
Dialyse|Blutwäsche bei Nierenversagen
Blutzuckermessgerät|Zucker im Blut
`);
gen('koerper', DEV, r => `Wofür nutzt man ${['MRT', 'CT', 'EKG', 'EEG', 'Endoskop', 'Stethoskop', 'Spirometer', 'Audiometer', 'Pulsoximeter', 'Otoskop', 'Blutzuckermessgerät'].includes(r[0]) ? 'ein' : r[0] === 'Dialyse' ? 'die' : 'einen'} ${r[0]}?`.replace('nutzt man einen Ultraschall', 'nutzt man Ultraschall').replace('ein MRT', 'ein MRT').replace('einen Defibrillator', 'einen Defibrillator'));
gen('koerper', DEV, r => `Welches Gerät bzw. Verfahren passt: ${r[1]}?`, 0);

const ABBR = rows(`
EKG|Elektrokardiogramm
MRT|Magnetresonanztomographie
CT|Computertomographie
BMI|Body-Mass-Index
ADHS|Aufmerksamkeitsdefizit-/Hyperaktivitätsstörung
COPD|Chronisch obstruktive Lungenerkrankung
HPV|Humane Papillomviren
RSV|Respiratorisches Synzytial-Virus
AU|Arbeitsunfähigkeit(sbescheinigung)
HNO|Hals-Nasen-Ohren
EEG|Elektroenzephalogramm
ITS|Intensivstation
DNA (DNS)|Desoxyribonukleinsäure
`);
gen('koerper', ABBR, r => `Wofür steht die medizinische Abkürzung „${r[0]}“?`);

const MED = rows(`
Paracetamol|Schmerzen & Fieber
Ibuprofen|Schmerzen & Entzündungen
Antibiotikum|Bakterielle Infektionen
Antihistaminikum|Allergien
Betablocker|Bluthochdruck & Herzrasen
Statin|Zu hohes Cholesterin
Antidepressivum|Depressionen
Kortison|Starke Entzündungen
Diuretikum|Entwässerung
Antazidum|Sodbrennen
Abführmittel|Verstopfung
Antimykotikum|Pilzinfektionen
Virostatikum|Virusinfektionen
Narkosemittel|Betäubung bei Operationen
Impfstoff|Vorbeugung von Infektionen
Insulin|Diabetes
`);
gen('koerper', MED, r => `Wogegen bzw. wofür wird ${r[0]} eingesetzt?`);
gen('koerper', MED, r => `Welches Mittel nutzt man gegen bzw. für: ${r[1]}?`, 0);

const HORM = rows(`
Insulin|Senkt den Blutzucker
Glukagon|Erhöht den Blutzucker
Melatonin|Steuert den Schlaf-Wach-Rhythmus
Adrenalin|Macht bei Stress blitzschnell kampfbereit
Oxytocin|„Kuschelhormon“ für Bindung
Serotonin|Hebt die Stimmung („Glückshormon“)
Cortisol|Langfristiges Stresshormon
Erythropoetin (EPO)|Fördert die Bildung roter Blutkörperchen
Leptin|Signalisiert Sättigung
Ghrelin|Löst Hunger aus
Thyroxin|Kurbelt den Stoffwechsel an
Testosteron|Wichtigstes männliches Geschlechtshormon
Östrogen|Wichtigstes weibliches Geschlechtshormon
`);
gen('koerper', HORM, r => `Was bewirkt das Hormon ${r[0]}?`);
gen('koerper', HORM, r => `Welches Hormon ist gemeint: ${r[1]}?`, 0);
const HORG = rows(`
Glukagon|Bauchspeicheldrüse
Thyroxin|Schilddrüse
Cortisol|Nebennierenrinde
Testosteron|Hoden
Östrogen|Eierstöcke
Erythropoetin (EPO)|Niere
Leptin|Fettgewebe
Ghrelin|Magen
Oxytocin|Hypothalamus
`);
gen('koerper', HORG, r => `Wo wird ${r[0]} hauptsächlich gebildet?`);

const TOOTH = rows(`
Krone|Künstliche Kappe über einem beschädigten Zahn
Brücke|Zahnersatz, der eine Lücke zwischen Zähnen überspannt
Implantat|Künstliche Zahnwurzel im Kiefer
Füllung (Plombe)|Verschluss eines Lochs nach Karies
Wurzelbehandlung|Entfernen von entzündetem Zahnnerv
Zahnstein|Verhärteter Zahnbelag
Parodontitis|Entzündung des Zahnhalteapparats
Bruxismus|Zähneknirschen
Veneer|Hauchdünne Keramikschale vor dem Zahn
Weisheitszähne|Die hintersten Backenzähne
`);
gen('koerper', TOOTH, r => `Was ist beim Zahnarzt mit „${r[0]}“ gemeint?`);

const ALL = rows(`
Heuschnupfen|Pollen
Hausstauballergie|Kot von Hausstaubmilben
Zöliakie|Gluten
Laktoseintoleranz|Milchzucker
Fruktoseintoleranz|Fruchtzucker
Nickelallergie|Metall in Schmuck & Knöpfen
`);
gen('koerper', ALL, r => `Worauf reagiert der Körper bei ${r[0]}?`);

add('koerper', [
  ['Wie lautet die europäische Notrufnummer?', '112', '110', '911', '999'],
  ['In welchem Takt drückt man bei der Herzdruckmassage pro Minute?', '100–120 Mal', '40–60 Mal', '160–180 Mal', '20–30 Mal'],
  ['In welchem Verhältnis wechselt man bei der Wiederbelebung Herzdruckmassage und Beatmung?', '30 : 2', '15 : 1', '5 : 5', '50 : 10'],
  ['Wie tief drückt man bei Erwachsenen bei der Herzdruckmassage?', '5–6 cm', '1–2 cm', '10–12 cm', 'So tief wie möglich'],
  ['Wann bringt man jemanden in die stabile Seitenlage?', 'Bewusstlos, aber atmet normal', 'Wach mit Beinbruch', 'Keine Atmung', 'Bei Nasenbluten'],
  ['Was macht man bei Nasenbluten?', 'Kopf nach vorne beugen', 'Kopf in den Nacken legen', 'Hinlegen', 'Kräftig schnäuzen'],
  ['Womit kühlt man eine kleine Verbrennung am besten?', 'Handwarmes, fließendes Wasser', 'Eiswürfel direkt auf die Haut', 'Butter', 'Zahnpasta'],
  ['Wie hoch ist die normale Körpertemperatur ungefähr?', 'Rund 37 °C', 'Rund 35 °C', 'Rund 39 °C', 'Rund 33 °C'],
  ['Wie viele Liter Blut hat ein Erwachsener ungefähr?', '5–6 Liter', '1–2 Liter', '10–12 Liter', '20 Liter'],
  ['Wie viele Atemzüge macht ein Erwachsener in Ruhe pro Minute ungefähr?', '12–20', '2–4', '40–50', '80–100'],
  ['Wie viele Haare hat ein Mensch ungefähr auf dem Kopf?', 'Rund 100.000', 'Rund 1.000', 'Rund 10 Millionen', 'Rund 5.000'],
  ['Wie groß ist die Hautfläche eines Erwachsenen ungefähr?', 'Rund 1,8 m²', 'Rund 0,2 m²', 'Rund 10 m²', 'Rund 25 m²'],
  ['Wie lang ist der Darm eines Erwachsenen insgesamt ungefähr?', 'Rund 7–8 Meter', 'Rund 1 Meter', 'Rund 25 Meter', 'Rund 50 cm'],
  ['Welche Blutgruppe gilt als „Universalspender“?', '0 negativ', 'AB positiv', 'A positiv', 'B negativ'],
  ['Welche Blutgruppe gilt als „Universalempfänger“?', 'AB positiv', '0 negativ', 'A negativ', 'B positiv'],
  ['Welche Blutgruppe ist in Deutschland am häufigsten?', 'A positiv', 'AB negativ', 'B negativ', '0 negativ'],
  ['Wofür steht REM in „REM-Schlaf“?', 'Rapid Eye Movement', 'Real Energy Mode', 'Rest Every Minute', 'Rhythmic Eye Motion'],
  ['In welcher Schlafphase träumen wir am lebhaftesten?', 'REM-Schlaf', 'Tiefschlaf', 'Einschlafphase', 'Gar nicht'],
  ['Welches Vitamin bildet der Körper mit Hilfe von Sonnenlicht?', 'Vitamin D', 'Vitamin C', 'Vitamin B12', 'Vitamin K'],
  ['Welche Vitamine kommen fast nur in tierischen Lebensmitteln vor?', 'Vitamin B12', 'Vitamin C', 'Vitamin K', 'Folsäure'],
  ['In welchem Lebensmittel steckt viel Beta-Carotin (Vorstufe von Vitamin A)?', 'Karotte', 'Gurke', 'Weißbrot', 'Banane'],
  ['Wie viele Kalorien hat ein Gramm Fett ungefähr?', '9 kcal', '4 kcal', '1 kcal', '20 kcal'],
  ['Was misst man in mmHg?', 'Blutdruck', 'Blutzucker', 'Körpertemperatur', 'Puls'],
  ['Was misst man in Dioptrien?', 'Brechkraft von Brillengläsern', 'Lautstärke', 'Blutdruck', 'Herzfrequenz'],
  ['Ab welchem Blutdruck spricht man von Bluthochdruck (Praxis)?', 'Ab 140/90 mmHg', 'Ab 100/60 mmHg', 'Ab 120/80 mmHg', 'Ab 200/120 mmHg'],
  ['Welcher BMI gilt als Normalgewicht?', '18,5 bis 25', '10 bis 15', '25 bis 30', '30 bis 40'],
  ['Was zählt NICHT zu den fünf klassischen Sinnen?', 'Gleichgewichtssinn', 'Riechen', 'Schmecken', 'Tasten'],
  ['Welche Geschmacksrichtung wurde zuletzt als fünfte anerkannt?', 'Umami', 'Scharf', 'Fettig', 'Metallisch'],
  ['Wie heißt der Farbstoff, der Haut und Haare färbt?', 'Melanin', 'Hämoglobin', 'Keratin', 'Kollagen'],
  ['Woraus bestehen Haare und Nägel hauptsächlich?', 'Keratin', 'Kalk', 'Kollagen', 'Knorpel'],
  ['Welches Eiweiß transportiert den Sauerstoff im Blut?', 'Hämoglobin', 'Insulin', 'Keratin', 'Melanin'],
  ['Wo sitzen die kleinsten Blutgefäße?', 'Kapillaren', 'Aorta', 'Hohlvene', 'Lungenarterie'],
  ['Wie heißt die größte Arterie des Körpers?', 'Aorta', 'Halsschlagader', 'Hohlvene', 'Pfortader'],
  ['Wie viele Kammern hat das menschliche Herz?', '4 (2 Vorhöfe, 2 Kammern)', '2', '3', '6'],
  ['Welche Zellen wehren Krankheitserreger ab?', 'Weiße Blutkörperchen', 'Rote Blutkörperchen', 'Blutplättchen', 'Fettzellen'],
  ['Wofür sind Blutplättchen (Thrombozyten) wichtig?', 'Blutgerinnung', 'Sauerstofftransport', 'Verdauung', 'Hormonbildung'],
  ['Wo wird Gallenflüssigkeit gespeichert?', 'In der Gallenblase', 'In der Leber', 'Im Magen', 'In der Milz'],
  ['Wie lange braucht Nahrung ungefähr vom Mund bis zum Ende?', 'Rund 1–3 Tage', 'Rund 1 Stunde', 'Rund 2 Wochen', 'Rund 10 Minuten'],
  ['Welche Säure bildet der Magen?', 'Salzsäure', 'Zitronensäure', 'Essigsäure', 'Milchsäure'],
  ['Wie viel Prozent des Körpers bestehen bei Erwachsenen ungefähr aus Wasser?', 'Rund 60 %', 'Rund 20 %', 'Rund 90 %', 'Rund 40 %'],
]);

/* ---- Ergänzung Natur ---- */
const BOT = rows(`
Erdbeere|Sammelnussfrucht
Himbeere|Sammelsteinfrucht
Banane|Beere
Gurke|Panzerbeere
Kürbis|Panzerbeere
Zitrone|Beere (Hesperidium)
Mandel|Steinfrucht
Kokosnuss|Steinfrucht
Erdnuss|Hülsenfrucht
Haselnuss|Nuss
Ananas|Fruchtverband
Apfel|Sammelbalgfrucht (Kernobst)
`);
gen('natur', BOT, r => `Was ist ${r[0] === 'Ananas' ? 'eine' : ['Apfel', 'Kürbis'].includes(r[0]) ? 'ein' : 'eine'} ${r[0]} botanisch gesehen?`.replace('eine Kokosnuss', 'eine Kokosnuss'));
const CLOUD = rows(`
Cumulus|Haufenwolke
Stratus|Schichtwolke
Cirrus|Federwolke
Cumulonimbus|Gewitterwolke (Amboss)
Nimbostratus|Regenwolke
Altocumulus|Schäfchenwolken
`);
gen('natur', CLOUD, r => `Was für eine Wolke ist ${r[0]}?`);
gen('natur', CLOUD, r => `Wie heißt der Fachbegriff für: ${r[1]}?`, 0);
const HAB = rows(`
Kamel|Wüste
Fennek|Wüste
Wüstenspringmaus|Wüste
Eisbär|Arktis
Polarfuchs|Arktis
Schneeeule|Arktis
Faultier|Regenwald
Jaguar|Regenwald
Tukan|Regenwald
Orang-Utan|Regenwald
Löwe|Savanne
Gnu|Savanne
Giraffe|Savanne
Zebra|Savanne
Steinbock|Hochgebirge
Murmeltier|Hochgebirge
Gämse|Hochgebirge
Schneeleopard|Hochgebirge
Clownfisch|Korallenriff
Papageifisch|Korallenriff
`);
gen('natur', HAB, r => `In welchem Lebensraum ist dieses Tier typisch zu Hause: ${r[0]}?`);
add('natur', [
  ['Wann sind die „Eisheiligen“?', 'Mitte Mai', 'Anfang März', 'Ende Juli', 'Mitte Oktober'],
  ['Was pflanzt man traditionell erst nach den Eisheiligen ins Freie?', 'Frostempfindliche Pflanzen wie Tomaten', 'Tulpenzwiebeln', 'Obstbäume', 'Wintergemüse'],
  ['Wann ist der „Siebenschläfertag“?', '27. Juni', '1. April', '24. Dezember', '15. August'],
  ['Was ist der „Altweibersommer“?', 'Schöne, warme Spätsommertage im Herbst', 'Ein heißer Mai', 'Eine Kälteperiode im Juni', 'Der erste Schnee'],
  ['Wann sind die „Hundstage“?', 'Ende Juli bis Ende August', 'Im Januar', 'Im April', 'Im November'],
  ['Was ist die „Schafskälte“?', 'Ein Kälteeinbruch im Juni', 'Ein milder Winter', 'Frost im Oktober', 'Hitze im März'],
  ['Wie viele Arme hat ein Krake?', '8', '6', '10', '12'],
  ['Wie viele Fangarme hat ein Kalmar insgesamt?', '10', '8', '6', '12'],
  ['Wie viele Arme hat ein typischer Seestern?', '5', '4', '6', '8'],
  ['In welcher Reihenfolge entwickelt sich ein Schmetterling?', 'Ei – Raupe – Puppe – Falter', 'Raupe – Ei – Falter – Puppe', 'Puppe – Ei – Raupe – Falter', 'Ei – Puppe – Raupe – Falter'],
  ['Welche Pflanze ist stark giftig?', 'Fingerhut', 'Basilikum', 'Gänseblümchen', 'Petersilie'],
  ['Mit welcher giftigen Pflanze wird Bärlauch oft verwechselt?', 'Maiglöckchen', 'Löwenzahn', 'Brennnessel', 'Spinat'],
  ['Welcher Baum ist in fast allen Teilen giftig (außer dem roten Fruchtmantel)?', 'Eibe', 'Fichte', 'Buche', 'Birke'],
  ['Welche Pflanze kann bei Sonne schwere Hautverbrennungen auslösen?', 'Riesenbärenklau', 'Kamille', 'Minze', 'Klee'],
  ['Welche Beere ist hochgiftig?', 'Tollkirsche', 'Heidelbeere', 'Johannisbeere', 'Stachelbeere'],
  ['Auf welcher Insel lebte der ausgestorbene Dodo?', 'Mauritius', 'Madagaskar', 'Sri Lanka', 'Tasmanien'],
  ['Wo lebte der ausgestorbene Beutelwolf zuletzt?', 'Tasmanien', 'Neuseeland', 'Island', 'Grönland'],
  ['Welches Urzeit-Tier hatte ein dichtes Fell und riesige Stoßzähne?', 'Mammut', 'Säbelzahntiger', 'Riesenfaultier', 'Dodo'],
  ['Wie lange lebt ein Goldhamster ungefähr?', '2–3 Jahre', '10 Jahre', '6 Monate', '20 Jahre'],
  ['Wie alt kann eine Hauskatze werden?', '15–20 Jahre', '3–5 Jahre', '30–40 Jahre', '50 Jahre'],
  ['Wie heißt der Winterschlaf-Experte, der bis zu 7 Monate schläft?', 'Siebenschläfer', 'Eichhörnchen', 'Fuchs', 'Hase'],
  ['Welches Tier hält KEINEN echten Winterschlaf?', 'Eichhörnchen', 'Igel', 'Murmeltier', 'Siebenschläfer'],
  ['Welcher Vogel zieht im Winter NICHT in den Süden?', 'Amsel (meist)', 'Storch', 'Kuckuck', 'Mauersegler'],
  ['Wie heißt das größte Raubtier Europas (an Land)?', 'Braunbär', 'Wolf', 'Luchs', 'Vielfraß'],
  ['Welche Farbe haben die Blüten des Rapses?', 'Gelb', 'Blau', 'Weiß', 'Rot'],
]);

/* ---- Ergänzung Körper ---- */
const PART = rows(`
Iris|Auge
Pupille|Auge
Netzhaut|Auge
Hornhaut|Auge
Glaskörper|Auge
Trommelfell|Ohr
Hörschnecke (Cochlea)|Ohr
Ohrtrompete (Eustachische Röhre)|Ohr
Lungenbläschen (Alveolen)|Lunge
Nephron|Niere
Nierenbecken|Niere
Magenpförtner|Magen
Zwölffingerdarm|Darm
Herzklappen|Herz
Vorhof|Herz
Hippocampus|Gehirn
Großhirnrinde|Gehirn
Stimmlippen|Kehlkopf
Kehldeckel|Kehlkopf
`);
gen('koerper', PART, r => `Zu welchem Organ gehört: ${r[0]}?`);
const TASK = rows(`
Lunge|Gasaustausch (Sauerstoff rein, CO₂ raus)
Niere|Blut filtern und Urin bilden
Leber|Entgiftung & Stoffwechselzentrale
Herz|Blut durch den Körper pumpen
Magen|Nahrung mit Säure zersetzen
Dünndarm|Nährstoffe aufnehmen
Dickdarm|Dem Nahrungsbrei Wasser entziehen
Milz|Blut filtern & Abwehr unterstützen
Haut|Schutz & Temperaturregelung
Knochenmark|Blutzellen bilden
Gallenblase|Galle speichern
Harnblase|Urin sammeln
Kehldeckel|Luftröhre beim Schlucken verschließen
Zwerchfell|Wichtigster Atemmuskel
Lymphknoten|Lymphe filtern & Abwehrzellen bereitstellen
Schilddrüse|Hormone für den Stoffwechsel bilden
`);
gen('koerper', TASK, r => `Was ist die Hauptaufgabe ${['Lunge', 'Niere', 'Leber', 'Milz', 'Haut', 'Gallenblase', 'Harnblase', 'Schilddrüse'].includes(r[0]) ? 'der' : 'des'} ${r[0]}${['Herz', 'Knochenmark', 'Zwerchfell'].includes(r[0]) ? 'es' : ['Magen', 'Dünndarm', 'Dickdarm', 'Kehldeckel', 'Lymphknoten'].includes(r[0]) ? 's' : ''}?`.replace('des Dickdarms', 'des Dickdarms').replace('des Kehldeckels', 'des Kehldeckels'));
gen('koerper', TASK, r => `Welches Organ ist gemeint: ${r[1]}?`, 0);
const WORD = rows(`
Placebo|Scheinmedikament ohne Wirkstoff
Anamnese|Erfragen der Krankengeschichte
Prognose|Vorhersage des Krankheitsverlaufs
Prophylaxe|Vorbeugung
Syndrom|Gruppe gemeinsam auftretender Symptome
chronisch|Langsam entwickelnd, lang andauernd
akut|Plötzlich einsetzend
ambulant|Behandlung ohne Übernachtung im Krankenhaus
stationär|Behandlung mit Aufenthalt im Krankenhaus
Inkubationszeit|Zeit zwischen Ansteckung und Ausbruch
Pandemie|Weltweite Ausbreitung einer Krankheit
Epidemie|Gehäuftes Auftreten in einer Region
Remission|Rückgang der Krankheitszeichen
Rezidiv|Rückfall einer Erkrankung
Metastase|Tochtergeschwulst eines Tumors
benigne|Gutartig
maligne|Bösartig
Antikörper|Abwehr-Eiweiße gegen Erreger
Quarantäne|Isolation von möglicherweise Infizierten
Triage|Einteilung von Patienten nach Dringlichkeit
Kontraindikation|Grund, der gegen eine Behandlung spricht
Generikum|Nachahmer-Medikament mit gleichem Wirkstoff
Narkose|Künstlicher Tiefschlaf ohne Schmerz
Sepsis|Lebensbedrohliche Blutvergiftung
`);
gen('koerper', WORD, r => `Was bedeutet der medizinische Begriff „${r[0]}“?`);
gen('koerper', WORD, r => `Welcher Fachbegriff passt: ${r[1]}?`, 0);
const VITF = rows(`
Vitamin C|Paprika & Zitrusfrüchte
Vitamin B12|Fleisch, Fisch & Eier
Vitamin K|Grünes Blattgemüse
Vitamin E|Pflanzenöle & Nüsse
Vitamin A|Leber & Karotten
Jod|Seefisch & Jodsalz
Eisen|Rotes Fleisch & Hülsenfrüchte
Omega-3-Fettsäuren|Lachs, Hering & Leinöl
`);
gen('koerper', VITF, r => `Worin steckt besonders viel ${r[0]}?`);
add('koerper', [
  ['Welcher Muskel arbeitet ein Leben lang ohne Pause?', 'Herzmuskel', 'Bizeps', 'Zwerchfell im Schlaf', 'Kaumuskel'],
  ['Wie oft schlägt ein Herz ungefähr an einem Tag?', 'Rund 100.000 Mal', 'Rund 1.000 Mal', 'Rund 10 Millionen Mal', 'Rund 5.000 Mal'],
  ['Welches Organ kann sich als einziges teilweise nachbilden?', 'Leber', 'Herz', 'Gehirn', 'Niere'],
  ['Welches ist das einzige Gelenk, das wir beim Kauen bewegen?', 'Kiefergelenk', 'Schultergelenk', 'Atlasgelenk', 'Ellenbogen'],
  ['Wo im Körper liegt der Musikantenknochen eigentlich?', 'Ein Nerv am Ellenbogen', 'Ein Knochen im Knie', 'Ein Muskel im Nacken', 'Ein Sehnenstrang am Fuß'],
  ['Wie heißt die Delle zwischen Nase und Oberlippe?', 'Philtrum', 'Glabella', 'Lunula', 'Uvula'],
  ['Wie viele Muskeln braucht man ungefähr für einen Schritt?', 'Rund 200', 'Rund 5', 'Rund 20', 'Rund 2.000'],
  ['Was passiert beim Gähnen?', 'Viel Luft wird tief eingeatmet', 'Das Herz setzt kurz aus', 'Der Magen zieht sich zusammen', 'Die Lunge pausiert'],
  ['Warum bekommt man Gänsehaut?', 'Winzige Muskeln richten die Haare auf', 'Die Haut zieht sich vor Hunger zusammen', 'Das Blut wird kälter', 'Die Nerven schwellen an'],
  ['Wie heißt der Schluckauf medizinisch?', 'Singultus', 'Tussis', 'Emesis', 'Sternutatio'],
  ['Was ist „Sternutation“?', 'Niesen', 'Husten', 'Gähnen', 'Schnarchen'],
  ['Wie schnell kann ein Nieser sein?', 'Mehrere Dutzend km/h', 'Unter 1 km/h', 'Über 1.000 km/h', 'Schallgeschwindigkeit'],
  ['Welche Farbe hat sauerstoffreiches Blut?', 'Hellrot', 'Blau', 'Dunkelgrün', 'Lila'],
  ['Welcher Teil des Gehirns ist vor allem für Gleichgewicht & Koordination zuständig?', 'Kleinhirn', 'Großhirn', 'Hirnanhangdrüse', 'Balken'],
  ['Wie heißt die Verbindung zwischen linker und rechter Gehirnhälfte?', 'Balken', 'Brücke', 'Stamm', 'Rinde'],
  ['Welcher Zahn bricht beim Erwachsenen meist zuletzt durch?', 'Weisheitszahn', 'Eckzahn', 'Schneidezahn', 'Erster Backenzahn'],
  ['Wann bekommen Babys meist ihren ersten Zahn?', 'Mit rund 6 Monaten', 'Direkt bei der Geburt', 'Mit 2 Jahren', 'Mit 4 Jahren'],
  ['Wie heißt die harte äußerste Schicht des Zahns?', 'Zahnschmelz', 'Zahnbein', 'Zahnmark', 'Zahnzement'],
  ['Welches ist die härteste Substanz im menschlichen Körper?', 'Zahnschmelz', 'Oberschenkelknochen', 'Schädeldecke', 'Fingernagel'],
  ['Wie lange dauert es ungefähr, bis ein Fingernagel komplett nachgewachsen ist?', 'Rund 6 Monate', 'Rund 1 Woche', 'Rund 5 Jahre', 'Rund 1 Monat'],
  ['Wachsen Fingernägel oder Fußnägel schneller?', 'Fingernägel', 'Fußnägel', 'Beide gleich', 'Keine wachsen nach'],
  ['Wie viel wachsen Kopfhaare pro Monat ungefähr?', 'Rund 1 cm', 'Rund 1 mm', 'Rund 5 cm', 'Rund 10 cm'],
  ['Welcher Teil des Auges ist bei Menschen unterschiedlich gefärbt?', 'Iris', 'Pupille', 'Lederhaut', 'Netzhaut'],
  ['Wie viele Tränen-Arten unterscheidet man oft?', '3 (Basal-, Reflex-, Gefühlstränen)', '1', '7', '10'],
  ['Welcher Sinn ist bei Neugeborenen am schwächsten entwickelt?', 'Sehen', 'Hören', 'Riechen', 'Tasten'],
  ['Wie viele Knochen hat ein Neugeborenes ungefähr?', 'Rund 300', 'Rund 206', 'Rund 100', 'Rund 500'],
  ['Warum haben Neugeborene mehr Knochen als Erwachsene?', 'Viele verwachsen später miteinander', 'Einige lösen sich auf', 'Sie verlieren Knochen beim Zahnen', 'Erwachsene zählen Knorpel nicht'],
  ['Wie heißt die weiche Stelle am Kopf von Babys?', 'Fontanelle', 'Fibula', 'Fossa', 'Fovea'],
  ['Welches Organ verbraucht rund 20 % der Energie des Körpers?', 'Gehirn', 'Herz', 'Leber', 'Haut'],
  ['Wie viel wiegt ein erwachsenes menschliches Gehirn ungefähr?', 'Rund 1,3–1,4 kg', 'Rund 300 g', 'Rund 3 kg', 'Rund 5 kg'],
  ['Wie heißen die Nervenzellen?', 'Neuronen', 'Nephronen', 'Leukozyten', 'Erythrozyten'],
  ['Wie heißen die roten Blutkörperchen fachlich?', 'Erythrozyten', 'Leukozyten', 'Thrombozyten', 'Neuronen'],
  ['Wie heißen die weißen Blutkörperchen fachlich?', 'Leukozyten', 'Erythrozyten', 'Thrombozyten', 'Hepatozyten'],
  ['Was zeigt ein erhöhter Puls im Ruhezustand oft an?', 'Stress, Fieber oder schlechte Fitness', 'Sehr gute Fitness', 'Tiefen Schlaf', 'Kälte'],
  ['Wann ist der Blutdruck normalerweise am niedrigsten?', 'Nachts im Schlaf', 'Morgens nach dem Aufstehen', 'Mittags beim Essen', 'Beim Sport'],
  ['Welche Mahlzeit ist laut Spruch „die wichtigste des Tages“?', 'Frühstück', 'Mittagessen', 'Abendessen', 'Mitternachtssnack'],
  ['Wie viel sollte ein Erwachsener ungefähr pro Tag trinken?', 'Rund 1,5–2 Liter', 'Rund 0,3 Liter', 'Rund 6 Liter', 'Rund 10 Liter'],
  ['Wie viele Schritte am Tag gelten oft als gesundes Ziel?', 'Rund 7.000–10.000', 'Rund 500', 'Rund 50.000', 'Rund 100'],
  ['Wie viele Stunden Schlaf brauchen Erwachsene meist?', '7–9 Stunden', '3–4 Stunden', '11–12 Stunden', '14 Stunden'],
  ['Was hilft NICHT gegen einen Kater?', 'Noch mehr Alkohol', 'Viel Wasser trinken', 'Schlafen', 'Salzige Brühe'],
]);


const YOUNG2 = rows(`
Seehund|Heuler
Känguru|Joey
Aal|Glasaal
Stubenfliege|Made
Rothirsch|Kalb
Wal|Kalb
Kamel|Fohlen
Esel|Fohlen
Gämse|Kitz
Steinbock|Kitz
Kröte|Kaulquappe
Elch|Kalb
`);
gen('natur', YOUNG2, r => `Wie heißt das Jungtier bei folgendem Tier: ${r[0]}?`);

})();
