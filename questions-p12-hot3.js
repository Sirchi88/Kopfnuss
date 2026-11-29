// KOPFNUSS – Paket 12: 🌶️ Spicy – Kritzel-Kopf & Emoji frech, mehr Fragen. Keine Fragen, die einen in Erklärungsnot bringen.
(() => {
const Q = window.QUESTIONS;
if (!Q.hot) return;
// Raus: alles, was nach „allein/heimlich/Pornos“ klingt
const bad = /masturb|selbstbefriedig|porno(?!star)|erotikfilm zu schauen|ohne (den )?partner|allein(e)? .*lust/i;
for (const k of ['who', 'free', 'mind', 'talk']) Q.hot[k] = Q.hot[k].filter(x => !bad.test(JSON.stringify(x)));

// ✏️ Kritzel-Kopf: freche Begriffe (zeichnen & raten)
Q.hot.draw = [
  'Handschellen', 'Augenbinde', 'Dessous', 'Striptease', 'Knutschfleck', 'Badewanne zu zweit', 'Massageöl', 'Peitsche',
  'Pole Dance', 'Erdbeere mit Sahne', 'Whirlpool', 'Wasserbett', 'Spitzen-BH', 'Herzchen-Boxershorts', 'Rosenblätter auf dem Bett',
  'Champagner im Bett', 'Löffelchen', 'Nacktbaden', 'Feigenblatt', 'Schlafzimmerblick', 'Lippenstift-Kuss', '„Bitte nicht stören“-Schild',
  'Kondom', 'Aubergine', 'Pfirsich', 'Bettgeflüster', 'Federboa', 'Strapse', 'Quickie im Auto', 'Morgenlatte', 'Kamasutra-Buch',
  'Nackt putzen', 'Sexy Krankenschwester', 'Feuerwehrmann ohne Shirt', 'Vibrator', 'Kussmund', 'Tanga', 'Duschen zu zweit',
];
// 😜 Emoji-Übersetzer: freche Begriffe [Begriff, Gruppe]
Q.hot.emoji = [
  ['Quickie', 'Frech 🌶️'], ['Striptease', 'Frech 🌶️'], ['Kuss im Fahrstuhl', 'Frech 🌶️'], ['Nacktbaden', 'Frech 🌶️'], ['Handschellen', 'Frech 🌶️'], ['Erdbeeren mit Sahne im Bett', 'Frech 🌶️'],
  ['Schäferstündchen', 'Frech 🌶️'], ['Morgen-Sex', 'Frech 🌶️'], ['Whirlpool zu zweit', 'Frech 🌶️'], ['Dessous-Abend', 'Frech 🌶️'], ['Massage mit Happy End', 'Frech 🌶️'], ['Knutschfleck', 'Frech 🌶️'],
  ['Augenbinde', 'Frech 🌶️'], ['Duschen zu zweit', 'Frech 🌶️'], ['Schlafzimmerblick', 'Frech 🌶️'], ['Walk of Shame', 'Frech 🌶️'], ['Sex auf dem Küchentisch', 'Frech 🌶️'], ['Rollenspiel', 'Frech 🌶️'],
];

Q.hot.who = Q.hot.who.concat([
  '… würde eher einen Lapdance geben?',
  '… würde eher zu Hause den ganzen Tag nur in Unterwäsche rumlaufen?',
  '… mag es eher, ausgezogen zu werden, statt selbst?',
  '… würde eher beim Date unter dem Tisch füßeln?',
  '… hat die besseren Ideen fürs Vorspiel?',
  '… würde eher Sex im Hotel-Fahrstuhl riskieren?',
  '… würde eher ein Liebesspiel mit Federn starten?',
  '… würde eher den anderen mit Eiswürfeln necken?',
  '… würde eher im Urlaub oben ohne baden?',
  '… würde eher spontan „Heute Abend wird’s wild“ schreiben?',
  '… wird beim Küssen schneller schwach?',
  '… würde eher die Schlafzimmertür nachts offen lassen? 😅',
  '… würde eher einen Abend lang nur Komplimente fürs Aussehen machen?',
  '… würde eher Körperschokolade kaufen?',
  '… würde eher Sex mit Augenbinde und Musik planen?',
  '… würde eher den Wecker ignorieren für „noch eine Runde“?',
  '… würde eher beim Massieren „aus Versehen“ tiefer rutschen?',
  '… würde eher sexy Selfies nur für den Schatz machen?',
  '… würde eher ein Wochenende ohne Handy, nur zu zweit im Bett verbringen?',
  '… würde eher einen Dirty-Talk-Wettbewerb gewinnen?',
  '… würde eher an einem Strand im Mondschein verführen?',
  '… würde eher die Rolle beim Rollenspiel bestimmen?',
  '… würde eher einen Abend als „Sklave für eine Nacht“ anbieten?',
  '… würde eher im Kino die Hand wandern lassen?',
  '… würde eher Sex vor dem Kamin wollen?',
]);
Q.hot.free = Q.hot.free.concat([
  'Erfinde einen frechen Namen für eure Bettdecke.',
  'Was würde {P}s Unterwäsche sagen, wenn sie reden könnte?',
  'Schreib eine Speisekarte für ein „Menü im Bett“ – erster Gang:',
  'Welches Lied wäre die perfekte Hymne für euer Schlafzimmer?',
  'Was ist der beste Anmachspruch für {P} – nur für heute Abend?',
  'Welche Sportart wäre {P} im Bett – und warum?',
  'Was würdest du in {P}s Ohr flüstern, damit er/sie rot wird?',
  'Erfinde ein neues Sex-Gesetz für euren Haushalt.',
  'Beschreibe euren nächsten Abend als Filmtrailer in einem Satz.',
  'Welche Zutat macht {P} im Bett unwiderstehlich?',
  'Was würde {P} anziehen, wenn er/sie dich verführen wollte?',
  'Was ist {P}s Signal, dass er/sie Lust hat?',
  'Erfinde einen Werbespot für euer Schlafzimmer.',
  'Welches Kompliment würde {P} sofort schwach machen?',
  'Was steht auf eurem Türschild, wenn ihr nicht gestört werden wollt?',
]);
Q.hot.mind = Q.hot.mind.concat([
  ['Was trägt {X} am liebsten im Bett?', 'Was trägst du am liebsten im Bett?', ['Nichts', 'Shirt vom Schatz', 'Dessous/Boxershorts', 'Pyjama']],
  ['Wie verführt {X} am liebsten?', 'Wie verführst du am liebsten?', ['Mit Blicken', 'Mit Worten', 'Mit Berührungen', 'Ganz direkt']],
  ['Wo küsst {X} dich am liebsten?', 'Wo küsst du deinen Schatz am liebsten?', ['Mund', 'Hals', 'Bauch', 'Weiter unten 😏']],
  ['Welche Musik passt für {X} zum Sex?', 'Welche Musik passt für dich zum Sex?', ['R&B', 'Gar keine', 'Rock', 'Chill-Playlist']],
  ['Wie lange könnte {X} ohne Sex aushalten?', 'Wie lange könntest du ohne Sex aushalten?', ['Ein paar Tage', 'Eine Woche', 'Einen Monat', 'Keinen Tag']],
  ['Was ist für {X} das schönste „Danach“?', 'Was ist für dich das schönste „Danach“?', ['Kuscheln', 'Duschen zusammen', 'Snack holen', 'Noch eine Runde']],
  ['Was würde {X} als Erstes ausziehen?', 'Was würdest du als Erstes ausziehen?', ['Shirt', 'Hose', 'Socken', 'Unterwäsche']],
  ['Welches Wort würde {X} beim Dirty Talk am meisten anmachen?', 'Welches Wort macht dich beim Dirty Talk am meisten an?', ['„Jetzt“', '„Mehr“', '„Langsam“', 'Dein Name']],
]);
Q.hot.talk = Q.hot.talk.concat([
  'Was war das Verrückteste, das ihr zusammen schon gemacht habt?',
  'Was sollte euer Schlafzimmer unbedingt noch haben?',
]);
})();
