/* Echo · Dänisch: Sprechaufgaben mit Musterlösungen (22.12.2026)

   Warum so und nicht als freies „bau einen Satz": Produktion ohne Rückmeldung festigt auch Fehler.
   Wirksam ist die Reihenfolge erst selbst erzeugen, dann mit einem Muster vergleichen und die
   Abweichung bemerken — darum kommt die Lösung erst nach dem eigenen Versuch, und darum steht
   neben jedem Muster eine kurze Prüfliste mit genau den Regeln, an denen Deutschsprachige im
   Dänischen scheitern (Verb an zweiter Stelle, Stellung von „ikke", kein Artikel beim Beruf).

   Felder: id · ph Phase (1–3) · t Aufgabe auf Deutsch · w Zielwörter, die vorkommen sollen
           m Muster [dänisch, deutsch] (zwei Fassungen: knapp und ausgebaut)
           c Prüfliste (je ein Punkt, den der eigene Satz erfüllen sollte)
           r Regel, die diese Aufgabe trainiert (kurz)
   Die Sätze sind einfaches Alltags- und Konferenzdänisch, bewusst kurz gehalten. */
window.DANSK_S = [
  { id: 'hilsen', ph: 1, t: 'Begrüße jemanden und sage, wie du heißt.', w: ['hej', 'hedder'],
    m: [['Hej, jeg hedder Julian.', 'Hallo, ich heiße Julian.'],
        ['Hej! Jeg hedder Julian. Hvad hedder du?', 'Hallo! Ich heiße Julian. Wie heißt du?']],
    c: ['Verb an zweiter Stelle: „jeg hedder"', 'kein „bin" wie im Deutschen — „hedder" trägt die Aussage', 'Frage mit „hvad" vorn, Verb direkt danach'],
    r: 'Aussagesatz: Subjekt, Verb, Rest. Das Verb steht immer an zweiter Stelle.' },

  { id: 'herkunft', ph: 1, t: 'Sage, woher du kommst und dass du Deutscher bist.', w: ['kommer', 'fra'],
    m: [['Jeg kommer fra Tyskland.', 'Ich komme aus Deutschland.'],
        ['Jeg kommer fra Tyskland, men jeg bor i Lübeck.', 'Ich komme aus Deutschland, aber ich wohne in Lübeck.']],
    c: ['„fra" für Herkunft, nicht „af"', 'Ländername groß, aber ohne Artikel', 'nach „men" folgt wieder Subjekt und Verb'],
    r: 'Herkunft mit „komme fra". Nach „men" beginnt ein neuer Hauptsatz.' },

  { id: 'beruf', ph: 1, t: 'Sage, dass du Student bist.', w: ['er', 'studerende'],
    m: [['Jeg er studerende.', 'Ich bin Student.'],
        ['Jeg er studerende, og jeg arbejder på et laboratorium.', 'Ich bin Student, und ich arbeite in einem Labor.']],
    c: ['kein Artikel vor dem Beruf: nicht „en studerende"', '„på" für den Arbeitsort', '„og" verbindet, ohne die Wortstellung zu drehen'],
    r: 'Beim Beruf steht im Dänischen kein unbestimmter Artikel.' },

  { id: 'hoeflich', ph: 1, t: 'Bitte jemanden höflich, etwas zu wiederholen.', w: ['kan', 'tak'],
    m: [['Kan du sige det igen, tak?', 'Kannst du das bitte noch einmal sagen?'],
        ['Undskyld, kan du gentage det? Jeg forstod det ikke.', 'Entschuldigung, kannst du das wiederholen? Ich habe es nicht verstanden.']],
    c: ['Frage ohne Fragewort: Verb zuerst', '„tak" am Ende, nicht „venligst"', '„ikke" steht nach dem Verb'],
    r: 'Ja-Nein-Frage: Verb an den Anfang, Subjekt dahinter.' },

  { id: 'verstehen', ph: 1, t: 'Sage, dass du nicht alles verstanden hast.', w: ['forstår', 'ikke'],
    m: [['Jeg forstår det ikke helt.', 'Ich verstehe es nicht ganz.'],
        ['Undskyld, jeg forstår ikke, hvad du mener.', 'Entschuldigung, ich verstehe nicht, was du meinst.']],
    c: ['„ikke" steht nach dem gebeugten Verb', 'Objekt „det" kommt vor „ikke"', 'nach „hvad" folgt ein Nebensatz'],
    r: 'Im Hauptsatz steht „ikke" direkt nach dem Verb — anders als im Deutschen am Satzende.' },

  { id: 'sprache', ph: 1, t: 'Frage, ob dein Gegenüber Englisch spricht, und entschuldige dein Dänisch.', w: ['taler', 'lidt'],
    m: [['Taler du engelsk? Jeg taler kun lidt dansk.', 'Sprichst du Englisch? Ich spreche nur wenig Dänisch.'],
        ['Taler du engelsk? Mit dansk er ikke så godt endnu.', 'Sprichst du Englisch? Mein Dänisch ist noch nicht so gut.']],
    c: ['Sprachen klein geschrieben: „engelsk", „dansk"', 'Verb zuerst in der Frage', '„kun lidt" vor dem Objekt'],
    r: 'Sprachbezeichnungen schreibt man klein und ohne Artikel.' },

  { id: 'bestellen', ph: 2, t: 'Bestelle höflich einen Kaffee.', w: ['vil', 'gerne'],
    m: [['Jeg vil gerne have en kop kaffe.', 'Ich hätte gern eine Tasse Kaffee.'],
        ['En kop kaffe, tak. Og et glas vand.', 'Eine Tasse Kaffee, bitte. Und ein Glas Wasser.']],
    c: ['„vil gerne have" ist die höfliche Form, nicht „jeg vil"', '„en" vor kop, „et" vor glas — zwei Geschlechter', '„tak" ersetzt „bitte" beim Bestellen'],
    r: 'Höflich bestellen heißt „jeg vil gerne have". „Jeg vil" allein klingt fordernd.' },

  { id: 'preis', ph: 2, t: 'Frage, was etwas kostet, und sage, dass es teuer ist.', w: ['koster', 'dyrt'],
    m: [['Hvad koster det?', 'Was kostet das?'],
        ['Hvad koster billetten? Det er ret dyrt.', 'Was kostet die Fahrkarte? Das ist ziemlich teuer.']],
    c: ['nach „hvad" steht sofort das Verb', 'bestimmte Form als Endung: „billetten", nicht „den billet"', '„ret" vor dem Adjektiv'],
    r: 'Der bestimmte Artikel hängt als Endung am Wort: billet → billetten.' },

  { id: 'weg', ph: 2, t: 'Frage nach dem Weg zum Bahnhof.', w: ['hvor', 'stationen'],
    m: [['Undskyld, hvor er stationen?', 'Entschuldigung, wo ist der Bahnhof?'],
        ['Undskyld, hvordan kommer jeg til stationen?', 'Entschuldigung, wie komme ich zum Bahnhof?']],
    c: ['„hvor" fragt nach dem Ort, „hvordan" nach der Art', 'nach dem Fragewort kommt das Verb', '„til" für die Richtung'],
    r: 'Fragewort, Verb, Subjekt — in dieser Reihenfolge.' },

  { id: 'zeit', ph: 2, t: 'Sage, wann dein Zug fährt.', w: ['toget', 'klokken'],
    m: [['Toget kører klokken ti.', 'Der Zug fährt um zehn Uhr.'],
        ['Mit tog kører klokken halv ni i morgen tidlig.', 'Mein Zug fährt morgen früh um halb neun.']],
    c: ['„klokken" für die Uhrzeit, nicht „om"', '„halv ni" heißt halb neun, also 8:30 — wie im Deutschen', 'Zeitangabe hinten, wenn der Satz mit dem Subjekt beginnt'],
    r: 'Uhrzeiten mit „klokken". Vorsicht bei den Zahlen ab 50 — das Dänische zählt in Zwanzigern.' },

  { id: 'inversion', ph: 2, t: 'Sage, dass du morgen nach Kalundborg fährst — und stelle die Zeitangabe nach vorn.', w: ['i morgen', 'skal'],
    m: [['I morgen skal jeg til Kalundborg.', 'Morgen fahre ich nach Kalundborg.'],
        ['I morgen tidlig skal jeg til Kalundborg med toget.', 'Morgen früh fahre ich mit dem Zug nach Kalundborg.']],
    c: ['steht die Zeit vorn, folgt sofort das Verb', 'das Subjekt rutscht hinter das Verb: „skal jeg"', '„til" für das Ziel, „med" für das Verkehrsmittel'],
    r: 'Das ist die wichtigste Regel: Was auch immer vorn steht — das Verb bleibt an zweiter Stelle, das Subjekt weicht nach hinten.' },

  { id: 'essen', ph: 2, t: 'Sage, was du gern isst und was nicht.', w: ['kan lide', 'ikke'],
    m: [['Jeg kan godt lide fisk.', 'Ich mag Fisch.'],
        ['Jeg kan godt lide fisk, men jeg kan ikke lide øl.', 'Ich mag Fisch, aber ich mag kein Bier.']],
    c: ['„kan lide" ist eine feste Wendung für mögen', '„godt" verstärkt, „ikke" verneint — beide zwischen „kan" und „lide"', 'kein Artikel vor dem Stoffnamen'],
    r: '„Mögen" heißt „kunne lide". Verneint: „kan ikke lide".' },

  { id: 'hotel', ph: 2, t: 'Sage an der Rezeption, dass du eine Reservierung hast.', w: ['har', 'reservation'],
    m: [['Jeg har en reservation.', 'Ich habe eine Reservierung.'],
        ['Goddag, jeg har en reservation i mit navn, Koop.', 'Guten Tag, ich habe eine Reservierung auf meinen Namen, Koop.']],
    c: ['„en reservation" — Geschlecht n-Wort', '„i mit navn" statt der deutschen Wendung „auf meinen Namen"', '„goddag" ist die förmliche Begrüßung'],
    r: 'Possessiv richtet sich nach dem Geschlecht: mit navn (et-Wort), min bil (en-Wort).' },

  { id: 'vorstellen', ph: 3, t: 'Stelle dich in einer Arbeitsgruppe vor: Name, Studium, warum du hier bist.', w: ['hedder', 'studerer'],
    m: [['Jeg hedder Julian, og jeg studerer ernæring.', 'Ich heiße Julian und studiere Ernährung.'],
        ['Jeg hedder Julian. Jeg studerer ernæring i Tyskland, og jeg er her for at lære noget nyt.', 'Ich heiße Julian. Ich studiere Ernährung in Deutschland, und ich bin hier, um etwas Neues zu lernen.']],
    c: ['drei kurze Sätze schlagen einen langen', '„for at" plus Grundform für die Absicht', 'Fachgebiet ohne Artikel'],
    r: 'Absicht ausdrücken: „for at" plus Infinitiv — ich bin hier, um zu …' },

  { id: 'arbeit', ph: 3, t: 'Erkläre in einem Satz, woran du im Labor arbeitest.', w: ['arbejder', 'med'],
    m: [['Jeg arbejder med makrofager.', 'Ich arbeite mit Makrophagen.'],
        ['Jeg arbejder med makrofager og betændelse i blodkar.', 'Ich arbeite mit Makrophagen und Entzündung in Blutgefäßen.']],
    c: ['„arbejde med" für das Thema, „arbejde på" für den Ort', 'Fachwörter bleiben oft fast gleich — aussprechen, nicht übersetzen', 'kein Artikel im Plural ohne Bestimmung'],
    r: '„med" für den Gegenstand der Arbeit, „på" für den Arbeitsplatz.' },

  { id: 'meinung', ph: 3, t: 'Sage, was du von einem Vorschlag hältst.', w: ['synes', 'god'],
    m: [['Jeg synes, det er en god idé.', 'Ich finde, das ist eine gute Idee.'],
        ['Jeg synes, idéen er god, men den er dyr.', 'Ich finde, die Idee ist gut, aber sie ist teuer.']],
    c: ['„synes" für die eigene Meinung, „tror" fürs Vermuten', 'nach dem Komma folgt ein ganzer Satz', 'Adjektiv richtet sich nach dem Geschlecht: god idé, godt forslag'],
    r: '„synes" heißt finden im Sinne von bewerten, „tror" heißt glauben im Sinne von vermuten.' },

  { id: 'zustimmen', ph: 3, t: 'Stimme zu und widersprich anschließend höflich.', w: ['enig', 'men'],
    m: [['Jeg er enig.', 'Ich stimme zu.'],
        ['Jeg er enig i det første, men jeg er ikke sikker på tallene.', 'Ich stimme dem Ersten zu, aber bei den Zahlen bin ich nicht sicher.']],
    c: ['„enig i" etwas, „enig med" jemandem', '„ikke" nach dem Verb „er"', '„sikker på" ist die feste Verbindung'],
    r: 'Präpositionen gehören zum Wort: enig i, enig med, sikker på.' },

  { id: 'frage', ph: 3, t: 'Frage jemanden nach seiner Einschätzung.', w: ['hvad', 'synes'],
    m: [['Hvad synes du om det?', 'Was hältst du davon?'],
        ['Hvad synes du om løsningen — er den realistisk?', 'Was hältst du von der Lösung — ist sie realistisch?']],
    c: ['„synes om" für die Bewertung einer Sache', 'Fragewort, Verb, Subjekt', '„den" verweist auf ein en-Wort, „det" auf ein et-Wort'],
    r: 'Rückverweise richten sich nach dem Geschlecht: den (en-Wort), det (et-Wort).' },

  { id: 'termin', ph: 3, t: 'Schlage ein Treffen für morgen vor.', w: ['mødes', 'i morgen'],
    m: [['Kan vi mødes i morgen?', 'Können wir uns morgen treffen?'],
        ['Skal vi mødes i morgen klokken ni, før oplægget?', 'Sollen wir uns morgen um neun treffen, vor dem Vortrag?']],
    c: ['„mødes" ist von sich aus gegenseitig — kein „os"', 'Verb zuerst in der Frage', '„før" für zeitlich davor'],
    r: 'Verben auf -s sind gegenseitig: mødes, ses, snakkes.' },

  { id: 'danke', ph: 3, t: 'Bedanke dich am Ende eines Tages und sage, dass du dich auf morgen freust.', w: ['tak', 'glæder'],
    m: [['Tak for i dag.', 'Danke für heute.'],
        ['Tak for i dag — jeg glæder mig til i morgen.', 'Danke für heute — ich freue mich auf morgen.']],
    c: ['„tak for" plus Zeitangabe', '„glæde sig til" mit „mig" bei ich', '„i dag", „i morgen" ohne Präposition davor'],
    r: 'Sich freuen auf: „glæde sig til". Das Reflexivpronomen richtet sich nach der Person.' },

  { id: 'hilfe', ph: 3, t: 'Biete jemandem deine Hilfe an.', w: ['kan', 'hjælpe'],
    m: [['Skal jeg hjælpe dig?', 'Soll ich dir helfen?'],
        ['Jeg kan godt hjælpe med tallene, hvis du vil.', 'Ich kann bei den Zahlen helfen, wenn du magst.']],
    c: ['nach Modalverb folgt die Grundform ohne „at"', '„hjælpe med" für die Sache, „hjælpe nogen" für die Person', '„hvis" leitet die Bedingung ein'],
    r: 'Nach kan, skal, vil, må steht der Infinitiv ohne „at".' },

  { id: 'wiederholen', ph: 3, t: 'Fasse in einem Satz zusammen, was ihr beschlossen habt.', w: ['vi', 'har'],
    m: [['Vi har besluttet at starte med vandet.', 'Wir haben beschlossen, mit dem Wasser anzufangen.'],
        ['Vi har besluttet at starte med vandet og se på energien bagefter.', 'Wir haben beschlossen, mit dem Wasser anzufangen und danach auf die Energie zu schauen.']],
    c: ['Perfekt mit „har" plus Partizip', 'nach „at" die Grundform', '„bagefter" für danach'],
    r: 'Perfekt: har + Partizip. Beim zweiten Verb genügt „at" einmal.' },

  { id: 'smalltalk', ph: 3, t: 'Frage, woher jemand kommt, und reagiere auf die Antwort.', w: ['hvor', 'fra'],
    m: [['Hvor kommer du fra?', 'Woher kommst du?'],
        ['Hvor kommer du fra? Nå, det har jeg aldrig været.', 'Woher kommst du? Ach, da war ich noch nie.']],
    c: ['„hvor … fra" wird auseinandergezogen', '„nå" ist das dänische Reaktionswort', 'bei vorangestelltem „det" rutscht das Subjekt hinter das Verb'],
    r: 'Die Präposition bleibt am Satzende: Hvor kommer du fra?' },
];
