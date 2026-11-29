// KOPFNUSS – Paket 14: 🎬 Film & Musik (in der Kategorie „Film, Musik & Stars“)
(() => {
const { gen, rows } = window.KN_GEN;
const Q = window.QUESTIONS;
const add = (cat, arr) => { Q.mc[cat] = (Q.mc[cat] || []).concat(arr); };
const C = 'social';

const STAR = rows(`
Inception|Leonardo DiCaprio
The Revenant|Leonardo DiCaprio
Catch Me If You Can|Leonardo DiCaprio
Shutter Island|Leonardo DiCaprio
Der Pianist|Adrien Brody
Cast Away – Verschollen|Tom Hanks
Philadelphia|Tom Hanks
The Green Mile|Tom Hanks
Good Will Hunting|Matt Damon
Der Marsianer|Matt Damon
Ocean's Eleven (2001)|George Clooney
Gravity|Sandra Bullock
Miss Undercover|Sandra Bullock
Notting Hill (Buchhändler William)|Hugh Grant
Jerry Maguire|Tom Cruise
Die Reifeprüfung|Dustin Hoffman
American Psycho|Christian Bale
Her|Joaquin Phoenix
Walk the Line|Joaquin Phoenix
A Beautiful Mind|Russell Crowe
The Greatest Showman|Hugh Jackman
Léon – Der Profi|Jean Reno
Das fünfte Element|Bruce Willis
Django Unchained|Jamie Foxx
Ray|Jamie Foxx
Das Streben nach Glück|Will Smith
I Am Legend|Will Smith
Hitch – Der Date Doktor|Will Smith
Mrs. Doubtfire|Robin Williams
Der Club der toten Dichter|Robin Williams
Jumanji (1995)|Robin Williams
Ace Ventura|Jim Carrey
Die Maske|Jim Carrey
Die Truman Show|Jim Carrey
Der Grinch (2000)|Jim Carrey
Bruce Allmächtig|Jim Carrey
Johnny English|Rowan Atkinson
Borat|Sacha Baron Cohen
Zoolander|Ben Stiller
Nachts im Museum|Ben Stiller
Iron Man|Robert Downey Jr.
Sherlock Holmes (2009)|Robert Downey Jr.
Spider-Man (2002)|Tobey Maguire
Spider-Man: No Way Home|Tom Holland
Doctor Strange|Benedict Cumberbatch
Black Panther|Chadwick Boseman
Wonder Woman|Gal Gadot
Aquaman|Jason Momoa
Superman (1978)|Christopher Reeve
Man of Steel|Henry Cavill
The Batman (2022)|Robert Pattinson
Batman (1989)|Michael Keaton
Beetlejuice|Michael Keaton
Zurück in die Zukunft|Michael J. Fox
Und täglich grüßt das Murmeltier|Bill Murray
Lucy|Scarlett Johansson
American Sniper|Bradley Cooper
Out of Africa|Meryl Streep
Die Eiserne Lady|Meryl Streep
Schindlers Liste (Oskar Schindler)|Liam Neeson
Avatar (2009)|Sam Worthington
Interstellar|Matthew McConaughey
Dallas Buyers Club|Matthew McConaughey
Das Boot (Kapitän)|Jürgen Prochnow
Lola rennt|Franka Potente
Good Bye, Lenin!|Daniel Brühl
Der Schuh des Manitu (Abahachi)|Michael Bully Herbig
Keinohrhasen|Til Schweiger
Honig im Kopf (Opa Amandus)|Dieter Hallervorden
Fack ju Göhte|Elyas M'Barek
Der Untergang (Hitler)|Bruno Ganz
Das Leben der Anderen|Ulrich Mühe
Otto – Der Film|Otto Waalkes
Manta Manta|Til Schweiger
Er ist wieder da|Oliver Masucci
Anatomie eines Falls|Sandra Hüller
Im Westen nichts Neues (2022)|Felix Kammerer
Bohemian Rhapsody (Freddie Mercury)|Rami Malek
Rocketman (Elton John)|Taron Egerton
Elvis (2022)|Austin Butler
Oppenheimer|Cillian Murphy
Barbie (2023)|Margot Robbie
Dune (2021)|Timothée Chalamet
Wonka|Timothée Chalamet
Ein Quantum Trost|Daniel Craig
`);
gen(C, STAR, r => `Wer spielt die Hauptrolle in „${r[0]}“?`);

const STUDIO = rows(`
Toy Story|Pixar
Findet Nemo|Pixar
Oben|Pixar
WALL·E|Pixar
Ratatouille|Pixar
Die Unglaublichen|Pixar
Cars|Pixar
Alles steht Kopf|Pixar
Coco|Pixar
Die Monster AG|Pixar
Der König der Löwen (1994)|Disney
Aladdin (1992)|Disney
Die Eiskönigin|Disney
Vaiana|Disney
Encanto|Disney
Zoomania|Disney
Rapunzel – Neu verföhnt|Disney
Bambi|Disney
Shrek|DreamWorks
Madagascar|DreamWorks
Kung Fu Panda|DreamWorks
Drachenzähmen leicht gemacht|DreamWorks
Ich – Einfach unverbesserlich|Illumination
Minions|Illumination
Pets|Illumination
Sing|Illumination
Chihiros Reise ins Zauberland|Studio Ghibli
Mein Nachbar Totoro|Studio Ghibli
Prinzessin Mononoke|Studio Ghibli
Das wandelnde Schloss|Studio Ghibli
Ice Age|Blue Sky Studios
Rio|Blue Sky Studios
`);
gen(C, STUDIO, r => `Welches Studio hat den Animationsfilm „${r[0]}“ gemacht?`);

const TOON = rows(`
Woody|Toy Story
Buzz Lightyear|Toy Story
Dorie|Findet Nemo
Timon & Pumbaa|Der König der Löwen
Olaf|Die Eiskönigin
Esel|Shrek
Gru|Ich – Einfach unverbesserlich
Sid & Scrat|Ice Age
Remy|Ratatouille
Lightning McQueen|Cars
Mike Glotzkowski|Die Monster AG
Balu|Das Dschungelbuch
Stitch|Lilo & Stitch
Maui|Vaiana
Mirabel|Encanto
Judy Hopps|Zoomania
Po|Kung Fu Panda
Ohnezahn|Drachenzähmen leicht gemacht
Marty das Zebra|Madagascar
Carl Fredricksen|Oben
Joy & Kummer|Alles steht Kopf
Miguel|Coco
Elastigirl|Die Unglaublichen
Flynn Rider|Rapunzel – Neu verföhnt
Lumière & Herr von Unruh|Die Schöne und das Biest
Sebastian die Krabbe|Arielle, die Meerjungfrau
Dschinni|Aladdin
Mushu|Mulan
Pumuckl|Meister Eder und sein Pumuckl
Kevin, Stuart & Bob|Minions
`);
gen(C, TOON, r => `Aus welchem Film bzw. welcher Reihe stammt ${r[0]}?`);
gen(C, TOON.filter(r => !/&/.test(r[0])), r => `Wie heißt eine bekannte Figur aus „${r[1]}“?`, 0);

const VILLAIN = rows(`
Star Wars (Episode IV–VI)|Darth Vader
Harry Potter|Lord Voldemort
The Dark Knight|Der Joker
Avengers: Infinity War|Thanos
Der Herr der Ringe|Sauron
Das Schweigen der Lämmer|Hannibal Lecter
Der König der Löwen|Scar
Arielle, die Meerjungfrau|Ursula
Aladdin|Dschafar
101 Dalmatiner|Cruella de Vil
Stirb langsam|Hans Gruber
Matrix|Agent Smith
Nightmare on Elm Street|Freddy Krueger
Es (Stephen King)|Pennywise
Austin Powers|Dr. Evil
Shrek|Lord Farquaad
Hercules|Hades
Peter Pan|Captain Hook
The Dark Knight Rises|Bane
Das Erwachen der Macht|Kylo Ren
Schneewittchen|Die böse Königin
Toy Story 3|Lotso
`);
gen(C, VILLAIN, r => `Wer ist der bekannteste Bösewicht in „${r[0]}“?`);
gen(C, VILLAIN, r => `In welchem Film ist ${r[1]} der Bösewicht?`, 0);

const SOUNDTRACK = rows(`
My Heart Will Go On|Titanic
I Will Always Love You|Bodyguard
(I've Had) The Time of My Life|Dirty Dancing
Eye of the Tiger|Rocky III
Let It Go|Die Eiskönigin
Shallow|A Star Is Born
Lose Yourself|8 Mile
Happy|Ich – Einfach unverbesserlich 2
Take My Breath Away|Top Gun
Don't You (Forget About Me)|The Breakfast Club
Ghostbusters|Ghostbusters
Footloose|Footloose
Flashdance… What a Feeling|Flashdance
Circle of Life|Der König der Löwen
Skyfall|James Bond 007: Skyfall
Can't Stop the Feeling!|Trolls
See You Again|Fast & Furious 7
Gangsta's Paradise|Dangerous Minds
Kiss from a Rose|Batman Forever
Unchained Melody|Ghost – Nachricht von Sam
Mrs. Robinson|Die Reifeprüfung
Moon River|Frühstück bei Tiffany
(Everything I Do) I Do It for You|Robin Hood – König der Diebe
Streets of Philadelphia|Philadelphia
Remember Me|Coco
We Don't Talk About Bruno|Encanto
What Was I Made For?|Barbie
I'm Just Ken|Barbie
Naatu Naatu|RRR
Stayin' Alive|Nur Samstag Nacht
`);
gen(C, SOUNDTRACK, r => `Aus welchem Film stammt der Song „${r[0]}“?`);
gen(C, SOUNDTRACK, r => `Welcher Song gehört zum Film „${r[1]}“?`, 0);

const BOND = rows(`
Skyfall|Adele
Keine Zeit zu sterben|Billie Eilish
Spectre|Sam Smith
GoldenEye|Tina Turner
Goldfinger|Shirley Bassey
Leben und sterben lassen|Paul McCartney & Wings
Im Angesicht des Todes|Duran Duran
Stirb an einem anderen Tag|Madonna
Casino Royale (2006)|Chris Cornell
Ein Quantum Trost|Jack White & Alicia Keys
Lizenz zum Töten|Gladys Knight
Die Welt ist nicht genug|Garbage
Der Morgen stirbt nie|Sheryl Crow
In tödlicher Mission|Sheena Easton
Der Spion, der mich liebte|Carly Simon
`);
gen(C, BOND, r => `Wer sang den Titelsong zum Bond-Film „${r[0]}“?`);

const SCORE = rows(`
Der König der Löwen (Filmmusik)|Hans Zimmer
Gladiator|Hans Zimmer
Inception|Hans Zimmer
Interstellar|Hans Zimmer
Star Wars|John Williams
Jurassic Park|John Williams
Harry Potter (erste Filme)|John Williams
Der weiße Hai|John Williams
Indiana Jones|John Williams
E.T. – Der Außerirdische|John Williams
Spiel mir das Lied vom Tod|Ennio Morricone
Der Herr der Ringe|Howard Shore
Titanic|James Horner
Die Simpsons (Titelmelodie)|Danny Elfman
Oppenheimer|Ludwig Göransson
Zurück in die Zukunft|Alan Silvestri
Die Stunde des Siegers|Vangelis
Beverly Hills Cop („Axel F“)|Harold Faltermeyer
Fluch der Karibik|Klaus Badelt & Hans Zimmer
`);
gen(C, SCORE, r => `Wer komponierte die Musik zu „${r[0]}“?`);

const PLAY = rows(`
Ringo Starr (The Beatles)|Schlagzeug
Paul McCartney (The Beatles)|Bass
George Harrison (The Beatles)|Gitarre
Brian May (Queen)|Gitarre
Roger Taylor (Queen)|Schlagzeug
John Deacon (Queen)|Bass
Keith Richards (Rolling Stones)|Gitarre
Charlie Watts (Rolling Stones)|Schlagzeug
Dave Grohl (Nirvana)|Schlagzeug
Slash (Guns N' Roses)|Gitarre
Angus Young (AC/DC)|Gitarre
Lars Ulrich (Metallica)|Schlagzeug
Flea (Red Hot Chili Peppers)|Bass
The Edge (U2)|Gitarre
Bela B (Die Ärzte)|Schlagzeug
Elton John|Klavier
Alicia Keys|Klavier
Billy Joel|Klavier
Kenny G|Saxofon
Louis Armstrong|Trompete
David Garrett|Geige
Lang Lang|Klavier
`);
gen(C, PLAY, r => `Welches Instrument spielt bzw. spielte ${r[0]}?`);

const INST = rows(`
Saxofon|Holzblasinstrument
Querflöte|Holzblasinstrument
Klarinette|Holzblasinstrument
Oboe|Holzblasinstrument
Fagott|Holzblasinstrument
Trompete|Blechblasinstrument
Posaune|Blechblasinstrument
Tuba|Blechblasinstrument
Waldhorn|Blechblasinstrument
Cello|Streichinstrument
Kontrabass|Streichinstrument
Bratsche|Streichinstrument
Geige|Streichinstrument
Xylofon|Schlaginstrument
Pauke|Schlaginstrument
Triangel|Schlaginstrument
Harfe|Zupfinstrument
Banjo|Zupfinstrument
Ukulele|Zupfinstrument
Mandoline|Zupfinstrument
`);
gen(C, INST, r => `Zu welcher Instrumentenfamilie gehört ${['Saxofon', 'Cello', 'Fagott', 'Waldhorn', 'Xylofon', 'Banjo'].includes(r[0]) ? 'das' : ['Querflöte', 'Klarinette', 'Oboe', 'Trompete', 'Posaune', 'Tuba', 'Bratsche', 'Geige', 'Pauke', 'Triangel', 'Harfe', 'Ukulele', 'Mandoline'].includes(r[0]) ? 'die' : 'der'} ${r[0]}?`);

const COMP = rows(`
Ode an die Freude (9. Sinfonie)|Ludwig van Beethoven
Für Elise|Ludwig van Beethoven
Mondscheinsonate|Ludwig van Beethoven
Die Zauberflöte|Wolfgang Amadeus Mozart
Eine kleine Nachtmusik|Wolfgang Amadeus Mozart
Die vier Jahreszeiten|Antonio Vivaldi
Brandenburgische Konzerte|Johann Sebastian Bach
Der Ring des Nibelungen|Richard Wagner
Aida|Giuseppe Verdi
La Bohème|Giacomo Puccini
Carmen|Georges Bizet
Schwanensee|Pjotr Tschaikowski
Der Nussknacker|Pjotr Tschaikowski
An der schönen blauen Donau|Johann Strauss (Sohn)
Wassermusik|Georg Friedrich Händel
Carmina Burana|Carl Orff
In der Halle des Bergkönigs|Edvard Grieg
Boléro|Maurice Ravel
Die Moldau|Bedřich Smetana
Der Barbier von Sevilla|Gioachino Rossini
Aus der Neuen Welt|Antonín Dvořák
Die Planeten|Gustav Holst
Erlkönig (Lied)|Franz Schubert
Kanon in D-Dur|Johann Pachelbel
Clair de lune|Claude Debussy
Rhapsody in Blue|George Gershwin
Wiegenlied („Guten Abend, gut' Nacht“)|Johannes Brahms
`);
gen(C, COMP, r => `Wer komponierte „${r[0]}“?`);
gen(C, COMP.filter(r => !['Ludwig van Beethoven', 'Wolfgang Amadeus Mozart', 'Pjotr Tschaikowski'].includes(r[1])), r => `Welches Werk stammt von ${r[1]}?`, 0);

const TERM = rows(`
A cappella|Gesang ohne Instrumente
Crescendo|Allmählich lauter werden
Refrain|Wiederkehrender Teil eines Songs
Bridge|Überleitungsteil kurz vor dem Schluss-Refrain
Hook|Eingängiger Ohrwurm-Moment eines Songs
Remix|Neu abgemischte Version eines Songs
Cover|Neuaufnahme eines Songs durch andere
Playback|Gesang zum vorab aufgenommenen Ton
Unplugged|Konzert mit akustischen Instrumenten
Featuring (feat.)|Gastauftritt eines anderen Künstlers
EP|Kurzes Album mit wenigen Songs
Ballade|Langsamer, gefühlvoller Song
Duett|Song für zwei Stimmen
Tempo 120 BPM|120 Schläge pro Minute
Acapella-Battle? |X
Dur|„Fröhlich“ klingende Tonart
Moll|„Traurig“ klingende Tonart
`).filter(r => r[1] !== 'X');
gen(C, TERM, r => `Was bedeutet in der Musik „${r[0]}“?`);
gen(C, TERM, r => `Welcher Musikbegriff passt: ${r[1]}?`, 0);

const SONG = rows(`
Major Tom (völlig losgelöst)|Peter Schilling
Bon Voyage|Deichkind
Remmidemmi|Deichkind
Leider geil|Deichkind
Eisbär|Grauzone
Sternenhimmel|Hubert Kah
Rosemarie|Hubert Kah
Ein Schiff wird kommen|Lale Andersen
Lili Marleen|Lale Andersen
Ich war noch niemals in New York|Udo Jürgens
Aber bitte mit Sahne|Udo Jürgens
Merci, Chérie|Udo Jürgens
Die Zeit ist reif|Udo Lindenberg? |X
Hinterm Horizont|Udo Lindenberg
Cello|Udo Lindenberg & Clueso
Keine Liebe|Clueso? |X
Gewinner|Clueso
Chicago|Clueso
Haus am See|Peter Fox
Alles neu|Peter Fox
Tribute to Bambi? |X
Wolke|Herbert Grönemeyer? |X
Der Weg|Herbert Grönemeyer
Bochum|Herbert Grönemeyer
Kling Klang|Keimzeit
Lieblingsmensch|Namika
Hätte, hätte, Fahrradkette? |X
Ich lass für dich das Licht an|Revolverheld
Freunde bleiben|Revolverheld
Durch die Nacht|Silbermond
Dein Herz schlägt schneller|Mark Forster? |X
Flash mich|Mark Forster
Übermorgen|Mark Forster
Kogong? |X
Heimweh|Andreas Bourani? |X
Nur in meinem Kopf|Andreas Bourani
Sommer|Cro? |X
Traum|Cro
Bye Bye|Cro
Wunderbar|Kerstin Ott? |X
Hier kommt Alex|Die Toten Hosen
Zehn kleine Jägermeister|Die Toten Hosen
Steh auf, wenn du am Boden bist|Die Toten Hosen
Westerland|Die Ärzte
Männer sind Schweine|Die Ärzte
Junge|Die Ärzte
Schrei nach Liebe|Die Ärzte
Mein Teil|Rammstein
Ich will|Rammstein
Sonne|Rammstein
Feuer frei!|Rammstein
Weil ich ein Mädchen bin|Lucilectric
Ich bin ich|Rosenstolz
Liebe ist alles|Rosenstolz
Gib mir Sonne|Rosenstolz
Mädchen, lach doch mal|Ireen Sheer? |X
Augen zu|Max Raabe? |X
Kein Schwein ruft mich an|Max Raabe & Palast Orchester
Tanz auf dem Vulkan|Peter Fox? |X
Schwarz zu Blau|Peter Fox
Melancholie|Clueso? |X
Abschied nehmen|Xavier Naidoo
Dieser Weg|Xavier Naidoo
Ich kenne nichts (das so schön ist wie du)|RZA & Xavier Naidoo
Sie sieht mich nicht|Xavier Naidoo
Alles kann besser werden|Xavier Naidoo
Ein Kompliment|Sportfreunde Stiller
'54, '74, '90, 2006|Sportfreunde Stiller
Ab in den Süden|Buddy
Dragostea Din Tei|O-Zone
Ketchup Song (Aserejé)|Las Ketchup
Mambo No. 5|Lou Bega
Saturday Night|Whigfield
Freed from Desire|Gala
Boom Boom Boom Boom!!|Vengaboys
We're Going to Ibiza!|Vengaboys
Sandstorm|Darude
Better Off Alone|Alice Deejay
Children|Robert Miles
The Rhythm of the Night|Corona
No Limit|2 Unlimited
Scatman (Ski-Ba-Bop-Ba-Dop-Bop)|Scatman John
Cotton Eye Joe|Rednex
Tubthumping|Chumbawamba
I'm Blue (Da Ba Dee)|Eiffel 65
Sun Is Shining|Bob Marley
No Woman, No Cry|Bob Marley
Three Little Birds|Bob Marley
Get Up, Stand Up|Bob Marley
Temperature|Sean Paul
Get Busy|Sean Paul
It Wasn't Me|Shaggy
Boombastic|Shaggy
Rock DJ|Robbie Williams
Feel|Robbie Williams
Angels|Robbie Williams
Let Me Entertain You|Robbie Williams
Back for Good|Take That
Patience|Take That
Never Forget|Take That
Wonderwall|Oasis? |X
Bitter Sweet Symphony|The Verve? |X
Zombie|The Cranberries? |X
Linger|The Cranberries
Dreams|The Cranberries
Ode to My Family|The Cranberries
Nothing Else Matters|Metallica? |X
The Unforgiven|Metallica
Master of Puppets|Metallica
Fear of the Dark|Iron Maiden
The Number of the Beast|Iron Maiden
Smoke on the Water|Deep Purple
Highway Star|Deep Purple
Paranoid|Black Sabbath
Crazy Train|Ozzy Osbourne
Livin' on a Prayer|Bon Jovi? |X
Always|Bon Jovi
Bed of Roses|Bon Jovi
Here I Go Again|Whitesnake
Pour Some Sugar on Me|Def Leppard
I Was Made for Lovin' You|Kiss
Rock and Roll All Nite|Kiss
Sweet Home Alabama|Lynyrd Skynyrd
Free Bird|Lynyrd Skynyrd
Bad Moon Rising|Creedence Clearwater Revival
Have You Ever Seen the Rain|Creedence Clearwater Revival
Proud Mary|Creedence Clearwater Revival
`).filter(r => r[1] !== 'X' && !r[0].includes('?') && !r[1].includes('?'));
gen(C, SONG, r => `Wer sang bzw. spielte „${r[0]}“?`);

add(C, [
  ['Wie heißt die Statue, die beim Oscar überreicht wird?', 'Oscar', 'Emmy', 'Bambi', 'Goldene Palme'],
  ['Welche Filme gewannen jeweils 11 Oscars (Rekord)?', 'Ben Hur, Titanic & Die Rückkehr des Königs', 'Avatar, Titanic & Star Wars', 'Der Pate, Casablanca & Gladiator', 'Forrest Gump, Rocky & Oppenheimer'],
  ['Welcher Film hat weltweit am meisten Geld eingespielt (Stand 2025)?', 'Avatar', 'Titanic', 'Avengers: Endgame', 'Star Wars: Das Erwachen der Macht'],
  ['Wie heißt der wichtigste deutsche Filmpreis?', 'Deutscher Filmpreis (Lola)', 'Bambi', 'Goldene Kamera', 'Echo'],
  ['Wie heißt der Hauptpreis der Berlinale?', 'Goldener Bär', 'Goldene Palme', 'Goldener Löwe', 'Oscar'],
  ['Wie heißt der Hauptpreis in Cannes?', 'Goldene Palme', 'Goldener Bär', 'Goldener Löwe', 'Goldene Himbeere'],
  ['Wie heißt der Hauptpreis in Venedig?', 'Goldener Löwe', 'Goldene Palme', 'Goldener Bär', 'Goldener Globus'],
  ['Welcher „Preis“ wird für die schlechtesten Filme vergeben?', 'Goldene Himbeere', 'Goldene Zitrone', 'Fauler Apfel', 'Goldener Kaktus'],
  ['Wie heißt der wichtigste Musikpreis der USA?', 'Grammy', 'Oscar', 'Emmy', 'Tony'],
  ['Wie heißt der Fernsehpreis der USA?', 'Emmy', 'Grammy', 'Tony', 'Golden Globe'],
  ['Wie heißt der Theaterpreis am Broadway?', 'Tony Award', 'Emmy', 'Grammy', 'Oscar'],
  ['Wie viele Saiten hat eine normale Gitarre?', '6', '4', '5', '12'],
  ['Wie viele Saiten hat eine Geige?', '4', '3', '5', '6'],
  ['Wie viele Saiten hat ein klassischer E-Bass meist?', '4', '6', '3', '8'],
  ['Wie viele Tasten hat ein Klavier?', '88', '76', '64', '100'],
  ['Wie viele Musiker hatte die Band ABBA?', '4', '2', '3', '5'],
  ['Wofür stehen die Buchstaben in „ABBA“?', 'Die Vornamen der Mitglieder', 'Eine schwedische Stadt', 'Einen Song-Titel', 'Ein Kartenspiel'],
  ['Aus welcher Stadt kamen die Beatles?', 'Liverpool', 'London', 'Manchester', 'Birmingham'],
  ['In welcher Stadt spielten die Beatles vor ihrem Durchbruch viele Clubkonzerte?', 'Hamburg', 'Berlin', 'Paris', 'Amsterdam'],
  ['Welcher „Club“ gilt für Musiker, die mit 27 starben (z. B. Kurt Cobain, Amy Winehouse)?', 'Klub 27', 'Club 33', 'Goldener Club', 'Rock-Club 99'],
  ['Wie heißt der „King of Pop“?', 'Michael Jackson', 'Elvis Presley', 'Prince', 'Justin Timberlake'],
  ["Wie heißt der „King of Rock 'n' Roll“?", 'Elvis Presley', 'Chuck Berry', 'Mick Jagger', 'Little Richard'],
  ['Welcher Tanzschritt machte Michael Jackson berühmt?', 'Moonwalk', 'Twist', 'Robot', 'Floss'],
  ['Welches Festival findet jedes Jahr in Wacken statt?', 'Heavy-Metal-Festival', 'Schlager-Festival', 'Techno-Festival', 'Jazz-Festival'],
  ['Wie heißt das große Elektro-Festival in Belgien?', 'Tomorrowland', 'Coachella', 'Glastonbury', 'Rock am Ring'],
  ['Wo findet „Rock am Ring“ statt?', 'Am Nürburgring', 'Am Hockenheimring', 'Am Sachsenring', 'In Berlin'],
  ['Wie heißt das berühmte Festival 1969 in den USA?', 'Woodstock', 'Coachella', 'Lollapalooza', 'Glastonbury'],
  ['Wie heißt die Kultsendung, die Dieter Thomas Heck moderierte?', 'ZDF-Hitparade', 'Wetten, dass..?', 'Formel Eins', 'Bravo TV'],
  ['Welches Musikmagazin verteilt den „Bravo Otto“?', 'Bravo', 'Rolling Stone', 'Musikexpress', 'Spex'],
]);
})();
