/* Laborgrundlagen: Makrophagen, Efferocytose und die Methoden drumherum.
   Ein Thema pro Tag, rund 20 Minuten: lesen, drei Fragen aus dem Gedächtnis beantworten, Karten in die Eule,
   eine Frage fürs Labor notieren. Reihenfolge: Grundlagen, dann Methoden, dann Versuchsplanung.
   Lehrbuch- und Literaturwissen; Quellenangaben sind Einstiegspunkte, keine Belege für jeden Satz. */
window.LABOR = {
  weeks: [],
  /* Themen: s = Stufe (1 Grundlage, 2 Methode, 3 Projekt), txt = Abschnitte [Überschrift, Text],
     q = Fragen [Frage, erwartete Antwort], cards = Karteikarten für die Eule, ask = Vorschlag für eine Frage an die Betreuer */
  topics: [
    { id: 'mono', s: 1, t: 'Monozyten und Makrophagen', em: '🩸',
      txt: [
        ['Woher die Zellen kommen', 'Monozyten entstehen im Knochenmark und zirkulieren wenige Tage im Blut. Beim Menschen unterscheidet man sie nach CD14 und CD16: klassische (CD14++CD16−) machen rund 85 Prozent aus, dazu kommen intermediäre und nicht-klassische. Wandern sie ins Gewebe, differenzieren sie zu Makrophagen. Daneben gibt es gewebeständige Makrophagen, die schon im Embryo angelegt werden und sich selbst erneuern, etwa Mikroglia und Kupffer-Zellen; in der Plaque überwiegen jedoch eingewanderte Monozyten.'],
        ['Was Makrophagen tun', 'Sie erkennen Fremdes und Beschädigtes über Mustererkennungsrezeptoren, nehmen es auf und bauen es ab, präsentieren Antigene und steuern über Zytokine, ob eine Entzündung anläuft oder abklingt. Phagozytose heißt die Aufnahme großer Partikel ab etwa 0,5 µm durch Umfließen mit Aktin; Efferocytose ist ihr Sonderfall für apoptotische Zellen.'],
        ['Was im Labor daraus wird', 'Primäre humane Makrophagen werden meist aus Monozyten gesunder Spender gewonnen (Dichtegradient, dann Adhärenz oder CD14-Magnetseparation) und mit M-CSF über etwa sechs bis sieben Tage differenziert. Alternativ dient die Zelllinie THP-1, die sich mit PMA in makrophagenähnliche Zellen umwandeln lässt. Primärzellen sind näher am Menschen, schwanken aber von Spender zu Spender; Linien sind konstant, aber nur ein Modell. Deshalb werden Ergebnisse spenderbezogen ausgewertet, also gepaart statt gepoolt.']
      ],
      q: [
        ['Warum werden Ergebnisse aus primären Makrophagen spenderbezogen ausgewertet und nicht einfach gemittelt?', 'Die Zellen verschiedener Spender unterscheiden sich stark im Ausgangsniveau. Der Effekt einer Behandlung zeigt sich innerhalb eines Spenders. Gepaarte Auswertung (jeder Spender als eigener Punkt, Kontrolle und Behandlung verbunden) trennt den Effekt von der Streuung zwischen Spendern.'],
        ['Was ist der Unterschied zwischen Phagozytose und Efferocytose?', 'Efferocytose ist die Aufnahme apoptotischer Zellen. Sie läuft über andere Erkennungssignale, wird nicht entzündlich beantwortet und stellt den Makrophagen vor eine große Lipid- und Cholesterinlast.'],
        ['Welchen Vorteil und welchen Nachteil hat THP-1 gegenüber primären Zellen?', 'Vorteil: unbegrenzt verfügbar, wenig Streuung, gut für Etablierung von Protokollen. Nachteil: Krebszelllinie mit verändertem Phänotyp, PMA selbst aktiviert Signalwege; Ergebnisse brauchen eine Bestätigung in primären Zellen.']
      ],
      cards: [['Welche Oberflächenmarker trennen humane Monozyten-Subtypen?', 'CD14 und CD16: klassisch CD14++CD16−, intermediär CD14++CD16+, nicht-klassisch CD14+CD16++.'],
        ['Womit differenziert man humane Monozyten zu M0-Makrophagen?', 'M-CSF über etwa 6–7 Tage.'],
        ['Warum spenderbezogen auswerten?', 'Die Streuung zwischen Spendern ist groß; der Effekt zeigt sich innerhalb eines Spenders, also gepaart auswerten.']],
      ask: 'Nehmt ihr für die Makrophagen Buffy Coats oder Vollblut, und wie viele Spender sind je Runde geplant?' },

    { id: 'pol', s: 1, t: 'Polarisation: M0, M1, M2', em: '🎚',
      txt: [
        ['Das Spektrum', 'M1 und M2 sind Endpunkte eines Spektrums, keine festen Zelltypen. M1 entsteht im Labor mit LPS und IFN-γ: entzündungsfördernd, hohe TNF-α-, IL-6-, IL-1β-Produktion, iNOS in der Maus. M2 entsteht mit IL-4 und IL-13 (M2a) oder mit IL-10 und Glukokortikoiden (M2c): anti-entzündlich, Gewebereparatur, Marker CD206 (Mannoserezeptor), CD163 (bei M2c, Haptoglobin-Hämoglobin-Rezeptor) und beim Menschen CCL18. In vivo liegen die Zellen meist dazwischen; das Nomenklaturpapier von Murray et al. (2014) empfiehlt deshalb, den Stimulus mitzunennen, etwa „M(IL-4)“.'],
        ['Warum das hier zählt', 'M2-Makrophagen sind in der Regel die besseren Efferocyten, und umgekehrt verschiebt die Aufnahme apoptotischer Zellen den Makrophagen selbst in Richtung anti-entzündlich, unter anderem über TGF-β und IL-10. Efferocytose und Polarisation hängen also zusammen, was die Interpretation anspruchsvoll macht: Wirkt ein Eingriff auf die Efferocytose selbst oder über den Polarisationszustand?'],
        ['Wenn man beides vergleicht', 'Wer M0 und M2 nebeneinander untersucht, braucht für die Aussage braucht es den Nachweis, dass die Polarisation wirklich gelungen ist, etwa über CD206 oder CD163 und passende Zytokine, und dass der Knockdown die Polarisation nicht selbst verändert hat.']
      ],
      q: [
        ['Du siehst nach einem Knockdown weniger Efferocytose in M2. Welche Erklärung musst du ausschließen, bevor du von einem direkten Effekt sprichst?', 'Dass der Knockdown die M2-Polarisation beeinträchtigt hat. Die Zellen wären dann weniger M2 und damit schlechtere Efferocyten, ohne dass das Protein in den Aufnahmevorgang selbst eingreift. Kontrolle: Polarisationsmarker nach Knockdown messen.'],
        ['Mit welchen Stimuli erzeugt man M2a, mit welchen M2c?', 'M2a mit IL-4 und IL-13, M2c mit IL-10 oder Glukokortikoiden.'],
        ['Warum ist die Bezeichnung „M2“ allein in einer Publikation heute oft zu ungenau?', 'M2 fasst sehr verschiedene Zustände zusammen. Üblich ist, den Stimulus anzugeben, etwa M(IL-4), weil Marker und Funktion je nach Stimulus deutlich abweichen.']
      ],
      cards: [['M1-Stimuli im Labor?', 'LPS und IFN-γ.'], ['M2a- und M2c-Stimuli?', 'M2a: IL-4, IL-13. M2c: IL-10, Glukokortikoide.'],
        ['Zwei verbreitete humane M2-Marker?', 'CD206 (Mannoserezeptor) und CD163.'],
        ['Was macht Efferocytose mit dem Makrophagen selbst?', 'Sie verschiebt ihn anti-entzündlich, unter anderem über TGF-β und IL-10.']],
      ask: 'Welche Marker nutzt ihr, um die M2-Polarisation zu bestätigen, und messt ihr sie nach dem Knockdown noch einmal?' },

    { id: 'eff', s: 1, t: 'Efferocytose: find me, eat me, don\'t eat me', em: '🍽',
      txt: [
        ['Die vier Schritte', 'Erstens Anlocken: Die sterbende Zelle gibt „find me“-Signale ab, etwa Lysophosphatidylcholin, Sphingosin-1-Phosphat, Nukleotide (ATP, UTP) und CX3CL1. Zweitens Erkennen: Auf ihrer Oberfläche erscheint Phosphatidylserin, das innen liegen sollte; der Verlust der Membranasymmetrie entsteht durch Hemmung der Flippasen (ATP11A/C) und Aktivierung der Scramblase XKR8 durch Caspase 3/7. Drittens Aufnahme: Rezeptoren wie MerTK, AXL, TIM-4, Stabilin-2 und Integrine binden Phosphatidylserin teils direkt, teils über Brückenmoleküle wie Gas6 und MFG-E8; die Signale laufen über Rac1 auf das Aktin-Zytoskelett. Viertens Abbau: Das Phagosom reift zum Phagolysosom, die Lipidlast wird über LXR, PPAR und Cholesterinefflux verarbeitet.'],
        ['Das Gegensignal', 'CD47 ist das „don\'t eat me“-Signal und bremst über SIRPα auf dem Makrophagen die Aufnahme. Lebende Zellen tragen es; in der Plaque wird CD47 hochreguliert, was die Efferocytose zusätzlich behindert. Dieselbe Achse ist in der Onkologie ein Angriffspunkt.'],
        ['Warum Aktin zentral ist', 'Die Aufnahme ist ein Umfließen durch Aktinpolymerisation. Deshalb ist die Phalloidin-Färbung nicht nur Dekoration: Sie zeigt den Becher um die aufgenommene Zelle und macht die Zellgrenze sichtbar, an der sich innen und außen unterscheiden lässt. Deshalb lohnt der Blick auf aktinbindende Proteine, wenn man nach Regulatoren der Aufnahme sucht.']
      ],
      q: [
        ['Warum ist Phosphatidylserin auf der Außenseite ein verlässliches Zeichen für Apoptose?', 'Im Leben halten ATP-abhängige Flippasen es auf der Innenseite. In der Apoptose spalten Caspasen die Flippase ATP11A/C und aktivieren die Scramblase XKR8; die Asymmetrie bricht zusammen und PS erscheint außen.'],
        ['Was bewirkt CD47 und wo wird es relevant?', 'CD47 bindet SIRPα auf dem Makrophagen und hemmt die Aufnahme („don\'t eat me“). In atherosklerotischen Plaques ist es erhöht und trägt zur gestörten Efferocytose bei; in der Tumortherapie wird die Achse blockiert.'],
        ['Nenne je ein Beispiel für ein „find me“-Signal, einen PS-Rezeptor und ein Brückenmolekül.', '„Find me“: Lysophosphatidylcholin oder S1P oder ATP. Rezeptor: MerTK, TIM-4 oder Stabilin-2. Brücke: Gas6 oder MFG-E8.']
      ],
      cards: [['Die vier Schritte der Efferocytose?', 'Anlocken (find me), Erkennen (eat me, Phosphatidylserin), Aufnahme über Aktin, Abbau im Phagolysosom.'],
        ['Welches Molekül ist das zentrale „eat me“-Signal?', 'Phosphatidylserin auf der Außenseite der Membran.'],
        ['Welche Enzyme sorgen für die PS-Exposition?', 'Caspase-gespaltene Flippasen ATP11A/C fallen aus, die Scramblase XKR8 wird aktiviert.'],
        ['Was ist das „don\'t eat me“-Signal und sein Rezeptor?', 'CD47 auf der Zielzelle, SIRPα auf dem Makrophagen.'],
        ['Drei PS-Rezeptoren?', 'MerTK, TIM-4, Stabilin-2 (dazu AXL, Integrine mit Brückenmolekülen).']],
      ask: 'Schaut ihr euch einzelne Efferocytose-Rezeptoren an oder die reine Aufnahmekapazität?' },

    { id: 'athero', s: 1, t: 'Atherosklerose und der nekrotische Kern', em: '🫀',
      txt: [
        ['Wie eine Plaque entsteht', 'LDL lagert sich in der Intima ein und wird oxidiert. Das aktivierte Endothel zieht Monozyten an, die zu Makrophagen werden und über Scavenger-Rezeptoren (CD36, SR-A) modifiziertes LDL aufnehmen, bis sie als Schaumzellen erstarren. Glatte Muskelzellen wandern ein und bilden eine fibröse Kappe.'],
        ['Warum Efferocytose über Stabilität entscheidet', 'In der frühen Läsion werden sterbende Zellen noch zügig entfernt. Mit fortschreitender Läsion versagt das: MerTK wird durch ADAM17 abgespalten, CD47 ist hochreguliert, oxidierte Lipide stören die Signalwege. Nicht beseitigte apoptotische Zellen gehen in sekundäre Nekrose über, setzen ihren Inhalt frei und bilden den nekrotischen Kern. Der Kern wächst, die Kappe wird dünner, die Entzündung hält an. Rupturiert die Kappe, entsteht ein Thrombus, klinisch ein Herzinfarkt.'],
        ['Der Bezug zur Klinik', 'Die CANTOS-Studie (Canakinumab gegen IL-1β, 2017) zeigte, dass das Senken der Entzündung kardiovaskuläre Ereignisse unabhängig vom LDL reduziert; damit war Atherosklerose als Entzündungskrankheit klinisch belegt. Wer die Efferocytose verbessert, greift am Übergang von der Entzündung zur Auflösung an. Dort liegt derzeit viel Forschung.']
      ],
      q: [
        ['Welche Kette führt von gestörter Efferocytose zum klinischen Ereignis?', 'Apoptotische Zellen bleiben liegen, gehen in sekundäre Nekrose über, ihr Inhalt verstärkt die Entzündung, der nekrotische Kern wächst, die fibröse Kappe dünnt aus, Ruptur, Thrombose, Infarkt.'],
        ['Warum war CANTOS wichtig?', 'Erster klinischer Beleg, dass das Hemmen eines Entzündungswegs (IL-1β) kardiovaskuläre Ereignisse senkt, ohne das LDL zu verändern.'],
        ['Nenne zwei molekulare Gründe, warum Efferocytose in der fortgeschrittenen Plaque versagt.', 'Abspaltung von MerTK durch ADAM17 und erhöhtes CD47. Dazu oxidierte Lipide, die die Signalwege stören.']
      ],
      cards: [['Wie entsteht der nekrotische Kern?', 'Nicht beseitigte apoptotische Zellen gehen in sekundäre Nekrose über und setzen ihren Inhalt frei.'],
        ['Was zeigte CANTOS?', 'Canakinumab (anti-IL-1β) senkt kardiovaskuläre Ereignisse unabhängig vom LDL — Atherosklerose ist eine Entzündungskrankheit.'],
        ['Warum ist MerTK in der Plaque weniger wirksam?', 'ADAM17 spaltet es von der Oberfläche ab (Shedding).']],
      ask: 'Gibt es im Haus Gewebeschnitte, an denen man Efferocytose-Marker anschauen kann?' },


    { id: 'jurkat', s: 2, t: 'Jurkat-Zellen und Apoptoseinduktion', em: '💀',
      txt: [
        ['Warum Jurkat', 'Jurkat sind humane T-Lymphoblasten, wachsen in Suspension, sind klein, gleichmäßig und lassen sich zuverlässig in die Apoptose treiben. Für einen Efferocytose-Assay braucht man eine definierte Ladung sterbender Zellen, nicht eine zufällige Mischung. Üblich sind UV-Bestrahlung, Staurosporin oder Camptothecin über etwa vier bis sechs Stunden.'],
        ['Apoptose gegen Nekrose', 'Apoptose verläuft geordnet: Caspasen, Chromatinkondensation, Zellschrumpfung, Abschnüren von Vesikeln, Membran bleibt zunächst intakt. Nekrose bedeutet frühen Membranverlust und Freisetzung des Inhalts. Dazwischen liegt die sekundäre Nekrose, wenn apoptotische Zellen nicht abgeräumt werden. Für den Assay will man möglichst viele früh-apoptotische Zellen: Sie tragen PS außen, sind aber noch dicht.'],
        ['Die Zielgröße', 'Ein brauchbarer Ansatz liegt grob bei 60 bis 80 Prozent Annexin-V-positiven Zellen mit niedrigem PI-Anteil. Zu wenig Apoptose heißt wenig Signal; zu viel späte Apoptose heißt Zerfall, Debris und falsche Zählungen. Deshalb wird jede Charge vor dem Assay im FACS kontrolliert, und das Verhältnis Jurkat zu Makrophage (oft im Bereich 3:1 bis 10:1) sowie die Inkubationszeit (etwa 30 bis 120 Minuten) werden in den ersten Versuchen festgelegt.']
      ],
      q: [
        ['Warum sind früh-apoptotische Zellen für den Assay besser als spät-apoptotische?', 'Sie tragen PS außen, sind aber noch membranintakt. Späte Zellen zerfallen, erzeugen Bruchstücke und verfälschen die Zählung von aufgenommenen Zellen.'],
        ['Was passiert mit der Aussage, wenn du zu viele apoptotische Zellen zugibst?', 'Das System sättigt. Dann kann ein Unterschied zwischen siControl und siZiel verschwinden, obwohl er existiert. Das Verhältnis muss im linearen Bereich liegen.'],
        ['Welche drei Stellschrauben legt man bei der Etablierung fest?', 'Apoptoseinduktion (Mittel und Dauer), Verhältnis Jurkat zu Makrophage und Inkubationszeit des Assays.']
      ],
      cards: [['Was sind Jurkat-Zellen?', 'Humane T-Lymphoblasten-Linie, Suspensionskultur; Standard-Zielzelle für Efferocytose-Assays.'],
        ['Drei gängige Wege zur Apoptoseinduktion?', 'UV-Bestrahlung, Staurosporin, Camptothecin.'],
        ['Welche Apoptoserate strebt man für den Assay an?', 'Grob 60–80 % Annexin-V-positiv mit niedrigem PI-Anteil (früh-apoptotisch).'],
        ['Warum darf die Zellzahl nicht zu hoch sein?', 'Sättigung: Unterschiede zwischen den Bedingungen verschwinden im Plateau.']],
      ask: 'Mit welchem Mittel induziert ihr die Apoptose, und steht das Verhältnis Jurkat zu Makrophage schon fest?' },

    { id: 'facs', s: 2, t: 'Durchflusszytometrie und Annexin V/PI', em: '📊',
      txt: [
        ['Das Prinzip', 'Zellen laufen einzeln an einem Laser vorbei. Vorwärtsstreulicht (FSC) entspricht grob der Größe, Seitwärtsstreulicht (SSC) der Granularität; Fluoreszenzkanäle messen gebundene Farbstoffe. Jede Zelle ist ein Ereignis mit mehreren Messwerten.'],
        ['Die Färbung', 'Annexin V bindet Phosphatidylserin calciumabhängig, deshalb muss der Puffer Calcium enthalten. Propidiumiodid gelangt nur in Zellen mit defekter Membran und färbt DNA. Daraus ergeben sich vier Quadranten: doppelt negativ sind lebende Zellen, Annexin+/PI− früh-apoptotisch, Annexin+/PI+ spät-apoptotisch oder sekundär nekrotisch, Annexin−/PI+ meist Artefakt oder nackte Kerne.'],
        ['Was man dafür braucht', 'Eine ungefärbte Probe und Einzelfärbungen für die Kompensation, eine Positivkontrolle (behandelte Zellen) und eine unbehandelte Kontrolle für das Setzen der Grenzen. Die Gating-Reihenfolge ist üblich: zuerst Zellen gegen Debris im FSC/SSC, dann Einzelzellen über FSC-A gegen FSC-H, dann die Quadranten. Die Messung übernimmt bei euch der FACS-Service; die Rohdaten (FCS-Dateien) solltest du selbst anschauen, nicht nur die fertigen Prozentzahlen.']
      ],
      q: [
        ['Warum muss der Annexin-V-Puffer Calcium enthalten?', 'Die Bindung von Annexin V an Phosphatidylserin ist calciumabhängig. Ohne Calcium, etwa in EDTA-haltigem Puffer, bindet es nicht.'],
        ['Was bedeutet Annexin+/PI+?', 'Spät-apoptotisch oder sekundär nekrotisch: PS liegt außen und die Membran ist bereits durchlässig.'],
        ['Welche Kontrollen gehören zu einer Annexin-V/PI-Messung?', 'Ungefärbt, Einzelfärbungen für die Kompensation, unbehandelte Zellen als Negativkontrolle und behandelte als Positivkontrolle.']
      ],
      cards: [['Was misst FSC, was SSC?', 'FSC grob die Größe, SSC die Granularität bzw. innere Komplexität.'],
        ['Woran bindet Annexin V, und was braucht es dafür?', 'An Phosphatidylserin, calciumabhängig.'],
        ['Die vier Quadranten Annexin/PI?', '−/−: lebend. +/−: früh-apoptotisch. +/+: spät-apoptotisch/sekundär nekrotisch. −/+: Artefakt oder nackter Kern.'],
        ['Wie trennt man Dubletten im FACS?', 'FSC-A gegen FSC-H (bzw. H gegen W).']],
      ask: 'Bekomme ich die FCS-Rohdaten vom FACS-Service, und darf ich sie selbst in FlowJo auswerten?' },

    { id: 'if', s: 2, t: 'Immunfluoreszenz, Phalloidin, DAPI', em: '🔆',
      txt: [
        ['Der Ablauf', 'Fixieren (meist 4 Prozent Paraformaldehyd), permeabilisieren (Triton X-100 oder Saponin), blocken (Serum oder BSA, um unspezifische Bindung zu verhindern), Primärantikörper, waschen, fluoreszenzmarkierter Sekundärantikörper, waschen, DAPI, eindecken. Jeder Schritt hat eine Falle: zu starkes Permeabilisieren zerstört Membranstrukturen, zu kurzes Blocken erzeugt Hintergrund.'],
        ['Drei Farben in einem Ansatz', 'Phalloidin ist ein Pilzgift, das filamentöses Aktin bindet; als Konjugat färbt es das Zytoskelett und damit die Zellgrenze und den Phagozytosebecher. Wichtig: Phalloidin verträgt kein Methanol, nur PFA-Fixierung. Das Protein, um das es geht, wird über Antikörper sichtbar gemacht. DAPI bindet AT-reiche DNA und markiert die Kerne. Dazu kommt der Farbstoff der Jurkat-Zellen; die Kanäle müssen sich spektral klar trennen lassen.'],
        ['Kontrollen', 'Unverzichtbar ist die Sekundärantikörper-Kontrolle ohne Primärantikörper: Was dort leuchtet, ist Hintergrund. Hilfreich sind außerdem eine Isotypkontrolle und, wenn vorhanden, Zellen mit Knockdown des gefärbten Proteins als biologische Spezifitätskontrolle. Aufnahmen werden mit identischen Einstellungen über alle Bedingungen hinweg gemacht, sonst lassen sich Intensitäten nicht vergleichen.']
      ],
      q: [
        ['Warum darf man vor einer Phalloidin-Färbung nicht mit Methanol fixieren?', 'Methanol zerstört filamentöses Aktin. Phalloidin bindet nur F-Aktin, das Signal ginge verloren. Deshalb PFA.'],
        ['Welche Kontrolle zeigt dir den unspezifischen Hintergrund einer Antikörperfärbung?', 'Der Ansatz nur mit Sekundärantikörper, ohne Primärantikörper.'],
        ['Warum müssen die Aufnahmeeinstellungen über alle Bedingungen gleich bleiben?', 'Sonst sind Intensitäten nicht vergleichbar. Belichtungszeit, Verstärkung und Schwellen verändern das Signal unabhängig von der Biologie.']
      ],
      cards: [['Was färbt Phalloidin?', 'Filamentöses Aktin (F-Aktin).'], ['Welche Fixierung verträgt Phalloidin nicht?', 'Methanol; es muss PFA sein.'],
        ['Was färbt DAPI?', 'DNA, bevorzugt AT-reiche Bereiche — also Zellkerne.'],
        ['Wichtigste Negativkontrolle der Immunfluoreszenz?', 'Nur Sekundärantikörper, ohne Primärantikörper.']],
      ask: 'Welcher Antikörper ist für die Färbung etabliert, in welcher Verdünnung, und gibt es Bilder aus früheren Färbungen?' },

    { id: 'sirna', s: 2, t: 'siRNA-Knockdown', em: '🧬',
      txt: [
        ['Wie es wirkt', 'Doppelsträngige RNA von etwa 21 Nukleotiden wird in den RISC-Komplex geladen; Argonaut 2 schneidet die passende mRNA. Das Ergebnis ist ein zeitlich begrenzter Knockdown, typischerweise mit einem Minimum der mRNA nach 24 bis 48 Stunden und des Proteins nach 48 bis 72 Stunden, abhängig von dessen Halbwertszeit. Das ist ein Unterschied zum Knockout: Der Rest an Protein bleibt, und das Timing des Assays entscheidet mit über das Ergebnis.'],
        ['Die Kontrollen', 'siControl (scrambled, non-targeting) fängt den Effekt der Transfektion selbst ab. Primäre Makrophagen sind schwer zu transfizieren und reagieren empfindlich: Lipofektion kann toxisch sein und Immunrezeptoren aktivieren, deshalb wird oft Nukleofektion verwendet. Jede Transfektion braucht eine Vitalitätskontrolle, sonst erklärt Zelltod das Ergebnis.'],
        ['Der klassische Einwand', 'Off-Target-Effekte: Eine siRNA kann andere Transkripte mittreffen. Der sauberste Gegenbeweis sind zwei unabhängige siRNAs gegen dasselbe Ziel mit gleichem Phänotyp, besser noch ein Rescue durch Wiedereinbringen des Proteins. Für ein kurzes Projekt ist das viel, aber es ist genau die Frage, die in jedem Journal Club kommt — und die man im Protokoll als Limitation benennen sollte.']
      ],
      q: [
        ['Warum ist der Zeitpunkt des Assays nach der Transfektion kritisch?', 'Der Knockdown ist vorübergehend. Protein fällt später und erholt sich wieder. Der Assay muss in das Fenster mit minimalem Proteingehalt fallen, sonst misst man teilweise normale Zellen.'],
        ['Wozu dient siControl?', 'Als Kontrolle für die Transfektion selbst: Stress, Toxizität und unspezifische Antworten auf fremde RNA, unabhängig vom Zielgen.'],
        ['Wie entkräftet man den Off-Target-Einwand am besten?', 'Zwei unabhängige siRNAs mit demselben Phänotyp und, wenn möglich, ein Rescue-Experiment.']
      ],
      cards: [['Wie wirkt siRNA?', 'Über den RISC-Komplex; Argonaut 2 schneidet die komplementäre mRNA. Knockdown, kein Knockout.'],
        ['Typisches Zeitfenster?', 'mRNA-Minimum 24–48 h, Protein-Minimum 48–72 h nach Transfektion.'],
        ['Was ist siControl?', 'Non-targeting bzw. scrambled siRNA als Kontrolle für die Transfektion selbst.'],
        ['Gegenmittel gegen Off-Target-Kritik?', 'Zwei unabhängige siRNAs, idealerweise plus Rescue.']],
      ask: 'Wie viele siRNAs gegen ein Ziel etabliert ihr üblicherweise, und welche Knockdown-Effizienz ist bei euch realistisch?' },

    { id: 'qpcr', s: 2, t: 'RNA, cDNA und qPCR', em: '🧪',
      txt: [
        ['Der Weg zur Zahl', 'RNA isolieren (Säule oder Phenol-Chloroform), Qualität und Menge prüfen (A260/280 um 2,0, A260/230 über etwa 1,8; RIN im Bioanalyzer), DNase-Verdau gegen genomische DNA, reverse Transkription in cDNA, dann qPCR. Gemessen wird der Zyklus, in dem das Fluoreszenzsignal einen Schwellenwert überschreitet: Cq oder Ct. Je weniger Ausgangstranskript, desto später — also höherer Cq.'],
        ['Die Rechnung', 'Die ΔΔCq-Methode: ΔCq = Cq(Ziel) − Cq(Referenzgen) innerhalb einer Probe; ΔΔCq = ΔCq(siZiel) − ΔCq(siControl); relative Expression = 2^(−ΔΔCq). Die Formel setzt eine Verdopplung pro Zyklus voraus, also eine Effizienz nahe 100 Prozent; sonst nimmt man eine effizienzkorrigierte Auswertung (Pfaffl). Rechne einmal selbst: Ein Knockdown auf 30 Prozent entspricht etwa 1,7 Zyklen Unterschied.'],
        ['Fallen', 'Referenzgene müssen in deinem System wirklich stabil sein; GAPDH ändert sich in aktivierten Makrophagen durchaus, deshalb lieber zwei bis drei Referenzgene. Dazu: Schmelzkurve prüfen (ein Peak, sonst Nebenprodukte oder Primerdimere), Negativkontrolle ohne Template, Kontrolle ohne reverse Transkriptase gegen DNA-Reste, technische Replikate. Die MIQE-Leitlinien (Bustin et al. 2009) fassen zusammen, was in eine Publikation gehört.']
      ],
      q: [
        ['Du misst siControl ΔCq = 5,0 und siZiel ΔCq = 6,8. Wie stark ist der Knockdown?', 'ΔΔCq = 1,8; relative Expression 2^(−1,8) ≈ 0,29, also rund 71 Prozent Reduktion.'],
        ['Warum reicht GAPDH als einziges Referenzgen oft nicht?', 'Die Expression kann sich mit dem Zustand der Zelle ändern, gerade bei Aktivierung oder Polarisation. Zwei bis drei validierte Referenzgene sind robuster.'],
        ['Was sagt eine Schmelzkurve mit zwei Peaks?', 'Es wurde mehr als ein Produkt gebildet, etwa Primerdimere oder unspezifische Amplifikate. Das Ergebnis ist nicht verwertbar.']
      ],
      cards: [['Was ist der Cq-/Ct-Wert?', 'Der Zyklus, in dem das Signal den Schwellenwert überschreitet; niedriger Cq = mehr Ausgangstranskript.'],
        ['Formel der relativen Quantifizierung?', '2^(−ΔΔCq), mit ΔCq = Ziel − Referenz und ΔΔCq = behandelt − Kontrolle.'],
        ['Wofür ist die No-RT-Kontrolle?', 'Sie zeigt Amplifikation aus genomischer DNA statt aus cDNA.'],
        ['Was prüft die Schmelzkurve?', 'Ob nur ein spezifisches Produkt entstanden ist (ein Peak).'],
        ['Wofür stehen die MIQE-Leitlinien?', 'Minimum Information for Publication of Quantitative Real-Time PCR Experiments — was zu einer qPCR berichtet werden muss.']],
      ask: 'Welche Referenzgene sind bei euch für Makrophagen validiert, und wie viele Wells brauche ich je Bedingung für genug RNA?' },

    { id: 'assay', s: 3, t: 'Der Efferocytose-Assay: innen oder nur angeheftet?', em: '🔭',
      txt: [
        ['Das Kernproblem', 'Eine apoptotische Zelle, die an der Makrophagenoberfläche klebt, sieht im Bild aus wie eine aufgenommene. Wer das nicht trennt, misst Bindung statt Aufnahme, und ein Effekt auf die Bindung bedeutet etwas anderes als einer auf die Aufnahme. Deshalb heißt es in der Methodenliteratur ausdrücklich, internalisierte und anhaftende Zellen müssten unterschieden werden (Taruc et al. 2018; Mota et al. 2021).'],
        ['Die Werkzeuge', 'Erstens gründlich waschen, um lose Zellen zu entfernen. Zweitens die Aktinfärbung nutzen: Der Phalloidin-Rand zeigt die Zellgrenze, und ein Schnitt durch die Mitte der Zelle (konfokal oder ein z-Stapel) zeigt, ob die Jurkat-Zelle innerhalb liegt. Drittens pH-sensitive Farbstoffe wie pHrodo, die erst im sauren Phagolysosom leuchten; dann zählt nur, was wirklich verdaut wird. Viertens eine Löschkontrolle: Trypanblau löscht die Fluoreszenz außen liegender Zellen. Fünftens eine Negativkontrolle bei 4 °C oder mit Cytochalasin D — Aufnahme ist energie- und aktinabhängig und wird dadurch blockiert, Bindung nicht.'],
        ['Die Messgröße', 'Üblich sind der Anteil der Makrophagen mit mindestens einer aufgenommenen Zelle (Prozent efferocytotische Zellen) und die mittlere Anzahl pro Makrophage (Index). Beides zusammen ist aussagekräftiger: Weniger Makrophagen, die überhaupt aufnehmen, bedeutet etwas anderes als gleich viele, die jeweils weniger aufnehmen. Gezählt wird verblindet und über mehrere zufällig gewählte Felder; die Felder legt man vorher fest, nicht nach dem schönsten Bild.']
      ],
      q: [
        ['Mit welcher Kontrolle zeigst du, dass dein Signal echte Aufnahme und nicht Bindung misst?', '4 °C oder Cytochalasin D: Beides blockiert die aktive, aktinabhängige Aufnahme, lässt die Bindung aber zu. Bleibt das Signal gleich, misst du Bindung.'],
        ['Welche zwei Kennzahlen berichtet man, und warum beide?', 'Anteil der Makrophagen mit Aufnahme und Zahl aufgenommener Zellen je Makrophage. Sie können auseinanderlaufen und beschreiben unterschiedliche Defekte.'],
        ['Warum verblindet zählen?', 'Die Zuordnung „innen oder außen“ ist eine Ermessensentscheidung. Ohne Verblindung fließt die Erwartung ein; der Effekt ist gut belegt und lässt sich mit umbenannten Dateien leicht vermeiden.']
      ],
      cards: [['Wie unterscheidet man aufgenommene von anhaftenden Zellen?', 'Waschen, Aktinrand und z-Ebene, pH-sensitive Farbstoffe, Löschen mit Trypanblau, Kontrolle bei 4 °C oder mit Cytochalasin D.'],
        ['Was blockiert Cytochalasin D?', 'Die Aktinpolymerisation und damit die Aufnahme — die Bindung bleibt.'],
        ['Welche zwei Kennzahlen des Assays?', 'Prozent efferocytotischer Makrophagen und Index (aufgenommene Zellen je Makrophage).'],
        ['Warum leuchtet pHrodo erst nach Aufnahme?', 'Es fluoresziert pH-abhängig im sauren Milieu des Phagolysosoms.']],
      ask: 'Zählen wir am KEYENCE in einer Ebene oder über z-Stapel, und gibt es eine Vorgabe für die Zahl der Felder pro Well?' },

    { id: 'auswert', s: 3, t: 'Auswertung, Kontrollen, ehrliche Statistik', em: '📈',
      txt: [
        ['Was eine Wiederholung ist', 'Drei Wells desselben Spenders sind technische Replikate; drei Spender sind biologische. Nur die biologischen zählen für n. Technische Replikate als n auszugeben, ist Pseudoreplikation und einer der häufigsten Fehler in Zellbiologiepapieren. Mit den geplanten drei Runden landest du bei kleinem n — dann sind Einzelpunkte im Diagramm Pflicht, Balken mit Fehlerbalken allein sind irreführend.'],
        ['Welcher Test', 'Bei gepaarten Bedingungen desselben Spenders (siControl gegen siZiel) der gepaarte Vergleich; bei M0 und M2 zusätzlich eine zweite Dimension. Bei drei Spendern trägt kein Test weit: Der Effekt sollte in jedem Spender in dieselbe Richtung gehen, und das zeigt man am besten mit verbundenen Linien. Normalisieren hilft (Kontrolle gleich 1), erzeugt aber eine Kontrollgruppe ohne Streuung — das ist zu erwähnen.'],
        ['Die Fragen, die am Ende kommen', 'Hat der Knockdown funktioniert, und wie stark? Hätte der Assay einen Unterschied zeigen können? Ist die Polarisation gelungen und vom Knockdown unberührt? Wurde verblindet gezählt? Wie viele Spender? Wenn du diese fünf Antworten im Protokoll hast, ist die Arbeit verteidigbar, unabhängig davon, wie das Ergebnis ausfällt. Was du dort nicht schreiben solltest, ist eine Hypothese, die erst nach dem Blick auf die Daten entstanden ist.']
      ],
      q: [
        ['Du hast drei Wells pro Bedingung von einem Spender. Wie groß ist n?', 'n = 1. Die Wells sind technische Replikate; biologische Einheit ist der Spender.'],
        ['Warum zeigt man bei kleinem n die Einzelwerte?', 'Mittelwert und Fehlerbalken verbergen, ob der Effekt konsistent war oder von einem Ausreißer getragen wird. Bei drei Punkten ist die Darstellung aller Werte ehrlicher und platzsparender.'],
        ['Welche fünf Fragen sollte dein Protokoll beantworten?', 'Knockdown-Effizienz, Dynamikbereich des Assays, Erfolg und Unversehrtheit der Polarisation, Verblindung der Auswertung, Zahl der Spender.']
      ],
      cards: [['Technisches oder biologisches Replikat?', 'Wells desselben Spenders sind technisch; verschiedene Spender sind biologisch. Nur biologische zählen für n.'],
        ['Was ist Pseudoreplikation?', 'Technische Wiederholungen als unabhängige Stichprobe zu behandeln und so die Aussagekraft künstlich zu erhöhen.'],
        ['Warum Einzelpunkte statt Balken bei n = 3?', 'Balken verbergen, ob der Effekt in allen Spendern dieselbe Richtung hatte.']],
      ask: 'Wie viele Spender sind für eine belastbare Aussage geplant, und wertet ihr gepaart je Spender aus?' }
  ]
};
