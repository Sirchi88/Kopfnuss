// KOPFNUSS – Paket 6: Trash-TV
(() => {
const { gen, rows } = window.KN_GEN;
const Q = window.QUESTIONS;
const add = (cat, arr) => { Q.mc[cat] = (Q.mc[cat] || []).concat(arr); };

const ORIG = rows(`
Big Brother|Niederlande
Bauer sucht Frau|Großbritannien
The Masked Singer|Südkorea
Love Island|Großbritannien
Der Bachelor|USA
Ich bin ein Star – Holt mich hier raus!|Großbritannien
Wer wird Millionär?|Großbritannien
The Voice|Niederlande
Germany's Next Topmodel|USA
Deutschland sucht den Superstar|Großbritannien
Das Supertalent|Großbritannien
Die Höhle der Löwen|Japan
Frauentausch|Großbritannien
First Dates|Großbritannien
Naked Attraction|Großbritannien
Temptation Island|USA
Hochzeit auf den ersten Blick|Dänemark
Ninja Warrior|Japan
Das perfekte Dinner|Großbritannien
Sing meinen Song|Niederlande
Schlag den Raab|Deutschland
Shopping Queen|Deutschland
Die Geissens|Deutschland
Kitchen Impossible|Deutschland
Gefragt – Gejagt|Großbritannien
`);
gen('trash', ORIG, r => `Aus welchem Land stammt das Original-Format von „${r[0]}“?`);

const START = rows(`
Big Brother|2000
Wer wird Millionär?|1999
Deutschland sucht den Superstar|2002
Ich bin ein Star – Holt mich hier raus!|2004
Germany's Next Topmodel|2006
Let's Dance|2006
Bauer sucht Frau|2005
Der Bachelor|2003
Das Supertalent|2007
Die Höhle der Löwen|2014
The Masked Singer|2019
Love Island|2017
Das Sommerhaus der Stars|2016
Das perfekte Dinner|2006
Shopping Queen|2012
Promi Big Brother|2013
Bares für Rares|2013
Die Geissens|2011
Berlin – Tag & Nacht|2011
Köln 50667|2013
Frauentausch|2003
Sing meinen Song|2014
Ninja Warrior Germany|2016
Kampf der Realitystars|2019
Temptation Island|2019
`);
gen('trash', START, r => `In welchem Jahr startete „${r[0]}“ im deutschen Fernsehen?`);

const BACH = rows(`
2012|Paul Janke
2013|Jan Kralitschka
2014|Christian Tews
2015|Oliver Sanne
2016|Leonard Freier
2017|Sebastian Pannek
2018|Daniel Völz
2019|Andrej Mangold
2020|Sebastian Preuss
2021|Niko Griesert
2022|Dominik Stuckmann
2023|David Jackson
`);
gen('trash', BACH, r => `Wer war ${r[0]} „Der Bachelor“ bei RTL?`);
gen('trash', BACH, r => `In welchem Jahr verteilte ${r[1]} als Bachelor die Rosen?`, 0);
const BETTE = rows(`
2004|Monica Ivancan
2014|Anna Hofbauer
2015|Alisa Persch
2017|Jessica Paszka
2018|Nadine Klein
2019|Gerda Lewis
2020|Melissa Damilia
2021|Maxime Herbord
2022|Sharon Battiste
2023|Jennifer Saro
`);
gen('trash', BETTE, r => `Wer war ${r[0]} „Die Bachelorette“?`);
gen('trash', BETTE, r => `In welchem Jahr war ${r[1]} „Die Bachelorette“?`, 0);
const PBB = rows(`
2013|Jenny Elvers
2014|Aaron Troschke
2015|David Odonkor
2016|Ben Tewaag
2017|Jens Hilbert
2018|Silvia Wollny
2019|Janine Pink
2020|Werner Hansch
2021|Paulina Ljubas
2022|Jasmin Herren
2023|Yeliz Koc
`);
gen('trash', PBB, r => `Wer gewann ${r[0]} „Promi Big Brother“?`);
gen('trash', PBB, r => `In welchem Jahr gewann ${r[1]} „Promi Big Brother“?`, 0);

const KNOWN = rows(`
Robert Geiss|Die Geissens
Silvia Wollny|Die Wollnys
Gina-Lisa Lohfink|Germany's Next Topmodel
Sarah Engelbrecht (Lombardi)|Deutschland sucht den Superstar
Menowin Fröhlich|Deutschland sucht den Superstar
Daniel Küblböck|Deutschland sucht den Superstar
Zlatko Trpkovski|Big Brother
Elena Miras|Love Island
Paul Janke|Der Bachelor
Detlef D! Soost|Popstars
No Angels|Popstars
Bro'Sis|Popstars
Monrose|Popstars
Joachim Llambi|Let's Dance
Motsi Mabuse|Let's Dance
Jorge González|Let's Dance
Frank Rosin|Rosins Restaurants
Peter Zwegat|Raus aus den Schulden
Katharina Saalfrank|Die Super Nanny
Tine Wittler|Einsatz in 4 Wänden
Vera Int-Veen|Schwiegertochter gesucht
Dr. Bob|Ich bin ein Star – Holt mich hier raus!
Sonja Zietlow|Ich bin ein Star – Holt mich hier raus!
Barbara Salesch|Richterin Barbara Salesch
Alexander Hold|Richter Alexander Hold
Martin Rütter|Der Hundeprofi
Kai Pflaume|Wer weiß denn sowas?
Jan Böhmermann|ZDF Magazin Royale
Oliver Welke|heute-show
Olli Dittrich|Dittsche
Ina Müller|Inas Nacht
Michael Bully Herbig|LOL: Last One Laughing
Ruth Moschner|The Masked Singer
Bruce Darnell|Germany's Next Topmodel
Wolfgang Bahro (als Jo Gerner)|Gute Zeiten, schlechte Zeiten
Marie-Luise Marjan (als Mutter Beimer)|Lindenstraße
`);
gen('trash', KNOWN, r => `Durch welche Sendung wurde ${r[0]} vor allem bekannt?`);

const SENDER = rows(`
Schwiegertochter gesucht|RTL
Die Super Nanny|RTL
Raus aus den Schulden|RTL
Einsatz in 4 Wänden|RTL
Explosiv|RTL
Punkt 12|RTL
Unter uns|RTL
Gute Zeiten, schlechte Zeiten|RTL
Alles was zählt|RTL
Rosins Restaurants|kabel eins
Mein Lokal, Dein Lokal|kabel eins
Abenteuer Leben|kabel eins
Die Kochprofis|RTL ZWEI
Hartz Rot Gold|RTL ZWEI
Armes Deutschland|RTL ZWEI
Teenager werden Mütter|RTL ZWEI
Die Schnäppchenhäuser|RTL ZWEI
Galileo|ProSieben
taff|ProSieben
Wer stiehlt mir die Show?|ProSieben
Die Alm|ProSieben
Sat.1-Frühstücksfernsehen|Sat.1
K11 – Kommissare im Einsatz|Sat.1
Auf Streife|Sat.1
Das große Promibacken|Sat.1
Mieten, Kaufen, Wohnen|VOX
Zwischen Tüll und Tränen|VOX
Ab ins Beet!|VOX
Der Hundeprofi|VOX
Prominent!|VOX
Sturm der Liebe|Das Erste
In aller Freundschaft|Das Erste
Rote Rosen|Das Erste
Wer weiß denn sowas?|Das Erste
Gefragt – Gejagt|Das Erste
Verbotene Liebe|Das Erste
Der Bergdoktor|ZDF
Die Bergretter|ZDF
Aktenzeichen XY … ungelöst|ZDF
Fernsehgarten|ZDF
`);
gen('trash', SENDER, r => `Auf welchem Sender läuft bzw. lief „${r[0]}“?`);

const FORMAT = rows(`
Promis kochen gegen einen Profikoch|Grill den Henssler
Promis wohnen zusammen in einem Container|Promi Big Brother
Paare werden getrennt und mit Singles in Versuchung geführt|Temptation Island
Fremde heiraten sich beim ersten Treffen|Hochzeit auf den ersten Blick
Singles dürfen nicht knutschen, sonst wird Preisgeld abgezogen|Too Hot to Handle
Singles suchen per Algorithmus ihr „Perfect Match“|Are You The One?
Ein Koch muss Gerichte in fremden Küchen nachkochen|Kitchen Impossible
Kandidaten bezwingen einen Hindernis-Parcours|Ninja Warrior Germany
Musiker singen die Lieder der jeweils anderen|Sing meinen Song
Joko & Klaas spielen um die eigene Show|Wer stiehlt mir die Show?
Kandidaten spielen gegen einen „Jäger“|Gefragt – Gejagt
Brautkleid-Suche im Brautmodengeschäft|Zwischen Tüll und Tränen
Ein Schuldnerberater hilft verschuldeten Familien|Raus aus den Schulden
Eine Pädagogin hilft überforderten Eltern|Die Super Nanny
Mütter suchen eine Partnerin für ihren Sohn|Schwiegertochter gesucht
Ein Sternekoch rettet kriselnde Restaurants|Rosins Restaurants
Gastronomen besuchen und bewerten sich gegenseitig|Mein Lokal, Dein Lokal
Hobbybäcker backen um die Wette|Das große Backen
Realitystars kämpfen in Thailand um Geld|Kampf der Realitystars
Promis leben auf einer Berghütte ohne Komfort|Die Alm
Ex-Paare treffen sich in einer Villa am Strand|Ex on the Beach
Blind Date in einem Restaurant|First Dates
Ein Hundetrainer hilft Hundehaltern|Der Hundeprofi
Ein Garten wird umgestaltet|Ab ins Beet!
Makler zeigen Wohnungen zur Auswahl|Mieten, Kaufen, Wohnen
Großfamilie mit vielen Kindern im Alltag|Die Wollnys
Millionärsfamilie zwischen Monaco und Saint-Tropez|Die Geissens
Laiendarsteller-Soap in Berlin|Berlin – Tag & Nacht
Laiendarsteller-Soap in Köln|Köln 50667
Gerichtsshow mit Laiendarstellern|Richterin Barbara Salesch
Promis werden verkleidet und lassen sich nicht anmerken, wer sie sind|The Masked Singer
Comedians dürfen sich gegenseitig nicht zum Lachen bringen|LOL: Last One Laughing
`);
gen('trash', FORMAT, r => `Welche Show ist gemeint? ${r[0]}.`);

const COUPLE = rows(`
Heidi Klum|Tom Kaulitz
Helene Fischer|Thomas Seitel
Robert Geiss|Carmen Geiss
Daniela Katzenberger|Lucas Cordalis
Laura Müller|Michael Wendler
Ann-Kathrin Götze|Mario Götze
Lena Gercke|Dustin Schöne
Verona Pooth|Franjo Pooth
Boris Becker|Lilly Becker
Sarah Engelbrecht|Pietro Lombardi
Sylvie Meis|Rafael van der Vaart
Cathy Hummels|Mats Hummels
`);
gen('trash', COUPLE, r => `Mit wem war bzw. ist ${r[0]} verheiratet?`);

const HOST = rows(`
Frank Elstner|Erfinder von „Wetten, dass..?“
Kai Pflaume|Wer weiß denn sowas?
Jan Böhmermann|ZDF Magazin Royale
Oliver Welke|heute-show
Joko & Klaas|Circus HalliGalli
Michael Bully Herbig|LOL: Last One Laughing
Carmen Nebel|Willkommen bei Carmen Nebel
Hape Kerkeling|Horst Schlämmer (Kunstfigur)
Ina Müller|Inas Nacht
Barbara Salesch|Richterin Barbara Salesch
Andrea Kiewel|ZDF-Fernsehgarten
Daniel Hartwich|Let's Dance
Matthias Opdenhövel|The Masked Singer
Sonja Zietlow|Dschungelcamp
Inka Bause|Bauer sucht Frau
Günther Jauch|Wer wird Millionär?
Steffen Henssler|Grill den Henssler
`);
gen('trash', HOST, r => `Wofür ist ${r[0]} im Fernsehen bekannt?`);

add('trash', [
  ['Wo wird das Dschungelcamp gedreht?', 'Australien', 'Südafrika', 'Brasilien', 'Thailand'],
  ['Welchen Satz sagt man im Dschungelcamp, um freiwillig auszusteigen?', '„Ich bin ein Star – Holt mich hier raus!“', '„Ich will nach Hause!“', '„Exit, bitte!“', '„Game over!“'],
  ['Wie heißt der legendäre Sanitäter des Dschungelcamps?', 'Dr. Bob', 'Dr. Ben', 'Dr. Bill', 'Dr. Bert'],
  ['Was bekommt der Sieger bzw. die Siegerin im Dschungelcamp?', 'Die Dschungelkrone', 'Einen goldenen Kaktus', 'Eine Rose', 'Ein Krokodil'],
  ['Wie heißen die Aufgaben, bei denen Kandidaten im Dschungelcamp Essen erspielen?', 'Dschungelprüfungen', 'Buschtests', 'Krabbelchallenges', 'Dschungelduelle'],
  ['Wer gewann die allererste Staffel „Big Brother“ in Deutschland (2000)?', 'John Milz', 'Zlatko Trpkovski', 'Jürgen Milski', 'Alida Kurras'],
  ['Mit welcher Frage wurde Zlatko bei „Big Brother“ berühmt?', '„Wer ist Shakespeare?“', '„Wo ist der Kühlschrank?“', '„Was ist ein Container?“', '„Wann gibt es Essen?“'],
  ['Mit welchem Song wurden Zlatko & Jürgen 2000 bekannt?', '„Großer Bruder“', '„Ich will Spaß“', '„Container-Party“', '„Hey Big Brother“'],
  ['Welchen Spruch machte Bruce Darnell bei GNTM berühmt?', '„Drama, Baby!“', '„Mega, Baby!“', '„Walk it, Baby!“', '„Fashion, Baby!“'],
  ['Mit welcher Band wurde Dieter Bohlen in den 80ern berühmt?', 'Modern Talking', 'Blue System', 'Alphaville', 'Sandra'],
  ['Wer war Dieter Bohlens Partner bei Modern Talking?', 'Thomas Anders', 'Nino de Angelo', 'Chris Norman', 'Drafi Deutscher'],
  ['Welches Instrument spielte Michael Hirte, der 2008 „Das Supertalent“ gewann?', 'Mundharmonika', 'Akkordeon', 'Geige', 'Trompete'],
  ['Wer gewann 2009 „Das Supertalent“?', 'Yvo Antoni & Hündin Primadonna', 'Michael Hirte', 'Leo Rojas', 'Freddy Sahin-Scholl'],
  ['Was spielte Leo Rojas, der 2011 „Das Supertalent“ gewann?', 'Panflöte', 'Gitarre', 'Klavier', 'Schlagzeug'],
  ['Welche Maske trug Max Mutzke, als er 2019 „The Masked Singer“ gewann?', 'Astronaut', 'Monster', 'Engel', 'Pudel'],
  ['Was bekommen die Kandidatinnen beim „Bachelor“, wenn sie weiterkommen?', 'Eine Rose', 'Einen Ring', 'Eine Kette', 'Einen Schlüssel'],
  ['Wie heißt die Abschlussfrage bei „Bauer sucht Frau“ meist sinngemäß?', 'Ob die Hofdame bleiben darf', 'Ob der Bauer Milch gibt', 'Ob es Schnee gibt', 'Ob der Traktor fährt'],
  ['Wie viel Budget haben Kandidatinnen bei „Shopping Queen“ klassisch?', '500 Euro', '100 Euro', '1.000 Euro', '5.000 Euro'],
  ['Wie viele Punkte kann man beim „perfekten Dinner“ pro Abend maximal vergeben?', '10', '5', '12', '100'],
  ['Wer spielt in „Gute Zeiten, schlechte Zeiten“ seit Jahrzehnten Jo Gerner?', 'Wolfgang Bahro', 'Frank-Thomas Mende', 'Jörn Schlönvoigt', 'Felix von Jascheroff'],
  ['Wie viele Kinder haben Silvia Wollny & Familie ungefähr?', '11', '3', '6', '20'],
  ['Wo leben die Geissens überwiegend?', 'Monaco & Saint-Tropez', 'Berlin & Hamburg', 'Mallorca & Ibiza', 'Dubai & Miami'],
  ['Welchen Satz rufen Carmen und Robert Geiss gern?', '„Roooobert!“', '„Caaaarmen!“', '„Monaaaco!“', '„Geiiiil!“'],
  ['Wer ist die Mutter von Daniela Katzenberger?', 'Iris Klein', 'Silvia Wollny', 'Carmen Geiss', 'Jenny Elvers'],
  ['Wie heißt die Schwester von Daniela Katzenberger, die Dschungelkönigin wurde?', 'Jenny Frankhauser', 'Gina-Lisa Lohfink', 'Evelyn Burdecki', 'Melanie Müller'],
  ['Wie heißen die Zwillinge von Tokio Hotel?', 'Bill & Tom Kaulitz', 'Jan & Jon Kaulitz', 'Ben & Tim Kaulitz', 'Max & Moritz Kaulitz'],
  ["Wer gilt seit Jahren als strengster Juror bei „Let's Dance“?", 'Joachim Llambi', 'Dieter Bohlen', 'Bruce Darnell', 'Detlef D! Soost'],
  ['Wie viele Kandidaten ziehen normalerweise ins Dschungelcamp?', 'Rund 12', 'Rund 4', 'Rund 30', 'Rund 50'],
  ['Wer moderiert „Die Höhle der Löwen“?', 'Niemand – es gibt keinen Moderator', 'Günther Jauch', 'Barbara Schöneberger', 'Steffen Henssler'],
  ['Welcher „Löwe“ ist für Lebensmittel- und Handelsdeals bekannt (u. a. Lidl/Rewe-Kontakte)?', 'Ralf Dümmel', 'Frank Thelen', 'Carsten Maschmeyer', 'Nils Glagau'],
]);

/* ---- Ergänzung: Klatsch, Quiz-Legenden, ESC ---- */
const COUPLE2 = rows(`
Brad Pitt (früher)|Angelina Jolie
Beyoncé|Jay-Z
Victoria Beckham|David Beckham
Blake Lively|Ryan Reynolds
Taylor Swift (Partner seit 2023)|Travis Kelce
Justin Bieber|Hailey Bieber
Priyanka Chopra|Nick Jonas
Gisele Bündchen (früher)|Tom Brady
Johnny Depp (früher)|Amber Heard
Jennifer Lopez (zuletzt)|Ben Affleck
Shakira (früher)|Gerard Piqué
Pamela Anderson (früher)|Tommy Lee
Britney Spears (früher)|Kevin Federline
Kim Kardashian (früher)|Kanye West
Helene Fischer (früher)|Florian Silbereisen
Prinz William|Kate (Catherine)
Prinz Harry|Meghan Markle
König Charles III.|Camilla
Fürst Albert II.|Charlène
`);
gen('trash', COUPLE2, r => `Wer ist bzw. war die Partnerin oder der Partner von ${r[0]}?`);

add('trash', [
  ['In welcher Stadt starb Prinzessin Diana 1997?', 'Paris', 'London', 'Rom', 'Monaco'],
  ['Wie heißt die Netflix-Serie über das Leben von Queen Elizabeth II.?', 'The Crown', 'The Queen', 'Royal Life', 'Buckingham'],
  ['Wie heißt Prinz Harrys Autobiografie auf Deutsch?', 'Reserve', 'Ersatz', 'Der Zweite', 'Spare Me'],
  ['Wie heißt die Londoner Residenz der britischen Royals?', 'Buckingham Palace', 'Windsor Tower', 'Kensington Hall', 'Westminster House'],
  ['Wie heißt das schottische Sommerschloss der Royals?', 'Balmoral', 'Edinburgh Palace', 'Highland Court', 'Glamis Hall'],
  ['In welchem Jahr heirateten William und Kate?', '2011', '2008', '2014', '2018'],
  ['In welchem Jahr heirateten Harry und Meghan?', '2018', '2011', '2015', '2020'],
  ['In welchem Jahr starb Queen Elizabeth II.?', '2022', '2019', '2020', '2023'],
  ['Wie heißt der älteste Sohn von William und Kate?', 'George', 'Louis', 'Archie', 'Henry'],
  ['Wie heißt die Tochter von William und Kate?', 'Charlotte', 'Lilibet', 'Beatrice', 'Diana'],
  ['Aus welchem Land stammt Meghan Markle?', 'USA', 'Kanada', 'Australien', 'Großbritannien'],
  ['Welche Hollywood-Schauspielerin wurde Fürstin von Monaco?', 'Grace Kelly', 'Audrey Hepburn', 'Marilyn Monroe', 'Ingrid Bergman'],
  ['Wer ist seit 2024 König von Dänemark?', 'Frederik X.', 'Haakon', 'Carl Gustaf', 'Willem-Alexander'],
  ['Wer ist König der Niederlande?', 'Willem-Alexander', 'Philippe', 'Felipe VI.', 'Harald V.'],
  ['Wer ist König von Spanien?', 'Felipe VI.', 'Juan Carlos II.', 'Carlos III.', 'Philippe'],
  ['Wie heißt die schwedische Kronprinzessin?', 'Victoria', 'Madeleine', 'Mary', 'Estelle'],
  ['Wie heißt die Mutter der Kardashian-Schwestern?', 'Kris Jenner', 'Kylie Jenner', 'Kendall Jenner', 'Khloé Jenner'],
  ['Wie hieß die Reality-Show der Kardashians ursprünglich?', 'Keeping Up with the Kardashians', 'The Kardashian Life', 'Kardashian Island', 'Kim & Co.'],
  ['Wie heißt Kylie Jenners Kosmetikmarke?', 'Kylie Cosmetics', 'Kylie Glow', 'Jenner Beauty', 'Lip Kit Co.'],
  ['Wie heißt Kim Kardashians Shapewear-Marke?', 'Skims', 'Kimfit', 'Shapes', 'K-Body'],
  ['Mit wem drehte Paris Hilton „The Simple Life“?', 'Nicole Richie', 'Kim Kardashian', 'Lindsay Lohan', 'Britney Spears'],
  ['Wie heißt Heidi Klums älteste Tochter, die ebenfalls modelt?', 'Leni', 'Lou', 'Lena', 'Lilly'],
  ['Wie heißt die älteste Tochter von Beyoncé und Jay-Z?', 'Blue Ivy', 'North', 'Apple', 'Harper'],
  ['Wie heißt die älteste Tochter von Kim Kardashian und Kanye West?', 'North', 'Blue Ivy', 'Stormi', 'Paris'],
  ['Wie heißt die Tochter von Gwyneth Paltrow?', 'Apple', 'Peach', 'Cherry', 'Berry'],
  ['Wie heißt die Tochter von David und Victoria Beckham?', 'Harper', 'Blue', 'North', 'Romy'],
  ['Wie heißt der älteste Sohn der Beckhams?', 'Brooklyn', 'Romeo', 'Cruz', 'George'],
  ['Was ist der „Zonk“ in der Show „Geh aufs Ganze!“?', 'Der Trostpreis bzw. die Niete', 'Der Hauptgewinn', 'Der Moderator', 'Die Schlussrunde'],
  ['Wie hieß der Raum, in dem „Big Brother“-Bewohner allein mit dem großen Bruder sprachen?', 'Sprechzimmer', 'Beichtkammer', 'Funkraum', 'Kontrollraum'],
  ['Wie heißt das Verfahren, mit dem „Big Brother“-Bewohner Mitbewohner zur Abwahl vorschlagen?', 'Nominierung', 'Exekution', 'Abstimmung im Pool', 'Rauswurf-Runde'],
  ['Wie nannte man das Gerät mit Sound-Knöpfen bei „TV total“?', 'Nippelboard', 'Raab-Board', 'Klingelkasten', 'Gagbox'],
  ['Wie nannte man Michael Wendler meist nur?', 'Der Wendler', 'Der Michi', 'Der Schlager-Mike', 'Der Wendi'],
]);

const QUIZ = rows(`
Gefragt – Gejagt|Alexander Bommes
Quizduell|Jörg Pilawa
Der große Preis|Wim Thoelke
Glücksrad|Frederic Meisner
Geh aufs Ganze!|Jörg Draeger
Am laufenden Band|Rudi Carrell
Dalli Dalli|Hans Rosenthal
Der Preis ist heiß|Harry Wijnvoord
Familien-Duell|Werner Schulze-Erdel
Ruck Zuck|Jochen Bendel
Traumhochzeit|Linda de Mol
Die 100.000-Mark-Show|Ulla Kock am Brink
Pleiten, Pech und Pannen|Max Schautzer
Genial daneben|Hugo Egon Balder
7 Tage, 7 Köpfe|Jochen Busse
Verstehen Sie Spaß? (Erfinder)|Kurt Felix
Herzblatt (erster Moderator)|Rudi Carrell
`);
gen('trash', QUIZ, r => `Wer moderierte „${r[0]}“?`);
gen('trash', QUIZ.filter(r => !['Rudi Carrell', 'Hugo Egon Balder'].includes(r[1])), r => `Mit welcher Show verbindet man ${r[1]}?`, 0);

const NICK = rows(`
Posh Spice|Victoria Beckham
Baby Spice|Emma Bunton
Scary Spice|Mel B
Sporty Spice|Mel C
Ginger Spice|Geri Halliwell
Pop-Titan|Dieter Bohlen
Die Katze|Daniela Katzenberger
Mr. Bean|Rowan Atkinson
Brangelina|Brad Pitt & Angelina Jolie
Bennifer|Ben Affleck & Jennifer Lopez
Kimye|Kim Kardashian & Kanye West
Prinz Marcus|Marcus von Anhalt
`);
gen('trash', NICK, r => `Wer steckt hinter dem Spitznamen „${r[0]}“?`);
gen('trash', NICK.slice(0, 5), r => `Welcher Spitzname gehörte bei den Spice Girls zu ${r[1]}?`, 0);

const ESCDE = rows(`
Satellite|Lena|2010
Ein bisschen Frieden|Nicole|1982
Wadde hadde dudde da?|Stefan Raab|2000
Guildo hat euch lieb!|Guildo Horn|1998
You Let Me Walk Alone|Michael Schulte|2018
Ghost|Jamie-Lee|2016
Black Smoke|Ann Sophie|2015
Blood & Glitter|Lord of the Lost|2023
Always on the Run|Isaak|2024
Baller|Abor & Tynna|2025
Standing Still|Roman Lob|2012
Glorious|Cascada|2013
Is It Right|Elaiza|2014
Perfect Life|Levina|2017
Sister|S!sters|2019
I Don't Feel Hate|Jendrik|2021
Rockstars|Malik Harris|2022
No No Never|Texas Lightning|2006
Frauen regier'n die Welt|Roger Cicero|2007
Disappear|No Angels|2008
Can't Wait Until Tonight|Max Mutzke|2004
Run & Hide|Gracia|2005
Let's Get Happy|Lou|2003
Wer Liebe lebt|Michelle|2001
`);
gen('trash', ESCDE, r => `Wer trat mit „${r[0]}“ für Deutschland beim ESC an?`, 1);
gen('trash', ESCDE, r => `Wer vertrat Deutschland beim ESC ${r[2]}?`, 1);


gen('trash', ESCDE, r => `Mit welchem Song trat Deutschland ${r[2]} beim ESC an?`, 0);
const TALK = rows(`
Arabella|ProSieben
Bärbel Schäfer|RTL
Hans Meiser|RTL
Ilona Christen|RTL
Britt – Der Talk um eins|Sat.1
Vera am Mittag|Sat.1
Andreas Türck|ProSieben
Die Oliver Geissen Show|RTL
Sonja|Sat.1
Birte Karalus|RTL
Peter Imhof|Sat.1
Fliege|Das Erste
Kerner|ZDF
Nur die Liebe zählt|Sat.1
`);
gen('trash', TALK, r => `Auf welchem Sender lief die Nachmittags- bzw. Talkshow „${r[0]}“?`);
const SOAP = rows(`
Gute Zeiten, schlechte Zeiten|Berlin
Unter uns|Köln
Alles was zählt|Essen
Verbotene Liebe|Düsseldorf
Marienhof|München
Rote Rosen|Lüneburg
In aller Freundschaft|Leipzig
Der Bergdoktor|Tirol
Hubert ohne Staller|Wolfratshausen
Die Rosenheim-Cops|Rosenheim
Großstadtrevier|Hamburg
Morden im Norden|Lübeck
Sturm der Liebe|Bayern (Fürstenhof)
Die Bergretter|Steiermark
`);
gen('trash', SOAP, r => `Wo spielt die Serie „${r[0]}“?`);
const FORMAT2 = rows(`
Käufer ergattern Häuser für kleines Geld|Die Schnäppchenhäuser
Mädchen werden schon als Teenager Mütter|Teenager werden Mütter
Gescriptete Polizei-Einsätze|Auf Streife
Kommissare lösen gescriptete Kriminalfälle|K11 – Kommissare im Einsatz
Profiköche retten Restaurants im Team|Die Kochprofis
Promis tanzen auf Schlittschuhen|Dancing on Ice
Stand-up-Comedy im Waschsalon|Nightwash
`);
gen('trash', FORMAT2, r => `Welche Show ist gemeint? ${r[0]}.`);


add('trash', [
  ['Mit welchem Song wurde Michael Wendler bekannt?', '„Sie liebt den DJ“', '„Atemlos“', '„Layla“', '„Hulapalu“'],
  ['Welcher Modedesigner aus Potsdam saß bei GNTM in der Jury?', 'Wolfgang Joop', 'Karl Lagerfeld', 'Guido Maria Kretschmer', 'Harald Glööckler'],
  ['Wer übernahm 2012 „Wetten, dass..?“ von Thomas Gottschalk?', 'Markus Lanz', 'Michelle Hunziker', 'Johannes B. Kerner', 'Kai Pflaume'],
  ['Wer moderierte 2000 die erste Staffel „Big Brother“?', 'Percy Hoven', 'Oliver Geissen', 'Stefan Raab', 'Elton'],
  ['Wo stand der „Big Brother“-Container der ersten Staffel?', 'In Hürth bei Köln', 'In Berlin', 'In Hamburg', 'In München'],
  ['Was eröffnete Daniela Katzenberger auf Mallorca?', 'Ein Café', 'Einen Nachtclub', 'Ein Nagelstudio', 'Eine Strandbar'],
  ['Wie hoch ist der Hauptgewinn bei „Wer wird Millionär?“', '1 Million Euro', '500.000 Euro', '2 Millionen Euro', '100.000 Euro'],
  ['Wie viele Joker gab es bei „Wer wird Millionär?“ klassisch?', '3', '1', '5', '10'],
  ['Wer moderierte 2006 die erste Staffel „Let’s Dance“ zusammen mit Nazan Eckes?', 'Hape Kerkeling', 'Daniel Hartwich', 'Oliver Geissen', 'Stefan Raab'],
  ['Wie lange dauert eine Staffel Dschungelcamp ungefähr?', 'Rund 2 Wochen', 'Rund 2 Tage', 'Rund 2 Monate', 'Rund ein halbes Jahr'],
  ['Wie heißt Heidi Klums Ehemann, der Gitarrist bei Tokio Hotel ist?', 'Tom Kaulitz', 'Bill Kaulitz', 'Georg Listing', 'Gustav Schäfer'],
  ['Wie heißt der Nachname von Carmen und Robert?', 'Geiss', 'Wollny', 'Katzenberger', 'Pocher'],
]);

})();
