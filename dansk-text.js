/* Echo · Dänisch: Lesetexte mit Verständnisfragen (22.12.2026)

   Warum Lesen dazugehört: Karten bauen Wortschatz, aber nur zusammenhängender Text zeigt, wie die
   Wörter im Satz zusammenwirken — und genau daran scheitert Dänisch beim Hören. Deshalb steht zu
   jedem Text die Vorlesefunktion (auch langsam), die Übersetzung erst auf Klick, und danach Fragen,
   die eine richtige Antwort haben.

   Felder: id · ph Phase (1–3) · t Titel · da Text · de Übersetzung
           n Wortnotizen [dänisch, deutsch] für die Stellen, die man sonst nachschlagen müsste
           q Fragen { q Frage auf Deutsch, a richtige Antwort, alt weitere gültige, w Begründung }
   Die Texte sind eigens geschrieben, kurz gehalten und bauen auf dem Wortschatz der jeweiligen Phase auf. */
window.DANSK_T = [
  { id: 'kaffe', ph: 1, t: 'På kaféen',
    da: 'Jeg går ind på en kafé i Kalundborg. Der er mange mennesker, men der er et bord ved vinduet. Jeg siger: „Hej, jeg vil gerne have en kop kaffe." Kvinden bag disken smiler og spørger: „Noget til kaffen?" Jeg forstår det ikke helt, og hun siger det igen, langsommere. Så forstår jeg: Hun spørger, om jeg vil have noget at spise. „Nej tak, kun kaffe," siger jeg. Det koster femogtredive kroner.',
    de: 'Ich gehe in ein Café in Kalundborg. Es sind viele Menschen da, aber es gibt einen Tisch am Fenster. Ich sage: „Hallo, ich hätte gern eine Tasse Kaffee." Die Frau hinter dem Tresen lächelt und fragt: „Etwas zum Kaffee?" Ich verstehe es nicht ganz, und sie sagt es noch einmal, langsamer. Dann verstehe ich: Sie fragt, ob ich etwas essen möchte. „Nein danke, nur Kaffee", sage ich. Es kostet fünfunddreißig Kronen.',
    n: [['bag disken', 'hinter dem Tresen'], ['smiler', 'lächelt'], ['spørger', 'fragt'], ['femogtredive', 'fünfunddreißig (5 und 30)']],
    q: [{ q: 'Wo sitzt er?', a: 'am fenster', alt: ['ved vinduet', 'an einem tisch am fenster'], w: '„et bord ved vinduet" — ein Tisch am Fenster.' },
        { q: 'Was fragt die Frau?', a: 'ob er etwas essen möchte', alt: ['ob er etwas zum kaffee will', 'etwas zum kaffee'], w: '„Noget til kaffen?" heißt wörtlich „Etwas zum Kaffee?" — also ob er etwas dazu essen möchte.' },
        { q: 'Wie viele Kronen kostet der Kaffee?', a: '35', alt: ['femogtredive', '35 kronen'], w: 'femogtredive: fem (5) og tredive (30) — Einer zuerst, dann der Zehner.' }] },

  { id: 'morgen', ph: 1, t: 'En helt almindelig morgen',
    da: 'Klokken er syv. Jeg står op, og det er mørkt udenfor. Jeg drikker te, ikke kaffe, og jeg læser nyhederne på telefonen i ti minutter. Så går jeg ud. Det regner lidt, men det er ikke koldt. Jeg kan godt lide morgenen, fordi der ikke er mange mennesker på gaden. Klokken otte er jeg på arbejde.',
    de: 'Es ist sieben Uhr. Ich stehe auf, und draußen ist es dunkel. Ich trinke Tee, keinen Kaffee, und lese zehn Minuten lang die Nachrichten auf dem Handy. Dann gehe ich hinaus. Es regnet ein wenig, aber es ist nicht kalt. Ich mag den Morgen, weil nicht viele Menschen auf der Straße sind. Um acht bin ich bei der Arbeit.',
    n: [['står op', 'stehe auf'], ['mørkt', 'dunkel'], ['nyhederne', 'die Nachrichten'], ['gaden', 'die Straße']],
    q: [{ q: 'Was trinkt er morgens?', a: 'tee', alt: ['te'], w: '„Jeg drikker te, ikke kaffe."' },
        { q: 'Warum mag er den Morgen?', a: 'weil nicht viele menschen auf der straße sind', alt: ['weil wenig los ist', 'weil kaum menschen unterwegs sind'], w: '„fordi der ikke er mange mennesker på gaden".' },
        { q: 'Wie heißt „es regnet" auf Dänisch?', a: 'det regner', alt: [], w: 'Wie im Deutschen mit unpersönlichem „det".' }] },

  { id: 'tog', ph: 2, t: 'Toget til København',
    da: 'Toget til København kører klokken halv ni. Jeg er på stationen klokken otte, fordi jeg ikke kan lide at have travlt. Billetten koster to hundrede kroner. I toget sidder jeg ved vinduet og ser på landskabet. Det tager halvanden time. En mand spørger, om pladsen ved siden af er fri. „Ja, værsgo," siger jeg.',
    de: 'Der Zug nach Kopenhagen fährt um halb neun. Ich bin um acht am Bahnhof, weil ich es nicht mag, in Eile zu sein. Die Fahrkarte kostet zweihundert Kronen. Im Zug sitze ich am Fenster und schaue auf die Landschaft. Es dauert anderthalb Stunden. Ein Mann fragt, ob der Platz nebenan frei ist. „Ja, bitte sehr", sage ich.',
    n: [['have travlt', 'in Eile sein'], ['halvanden time', 'anderthalb Stunden'], ['ved siden af', 'daneben'], ['værsgo', 'bitte sehr']],
    q: [{ q: 'Um wie viel Uhr fährt der Zug?', a: '8:30', alt: ['830', '8.30', 'halb neun', 'halv ni'], w: '„halv ni" heißt halb neun, also 8:30 — nicht 9:30.' },
        { q: 'Wie lange dauert die Fahrt?', a: 'anderthalb stunden', alt: ['1,5 stunden', '90 minuten', 'halvanden time'], w: '„halvanden" heißt anderthalb — wörtlich „halb zwei".' },
        { q: 'Was antwortet er dem Mann?', a: 'ja bitte sehr', alt: ['ja værsgo', 'ja, der platz ist frei'], w: '„værsgo" ist das dänische „bitte sehr" beim Anbieten.' }] },

  { id: 'indkoeb', ph: 2, t: 'Indkøb om lørdagen',
    da: 'Om lørdagen handler jeg ind. Jeg køber brød, ost, æg og lidt frugt. Osten er dyr, men den er god. Ved kassen spørger manden, om jeg vil have en pose. Jeg siger nej, fordi jeg har min egen med. Jeg betaler med kort. Bagefter går jeg hjem og laver mad. Om aftenen kommer en ven forbi, og vi spiser sammen.',
    de: 'Samstags kaufe ich ein. Ich kaufe Brot, Käse, Eier und etwas Obst. Der Käse ist teuer, aber er ist gut. An der Kasse fragt der Mann, ob ich eine Tüte möchte. Ich sage nein, weil ich meine eigene dabei habe. Ich bezahle mit Karte. Danach gehe ich nach Hause und koche. Am Abend kommt ein Freund vorbei, und wir essen zusammen.',
    n: [['handler ind', 'kaufe ein'], ['æg', 'Eier'], ['en pose', 'eine Tüte'], ['forbi', 'vorbei']],
    q: [{ q: 'Warum will er keine Tüte?', a: 'weil er seine eigene dabei hat', alt: ['er hat eine eigene dabei', 'er hat seine eigene mit'], w: '„fordi jeg har min egen med".' },
        { q: 'Wie bezahlt er?', a: 'mit karte', alt: ['med kort', 'karte'], w: '„Jeg betaler med kort."' },
        { q: 'Was heißt „bagefter"?', a: 'danach', alt: ['hinterher', 'anschließend'], w: 'bagefter = danach, hinterher.' }] },

  { id: 'vejret', ph: 2, t: 'Vejret i december',
    da: 'I december er det mørkt næsten hele dagen. Solen står op klokken otte og går ned klokken fire. Det blæser meget, og nogle dage regner det fra morgen til aften. Danskerne siger, at der ikke findes dårligt vejr, kun dårligt tøj. Jeg tror, de har ret. Når jeg har en god jakke på, er det faktisk helt fint at gå en tur ved vandet.',
    de: 'Im Dezember ist es fast den ganzen Tag dunkel. Die Sonne geht um acht auf und um vier unter. Es weht stark, und an manchen Tagen regnet es von morgens bis abends. Die Dänen sagen, es gebe kein schlechtes Wetter, nur schlechte Kleidung. Ich glaube, sie haben recht. Wenn ich eine gute Jacke anhabe, ist es eigentlich ganz schön, am Wasser spazieren zu gehen.',
    n: [['blæser', 'weht, stürmt'], ['tøj', 'Kleidung'], ['har ret', 'recht haben'], ['gå en tur', 'spazieren gehen']],
    q: [{ q: 'Wann geht die Sonne im Dezember unter?', a: '16 uhr', alt: ['vier uhr', '4', '16:00', 'klokken fire'], w: '„går ned klokken fire" — um vier Uhr nachmittags.' },
        { q: 'Was sagen die Dänen über das Wetter?', a: 'es gibt kein schlechtes wetter nur schlechte kleidung', alt: ['kein schlechtes wetter, nur schlechte kleidung'], w: 'Ein feststehender Spruch: „der findes ikke dårligt vejr, kun dårligt tøj".' },
        { q: 'Was heißt „at have ret"?', a: 'recht haben', alt: ['recht zu haben'], w: 'Vorsicht: „ret" heißt auch „ziemlich" und „Gericht" (Speise).' }] },

  { id: 'arbejde', ph: 3, t: 'Første dag i laboratoriet',
    da: 'Min første dag starter klokken ni. En kollega viser mig rundt og forklarer, hvor tingene står. Jeg forstår omkring halvdelen, men hun taler langsomt, når jeg beder om det. Vi arbejder med celler, og alt skal skrives ned med det samme. Om eftermiddagen spørger min vejleder, hvad jeg synes. Jeg siger, at det er meget nyt, men at jeg gerne vil lære det.',
    de: 'Mein erster Tag beginnt um neun. Eine Kollegin zeigt mir alles und erklärt, wo die Dinge stehen. Ich verstehe etwa die Hälfte, aber sie spricht langsam, wenn ich darum bitte. Wir arbeiten mit Zellen, und alles muss sofort aufgeschrieben werden. Am Nachmittag fragt meine Betreuerin, was ich denke. Ich sage, dass es sehr neu ist, aber dass ich es gern lernen möchte.',
    n: [['viser mig rundt', 'zeigt mir alles'], ['beder om', 'bitte um'], ['med det samme', 'sofort'], ['vejleder', 'Betreuer, Betreuerin']],
    q: [{ q: 'Wie viel versteht er ungefähr?', a: 'die hälfte', alt: ['etwa die hälfte', 'halvdelen', '50 prozent'], w: '„omkring halvdelen" — ungefähr die Hälfte.' },
        { q: 'Was heißt „med det samme"?', a: 'sofort', alt: ['gleich', 'unmittelbar'], w: 'Feste Wendung, wörtlich „mit demselben".' },
        { q: 'Was antwortet er seiner Betreuerin?', a: 'dass es sehr neu ist aber dass er es gern lernen will', alt: ['es ist neu aber er will es lernen', 'dass es neu ist und er es lernen möchte'], w: 'Zwei Nebensätze mit „at": at det er meget nyt, men at jeg gerne vil lære det.' }] },

  { id: 'moede', ph: 3, t: 'Et møde med for mange meninger',
    da: 'Vi sidder seks personer omkring bordet. Alle har en mening, og alle taler på samme tid. Jeg siger ikke noget i ti minutter, fordi jeg tænker på, hvordan jeg skal sige det. Til sidst siger jeg: „Må jeg stille et spørgsmål?" Der bliver stille. Jeg spørger, om vi er enige om målet, før vi taler om metoden. Min kollega griner og siger, at det var et godt spørgsmål.',
    de: 'Wir sitzen zu sechst um den Tisch. Alle haben eine Meinung, und alle reden gleichzeitig. Ich sage zehn Minuten lang nichts, weil ich darüber nachdenke, wie ich es sagen soll. Schließlich sage ich: „Darf ich eine Frage stellen?" Es wird still. Ich frage, ob wir uns über das Ziel einig sind, bevor wir über die Methode sprechen. Mein Kollege lacht und sagt, das sei eine gute Frage gewesen.',
    n: [['en mening', 'eine Meinung'], ['til sidst', 'schließlich'], ['enige om', 'einig über'], ['griner', 'lacht']],
    q: [{ q: 'Warum sagt er zuerst nichts?', a: 'weil er überlegt wie er es sagen soll', alt: ['er denkt darüber nach wie er es sagt', 'er überlegt sich die formulierung'], w: '„fordi jeg tænker på, hvordan jeg skal sige det".' },
        { q: 'Was fragt er die Runde?', a: 'ob sie sich über das ziel einig sind', alt: ['ob sie einig über das ziel sind', 'ob man sich über das ziel einig ist'], w: '„om vi er enige om målet" — beachte die feste Verbindung „enig om".' },
        { q: 'Was heißt „til sidst"?', a: 'schließlich', alt: ['zum schluss', 'am ende'], w: 'til sidst = schließlich, zum Schluss.' }] },

  { id: 'hygge', ph: 3, t: 'Hvad hygge egentlig betyder',
    da: 'Udlændinge tror ofte, at hygge betyder stearinlys og tæpper. Det er en del af det, men ikke hele billedet. Hygge handler mest om, at ingen skal føle sig udenfor. Derfor taler danskere sjældent om noget, der kan skabe konflikt, når de hygger sig. Nogle synes, det er varmt og trygt. Andre synes, det er svært at komme ind i en gruppe, hvor alle allerede hygger sig.',
    de: 'Ausländer glauben oft, dass Hygge Kerzen und Decken bedeutet. Das ist ein Teil davon, aber nicht das ganze Bild. Bei Hygge geht es vor allem darum, dass sich niemand ausgeschlossen fühlen soll. Deshalb sprechen Dänen selten über etwas, das Konflikt erzeugen kann, wenn sie es sich gemütlich machen. Manche finden das warm und geborgen. Andere finden es schwierig, in eine Gruppe hineinzukommen, in der schon alle hyggen.',
    n: [['udlændinge', 'Ausländer'], ['stearinlys', 'Kerzen'], ['føle sig udenfor', 'sich ausgeschlossen fühlen'], ['trygt', 'geborgen, sicher']],
    q: [{ q: 'Worum geht es bei Hygge laut Text vor allem?', a: 'dass sich niemand ausgeschlossen fühlt', alt: ['dass niemand ausgeschlossen ist', 'niemand soll sich ausgeschlossen fühlen'], w: '„at ingen skal føle sig udenfor" — der Kern des Textes, nicht die Kerzen.' },
        { q: 'Was ist laut Text die Kehrseite?', a: 'es ist schwer in eine gruppe hineinzukommen', alt: ['schwer in eine gruppe zu kommen', 'man kommt schwer hinein'], w: '„svært at komme ind i en gruppe, hvor alle allerede hygger sig".' },
        { q: 'Was heißt „sjældent"?', a: 'selten', alt: [], w: 'sjældent = selten. Gegenteil: ofte.' }] },
];
