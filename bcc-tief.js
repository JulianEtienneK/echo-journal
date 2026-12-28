/* Echo · Kalundborg — Tiefenstufen (28.12.2026, Julian: „fühlt sich nach zu wenig Content an, kreiere Level für Tiefe").
   Stufe 1 Überblick = die vier Schritte aus bcc-bc.js / bcc-step.js.
   Stufe 2 Vertiefung = TIEF[id]: zwei weitere Schritte im selben Format [Titel, Häppchen, Frage, Kurzfassung],
     optional eine zweite Transferaufgabe x2. Nur für die Bausteine, bei denen es wirklich tiefer geht.
   Stufe 3 Prüfung = kein Lesen: alle Fragen des Bausteins hintereinander, dazu PRUEF[id] als Transferfragen
     auf Klausurniveau und am Schluss der englische Satz laut.
   SYN = Kapitelfragen: verbinden mehrere Bausteine, kommen nach dem letzten Baustein eines Kapitels.
   Zahlen sind Lehrbuch-Größenordnungen, keine Firmenangaben. */
'use strict';
window.BCCTIEF = {
  p1: { st: [
    ['Warum 20 reichen', 'Die 20 Seitenketten decken das ganze Feld ab: geladen, polar, fettig, aromatisch, klein, starr. Mehr braucht es nicht, weil Kombination und Faltung die Vielfalt machen, nicht der Baukasten.', 'Woher kommt die Vielfalt der Proteine, wenn es nur 20 Bausteine gibt?', 'Aus Reihenfolge und Faltung, nicht aus der Zahl der Bausteine.'],
    ['Modifikationen', 'Nach der Translation kommen Phosphat (Ser, Thr, Tyr), Zucker (Asn, Ser, Thr), Acetyl (Lys) und Hydroxyl (Pro) dazu. Das vervielfacht die Funktionen und ist der Grund, warum E. coli manche Proteine nicht liefern kann.', 'Warum kann E. coli ein glykosyliertes Humanprotein nicht korrekt herstellen?', 'Bakterien glykosylieren normalerweise nicht; die Modifikation fehlt.'],
  ], x2: ['Warum wird Selenocystein als 21. Aminosäure bezeichnet, obwohl es kein eigenes Codon hat?', 'Es wird am Ribosom eingebaut, aber über ein umgedeutetes UGA mit spezieller Struktur in der mRNA.'] },
  p2: { st: [
    ['Puffer bauen', 'Henderson-Hasselbalch: pH = pKs + log(A⁻/HA). Am pKs ist das Verhältnis 1 zu 1 und die Pufferwirkung am stärksten. Brauchbar ist ein Puffer etwa pKs ± 1.', 'Bei welchem pH puffert Acetat (pKs 4,76) gut?', 'Etwa 3,8 bis 5,8, am besten bei 4,76.'],
    ['pI im Labor', 'Am pI ist ein Protein ungeladen, löst sich am schlechtesten und wandert in der isoelektrischen Fokussierung nicht weiter. Beim Ionenaustausch wählt man den pH so, dass das Zielprotein bindet und der Rest durchläuft.', 'Du willst ein Protein mit pI 5 an einem Anionentauscher binden. Welchen pH wählst du?', 'Über 5, etwa 7 bis 8: dann ist es negativ und bindet.'],
  ] },
  p5: { st: [
    ['Trichter', 'Die Faltung sucht nicht alle Formen durch (Levinthal), sondern läuft einen Energietrichter hinab. Lokale Elemente entstehen in Mikrosekunden, der Kern verdichtet sich danach.', 'Warum findet ein Protein seine Form trotz astronomisch vieler Möglichkeiten?', 'Es läuft einen Energietrichter hinab, statt alles durchzuprobieren.'],
    ['Inclusion bodies', 'Überproduktion füllt die Zelle mit halbgefalteten Ketten, die verklumpen. Rettung: langsamer exprimieren, kühler (16 bis 25 °C), Chaperone mitexprimieren oder die Klumpen mit Harnstoff lösen und kontrolliert rückfalten.', 'Drei Hebel gegen Einschlusskörper im Fermenter?', 'Weniger Induktor, niedrigere Temperatur, Chaperone oder Rückfaltung.'],
  ], x2: ['Prionen und Alzheimer: Was haben die Ablagerungen gemeinsam?', 'Fehlgefaltete Proteine bilden β-Faltblattreiche Fibrillen, die weitere Moleküle umfalten.'] },
  p6: { st: [
    ['Hill-Zahl', 'Die Hill-Zahl misst Kooperativität. Myoglobin hat 1, Hämoglobin etwa 2,8 bei vier Stellen. Mehr als 1 heißt: Die erste Bindung erleichtert die nächste.', 'Was sagt eine Hill-Zahl von 2,8 bei vier Bindungsstellen?', 'Deutliche, aber nicht vollständige Kooperativität.'],
    ['Sichelzell', 'Glu6 wird zu Val: eine fettige Stelle an der Oberfläche. Im T-Zustand lagern sich die Moleküle zu Fasern zusammen, die Zelle verformt sich. Heterozygote sind gegen Malaria im Vorteil.', 'Warum verklumpt Sichelzell-Hb nur im desoxygenierten Zustand?', 'Die passende Tasche liegt nur im T-Zustand frei.'],
  ] },
  e1: { st: [
    ['Gleichgewicht rechnen', 'ΔG°′ = −RT ln K′. Bei 25 °C sind das −5,7 kJ/mol je Zehnerpotenz. Ein K′ von 1000 entspricht also etwa −17 kJ/mol.', 'ΔG°′ = −11,4 kJ/mol. Wie groß ist K′ ungefähr?', 'Etwa 100, also zwei Zehnerpotenzen.'],
    ['Kopplung', 'Zwei Reaktionen koppeln heißt: gemeinsames Zwischenprodukt. Die Glutamin-Synthetase macht erst Glutamylphosphat mit ATP, dann greift Ammoniak an. Ohne das Zwischenprodukt gäbe es keine Kopplung.', 'Wie koppelt ein Enzym eine ungünstige Reaktion an ATP?', 'Über ein gemeinsames phosphoryliertes Zwischenprodukt.'],
  ] },
  e4: { st: [
    ['Grenzen des Modells', 'Michaelis-Menten gilt für ein Substrat, Anfangsgeschwindigkeit und Fließgleichgewicht. Allosterische Enzyme wie PFK-1 ergeben sigmoide Kurven und passen nicht ins Modell.', 'Woran erkennst du im Diagramm, dass Michaelis-Menten nicht gilt?', 'An einer sigmoiden statt hyperbolischen Kurve.'],
    ['kcat/KM', 'kcat ist die Wechselzahl pro Sekunde, kcat/KM die Effizienz bei wenig Substrat. Die Obergrenze liegt bei 10⁸ bis 10⁹ pro Mol und Sekunde: dann begrenzt nur noch die Diffusion.', 'Was bedeutet es, wenn kcat/KM nahe 10⁸ liegt?', 'Das Enzym ist katalytisch perfekt, es begrenzt die Diffusion.'],
  ], x2: ['Ein Enzym hat KM = 0,1 mM, im Gewebe liegt [S] bei 0,01 mM. Wie reagiert die Rate auf doppeltes Substrat?', 'Fast proportional, denn weit unter KM läuft die Reaktion nahezu erster Ordnung.'] },
  e5: { st: [
    ['Erkennen an Vmax und KM', 'Scheinbare Werte: kompetitiv KM×(1+[I]/Ki), unkompetitiv beide geteilt, nichtkompetitiv Vmax geteilt. Ki ist die Konzentration, bei der die Hälfte der Enzyme belegt ist.', 'Vmax unverändert, KM verdreifacht. Hemmtyp und Gegenmittel?', 'Kompetitiv; mehr Substrat hebt die Hemmung auf.'],
    ['Irreversibel', 'Suizidhemmer werden vom Enzym selbst aktiviert und binden dann kovalent. Aspirin acetyliert COX, Penicillin blockiert die Transpeptidase. Hier hilft mehr Substrat nicht, nur neue Enzyme.', 'Warum hilft bei Aspirin kein Substratüberschuss?', 'Die Hemmung ist kovalent und irreversibel.'],
  ] },
  e7: { st: [
    ['MWC und KNF', 'Beim Symmetriemodell kippt der ganze Komplex zwischen T und R. Beim Sequenzmodell ändert jede Untereinheit nacheinander ihre Form. Beide erklären sigmoide Kurven, die Wirklichkeit liegt dazwischen.', 'Unterschied zwischen Symmetrie- und Sequenzmodell?', 'Alles kippt gemeinsam oder Untereinheit für Untereinheit.'],
    ['Kaskadenverstärkung', 'Ein Adrenalinmolekül aktiviert viele G-Proteine, jede Kinase phosphoryliert viele Ziele. So wird aus einem Signal in drei Stufen ein millionenfacher Effekt, innerhalb von Sekunden.', 'Warum arbeiten Hormonsignale über Kaskaden?', 'Jede Stufe verstärkt, so genügt eine winzige Hormonmenge.'],
  ] },
  k2: { st: [
    ['Warum erst investieren', 'Die Phosphorylierung macht Glucose geladen: Sie kann die Membran nicht mehr verlassen und wird für die Spaltung vorbereitet. Zwei ATP gehen hinein, damit vier herauskommen.', 'Zwei Gründe für die erste Phosphorylierung?', 'Glucose bleibt in der Zelle und wird aktiviert.'],
    ['Fructose und Galactose', 'Fructose umgeht in der Leber die PFK-1 und tritt unterhalb des Ventils ein. Darum führt viel Fructose zu Fettsäuresynthese. Galactose braucht die Leloir-Enzyme, deren Ausfall ist die Galaktosämie.', 'Warum ist viel Fructose für die Leber problematisch?', 'Sie umgeht das Ventil PFK-1 und liefert ungebremst Bausteine für Fett.'],
  ] },
  k4: { st: [
    ['Fructose-2,6-BP', 'Das Molekül ist kein Zwischenprodukt, sondern reiner Botenstoff. PFK-2 baut es auf, FBPase-2 ab, beide sitzen im selben Enzym. Glucagon phosphoryliert, der Abbau gewinnt, die Leber macht Glucose.', 'Warum steuert ein einziges Enzym Auf- und Abbau von Fructose-2,6-BP?', 'So kann ein Phosphat die Richtung des ganzen Stoffwechsels umschalten.'],
    ['Leerlauf vermeiden', 'Glykolyse und Gluconeogenese gleichzeitig würden nur ATP verheizen. Darum wirken dieselben Signale gegenläufig: Was den einen Weg anschaltet, hemmt den anderen.', 'Was ist ein futiler Zyklus und warum vermeidet ihn die Zelle?', 'Zwei gegenläufige Wege gleichzeitig; er verbraucht ATP ohne Nutzen.'],
  ], x2: ['Im Fermenter wächst Hefe trotz Sauerstoff mit Ethanolbildung. Welcher Hebel im Prozess?', 'Zucker langsamer zufüttern (Fed-Batch): Der Überlauf-Stoffwechsel entsteht durch zu hohes Zuckerangebot.'] },
  k5: { st: [
    ['Bilanz der Gärung', 'Gärung liefert 2 ATP je Glucose, Atmung etwa 30. Hefe gärt trotzdem, wenn Zucker im Überfluss da ist: Tempo schlägt Effizienz, und Ethanol vergiftet die Konkurrenz.', 'Warum gärt Hefe bei viel Zucker trotz Sauerstoff?', 'Schneller Durchsatz und Ethanol als Waffe wiegen die schlechte Ausbeute auf.'],
    ['Für den Tank', 'Jede Gärung kostet Ausbeute: Kohlenstoff verlässt den Prozess als Ethanol oder Lactat statt als Produkt. Darum regeln Prozessleute die Zuckerzufuhr über die Abgasanalyse.', 'Warum misst man im Fermenter das Abgas?', 'CO₂ und O₂ verraten, ob die Zellen atmen oder gären.'],
  ] },
  z2: { st: [
    ['Warum im Kreis', 'Oxalacetat wird am Ende zurückgewonnen, also wirkt es katalytisch. Ein einziges Molekül kann viele Acetylreste durchschleusen, solange es nicht abgezweigt wird.', 'Wie viel Oxalacetat braucht man für 100 Runden?', 'Theoretisch ein Molekül; es wird jedes Mal zurückgebildet.'],
    ['Drehscheibe', 'Citrat liefert Acetyl-CoA für Fettsäuren, α-Ketoglutarat Glutamat, Succinyl-CoA das Häm, Oxalacetat Aspartat. Der Zyklus ist deshalb kein reiner Ofen, sondern ein Baustofflager.', 'Nenne zwei Bausteine, die aus dem Citratzyklus stammen.', 'Zum Beispiel Glutamat aus α-Ketoglutarat und Häm aus Succinyl-CoA.'],
  ] },
  z5: { st: [
    ['Shuttles', 'NADH aus dem Cytosol kommt nicht durch die Innenmembran. Der Malat-Aspartat-Shuttle liefert NADH (2,5 ATP), der Glycerophosphat-Shuttle nur FADH₂ (1,5 ATP). Daher schwankt die Bilanz je Gewebe.', 'Warum bringt Glucose in Muskel und Leber verschieden viel ATP?', 'Verschiedene Shuttles liefern NADH oder FADH₂.'],
    ['Radikale', 'An Komplex I und III entweichen Elektronen und machen Superoxid. Superoxid-Dismutase und Katalase fangen es ab. Bei Hemmung oder Überladung steigt der Anteil, das ist der Kern von oxidativem Stress.', 'Wo entstehen die meisten Sauerstoffradikale in der Zelle?', 'An Komplex I und III der Atmungskette.'],
  ] },
  m1: { st: [
    ['Fluidität steuern', 'Doppelbindungen knicken die Ketten und halten die Membran flüssig, lange gesättigte Ketten machen sie starr. Cholesterin wirkt in beide Richtungen und puffert Temperaturschwankungen.', 'Wie passt eine Zelle ihre Membran an Kälte an?', 'Mehr ungesättigte und kürzere Fettsäuren einbauen.'],
    ['Kinetik des Transports', 'Einfache Diffusion steigt linear mit dem Gradienten, erleichterte Diffusion und Pumpen sättigen wie Enzyme. Darum lässt sich ein Transporter mit KM und Vmax beschreiben.', 'Woran erkennst du im Diagramm einen Transporter statt freier Diffusion?', 'An der Sättigung: Die Kurve läuft in ein Plateau.'],
  ] },
  l1: { st: [
    ['Carnitin-Schleuse', 'Langkettige Fettsäuren brauchen CPT1 an der Außenmembran, CPT2 innen. Malonyl-CoA hemmt CPT1: Wer gerade Fett baut, baut es nicht gleichzeitig ab.', 'Warum hemmt Malonyl-CoA den Fettsäureabbau?', 'Es blockiert CPT1, die Schleuse ins Mitochondrium.'],
    ['Ungesättigt und ungerade', 'Doppelbindungen brauchen Isomerase und Reduktase, ungerade Ketten enden bei Propionyl-CoA. Das wird mit Biotin und B12 zu Succinyl-CoA, der einzige Weg von Fett zu Glucose.', 'Warum liefern ungeradzahlige Fettsäuren doch etwas Glucose?', 'Propionyl-CoA wird zu Succinyl-CoA, einem Zwischenprodukt des Zyklus.'],
  ] },
  l3: { st: [
    ['Transportwege', 'Chylomikronen bringen Nahrungsfett, VLDL Leberfett, LDL liefert Cholesterin ins Gewebe, HDL holt es zurück. Lipoproteinlipase am Endothel schneidet die Triglyceride unterwegs heraus.', 'Welches Lipoprotein bringt, welches holt?', 'LDL bringt Cholesterin ins Gewebe, HDL holt es zurück.'],
    ['Regelkreis', 'Wenig Cholesterin in der Zelle aktiviert SREBP: mehr HMG-CoA-Reduktase und mehr LDL-Rezeptoren. Genau darüber senken Statine das LDL im Blut, nicht nur über die Synthese.', 'Warum senken Statine das LDL im Blut stärker, als die Synthesehemmung erwarten lässt?', 'Die Leber bildet mehr LDL-Rezeptoren und fischt LDL aus dem Blut.'],
  ] },
  g2: { st: [
    ['Drei Sicherungen', 'Auswahl am aktiven Zentrum macht etwa 1 Fehler auf 10⁵, Korrekturlesen 10⁷, Mismatch-Reparatur 10⁹ bis 10¹⁰. Die Stufen multiplizieren sich.', 'Wie kommt die Zelle auf einen Fehler pro Milliarde Basen?', 'Auswahl, Korrekturlesen und Mismatch-Reparatur multiplizieren sich.'],
    ['Gabel im Detail', 'Helikase öffnet, Einzelstrangproteine halten offen, Primase setzt RNA-Startstücke, Ligase schließt die Lücken. Topoisomerasen nehmen die Verdrillung vor der Gabel heraus.', 'Welches Enzym verhindert, dass sich die DNA vor der Gabel verknotet?', 'Die Topoisomerase, bei Bakterien die Gyrase.'],
  ] },
  g4: { st: [
    ['Energie der Translation', 'Je Aminosäure: 1 ATP für die Beladung (zwei energiereiche Bindungen) und 2 GTP am Ribosom. Proteine sind damit der teuerste Posten im Energiehaushalt einer wachsenden Zelle.', 'Wie viele energiereiche Bindungen kostet eine Aminosäure im Protein?', 'Etwa vier: eine Beladung mit zwei Bindungen und zwei GTP.'],
    ['Angriffsstellen', 'Tetracyclin blockiert die A-Stelle, Chloramphenicol die Peptidyltransferase, Erythromycin den Ausgangstunnel, Aminoglykoside stören das Ablesen. Alle treffen 70S und schonen 80S.', 'Warum wirken diese Antibiotika nicht auf menschliche Ribosomen?', 'Sie binden an 70S-Strukturen, unsere Ribosomen sind 80S.'],
  ], x2: ['Warum machen Aminoglykoside trotzdem Nebenwirkungen an Ohr und Niere?', 'Mitochondrien haben bakterienähnliche Ribosomen; empfindliche Gewebe reagieren zuerst.'] },
  g5: { st: [
    ['Abschalten', 'Jedes Signal braucht ein Ende: GTPasen spalten GTP, Phosphodiesterasen bauen cAMP ab, Phosphatasen entfernen Phosphat, Rezeptoren werden internalisiert. Ohne Abschaltung gibt es keine Steuerung.', 'Nenne zwei Mechanismen, die ein Signal beenden.', 'GTP-Spaltung und Abbau des Botenstoffs durch Phosphodiesterase.'],
    ['Insulin im Detail', 'Der Rezeptor ist selbst eine Tyrosinkinase, phosphoryliert IRS, dann PI3K und Akt. Akt lässt GLUT4-Vesikel mit der Membran verschmelzen. Das ist der Schritt, der bei Typ 2 nachlässt.', 'Wie kommt mehr Glucose in die Muskelzelle?', 'Akt bringt GLUT4-Vesikel an die Membran.'],
  ] },
  t3: { st: [
    ['qPCR verstehen', 'Der Ct-Wert ist der Zyklus, in dem das Signal die Schwelle überschreitet. Ein Zyklus Unterschied heißt doppelte Menge, 3,3 Zyklen eine Zehnerpotenz. Verglichen wird gegen ein stabiles Referenzgen.', 'Probe A hat Ct 22, Probe B Ct 25. Faktor?', 'Etwa achtfach mehr in A, denn drei Zyklen sind 2³.'],
    ['Vom Gen zum Produkt', 'Gen in Vektor mit Promotor und Resistenz, Transformation, Selektion, Expression induzieren, Zellen aufschließen, über Affinität reinigen (His-Tag), Tag abschneiden. Jeder Schritt kostet Ausbeute.', 'Wozu dient ein His-Tag?', 'Zur Reinigung über eine Nickelsäule in einem Schritt.'],
  ] },
  b3: { st: [
    ['kLa', 'Der Sauerstoffeintrag ist kLa × (C* − C). kLa hängt von Rührer, Begasung und Viskosität ab, C* ist die Sättigung, rund 7 mg pro Liter. Ein Pilzmyzel macht die Brühe zäh und senkt kLa.', 'Warum ist Sauerstoff bei Pilzfermentation schwieriger als bei Bakterien?', 'Das Myzel macht die Brühe viskos, der kLa sinkt.'],
    ['Wärme', 'Jedes Mol verbrauchter Sauerstoff setzt grob 460 kJ frei. Wer viel atmet, muss viel kühlen. Im Großen begrenzen Sauerstoffeintrag und Kühlung die Leistung, nicht der Stoffwechsel.', 'Warum hängen Sauerstoffbedarf und Kühlbedarf zusammen?', 'Beide folgen der Atmung: Je mehr O₂ verbraucht wird, desto mehr Wärme entsteht.'],
  ], x2: ['Scale-up: Du behältst die Rührerspitzengeschwindigkeit bei. Was passiert mit der Leistung pro Volumen?', 'Sie sinkt, denn P/V skaliert mit N³D², und N muss beim größeren D fallen.'] },
  b5: { st: [
    ['Drei Kennzahlen', 'Titer ist g Produkt je Liter, Ausbeute g Produkt je g Substrat, Produktivität g je Liter und Stunde. Erst alle drei zusammen sagen, ob ein Prozess wirtschaftlich ist.', 'Hoher Titer, aber schlechte Produktivität: Was ist das Problem?', 'Der Prozess dauert zu lange, der Tank steht zu lange belegt.'],
    ['Wo das Geld steckt', 'Bei Massenprodukten dominiert das Substrat, bei Proteinen die Aufreinigung, oft über die Hälfte der Kosten. Deshalb lohnt sich ein höherer Titer doppelt: weniger Volumen für dieselbe Menge.', 'Warum senkt ein höherer Titer auch die Reinigungskosten?', 'Weniger Brühe für dieselbe Produktmenge.'],
  ] },
  c6: { st: [
    ['Kostenaufbau', 'Rechne von oben: Substrat je kg Produkt (Ausbeute), Energie, Arbeit, Abschreibung der Anlage, Aufreinigung. Für einen Überschlag genügen Substrat und Abschreibung, der Rest ist Zuschlag.', 'Welche zwei Posten schätzt du zuerst?', 'Substratkosten über die Ausbeute und die Abschreibung der Anlage.'],
    ['Benchmark nennen', 'Hähnchen liegt grob bei 3 bis 6 € je kg, Rind deutlich darüber, Proteinisolate aus Soja bei wenigen Euro. Wer eine Zahl nennt und die Quelle dazu sagt, gewinnt die Diskussion.', 'Warum ist der Vergleichspreis wichtiger als die genaue eigene Zahl?', 'Er entscheidet, ob das Produkt überhaupt in den Markt passt.'],
  ] },
};
/* Stufe 3: Transferfragen auf Klausurniveau. Zu jedem Baustein eine, sonst nimmt Echo die x-Aufgabe. */
window.BCCPRUEF = {
  p1: ['Ein Peptid wandert bei pH 7 zur Anode. Was weißt du über seine Zusammensetzung?', 'Es ist netto negativ: mehr Asp und Glu als Lys, Arg und His.'],
  p2: ['Ein Protein fällt beim Reinigen aus. Welcher Puffer-pH ist wahrscheinlich schuld?', 'Einer nahe am pI, dort ist die Nettoladung null und die Löslichkeit am geringsten.'],
  p3: ['Warum ist eine cis-Peptidbindung vor Prolin viel häufiger als sonst?', 'Bei Prolin sind cis und trans energetisch ähnlich, weil beide Seiten ähnlich sperrig sind.'],
  p4: ['Du siehst im CD-Spektrum zwei Minima bei 208 und 222 nm. Welche Struktur?', 'Überwiegend α-Helix.'],
  p5: ['Rückfaltung im Großmaßstab: Warum verdünnt man stark?', 'Hohe Konzentration begünstigt Aggregation statt Faltung, weil beide Wege konkurrieren.'],
  p6: ['Ein Sportler trainiert in der Höhe. Was passiert mit 2,3-BPG und der O₂-Kurve?', 'BPG steigt, die Kurve wandert nach rechts, O₂ wird im Gewebe leichter abgegeben.'],
  e1: ['Warum sagt ein stark negatives ΔG nichts über die Geschwindigkeit?', 'ΔG beschreibt die Lage des Gleichgewichts, die Aktivierungsenergie das Tempo.'],
  e2: ['Warum ist das ATP/ADP-Verhältnis in der Zelle weit vom Gleichgewicht entfernt?', 'Nur so bleibt die freie Energie der Hydrolyse hoch genug, um Arbeit zu leisten.'],
  e3: ['Ein Enzym beschleunigt 10¹⁰-fach. Um wie viel senkt es die Aktivierungsenergie etwa?', 'Rund 57 kJ/mol, denn jede Zehnerpotenz entspricht etwa 5,7 kJ/mol.'],
  e4: ['Warum misst man die Anfangsgeschwindigkeit und nicht den Umsatz nach einer Stunde?', 'Später stören Produkthemmung, Substratmangel und Enzymzerfall.'],
  e5: ['Methanolvergiftung wird mit Ethanol behandelt. Hemmtyp und Begründung?', 'Kompetitive Hemmung der Alkoholdehydrogenase: Ethanol besetzt das Zentrum, Methanol wird ausgeschieden.'],
  e6: ['Warum verdaut Trypsin die Bauchspeicheldrüse nicht?', 'Es entsteht als Trypsinogen und wird erst im Darm aktiviert, dazu gibt es einen Inhibitor.'],
  e7: ['Warum sind viele Schrittmacherenzyme Multimere?', 'Nur mehrere Untereinheiten erlauben Kooperativität und damit scharfes Umschalten.'],
  e9: ['Die Aktivität sinkt nach dem Reinigungsschritt, die spezifische Aktivität steigt. Erklärung?', 'Gesamtprotein fiel stärker als die Aktivität: Der Schritt hat angereichert, aber etwas Ausbeute gekostet.'],
  e10: ['Warum wirken β-Lactame nicht gegen ruhende Bakterien?', 'Sie blockieren den Zellwandbau, der nur beim Wachstum stattfindet.'],
  e8: ['Warum wirkt Warfarin erst nach Tagen?', 'Vorhandene Gerinnungsfaktoren müssen erst abgebaut werden; Vitamin K wirkt nur auf neue.'],
  k1: ['Warum schmeckt Stärke nach längerem Kauen süß?', 'Amylase im Speichel spaltet sie zu Maltose.'],
  k2: ['Warum speichert die Leber Glucose als Glykogen statt frei?', 'Freie Glucose würde osmotisch Wasser ziehen; das Polymer ist osmotisch fast unwirksam.'],
  k3: ['Fluorid hemmt die Enolase. Warum steht es in Blutröhrchen für Glucosebestimmung?', 'Es stoppt die Glykolyse der Erythrozyten, sonst sinkt der Messwert im Röhrchen.'],
  k4: ['Warum hat die Leber Glucokinase statt nur Hexokinase?', 'Sie greift erst bei hohem Blutzucker zu und wird nicht vom Produkt gehemmt.'],
  k5: ['Warum steigt bei Sepsis das Lactat, auch ohne Muskelarbeit?', 'Gewebe wird schlecht durchblutet, die Zellen weichen auf Gärung aus.'],
  k6: ['Warum ist Gluconeogenese kein Rückwärtslauf der Glykolyse?', 'Drei Schritte sind stark exergon und irreversibel; sie werden umgangen.'],
  k7: ['Warum reicht Leberglykogen nur etwa einen Tag?', 'Der Vorrat liegt bei rund 100 g, das Gehirn allein braucht etwa 120 g Glucose am Tag.'],
  k8: ['Eine Zelle braucht viel NADPH, aber keine Ribose. Was passiert?', 'Der nichtoxidative Teil führt die Pentosen in die Glykolyse zurück.'],
  k9: ['Warum ist HbA1c ein besserer Langzeitwert als Nüchternglucose?', 'Es bildet sich ohne Enzym über die Lebensdauer der Erythrozyten, etwa drei Monate.'],
  z1: ['Warum ist die PDH-Reaktion der Punkt ohne Wiederkehr für Glucose?', 'Sie ist irreversibel; aus Acetyl-CoA lässt sich netto keine Glucose mehr bauen.'],
  z2: ['Warum sinkt bei Thiaminmangel auch die Leistung des Citratzyklus?', 'α-Ketoglutarat-Dehydrogenase braucht TPP wie die PDH.'],
  z3: ['Warum braucht eine Zelle, die viel Glutamat abzweigt, anaplerotische Reaktionen?', 'Sonst fehlt Oxalacetat und der Zyklus kommt zum Erliegen.'],
  z4: ['Warum liefert FADH₂ weniger ATP als NADH?', 'Es speist hinter Komplex I ein, es werden weniger Protonen gepumpt.'],
  z5: ['Cyanid blockiert Komplex IV. Warum hilft Sauerstoff allein nicht?', 'Die Elektronen kommen nicht mehr zum Sauerstoff, die Kette steht unabhängig vom Angebot.'],
  z6: ['Braunes Fettgewebe bei Neugeborenen: Welcher Mechanismus, welcher Nutzen?', 'UCP1 entkoppelt, die Energie wird Wärme statt ATP.'],
  m1: ['Warum ist die Na⁺/K⁺-ATPase elektrogen?', 'Drei Na⁺ hinaus gegen zwei K⁺ herein: Netto verlässt eine positive Ladung die Zelle.'],
  m4: ['Warum liegt Phosphatidylserin normalerweise innen?', 'Flippasen halten es dort; außen wirkt es als Signal für Apoptose.'],
  m2: ['Warum wirken Lokalanästhetika nur auf aktive Nerven stärker?', 'Sie binden bevorzugt den offenen oder inaktivierten Na⁺-Kanal.'],
  m5: ['Warum ist die Wirkung eines Transporters sättigbar, die der Diffusion nicht?', 'Transporter haben begrenzte Bindungsstellen.'],
  m3: ['Warum werden Biopharmazeutika meist in CHO-Zellen und nicht in Hefe gebaut?', 'Das Glykosylierungsmuster liegt näher am menschlichen, Hefe hängt viel Mannose an.'],
  l1: ['Warum macht Carnitinmangel sich vor allem unter Fasten bemerkbar?', 'Dann soll die Zelle Fett verbrennen, die Schleuse fehlt.'],
  l2: ['Warum riecht der Atem bei Ketose süßlich?', 'Aceton entsteht spontan aus Acetacetat und wird abgeatmet.'],
  l3: ['Warum senkt Ezetimib das LDL, obwohl es kein Enzym hemmt?', 'Es blockiert die Aufnahme von Cholesterin im Darm.'],
  l4: ['Warum steigt bei Leberversagen Ammoniak im Blut?', 'Der Harnstoffzyklus arbeitet fast nur in der Leber.'],
  l5: ['Warum behandelt man Folatmangel nicht blind mit hoher Folsäure?', 'Sie bessert die Blutbildung, ein B12-Mangel schreitet neurologisch weiter fort.'],
  g1: ['Warum ist DNA mit hohem GC-Anteil thermisch stabiler?', 'G und C bilden drei Wasserstoffbrücken und stapeln besser.'],
  g9: ['Warum ist Histon-Acetylierung aktivierend?', 'Die positive Ladung der Lysine wird neutralisiert, die DNA bindet lockerer.'],
  g2: ['Warum repliziert der Folgestrang diskontinuierlich?', 'Die Polymerase baut nur in 5′→3′-Richtung, der Elternstrang läuft entgegengesetzt.'],
  g3: ['Warum braucht ein Expressionsstamm oft Glucose im Medium vor der Induktion?', 'Katabolitrepression hält das Zielgen aus, bis induziert wird.'],
  g7: ['Warum kann ein Gen mehrere Proteine liefern?', 'Alternatives Spleißen kombiniert Exons verschieden.'],
  g8: ['Warum ist eine Insertion von drei Basen meist harmloser als eine von einer?', 'Der Leserahmen bleibt erhalten, nur eine Aminosäure kommt dazu.'],
  g4: ['Warum ist Codon-Optimierung nicht immer gut?', 'Zu schnelle Translation kann die Faltung stören; Pausen sind manchmal nötig.'],
  g5: ['Warum ist ein Rezeptor nach Dauerreiz weniger empfindlich?', 'Er wird phosphoryliert, von Arrestin gebunden und internalisiert.'],
  g6: ['Warum funktioniert eine zweite Impfung besser als die erste?', 'Gedächtniszellen und affinitätsgereifte Antikörper stehen bereit.'],
  t1: ['Die Extinktion liegt bei 2,5. Warum misst du nicht einfach?', 'Außerhalb des linearen Bereichs; verdünnen und neu messen.'],
  t2: ['Nativ 240 kDa, SDS 60 kDa, mit DTT 30 kDa. Struktur?', 'Vier Untereinheiten, paarweise über Disulfide verbunden.'],
  t3: ['Warum braucht ein ELISA Waschschritte und eine Blockierung?', 'Sonst bindet unspezifisch und das Signal ist nicht zuzuordnen.'],
  a7: ['Warum ist Überlauf-Stoffwechsel im Fed-Batch seltener als im Batch?', 'Zucker wird dosiert, das Angebot bleibt unter der kritischen Rate.'],
  a9: ['Protein mit Disulfidbrücken und Glykosylierung: Welcher Wirt?', 'Hefe oder Säugerzellen, nicht das Cytosol von E. coli.'],
  a10: ['Warum sind Algen für EPA und DHA interessanter als Fisch?', 'Fische bekommen die Fettsäuren selbst über Algen; der Umweg entfällt.'],
  a11: ['Warum braucht Kollagen Vitamin C?', 'Die Hydroxylasen für Prolin und Lysin brauchen Ascorbat; sonst ist die Tripelhelix instabil.'],
  b1: ['Aus der Steigung der log-Kurve wird µ bestimmt. Wie kommst du auf die Verdopplungszeit?', 'td = ln2/µ.'],
  b2: ['Warum ist kontinuierlicher Betrieb bei Arzneien selten?', 'Kontaminationsrisiko und Chargendokumentation; die Regulatorik denkt in Chargen.'],
  b3: ['Warum ist Schaum im Fermenter mehr als ein Schönheitsproblem?', 'Er trägt Zellen aus, stört Sonden und senkt den Sauerstoffeintrag.'],
  b4: ['Warum lässt sich ein Prozess nicht einfach zehnfach vergrößern?', 'Mischzeit, Sauerstoffeintrag und Wärmeabfuhr skalieren anders als das Volumen.'],
  b5: ['Zwei Prozesse, gleicher Titer: einer dauert 5 Tage, einer 10. Welcher ist besser?', 'Der kürzere: doppelte Produktivität bei gleichem Tank.'],
  b6: ['Warum ist die Aufreinigung bei Lebensmitteln billiger als bei Arzneien?', 'Geringere Reinheitsanforderungen, oft reicht Trennen und Trocknen.'],
  b7: ['Warum ist eine Kontamination im Fed-Batch teurer als im Schüttelkolben?', 'Wochen an Arbeit, Medium und Tankzeit sind verloren.'],
  b8: ['Warum sind definierte Medien in der Entwicklung beliebter als komplexe?', 'Sie sind reproduzierbar; komplexe schwanken je Charge.'],
  c1: ['Welche der drei Fermentationsarten braucht keine Novel-Food-Zulassung?', 'Die klassische Veredelung bekannter Lebensmittel, etwa Tempeh oder Joghurt.'],
  c2: ['Warum ist der RNA-Gehalt bei Mykoprotein ein Thema?', 'Viel RNA erhöht die Harnsäure; darum wird er im Prozess gesenkt.'],
  c3: ['Warum ist das Medium bei Fischzellen der Hauptkostentreiber?', 'Wachstumsfaktoren sind teuer und werden verbraucht, nicht recycelt.'],
  c4: ['Warum ist Prozesswasser in GMP-Anlagen schwer wiederzuverwenden?', 'Qualität und Nachweispflicht; jede Wiederverwendung muss validiert werden.'],
  c5: ['Was ist die Grundidee der industriellen Symbiose in Kalundborg?', 'Der Abfallstrom des einen Betriebs ist der Rohstoff des anderen.'],
  c6: ['Warum nennt man in einem Pitch immer die Annahme zur Zahl?', 'Die Jury prüft die Logik, nicht die Nachkommastelle.'],
  c7: ['Welche Falle lauert beim Vergleich von CO₂-Bilanzen?', 'Unterschiedliche Systemgrenzen und funktionelle Einheiten.'],
  c8: ['Warum gehört die Zulassungsdauer in jeden Zeitplan?', 'Novel Food braucht in der EU typischerweise Jahre; sie bestimmt den Markteintritt.'],
};
/* Kapitelfragen: nach dem letzten Baustein eines Kapitels, verbinden mehrere Bausteine */
window.BCCSYN = [
  { b: 'Proteine', q: 'Ein rekombinantes Enzym mit vier Disulfidbrücken soll in großer Menge gebaut werden. Gehe von der Sequenz bis zum gereinigten Protein durch, was schiefgehen kann.', a: 'Faltung im reduzierenden Cytosol scheitert, es entstehen Einschlusskörper. Lösungen: Periplasma, spezieller Stamm oder Hefe, kühler exprimieren. Beim Reinigen den pH vom pI fernhalten, sonst fällt es aus. Kontrolle über SDS-PAGE mit und ohne DTT.' },
  { b: 'Energie & Enzyme', q: 'Ein Hemmstoff senkt Vmax und lässt KM gleich. Erkläre den Typ, nenne ein Beispiel und sage, was im Fermenter passiert, wenn das Enzym ein Schrittmacher ist.', a: 'Nichtkompetitiv: Der Hemmer bindet unabhängig vom Substrat. Mehr Substrat hilft nicht. Ist das Enzym Schrittmacher, staut sich der Stoff davor und der Fluss sinkt proportional zur Hemmung.' },
  { b: 'Kohlenhydrate', q: 'Hefe im Fermenter bildet trotz Belüftung Ethanol. Erkläre den Weg von der Glucose bis zum Ethanol und nenne zwei Prozesshebel.', a: 'Zu viel Zucker sättigt die Atmung, die Glykolyse läuft weiter, Pyruvat geht über Acetaldehyd zu Ethanol, um NAD⁺ zu regenerieren. Hebel: Zucker dosiert zufüttern, Sauerstoffeintrag erhöhen, Wachstumsrate begrenzen.' },
  { b: 'Citratzyklus & Atmung', q: 'Rechne vor, wie viel ATP ein Mol Glucose vollständig oxidiert liefert, und sage, wo die Zahl in der Literatur schwankt.', a: 'Grob 30 bis 32: 2 aus der Glykolyse, 2 GTP im Zyklus, der Rest aus 10 NADH (2,5) und 2 FADH₂ (1,5). Schwankt durch Shuttles, Protonenleck und die Zahl der c-Einheiten.' },
  { b: 'Membran & Transport', q: 'Warum braucht eine Zelle im Fermenter Energie, auch wenn sie nicht wächst?', a: 'Erhaltungsstoffwechsel: Ionengradienten aufrechterhalten, Proteine ersetzen, Schäden reparieren. Deshalb sinkt die Ausbeute, wenn ein Prozess lange bei geringer Wachstumsrate läuft.' },
  { b: 'Lipide & Stickstoff', q: 'Erkläre, warum ein Mensch nach drei Tagen Fasten Ketonkörper nutzt, aber nicht entgleist.', a: 'Glykogen ist leer, Lipolyse liefert Fettsäuren, Oxalacetat geht in die Gluconeogenese, Acetyl-CoA wird zu Ketonkörpern. Restinsulin bremst die Lipolyse, deshalb bleibt der pH stabil.' },
  { b: 'Gene & Proteine bauen', q: 'Ein Humanprotein wird in E. coli exprimiert: viel mRNA, wenig aktives Protein. Nenne vier mögliche Ursachen und je einen Test.', a: 'Seltene Codons (Codon-Analyse), Einschlusskörper (Pellet auf Gel), fehlende Glykosylierung oder Disulfide (Wirtwechsel), Proteasen im Stamm (Protease-defizienter Stamm).' },
  { b: 'Methoden', q: 'Du sollst die Reinheit und Aktivität eines Enzyms über vier Reinigungsschritte dokumentieren. Welche Tabelle legst du an?', a: 'Je Schritt: Gesamtprotein, Gesamtaktivität, spezifische Aktivität, Ausbeute in Prozent, Anreicherungsfaktor. Dazu ein Gel. Die spezifische Aktivität muss steigen, die Ausbeute sinkt.' },
  { b: 'Bioprozess', q: 'Du hast 20 g/L Titer im 10-Liter-Maßstab. Was prüfst du, bevor du 10 Kubikmeter versprichst?', a: 'Sauerstoffeintrag und Kühlung im Großen, Mischzeit, Scherkräfte, Medienkosten je Kilo, Aufreinigung im Maßstab, Kontaminationsrisiko und ob die Produktivität je Liter und Stunde hält.' },
  { b: 'Cases', q: 'Formuliere in 60 Sekunden auf Englisch, warum ein Fermentationsprodukt an den Kosten scheitern kann, obwohl die Technik funktioniert.', a: 'Substrat und Aufreinigung bestimmen den Preis je Kilo. Gegen Hähnchen bei 3 bis 6 Euro je Kilo braucht es hohe Ausbeute, kurze Prozesse und billige Medien. Die Technik beweist Machbarkeit, nicht Wettbewerbsfähigkeit.' },
];
