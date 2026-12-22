/* Laborgrundlagen, Vertiefung (22.12.2026): baut auf den ersten elf Themen auf und geht tiefer.
   Gleiche Struktur wie labor-data.js; wird nach dieser Datei geladen und hängt sich an dieselbe Liste an.
   Lehrbuch- und Literaturwissen; Quellenangaben sind Einstiegspunkte, keine Belege für jeden Satz. */
(() => {
  const L = window.LABOR || (window.LABOR = { weeks: [], topics: [] });
  L.topics = L.topics.concat([

    { id: 'lipid', s: 1, t: 'Cholesterin im Makrophagen und die Schaumzelle', em: '🧈',
      txt: [
        ['Hinein', 'Natives LDL wird über den LDL-Rezeptor aufgenommen, und dessen Zahl sinkt, wenn die Zelle genug Cholesterin hat — eine Rückkopplung, die vor Überladung schützt. Oxidiertes und anderweitig modifiziertes LDL umgeht sie: Es bindet an Scavenger-Rezeptoren, vor allem CD36 und SR-A (SCARB1/MSR1), und deren Expression wird durch Cholesterin nicht gedrosselt. Deshalb nimmt der Makrophage weiter auf, auch wenn er längst voll ist. Im Lysosom spaltet die saure Lipase die Cholesterinester; freies Cholesterin ist für die Zelle giftig, also verestert ACAT1 es wieder und legt es in Lipidtropfen ab. Diese Tropfen sind es, die im Mikroskop als Schaum erscheinen.'],
        ['Hinaus', 'Der Gegenweg heißt reverser Cholesterintransport. Die Esterhydrolase (nCEH) macht das Cholesterin wieder frei, ABCA1 gibt es an lipidarmes ApoA-I ab, ABCG1 an reifes HDL; SR-BI wirkt in beide Richtungen. Beide Transporter werden über die Kernrezeptoren LXRα und LXRβ hochgefahren, die durch Oxysterole aktiviert werden — die Zelle misst also ihre eigene Überladung und schaltet den Ausgang auf. Efferocytose ist für diesen Kreislauf eine Belastungsprobe: Mit jeder aufgenommenen Zelle kommt deren komplette Membran dazu. Funktioniert der Efflux nicht, staut sich Cholesterin, es kristallisiert, und Cholesterinkristalle aktivieren das NLRP3-Inflammasom, das IL-1β freisetzt — der Weg, an dem CANTOS ansetzte.'],
        ['Was das für dein Projekt heißt', 'Efferocytose und Lipidhaushalt sind nicht zwei Themen, sondern eins: LXR-Aktivierung erhöht zugleich MerTK und die Effluxkapazität. Wenn ein Knockdown die Aufnahme verändert, ist die Folgefrage, ob die Zelle mit der Lipidlast noch zurechtkommt. Sichtbar machen lässt sich das mit Oil-Red-O auf fixierten Zellen oder, lebend und besser quantifizierbar, mit BODIPY 493/503 im Fluoreszenzkanal; beides misst Lipidtropfen, nicht Aufnahme.']
      ],
      q: [
        ['Warum werden Makrophagen durch oxidiertes LDL zu Schaumzellen, durch natives LDL aber kaum?', 'Der LDL-Rezeptor wird bei genug Zellcholesterin herunterreguliert. Scavenger-Rezeptoren wie CD36 und SR-A unterliegen dieser Rückkopplung nicht und nehmen modifiziertes LDL ungebremst auf.'],
        ['Welche zwei Transporter geben Cholesterin ab, und an welchen Akzeptor jeweils?', 'ABCA1 an lipidarmes ApoA-I, ABCG1 an reifes HDL. Beide werden über LXR hochreguliert.'],
        ['Welche Verbindung besteht zwischen gestörtem Cholesterinefflux und Entzündung?', 'Freies Cholesterin kristallisiert bei Überladung; Cholesterinkristalle aktivieren das NLRP3-Inflammasom und damit die Freisetzung von IL-1β.']
      ],
      cards: [['Die zwei wichtigsten Scavenger-Rezeptoren der Schaumzellbildung?', 'CD36 und SR-A (MSR1).'],
        ['Warum ist freies Cholesterin in der Zelle ein Problem?', 'Es ist zytotoxisch und kristallisiert; deshalb verestert ACAT1 es zu Lipidtropfen.'],
        ['Welcher Kernrezeptor steuert den Cholesterinefflux?', 'LXR (α und β), aktiviert durch Oxysterole; er erhöht ABCA1 und ABCG1.'],
        ['Womit färbt man Lipidtropfen?', 'Oil-Red-O (fixiert) oder BODIPY 493/503 (auch lebend, fluoreszent).'],
        ['Was aktivieren Cholesterinkristalle?', 'Das NLRP3-Inflammasom, das IL-1β freisetzt.']],
      ask: 'Schauen wir neben der Aufnahme auch auf die Lipidlast, also Oil-Red-O oder BODIPY, oder bleibt das außen vor?' },

    { id: 'resolv', s: 1, t: 'Auflösung der Entzündung und anhaltende Efferocytose', em: '🕊',
      txt: [
        ['Auflösung ist aktiv', 'Eine Entzündung endet nicht, weil die Reize aufhören, sondern weil ein eigenes Programm sie beendet. Dazu gehört ein Wechsel der Lipidmediatoren: Aus denselben mehrfach ungesättigten Fettsäuren entstehen zunächst Prostaglandine und Leukotriene, später spezialisierte Mediatoren der Auflösung (SPMs) — Lipoxine aus Arachidonsäure, Resolvine der E-Reihe aus EPA, Resolvine der D-Reihe, Protectine und Maresine aus DHA. Sie bremsen den Einstrom von Neutrophilen und steigern die Efferocytose. Serhan und Kollegen haben dieses Feld seit den 1990er Jahren beschrieben.'],
        ['Der Bezug zur Ernährung', 'Das ist die Stelle, an der deine Ernährungsmedizin an dieses Projekt anschließt: Die Vorstufen EPA und DHA stammen aus der Nahrung. Dass die Mediatoren in Zellsystemen wirken, ist gut belegt; dass eine Supplementierung beim Menschen über diesen Weg kardiovaskuläre Ereignisse senkt, ist dagegen umstritten — REDUCE-IT (Icosapent-Ethyl) war positiv, STRENGTH nicht, und die Rolle des Mineralöl-Placebos in REDUCE-IT wird bis heute diskutiert. Diese Einordnung gehört dazu, wenn du den Bogen im Gespräch schlägst.'],
        ['Anhaltende Efferocytose', 'Ein Makrophage räumt im Gewebe nicht eine Zelle ab, sondern viele nacheinander. Diese „continual efferocytosis" verlangt, dass die Lipidlast des ersten Opfers verarbeitet ist, bevor das nächste kommt, und dass die Aufnahmemaschinerie wieder bereitsteht. In der Plaque bricht genau das zusammen. Im Assay ist das der Unterschied zwischen einem kurzen Puls und einem längeren Zeitfenster: Ein Effekt kann erst sichtbar werden, wenn die Zellen mehrfach aufnehmen müssen.']
      ],
      q: [
        ['Was unterscheidet SPMs von klassischen entzündungshemmenden Wirkstoffen?', 'Sie unterdrücken die Entzündung nicht, sondern aktivieren ein Auflösungsprogramm: weniger Neutrophileneinstrom, mehr Efferocytose, Rückkehr zum Ausgangszustand.'],
        ['Aus welchen Fettsäuren entstehen Resolvine der D- und der E-Reihe?', 'D-Reihe aus DHA, E-Reihe aus EPA.'],
        ['Warum kann ein längeres Assay-Fenster einen Effekt zeigen, den ein kurzer Puls verfehlt?', 'Bei anhaltender Efferocytose muss die Zelle die Lipidlast verarbeiten und die Maschinerie erneuern. Defekte darin werden erst sichtbar, wenn mehrfach aufgenommen wird.']
      ],
      cards: [['Was sind SPMs?', 'Spezialisierte Mediatoren der Auflösung: Lipoxine, Resolvine, Protectine, Maresine.'],
        ['Woraus entstehen Resolvine der E-Reihe?', 'Aus EPA (D-Reihe aus DHA).'],
        ['Was heißt continual efferocytosis?', 'Ein Makrophage nimmt mehrere apoptotische Zellen nacheinander auf; das verlangt Verarbeitung der Lipidlast und Erneuerung der Aufnahmemaschinerie.'],
        ['Welche zwei großen Omega-3-Studien kamen zu gegensätzlichen Ergebnissen?', 'REDUCE-IT positiv, STRENGTH ohne Nutzen; die Placebowahl in REDUCE-IT wird diskutiert.']],
      ask: 'Gibt es im Haus Interesse, Omega-3-Metabolite oder SPMs mit der Efferocytose zu verbinden?' },

    { id: 'metab', s: 1, t: 'Immunometabolismus: Stoffwechsel macht Phänotyp', em: '⚡',
      txt: [
        ['Zwei Stoffwechsellagen', 'Der Phänotyp eines Makrophagen hängt daran, wie er Energie gewinnt. M1-artige Zellen (LPS, IFN-γ) schalten auf Glykolyse um, obwohl Sauerstoff vorhanden ist, und drosseln die oxidative Phosphorylierung; der Citratzyklus wird an zwei Stellen unterbrochen, sodass sich Citrat und Succinat anstauen. Succinat stabilisiert HIF-1α, das die IL-1β-Produktion antreibt. Aus Citrat entsteht über IRG1/ACOD1 Itaconat, das selbst entzündungshemmend wirkt und derzeit viel untersucht wird. M2-artige Zellen (IL-4) dagegen laufen auf oxidativer Phosphorylierung und Fettsäureoxidation mit intaktem Citratzyklus.'],
        ['Warum das für Efferocytose zählt', 'Die Aufnahme einer ganzen Zelle ist ein Stoffwechselereignis: Aktinpolymerisation kostet ATP, und das aufgenommene Material liefert Fettsäuren, Cholesterin und Aminosäuren. Argininstoffwechsel trennt die Pole zusätzlich — iNOS (NO) auf der M1-Seite, Arginase-1 (Ornithin, Polyamine) auf der M2-Seite, allerdings beim Menschen weniger scharf als in der Maus, was ein häufiger Übertragungsfehler aus Mausarbeiten ist.'],
        ['Wie man es misst', 'Der übliche Weg ist ein Seahorse-Analysator: Er misst die extrazelluläre Ansäuerung (ECAR, Maß der Glykolyse) und die Sauerstoffverbrauchsrate (OCR, Maß der Atmung) in lebenden Zellen, mit gestaffelten Hemmstoffen (Oligomycin, FCCP, Rotenon/Antimycin). Einfacher und ohne Spezialgerät: Laktat im Überstand, NAD(P)H-abhängige Vitalitätstests oder gefärbte Mitochondrien. Falls deine Gruppe ein Seahorse hat, ist das eine naheliegende Zusatzfrage; ohne eines ist es eine Diskussion, keine Messung.']
      ],
      q: [
        ['Welche Stoffwechsellage gehört zu M1, welche zu M2?', 'M1: Glykolyse auch bei Sauerstoff, unterbrochener Citratzyklus, HIF-1α. M2: oxidative Phosphorylierung und Fettsäureoxidation.'],
        ['Wie hängen Succinat und IL-1β zusammen?', 'Angestautes Succinat stabilisiert HIF-1α, das die IL-1β-Expression antreibt.'],
        ['Was misst ein Seahorse-Analysator?', 'ECAR als Maß der Glykolyse und OCR als Maß der mitochondrialen Atmung, in lebenden Zellen über die Zeit.']
      ],
      cards: [['Welchen Stoffwechsel fahren M1-Makrophagen?', 'Glykolyse trotz Sauerstoff, mit unterbrochenem Citratzyklus.'],
        ['Welches Metabolit stabilisiert HIF-1α in M1?', 'Succinat.'],
        ['Was ist Itaconat?', 'Ein aus Citrat über IRG1/ACOD1 gebildetes, entzündungshemmendes Metabolit.'],
        ['iNOS oder Arginase-1 — welcher Pol?', 'iNOS M1, Arginase-1 M2; in der Maus deutlich schärfer als beim Menschen.'],
        ['Was sind ECAR und OCR?', 'Extrazelluläre Ansäuerungsrate (Glykolyse) und Sauerstoffverbrauchsrate (Atmung).']],
      ask: 'Habt ihr Zugang zu einem Seahorse, und wäre der Stoffwechsel nach Knockdown eine sinnvolle Zusatzfrage?' },

    { id: 'tam', s: 1, t: 'TAM-Rezeptoren: MerTK im Detail', em: '📡',
      txt: [
        ['Die Familie', 'TAM steht für Tyro3, AXL und MerTK — drei Rezeptortyrosinkinasen, die Phosphatidylserin nicht selbst binden, sondern über die Brückenmoleküle Gas6 und Protein S, die ihrerseits an PS andocken. Diese Zwischenschaltung ist der Grund, warum Serum im Medium eine Rolle spielt: Die Brückenmoleküle stammen zum Teil daraus. Nach der Bindung dimerisieren die Rezeptoren, autophosphorylieren sich und lösen über PI3K/Rac1 die Aktinumlagerung aus; parallel dämpfen sie über STAT1 und SOCS die Entzündungsantwort. Deshalb ist MerTK beides: Aufnahmerezeptor und Bremse der Entzündung.'],
        ['Die Arbeitsteilung', 'MerTK und AXL werden gegenläufig reguliert. MerTK herrscht im Ruhezustand und unter entzündungshemmenden Bedingungen vor, AXL wird unter Entzündung hochgefahren. Für dein System heißt das: Welcher Rezeptor den Ausschlag gibt, hängt von der Polarisation ab — ein weiterer Grund, M0 und M2 getrennt zu betrachten.'],
        ['Das Shedding', 'ADAM17 schneidet die extrazelluläre Domäne von MerTK ab. Übrig bleiben ein verkürzter Rezeptor und lösliches MerTK (solMER), das als Köder Gas6 wegfängt und so doppelt bremst. Ausgelöst wird das Shedding unter anderem durch oxidierte Lipide und LPS, also genau die Bedingungen der fortgeschrittenen Plaque. Praktisch wichtig: Ein Antikörper gegen die extrazelluläre Domäne kann im Western Blot und in der Färbung ein anderes Bild liefern als einer gegen den intrazellulären Teil, weil die Fragmente verschieden sind.']
      ],
      q: [
        ['Warum binden TAM-Rezeptoren Phosphatidylserin nicht direkt?', 'Sie brauchen die Brückenmoleküle Gas6 oder Protein S, die an PS binden und den Rezeptor vernetzen.'],
        ['Was macht ADAM17 mit MerTK, und warum bremst das doppelt?', 'Es spaltet die extrazelluläre Domäne ab. Der Rezeptor auf der Zelle fehlt, und das lösliche Fragment fängt zusätzlich Gas6 ab.'],
        ['Warum kann die Wahl des MerTK-Antikörpers das Ergebnis verändern?', 'Je nach Epitop erkennt er die volle Form, den verkürzten Rest oder das lösliche Fragment. Extrazelluläre und intrazelluläre Antikörper zeigen nach Shedding Unterschiedliches.']
      ],
      cards: [['Wofür steht TAM?', 'Tyro3, AXL, MerTK — Rezeptortyrosinkinasen der Efferocytose.'],
        ['Die zwei Brückenmoleküle der TAM-Rezeptoren?', 'Gas6 und Protein S.'],
        ['Welche Protease spaltet MerTK?', 'ADAM17; es entsteht lösliches MerTK, das Gas6 abfängt.'],
        ['MerTK oder AXL unter Entzündung?', 'AXL steigt unter Entzündung, MerTK überwiegt im ruhigen, entzündungshemmenden Zustand.']],
      ask: 'Welcher MerTK-Antikörper ist bei euch etabliert, und erkennt er die extra- oder die intrazelluläre Domäne?' },

    { id: 'wb', s: 2, t: 'Western Blot: hat der Knockdown das Protein getroffen?', em: '🧷',
      txt: [
        ['Warum er dazugehört', 'Die qPCR zeigt, dass weniger mRNA da ist. Gehandelt wird aber vom Protein, und dessen Halbwertszeit entscheidet, wann und wie stark es fällt. Ein Knockdown mit 80 Prozent weniger mRNA und nur 30 Prozent weniger Protein erklärt ein ausbleibendes Ergebnis — ohne Blot bleibt das eine Vermutung. Deshalb gilt der Proteinnachweis als der eigentliche Beleg.'],
        ['Der Ablauf', 'Zellen lysieren (Puffer mit Protease- und Phosphatasehemmern, auf Eis), Proteinmenge bestimmen (BCA oder Bradford), gleiche Mengen auftragen, nach Größe im SDS-Gel trennen, auf eine Membran übertragen (Tank oder semi-dry), blocken, Primärantikörper über Nacht bei 4 °C, HRP- oder fluoreszenzmarkierten Sekundärantikörper, entwickeln. Der häufigste Anfängerfehler ist ungleiches Beladen: Dann bedeutet eine schwächere Bande nichts.'],
        ['Die Auswertung', 'Jede Bande wird auf eine Ladekontrolle bezogen — klassisch GAPDH, β-Aktin oder Tubulin; in aktivierten Makrophagen sind die aber nicht immer stabil, weshalb eine Gesamtproteinfärbung (Ponceau oder stain-free) sauberer ist. Quantifiziert wird mit Fiji über die Flächen der Banden, und zwar aus Aufnahmen ohne gesättigte Pixel: Ist die Bande ausgebrannt, ist jede Zahl daraus falsch. Berichtet werden mehrere unabhängige Blots, nicht ein schöner.']
      ],
      q: [
        ['Warum reicht die qPCR als Beleg für einen Knockdown nicht aus?', 'Sie misst mRNA. Entscheidend ist das Protein, dessen Abfall von der Halbwertszeit abhängt und zeitlich versetzt und schwächer ausfallen kann.'],
        ['Was ist der häufigste Grund für falsche Schlüsse aus einem Blot?', 'Ungleiches Beladen. Ohne gleiche Proteinmengen und eine Ladekontrolle sagt eine schwächere Bande nichts über die Expression.'],
        ['Warum darf eine Bande für die Quantifizierung nicht gesättigt sein?', 'Im Sättigungsbereich steigt das Signal nicht mehr mit der Proteinmenge; Unterschiede werden gestaucht und die Zahlen unbrauchbar.']
      ],
      cards: [['Was belegt den Knockdown endgültig?', 'Der Proteinnachweis, also der Western Blot — nicht die mRNA allein.'],
        ['Zwei Methoden der Proteinbestimmung vor dem Auftragen?', 'BCA und Bradford.'],
        ['Warum ist eine Gesamtproteinfärbung oft besser als GAPDH?', 'Klassische Ladekontrollen sind in aktivierten Zellen nicht immer stabil; Ponceau oder stain-free erfasst alles.'],
        ['Womit quantifiziert man Banden?', 'Mit Fiji/ImageJ über die Flächen, aus nicht gesättigten Aufnahmen.']],
      ask: 'Blotten wir den Knockdown mit, und gibt es ein etabliertes Lysatprotokoll für primäre Makrophagen?' },

    { id: 'micro', s: 2, t: 'Mikroskopie und Bildauswertung in Fiji', em: '🔬',
      txt: [
        ['Weitfeld und konfokal', 'Ein Weitfeldmikroskop beleuchtet die ganze Probe; Licht aus Ebenen über und unter der Schärfeebene landet mit im Bild und erzeugt Unschärfe. Ein konfokales Mikroskop blendet dieses Licht über eine Lochblende aus und liefert optische Schnitte, aus denen sich ein z-Stapel aufnehmen lässt. Genau das brauchst du für die Frage „innen oder angeheftet": Nur ein Schnitt durch die Mitte der Zelle zeigt sie zuverlässig. Ein Weitfeldgerät wie das KEYENCE kann das über Stapel und Software-Dekonvolution annähern, und für viele Zählungen reicht das — aber man sollte wissen, worauf man sich einlässt.'],
        ['Was die Auflösung begrenzt', 'Zwei Punkte lassen sich nur trennen, wenn ihr Abstand über der Beugungsgrenze liegt, grob die halbe Wellenlänge, in der Praxis rund 200 bis 250 Nanometer seitlich und deutlich schlechter in der Tiefe. Die numerische Apertur des Objektivs bestimmt das mit. Für die Zählung ganzer Zellen ist das reichlich, für die Frage, ob zwei Proteine im selben Komplex sitzen, nicht — Kolokalisation im Lichtmikroskop heißt „im selben Volumen", nicht „aneinander gebunden".'],
        ['Fiji in der Praxis', 'Fiji ist ImageJ mit vorinstallierten Plugins. Der übliche Weg: Rohdaten im Originalformat öffnen (nie aus komprimierten JPEGs quantifizieren), Maßstab setzen, Kanäle trennen, Hintergrund abziehen, schwellenwerten, mit „Analyze Particles" zählen. Wichtig sind drei Regeln: dieselben Einstellungen für alle Bedingungen, die Schritte in einem Makro festhalten, damit die Auswertung wiederholbar ist, und Helligkeit oder Kontrast nur linear und für alle Bilder gleich verändern. Selektive Anpassung einzelner Bilder gilt als Bildmanipulation.']
      ],
      q: [
        ['Warum ist ein konfokaler Schnitt für die Frage „aufgenommen oder angeheftet" besser als ein Weitfeldbild?', 'Er blendet Licht aus anderen Ebenen aus. Im Weitfeldbild überlagern sich Ebenen, sodass eine außen anhaftende Zelle innen liegend erscheinen kann.'],
        ['Was bedeutet Kolokalisation im Lichtmikroskop, und was nicht?', 'Dass zwei Signale im selben auflösbaren Volumen liegen, also etwa 200 bis 250 Nanometer. Eine direkte Bindung belegt sie nicht.'],
        ['Welche drei Regeln gelten für die Auswertung in Fiji?', 'Gleiche Einstellungen über alle Bedingungen, Schritte in einem Makro dokumentieren, Helligkeit und Kontrast nur linear und für alle Bilder gleich ändern.']
      ],
      cards: [['Was macht die Lochblende im Konfokalmikroskop?', 'Sie blendet Licht außerhalb der Schärfeebene aus und erzeugt optische Schnitte.'],
        ['Ungefähre seitliche Auflösungsgrenze der Lichtmikroskopie?', 'Rund 200–250 nm, in der Tiefe deutlich schlechter.'],
        ['Warum nie aus JPEGs quantifizieren?', 'Die Kompression verändert Pixelwerte; Intensitäten sind dann nicht mehr die gemessenen.'],
        ['Welcher Fiji-Befehl zählt Objekte nach Schwellenwert?', 'Analyze Particles.']],
      ask: 'Steht ein Konfokalmikroskop zur Verfügung, oder zählen wir am KEYENCE mit z-Stapeln?' },

    { id: 'cult', s: 2, t: 'Zellkultur: Sterilität, Passagen, Mykoplasmen', em: '🧫',
      txt: [
        ['Die Handgriffe', 'Gearbeitet wird unter einer Sicherheitswerkbank der Klasse II, die Probe und Person schützt. Der Luftstrom ist die eigentliche Barriere: nicht über offene Gefäße greifen, nichts in den vorderen Luftspalt stellen, nicht hektisch bewegen. Pipetten und Medien werden außen desinfiziert, bevor sie hineingehen. Inkubator: 37 °C, 5 Prozent CO₂ und gesättigte Luftfeuchte, wobei das Bicarbonat des Mediums nur bei passendem CO₂ den pH hält — ein falsch eingestellter Inkubator zeigt sich am Farbumschlag des Phenolrots.'],
        ['Was Makrophagen besonders macht', 'Sie sind terminal differenziert und teilen sich kaum; die Frage nach der Passagenzahl stellt sich also anders als bei Linien. Dafür sind sie stark adhärent, und zu kräftiges Ablösen beschädigt sie — mit Schaber oder milden Reagenzien statt langem Trypsinieren. Außerdem sind sie Sensoren: Endotoxin aus Wasser, Serum oder Plastik aktiviert sie über TLR4 schon in Spuren. Darum werden Reagenzien möglichst endotoxinarm gewählt, und eine unbehandelte Kontrolle gehört immer dazu. Bei THP-1 ist die Passagenzahl dagegen zu protokollieren: Der Phänotyp driftet mit hoher Passage.'],
        ['Mykoplasmen', 'Mykoplasmen sind winzige, zellwandlose Bakterien. Sie trüben das Medium nicht und sind im Mikroskop nicht zu sehen, verändern aber Stoffwechsel und Immunantwort der Zellen massiv — eine stille Quelle nicht reproduzierbarer Ergebnisse. Nachgewiesen werden sie per PCR oder Fluoreszenzfärbung, üblicherweise regelmäßig und bei jeder neuen Charge. Penicillin und Streptomycin helfen nicht, weil sie an der Zellwand ansetzen. Die saubere Lösung einer befallenen Kultur ist meist, sie zu verwerfen.']
      ],
      q: [
        ['Warum darf man unter der Werkbank nicht über offene Gefäße greifen?', 'Der laminare Luftstrom ist die Barriere. Ein Arm darüber trägt Partikel von der Hand ins Gefäß und stört die Strömung.'],
        ['Warum reagieren primäre Makrophagen empfindlich auf Endotoxinspuren?', 'Sie erkennen LPS über TLR4 und werden schon in geringen Mengen aktiviert, was den Ausgangszustand verschiebt.'],
        ['Warum erkennt man Mykoplasmen nicht am trüben Medium, und warum hilft Penicillin nicht?', 'Sie sind sehr klein und trüben nicht. Sie besitzen keine Zellwand, und genau dort wirkt Penicillin.']
      ],
      cards: [['Welche Werkbank für Zellkultur, und wen schützt sie?', 'Klasse II: Probe und Person.'],
        ['Standardbedingungen im Inkubator?', '37 °C, 5 % CO₂, gesättigte Luftfeuchte.'],
        ['Woran sieht man einen pH-Fehler im Medium?', 'Am Farbumschlag des Phenolrots.'],
        ['Warum sind Mykoplasmen so gefährlich für Daten?', 'Unsichtbar, aber sie verändern Stoffwechsel und Immunantwort; Nachweis nur per PCR oder Färbung, Penicillin wirkt nicht.']],
      ask: 'Wie oft testet ihr auf Mykoplasmen, und gibt es endotoxinarme Chargen für Medium und Serum?' },

    { id: 'elisa', s: 2, t: 'ELISA und Zytokine im Überstand', em: '🎯',
      txt: [
        ['Das Prinzip', 'Beim Sandwich-ELISA sitzt ein Fangantikörper auf der Platte, bindet das Zytokin aus der Probe, ein zweiter Antikörper gegen ein anderes Epitop bindet darauf, daran hängt ein Enzym, dessen Substratumsatz eine Farbe erzeugt. Die Extinktion wird gegen eine mitgeführte Standardreihe abgelesen. Entscheidend ist, dass die Werte im linearen Bereich der Kurve liegen — oben und unten flacht sie ab. Liegt eine Probe darüber, wird verdünnt und erneut gemessen, nicht extrapoliert.'],
        ['Was man misst, und was nicht', 'Der Überstand zeigt, was freigesetzt wurde, nicht was produziert wurde. Bei IL-1β ist das ein inhaltlicher Unterschied: Es wird als Pro-Form gebildet und erst nach Spaltung durch Caspase-1 im Inflammasom freigesetzt — ohne zweites Signal findet sich im Überstand wenig, obwohl die mRNA hoch ist. Der Zeitpunkt der Abnahme entscheidet mit: TNF-α erscheint früh, IL-6 und IL-10 später. Für dein Projekt ist der interessante Punkt, dass Efferocytose den Makrophagen entzündungshemmend stimmt, also TGF-β und IL-10 hoch und TNF-α niedrig erwartet werden.'],
        ['Praktisches', 'Überstände werden abzentrifugiert, um Zellen und Reste zu entfernen, aliquotiert und eingefroren; wiederholtes Auftauen zerstört Zytokine. Normalisiert wird auf Zellzahl oder Proteingehalt, sonst misst man vor allem, wie voll das Well war. Wer viele Zytokine gleichzeitig braucht, nimmt einen Multiplex-Assay statt zehn ELISAs — bei knapper Probenmenge oft die bessere Wahl.']
      ],
      q: [
        ['Warum darf ein Messwert oberhalb der Standardreihe nicht einfach hochgerechnet werden?', 'Die Kurve flacht dort ab. Außerhalb des linearen Bereichs ist der Zusammenhang zwischen Signal und Menge nicht mehr gültig; man verdünnt und misst neu.'],
        ['Warum findet sich IL-1β im Überstand oft kaum, obwohl die mRNA hoch ist?', 'Es entsteht als Pro-Form und wird erst nach Aktivierung des Inflammasoms durch Caspase-1 gespalten und freigesetzt.'],
        ['Worauf normalisiert man Zytokinwerte aus Überständen?', 'Auf Zellzahl oder Proteingehalt des zugehörigen Wells, sonst spiegelt der Wert vor allem die Zellmenge wider.']
      ],
      cards: [['Wie funktioniert ein Sandwich-ELISA?', 'Fangantikörper auf der Platte, Analyt, zweiter Antikörper gegen ein anderes Epitop, Enzym, Farbreaktion, Ablesen gegen Standardreihe.'],
        ['Was zeigt der Überstand?', 'Freigesetztes Protein, nicht die Produktion.'],
        ['Welches Zytokin braucht ein zweites Signal zur Freisetzung?', 'IL-1β, gespalten durch Caspase-1 im Inflammasom.'],
        ['Welche Zytokine erwartet man nach Efferocytose?', 'Mehr TGF-β und IL-10, weniger TNF-α.']],
      ask: 'Messen wir Zytokine im Überstand mit, und gibt es dafür ELISA-Kits oder einen Multiplex im Haus?' },

    { id: 'design', s: 3, t: 'Versuchsplanung: Pilot, Fenster, Randomisierung', em: '🗺',
      txt: [
        ['Erst der Dynamikbereich', 'Bevor eine Bedingung verglichen wird, muss feststehen, dass der Assay einen Unterschied überhaupt zeigen könnte. Dafür braucht es eine Positiv- und eine Negativkontrolle, die den Rahmen aufspannen: Cytochalasin D oder 4 °C als untere Grenze, der ungestörte Ansatz als obere. Liegt dein Messwert schon am oberen Rand, kann ein hemmender Effekt sichtbar werden, ein steigernder nicht. Das klingt banal und ist der häufigste Grund, warum ein Projekt ohne Aussage endet.'],
        ['Die Reihenfolge der Fragen', 'Ein kurzes Projekt verträgt keine Verzweigungen. Sinnvoll ist eine Kette: erstens Assay etablieren (Apoptoserate, Verhältnis, Zeit), zweitens Knockdown etablieren und auf mRNA und Protein belegen, drittens beides zusammenführen, viertens erst dann die zweite Dimension wie M0 gegen M2. Wer alles gleichzeitig beginnt, hat am Ende vier halb belegte Teile. Was in welcher Runde gemacht wird, gehört vorab schriftlich fest, inklusive der Entscheidung, was als Fehlschlag einer Runde gilt.'],
        ['Verzerrung vermeiden', 'Drei Dinge kosten fast nichts und verbessern die Aussage spürbar: Bedingungen über die Platte verteilen statt spaltenweise, weil Randwells anders verdunsten; Dateien vor der Auswertung umbenennen, sodass die Bedingung beim Zählen unbekannt ist; die Auswertungsregel vorab festlegen, also wie viele Felder, welche Schwellen, welcher Ausschluss. Wer das nachträglich festlegt, trifft die Entscheidung mit Blick auf das Ergebnis — und genau davor schützt die Vorab-Festlegung.']
      ],
      q: [
        ['Welche zwei Kontrollen spannen den Dynamikbereich des Efferocytose-Assays auf?', 'Eine Blockade der Aufnahme (Cytochalasin D oder 4 °C) als untere Grenze und der ungestörte Ansatz als obere.'],
        ['Warum ist ein Deckeneffekt gefährlich für die Interpretation?', 'Liegt die Kontrolle schon am Maximum, kann eine Steigerung nicht sichtbar werden. Ein ausbleibender Effekt wäre dann eine Aussage über den Assay, nicht über die Biologie.'],
        ['Nenne drei einfache Maßnahmen gegen Verzerrung.', 'Bedingungen über die Platte verteilen, verblindet auswerten durch umbenannte Dateien, Auswertungsregeln vorab festlegen.']
      ],
      cards: [['Was prüft man vor dem ersten Vergleich?', 'Ob der Assay einen Unterschied zeigen könnte: Dynamikbereich mit Positiv- und Negativkontrolle.'],
        ['Was ist ein Deckeneffekt?', 'Die Kontrolle liegt schon am Maximum; eine Steigerung ist nicht mehr messbar.'],
        ['Warum Bedingungen über die Platte verteilen?', 'Randwells verdunsten anders; spaltenweise Anordnung vermischt Position und Bedingung.'],
        ['Wie verblindet man eine Bildauswertung praktisch?', 'Dateien vor dem Zählen umbenennen, Zuordnung erst danach auflösen.']],
      ask: 'Legen wir vorab fest, was in welcher Runde gemacht wird, und was als gescheiterte Runde gilt?' },

    { id: 'paper', s: 3, t: 'Paper lesen: Figuren vor Diskussion', em: '📄',
      txt: [
        ['Die Reihenfolge', 'Ein Paper liest sich nicht von vorn nach hinten. Zuerst Titel und Abstract, um die Frage zu erfassen. Dann die Abbildungen mit ihren Legenden: Sie enthalten die Daten, und wer sie versteht, braucht die Interpretation des Autors nicht. Danach Methoden zu den Abbildungen, die unklar blieben. Zuletzt Diskussion — und bewusst skeptisch, denn dort steht, was die Autoren gern gezeigt hätten. Für den Journal Club reichen drei Sätze: Was war die Frage, welches Experiment beantwortet sie am besten, und wo ist die Lücke.'],
        ['Was man in Abbildungen prüft', 'Steht an der Achse eine Einheit, und beginnt sie bei null? Wie viele unabhängige Wiederholungen, und ist n die Zahl der Spender oder der Wells? Sind Einzelpunkte gezeigt oder nur Balken? Entspricht der Test dem Design, also gepaart bei gepaarten Proben? Bei Blots: Ist eine Ladekontrolle da, und wirken die Spuren beschnitten? Repräsentative Bilder sind ausgewählte Bilder — die Frage ist, wonach ausgewählt wurde.'],
        ['Einordnen', 'Die Methode entscheidet über das Gewicht: Eine Beobachtungsstudie zeigt Zusammenhänge, ein randomisierter Versuch prüft Ursachen, eine Zellkultur zeigt Mechanismen unter künstlichen Bedingungen. Dazwischen zu übersetzen ist der häufigste Fehler in Pressemitteilungen — und in Vorträgen. Nützliche Rückfrage an jedes Paper: Was hätte das Gegenteil gezeigt? Wenn kein Ergebnis denkbar ist, das die Hypothese widerlegt hätte, war das Experiment keine Prüfung.']
      ],
      q: [
        ['In welcher Reihenfolge liest man ein Paper sinnvoll?', 'Titel und Abstract, dann Abbildungen mit Legenden, dann die passenden Methoden, zuletzt die Diskussion.'],
        ['Welche vier Dinge prüft man an einer Abbildung mit Balken?', 'Achsen und Einheiten, Zahl und Art der Wiederholungen, ob Einzelwerte gezeigt sind, ob der statistische Test zum Design passt.'],
        ['Welche Frage entlarvt ein Experiment ohne echte Prüfung?', '„Was hätte das Gegenteil gezeigt?" Wenn kein Ergebnis die Hypothese hätte widerlegen können, wurde nichts geprüft.']
      ],
      cards: [['Womit beginnt man nach dem Abstract?', 'Mit den Abbildungen und ihren Legenden, nicht mit der Diskussion.'],
        ['Was heißt „repräsentatives Bild"?', 'Ein ausgewähltes Bild — zu fragen ist, wonach ausgewählt wurde.'],
        ['Beobachtungsstudie, RCT, Zellkultur — was zeigt jeweils was?', 'Zusammenhang, Ursache, Mechanismus unter künstlichen Bedingungen.'],
        ['Drei Sätze für den Journal Club?', 'Frage, bestes Experiment dazu, Lücke.']],
      ask: 'Gibt es ein Paper, das die Methode im Haus etabliert hat, und kann ich es vorab lesen?' },

    { id: 'doku', s: 3, t: 'Laborbuch, Sicherheit und Blutproben', em: '📓',
      txt: [
        ['Das Laborbuch', 'Geschrieben wird während des Versuchs, nicht abends aus dem Kopf. Hinein gehören Datum, Zellen samt Spender- oder Passagennummer, Chargen und Verdünnungen der Reagenzien, Geräteeinstellungen, Abweichungen vom Plan und wo die Rohdaten liegen. Der Maßstab ist einfach: Jemand anderes muss den Versuch allein danach wiederholen können, und du selbst in drei Monaten auch. Fehler werden durchgestrichen, nicht unkenntlich gemacht. Rohdaten bleiben unverändert; Auswertungen entstehen in Kopien. Die DFG-Leitlinien zur guten wissenschaftlichen Praxis sehen eine Aufbewahrung von in der Regel zehn Jahren vor.'],
        ['Sicherheit', 'Humanes Blut und daraus gewonnene Zellen gelten als potenziell infektiös und werden unter S2-Bedingungen bearbeitet; Zelllinien laufen je nach Einstufung unter S1 oder S2. Praktisch heißt das: Kittel, Handschuhe, keine Aerosole, Abfall getrennt und autoklaviert, Kanülen sofort in den durchstichsicheren Behälter. Vor dem ersten Arbeitstag braucht es die Sicherheitsunterweisung; eine Hepatitis-B-Impfung ist bei Blutkontakt üblich und wird arbeitsmedizinisch beraten. Für Unfälle, etwa eine Nadelstichverletzung, gibt es eine feste Meldekette — die sollte man kennen, bevor etwas passiert.'],
        ['Der Weg der Proben', 'Buffy Coats und Vollblut kommen in der Regel von einer Blutbank mit Zustimmung der Spender; die Verwendung ist über ein Ethikvotum geregelt. Proben werden pseudonymisiert, also mit einem Code statt mit Namen geführt, und die Zuordnungsliste bleibt getrennt. Für dich heißt das praktisch: Spender im Protokoll nur als Nummer, keine Geburtsdaten oder Klarnamen in Dateinamen, und die Frage nach dem Ethikvotum früh stellen, weil sie in jedem Vortrag und jeder Arbeit auftaucht.']
      ],
      q: [
        ['Woran misst man, ob ein Laborbucheintrag gut genug ist?', 'Daran, ob eine andere Person den Versuch allein danach wiederholen könnte — inklusive Chargen, Einstellungen, Abweichungen und Fundort der Rohdaten.'],
        ['Unter welchen Bedingungen wird mit humanem Blut gearbeitet, und warum?', 'Unter S2, weil Blut und daraus gewonnene Zellen als potenziell infektiös gelten.'],
        ['Was bedeutet Pseudonymisierung im Umgang mit Spenderproben?', 'Die Proben laufen unter einem Code; die Liste, die den Code auflöst, wird getrennt und zugriffsbeschränkt aufbewahrt.']
      ],
      cards: [['Wann schreibt man ins Laborbuch?', 'Während des Versuchs, nicht nachträglich aus dem Gedächtnis.'],
        ['Wie lange werden Forschungsdaten nach DFG-Leitlinien in der Regel aufbewahrt?', 'Zehn Jahre.'],
        ['Welche Sicherheitsstufe gilt für Arbeiten mit humanem Blut?', 'S2.'],
        ['Was heißt pseudonymisiert?', 'Die Probe trägt einen Code; die Zuordnungsliste wird getrennt aufbewahrt.']],
      ask: 'Unter welchem Ethikvotum laufen die Spenderzellen, und wie ist die Meldekette bei einer Nadelstichverletzung?' }
  ]);
})();
