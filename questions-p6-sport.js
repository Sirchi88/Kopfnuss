// KOPFNUSS – Paket 6: Sport (alle Sportarten)
(() => {
const { gen, rows } = window.KN_GEN;

const TERM = rows(`
Birdie|Golf
Eagle|Golf
Bogey|Golf
Handicap (Spielvorgabe)|Golf
Caddie|Golf
Fairway|Golf
Putter|Golf
Ass (direkter Aufschlagpunkt)|Tennis
Tiebreak|Tennis
Break (Aufschlagverlust)|Tennis
Einstand|Tennis
Lob|Tennis
Netzroller|Tennis
Slam Dunk|Basketball
Alley-oop|Basketball
Dreier|Basketball
Rebound|Basketball
Airball|Basketball
Touchdown|American Football
Quarterback|American Football
Field Goal|American Football
Fumble|American Football
Homerun|Baseball
Pitcher|Baseball
Strike-out|Baseball
Bully|Eishockey
Powerplay|Eishockey
Icing|Eishockey
Puck|Eishockey
Penalty Box|Eishockey
Hattrick|Fußball
Abseits|Fußball
Elfmeter|Fußball
Flanke|Fußball
Tiki-Taka|Fußball
Viererkette|Fußball
Libero|Fußball
Gedränge (Scrum)|Rugby
Try|Rugby
Wicket|Cricket
Over (6 Würfe)|Cricket
Bullseye|Darts
Doppel-Out|Darts
180 (höchste Aufnahme mit 3 Pfeilen)|Darts
Break (Serie)|Snooker
Queue|Billard
Strike (alle Pins)|Bowling
Spare|Bowling
Pritschen|Volleyball
Baggern|Volleyball
Libero (Abwehrspezialist im Volleyball)|Volleyball
Kempa-Trick|Handball
Siebenmeter|Handball
Harz|Handball
K.o.|Boxen
Uppercut|Boxen
Jab|Boxen
Ippon|Judo
Tatami|Judo
Schultersieg|Ringen
Telemark-Landung|Skispringen
V-Stil|Skispringen
Skating-Technik|Skilanglauf
Riesenslalom|Ski Alpin
Super-G|Ski Alpin
Schießstand & Strafrunde|Biathlon
Axel|Eiskunstlauf
Rittberger|Eiskunstlauf
Pirouette|Eiskunstlauf
Curling-Besen|Curling
Haus (Zielkreis)|Curling
Bobbahn-Kreisel|Bobsport
Kraulen|Schwimmen
Wende|Schwimmen
Lagen|Schwimmen
Peloton|Radsport
Bergtrikot|Radsport
Windschatten fahren|Radsport
Sattelplatz|Pferderennen
Dressur|Reiten
Oxer|Springreiten
Florett|Fechten
Säbel|Fechten
Touché|Fechten
Pole Position|Motorsport
Boxenstopp|Motorsport
Zielflagge (karierte Flagge)|Motorsport
Halfpipe|Snowboard
Ollie|Skateboard
Kickflip|Skateboard
Barrel (Welle tunnelförmig)|Surfen
Wipeout|Surfen
Halse|Segeln
Luv & Lee|Segeln
Steuermann|Rudern
Skull|Rudern
Bodenturnen|Turnen
Reck|Turnen
Seitpferd|Turnen
Ringe|Turnen
Stabhochsprung|Leichtathletik
Hürden|Leichtathletik
Staffelstab|Leichtathletik
Kugelstoßen|Leichtathletik
Speerwurf|Leichtathletik
Ritterschlag? |X
Sudden Death|Eishockey
Dropshot|Tennis
Smash|Tennis
Aufsetzer (Tischtennis-Aufschlag)|Tischtennis
Netzaufschlag (Let)|Tischtennis
Federball|Badminton
Shuttlecock|Badminton
Bouldern|Klettern
Sicherungsseil & Karabiner|Klettern
Freistil-Ringen|Ringen
Mixed Zone|Sportjournalismus
Clinch|Boxen
Wildwasser-Kajak|Kanu
Schlag (Paddelschlag)|Kanu
`).filter(r => r[1] !== 'X' && r[1] !== 'Sportjournalismus');
gen('sport', TERM, r => `Aus welcher Sportart stammt der Begriff „${r[0]}“?`);

const ATH = rows(`
Michael Jordan|Basketball|USA
LeBron James|Basketball|USA
Kobe Bryant|Basketball|USA
Stephen Curry|Basketball|USA
Dirk Nowitzki|Basketball|Deutschland
Dennis Schröder|Basketball|Deutschland
Shaquille O'Neal|Basketball|USA
Roger Federer|Tennis|Schweiz
Rafael Nadal|Tennis|Spanien
Novak Djokovic|Tennis|Serbien
Serena Williams|Tennis|USA
Steffi Graf|Tennis|Deutschland
Boris Becker|Tennis|Deutschland
Alexander Zverev|Tennis|Deutschland
Angelique Kerber|Tennis|Deutschland
Carlos Alcaraz|Tennis|Spanien
Jannik Sinner|Tennis|Italien
Andy Murray|Tennis|Großbritannien
Maria Scharapowa|Tennis|Russland
Usain Bolt|Leichtathletik|Jamaika
Carl Lewis|Leichtathletik|USA
Armand Duplantis|Leichtathletik|Schweden
Malaika Mihambo|Leichtathletik|Deutschland
Heike Drechsler|Leichtathletik|Deutschland
Eliud Kipchoge|Leichtathletik|Kenia
Michael Phelps|Schwimmen|USA
Katie Ledecky|Schwimmen|USA
Britta Steffen|Schwimmen|Deutschland
Franziska van Almsick|Schwimmen|Deutschland
Florian Wellbrock|Schwimmen|Deutschland
Mark Spitz|Schwimmen|USA
Muhammad Ali|Boxen|USA
Mike Tyson|Boxen|USA
Wladimir Klitschko|Boxen|Ukraine
Vitali Klitschko|Boxen|Ukraine
Henry Maske|Boxen|Deutschland
Regina Halmich|Boxen|Deutschland
Axel Schulz|Boxen|Deutschland
Floyd Mayweather|Boxen|USA
Tyson Fury|Boxen|Großbritannien
Tiger Woods|Golf|USA
Bernhard Langer|Golf|Deutschland
Martin Kaymer|Golf|Deutschland
Rory McIlroy|Golf|Nordirland (UK)
Wayne Gretzky|Eishockey|Kanada
Leon Draisaitl|Eishockey|Deutschland
Sidney Crosby|Eishockey|Kanada
Alexander Owetschkin|Eishockey|Russland
Tom Brady|American Football|USA
Patrick Mahomes|American Football|USA
Phil Taylor|Darts|England
Michael van Gerwen|Darts|Niederlande
Luke Littler|Darts|England
Ronnie O'Sullivan|Snooker|England
Simone Biles|Turnen|USA
Fabian Hambüchen|Turnen|Deutschland
Nadia Comăneci|Turnen|Rumänien
Katarina Witt|Eiskunstlauf|Deutschland
Aljona Savchenko|Eiskunstlauf|Deutschland
Magdalena Neuner|Biathlon|Deutschland
Laura Dahlmeier|Biathlon|Deutschland
Ole Einar Bjørndalen|Biathlon|Norwegen
Martin Fourcade|Biathlon|Frankreich
Johannes Thingnes Bø|Biathlon|Norwegen
Felix Neureuther|Ski Alpin|Deutschland
Maria Höfl-Riesch|Ski Alpin|Deutschland
Marcel Hirscher|Ski Alpin|Österreich
Hermann Maier|Ski Alpin|Österreich
Lindsey Vonn|Ski Alpin|USA
Mikaela Shiffrin|Ski Alpin|USA
Sven Hannawald|Skispringen|Deutschland
Martin Schmitt|Skispringen|Deutschland
Karl Geiger|Skispringen|Deutschland
Andreas Wellinger|Skispringen|Deutschland
Jens Weißflog|Skispringen|Deutschland
Georg Hackl|Rodeln|Deutschland
Natalie Geisenberger|Rodeln|Deutschland
Francesco Friedrich|Bobsport|Deutschland
Claudia Pechstein|Eisschnelllauf|Deutschland
Jan Ullrich|Radsport|Deutschland
Lance Armstrong|Radsport|USA
Tadej Pogačar|Radsport|Slowenien
Eddy Merckx|Radsport|Belgien
Erik Zabel|Radsport|Deutschland
Timo Boll|Tischtennis|Deutschland
Dimitrij Ovtcharov|Tischtennis|Deutschland
Heiner Brand|Handball|Deutschland
Stefan Kretzschmar|Handball|Deutschland
Andreas Wolff|Handball|Deutschland
Uwe Gensheimer|Handball|Deutschland
Valentino Rossi|Motorrad (MotoGP)|Italien
Marc Márquez|Motorrad (MotoGP)|Spanien
Sébastien Loeb|Rallye|Frankreich
Walter Röhrl|Rallye|Deutschland
Kelly Slater|Surfen|USA
Tony Hawk|Skateboard|USA
Shaun White|Snowboard|USA
Isabell Werth|Reiten (Dressur)|Deutschland
Ludger Beerbaum|Springreiten|Deutschland
Paul Schockemöhle|Springreiten|Deutschland
Kristina Vogel|Bahnradsport|Deutschland
Robert Harting|Diskuswurf|Deutschland
Thomas Röhler|Speerwurf|Deutschland
Johannes Vetter|Speerwurf|Deutschland
Niklas Kaul|Zehnkampf|Deutschland
Jürgen Hingsen|Zehnkampf|Deutschland
Kerstin Thiele? |X|X
Britta Heidemann|Fechten|Deutschland
Laura Ludwig|Beachvolleyball|Deutschland
Kira Walkenhorst|Beachvolleyball|Deutschland
Alexander Zverev senior? |X|X
Jan Frodeno|Triathlon|Deutschland
Patrick Lange|Triathlon|Deutschland
Ronda Rousey|Mixed Martial Arts|USA
Conor McGregor|Mixed Martial Arts|Irland
Khabib Nurmagomedov|Mixed Martial Arts|Russland
Sachin Tendulkar|Cricket|Indien
Jonah Lomu|Rugby|Neuseeland
Babe Ruth|Baseball|USA
Shohei Ohtani|Baseball|Japan
Pelé|Fußball|Brasilien
Diego Maradona|Fußball|Argentinien
Zinédine Zidane|Fußball|Frankreich
Johan Cruyff|Fußball|Niederlande
Kylian Mbappé|Fußball|Frankreich
Erling Haaland|Fußball|Norwegen
Mohamed Salah|Fußball|Ägypten
Luka Modrić|Fußball|Kroatien
Robert Lewandowski|Fußball|Polen
Harry Kane|Fußball|England
Neymar|Fußball|Brasilien
Kevin De Bruyne|Fußball|Belgien
Virgil van Dijk|Fußball|Niederlande
David Beckham|Fußball|England
Zlatan Ibrahimović|Fußball|Schweden
Andrea Pirlo|Fußball|Italien
Thierry Henry|Fußball|Frankreich
Jamal Musiala|Fußball|Deutschland
Florian Wirtz|Fußball|Deutschland
Manuel Neuer|Fußball|Deutschland
Thomas Müller|Fußball|Deutschland
Toni Kroos|Fußball|Deutschland
Miroslav Klose|Fußball|Deutschland
Mesut Özil|Fußball|Deutschland
Alexandra Popp|Fußball|Deutschland
Birgit Prinz|Fußball|Deutschland
Lionel Messi|Fußball|Argentinien
Cristiano Ronaldo|Fußball|Portugal
`).filter(r => r[1] !== 'X');
gen('sport', ATH, r => `In welcher Sportart wurde ${r[0]} berühmt?`);
gen('sport', ATH.filter(r => r[1] !== 'Fußball' || /Pelé|Maradona|Zidane|Cruyff|Mbappé|Haaland|Salah|Modrić|Lewandowski|Neymar|De Bruyne|van Dijk|Ibrahimović|Pirlo|Henry|Messi|Ronaldo/.test(r[0])), r => `Für welches Land trat ${r[0]} an?`, 2);

const ORIGIN = rows(`
Judo|Japan
Sumo|Japan
Karate|Japan
Taekwondo|Südkorea
Cricket|England
Rugby|England
Golf|Schottland
Curling|Schottland
Basketball|USA
Volleyball|USA
Baseball|USA
American Football|USA
Eishockey|Kanada
Lacrosse|Nordamerika (Ureinwohner)
Capoeira|Brasilien
Hurling|Irland
Muay Thai|Thailand
Polo|Persien (Iran)
Badminton|Indien (als Poona, von Briten verbreitet)
Tischtennis|England
Handball (modern)|Deutschland & Dänemark
Snowboard|USA
Faustball|Deutschland
Sepak Takraw|Südostasien
Biathlon|Norwegen
Skispringen|Norwegen
`);
gen('sport', ORIGIN, r => `Wo hat die Sportart ${r[0]} ihren Ursprung?`);

const CLUBCITY = rows(`
Juventus|Turin
AS Rom|Rom
Lazio|Rom
SSC Neapel|Neapel
AC Florenz|Florenz
Atalanta|Bergamo
Real Madrid|Madrid
Atlético Madrid|Madrid
FC Sevilla|Sevilla
FC Valencia|Valencia
Athletic Bilbao|Bilbao
Ajax|Amsterdam
PSV|Eindhoven
Feyenoord|Rotterdam
Benfica|Lissabon
Sporting CP|Lissabon
FC Porto|Porto
Galatasaray|Istanbul
Fenerbahçe|Istanbul
Beşiktaş|Istanbul
Celtic|Glasgow
Rangers|Glasgow
Arsenal|London
Chelsea|London
Tottenham Hotspur|London
West Ham United|London
Manchester United|Manchester
Manchester City|Manchester
FC Liverpool|Liverpool
FC Everton|Liverpool
Olympique Marseille|Marseille
Olympique Lyon|Lyon
Paris Saint-Germain|Paris
AS Monaco|Monaco
RB Salzburg|Salzburg
Rapid Wien|Wien
FC Basel|Basel
Young Boys|Bern
FC Kopenhagen|Kopenhagen
Schachtar Donezk|Donezk
Roter Stern|Belgrad
Boca Juniors|Buenos Aires
River Plate|Buenos Aires
FC Santos|Santos
Flamengo|Rio de Janeiro
LA Galaxy|Los Angeles
Inter Miami|Miami
Al-Nassr|Riad
SC Freiburg|Freiburg
TSG Hoffenheim|Sinsheim
FC Augsburg|Augsburg
VfB Stuttgart|Stuttgart
1. FC Heidenheim|Heidenheim
Arminia Bielefeld|Bielefeld
VfL Bochum|Bochum
Fortuna Düsseldorf|Düsseldorf
Hannover 96|Hannover
Eintracht Braunschweig|Braunschweig
Holstein Kiel|Kiel
Hansa Rostock|Rostock
Dynamo Dresden|Dresden
RB Leipzig|Leipzig
1. FC Magdeburg|Magdeburg
Karlsruher SC|Karlsruhe
SpVgg Greuther Fürth|Fürth
SV Sandhausen|Sandhausen
Energie Cottbus|Cottbus
`);
gen('sport', CLUBCITY, r => `Aus welcher Stadt kommt der Verein ${r[0]}?`);

const NBA = rows(`
Lakers|Los Angeles
Clippers|Los Angeles
Celtics|Boston
Bulls|Chicago
Knicks|New York
Nets|Brooklyn
Warriors|San Francisco
Heat|Miami
Spurs|San Antonio
Mavericks|Dallas
Rockets|Houston
Suns|Phoenix
Nuggets|Denver
Bucks|Milwaukee
Raptors|Toronto
76ers|Philadelphia
Thunder|Oklahoma City
Jazz|Salt Lake City
Trail Blazers|Portland
Pistons|Detroit
Cavaliers|Cleveland
Timberwolves|Minneapolis
Grizzlies|Memphis
Pelicans|New Orleans
Hawks|Atlanta
Magic|Orlando
`);
gen('sport', NBA, r => `In welcher Stadt spielen die NBA-${r[0]}?`);
const NFL = rows(`
Patriots|New England (Boston)
Packers|Green Bay
Cowboys|Dallas
Steelers|Pittsburgh
49ers|San Francisco
Chiefs|Kansas City
Seahawks|Seattle
Broncos|Denver
Dolphins|Miami
Bears|Chicago
Eagles|Philadelphia
Giants|New York
Raiders|Las Vegas
Buccaneers|Tampa Bay
Saints|New Orleans
Ravens|Baltimore
Vikings|Minnesota
Bills|Buffalo
Lions|Detroit
Falcons|Atlanta
`);
gen('sport', NFL, r => `Aus welcher Stadt bzw. Region kommen die NFL-${r[0]}?`);

const NICK = rows(`
Air Jordan|Michael Jordan
The Greatest|Muhammad Ali
Iron Mike|Mike Tyson
King James|LeBron James
The Great One|Wayne Gretzky
Lightning Bolt|Usain Bolt
Bum Bum Boris|Boris Becker
Fräulein Vorhand|Steffi Graf
Dr. Eisenfaust|Vitali Klitschko
Dr. Steelhammer|Wladimir Klitschko
The Rocket|Ronnie O'Sullivan
The Power|Phil Taylor
Mighty Mike|Michael van Gerwen
The Nuke|Luke Littler
Schumi|Michael Schumacher
Il Fenomeno|Ronaldo (Brasilien)
Der Kaiser von Wimbledon? |X
Gentleman Henry|Henry Maske
Hanni|Sven Hannawald
Der Hammer|Robert Harting
Air Hambüchen? |X
Gold-Gabi|Gabriele „Gabi“ Seyfert?
The Notorious|Conor McGregor
Mamba|Kobe Bryant
The Baby-Faced Assassin|Stephen Curry
GOAT (meist so genannt im Tennis-Trio-Vergleich)? |X
`).filter(r => r[1] !== 'X' && !r[1].includes('?') && !r[0].includes('?'));
gen('sport', NICK, r => `Wer trägt bzw. trug den Spitznamen „${r[0]}“?`);

const EVENT = rows(`
Wimbledon|London
Roland Garros (French Open)|Paris
US Open (Tennis)|New York
Australian Open|Melbourne
The Masters (Golf)|Augusta
Indianapolis 500|Indianapolis
24 Stunden von Le Mans|Le Mans
Hahnenkammrennen|Kitzbühel
Holmenkollen-Skispringen|Oslo
Darts-WM (PDC)|London
Snooker-WM|Sheffield
Auftaktspringen der Vierschanzentournee|Oberstdorf
Neujahrsspringen der Vierschanzentournee|Garmisch-Partenkirchen
Tour-de-France-Zieleinlauf (traditionell)|Paris
Boston Marathon|Boston
Kentucky Derby|Louisville
Ironman-WM (traditionell)|Hawaii (Kona)
Großer Preis von Monaco|Monte Carlo
Biathlon-Weltcup am Rennsteig|Oberhof
Ruhpolding-Biathlon|Ruhpolding
DFB-Pokal-Finale|Berlin
`);
gen('sport', EVENT, r => `Wo findet ${r[0]} statt?`);

const NUM = rows(`
Spieler pro Team auf dem Feld beim Fußball|11
Spieler pro Team auf dem Feld beim Handball (inkl. Torwart)|7
Spieler pro Team auf dem Feld beim Basketball|5
Spieler pro Team auf dem Feld beim Volleyball|6
Spieler pro Team auf dem Eis beim Eishockey (inkl. Torwart)|6
Spieler pro Team beim Beachvolleyball|2
Spieler pro Team im Rugby Union|15
Spieler pro Team im Baseball (Feldmannschaft)|9
Minuten Spielzeit beim Handball (Erwachsene)|60
Minuten Spielzeit beim Fußball (ohne Nachspielzeit)|90
Minuten Spielzeit im Basketball (FIBA)|40
Minuten Spielzeit im Eishockey (ohne Verlängerung)|60
Löcher auf einem normalen Golfplatz|18
Felder auf einem Schachbrett|64
Ringe im olympischen Symbol|5
Punkte für einen Touchdown|6
Punkte für einen Korb von hinter der Dreierlinie|3
Disziplinen im Zehnkampf|10
Disziplinen im Siebenkampf|7
Runden (maximal) bei einem WM-Boxkampf der Profis|12
Pins beim Bowling|10
Kegel beim Kegeln (Neunkegeln)|9
Meter Länge eines olympischen Schwimmbeckens|50
Kilometer beim Marathon (gerundet)|42
Sätze zum Sieg bei Grand-Slam-Herren-Matches|3
Punkte für einen Satzgewinn beim Volleyball (normal)|25
Punkte zum Satzgewinn beim Tischtennis|11
Punkte zum Satzgewinn beim Badminton|21
Höchste Punktzahl mit drei Darts|180
Höchstes Break beim Snooker (Maximum)|147
`);
gen('sport', NUM, r => `Wie viele? ${r[0]}`);

const EQUIP = rows(`
Schläger mit Federball|Badminton
Puck & Schläger|Eishockey
Florett, Degen oder Säbel|Fechten
Queue & Kugeln|Billard
Stein & Besen|Curling
Kelle (Schläger) & Zelluloid-Ball|Tischtennis
Schlagholz & Handschuh|Baseball
Ruder & Rollsitz|Rudern
Ovaler Ball, kein Vorwärtspass|Rugby
Sattel, Gerte & Hindernis|Springreiten
Schlitten mit Steuermann & Bremser|Bobsport
Gewehr & Langlaufski|Biathlon
Pfeile & Scheibe|Darts
Bogen & Pfeil|Bogenschießen
Brett & Welle|Surfen
Hantel & Stange|Gewichtheben
Ball & Netz im Sand|Beachvolleyball
Kufen & Eisbahn mit Sprüngen|Eiskunstlauf
Schwert aus Bambus (Shinai)|Kendo
Stab & Matte|Stabhochsprung
`);
gen('sport', EQUIP, r => `Welche Sportart passt: ${r[0]}?`);
})();
