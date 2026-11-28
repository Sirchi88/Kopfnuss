// KOPFNUSS – Paket 6: Essen & Trinken
(() => {
const { gen, rows } = window.KN_GEN;
const Q = window.QUESTIONS;
const add = (cat, arr) => { Q.mc[cat] = (Q.mc[cat] || []).concat(arr); };

const DISH = rows(`
Pizza Margherita|Italien
Bruschetta|Italien
Focaccia|Italien
Cannoli|Italien
Saltimbocca|Italien
Vitello tonnato|Italien
Moules frites|Belgien
Lütticher Waffeln|Belgien
Coq au Vin|Frankreich
Bœuf bourguignon|Frankreich
Croissant|Frankreich
Macarons|Frankreich
Éclair|Frankreich
Tarte Tatin|Frankreich
Profiteroles|Frankreich
Mousse au Chocolat|Frankreich
Shepherd's Pie|England
Scones|England
Banoffee Pie|England
Trifle|England
Irish Stew|Irland
Patatas bravas|Spanien
Tortilla española|Spanien
Crema catalana|Spanien
Bacalhau|Portugal
Francesinha|Portugal
Spanakopita|Griechenland
Dolmades|Griechenland
Köfte|Türkei
Pide|Türkei
Manti|Türkei
Pljeskavica|Serbien
Lángos|Ungarn
Dobos-Torte|Ungarn
Pelmeni|Russland
Blini|Russland
Bigos|Polen
Trdelník|Tschechien
Svíčková|Tschechien
Kanelbullar|Schweden
Gravlax|Schweden
Kladdkaka|Schweden
Tajine|Marokko
Injera|Äthiopien
Bobotie|Südafrika
Biryani|Indien
Samosa|Indien
Naan|Indien
Dal|Indien
Gulab Jamun|Indien
Rendang|Indonesien
Nasi Goreng|Indonesien
Tom Yum|Thailand
Som Tam|Thailand
Bánh mì|Vietnam
Bulgogi|Südkorea
Tteokbokki|Südkorea
Takoyaki|Japan
Okonomiyaki|Japan
Onigiri|Japan
Mochi|Japan
Mapo Tofu|China
Kung-Pao-Hähnchen|China
Wan Tan|China
Hot Dog|USA
Mac and Cheese|USA
Brownies|USA
Key Lime Pie|USA
Chili con Carne|USA (Texas)
Nachos|Mexiko
Enchiladas|Mexiko
Quesadilla|Mexiko
Pão de Queijo|Brasilien
Brigadeiro|Brasilien
Lomo saltado|Peru
Lamington|Australien
Raclette|Schweiz
Zürcher Geschnetzeltes|Schweiz
Birchermüesli|Schweiz
Apfelstrudel|Österreich
Germknödel|Österreich
Linzer Torte|Österreich
Bienenstich|Deutschland
Donauwelle|Deutschland
`);
gen('essen', DISH, r => `Aus welchem Land kommt ${r[0]}?`);

const REG = rows(`
Rheinischer Sauerbraten|Nordrhein-Westfalen
Westfälischer Schinken|Nordrhein-Westfalen
Döppekuchen|Nordrhein-Westfalen
Leberkäse|Bayern
Obatzda|Bayern
Schweinshaxe|Bayern
Nürnberger Rostbratwürstchen|Bayern
Spätzle|Baden-Württemberg
Bethmännchen|Hessen
Ahle Wurscht|Hessen
Frankfurter Würstchen|Hessen
Thüringer Klöße|Thüringen
Halloren-Kugeln|Sachsen-Anhalt
Salzwedeler Baumkuchen|Sachsen-Anhalt
Eierschecke|Sachsen
Quarkkeulchen|Sachsen
Pannfisch|Hamburg
Franzbrötchen|Hamburg
Heidschnuckenbraten|Niedersachsen
Kasseler|Berlin
Eisbein|Berlin
Buletten|Berlin
Leinöl mit Quark & Pellkartoffeln|Brandenburg
Schwenkbraten (Schwenker)|Saarland
`);
gen('essen', REG, r => `Aus welchem Bundesland stammt die Spezialität ${r[0]}?`);

const SPICE = rows(`
Oregano|Pizza
Dill|Gurkensalat
Kümmel|Krautsalat & Schweinebraten
Lorbeerblatt|Eintöpfe & Schmorgerichte
Muskatnuss|Kartoffelpüree
Zimt|Milchreis
Majoran|Leberwurst & Erbsensuppe
Estragon|Sauce Béarnaise
Safran|Paella
Rosmarin|Rosmarinkartoffeln & Lamm
Schnittlauch|Rührei & Kräuterquark
Edelsüßes Paprikapulver|Gulasch
Kurkuma|Gelbe Currys
Kardamom|Chai & Lebkuchen
Gewürznelken|Glühwein
Sternanis|Pho & Glühwein
Wacholderbeeren|Sauerkraut & Wild
Koriandergrün|Guacamole & Thai-Küche
`);
gen('essen', SPICE, r => `Wofür bzw. in welches Gericht kommt ${r[0]} klassisch?`);
gen('essen', SPICE, r => `Welches Gewürz bzw. Kraut ist typisch für: ${r[1]}?`, 0);

const SCI = rows(`
Emulsion|Feine Mischung aus Fett & Wasser, z. B. Mayonnaise
Gelatine|Geliermittel aus tierischem Kollagen
Agar-Agar|Pflanzliches Geliermittel aus Algen
Pektin|Geliermittel aus Früchten für Marmelade
Hefe|Einzelliger Pilz, lässt Teig aufgehen
Sauerteig|Teig mit Milchsäurebakterien & Hefen
Fermentation|Umwandlung durch Mikroorganismen
Pasteurisieren|Kurzes Erhitzen, um Keime abzutöten
Homogenisieren|Fetttröpfchen in Milch fein verteilen
Laktose|Milchzucker
Gluten|Klebereiweiß im Getreide
Glutamat|Geschmacksverstärker (umami)
Stärke|Speicherkohlenhydrat, z. B. aus Kartoffeln
Koffein|Wachmacher in Kaffee & Tee
Capsaicin|Sorgt für die Schärfe in Chili
Tannine|Herbe Gerbstoffe in Rotwein & Tee
Umami|Herzhafter fünfter Geschmack
Ballaststoffe|Unverdauliche Pflanzenfasern
`);
gen('essen', SCI, r => (['Tannine', 'Ballaststoffe'].includes(r[0]) ? `Was sind ${r[0]}?` : ['Pasteurisieren', 'Homogenisieren', 'Fermentation'].includes(r[0]) ? `Was bedeutet ${r[0]}?` : `Was ist ${r[0]}?`));
gen('essen', SCI, r => `Welcher Begriff passt: ${r[1]}?`, 0);

const TEA = rows(`
Matcha|Gemahlener Grüntee aus Japan
Earl Grey|Schwarztee mit Bergamotte
Chai|Gewürztee mit Milch aus Indien
Rooibos|Rotbuschtee aus Südafrika
Mate|Aufguss aus Südamerika, viel Koffein
Oolong|Halbfermentierter Tee
Darjeeling|„Champagner der Tees“ aus Indien
Sencha|Beliebter japanischer Grüntee
Pu-Erh|Nachgereifter Tee aus China
Kombucha|Fermentiertes Teegetränk
Bubble Tea|Tee mit Tapiokaperlen aus Taiwan
Ostfriesentee|Kräftiger Schwarztee mit Kandis & Sahne
`);
gen('essen', TEA, r => `Was ist ${r[0]}?`);
gen('essen', TEA, r => `Welcher Tee ist gemeint: ${r[1]}?`, 0);

const WINE = rows(`
Bordeaux|Frankreich
Burgund|Frankreich
Toskana|Italien
Piemont|Italien
Mosel|Deutschland
Pfalz|Deutschland
Wachau|Österreich
Napa Valley|USA
Barossa Valley|Australien
Marlborough|Neuseeland
Douro|Portugal
Mendoza|Argentinien
Stellenbosch|Südafrika
Tokaj|Ungarn
`);
gen('essen', WINE, r => `In welchem Land liegt das Weinanbaugebiet ${r[0]}?`);
const WTERM = rows(`
Barrique|Ausbau im kleinen Eichenfass
Spätlese|Wein aus später, reifer Lese
Eiswein|Wein aus gefroren gelesenen Trauben
Rosé|Rotweintrauben nur kurz auf der Schale vergoren
Sommelier|Weinkellner bzw. Weinexperte
Dekantieren|Wein in eine Karaffe umfüllen
Bouquet|Der Duft des Weins
Federweißer|Gärender, junger Traubenmost
Sekt|Deutscher Schaumwein
Cuvée|Verschnitt aus mehreren Rebsorten
Abgang|Nachgeschmack des Weins
`);
gen('essen', WTERM, r => `Was bedeutet beim Wein „${r[0]}“?`);
gen('essen', WTERM, r => `Welcher Weinbegriff passt: ${r[1]}?`, 0);

const FRUIT = rows(`
Drachenfrucht|Pinke Schale mit Schuppen, weißes Fruchtfleisch mit Kernen
Litschi|Rauhe rote Schale, glasig-weißes Fruchtfleisch
Granatapfel|Viele saftige rote Kerne
Kaki|Orange, tomatenähnliche Frucht
Maracuja|Runzelige Schale, säuerliche Kerne im Inneren
Sternfrucht|Im Querschnitt sternförmig
Rambutan|Haarig-stachelige rote Schale
Durian|„Stinkfrucht“ mit Stacheln
Kumquat|Mini-Zitrusfrucht, die man mit Schale isst
Feige|Weiches Inneres mit vielen kleinen Kernchen
Kiwano|Gelb-orange „Horngurke“ mit Stacheln
Mangostane|Lila Schale, weiße Fruchtsegmente
`);
gen('essen', FRUIT, r => `Welche Frucht ist gemeint: ${r[1]}?`, 0);
gen('essen', FRUIT, r => `Wie sieht eine ${r[0]} aus?`.replace('eine Feige', 'eine Feige').replace('eine Durian', 'eine Durian'));

const PROD = rows(`
Goldbären|Haribo
Nutella|Ferrero
Butterkeks|Leibniz (Bahlsen)
Quadratische Schokolade|Ritter Sport
Lila Kuh|Milka
Dreieckige Schokolade mit Honig-Mandel-Nougat|Toblerone
Flüssige Würze in brauner Flasche|Maggi
Fanta|Coca-Cola Company
Saft im Trinkbeutel|Capri-Sonne
Cornflakes|Kellogg's
Tomatenketchup in der Glasflasche|Heinz
Backpulver & Tiefkühlpizza|Dr. Oetker
Schokolinsen in bunten Farben|M&M's
Stapelchips in der Röhre|Pringles
Schokokeks mit Creme-Füllung|Oreo
Waffeln aus Wien (Neapolitaner)|Manner
Mini-Kaugummi-Dragees in der Rolle|Mentos
Lutscher am Stiel|Chupa Chups
Malz-Kakao-Pulver aus der Schweiz|Ovomaltine
Energydrink mit zwei Stieren|Red Bull
`);
gen('essen', PROD, r => `Welche Marke steckt hinter: ${r[0]}?`);
const BRANDC = rows(`
Nutella|Italien
Toblerone|Schweiz
Lindt|Schweiz
Haribo|Deutschland
Red Bull|Österreich
Manner|Österreich
Kit Kat|England
Cadbury|England
Pringles|USA
Oreo|USA
Ferrero Rocher|Italien
Barilla|Italien
Nestlé|Schweiz
Danone|Frankreich
LU (Kekse)|Frankreich
Ritter Sport|Deutschland
Chupa Chups|Spanien
Mentos|Niederlande
Tic Tac|Italien
Ben & Jerry's|USA
Ovomaltine|Schweiz
Fanta (erfunden)|Deutschland
`);
gen('essen', BRANDC, r => `Aus welchem Land stammt ${r[0]}?`);

const TOOL = rows(`
Wok|Hochrandige Pfanne aus der chinesischen Küche
Tajine|Schmortopf mit spitzem Deckel aus Marokko
Dutch Oven|Gusseiserner Schmortopf
Mandoline|Gemüsehobel für ganz dünne Scheiben
Bain-Marie|Heißes Wasserbad zum schonenden Erwärmen
Paellera|Flache, große Pfanne für Paella
Salamander|Oberhitze-Grill in Profiküchen
Chinois|Spitz zulaufendes, feines Sieb
Etagere|Ständer mit mehreren Ebenen für Gebäck
Fonduetopf|Topf über Rechaud für Käse oder Brühe
Spritzbeutel|Zum Dekorieren mit Sahne oder Creme
Teigschaber|Flexibler Spatel zum Ausstreichen
`);
gen('essen', TOOL, r => `Was ist ${['Tajine', 'Mandoline', 'Paellera', 'Etagere'].includes(r[0]) ? 'eine' : r[0] === 'Bain-Marie' ? 'ein' : 'ein'} ${r[0]}?`);

const MOST = rows(`
Kaffee|Brasilien
Kakao|Elfenbeinküste
Reis|China
Kartoffeln|China
Bananen|Indien
Olivenöl|Spanien
Safran|Iran
Vanille|Madagaskar
Avocados|Mexiko
Ahornsirup|Kanada
`);
gen('essen', MOST, r => `Welches Land produziert am meisten ${r[0]}?`);

const TERM2 = rows(`
Roux|Mehlschwitze aus Butter und Mehl
Mise en place|Alles vor dem Kochen bereitstellen
Fond|Kräftige Grundbrühe aus Knochen & Gemüse
Jus|Eingekochter Bratensaft
Consommé|Klare, kräftige Kraftbrühe
Velouté|Samtige Soße auf Fond-Basis
Béchamel|Weiße Soße aus Mehlschwitze & Milch
Confit|In Fett langsam gegartes Fleisch
Tatar|Fein gehacktes rohes Rindfleisch
Carpaccio|Hauchdünn geschnittenes rohes Fleisch
Ceviche|In Limettensaft „gegarter“ roher Fisch
Gremolata|Würze aus Zitronenschale, Knoblauch & Petersilie
Bouquet garni|Gebundenes Kräutersträußchen
Croûtons|Geröstete Brotwürfel
Amuse-Bouche|Kleiner Gruß aus der Küche
`);
gen('essen', TERM2, r => `Was ist ${['Roux', 'Mise en place', 'Jus', 'Consommé', 'Velouté', 'Béchamel', 'Gremolata', 'Ceviche'].includes(r[0]) ? (r[0] === 'Jus' ? 'eine' : r[0] === 'Mise en place' ? '' : 'eine') : r[0] === 'Croûtons' ? '' : 'ein'} ${r[0]}?`.replace('Was ist  Mise', 'Was bedeutet „Mise').replace('Mise en place?', 'Mise en place“?').replace('Was ist  Croûtons', 'Was sind Croûtons').replace('eine Jus', 'eine Jus').replace('eine Ceviche', 'eine Ceviche'));
gen('essen', TERM2, r => `Wie heißt das in der Profiküche: ${r[1]}?`, 0);

const PIZZA = rows(`
Margherita|Tomate, Mozzarella & Basilikum
Marinara|Tomate, Knoblauch & Oregano – ohne Käse
Quattro Formaggi|Vier Käsesorten
Quattro Stagioni|Vier Jahreszeiten – Belag in vier Vierteln
Diavola|Scharfe Salami
Hawaii|Schinken & Ananas
Calzone|Zugeklappt gebacken
Prosciutto e Funghi|Schinken & Pilze
Frutti di Mare|Meeresfrüchte
Tonno|Thunfisch & Zwiebeln
`);
gen('essen', PIZZA, r => `Was ist typisch für eine Pizza ${r[0]}?`);
gen('essen', PIZZA, r => `Welche Pizza hat: ${r[1]}?`, 0);

const PASTA = rows(`
Carbonara|Ei, Guanciale & Pecorino
Amatriciana|Tomate, Guanciale & Pecorino
Arrabbiata|Scharfe Tomatensoße
Aglio e olio|Knoblauch, Olivenöl & Chili
Bolognese|Ragù mit Hackfleisch
Cacio e pepe|Pecorino & schwarzer Pfeffer
Puttanesca|Tomate, Oliven, Kapern & Sardellen
Alfredo|Butter & Parmesan
Vongole|Venusmuscheln
Norma|Aubergine & Ricotta salata
`);
gen('essen', PASTA, r => `Was gehört in Pasta ${r[0]}?`);
gen('essen', PASTA, r => `Welche Pastasoße ist gemeint: ${r[1]}?`, 0);

const ING2 = rows(`
Grieß|Hartweizen
Porridge|Hafer
Tortilla (mexikanisch)|Mais
Mochi|Klebreis
Glasnudeln|Mungbohnenstärke
Soba-Nudeln|Buchweizen
Udon-Nudeln|Weizen
Tempeh|Fermentierte Sojabohnen
Agavendicksaft|Agave
Melasse|Zuckerrohr bzw. Zuckerrübe
Kokosmilch|Kokosnussfleisch & Wasser
Ghee|Geklärte Butter
Quark|Milch
Marzipan-Ersatz Persipan|Aprikosenkerne
`);
gen('essen', ING2, r => `Woraus wird ${r[0]} hergestellt?`);

add('essen', [
  ['Wie lange kocht ein weiches Frühstücksei ungefähr?', '4–5 Minuten', '1 Minute', '10 Minuten', '15 Minuten'],
  ['Wie lange kocht ein hart gekochtes Ei ungefähr?', '9–10 Minuten', '3 Minuten', '20 Minuten', '30 Minuten'],
  ['Welches Verhältnis Reis zu Wasser nimmt man klassisch beim Quellreis?', '1 : 2', '1 : 5', '2 : 1', '1 : 10'],
  ['Wie viel Salz gibt man ungefähr ins Nudelwasser?', 'Rund 10 g pro Liter', 'Rund 1 g pro Liter', 'Rund 100 g pro Liter', 'Gar keins'],
  ['Ab welcher Temperatur karamellisiert Zucker ungefähr?', 'Rund 160 °C', 'Rund 60 °C', 'Rund 100 °C', 'Rund 300 °C'],
  ['Bei welcher Temperatur frittiert man meist?', 'Rund 170–180 °C', 'Rund 80 °C', 'Rund 120 °C', 'Rund 250 °C'],
  ['Wie heiß ist ein neapolitanischer Pizzaofen ungefähr?', 'Rund 450 °C', 'Rund 180 °C', 'Rund 250 °C', 'Rund 1.000 °C'],
  ['Woran erkennt man mit der Stäbchenprobe, dass ein Kuchen fertig ist?', 'Kein Teig bleibt am Holzstäbchen kleben', 'Das Stäbchen wird heiß', 'Das Stäbchen biegt sich', 'Das Stäbchen fängt an zu rauchen'],
  ['Warum soll die Schüssel beim Eischnee fettfrei sein?', 'Fett verhindert, dass das Eiweiß steif wird', 'Sonst wird er gelb', 'Sonst schmeckt er salzig', 'Sonst schmilzt er'],
  ['Warum lässt man ein Steak nach dem Braten kurz ruhen?', 'Damit sich der Fleischsaft verteilt', 'Damit es kalt wird', 'Damit es härter wird', 'Damit es Farbe bekommt'],
  ['Welches Getreide ist von Natur aus glutenfrei?', 'Reis', 'Weizen', 'Dinkel', 'Roggen'],
  ['Welches dieser Lebensmittel enthält KEIN Gluten?', 'Buchweizen', 'Gerste', 'Dinkel', 'Grünkern'],
  ['Welcher Kaffee ist milder und gilt als hochwertiger?', 'Arabica', 'Robusta', 'Liberica', 'Excelsa'],
  ['Welche Kaffeesorte hat mehr Koffein?', 'Robusta', 'Arabica', 'Beide gleich', 'Keine'],
  ['In welchem Land trinkt man pro Kopf am meisten Kaffee?', 'Finnland', 'Italien', 'Brasilien', 'USA'],
  ['In welchem Land trinkt man pro Kopf am meisten Bier?', 'Tschechien', 'Deutschland', 'Irland', 'Belgien'],
  ['In welchem Land isst man pro Kopf besonders viel Schokolade (Spitzenreiter)?', 'Schweiz', 'USA', 'Japan', 'Spanien'],
  ['In welchem Land trinkt man pro Kopf am meisten Tee?', 'Türkei', 'England', 'China', 'Indien'],
  ['Wo wurde die Pizza Hawaii erfunden?', 'Kanada', 'Hawaii', 'Italien', 'USA'],
  ['In welcher Stadt wurde Coca-Cola erfunden?', 'Atlanta', 'New York', 'Chicago', 'Los Angeles'],
  ['In welchem Land wurde Fanta erfunden?', 'Deutschland', 'USA', 'Italien', 'Brasilien'],
  ['Welche fünf „Mutter-Soßen“ kennt die französische Küche?', 'Béchamel, Velouté, Espagnole, Hollandaise & Tomate', 'Ketchup, Mayo, Senf, Remoulade & Aioli', 'Pesto, Bolognese, Carbonara, Arrabbiata & Alfredo', 'Teriyaki, Soja, Hoisin, Austern & Fisch'],
  ['Welche Farbe hat ein „Blauer Zipfel“ (fränkische Bratwurst in Essigsud)?', 'Bläulich-grau', 'Leuchtend blau', 'Rot', 'Schwarz'],
  ['Was ist „Labskaus“?', 'Seemannsgericht aus Kartoffeln, Pökelfleisch & Roter Bete', 'Süßer Kuchen', 'Ein Schnaps', 'Eine Fischsuppe'],
  ['Was ist ein „Strammer Max“?', 'Brot mit Schinken & Spiegelei', 'Ein Bier', 'Ein Schnitzel', 'Ein Pudding'],
  ['Was ist „Himmel und Erde“ im Rheinland?', 'Kartoffelpüree mit Äpfeln & Blutwurst', 'Ein Kuchen', 'Ein Cocktail', 'Ein Eintopf mit Bohnen'],
  ['Was ist „Kalter Hund“?', 'Kuchen aus Keksen & Schokolade', 'Würstchen in Aspik', 'Ein Kaltgetränk', 'Ein Hundefutter'],
  ['Was ist „Arme Ritter“?', 'In Ei & Milch gebratenes Brot', 'Kartoffelsuppe', 'Ein Schnitzel', 'Ein Bratapfel'],
  ['Was ist „Russisch Brot“?', 'Buchstaben-Gebäck', 'Schwarzbrot', 'Ein Kuchen mit Wodka', 'Ein Hefezopf'],
  ['Was ist „Toast Hawaii“?', 'Toast mit Schinken, Ananas & Käse', 'Toast mit Kokos', 'Toast mit Fisch', 'Toast mit Banane'],
]);

const BREAD = rows(`
Baguette|Frankreich
Brioche|Frankreich
Ciabatta|Italien
Panettone|Italien
Grissini|Italien
Knäckebrot|Schweden
Chapati|Indien
Simit|Türkei
Soda Bread|Irland
Christstollen|Deutschland
Zopf|Schweiz
Pita|Griechenland & Naher Osten
Lavash|Armenien & Iran
Challa|Jüdische Küche
`);
gen('essen', BREAD, r => `Woher stammt das Brot bzw. Gebäck ${r[0]}?`);
const AT = rows(`
Kartoffel|Erdapfel
Tomate|Paradeiser
Aprikose|Marille
Sahne|Obers
Quark|Topfen
Blumenkohl|Karfiol
Meerrettich|Kren
Grüne Bohnen|Fisolen
Hackfleisch|Faschiertes
Johannisbeere|Ribisel
Mais|Kukuruz
Pflaume|Zwetschke
Pfannkuchen (dünn)|Palatschinke
Brötchen|Semmel
`);
gen('essen', AT, r => `Wie sagt man in Österreich zu ${r[0]}?`);
gen('essen', AT, r => `Was ist in Österreich mit „${r[1]}“ gemeint?`, 0);
const DRINK2 = rows(`
Pharisäer|Kaffee mit Rum & Sahne aus Nordfriesland
Radler|Bier mit Zitronenlimonade
Weinschorle|Wein mit Sprudelwasser
Spezi|Cola mit Orangenlimonade
Wiener Melange|Kaffee mit Milchschaum
Einspänner|Mokka mit Schlagobers im Glas
Glühwein|Heißer, gewürzter Rotwein
Feuerzangenbowle|Glühwein mit brennendem Zuckerhut
Lassi|Joghurtgetränk aus Indien
Ayran|Salziges Joghurtgetränk aus der Türkei
Horchata|Erdmandelmilch aus Spanien
Kwass|Gegorenes Brotgetränk aus Osteuropa
Sangria|Rotwein-Bowle mit Früchten
Eierpunsch|Heißes Getränk mit Ei, Wein & Gewürzen
`);
gen('essen', DRINK2, r => `Was ist ${['Weinschorle', 'Wiener Melange', 'Feuerzangenbowle', 'Sangria', 'Horchata'].includes(r[0]) ? 'eine' : r[0] === 'Glühwein' || r[0] === 'Eierpunsch' || r[0] === 'Kwass' ? '' : 'ein'} ${r[0]}?`.replace('Was ist  ', 'Was ist '));
gen('essen', DRINK2, r => `Welches Getränk ist gemeint: ${r[1]}?`, 0);

})();
