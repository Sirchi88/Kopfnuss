// KOPFNUSS – Paket 6: Social & Stars
(() => {
const { gen, rows } = window.KN_GEN;

const SONG = rows(`
Poker Face|Lady Gaga
Just Dance|Lady Gaga
Born This Way|Lady Gaga
Rude Boy|Rihanna
Work|Rihanna
Pon de Replay|Rihanna
Irreplaceable|Beyoncé
Drunk in Love|Beyoncé
Single Ladies (Put a Ring on It)|Beyoncé
Love On Top|Beyoncé
Survivor|Destiny's Child
Say My Name|Destiny's Child
Oops!... I Did It Again|Britney Spears
Womanizer|Britney Spears
Genie in a Bottle|Christina Aguilera
Beautiful|Christina Aguilera
Hollaback Girl|Gwen Stefani
Don't Speak|No Doubt
Hot N Cold|Katy Perry
Dark Horse|Katy Perry
Problem|Ariana Grande
Positions|Ariana Grande
Into You|Ariana Grande
Love Me Like You Do|Ellie Goulding
Bad Blood|Taylor Swift
We Are Never Ever Getting Back Together|Taylor Swift
You Belong with Me|Taylor Swift
Look What You Made Me Do|Taylor Swift
Fortnight|Taylor Swift feat. Post Malone
New Rules|Dua Lipa
Physical|Dua Lipa
Houdini|Dua Lipa
Lovely|Billie Eilish & Khalid
What Was I Made For?|Billie Eilish
Birds of a Feather|Billie Eilish
Happier Than Ever|Billie Eilish
good 4 u|Olivia Rodrigo
vampire|Olivia Rodrigo
Party in the U.S.A.|Miley Cyrus
Malibu|Miley Cyrus
Love Yourself|Justin Bieber
What Do You Mean?|Justin Bieber
Treat You Better|Shawn Mendes
There's Nothing Holdin' Me Back|Shawn Mendes
Sign of the Times|Harry Styles
Adore You|Harry Styles
What Makes You Beautiful|One Direction
Story of My Life|One Direction
Pillowtalk|Zayn
Uptown Girl|Billy Joel
Piano Man|Billy Joel
Your Song|Elton John
Rocket Man|Elton John
I'm Still Standing|Elton John
Every Breath You Take|The Police
Roxanne|The Police
With or Without You|U2
One|U2
Sweet Dreams (Are Made of This)|Eurythmics
Girls Just Want to Have Fun|Cyndi Lauper
Like a Virgin|Madonna
Hung Up|Madonna
Careless Whisper|George Michael
Last Christmas|Wham!
Wake Me Up Before You Go-Go|Wham!
All I Want for Christmas Is You|Mariah Carey
My Heart Will Go On|Céline Dion
Total Eclipse of the Heart|Bonnie Tyler
I Will Survive|Gloria Gaynor
Y.M.C.A.|Village People
Stayin' Alive|Bee Gees
Le Freak|Chic
September|Earth, Wind & Fire
Superstition|Stevie Wonder
I Just Called to Say I Love You|Stevie Wonder
What a Wonderful World|Louis Armstrong
My Way|Frank Sinatra
Johnny B. Goode|Chuck Berry
Jailhouse Rock|Elvis Presley
Hound Dog|Elvis Presley
I Want to Hold Your Hand|The Beatles
Here Comes the Sun|The Beatles
Paint It Black|The Rolling Stones
Angie|The Rolling Stones
Light My Fire|The Doors
Purple Haze|Jimi Hendrix
Comfortably Numb|Pink Floyd
Another Brick in the Wall|Pink Floyd
Born in the U.S.A.|Bruce Springsteen
Eye of the Tiger|Survivor
Final Countdown|Europe
Jump|Van Halen
You Give Love a Bad Name|Bon Jovi
November Rain|Guns N' Roses
Paradise City|Guns N' Roses
Boulevard of Broken Dreams|Green Day
American Idiot|Green Day
Basket Case|Green Day
It's My Life|Bon Jovi
Clocks|Coldplay
The Scientist|Coldplay
A Sky Full of Stars|Coldplay
Don't Look Back in Anger|Oasis
Song 2|Blur
Bitter Sweet Symphony|The Verve
Use Somebody|Kings of Leon
Sex on Fire|Kings of Leon
Seven Nation Army|The White Stripes
Somebody Told Me|The Killers
Feel Good Inc.|Gorillaz
Crazy|Gnarls Barkley
Hey Ya!|OutKast
Lose Control|Teddy Swims
Dynamite|BTS
Butter|BTS
How You Like That|Blackpink
APT.|Rosé & Bruno Mars
Gangnam Style|Psy
Macarena|Los del Río
Ai Se Eu Te Pego|Michel Teló
Bailando|Enrique Iglesias
Danza Kuduro|Don Omar & Lucenzo
Mi Gente|J Balvin & Willy William
Shape of My Heart|Backstreet Boys
I Want It That Way|Backstreet Boys
Everybody (Backstreet's Back)|Backstreet Boys
Bye Bye Bye|NSYNC
Barbie Girl|Aqua
Blue (Da Ba Dee)|Eiffel 65
Mr. Vain|Culture Beat
What Is Love|Haddaway
Rhythm Is a Dancer|Snap!
Coco Jambo|Mr. President
Ice Ice Baby|Vanilla Ice
U Can't Touch This|MC Hammer
Gangsta's Paradise|Coolio
In da Club|50 Cent
Stan|Eminem feat. Dido
Love the Way You Lie|Eminem feat. Rihanna
Crazy in Love|Beyoncé feat. Jay-Z
Sicko Mode|Travis Scott
HUMBLE.|Kendrick Lamar
Not Like Us|Kendrick Lamar
One Dance|Drake
Hotline Bling|Drake
Sunflower|Post Malone & Swae Lee
Circles|Post Malone
Old Town Road|Lil Nas X
Industry Baby|Lil Nas X & Jack Harlow
Shallow|Lady Gaga & Bradley Cooper
Stressed Out|Twenty One Pilots
Heat Waves|Glass Animals
Riptide|Vance Joy
Pompeii|Bastille
Take Me to Church|Hozier
Let Her Go|Passenger
Someone You Loved|Lewis Capaldi
Before You Go|Lewis Capaldi
Perfect|Ed Sheeran
Castle on the Hill|Ed Sheeran
Shivers|Ed Sheeran
Calm Down|Rema & Selena Gomez
Unholy|Sam Smith & Kim Petras
Stay With Me|Sam Smith
Too Good at Goodbyes|Sam Smith
Greedy|Tate McRae
Espresso|Sabrina Carpenter
Please Please Please|Sabrina Carpenter
Running Up That Hill|Kate Bush
Bonnie & Clyde (deutscher Rap)|Sido?
Jerusalema|Master KG
Waka Waka (This Time for Africa)|Shakira
Whenever, Wherever|Shakira
She Wolf|Shakira
Bzrp Music Sessions Vol. 53|Shakira & Bizarrap
Atemlos durch die Nacht|Helene Fischer
Herzbeben|Helene Fischer
Marmor, Stein und Eisen bricht|Drafi Deutscher
Ein Stern (der deinen Namen trägt)|DJ Ötzi & Nik P.
Hey Baby|DJ Ötzi
Anton aus Tirol|DJ Ötzi
Wahnsinn|Wolfgang Petry
Die Hände zum Himmel|Die Kolibris
Joana|Roland Kaiser
Santa Maria|Roland Kaiser
Theo, wir fahr'n nach Lodz|Vicky Leandros
Er gehört zu mir|Marianne Rosenberg
Tausendmal du|Münchener Freiheit
Dicke|Marius Müller-Westernhagen
Freiheit|Marius Müller-Westernhagen
Alt wie ein Baum|Puhdys
Über sieben Brücken musst du gehn|Karat
Da da da|Trio
Codo|DÖF
Ich will Spaß|Markus
Hurra, hurra, die Schule brennt|Extrabreit
Ohne dich (schlaf ich heut Nacht nicht ein)|Münchener Freiheit
Engel|Rammstein
Ich will|Rammstein
Deutschland|Rammstein
Wenn das Liebe ist|Glashaus
Mädchen|Lucilectric
Geboren um zu leben|Unheilig
Monsun|Tokio Hotel
Rette mich|Tokio Hotel
Perfekte Welle|Juli
Geile Zeit|Juli
Guten Tag|Wir sind Helden
Nur ein Wort|Wir sind Helden
Das Beste|Silbermond
Krieger des Lichts|Silbermond
Ich + Ich – Pflaster|Ich + Ich?
Hier kommt die Maus|Stefan Raab
Wadde hadde dudde da?|Stefan Raab
Maschen-Draht-Zaun|Stefan Raab
Ein Hoch auf uns|Andreas Bourani
Astronaut|Sido feat. Andreas Bourani
Mein Block|Sido
Augen auf|Oomph!
Bauch und Kopf|Mark Forster
Wir sind groß|Mark Forster
Atlantis|Cro
Whatever|Cro
Melodien|Cro?
Wolke 4|Philipp Dittberner & Marv
Leiser|LEA
Zu dir|LEA
Bist du okay|LEA?
200 km/h|Apache 207
Fame|Apache 207?
Bläulich|Bausa?
Was du Liebe nennst|Bausa
Tilidin|Capital Bra & Samra
Cherry Lady|Capital Bra
Aufstehen|Kontra K?
Ohne mein Team|Bonez MC & RAF Camora
Mama ist stolz|Kontra K?
Ab und zu|Danger Dan?
Kling Glöckchen|X?
Hulapalu|Andreas Gabalier
I sing a Liad für di|Andreas Gabalier
Skifoan|Wolfgang Ambros
Schifoan|Wolfgang Ambros
Jö schau|Georg Danzer
Fürstenfeld|S.T.S.
Amadeus (Rock Me Amadeus)|Falco
`).filter(r => !r[1].includes('?') && !r[0].includes('?') && r[0] !== 'Skifoan');
gen('social', SONG, r => `Von wem ist der Song „${r[0]}“?`);

const ORIG = rows(`
Adele|England
Ed Sheeran|England
Amy Winehouse|England
Coldplay|England
Oasis|England
Rihanna|Barbados
Shakira|Kolumbien
Justin Bieber|Kanada
Drake|Kanada
The Weeknd|Kanada
Céline Dion|Kanada
Shawn Mendes|Kanada
Avril Lavigne|Kanada
ABBA|Schweden
Avicii|Schweden
Roxette|Schweden
Loreen|Schweden
a-ha|Norwegen
Kygo|Norwegen
Björk|Island
U2|Irland
The Cranberries|Irland
Westlife|Irland
Hozier|Irland
Daft Punk|Frankreich
David Guetta|Frankreich
Stromae|Belgien
Måneskin|Italien
Eros Ramazzotti|Italien
Andrea Bocelli|Italien
Laura Pausini|Italien
Enrique Iglesias|Spanien
Rosalía|Spanien
Julio Iglesias|Spanien
Bob Marley|Jamaika
Sean Paul|Jamaika
Kylie Minogue|Australien
AC/DC|Australien
Sia|Australien
Tones and I|Australien
Lorde|Neuseeland
Psy|Südkorea
BTS|Südkorea
Blackpink|Südkorea
Falco|Österreich
DJ Ötzi|Österreich
Andreas Gabalier|Österreich
DJ BoBo|Schweiz
Luca Hänni|Schweiz
Tiësto|Niederlande
Armin van Buuren|Niederlande
Martin Garrix|Niederlande
Calvin Harris|Schottland
Lewis Capaldi|Schottland
Nena|Deutschland
Kraftwerk|Deutschland
Robin Schulz|Deutschland
Scorpions|Deutschland
`);
gen('social', ORIG, r => `Aus welchem Land kommt ${r[0]}?`);

const DIR = rows(`
Titanic|James Cameron
Avatar|James Cameron
Terminator|James Cameron
Jurassic Park|Steven Spielberg
E.T. – Der Außerirdische|Steven Spielberg
Der weiße Hai|Steven Spielberg
Schindlers Liste|Steven Spielberg
Pulp Fiction|Quentin Tarantino
Kill Bill|Quentin Tarantino
Inglourious Basterds|Quentin Tarantino
Inception|Christopher Nolan
Interstellar|Christopher Nolan
Oppenheimer|Christopher Nolan
Der Pate|Francis Ford Coppola
Apocalypse Now|Francis Ford Coppola
Krieg der Sterne (1977)|George Lucas
Der Herr der Ringe|Peter Jackson
Psycho|Alfred Hitchcock
Die Vögel|Alfred Hitchcock
Shining|Stanley Kubrick
2001: Odyssee im Weltraum|Stanley Kubrick
Fight Club|David Fincher
Sieben|David Fincher
Barbie|Greta Gerwig
Parasite|Bong Joon-ho
Gladiator|Ridley Scott
Alien|Ridley Scott
Edward mit den Scherenhänden|Tim Burton
Lola rennt|Tom Tykwer
Good Bye, Lenin!|Wolfgang Becker
Das Boot|Wolfgang Petersen
Keinohrhasen|Til Schweiger
Der Schuh des Manitu|Michael Bully Herbig
Fack ju Göhte|Bora Dağtekin
Im Westen nichts Neues (2022)|Edward Berger
Das Leben der Anderen|Florian Henckel von Donnersmarck
Dune (2021)|Denis Villeneuve
Pirates of the Caribbean (2003)|Gore Verbinski
`);
gen('social', DIR, r => `Wer führte Regie bei „${r[0]}“?`);

const QUOTE = rows(`
„Ich komme wieder.“|Terminator
„Möge die Macht mit dir sein.“|Star Wars
„Houston, wir haben ein Problem.“|Apollo 13
„Ich bin der König der Welt!“|Titanic
„Das Leben ist wie eine Schachtel Pralinen.“|Forrest Gump
„Ich sehe tote Menschen.“|The Sixth Sense
„Schau mir in die Augen, Kleines.“|Casablanca
„Nach Hause telefonieren.“|E.T. – Der Außerirdische
„Mein Schatz!“|Der Herr der Ringe
„Bond. James Bond.“|James Bond
„Hakuna Matata!“|Der König der Löwen
„Bis zur Unendlichkeit und noch viel weiter!“|Toy Story
„Why so serious?“|The Dark Knight
„Ich bin dein Vater.“|Das Imperium schlägt zurück
„Here's Johnny!“|Shining
„Wir brauchen ein größeres Boot.“|Der weiße Hai
„Ich mache ihm ein Angebot, das er nicht ablehnen kann.“|Der Pate
„Hasta la vista, Baby.“|Terminator 2
„Ich bin Groot.“|Guardians of the Galaxy
„Winter is coming.“|Game of Thrones
„Say my name.“|Breaking Bad
„How you doin'?“|Friends
„Bazinga!“|The Big Bang Theory
„D'oh!“|Die Simpsons
„Yabba-Dabba-Doo!“|Familie Feuerstein
„Lass es los, lass es frei!“|Die Eiskönigin
„Ich bin Batman.“|Batman
„Sie haben ihn umgebracht! Ihr Schweine!“|South Park
`);
gen('social', QUOTE, r => `Aus welchem Film bzw. welcher Serie stammt ${r[0]}?`);

const SET = rows(`
Friends|New York
How I Met Your Mother|New York
Sex and the City|New York
Breaking Bad|Albuquerque
Dexter|Miami
Miami Vice|Miami
Grey's Anatomy|Seattle
Frasier|Seattle
The Wire|Baltimore
Peaky Blinders|Birmingham
Haus des Geldes|Madrid
Babylon Berlin|Berlin
Die Simpsons|Springfield
Stranger Things|Hawkins
Emily in Paris|Paris
Gilmore Girls|Stars Hollow
The Office (USA)|Scranton
The Big Bang Theory|Pasadena
Lindenstraße|München
Dark|Winden
Desperate Housewives|Wisteria Lane
Twin Peaks|Twin Peaks
`);
gen('social', SET, r => `Wo spielt die Serie „${r[0]}“?`);

const REAL = rows(`
MontanaBlack|Marcel Eris
Trymacs|Maximilian Stemmler
Gronkh|Erik Range
Knossi|Jens Knossalla
Papaplatte|Kevin Teller
Julien Bam|Julien Budorovits
LeFloid|Florian Mundt
Unge|Simon Wiefels
Dagi Bee|Dagmar Kazakov
Bibi (Bibis Beauty Palace)|Bianca Claßen
Shirin David|Barbara Shirin Davidavičius
Apache 207|Volkan Yaman
Capital Bra|Vladislav Balovatsky
Sido|Paul Würdig
Bushido|Anis Ferchichi
Cro|Carlo Waibel
Marteria|Marten Laciny
Peter Fox|Pierre Baigorry
Nena|Gabriele Kerner
Heino|Heinz Georg Kramm
DJ Ötzi|Gerhard Friedle
Lady Gaga|Stefani Germanotta
Bruno Mars|Peter Hernandez
Rihanna|Robyn Fenty
Eminem|Marshall Mathers
Drake|Aubrey Graham
Snoop Dogg|Calvin Broadus
Elton John|Reginald Dwight
Freddie Mercury|Farrokh Bulsara
Katy Perry|Katheryn Hudson
Sting|Gordon Sumner
Bono|Paul Hewson
Lana Del Rey|Elizabeth Grant
Post Malone|Austin Post
The Weeknd|Abel Tesfaye
Pink|Alecia Moore
Jay-Z|Shawn Carter
50 Cent|Curtis Jackson
Lil Nas X|Montero Hill
Iggy Pop|James Osterberg
`);
gen('social', REAL, r => `Wie heißt ${r[0]} mit bürgerlichem Namen?`);
gen('social', REAL, r => `Unter welchem Namen ist ${r[1]} bekannt?`, 0);

const FOUNDER = rows(`
Twitter|Jack Dorsey
Instagram|Kevin Systrom
Snapchat|Evan Spiegel
TikTok (ByteDance)|Zhang Yiming
Telegram|Pawel Durow
Spotify|Daniel Ek
Netflix|Reed Hastings
Reddit|Steve Huffman & Alexis Ohanian
YouTube|Chad Hurley, Steve Chen & Jawed Karim
Wikipedia|Jimmy Wales & Larry Sanger
WhatsApp|Jan Koum & Brian Acton
`);
gen('social', FOUNDER, r => `Wer hat ${r[0]} gegründet bzw. mitgegründet?`);

const FEAT = rows(`
Reels|Instagram
Close Friends (Enge Freunde)|Instagram
Snapstreak|Snapchat
Snap Map|Snapchat
Duett & Stitch|TikTok
Für-dich-Seite|TikTok
Subreddit|Reddit
Retweet bzw. Repost|X (Twitter)
Spaces|X (Twitter)
Pins & Pinnwände|Pinterest
Raid & Bits|Twitch
Shorts|YouTube
Super Chat|YouTube
Wrapped (Jahresrückblick)|Spotify
Status (24 Stunden)|WhatsApp
Blaue Häkchen (gelesen)|WhatsApp
`);
gen('social', FEAT, r => `Zu welcher Plattform gehört die Funktion „${r[0]}“?`);

const MUSICAL = rows(`
Cats|Andrew Lloyd Webber
Das Phantom der Oper|Andrew Lloyd Webber
Evita|Andrew Lloyd Webber
Starlight Express|Andrew Lloyd Webber
Hamilton|Lin-Manuel Miranda
Mamma Mia!|Björn Ulvaeus & Benny Andersson
Les Misérables|Claude-Michel Schönberg
West Side Story|Leonard Bernstein
Tanz der Vampire|Jim Steinman
Elisabeth|Sylvester Levay
The Rocky Horror Show|Richard O'Brien
Der König der Löwen (Songs)|Elton John
`);
gen('social', MUSICAL, r => `Wer komponierte die Musik zum Musical „${r[0]}“?`);

const SINGER = rows(`
Queen|Freddie Mercury
Nirvana|Kurt Cobain
The Doors|Jim Morrison
U2|Bono
The Rolling Stones|Mick Jagger
Coldplay|Chris Martin
Linkin Park (bis 2017)|Chester Bennington
Maroon 5|Adam Levine
Red Hot Chili Peppers|Anthony Kiedis
Guns N' Roses|Axl Rose
Metallica|James Hetfield
Oasis|Liam Gallagher
The Police|Sting
Die Toten Hosen|Campino
Rammstein|Till Lindemann
Tokio Hotel|Bill Kaulitz
Scorpions|Klaus Meine
Silbermond|Stefanie Kloß
Juli|Eva Briegel
Wir sind Helden|Judith Holofernes
Sportfreunde Stiller|Peter Brugger
BAP|Wolfgang Niedecken
Kraftklub|Felix Kummer
Revolverheld|Johannes Strate
Bon Jovi|Jon Bon Jovi
Imagine Dragons|Dan Reynolds
Imagine? |X
`).filter(r => r[1] !== 'X');
gen('social', SINGER, r => `Wer ist bzw. war Sänger*in von ${r[0]}?`);

const OSCAR = rows(`
2025|Anora
2024|Oppenheimer
2023|Everything Everywhere All at Once
2022|CODA
2021|Nomadland
2020|Parasite
2019|Green Book
2017|Moonlight
2015|Birdman
2014|12 Years a Slave
2012|The Artist
2011|The King's Speech
2009|Slumdog Millionär
2004|Der Herr der Ringe: Die Rückkehr des Königs
2001|Gladiator
1998|Titanic
1995|Forrest Gump
1994|Schindlers Liste
1992|Das Schweigen der Lämmer
`);
gen('social', OSCAR, r => `Welcher Film gewann bei der Oscar-Verleihung ${r[0]} als „Bester Film“?`);

const ESC = rows(`
2025|JJ|Österreich
2024|Nemo|Schweiz
2023|Loreen|Schweden
2022|Kalush Orchestra|Ukraine
2021|Måneskin|Italien
2019|Duncan Laurence|Niederlande
2018|Netta|Israel
2017|Salvador Sobral|Portugal
2016|Jamala|Ukraine
2015|Måns Zelmerlöw|Schweden
2014|Conchita Wurst|Österreich
2013|Emmelie de Forest|Dänemark
2012|Loreen|Schweden
2011|Ell & Nikki|Aserbaidschan
2010|Lena|Deutschland
2009|Alexander Rybak|Norwegen
1982|Nicole|Deutschland
1974|ABBA|Schweden
`);
gen('social', ESC, r => `Wer gewann ${r[0]} den Eurovision Song Contest?`);
gen('social', ESC.filter(r => !['2012', '1974', '2010', '1982'].includes(r[0])), r => `Für welches Land gewann ${r[1]} den ESC ${r[0]}?`, 2);
})();
