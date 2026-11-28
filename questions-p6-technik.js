// KOPFNUSS – Paket 6: Technik & Alltag
(() => {
const { gen, rows } = window.KN_GEN;
const Q = window.QUESTIONS;
const add = (cat, arr) => { Q.mc[cat] = (Q.mc[cat] || []).concat(arr); };

const EL = rows(`
Be|Beryllium
B|Bor
Br|Brom
Cd|Cadmium
Cs|Caesium
Bi|Bismut
Ba|Barium
Kr|Krypton
Xe|Xenon
Rn|Radon
Se|Selen
As|Arsen
Sb|Antimon
Ge|Germanium
Ga|Gallium
Sr|Strontium
Rb|Rubidium
Zr|Zirconium
Mo|Molybdän
V|Vanadium
Pd|Palladium
Rh|Rhodium
Os|Osmium
Ir|Iridium
Ta|Tantal
Nb|Niob
Te|Tellur
Th|Thorium
Po|Polonium
Fr|Francium
Am|Americium
Es|Einsteinium
Nd|Neodym
Ce|Cer
La|Lanthan
Sc|Scandium
`);
gen('technik', EL, r => `Welches Element hat das Symbol „${r[0]}“?`);
gen('technik', EL, r => `Wie lautet das chemische Symbol von ${r[1]}?`, 0);

const ZNR = rows(`
Wasserstoff|1
Helium|2
Lithium|3
Beryllium|4
Bor|5
Kohlenstoff|6
Stickstoff|7
Sauerstoff|8
Fluor|9
Neon|10
Natrium|11
Magnesium|12
Aluminium|13
Silicium|14
Phosphor|15
Schwefel|16
Chlor|17
Argon|18
Kalium|19
Calcium|20
Eisen|26
Kupfer|29
Silber|47
Gold|79
Quecksilber|80
Blei|82
Uran|92
`);
gen('technik', ZNR, r => `Welche Ordnungszahl hat ${r[0]} im Periodensystem?`);

const UNIT = rows(`
Lichtjahr|Entfernung
Dezibel|Lautstärke
Knoten|Geschwindigkeit auf See
PS|Leistung (veraltet)
Bar|Druck
Lux|Beleuchtungsstärke
Tesla|Magnetische Flussdichte
Farad|Elektrische Kapazität
Becquerel|Radioaktivität
Sievert|Strahlendosis
Hektar|Fläche
Karat|Gewicht von Edelsteinen
Byte|Datenmenge
Megapixel|Bildauflösung
mAh|Akkukapazität
kWh|Elektrische Energie
Mach|Geschwindigkeit im Verhältnis zum Schall
Magnitude (Richter-Skala)|Erdbebenstärke
Kalorie|Energie in Lebensmitteln
Dioptrie|Brechkraft von Linsen
`);
gen('technik', UNIT, r => `Was misst bzw. beschreibt die Einheit „${r[0]}“?`);
gen('technik', UNIT, r => `Welche Einheit passt zu: ${r[1]}?`, 0);

const NAMED = rows(`
Watt|James Watt
Volt|Alessandro Volta
Ampere|André-Marie Ampère
Ohm|Georg Simon Ohm
Hertz|Heinrich Hertz
Newton|Isaac Newton
Pascal|Blaise Pascal
Kelvin|Lord Kelvin
Celsius|Anders Celsius
Fahrenheit|Daniel Gabriel Fahrenheit
Joule|James Prescott Joule
Tesla|Nikola Tesla
Coulomb|Charles-Augustin de Coulomb
Becquerel|Henri Becquerel
Siemens|Werner von Siemens
Röntgen|Wilhelm Conrad Röntgen
`);
gen('technik', NAMED, r => `Nach wem ist die Einheit „${r[0]}“ benannt?`);

const INV = rows(`
die praxistaugliche Glühbirne|Thomas Edison
den Phonographen|Thomas Edison
das Telefon (Patent 1876)|Alexander Graham Bell
den ersten funktionsfähigen Computer Z3|Konrad Zuse
das erste Automobil mit Verbrennungsmotor (Patent 1886)|Carl Benz
den Dieselmotor|Rudolf Diesel
die Röntgenstrahlen (Entdeckung)|Wilhelm Conrad Röntgen
das Penicillin (Entdeckung)|Alexander Fleming
das World Wide Web|Tim Berners-Lee
die Dampflokomotive „Rocket“|George Stephenson
die Kältemaschine (Kühlschrank-Technik)|Carl von Linde
das Grammophon|Emil Berliner
den Kinematographen|Brüder Lumière
den Kaffeefilter|Melitta Bentz
den Dübel|Artur Fischer
das Morsealphabet|Samuel Morse
den Dynamo|Werner von Siemens
die Batterie (Voltasche Säule)|Alessandro Volta
den Wankelmotor|Felix Wankel
den Kugelschreiber|László Bíró
die Mikrowelle|Percy Spencer
die Relativitätstheorie|Albert Einstein
`);
gen('technik', INV, r => `Wer erfand bzw. entdeckte ${r[0]}?`);

const COMPANY = rows(`
Samsung|Südkorea
LG|Südkorea
Sony|Japan
Nintendo|Japan
Canon|Japan
Nikon|Japan
Panasonic|Japan
Nokia|Finnland
Ericsson|Schweden
Spotify|Schweden
IKEA|Schweden
Philips|Niederlande
ASML|Niederlande
Booking.com|Niederlande
Siemens|Deutschland
SAP|Deutschland
Bosch|Deutschland
Miele|Deutschland
Infineon|Deutschland
Zalando|Deutschland
Braun|Deutschland
Huawei|China
Xiaomi|China
Lenovo|China
TSMC|Taiwan
Acer|Taiwan
Asus|Taiwan
Logitech|Schweiz
Dyson|Großbritannien
ARM|Großbritannien
BlackBerry|Kanada
Shopify|Kanada
Lego|Dänemark
Bang & Olufsen|Dänemark
`);
gen('technik', COMPANY, r => `Aus welchem Land stammt das Unternehmen ${r[0]}?`);

const TERM = rows(`
Cookie|Kleine Datei, die eine Webseite im Browser speichert
Cache|Zwischenspeicher für schnelleren Zugriff
Firewall|Schutzwall gegen unerwünschten Netzwerkverkehr
Malware|Schadsoftware
Phishing|Betrügerisches Abgreifen von Passwörtern
Spam|Unerwünschte Massen-Nachrichten
Browser|Programm zum Anzeigen von Webseiten
Router|Gerät, das das Heimnetz mit dem Internet verbindet
Server|Rechner, der Dienste für andere bereitstellt
Cloud|Speicher & Dienste im Internet statt lokal
Backup|Sicherheitskopie
Bug|Programmfehler
Pixel|Kleinster Bildpunkt
Algorithmus|Schritt-für-Schritt-Anleitung zur Lösung
Open Source|Software mit frei einsehbarem Quellcode
Captcha|Test, ob ein Mensch vor dem Rechner sitzt
Zwei-Faktor-Authentifizierung|Login mit zusätzlichem Code
Streaming|Abspielen direkt aus dem Netz ohne vollständigen Download
Podcast|Audio-Sendung zum Abrufen
Ransomware|Erpresser-Software, die Daten verschlüsselt
Update|Aktualisierung einer Software
Hotspot|Öffentlicher oder geteilter WLAN-Zugang
Screenshot|Bildschirmfoto
Touchscreen|Berührungsempfindlicher Bildschirm
Akku|Wiederaufladbarer Energiespeicher
`);
gen('technik', TERM, r => `Was ist ${['Firewall', 'Malware', 'Cloud', 'Open Source', 'Zwei-Faktor-Authentifizierung', 'Ransomware'].includes(r[0]) ? (r[0] === 'Firewall' || r[0] === 'Cloud' || r[0] === 'Zwei-Faktor-Authentifizierung' ? 'eine' : '') : ['Phishing', 'Spam', 'Streaming', 'Open Source'].includes(r[0]) ? '' : ['Cache', 'Backup', 'Captcha', 'Pixel', 'Update', 'Screenshot', 'Cookie'].includes(r[0]) ? 'ein' : 'ein'} ${r[0]}?`.replace('Was ist  ', 'Was ist ').replace('ein Akku', 'ein Akku').replace('ein Algorithmus', 'ein Algorithmus'));
gen('technik', TERM, r => `Welcher Begriff passt: ${r[1]}?`, 0);

const ABK = rows(`
USB|Universal Serial Bus
RAM|Random Access Memory
SSD|Solid State Drive
HDD|Hard Disk Drive
PDF|Portable Document Format
URL|Uniform Resource Locator
WWW|World Wide Web
IP (-Adresse)|Internet Protocol
NFC|Near Field Communication
GPS|Global Positioning System
LED|Light-Emitting Diode
LCD|Liquid Crystal Display
KI|Künstliche Intelligenz
SMS|Short Message Service
OS|Operating System
UHD|Ultra High Definition
HDR|High Dynamic Range
ABS (Auto)|Antiblockiersystem
ESP (Auto)|Elektronisches Stabilitätsprogramm
PC|Personal Computer
CD|Compact Disc
WLAN|Wireless Local Area Network
E-Mail|Electronic Mail
ISP|Internet Service Provider
`);
gen('technik', ABK, r => `Wofür steht „${r[0]}“?`);

const YEAR = rows(`
Das erste iPhone|2007
Das erste iPad|2010
Facebook|2004
Google (Gründung)|1998
Wikipedia|2001
YouTube|2005
WhatsApp|2009
Instagram|2010
Die erste PlayStation (Japan)|1994
Der Game Boy|1989
Windows 95|1995
Bitcoin|2009
ChatGPT|2022
Twitter|2006
Spotify|2008
Die erste SMS|1992
Die Compact Disc (CD)|1982
Das erste Handy im Verkauf (Motorola DynaTAC)|1983
Google Maps|2005
Die Nintendo Switch|2017
`);
gen('technik', YEAR, r => `In welchem Jahr kam bzw. startete: ${r[0]}?`);

const LOGO = rows(`
Ein aufbäumendes Pferd|Ferrari
Vier Ringe|Audi
Ein Stern im Kreis|Mercedes-Benz
Ein Löwe|Peugeot
Ein Stier|Lamborghini
Ein Dreizack|Maserati
Eine Raute|Renault
Ein Blitz|Opel
Sechs Sterne (Plejaden)|Subaru
Drei Diamanten|Mitsubishi
Ein geflügeltes B|Bentley
Ein doppeltes R|Rolls-Royce
Ein geflügelter Pfeil|Škoda
Eine Fliege (Bowtie)|Chevrolet
Eine springende Raubkatze|Jaguar
Ein Kreuz und eine Schlange|Alfa Romeo
`);
gen('technik', LOGO, r => `Welche Automarke hat dieses Logo: ${r[0]}?`);

const PROG = rows(`
Python|Guido van Rossum
Linux|Linus Torvalds
Java|James Gosling
C|Dennis Ritchie
C++|Bjarne Stroustrup
JavaScript|Brendan Eich
PHP|Rasmus Lerdorf
Ruby|Yukihiro Matsumoto
`);
gen('technik', PROG, r => `Wer hat ${r[0]} entwickelt?`);

const KEYS = rows(`
Strg + C|Kopieren
Strg + T|Neuen Browser-Tab öffnen
Strg + W|Tab bzw. Fenster schließen
Strg + Umschalt + T|Geschlossenen Tab wieder öffnen
F5|Seite neu laden
Windows + L|Computer sperren
Windows + D|Desktop anzeigen
Windows + E|Explorer öffnen
Alt + Tab|Zwischen Fenstern wechseln
Strg + B|Text fett machen
Strg + I|Text kursiv machen
Strg + U|Text unterstreichen
Windows + Umschalt + S|Bildschirmausschnitt aufnehmen
Strg + Umschalt + Esc|Task-Manager öffnen
F2|Datei umbenennen
`);
gen('technik', KEYS, r => `Was macht unter Windows „${r[0]}“?`);

const EXT = rows(`
.html|Webseite
.gif|Animiertes Bild
.png|Bild mit Transparenz
.wav|Unkomprimiertes Audio
.mov|Video (Apple QuickTime)
.psd|Photoshop-Datei
.iso|Abbild einer CD/DVD
.dmg|Mac-Installationsdatei
.ttf|Schriftart
.json|Strukturierte Daten
.py|Python-Programm
.js|JavaScript-Code
.css|Stylesheet für Webseiten
.epub|E-Book
.svg|Vektorgrafik
.heic|iPhone-Foto
`);
gen('technik', EXT, r => `Was steckt in einer Datei mit „${r[0]}“?`);

const WASH = rows(`
Waschbottich mit Hand|Nur Handwäsche
Durchgestrichenes Dreieck|Nicht bleichen
Bügeleisen mit einem Punkt|Nur mit niedriger Temperatur bügeln
Quadrat mit Kreis darin|Trockner erlaubt
Durchgestrichener Kreis|Nicht chemisch reinigen
Waschbottich mit „30“|Waschen bei maximal 30 Grad
Waschbottich mit einem Strich darunter|Schonwaschgang
Durchgestrichener Waschbottich|Nicht waschen
`);
gen('technik', WASH, r => `Was bedeutet dieses Pflegesymbol in Kleidung: ${r[0]}?`);

add('technik', [
  ['Bei welcher Temperatur kocht Wasser auf Meereshöhe?', '100 °C', '90 °C', '120 °C', '80 °C'],
  ['Wo liegt der absolute Nullpunkt?', '−273,15 °C', '−100 °C', '0 °C', '−459 °C'],
  ['Wie schnell ist Licht ungefähr?', 'Rund 300.000 km pro Sekunde', 'Rund 300 km pro Sekunde', 'Rund 3 Millionen km pro Stunde', 'Rund 343 m pro Sekunde'],
  ['Wie schnell ist Schall in Luft ungefähr?', 'Rund 343 m pro Sekunde', 'Rund 3.000 km pro Sekunde', 'Rund 30 m pro Sekunde', 'Rund 1 km pro Stunde'],
  ['Welche Spannung hat eine normale Steckdose in Deutschland?', '230 Volt', '110 Volt', '12 Volt', '400 Volt'],
  ['Mit welcher Frequenz arbeitet das Stromnetz in Europa?', '50 Hertz', '60 Hertz', '100 Hertz', '5 Hertz'],
  ['Welche Spannung liefert ein USB-Anschluss standardmäßig?', '5 Volt', '230 Volt', '1,5 Volt', '24 Volt'],
  ['Welche Spannung hat eine normale Autobatterie?', '12 Volt', '230 Volt', '1,5 Volt', '48 Volt'],
  ['Welche Spannung hat eine AA-Batterie (Mignon)?', '1,5 Volt', '9 Volt', '12 Volt', '3,7 Volt'],
  ['Was hilft im Haushalt gut gegen Kalk?', 'Essig oder Zitronensäure', 'Salz', 'Speiseöl', 'Backpulver mit Wasser'],
  ['Wofür steht der FI-Schalter im Sicherungskasten?', 'Schutz vor Stromschlag', 'Schutz vor Wasserschaden', 'Regelung der Heizung', 'Steuerung des WLANs'],
  ['Welche Energieeffizienzklasse ist bei Haushaltsgeräten heute die beste?', 'A', 'A+++', 'G', 'Z'],
  ['Was verbraucht im Haushalt meist am meisten Strom?', 'Kühlen, Waschen & Trocknen', 'Handy-Ladegerät', 'LED-Lampen', 'Wecker'],
  ['Wie lange hält eine LED-Lampe ungefähr?', 'Rund 15.000–25.000 Stunden', 'Rund 100 Stunden', 'Rund 1.000 Stunden', 'Ewig'],
  ['Welches Gas wird in Kühlschränken heute oft als Kältemittel genutzt?', 'Isobutan', 'Helium', 'Sauerstoff', 'Chlor'],
  ['Warum soll man Akkus nicht dauerhaft bei 100 % laden?', 'Das lässt sie schneller altern', 'Sie können dann nicht mehr laden', 'Das ist verboten', 'Sie werden dadurch schwerer'],
  ['Welches Metall leitet Strom am besten?', 'Silber', 'Eisen', 'Blei', 'Zinn'],
  ['Woraus besteht Glas hauptsächlich?', 'Quarzsand', 'Kalk', 'Ton', 'Holz'],
  ['Woraus wird Papier hauptsächlich hergestellt?', 'Holzfasern (Zellstoff)', 'Baumwolle', 'Plastik', 'Stein'],
  ['Was zeigt ein Barometer an?', 'Luftdruck', 'Luftfeuchtigkeit', 'Windstärke', 'Temperatur'],
  ['Wofür benutzt man ein Hygrometer?', 'Luftfeuchtigkeit', 'Luftdruck', 'Stromstärke', 'Lautstärke'],
  ['Wie viele Bits sind ein Byte?', '8', '4', '10', '16'],
  ['Wie viele Megabyte sind ein Gigabyte (dezimal)?', '1.000', '100', '10', '1.000.000'],
  ['Wofür steht das „G“ in „5G“?', 'Generation', 'Gigabit', 'Global', 'Gerät'],
  ['Welches Unternehmen stellt das Betriebssystem iOS her?', 'Apple', 'Google', 'Microsoft', 'Samsung'],
  ['Wie heißt das Betriebssystem der meisten Smartphones weltweit?', 'Android', 'iOS', 'Windows', 'Linux Mint'],
  ['Welcher Planet ist der Erde am nächsten (durchschnittlich am häufigsten)?', 'Merkur', 'Mars', 'Jupiter', 'Saturn'],
  ['Wie lange braucht das Licht von der Sonne zur Erde ungefähr?', 'Rund 8 Minuten', 'Rund 8 Sekunden', 'Rund 8 Stunden', 'Rund 8 Tage'],
  ['In welcher Höhe kreist die ISS ungefähr?', 'Rund 400 km', 'Rund 40 km', 'Rund 4.000 km', 'Rund 36.000 km'],
  ['Wie oft umrundet die ISS die Erde ungefähr pro Tag?', 'Rund 16-mal', 'Einmal', 'Rund 100-mal', 'Rund 3-mal'],
]);

const STAIN = rows(`
Kaugummi auf Kleidung|Einfrieren und abbröseln
Kerzenwachs auf Stoff|Löschpapier drauf und warm bügeln
Grasflecken|Gallseife
Frische Blutflecken|Kaltes Wasser
Fettflecken|Spülmittel
Kugelschreiber auf Stoff|Alkohol bzw. Spiritus
Verkalkter Wasserkocher|Essig oder Zitronensäure aufkochen
Angebrannter Topf|Wasser mit Natron aufkochen
`);
gen('technik', STAIN, r => `Was hilft gut bei: ${r[0]}?`);
const SIGN = rows(`
Rotes Achteck|Stopp – Vorfahrt gewähren mit Anhalten
Rot-weißes Dreieck auf der Spitze|Vorfahrt gewähren
Gelbe Raute mit weißem Rand|Vorfahrtstraße
Roter Kreis mit weißem Innenfeld|Verbot für Fahrzeuge aller Art
Roter Kreis mit weißem Querbalken|Verbot der Einfahrt
Blaues Schild mit weißem „P“|Parken erlaubt
Blaues rundes Schild mit Fahrrad|Radweg
Rotes Dreieck mit Ausrufezeichen|Allgemeine Gefahrstelle
Rotes Dreieck mit springendem Hirsch|Wildwechsel
Blaues Schild mit spielenden Kindern & Haus|Verkehrsberuhigter Bereich
Gelbes Ortsschild|Ortsbeginn – ab hier 50 km/h
Weißes rundes Schild mit schwarzen Schrägstrichen|Ende aller Streckenverbote
Blaues Schild mit Autobahn-Symbol|Beginn der Autobahn
Rundes blaues Schild mit weißem Pfeil|Vorgeschriebene Fahrtrichtung
Rotes Dreieck mit Fußgänger auf Zebrastreifen|Achtung Fußgängerüberweg
`);
gen('technik', SIGN, r => `Was bedeutet dieses Verkehrszeichen: ${r[0]}?`);
gen('technik', SIGN, r => `Wie sieht das Verkehrszeichen aus für: ${r[1]}?`, 0);
const CHAR = rows(`
@|At-Zeichen (Klammeraffe)
#|Raute (Hashtag)
&|Und-Zeichen (Et)
§|Paragraf
~|Tilde
*|Sternchen (Asterisk)
\\|Backslash
‰|Promille
¶|Absatzzeichen
†|Kreuz (gestorben)
©|Copyright
™|Trademark (Marke)
°|Grad
`);
gen('technik', CHAR, r => `Wie heißt das Zeichen „${r[0]}“?`);
gen('technik', CHAR, r => `Welches Zeichen ist das: ${r[1]}?`, 0);
const NATO = rows(`
Alfa|A
Bravo|B
Charlie|C
Delta|D
Echo|E
Foxtrot|F
Golf|G
Hotel|H
India|I
Juliett|J
Kilo|K
Lima|L
Mike|M
November|N
Oscar|O
Papa|P
Quebec|Q
Romeo|R
Sierra|S
Tango|T
Uniform|U
Victor|V
Whiskey|W
X-ray|X
Yankee|Y
Zulu|Z
`);
gen('technik', NATO, r => `Für welchen Buchstaben steht „${r[0]}“ im internationalen Funkalphabet?`);
const DIN = rows(`
Anton|A
Berta|B
Cäsar|C
Dora|D
Emil|E
Friedrich|F
Gustav|G
Heinrich|H
Ida|I
Julius|J
Kaufmann|K
Ludwig|L
Martha|M
Nordpol|N
Otto|O
Paula|P
Quelle|Q
Richard|R
Theodor|T
Ulrich|U
Viktor|V
Wilhelm|W
Xanthippe|X
Ypsilon|Y
Zacharias|Z
`);
gen('technik', DIN, r => `Für welchen Buchstaben steht „${r[0]}“ in der klassischen deutschen Buchstabiertafel?`);
add('technik', [
  ['Wie schnell darf man in Deutschland innerorts (ohne Schild) fahren?', '50 km/h', '30 km/h', '60 km/h', '70 km/h'],
  ['Wie schnell darf ein Pkw außerorts (Landstraße, ohne Schild) fahren?', '100 km/h', '80 km/h', '120 km/h', '130 km/h'],
  ['Wie hoch ist die Richtgeschwindigkeit auf deutschen Autobahnen?', '130 km/h', '120 km/h', '150 km/h', '100 km/h'],
  ['Ab wie viel Promille begeht man in Deutschland eine Ordnungswidrigkeit am Steuer?', '0,5 Promille', '0,8 Promille', '1,1 Promille', '0,3 Promille'],
  ['Wie viel Promille dürfen Fahranfänger in der Probezeit haben?', '0,0 Promille', '0,3 Promille', '0,5 Promille', '0,8 Promille'],
  ['Ab wie vielen Punkten in Flensburg ist der Führerschein weg?', '8', '5', '10', '18'],
  ['Wie tief muss das Reifenprofil gesetzlich mindestens sein?', '1,6 mm', '0,5 mm', '3 mm', '5 mm'],
  ['Wie oft muss ein normaler Pkw zur Hauptuntersuchung (TÜV)?', 'Alle 2 Jahre', 'Jedes Jahr', 'Alle 5 Jahre', 'Nie'],
  ['Wann muss ein Neuwagen zum ersten Mal zur Hauptuntersuchung?', 'Nach 3 Jahren', 'Nach 1 Jahr', 'Nach 5 Jahren', 'Nach 10 Jahren'],
  ['Ab welchem Alter darf man begleitet Auto fahren (BF17)?', '17', '16', '15', '18'],
  ['Wie bildet man auf der Autobahn eine Rettungsgasse bei zwei Spuren?', 'Links ganz links, rechts nach rechts', 'Alle fahren nach rechts', 'Alle fahren nach links', 'Mittig anhalten'],
  ['Welche Töpfe funktionieren auf einem Induktionsherd?', 'Töpfe mit magnetischem Boden', 'Nur Glastöpfe', 'Nur Kupfertöpfe', 'Alle Töpfe'],
  ['Was bringt die Mikrowelle zum Schwingen, um Essen zu erhitzen?', 'Wassermoleküle', 'Salzkristalle', 'Fettzellen', 'Luft'],
  ['Wie viel niedriger stellt man den Ofen bei Umluft statt Ober-/Unterhitze?', 'Rund 20 °C', 'Rund 100 °C', 'Gar nicht', 'Rund 5 °C'],
  ['Warum kocht ein Schnellkochtopf schneller?', 'Höherer Druck erhöht die Siedetemperatur', 'Er hat mehr Watt', 'Er ist dünner', 'Er nutzt Mikrowellen'],
  ['Welche Temperatur sollte ein Kühlschrank ungefähr haben?', 'Rund 4–7 °C', 'Rund −5 °C', 'Rund 12 °C', 'Rund 20 °C'],
  ['Welche Temperatur sollte ein Gefrierschrank haben?', '−18 °C', '0 °C', '−5 °C', '−40 °C'],
  ['Wo ist es im Kühlschrank meist am kältesten?', 'Unten über dem Gemüsefach', 'Ganz oben', 'In der Tür', 'Im Gemüsefach'],
]);

})();
