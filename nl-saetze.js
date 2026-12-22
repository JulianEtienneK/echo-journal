/* Echo · Niederländisch: Sprechaufgaben mit Musterlösungen (22.12.2026)
   Aufbau wie bei Dänisch: erst selbst sagen, dann vergleichen. Die Prüfliste nennt jeweils die
   Regel, an der deutschsprachige Lernende hier scheitern — meist das -e beim Adjektiv,
   das fehlende -t nach „jij" und die Verwechslung von niet und geen.
   Felder: id · ph Phase · t Aufgabe · w Zielwörter · m Muster [nl, de] · c Prüfliste · r Regel */
window.NL_S = [
  { id: 'nl-hilsen', ph: 1, t: 'Begrüße jemanden und sage, wie du heißt.', w: ['hallo', 'ik heet'],
    m: [['Hallo, ik heet Julian.', 'Hallo, ich heiße Julian.'],
        ['Hoi! Ik heet Julian. En hoe heet jij?', 'Hi! Ich heiße Julian. Und wie heißt du?']],
    c: ['„heet" mit einem t bei ik: ik heet', 'in der Frage „hoe heet jij" ohne zusätzliches -t', 'Verb an zweiter Stelle'],
    r: 'Bei ik steht der nackte Stamm, und hinter dem Verb verliert jij sein -t.' },

  { id: 'nl-herkomst', ph: 1, t: 'Sage, woher du kommst und wo du wohnst.', w: ['ik kom uit', 'ik woon in'],
    m: [['Ik kom uit Duitsland en ik woon in Lübeck.', 'Ich komme aus Deutschland und wohne in Lübeck.'],
        ['Ik kom uit Duitsland, maar ik woon nu in Lübeck.', 'Ich komme aus Deutschland, wohne aber jetzt in Lübeck.']],
    c: ['„uit" für Herkunft, nicht „van"', 'nach „en" und „maar" bleibt die Wortstellung gleich', 'Ländernamen ohne Artikel'],
    r: 'Herkunft mit „komen uit", Wohnort mit „wonen in".' },

  { id: 'nl-verstaan', ph: 1, t: 'Sage, dass du nicht verstanden hast, und bitte um Wiederholung.', w: ['ik begrijp het niet', 'kun je'],
    m: [['Sorry, ik begrijp het niet.', 'Entschuldigung, ich verstehe es nicht.'],
        ['Sorry, kun je dat herhalen? Langzamer, alsjeblieft.', 'Entschuldigung, kannst du das wiederholen? Langsamer, bitte.']],
    c: ['„niet" steht hinten, nach dem Objekt „het"', 'in der Frage „kun je" ohne -t', '„alsjeblieft" am Ende'],
    r: '„niet" verneint das Verb und rutscht ans Satzende; „geen" wäre hier falsch.' },

  { id: 'nl-taal', ph: 1, t: 'Frage, ob jemand Englisch spricht, und entschuldige dein Niederländisch.', w: ['spreek je', 'een beetje'],
    m: [['Spreek je Engels? Ik spreek maar een beetje Nederlands.', 'Sprichst du Englisch? Ich spreche nur ein bisschen Niederländisch.'],
        ['Spreekt u Engels? Mijn Nederlands is nog niet zo goed.', 'Sprechen Sie Englisch? Mein Niederländisch ist noch nicht so gut.']],
    c: ['„spreek je" ohne -t, aber „spreekt u" mit -t', 'Sprachen groß geschrieben: Engels, Nederlands', '„maar" hier im Sinn von nur'],
    r: 'Die -t-Regel gilt nur für jij/je. Bei u bleibt das -t stehen.' },

  { id: 'nl-bestellen', ph: 2, t: 'Bestelle höflich einen Kaffee und ein Wasser.', w: ['graag', 'alstublieft'],
    m: [['Een koffie, alstublieft.', 'Einen Kaffee, bitte.'],
        ['Ik wil graag een koffie en een glas water, alstublieft.', 'Ich hätte gern einen Kaffee und ein Glas Wasser, bitte.']],
    c: ['„ik wil graag" ist die höfliche Form, nicht „ik wil"', '„alstublieft" im Lokal, „alsjeblieft" unter Bekannten', 'nach „wil" steht hier kein zweites Verb — der Wunsch reicht'],
    r: 'Höflich wird es mit „graag". Ohne „graag" klingt „ik wil" fordernd.' },

  { id: 'nl-prijs', ph: 2, t: 'Frage nach dem Preis und sage, dass es dir zu teuer ist.', w: ['hoeveel kost het', 'duur'],
    m: [['Hoeveel kost het?', 'Wie viel kostet das?'],
        ['Hoeveel kost het kaartje? Dat is wel duur.', 'Wie viel kostet die Fahrkarte? Das ist aber teuer.']],
    c: ['Fragewort, Verb, Subjekt', '„het kaartje" — Verkleinerungen sind immer het', '„wel" schwächt den Vorwurf ab'],
    r: 'Alle Wörter auf -je sind het-Wörter, auch wenn das Grundwort de hat.' },

  { id: 'nl-weg', ph: 2, t: 'Frage nach dem Weg zum Bahnhof.', w: ['waar is', 'het station'],
    m: [['Pardon, waar is het station?', 'Entschuldigung, wo ist der Bahnhof?'],
        ['Pardon, hoe kom ik bij het station?', 'Entschuldigung, wie komme ich zum Bahnhof?']],
    c: ['„pardon", wenn du jemanden ansprichst oder vorbeiwillst', '„bij" für ankommen an einem Ort', 'nach dem Fragewort folgt sofort das Verb'],
    r: '„Sorry" entschuldigt, „pardon" bahnt dir den Weg.' },

  { id: 'nl-trein', ph: 2, t: 'Sage, wann dein Zug fährt und dass du mit dem Rad zum Bahnhof fährst.', w: ['de trein', 'de fiets'],
    m: [['De trein vertrekt om negen uur.', 'Der Zug fährt um neun Uhr.'],
        ['Morgen ga ik met de fiets naar het station; de trein vertrekt om half negen.', 'Morgen fahre ich mit dem Rad zum Bahnhof; der Zug fährt um halb neun.']],
    c: ['„om" für die Uhrzeit', '„half negen" heißt 8:30 — wie im Deutschen', 'nach „morgen" steht das Verb vor dem Subjekt: ga ik'],
    r: 'Zeit vorn heißt Verb an zweiter Stelle: Morgen ga ik …' },

  { id: 'nl-adjectief', ph: 2, t: 'Beschreibe dein Zimmer: Es ist klein, aber schön.', w: ['de kamer', 'mooi'],
    m: [['Mijn kamer is klein, maar mooi.', 'Mein Zimmer ist klein, aber schön.'],
        ['Ik heb een kleine kamer met een groot raam.', 'Ich habe ein kleines Zimmer mit einem großen Fenster.']],
    c: ['nach „is" bleibt das Adjektiv ohne -e', 'vor einem de-Wort mit -e: een kleine kamer', 'het-Wort mit „een" ohne -e: een groot raam'],
    r: 'Das -e fällt nur weg bei het-Wort plus unbestimmtem Artikel: een groot huis.' },

  { id: 'nl-eten', ph: 2, t: 'Sage, was du gern isst und was du nicht magst.', w: ['lekker', 'niet'],
    m: [['Ik vind kaas lekker.', 'Ich mag Käse.'],
        ['Ik vind kaas lekker, maar ik hou niet van vis.', 'Ich mag Käse, aber Fisch mag ich nicht.']],
    c: ['„lekker vinden" für Essen, „leuk vinden" für Dinge und Menschen', '„houden van" für mögen, mit „niet" dahinter', 'kein Artikel vor dem Stoffnamen'],
    r: 'Mögen heißt bei Essen „lekker vinden", sonst „leuk vinden" oder „houden van".' },

  { id: 'nl-geen', ph: 2, t: 'Sage, dass du heute keine Zeit hast, aber morgen schon.', w: ['geen', 'morgen'],
    m: [['Vandaag heb ik geen tijd.', 'Heute habe ich keine Zeit.'],
        ['Vandaag heb ik geen tijd, maar morgen wel.', 'Heute habe ich keine Zeit, morgen aber schon.']],
    c: ['„geen" vor dem Substantiv ohne Artikel', 'nach „vandaag" steht das Verb vor dem Subjekt', '„wel" ist die Gegenform zu „niet"'],
    r: 'geen verneint Substantive ohne Artikel, niet alles andere.' },

  { id: 'nl-hotel', ph: 2, t: 'Sage an der Rezeption, dass du eine Reservierung hast.', w: ['ik heb', 'de reservering'],
    m: [['Ik heb een reservering.', 'Ich habe eine Reservierung.'],
        ['Goedemiddag, ik heb een reservering op naam van Koop.', 'Guten Tag, ich habe eine Reservierung auf den Namen Koop.']],
    c: ['„op naam van" ist die feste Wendung', '„een reservering", de-Wort', 'Tageszeit-Gruß statt „hallo" an der Rezeption'],
    r: 'Im Förmlichen „goedemiddag" und „u", nicht „hoi" und „jij".' },

  { id: 'nl-voorstellen', ph: 3, t: 'Stelle dich in einer Arbeitsgruppe vor: Name, Studium, warum du hier bist.', w: ['ik studeer', 'omdat'],
    m: [['Ik heet Julian en ik studeer voeding.', 'Ich heiße Julian und studiere Ernährung.'],
        ['Ik heet Julian. Ik studeer voeding in Duitsland en ik ben hier omdat ik het onderzoek interessant vind.', 'Ich heiße Julian. Ich studiere Ernährung in Deutschland und bin hier, weil ich die Forschung interessant finde.']],
    c: ['im Nebensatz nach „omdat" steht das Verb am Ende: … interessant vind', 'drei kurze Sätze statt eines langen', '„studeren" ohne Artikel vor dem Fach'],
    r: 'Nach omdat, dat, als wandert das Verb ans Satzende — genau wie im Deutschen.' },

  { id: 'nl-werk', ph: 3, t: 'Erkläre in einem Satz, woran du arbeitest.', w: ['het onderzoek', 'werken aan'],
    m: [['Ik werk aan een onderzoek over macrofagen.', 'Ich arbeite an einer Untersuchung über Makrophagen.'],
        ['Ik werk aan onderzoek naar ontsteking in bloedvaten.', 'Ich arbeite an Forschung zu Entzündung in Blutgefäßen.']],
    c: ['„werken aan" für das Thema, „werken bij" für den Arbeitgeber', '„onderzoek naar" für den Gegenstand der Forschung', 'Fachwörter ähneln dem Deutschen — trotzdem niederländisch aussprechen'],
    r: 'Die Präposition gehört zum Verb: werken aan, onderzoek naar, kijken naar.' },

  { id: 'nl-mening', ph: 3, t: 'Sage, was du von einem Vorschlag hältst.', w: ['volgens mij', 'vinden'],
    m: [['Volgens mij is dat een goed idee.', 'Meiner Meinung nach ist das eine gute Idee.'],
        ['Ik vind het een goed idee, maar het is wel duur.', 'Ich finde es eine gute Idee, aber es ist teuer.']],
    c: ['nach „volgens mij" steht das Verb vor dem Subjekt: is dat', '„idee" ist ein het-Wort: een goed idee, ohne -e', '„vinden" für die eigene Bewertung'],
    r: '„Volgens mij" besetzt die erste Stelle — also folgt das Verb, dann das Subjekt.' },

  { id: 'nl-eens', ph: 3, t: 'Stimme zu und widersprich anschließend höflich.', w: ['ik ben het eens', 'maar'],
    m: [['Ik ben het met je eens.', 'Ich stimme dir zu.'],
        ['Ik ben het met je eens, maar ik ben niet zeker over de cijfers.', 'Ich stimme dir zu, bin mir bei den Zahlen aber nicht sicher.']],
    c: ['die Wendung lautet „het eens zijn met"', '„niet zeker over" für Unsicherheit', '„maar" leitet den Einwand ein, ohne die Stellung zu ändern'],
    r: 'Zustimmen heißt „het eens zijn met iemand" — das „het" gehört dazu.' },

  { id: 'nl-afspraak', ph: 3, t: 'Schlage ein Treffen für morgen vor.', w: ['afspreken', 'zullen we'],
    m: [['Zullen we morgen afspreken?', 'Sollen wir uns morgen treffen?'],
        ['Zullen we morgen om negen uur afspreken, voor de vergadering?', 'Sollen wir uns morgen um neun treffen, vor der Besprechung?']],
    c: ['„zullen we" ist der übliche Vorschlag', 'der Infinitiv „afspreken" steht am Ende', '„voor" für zeitlich davor'],
    r: 'Vorschläge beginnen mit „Zullen we …?" — wörtlich „Sollen wir …?".' },

  { id: 'nl-hulp', ph: 3, t: 'Biete deine Hilfe an und frage höflich nach.', w: ['helpen', 'zou'],
    m: [['Kan ik je helpen?', 'Kann ich dir helfen?'],
        ['Zou je me kunnen helpen met de cijfers?', 'Könntest du mir mit den Zahlen helfen?']],
    c: ['„zou … kunnen" ist die höfliche Bitte', '„helpen met" für die Sache', 'zwei Verben am Ende: kunnen helpen'],
    r: 'Höflichkeit entsteht über „zou" und „graag", nicht über eine Anredeform.' },

  { id: 'nl-telefoon', ph: 3, t: 'Sage, dass du jemanden morgen anrufst.', w: ['opbellen', 'morgen'],
    m: [['Ik bel je morgen op.', 'Ich rufe dich morgen an.'],
        ['Ik bel je morgenochtend even op over de afspraak.', 'Ich rufe dich morgen früh kurz wegen des Termins an.']],
    c: ['trennbares Verb: „bel" an zweiter Stelle, „op" ans Ende', '„even" macht es beiläufig und freundlich', '„over" für das Thema des Gesprächs'],
    r: 'Trennbare Verben trennen sich im Hauptsatz — wie im Deutschen.' },

  { id: 'nl-samenvatten', ph: 3, t: 'Fasse zusammen, was ihr beschlossen habt.', w: ['hebben', 'afgesproken'],
    m: [['We hebben afgesproken om met het water te beginnen.', 'Wir haben vereinbart, mit dem Wasser anzufangen.'],
        ['We hebben afgesproken dat we morgen beginnen.', 'Wir haben vereinbart, dass wir morgen anfangen.']],
    c: ['Partizip am Satzende: afgesproken', '„om … te" für die Absicht', 'in der dat-Variante steht das Verb hinten: dat we morgen beginnen'],
    r: 'Perfekt: hebben plus Partizip, und das Partizip steht am Ende.' },
];
