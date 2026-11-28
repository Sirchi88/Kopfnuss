// KOPFNUSS – Paket 6: Alles rund um die Frau
(() => {
const { gen, rows } = window.KN_GEN;
const Q = window.QUESTIONS;
const add = (cat, arr) => { Q.mc[cat] = (Q.mc[cat] || []).concat(arr); };

const WOMEN = rows(`
Hannah Arendt|Politische Philosophin („Banalität des Bösen“)
Simone de Beauvoir|Schrieb „Das andere Geschlecht“
Rosa Luxemburg|Sozialistin & Mitbegründerin des Spartakusbundes
Bertha von Suttner|Friedensnobelpreis & „Die Waffen nieder!“
Käthe Kollwitz|Berühmte Grafikerin & Bildhauerin
Paula Modersohn-Becker|Malerin der Künstlerkolonie Worpswede
Elisabeth Selbert|Setzte die Gleichberechtigung im Grundgesetz durch
Hildegard Knef|„Für mich soll's rote Rosen regnen“
Emmy Noether|Bahnbrechende Mathematikerin (Noether-Theorem)
Maria Montessori|Begründerin einer Reformpädagogik
Indira Gandhi|Premierministerin Indiens
Golda Meir|Premierministerin Israels
Benazir Bhutto|Erste Premierministerin Pakistans
Jacinda Ardern|Premierministerin Neuseelands
Kamala Harris|Erste Vizepräsidentin der USA
Michelle Obama|Ehemalige First Lady, Buch „Becoming“
Eleanor Roosevelt|Wegbereiterin der UN-Menschenrechtserklärung
Harriet Tubman|Fluchthelferin der „Underground Railroad“
Emmeline Pankhurst|Anführerin der britischen Suffragetten
Wangari Maathai|Ließ Millionen Bäume pflanzen (Friedensnobelpreis)
Dian Fossey|Erforschte Berggorillas in Ruanda
Sally Ride|Erste US-Amerikanerin im All
Katherine Johnson|NASA-Mathematikerin („Hidden Figures“)
Grace Hopper|Programmier-Pionierin (COBOL)
Billie Holiday|Jazz-Legende („Strange Fruit“)
Édith Piaf|„Non, je ne regrette rien“
Maria Callas|Legendäre Opern-Diva
Tina Turner|„Simply the Best“
Aretha Franklin|„Respect“ – Queen of Soul
Marilyn Monroe|„Happy Birthday, Mr. President“
Twiggy|Kult-Model der 60er
Kate Moss|Supermodel der 90er aus London
Nadia Comăneci|Turnte die erste perfekte 10
Marie Antoinette|Französische Königin, hingerichtet 1793
Katharina die Große|Zarin von Russland
Jeanne d'Arc|„Jungfrau von Orléans“
Queen Victoria|Namensgeberin eines ganzen Zeitalters
Elisabeth I.|„Jungfräuliche Königin“ Englands
Nofretete|Berühmte Büste im Neuen Museum Berlin
Pocahontas|Tochter eines Powhatan-Häuptlings
Florence Griffith-Joyner|Sprint-Weltrekorde von 1988
Coco Chanel|Das „kleine Schwarze“
`);
gen('frau', WOMEN, r => `Wofür ist ${r[0]} bekannt?`);
gen('frau', WOMEN, r => `Welche Frau passt: ${r[1]}?`, 0);

const FASH = rows(`
Fascinator|Kleiner Haarschmuck-Hut
Stola|Breiter Schal über den Schultern
Poncho|Umhang mit Kopfloch
Kimono|Japanisches Wickelgewand
Sari|Indisches Wickelgewand
Dirndl|Bayerische Tracht mit Schürze
Kaftan|Weites, langes Gewand
Tunika|Langes, gerade geschnittenes Oberteil
Twinset|Pullover & Strickjacke im Set
Etuikleid|Figurbetontes, schlichtes Kleid
Bleistiftrock|Enger, gerader Rock
Tellerrock|Weit schwingender Rock
Palazzohose|Sehr weite, fließende Hose
Jeggings|Leggings im Jeans-Look
Mom-Jeans|Hoch geschnittene, lockere Jeans
Bootcut|Hose, unten leicht ausgestellt
Slingbacks|Schuhe mit Riemchen an der Ferse
Ballerinas|Flache, geschlossene Schuhe
Loafer|Slipper ohne Schnürung
Stilettos|Schuhe mit sehr dünnem, hohem Absatz
Wedges|Schuhe mit Keilabsatz
Overknees|Stiefel über das Knie
Chelsea Boots|Stiefeletten mit Gummieinsatz
Clutch|Kleine Abendhandtasche ohne Henkel
Shopper|Große, offene Tasche
Hobo Bag|Weiche, halbmondförmige Tasche
`);
gen('frau', FASH, r => `Was versteht man unter „${r[0]}“?`);
gen('frau', FASH, r => `Wie heißt das Modeteil: ${r[1]}?`, 0);

const BEAUTY = rows(`
Balayage|Natürlich wirkende, frei gemalte Strähnen
Pixie Cut|Sehr kurzer, frecher Haarschnitt
Bob|Kinnlanger Haarschnitt
Undercut|Seiten bzw. Nacken kurz rasiert
Dutt|Hochgesteckter Haarknoten
Pony|Kurz geschnittene Stirnhaare
Highlighter|Bringt Licht auf Wangenknochen
Contouring|Gesicht mit Schatten modellieren
Lipliner|Konturenstift für die Lippen
Kajal|Weicher Stift für die Augen-Innenlinie
Mascara|Wimperntusche
Eyeliner|Lidstrich
French Manicure|Nägel mit weißen Spitzen
Shellac|Hybrid aus Nagellack & Gel
Microblading|Härchenzeichnung der Augenbrauen
Sugaring|Haarentfernung mit Zuckerpaste
Waxing|Haarentfernung mit Wachs
Hyaluronsäure|Bindet Feuchtigkeit in der Haut
Kollagen|Eiweiß für Spannkraft der Haut
Aceton|Typischer Nagellackentferner
Trockenshampoo|Puder gegen fettigen Ansatz
Haarkur|Intensive Pflege nach dem Waschen
`);
gen('frau', BEAUTY, r => `Was ist ${r[0]}?`);
gen('frau', BEAUTY, r => `Welcher Beauty-Begriff passt: ${r[1]}?`, 0);

const DESIGN = rows(`
Christian Dior|Den „New Look“ von 1947
Mary Quant|Den Minirock
Diane von Fürstenberg|Das Wickelkleid
Yves Saint Laurent|Den Damen-Smoking („Le Smoking“)
Christian Louboutin|Schuhe mit roten Sohlen
Manolo Blahnik|Die Lieblingsschuhe von Carrie Bradshaw
Hermès|Die Birkin Bag
Louis Vuitton|Das Monogramm-Muster auf Koffern
Burberry|Das berühmte Karomuster
Levi's|Die 501-Jeans
Karl Lagerfeld|Jahrzehntelang Chefdesigner bei Chanel
Vivienne Westwood|Punk-Mode aus London
Jil Sander|„Queen of Less“ – Minimalismus
Victoria's Secret|Die „Engel“-Dessous-Show
`);
gen('frau', DESIGN, r => `Wofür ist ${r[0]} besonders berühmt?`);

const PARF = rows(`
J'adore|Dior
Miss Dior|Dior
Poison|Dior
Flowerbomb|Viktor & Rolf
Black Opium|Yves Saint Laurent
Libre|Yves Saint Laurent
La vie est belle|Lancôme
Good Girl|Carolina Herrera
Daisy|Marc Jacobs
Light Blue|Dolce & Gabbana
Angel|Mugler
Alien|Mugler
Shalimar|Guerlain
CK One|Calvin Klein
Euphoria|Calvin Klein
Acqua di Giò|Giorgio Armani
Sì|Giorgio Armani
Coco Mademoiselle|Chanel
`);
gen('frau', PARF, r => `Von welcher Marke ist der Duft „${r[0]}“?`);

const GEM = rows(`
Rubin|Rot
Saphir|Blau
Smaragd|Grün
Amethyst|Violett
Citrin|Gelb
Aquamarin|Hellblau
Onyx|Schwarz
`);
gen('frau', GEM, r => `Welche Farbe hat ein klassischer ${r[0]}?`);
const GEM2 = rows(`
Bernstein|Versteinertes Baumharz
Perle|Entsteht in einer Muschel
Diamant|Reiner Kohlenstoff
Opal|Schillert in Regenbogenfarben
Lapislazuli|Tiefblauer Schmuckstein mit Goldsprenkeln
Jade|Grüner Stein, in China sehr verehrt
Koralle|Kalkskelett kleiner Meerestiere
`);
gen('frau', GEM2, r => `Was ist das Besondere an ${r[0] === 'Perle' ? 'einer Perle' : r[0] === 'Koralle' ? 'einer Koralle' : r[0]}?`);

const WED = rows(`
1|Papierne Hochzeit
5|Hölzerne Hochzeit
7|Kupferne Hochzeit
10|Rosenhochzeit
15|Gläserne Hochzeit
20|Porzellanhochzeit
25|Silberne Hochzeit
30|Perlenhochzeit
40|Rubinhochzeit
50|Goldene Hochzeit
60|Diamantene Hochzeit
65|Eiserne Hochzeit
`);
gen('frau', WED, r => `Wie heißt der ${r[0]}. Hochzeitstag?`);
gen('frau', WED, r => `Der wievielte Hochzeitstag ist die ${r[1]}?`, 0);

const CHARA = rows(`
Hermine Granger|Harry Potter
Elizabeth Bennet|Stolz und Vorurteil
Anne Shirley|Anne auf Green Gables
Scarlett O'Hara|Vom Winde verweht
Bridget Jones|Schokolade zum Frühstück
Lara Croft|Tomb Raider
Elsa|Die Eiskönigin
Lisbeth Salander|Verblendung (Millennium)
Heidi|Heidi (Johanna Spyri)
Miranda Priestly|Der Teufel trägt Prada
Elle Woods|Natürlich blond
Holly Golightly|Frühstück bei Tiffany
Rory Gilmore|Gilmore Girls
Meredith Grey|Grey's Anatomy
`);
gen('frau', CHARA, r => `Aus welchem Werk stammt die Figur ${r[0]}?`);

const SONGW = rows(`
Irgendwie, irgendwo, irgendwann|Nena
From Sarah with Love|Sarah Connor
Rock My Life|Jeanette Biedermann
Für dich|Yvonne Catterfeld
Mama (Ana Ahabak)|Christina Stürmer
Ich sterb für dich|Vanessa Mai
Du hast mich tausendmal belogen|Andrea Berg
Die immer lacht|Kerstin Ott
Mein Freund, der Baum|Alexandra
Wunder gibt es immer wieder|Katja Ebstein
Am Tag, als Conny Kramer starb|Juliane Werding
Das Spiel|Annett Louisan
Du hast den Farbfilm vergessen|Nina Hagen
I Wanna Dance with Somebody|Whitney Houston
Believe|Cher
The Best|Tina Turner
Can't Get You Out of My Head|Kylie Minogue
Maneater|Nelly Furtado
So What|P!nk
Ironic|Alanis Morissette
Nothing Compares 2 U|Sinéad O'Connor
Torn|Natalie Imbruglia
Thank You|Dido
Don't Know Why|Norah Jones
Rehab|Amy Winehouse
Mercy|Duffy
Bleeding Love|Leona Lewis
Smile|Lily Allen
Jenny from the Block|Jennifer Lopez
Doo Wop (That Thing)|Lauryn Hill
Glamorous|Fergie
Dog Days Are Over|Florence + The Machine
Summertime Sadness|Lana Del Rey
All About That Bass|Meghan Trainor
Lose You to Love Me|Selena Gomez
Sorry Not Sorry|Demi Lovato
Say So|Doja Cat
Juice|Lizzo
Bodak Yellow|Cardi B
Super Bass|Nicki Minaj
Escapism.|Raye
Good Luck, Babe!|Chappell Roan
Lush Life|Zara Larsson
Euphoria|Loreen
Man! I Feel Like a Woman!|Shania Twain
Jolene|Dolly Parton
Call Me|Blondie
Venus|Bananarama
Pure Shores|All Saints
Push the Button|Sugababes
No Scrubs|TLC
Don't Cha|The Pussycat Dolls
Shout Out to My Ex|Little Mix
Work from Home|Fifth Harmony
`);
gen('frau', SONGW, r => `Welche Sängerin bzw. Girlband singt „${r[0]}“?`);

const VOTE = rows(`
Neuseeland|1893
Finnland|1906
Norwegen|1913
Deutschland|1918
USA|1920
Großbritannien (gleiches Wahlrecht)|1928
Frankreich|1944
Schweiz|1971
Liechtenstein|1984
Saudi-Arabien|2015
`);
gen('frau', VOTE, r => `Seit wann dürfen Frauen in ${r[0] === 'USA' ? 'den USA' : r[0] === 'Schweiz' ? 'der Schweiz' : r[0]} wählen?`);

const PRIN = rows(`
Belle|Die Schöne und das Biest
Jasmin|Aladdin
Aurora|Dornröschen
Arielle|Arielle, die Meerjungfrau
Rapunzel|Rapunzel – Neu verföhnt
Tiana|Küss den Frosch
Merida|Merida – Legende der Highlands
Vaiana|Vaiana
Esmeralda|Der Glöckner von Notre Dame
Megara|Hercules
Jane|Tarzan
Nala|Der König der Löwen
Anna|Die Eiskönigin
`);
gen('frau', PRIN, r => `In welchem Disney-Film spielt ${r[0]} mit?`);

const ACTR = rows(`
Pretty Woman|Julia Roberts
Erin Brockovich|Julia Roberts
Harry und Sally|Meg Ryan
Bridget Jones – Schokolade zum Frühstück|Renée Zellweger
Der Teufel trägt Prada (Andy)|Anne Hathaway
Mamma Mia!|Meryl Streep
Natürlich blond|Reese Witherspoon
Wie ein einziger Tag|Rachel McAdams
Girls Club|Lindsay Lohan
La La Land|Emma Stone
Ghost – Nachricht von Sam|Demi Moore
Grease|Olivia Newton-John
Sister Act|Whoopi Goldberg
Kill Bill|Uma Thurman
Black Swan|Natalie Portman
Die fabelhafte Welt der Amélie|Audrey Tautou
Lara Croft: Tomb Raider|Angelina Jolie
Bodyguard|Whitney Houston
Pitch Perfect|Anna Kendrick
Dirty Dancing (Baby)|Jennifer Grey
`);
gen('frau', ACTR, r => `Wer spielt die weibliche Hauptrolle in „${r[0]}“?`);

const INV = rows(`
Josephine Cochrane|Die Geschirrspülmaschine
Mary Anderson|Den Scheibenwischer
Stephanie Kwolek|Die Kevlar-Faser
Margaret Knight|Eine Maschine für Papiertüten mit flachem Boden
Ruth Wakefield|Den Chocolate-Chip-Cookie
Bette Nesmith Graham|Korrekturflüssigkeit („Tipp-Ex“-Prinzip)
Marion Donovan|Die wasserdichte Windelhose
Melitta Bentz|Den Kaffeefilter
Ada Lovelace|Das erste Computerprogramm
Hedy Lamarr|Die Frequenzsprung-Technik
`);
gen('frau', INV, r => `Was erfand ${r[0]}?`);
gen('frau', INV, r => `Welche Frau erfand bzw. entwickelte: ${r[1]}?`, 0);

const NOBEL = rows(`
Bertha von Suttner|Frieden
Herta Müller|Literatur
Christiane Nüsslein-Volhard|Medizin
Mutter Teresa|Frieden
Toni Morrison|Literatur
Elfriede Jelinek|Literatur
Emmanuelle Charpentier|Chemie
Katalin Karikó|Medizin
Annie Ernaux|Literatur
Nelly Sachs|Literatur
Malala Yousafzai|Frieden
Donna Strickland|Physik
Marie Curie (1903)|Physik
`);
gen('frau', NOBEL, r => `In welcher Kategorie bekam ${r[0]} den Nobelpreis?`);

add('frau', [
  ['Wer sagte „Wir schaffen das“?', 'Angela Merkel', 'Ursula von der Leyen', 'Annalena Baerbock', 'Margot Käßmann'],
  ['Von wem stammt „Man kommt nicht als Frau zur Welt, man wird es“?', 'Simone de Beauvoir', 'Alice Schwarzer', 'Virginia Woolf', 'Frida Kahlo'],
  ['Welche Zeitschrift gründete Alice Schwarzer?', 'Emma', 'Brigitte', 'Freundin', 'Petra'],
  ['Wer war die erste Präsidentin des Deutschen Bundestags?', 'Annemarie Renger', 'Rita Süssmuth', 'Bärbel Bas', 'Julia Klöckner'],
  ['Wer war die erste Ministerpräsidentin eines deutschen Bundeslandes?', 'Heide Simonis', 'Hannelore Kraft', 'Malu Dreyer', 'Manuela Schwesig'],
  ['Wer war die erste Bundesministerin der Bundesrepublik?', 'Elisabeth Schwarzhaupt', 'Käte Strobel', 'Hildegard Hamm-Brücher', 'Rita Süssmuth'],
  ['Welche vier Städte gelten als die „Big Four“ der Fashion Weeks?', 'Paris, Mailand, London, New York', 'Berlin, Rom, Wien, Madrid', 'Tokio, Paris, Sydney, Rio', 'London, Berlin, Zürich, Oslo'],
  ['Was trägt die Braut laut Brauch: „Something old, something new …“ – was fehlt?', 'Something borrowed, something blue', 'Something gold, something true', 'Something red, something wed', 'Something sweet, something neat'],
  ['Was wird beim Polterabend traditionell zerschlagen?', 'Porzellan & Geschirr', 'Gläser mit Sekt', 'Spiegel', 'Fensterscheiben'],
  ['Wer fängt laut Brauch als Nächstes an zu heiraten?', 'Wer den Brautstrauß fängt', 'Wer den ersten Tanz tanzt', 'Wer die Torte anschneidet', 'Wer am längsten feiert'],
  ['Wie heißt die Feier der Braut vor der Hochzeit mit den Freundinnen?', 'Junggesellinnenabschied', 'Brautkaffee', 'Mädelsnacht-Zeremonie', 'Vorhochzeit'],
  ['Was zeigt laut Brauch, wer in der Ehe „die Hosen anhat“?', 'Wer beim Tortenanschneiden die Hand oben hat', 'Wer zuerst „Ja“ sagt', 'Wer den Ring trägt', 'Wer zuerst tanzt'],
  ['Was ist ein Lichtschutzfaktor (LSF) 30 grob gesagt?', 'Man kann ca. 30-mal länger in die Sonne als ohne Schutz', 'Er hält genau 30 Minuten', 'Er filtert 30 % der Strahlen', 'Er ist für 30 °C gemacht'],
  ['Welche UV-Strahlen lassen die Haut vor allem altern?', 'UV-A', 'UV-B', 'UV-C', 'Infrarot'],
  ['Wie oft erneuert sich die oberste Hautschicht ungefähr?', 'Rund alle 4 Wochen', 'Jeden Tag', 'Einmal im Jahr', 'Alle 10 Jahre'],
  ['Wofür steht „SPF“ auf Sonnencreme?', 'Sun Protection Factor', 'Skin Perfect Formula', 'Super Pure Filter', 'Sun Power Fluid'],
  ['Was macht ein Peeling mit Säure (AHA) mit der Haut?', 'Löst abgestorbene Hautschüppchen', 'Färbt die Haut', 'Macht die Haut fettiger', 'Lässt Haare wachsen'],
  ['Was bedeutet „nicht komedogen“ bei Kosmetik?', 'Verstopft keine Poren', 'Ohne Duftstoffe', 'Vegan', 'Wasserfest'],
  ['Welche Farbe kaschiert Rötungen im Gesicht (Color Correcting)?', 'Grün', 'Rot', 'Blau', 'Weiß'],
  ['Welche Farbe kaschiert bläuliche Augenringe am besten?', 'Pfirsich/Orange', 'Grün', 'Lila', 'Weiß'],
  ['Wie heißt das Muster aus kleinen Hahnentritten?', 'Hahnentritt (Pepita)', 'Paisley', 'Tartan', 'Argyle'],
  ['Wie heißt das tropfenförmige, persische Muster?', 'Paisley', 'Pepita', 'Fischgrät', 'Glencheck'],
  ['Wie heißt das schottische Karomuster?', 'Tartan', 'Paisley', 'Pepita', 'Argyle'],
  ['Welcher Stoff wird aus den Kokons von Raupen gewonnen?', 'Seide', 'Leinen', 'Baumwolle', 'Kaschmir'],
  ['Woraus wird Leinen hergestellt?', 'Flachs', 'Baumwolle', 'Hanf allein', 'Schafwolle'],
  ['Von welchem Tier stammt Mohair?', 'Angoraziege', 'Alpaka', 'Schaf', 'Kaninchen'],
  ['Von welchem Tier stammt Angorawolle (Angora)?', 'Angorakaninchen', 'Angoraziege', 'Lama', 'Schaf'],
  ['Wie viele Karat hat reines Gold?', '24', '18', '14', '100'],
  ['Was bedeutet der Stempel „585“ in Goldschmuck?', '58,5 % Goldanteil', '585 Gramm', 'Herstellungsjahr', 'Karatzahl 585'],
  ['Was ist ein Solitär?', 'Ring mit einem einzelnen Stein', 'Ring ohne Stein', 'Ring mit drei Steinen', 'Armband'],
]);

gen('frau', ACTR.filter(r => !['Julia Roberts'].includes(r[1])), r => `In welchem Film spielte ${r[1]} eine ihrer bekanntesten Hauptrollen?`, 0);
gen('frau', CHARA, r => `Wie heißt die Heldin bzw. eine Hauptfigur in „${r[1]}“?`, 0);
gen('frau', PRIN.filter(r => r[0] !== 'Anna'), r => `Wie heißt die Heldin im Disney-Film „${r[1]}“?`, 0);
const SINGW = rows(`
Dolly Parton|USA
Billie Eilish|USA
Shania Twain|Kanada
Alanis Morissette|Kanada
Nelly Furtado|Kanada
Sinéad O'Connor|Irland
Enya|Irland
Natalie Imbruglia|Australien
Dido|England
Leona Lewis|England
Lily Allen|England
Raye|England
Charli XCX|England
Dua Lipa|England
Duffy|Wales
Annie Lennox|Schottland
Amy Macdonald|Schottland
Zara Larsson|Schweden
Robyn|Schweden
Tove Lo|Schweden
Christina Stürmer|Österreich
Lena Meyer-Landrut|Deutschland
Anitta|Brasilien
Karol G|Kolumbien
`);
gen('frau', SINGW, r => `Aus welchem Land stammt die Sängerin ${r[0]}?`);
add('frau', [
  ['Wie heißt der klassische „kleine“ Mantel mit Gürtel aus Gabardine?', 'Trenchcoat', 'Dufflecoat', 'Parka', 'Caban'],
  ['Wie heißt der Mantel mit Knebelverschlüssen?', 'Dufflecoat', 'Trenchcoat', 'Blazer', 'Cape'],
  ['Welche Länge hat ein Maxikleid?', 'Bis zum Boden bzw. Knöchel', 'Bis zum Knie', 'Mitte Oberschenkel', 'Bis zur Wade'],
  ['Wie heißt ein ärmelloses Kleid mit Trägern, das man über einem Shirt trägt?', 'Trägerkleid', 'Etuikleid', 'Hemdblusenkleid', 'Cocktailkleid'],
  ['Welche Kleidergröße entspricht ungefähr einer deutschen 38?', 'M', 'XS', 'XL', 'XXL'],
  ['Was ist ein „Capsule Wardrobe“?', 'Kleine Garderobe aus kombinierbaren Basics', 'Kleiderschrank aus Plastik', 'Reisekoffer', 'Mode aus dem Weltraum'],
  ['Was bedeutet „Fast Fashion“?', 'Billige, schnell wechselnde Massenmode', 'Sportmode', 'Mode zum schnellen Anziehen', 'Maßgeschneiderte Mode'],
  ['Was ist „Vintage“-Kleidung?', 'Hochwertige Second-Hand-Mode aus vergangenen Jahrzehnten', 'Neue Mode aus Japan', 'Kleidung aus Recycling-Plastik', 'Sportbekleidung'],
  ['Wie heißt die Stoffart mit Rippen, aus der z. B. Cordhosen sind?', 'Cord', 'Denim', 'Samt', 'Tweed'],
  ['Aus welchem Stoff sind Jeans klassisch?', 'Denim', 'Cord', 'Leinen', 'Seide'],
  ['Welcher Stoff hat einen weichen, kurzen Flor und wirkt edel?', 'Samt', 'Leinen', 'Jeansstoff', 'Tüll'],
  ['Wie heißt der Profi, der Make-up für Film & Mode macht?', 'Visagist/in', 'Stylist/in', 'Kosmetologin', 'Friseurin'],
]);

})();
