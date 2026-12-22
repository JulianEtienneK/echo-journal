/* Echo · Niederländisch: Lesetexte mit Verständnisfragen (22.12.2026)
   Aufbau wie bei Dänisch: Text, Vorlesen (auch langsam), Übersetzung auf Klick, dann Fragen mit
   einer richtigen Antwort. Die Texte sind eigens geschrieben und bleiben beim Wortschatz der Phase.
   Felder: id · ph · t Titel · da Text (hier niederländisch) · de Übersetzung · n Wortnotizen · q Fragen */
window.NL_T = [
  { id: 'nl-kaffie', ph: 1, t: 'In het café',
    da: 'Ik loop een café binnen in Utrecht. Het is druk, maar bij het raam is nog een tafel vrij. Ik zeg: „Hallo, ik wil graag een koffie." De vrouw achter de bar vraagt: „Klein of groot?" Ik begrijp het niet meteen, en ze herhaalt het langzamer. „Klein, alstublieft," zeg ik. Ze lacht en zegt dat mijn Nederlands goed is. Dat is aardig van haar, want het is niet waar.',
    de: 'Ich gehe in Utrecht in ein Café. Es ist voll, aber am Fenster ist noch ein Tisch frei. Ich sage: „Hallo, ich hätte gern einen Kaffee." Die Frau hinter der Theke fragt: „Klein oder groß?" Ich verstehe es nicht sofort, und sie wiederholt es langsamer. „Klein, bitte", sage ich. Sie lacht und sagt, mein Niederländisch sei gut. Das ist nett von ihr, denn es stimmt nicht.',
    n: [['binnenlopen', 'hineingehen'], ['druk', 'voll, viel los'], ['meteen', 'sofort'], ['aardig', 'nett (nicht: artig)']],
    q: [{ q: 'Wo ist noch ein Tisch frei?', a: 'am fenster', alt: ['bij het raam', 'an einem tisch am fenster'], w: '„bij het raam" — am Fenster.' },
        { q: 'Was fragt die Frau?', a: 'klein oder groß', alt: ['ob er klein oder groß will', 'welche größe'], w: '„Klein of groot?" — die Größe des Kaffees.' },
        { q: 'Was heißt „aardig"?', a: 'nett', alt: ['freundlich'], w: 'Falscher Freund: aardig heißt nett, nicht artig.' }] },

  { id: 'nl-ochtend', ph: 1, t: 'Een gewone ochtend',
    da: 'Het is zeven uur. Ik sta op en het is nog donker. Ik drink thee, geen koffie, en ik lees tien minuten het nieuws op mijn telefoon. Daarna ga ik naar buiten. Het regent een beetje, maar het is niet koud. Ik vind de ochtend fijn, omdat er nog niet veel mensen op straat zijn. Om acht uur ben ik op het werk.',
    de: 'Es ist sieben Uhr. Ich stehe auf, und es ist noch dunkel. Ich trinke Tee, keinen Kaffee, und lese zehn Minuten die Nachrichten auf dem Handy. Danach gehe ich nach draußen. Es regnet ein bisschen, aber es ist nicht kalt. Ich mag den Morgen, weil noch nicht viele Menschen auf der Straße sind. Um acht Uhr bin ich auf der Arbeit.',
    n: [['sta op', 'stehe auf'], ['het nieuws', 'die Nachrichten'], ['fijn vinden', 'mögen, schön finden'], ['op straat', 'auf der Straße']],
    q: [{ q: 'Was trinkt er morgens?', a: 'tee', alt: ['thee'], w: '„Ik drink thee, geen koffie." — „geen" verneint das Substantiv.' },
        { q: 'Warum mag er den Morgen?', a: 'weil noch nicht viele menschen auf der straße sind', alt: ['weil wenig los ist', 'weil kaum menschen draußen sind'], w: '„omdat er nog niet veel mensen op straat zijn" — im Nebensatz steht das Verb hinten.' },
        { q: 'Welches Wort steht hier für „es gibt"?', a: 'er', alt: ['er zijn'], w: '„er zijn mensen" — ohne „er" klingt der Satz unfertig.' }] },

  { id: 'nl-trein', ph: 2, t: 'Met de trein naar Amsterdam',
    da: 'De trein naar Amsterdam vertrekt om half negen. Ik ben om acht uur op het station, want ik heb een hekel aan haast. Het kaartje kost zeventien euro. In de trein zit ik bij het raam en kijk naar buiten. Het duurt ongeveer een half uur. Een man vraagt of de plek naast mij vrij is. „Ja hoor," zeg ik.',
    de: 'Der Zug nach Amsterdam fährt um halb neun. Ich bin um acht Uhr am Bahnhof, denn ich hasse Hetze. Die Fahrkarte kostet siebzehn Euro. Im Zug sitze ich am Fenster und schaue hinaus. Es dauert ungefähr eine halbe Stunde. Ein Mann fragt, ob der Platz neben mir frei ist. „Ja klar", sage ich.',
    n: [['vertrekt', 'fährt ab'], ['een hekel hebben aan', 'etwas hassen'], ['haast', 'Eile'], ['ja hoor', 'ja klar']],
    q: [{ q: 'Wann fährt der Zug?', a: '8:30', alt: ['830', '8.30', 'halb neun', 'half negen'], w: '„half negen" heißt 8:30 — wie im Deutschen halb neun.' },
        { q: 'Wie lange dauert die Fahrt?', a: 'eine halbe stunde', alt: ['30 minuten', 'ungefähr eine halbe stunde', 'een half uur'], w: '„ongeveer een half uur".' },
        { q: 'Was heißt „een hekel hebben aan"?', a: 'hassen', alt: ['nicht ausstehen können', 'nicht mögen'], w: 'Feste Wendung mit „aan": een hekel hebben aan iets.' }] },

  { id: 'nl-fiets', ph: 2, t: 'De fiets is geen hobby',
    da: 'In Nederland is de fiets geen sport, maar vervoer. Mensen fietsen naar het werk, naar school en naar de supermarkt, ook als het regent. Er zijn aparte paden, dus het is veilig. Een fiets kost niet veel, maar een goed slot is belangrijk, want er worden veel fietsen gestolen. Wie in de stad woont, heeft vaak helemaal geen auto.',
    de: 'In den Niederlanden ist das Fahrrad kein Sport, sondern Verkehrsmittel. Menschen fahren zur Arbeit, zur Schule und zum Supermarkt, auch wenn es regnet. Es gibt eigene Wege, deshalb ist es sicher. Ein Fahrrad kostet nicht viel, aber ein gutes Schloss ist wichtig, denn es werden viele Fahrräder gestohlen. Wer in der Stadt wohnt, hat oft gar kein Auto.',
    n: [['vervoer', 'Verkehrsmittel'], ['aparte paden', 'eigene Wege'], ['slot', 'Schloss'], ['gestolen', 'gestohlen']],
    q: [{ q: 'Was ist das Fahrrad laut Text?', a: 'ein verkehrsmittel', alt: ['vervoer', 'transportmittel', 'kein sport sondern verkehrsmittel'], w: '„geen sport, maar vervoer".' },
        { q: 'Warum braucht man ein gutes Schloss?', a: 'weil viele fahrräder gestohlen werden', alt: ['es werden viele fahrräder gestohlen', 'wegen fahrraddiebstahl'], w: '„want er worden veel fietsen gestolen" — Passiv mit „worden".' },
        { q: 'Was heißt „want"?', a: 'denn', alt: ['weil'], w: 'want = denn. Anders als „omdat" schickt es das Verb nicht ans Ende.' }] },

  { id: 'nl-weer', ph: 2, t: 'Het weer en het gesprek',
    da: 'Nederlanders praten graag over het weer, maar niet lang. Het is meestal grijs, het waait vaak en de regen komt zijwaarts. Niemand klaagt echt; men zegt gewoon: „Lekker weertje, hè?" en iedereen begrijpt de ironie. In de zomer, als de zon schijnt, zit het hele land buiten. Dan zijn de terrassen vol en is er geen stoel meer vrij.',
    de: 'Niederländer reden gern über das Wetter, aber nicht lange. Meist ist es grau, es weht oft, und der Regen kommt von der Seite. Niemand beschwert sich wirklich; man sagt einfach: „Schönes Wetterchen, was?", und jeder versteht die Ironie. Im Sommer, wenn die Sonne scheint, sitzt das ganze Land draußen. Dann sind die Terrassen voll, und kein Stuhl ist mehr frei.',
    n: [['waait', 'weht'], ['zijwaarts', 'seitwärts'], ['klaagt', 'beschwert sich'], ['hè?', 'was?, oder? (Anhängsel)']],
    q: [{ q: 'Wie reagieren die Niederländer laut Text auf schlechtes Wetter?', a: 'mit ironie', alt: ['ironisch', 'sie sagen lekker weertje'], w: '„Lekker weertje, hè?" ist ironisch gemeint.' },
        { q: 'Was passiert im Sommer?', a: 'alle sitzen draußen', alt: ['das ganze land sitzt draußen', 'die terrassen sind voll'], w: '„zit het hele land buiten" — nach „In de zomer" steht das Verb vor dem Subjekt.' },
        { q: 'Was heißt „waaien"?', a: 'wehen', alt: ['stürmen', 'windig sein'], w: 'het waait = es weht, es ist windig.' }] },

  { id: 'nl-werk', ph: 3, t: 'Eerste dag op het lab',
    da: 'Mijn eerste dag begint om negen uur. Een collega laat me alles zien en legt uit waar de dingen staan. Ik begrijp ongeveer de helft, maar ze praat langzamer als ik daarom vraag. We werken met cellen, en alles moet meteen opgeschreven worden. s Middags vraagt mijn begeleider wat ik ervan vind. Ik zeg dat het veel nieuw is, maar dat ik het graag wil leren.',
    de: 'Mein erster Tag beginnt um neun Uhr. Eine Kollegin zeigt mir alles und erklärt, wo die Dinge stehen. Ich verstehe ungefähr die Hälfte, aber sie spricht langsamer, wenn ich darum bitte. Wir arbeiten mit Zellen, und alles muss sofort aufgeschrieben werden. Am Nachmittag fragt meine Betreuerin, was ich davon halte. Ich sage, dass vieles neu ist, aber dass ich es gern lernen möchte.',
    n: [['laat zien', 'zeigt'], ['legt uit', 'erklärt'], ['opgeschreven', 'aufgeschrieben'], ['begeleider', 'Betreuer, Betreuerin']],
    q: [{ q: 'Wie viel versteht er ungefähr?', a: 'die hälfte', alt: ['etwa die hälfte', 'de helft', '50 prozent'], w: '„ongeveer de helft".' },
        { q: 'Welche zwei trennbaren Verben kommen vor?', a: 'laat zien en legt uit', alt: ['laat zien, legt uit', 'laten zien und uitleggen', 'laat zien und legt uit'], w: 'laten zien (zeigen) und uitleggen (erklären) — die Vorsilbe wandert ans Satzende.' },
        { q: 'Was antwortet er seiner Betreuerin?', a: 'dass vieles neu ist aber dass er es gern lernen will', alt: ['es ist neu aber er will es lernen', 'dass es neu ist und er es lernen möchte'], w: 'Zwei Nebensätze mit „dat" — in beiden steht das Verb am Ende.' }] },

  { id: 'nl-overleg', ph: 3, t: 'Overleggen tot het klaar is',
    da: 'In Nederland wordt veel overlegd. Iedereen mag iets zeggen, ook de jongste aan tafel, en dat duurt lang. Buitenlanders vinden het soms traag, maar als het besluit er eenmaal is, staat iedereen erachter. Directheid hoort erbij: als iemand je plan slecht vindt, zegt hij dat gewoon. Dat is niet onbeleefd bedoeld, het bespaart alleen tijd.',
    de: 'In den Niederlanden wird viel beraten. Jeder darf etwas sagen, auch der Jüngste am Tisch, und das dauert lange. Ausländer finden es manchmal langsam, aber wenn die Entscheidung einmal da ist, steht jeder dahinter. Direktheit gehört dazu: Wenn jemand deinen Plan schlecht findet, sagt er das einfach. Das ist nicht unhöflich gemeint, es spart nur Zeit.',
    n: [['overleggen', 'beraten, sich absprechen'], ['het besluit', 'die Entscheidung'], ['erachter staan', 'dahinterstehen'], ['bespaart', 'spart']],
    q: [{ q: 'Wer darf beim Beraten etwas sagen?', a: 'jeder', alt: ['iedereen', 'alle', 'auch der jüngste'], w: '„Iedereen mag iets zeggen, ook de jongste aan tafel."' },
        { q: 'Wie ist die Direktheit gemeint?', a: 'nicht unhöflich', alt: ['nicht unhöflich sondern zeitsparend', 'als zeitersparnis'], w: '„Dat is niet onbeleefd bedoeld, het bespaart alleen tijd."' },
        { q: 'Was heißt „het besluit"?', a: 'die entscheidung', alt: ['der beschluss'], w: 'besluiten = beschließen, het besluit = die Entscheidung.' }] },

  { id: 'nl-gezellig', ph: 3, t: 'Wat gezellig eigenlijk betekent',
    da: 'Gezellig is geen stemming, maar een oordeel over een situatie. Een avond is gezellig als er genoeg mensen zijn, als het gesprek loopt en als niemand zich ongemakkelijk voelt. Een lege kamer kan niet gezellig zijn, hoe mooi hij ook is. Het woord laat zich moeilijk vertalen, want „gemütlich" is te passief: gezelligheid moet je samen maken, anders ontstaat ze niet.',
    de: 'Gezellig ist keine Stimmung, sondern ein Urteil über eine Situation. Ein Abend ist gezellig, wenn genug Menschen da sind, wenn das Gespräch läuft und wenn sich niemand unwohl fühlt. Ein leeres Zimmer kann nicht gezellig sein, so schön es auch ist. Das Wort lässt sich schwer übersetzen, denn „gemütlich" ist zu passiv: Gezelligkeit muss man zusammen herstellen, sonst entsteht sie nicht.',
    n: [['een oordeel', 'ein Urteil'], ['ongemakkelijk', 'unwohl, unangenehm'], ['hoe mooi hij ook is', 'so schön es auch ist'], ['ontstaat', 'entsteht']],
    q: [{ q: 'Was ist „gezellig" laut Text?', a: 'ein urteil über eine situation', alt: ['ein urteil', 'keine stimmung sondern ein urteil'], w: '„geen stemming, maar een oordeel over een situatie".' },
        { q: 'Warum passt „gemütlich" nicht?', a: 'weil es zu passiv ist', alt: ['es ist zu passiv', 'gezelligheid muss man zusammen machen'], w: '„want gemütlich is te passief".' },
        { q: 'Was heißt „ontstaan"?', a: 'entstehen', alt: [], w: 'ontstaan = entstehen; „anders ontstaat ze niet" — sonst entsteht sie nicht.' }] },
];
