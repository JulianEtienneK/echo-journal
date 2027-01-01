// Wirkstoffe lernen: pro Monat 5 neu zugelassene Wirkstoffe mit Steckbrief (Kern und Hintergrund) und vorbereiteten Karten.
// kern = Indizes der 4 Kernkarten (gehen beim Lesen in die Wiederholung); die übrigen sind optional („Mehr Karten“).
// Das Monats-Update des Zulassungs-Radars hängt hier jeden Monat einen neuen Block an (neueste zuerst).
window.WS_DATA = {
 "monate": [
  {
   "monat": "2027-01",
   "titel": "Januar 2027",
   "intro": "Fünf Zulassungen aus November und Dezember 2026. Sie führen durch Appetit- und Sättigungshormone, die Blutdruckregulation über Aldosteron, Zelltherapie gegen Blutkrebs, B-Zell-Überleben bei Autoimmunität und eine Speicherkrankheit, bei der das Gehirn lange unerreichbar war.",
   "wirkstoffe": [
    {
     "id": "cagrisema",
     "name": "CagriSema",
     "marke": "Glemway",
     "firma": "Novo Nordisk",
     "zulassung": "FDA 17.12.2026",
     "thema": "Sättigungshormone · Adipositas",
     "farbe": "Kardiometabolisch",
     "warum": "Erste zugelassene Kombination aus GLP-1 und Amylin. Amylin ist das zweite große Sättigungssignal nach GLP-1 und die Basis vieler Nachfolger (z. B. Amycretin).",
     "abschnitte": [
      [
       "Was es ist",
       "Eine Fertigspritze einmal pro Woche mit zwei Peptiden: Semaglutid (GLP-1-Rezeptoragonist, bekannt als Wegovy) und Cagrilintid (lang wirksames Amylin-Analogon). Zugelassen zur Gewichtsreduktion bei Adipositas oder Übergewicht mit mindestens einer Begleiterkrankung."
      ],
      [
       "Hintergrund: Amylin",
       "Amylin wird zusammen mit Insulin von den Betazellen der Bauchspeicheldrüse ausgeschüttet. Es bremst die Magenentleerung, hemmt die Glukagonfreisetzung nach dem Essen und meldet dem Hirnstamm (Area postrema) Sättigung. Das erste Amylin-Analogon, Pramlintid, kam 2005 für Diabetes, musste aber zu jeder Mahlzeit gespritzt werden."
      ],
      [
       "Hintergrund: GLP-1",
       "GLP-1 ist ein Darmhormon (Inkretin) aus den L-Zellen. Es steigert die Insulinausschüttung nur bei erhöhtem Blutzucker, senkt Glukagon, verlangsamt die Magenentleerung und dämpft den Appetit über den Hypothalamus. Amylin wirkt über andere Rezeptoren und Hirnregionen, deshalb addieren sich die Effekte."
      ],
      [
       "Die Daten",
       "REDEFINE 1 (68 Wochen): −22,7 % Körpergewicht vs. −2,3 % unter Placebo (Efficacy-Estimand; −20,4 % nach Treatment-Estimand); 23,1 % verloren mindestens 30 %. In REDEFINE 4 verfehlte CagriSema die Nicht-Unterlegenheit gegenüber Tirzepatid. Nebenwirkungen vor allem Übelkeit, Erbrechen, Durchfall wie bei der GLP-1-Klasse."
      ],
      [
       "Bedeutung",
       "Selbstzahler zahlen in den USA 149 $ für die erste Füllung, danach 299 $ pro Monat. Der Markt wird über Preis und Verträglichkeit entschieden; Nachfolger wie Amycretin (ein Molekül für beide Rezeptoren) und Retatrutid (dreifacher Agonist) sind in Phase 3."
      ]
     ],
     "karten": [
      [
       "CagriSema (Glemway): Wirkprinzip und Indikation?",
       "Fixkombination aus Semaglutid (GLP-1-Agonist) und Cagrilintid (Amylin-Analogon), 1× wöchentlich s.c. Adipositas bzw. Übergewicht mit Komorbidität (FDA 17.12.2026)."
      ],
      [
       "Wo wird Amylin gebildet, und was bewirkt es?",
       "In den Betazellen des Pankreas, zusammen mit Insulin. Es verlangsamt die Magenentleerung, hemmt postprandiales Glukagon und vermittelt Sättigung über den Hirnstamm."
      ],
      [
       "Was macht GLP-1?",
       "Darmhormon (Inkretin) aus den L-Zellen: glukoseabhängige Insulinfreisetzung, weniger Glukagon, langsamere Magenentleerung, weniger Appetit."
      ],
      [
       "Welches war das erste Amylin-Analogon?",
       "Pramlintid (Symlin), 2005 für Diabetes zugelassen; musste zu jeder Mahlzeit gespritzt werden."
      ],
      [
       "Kerndaten REDEFINE 1?",
       "−22,7 % Gewicht vs. −2,3 % unter Placebo nach 68 Wochen; 23,1 % erreichten ≥30 % Gewichtsverlust."
      ],
      [
       "Wie schnitt CagriSema gegen Tirzepatid ab?",
       "In REDEFINE 4 wurde die Nicht-Unterlegenheit gegenüber Tirzepatid verfehlt."
      ],
      [
       "Warum ergänzen sich GLP-1 und Amylin?",
       "Sie wirken über unterschiedliche Rezeptoren und Hirnregionen (Hypothalamus bzw. Area postrema), die Sättigungseffekte addieren sich."
      ],
      [
       "Häufigste Nebenwirkungen?",
       "Gastrointestinal: Übelkeit, Erbrechen, Durchfall, Verstopfung, wie bei der GLP-1-Klasse."
      ]
     ],
     "kern": [
      0,
      1,
      4,
      6
     ],
     "quellen": [
      "https://www.fiercepharma.com/pharma/cagrisema-becomes-glemway-novo-fda-nod-brings-amylin-combo-approach-obesity",
      "https://statnews.com/2026/12/17/fda-approves-cagrisema-weight-loss-treatment-glemway"
     ]
    },
    {
     "id": "lorundrostat",
     "name": "Lorundrostat",
     "marke": "Lohypto",
     "firma": "Mineralys Therapeutics",
     "zulassung": "FDA 18.12.2026",
     "thema": "Blutdruck · Aldosteron",
     "farbe": "Kardiometabolisch",
     "warum": "Zweiter Vertreter einer neuen Blutdruckklasse, die Aldosteron an der Quelle abschaltet. Am Beispiel lässt sich das Renin-Angiotensin-Aldosteron-System und das Problem der Selektivität zwischen zwei fast gleichen Enzymen lernen.",
     "abschnitte": [
      [
       "Was es ist",
       "Eine Tablette 50 mg einmal täglich, die das Enzym Aldosteronsynthase (CYP11B2) hemmt. Zugelassen für Erwachsene, deren Blutdruck mit anderen Mitteln nicht ausreichend kontrolliert ist, auch bei eingeschränkter Nierenfunktion bis eGFR 30."
      ],
      [
       "Hintergrund: Aldosteron",
       "Aldosteron entsteht in der Zona glomerulosa der Nebennierenrinde, angestoßen von Angiotensin II und hohem Kalium. Es wirkt am Mineralokortikoid-Rezeptor im distalen Nephron: mehr Natrium- und Wasserrückresorption (über ENaC), mehr Kaliumausscheidung. Zu viel Aldosteron treibt den Blutdruck und schädigt Herz, Gefäße und Niere."
      ],
      [
       "Hintergrund: Therapieresistente Hypertonie",
       "Als resistent gilt ein Blutdruck über dem Ziel trotz drei Medikamenten inklusive Diuretikum. Ein Teil dieser Patienten hat einen unerkannten primären Hyperaldosteronismus. Bisher war Spironolacton (Mineralokortikoid-Rezeptor-Blocker) das Mittel der vierten Wahl; es blockiert den Rezeptor, lässt den Aldosteronspiegel aber sogar steigen und verursacht hormonelle Nebenwirkungen wie Gynäkomastie."
      ],
      [
       "Hintergrund: Selektivität",
       "CYP11B2 ist zu etwa 93 % identisch mit CYP11B1, das den letzten Schritt der Cortisolbildung macht. Frühere Hemmer wie Osilodrostat senken beides und werden deshalb gegen Cushing eingesetzt. Lorundrostat und Baxdrostat sind selektiv genug, um Cortisol zu schonen."
      ],
      [
       "Die Daten",
       "Launch-HTN (Phase 3): systolischer Praxisblutdruck placebobereinigt −9,1 mmHg nach 6 und −11,6 mmHg nach 12 Wochen, gehalten bis 48 Wochen (Transform-HTN). Warnhinweise: Hyperkaliämie und Hyponatriämie; häufig auch Nierenfunktionsverschlechterung und Hypotonie."
      ],
      [
       "Bedeutung",
       "Nach Baxdrostat (AstraZeneca, Baxfendy, Mai 2026) der zweite Aldosteronsynthase-Hemmer. ICER (Nov 2026) sieht den Nutzen ähnlich dem von Generika und Baxdrostat zum aktuellen Preis als „low value“; Preis und Erstattung entscheiden über die Verbreitung. US-Start Anfang 2027."
      ]
     ],
     "karten": [
      [
       "Lorundrostat (Lohypto): Wirkprinzip und Indikation?",
       "Selektiver Aldosteronsynthase-(CYP11B2-)Hemmer, 50 mg 1× täglich. Unkontrollierte Hypertonie trotz anderer Antihypertensiva (FDA 18.12.2026)."
      ],
      [
       "Wo wird Aldosteron gebildet, und wie wirkt es?",
       "Zona glomerulosa der Nebennierenrinde. Am Mineralokortikoid-Rezeptor im distalen Nephron: Natrium- und Wasserretention, Kaliumausscheidung."
      ],
      [
       "Was stimuliert die Aldosteronfreisetzung?",
       "Vor allem Angiotensin II (Renin-Angiotensin-System) und eine hohe Kaliumkonzentration im Blut."
      ],
      [
       "Definition therapieresistente Hypertonie?",
       "Blutdruck über dem Zielwert trotz drei Antihypertensiva in ausreichender Dosis, darunter ein Diuretikum."
      ],
      [
       "Warum ist die Selektivität für CYP11B2 schwierig und wichtig?",
       "CYP11B2 ist zu ~93 % identisch mit CYP11B1 (Cortisolsynthese). Ein unselektiver Hemmer würde Cortisol senken (Nebenniereninsuffizienz)."
      ],
      [
       "Kerndaten Launch-HTN?",
       "Systolischer Blutdruck placebobereinigt −9,1 mmHg nach 6 und −11,6 mmHg nach 12 Wochen."
      ],
      [
       "Wichtigste Nebenwirkung der Klasse, und warum?",
       "Hyperkaliämie: Ohne Aldosteron scheidet die Niere weniger Kalium aus. Dazu Hyponatriämie."
      ],
      [
       "Unterschied zu Spironolacton?",
       "Spironolacton blockiert den Rezeptor (Aldosteron steigt, hormonelle Nebenwirkungen wie Gynäkomastie). Aldosteronsynthase-Hemmer senken das Hormon selbst."
      ],
      [
       "Welcher Aldosteronsynthase-Hemmer kam zuerst?",
       "Baxdrostat (AstraZeneca, Baxfendy), FDA-Zulassung im Mai 2026."
      ]
     ],
     "kern": [
      0,
      1,
      5,
      6
     ],
     "quellen": [
      "https://www.tctmd.com/news/lorundrostat-gains-fda-approval-hypertension-treatment",
      "https://www.drugs.com/history/lohypto.html",
      "https://icer.org/assessment/hypertension-2026/"
     ]
    },
    {
     "id": "anito-cel",
     "name": "Anitocabtagen-Autoleucel (anito-cel)",
     "marke": "Zenddmya",
     "firma": "Gilead/Kite (mit Arcellx)",
     "zulassung": "FDA 22.12.2026 (beschleunigt)",
     "thema": "Zelltherapie · Multiples Myelom",
     "farbe": "Selten & Hämatologie",
     "warum": "Dritte BCMA-gerichtete CAR-T beim Myelom, mit einem neuartigen Bindemodul statt eines Antikörperfragments und ohne die Parkinson-ähnliche Spättoxizität des Vorgängers. Gutes Beispiel, um CAR-T von der Herstellung bis zu den Nebenwirkungen zu verstehen.",
     "abschnitte": [
      [
       "Was es ist",
       "Eine einmalige Infusion körpereigener T-Zellen, die im Labor mit einem chimären Antigenrezeptor gegen BCMA ausgestattet wurden. Beschleunigt zugelassen für Erwachsene mit rezidiviertem/refraktärem multiplem Myelom nach mindestens drei Vortherapien (Proteasom-Hemmer, IMiD, Anti-CD38)."
      ],
      [
       "Hintergrund: Multiples Myelom",
       "Bösartige Vermehrung von Plasmazellen im Knochenmark, die oft ein monoklonales Immunglobulin (M-Protein) bilden. Typische Organschäden fasst das Kürzel CRAB zusammen: Hyperkalzämie, Niereninsuffizienz, Anämie, Knochenläsionen. Die Krankheit ist meist nicht heilbar und kehrt nach jeder Therapielinie zurück."
      ],
      [
       "Hintergrund: CAR-T",
       "T-Zellen werden per Leukapherese gesammelt, genetisch mit dem CAR versehen (meist per Lentivirus), vermehrt und nach einer Chemotherapie zur Lymphodepletion zurückgegeben. Der CAR verbindet ein Erkennungsmodul mit T-Zell-Signaldomänen (CD3ζ plus kostimulierende Domäne). Typische Nebenwirkungen: Zytokinfreisetzungssyndrom (CRS, Behandlung u. a. mit dem IL-6-Rezeptor-Antikörper Tocilizumab) und Neurotoxizität (ICANS)."
      ],
      [
       "Hintergrund: BCMA und der D-Domain-Binder",
       "BCMA (B-Zell-Reifungsantigen) sitzt fast nur auf Plasmazellen und ist deshalb ein gutes Myelom-Ziel. Vorgänger sind Ide-cel (Abecma) und Cilta-cel (Carvykti); bei Cilta-cel traten verzögerte Parkinson-ähnliche Neurotoxizitäten auf. Anito-cel erkennt BCMA über eine kleine synthetische „D-Domain“ statt eines Antikörperfragments (scFv)."
      ],
      [
       "Die Daten",
       "iMMagine-1 (n=117): Ansprechen 96 %, komplette oder stringent komplette Remission 76 %, mediane Nachbeobachtung 23,5 Monate. CRS 85 % (ein tödlicher Fall), ICANS 8 %, keine Parkinson-Symptomatik, keine Hirnnervenlähmungen. Boxed Warning: CRS, ICANS, HLH-ähnliches Syndrom, anhaltende Zytopenien, sekundäre hämatologische Malignome."
      ],
      [
       "Bedeutung",
       "Herausforderer von Carvykti; Gilead hat dafür Arcellx übernommen. Zum Start ca. 200 Behandlungszentren. Die Konkurrenz durch bispezifische Antikörper (ohne individuelle Herstellung) bleibt groß; Preis nicht veröffentlicht."
      ]
     ],
     "karten": [
      [
       "Anito-cel (Zenddmya): Wirkprinzip und Indikation?",
       "Autologe BCMA-gerichtete CAR-T-Zelltherapie, einmalige Infusion. R/R multiples Myelom nach ≥3 Vortherapien inkl. PI, IMiD, Anti-CD38 (FDA 22.12.2026, beschleunigt)."
      ],
      [
       "Was bedeutet CRAB beim Myelom?",
       "Hyperkalzämie (Calcium), Niereninsuffizienz (Renal), Anämie, Knochenläsionen (Bone): typische Endorganschäden."
      ],
      [
       "Wie entsteht eine CAR-T-Therapie?",
       "Leukapherese, genetische Ausstattung der T-Zellen mit dem CAR (meist Lentivirus), Vermehrung, Lymphodepletion mit Chemotherapie, Rückinfusion."
      ],
      [
       "Warum ist BCMA ein gutes Ziel beim Myelom?",
       "Es wird fast ausschließlich auf (malignen) Plasmazellen exprimiert und kaum auf anderen Geweben."
      ],
      [
       "Kerndaten iMMagine-1?",
       "Ansprechen 96 %, komplette Remission 76 % (n=117); ICANS nur 8 %, keine Parkinson-Symptomatik."
      ],
      [
       "Was ist das CRS, und wie wird es behandelt?",
       "Zytokinfreisetzungssyndrom durch massive T-Zell-Aktivierung (Fieber, Blutdruckabfall). Behandlung u. a. mit Tocilizumab (IL-6-Rezeptor-Antikörper) und Steroiden."
      ],
      [
       "Was unterscheidet das Bindemodul von anito-cel?",
       "Eine kleine synthetische D-Domain statt eines scFv-Antikörperfragments."
      ],
      [
       "Welche Spättoxizität trat bei Cilta-cel auf?",
       "Verzögerte Parkinson-ähnliche Bewegungsstörungen (Parkinsonismus) und Hirnnervenlähmungen."
      ]
     ],
     "kern": [
      0,
      2,
      4,
      5
     ],
     "quellen": [
      "https://www.ajmc.com/view/fda-grants-accelerated-approval-to-anito-cel-for-r-r-multiple-myeloma",
      "https://www.fiercepharma.com/pharma/gilead-myeloma-car-t-zenddmya-anito-cel-wins-fda-nod-rival-jj-legends-carvykti"
     ]
    },
    {
     "id": "ianalumab",
     "name": "Ianalumab",
     "marke": "Khondaya",
     "firma": "Novartis",
     "zulassung": "FDA 14.12.2026 · Japan 24.12.2026",
     "thema": "B-Zellen · Sjögren-Erkrankung",
     "farbe": "Immunologie",
     "warum": "Erste gezielte Therapie bei Sjögren, einer häufigen, oft unterschätzten Autoimmunerkrankung. Zeigt, wie das B-Zell-Überlebenssignal BAFF funktioniert, und warum eine Zulassung auf einen Teil der Studienpatienten eingeschränkt werden kann.",
     "abschnitte": [
      [
       "Was es ist",
       "Ein vollhumaner Antikörper gegen den BAFF-Rezeptor, 300 mg unter die Haut alle 4 Wochen. Die FDA hat ihn nur für die schwere Sjögren-Erkrankung zugelassen, Japan für das Sjögren-Syndrom."
      ],
      [
       "Hintergrund: Sjögren-Erkrankung",
       "Autoimmunerkrankung, bei der Lymphozyten Speichel- und Tränendrüsen infiltrieren: Mund- und Augentrockenheit (Sicca), Müdigkeit, Gelenkschmerzen. Viele haben Antikörper gegen Ro/SSA und La/SSB. Ein Teil entwickelt systemische Beteiligung (Lunge, Niere, Nerven, Blutgefäße); das Lymphomrisiko ist deutlich erhöht. Frauen sind etwa neunmal häufiger betroffen. Bisher gab es nur symptomatische Mittel."
      ],
      [
       "Hintergrund: BAFF und B-Zellen",
       "BAFF (auch BLyS) ist ein Überlebenssignal für reife B-Zellen; bei Sjögren und Lupus ist es erhöht und hält autoreaktive B-Zellen am Leben. Belimumab fängt BAFF ab und ist bei Lupus zugelassen. Ianalumab setzt am Rezeptor an: Es blockiert das Signal und markiert die B-Zellen zugleich für die Zerstörung durch Immunzellen (ADCC); dafür ist der Antikörper nach Herstellerangaben zuckertechnisch verändert (defukosyliert)."
      ],
      [
       "Die Daten",
       "NEPTUNUS-1 und -2 (ESSDAI ≥5) erreichten ihren Endpunkt nach 48 Wochen, aber nur mit 1,3 bzw. 1,0 Punkten Vorteil auf der Krankheitsaktivitätsskala ESSDAI. Bei Patienten mit ESSDAI >13 betrug der Vorteil gepoolt 2,8 Punkte; deshalb beschränkte die FDA das Label auf schwere Erkrankung. Vorab: Hepatitis-B-Screening, Lebendimpfungen mindestens 4 Wochen vorher, Steroid-Prämedikation bei der ersten Spritze."
      ],
      [
       "Bedeutung",
       "Novartis hält an Milliarden-Spitzenumsatz fest, Analysten sehen den Markt durch das enge Label kleiner. Konkurrenten wie Dazodalibep, Nipocalimab und Telitacicept folgen. Die Phase 3 bei Erstlinien-ITP (VAYHIT1) scheiterte im Dezember 2026; die EU-Entscheidung steht noch aus."
      ]
     ],
     "karten": [
      [
       "Ianalumab (Khondaya): Wirkprinzip und Indikation?",
       "Antikörper gegen den BAFF-Rezeptor: blockiert das B-Zell-Überlebenssignal und depletiert B-Zellen (ADCC). Schwere Sjögren-Erkrankung (FDA 14.12.2026), Japan 24.12.2026."
      ],
      [
       "Was passiert bei der Sjögren-Erkrankung?",
       "Lymphozytäre Infiltration von Speichel- und Tränendrüsen mit Mund- und Augentrockenheit; teils systemische Beteiligung und erhöhtes Lymphomrisiko."
      ],
      [
       "Typische Autoantikörper bei Sjögren?",
       "Anti-Ro/SSA und Anti-La/SSB."
      ],
      [
       "Was ist BAFF?",
       "B-Zell-aktivierender Faktor (BLyS), Überlebenssignal für reife B-Zellen; bei Sjögren und Lupus erhöht."
      ],
      [
       "Kerndaten NEPTUNUS-1/-2?",
       "ESSDAI-Vorteil nur 1,3 bzw. 1,0 Punkte vs. Placebo nach 48 Wochen; bei ESSDAI >13 gepoolt 2,8 Punkte."
      ],
      [
       "Warum gilt die FDA-Zulassung nur für schwere Sjögren-Erkrankung?",
       "Der klinisch relevante Effekt zeigte sich vor allem bei hoher Krankheitsaktivität (ESSDAI >13); in der breiten Studienpopulation war er klein."
      ],
      [
       "Welcher BAFF-Hemmer ist bei Lupus zugelassen?",
       "Belimumab; er fängt lösliches BAFF ab, statt den Rezeptor zu blockieren."
      ],
      [
       "Was misst der ESSDAI?",
       "Die systemische Krankheitsaktivität der Sjögren-Erkrankung über 12 Organbereiche (ärztliche Skala); ESSPRI erfasst die Beschwerden aus Patientensicht."
      ]
     ],
     "kern": [
      0,
      1,
      4,
      5
     ],
     "quellen": [
      "https://www.fiercepharma.com/pharma/novartis-wins-first-fda-approval-sjogrens-khondaya-catch",
      "https://www.novartis.com/jp-ja/news/media-releases/prkk20261224",
      "https://www.fda.gov/drugs/novel-drug-approvals-fda/novel-drug-approvals-2026"
     ]
    },
    {
     "id": "venglustat",
     "name": "Venglustat",
     "marke": "Infilbray",
     "firma": "Sanofi",
     "zulassung": "FDA 18.11.2026",
     "thema": "Lysosomale Speicherkrankheit · Gehirn",
     "farbe": "Selten & Hämatologie",
     "warum": "Erste Therapie für die neurologischen Symptome bei Morbus Gaucher Typ 3. Lehrbeispiel für Substratreduktion und die Blut-Hirn-Schranke als Grenze großer Enzymtherapien; das gleiche Gen (GBA1) ist zudem der wichtigste genetische Risikofaktor für Parkinson.",
     "abschnitte": [
      [
       "Was es ist",
       "Eine Tablette täglich, die das Enzym Glucosylceramid-Synthase hemmt und ins Gehirn gelangt. Zugelassen für die neurologischen Manifestationen des Morbus Gaucher Typ 3 bei Erwachsenen und Kindern ab 15 kg."
      ],
      [
       "Hintergrund: Morbus Gaucher",
       "Autosomal-rezessive Mutationen im GBA1-Gen führen zu einem Mangel an Glucocerebrosidase. Dadurch sammelt sich Glucosylceramid in Lysosomen von Makrophagen an („Gaucher-Zellen“): große Milz und Leber, Anämie, Blutungsneigung, Knochenschäden. Typ 1 verschont das Nervensystem, Typ 2 verläuft im Säuglingsalter tödlich, Typ 3 ist chronisch-neuronopathisch (u. a. Blicklähmung, Ataxie, Krampfanfälle, kognitive Störungen)."
      ],
      [
       "Hintergrund: Enzymersatz vs. Substratreduktion",
       "Die Enzymersatztherapie (z. B. Imiglucerase/Cerezyme) ersetzt das fehlende Enzym per Infusion alle zwei Wochen und wirkt gut im Körper, überwindet aber die Blut-Hirn-Schranke nicht. Substratreduktion drosselt stattdessen die Bildung von Glucosylceramid; die bisherigen Tabletten Miglustat und Eliglustat gelangen nicht ausreichend ins Gehirn. Venglustat ist hirngängig."
      ],
      [
       "Die Daten",
       "LEAP2MONO (Phase 3, ab 12 Jahren): Venglustat als Tablette versus Enzymersatztherapie. Nach einem Jahr signifikant besser bei Gang, Gleichgewicht und Sprache (modifizierte SARA) und bei der Denkleistung (RBANS). Studiengröße und Preis sind nicht veröffentlicht."
      ],
      [
       "Bedeutung",
       "Sehr kleine Patientengruppe (in den USA wenige Hundert), finanziell klein für Sanofi. EU und Japan prüfen (Orphan). Bei GBA-assoziiertem Parkinson und bei Morbus Fabry (PERIDOT) ist Venglustat gescheitert."
      ]
     ],
     "karten": [
      [
       "Venglustat (Infilbray): Wirkprinzip und Indikation?",
       "Hirngängiger oraler Glucosylceramid-Synthase-Hemmer (Substratreduktion). Neurologische Manifestationen des Morbus Gaucher Typ 3 (FDA 18.11.2026)."
      ],
      [
       "Welcher Enzymdefekt liegt Morbus Gaucher zugrunde?",
       "Mangel an Glucocerebrosidase durch Mutationen im GBA1-Gen (autosomal-rezessiv); Glucosylceramid sammelt sich in Makrophagen-Lysosomen."
      ],
      [
       "Gaucher Typ 1, 2 und 3: Unterschied?",
       "Typ 1 ohne Nervensystem-Beteiligung (häufigster), Typ 2 akut neuronopathisch im Säuglingsalter, Typ 3 chronisch neuronopathisch."
      ],
      [
       "Warum hilft die Enzymersatztherapie nicht gegen die Hirnsymptome?",
       "Das große Enzym überwindet die Blut-Hirn-Schranke nicht."
      ],
      [
       "Was ist Substratreduktionstherapie?",
       "Man bremst die Bildung des Speicherstoffs (hier Glucosylceramid) statt das abbauende Enzym zu ersetzen."
      ],
      [
       "Kerndaten LEAP2MONO?",
       "Nach einem Jahr besser als Enzymersatztherapie bei Gang, Gleichgewicht und Sprache (mSARA) und Kognition (RBANS)."
      ],
      [
       "Was sind Gaucher-Zellen?",
       "Mit Glucosylceramid überladene Makrophagen, typisch in Milz, Leber und Knochenmark."
      ],
      [
       "Welche Verbindung hat GBA1 zu Parkinson?",
       "GBA1-Mutationen sind der häufigste genetische Risikofaktor für Parkinson; Venglustat scheiterte aber in einer Studie bei GBA-Parkinson."
      ]
     ],
     "kern": [
      0,
      1,
      3,
      5
     ],
     "quellen": [
      "https://www.fiercepharma.com/pharma/sanofi-snags-fda-nod-become-first-neurologic-treatment-rare-gd3",
      "https://www.ajmc.com/view/fda-approves-venglustat-for-neurological-symptoms-of-type-3-gaucher"
     ]
    }
   ]
  },
  {
   "monat": "2026-12",
   "titel": "Dezember 2026",
   "intro": "Fünf Zulassungen aus August bis November 2026, ausgewählt nach neuem Wirkprinzip, Reichweite und Lernwert. Jede steht für ein Stück Medizin, das sich dahinter lohnt: Gerinnung, Krebs-Signalwege, Hormontherapie, Schlaf-Wach-Regulation und ADHS-Pharmakologie.",
   "wirkstoffe": [
    {
     "id": "asundexian",
     "name": "Asundexian",
     "marke": "Sunharbo",
     "firma": "Bayer",
     "zulassung": "FDA 09.11.2026",
     "thema": "Gerinnung · Schlaganfall",
     "farbe": "Kardiometabolisch",
     "warum": "Erster Faktor-XIa-Hemmer überhaupt. Die Idee dahinter, Thrombosen zu verhindern, ohne die Blutstillung zu stören, verfolgt die Gerinnungsforschung seit Jahrzehnten.",
     "abschnitte": [
      [
       "Was es ist",
       "Eine Tablette einmal täglich, die den Gerinnungsfaktor XIa hemmt. Zugelassen zur Vorbeugung eines erneuten Schlaganfalls nach einem nicht-kardioembolischen ischämischen Schlaganfall oder einer Hochrisiko-TIA, zusätzlich zur üblichen Thrombozytenhemmung (ASS, Clopidogrel)."
      ],
      [
       "Hintergrund: die Gerinnung",
       "Die Gerinnung hat zwei Aufgaben, die sich biochemisch teilweise trennen lassen. Blutstillung nach einer Verletzung startet vor allem über Tissue Factor (extrinsischer Weg) und braucht Faktor XI kaum. Ein Thrombus, der in einem Gefäß wächst, wird dagegen stark über eine Verstärkerschleife angetrieben, in der Thrombin Faktor XI aktiviert. Der Hinweis kam aus der Genetik: Menschen mit angeborenem Faktor-XI-Mangel (Hämophilie C) bluten selten spontan, haben aber weniger Schlaganfälle und venöse Thrombosen."
      ],
      [
       "Hintergrund: Schlaganfall",
       "Rund 85 % der Schlaganfälle sind ischämisch (Gefäßverschluss), der Rest Blutungen. Kommt das Gerinnsel aus dem Herzen, meist bei Vorhofflimmern, heißt der Schlaganfall kardioembolisch, und Antikoagulanzien wie Apixaban helfen klar. Bei den anderen Ursachen (Arteriosklerose großer Gefäße, verschlossene kleine Gefäße, unklare Quelle) haben klassische Antikoagulanzien im Verhältnis zum Blutungsrisiko enttäuscht. Dort blieb es bei Thrombozytenhemmern."
      ],
      [
       "Die Daten",
       "OCEANIC-STROKE, über 12.000 Patienten: 26 % weniger ischämische Schlaganfälle als unter Placebo, jeweils zusätzlich zu Thrombozytenhemmern. Schwere Blutungen 1,9 % gegenüber 1,7 %. Häufigste Nebenwirkung: Durchfall. Bei Vorhofflimmern war Asundexian dagegen gescheitert: OCEANIC-AF wurde abgebrochen, weil es Apixaban unterlegen war."
      ],
      [
       "Bedeutung",
       "Listenpreis 748,50 $ für 30 Tage. Für Bayer soll es einen Teil des Umsatzes ersetzen, den Xarelto an Generika verliert. Konkurrenz: Milvexian (BMS/J&J) mit Rückschlägen, Abelacimab (Novartis) als Spritze. China ließ als erstes Land zu, die EU-Entscheidung wird für Q3 2027 erwartet."
      ]
     ],
     "karten": [
      [
       "Asundexian (Sunharbo): Wirkprinzip und Indikation?",
       "Oraler Faktor-XIa-Hemmer. Sekundärprävention nach nicht-kardioembolischem ischämischem Schlaganfall oder Hochrisiko-TIA, zusätzlich zu Thrombozytenhemmern (FDA 09.11.2026)."
      ],
      [
       "Welche genetische Beobachtung machte Faktor XI zum Ziel?",
       "Menschen mit angeborenem Faktor-XI-Mangel (Hämophilie C) bluten kaum spontan, haben aber weniger Schlaganfälle und Thrombosen."
      ],
      [
       "Warum stört ein Faktor-XI-Hemmer die Blutstillung weniger als ein Xa- oder Thrombin-Hemmer?",
       "Blutstillung nach Verletzung läuft vor allem über Tissue Factor (extrinsisch) und die gemeinsame Endstrecke. Faktor XI treibt vor allem die Verstärkerschleife an, die Thromben in Gefäßen wachsen lässt."
      ],
      [
       "Wo greifen Rivaroxaban/Apixaban, Dabigatran und Asundexian in der Gerinnung an?",
       "Rivaroxaban/Apixaban: Faktor Xa. Dabigatran: Thrombin (IIa). Beide in der gemeinsamen Endstrecke. Asundexian: Faktor XIa, weiter oben in der intrinsischen Verstärkung."
      ],
      [
       "OCEANIC-STROKE: Wirkung und Blutungen?",
       "Über 12.000 Patienten: ischämische Schlaganfälle −26 % gegenüber Placebo, schwere Blutungen 1,9 % vs. 1,7 %."
      ],
      [
       "Was heißt „nicht-kardioembolischer“ Schlaganfall, und wie wurde er bisher vorgebeugt?",
       "Das Gerinnsel stammt nicht aus dem Herzen (z. B. Arteriosklerose, kleine Gefäße, unklare Quelle). Standard: Thrombozytenhemmer, weil klassische Antikoagulanzien dort zu viel Blutung für zu wenig Nutzen brachten."
      ],
      [
       "Wo ist Asundexian gescheitert, und was lehrt das?",
       "Bei Vorhofflimmern: OCEANIC-AF wurde wegen Unterlegenheit gegenüber Apixaban abgebrochen. Die schwächere Hemmung reicht bei großen Gerinnseln aus dem Herzen nicht; die Klasse passt nicht überall."
      ],
      [
       "Welcher Anteil der Schlaganfälle ist ischämisch?",
       "Rund 85 %; der Rest sind Hirnblutungen (intrazerebral oder subarachnoidal)."
      ]
     ],
     "quellen": [
      "https://www.fiercepharma.com/pharma/bayer-brings-factor-xia-us-stroke-prevention-fda-nod-1st-class-asundexian",
      "https://www.biopharmadive.com/news/bayer-sunharbo-asundexian-fda-approve-stroke-factor-xi/872837/"
     ],
     "kern": [
      0,
      1,
      2,
      4
     ]
    },
    {
     "id": "daraxonrasib",
     "name": "Daraxonrasib",
     "marke": "Rasonque",
     "firma": "Revolution Medicines",
     "zulassung": "FDA 26.08.2026 · EU 16.11.2026",
     "thema": "Krebs-Signalwege · Pankreaskarzinom",
     "farbe": "Onkologie",
     "warum": "RAS galt 40 Jahre lang als unangreifbar. Daraxonrasib verdoppelt beim Pankreaskarzinom, einer der tödlichsten Krebsarten, das Überleben und hatte den stärksten Onkologie-Start bisher.",
     "abschnitte": [
      [
       "Was es ist",
       "Eine Tablette, die aktives RAS-Protein hemmt, unabhängig von der Mutation. Zugelassen für das metastasierte Pankreaskarzinom nach mindestens einer Vortherapie."
      ],
      [
       "Hintergrund: RAS",
       "RAS ist ein molekularer Schalter: an GTP gebunden „an“ und sendet Wachstumssignale (über RAF, MEK, ERK), an GDP gebunden „aus“. Mutationen an Position 12, 13 oder 61 verhindern das Abschalten. RAS ist in etwa einem Viertel aller Krebsarten mutiert. Lange galt es als „undruggable“: glatte Oberfläche ohne tiefe Tasche, und GTP bindet so fest, dass man es nicht verdrängen kann. Der erste Durchbruch waren G12C-Hemmer wie Sotorasib (2021), die kovalent an das Cystein der inaktiven Form binden. Sie helfen aber nur bei dieser einen Mutation."
      ],
      [
       "Das Neue: RAS(ON)-Tri-Komplex",
       "Daraxonrasib bindet zuerst an ein Helferprotein in der Zelle, Cyclophilin A. Dieser Komplex legt sich an die aktive, GTP-gebundene Form von RAS und blockiert die Andockstelle für die Signalpartner. Weil das bei allen Mutationen gleich aussieht, wirkt es gegen G12D, G12V, G12R und andere, und auch gegen normales RAS. Daher kommt der typische Hautausschlag: Die Haut braucht RAS-Signale."
      ],
      [
       "Hintergrund: Pankreaskarzinom",
       "Über 90 % der duktalen Adenokarzinome des Pankreas tragen eine KRAS-Mutation, meist G12D oder G12V; G12C ist selten. Die Krankheit macht lange keine Beschwerden, wird meist erst im nicht operablen Stadium entdeckt und hat ein dichtes Bindegewebe um den Tumor. Nur rund jeder Zehnte lebt fünf Jahre nach der Diagnose."
      ],
      [
       "Die Daten",
       "RASolute 302 gegen Chemotherapie in der Zweitlinie: medianes Überleben 13,2 statt 6,7 Monate (HR 0,40), progressionsfreies Überleben 7,2 statt 3,6 Monate, Ansprechrate 30 % statt 11 %. Nebenwirkungen vor allem Hautausschlag und Entzündungen der Mundschleimhaut."
      ],
      [
       "Bedeutung",
       "Listenpreis 39.800 $ pro Monat. In den ersten fünf Wochen 197,6 Mio. $ Umsatz und über 5.000 behandelte Patienten in den USA, erwartet waren 80–100 Mio. Die nächsten Studien prüfen die Erstlinie und Lungenkrebs."
      ]
     ],
     "karten": [
      [
       "Daraxonrasib (Rasonque): Wirkprinzip und Indikation?",
       "Oraler RAS(ON)-Multi-Selektiv-Hemmer. Metastasiertes Pankreaskarzinom nach mindestens einer Vortherapie (FDA 26.08.2026, EU 16.11.2026)."
      ],
      [
       "Wie funktioniert RAS als Schalter, und was machen Mutationen?",
       "GTP-gebunden = an (Signal über RAF–MEK–ERK), GDP-gebunden = aus. Mutationen (v. a. Codon 12, 13, 61) verhindern das Abschalten, RAS bleibt dauerhaft aktiv."
      ],
      [
       "Warum galt RAS als „undruggable“?",
       "Glatte Oberfläche ohne tiefe Bindungstasche und extrem feste GTP-Bindung, die sich kaum verdrängen lässt."
      ],
      [
       "Wie wirken G12C-Hemmer wie Sotorasib, und warum helfen sie beim Pankreaskarzinom fast nie?",
       "Sie binden kovalent an das mutierte Cystein der inaktiven (GDP-)Form. Beim Pankreaskarzinom ist G12C selten; meist liegt G12D oder G12V vor."
      ],
      [
       "Was ist der „Tri-Komplex“-Mechanismus von Daraxonrasib?",
       "Daraxonrasib bindet Cyclophilin A; der Komplex legt sich an aktives GTP-RAS und blockiert die Effektorbindung. Wirkt mutationsübergreifend und auch auf Wildtyp-RAS."
      ],
      [
       "RASolute 302: Überleben mit Daraxonrasib vs. Chemo?",
       "Median 13,2 vs. 6,7 Monate (HR 0,40); PFS 7,2 vs. 3,6 Monate; Ansprechrate 30 % vs. 11 %."
      ],
      [
       "Warum verursacht Daraxonrasib Hautausschlag?",
       "Es hemmt auch normales (Wildtyp-)RAS, und die Haut braucht RAS-Signale für Erneuerung, ähnlich wie bei EGFR-Hemmern."
      ],
      [
       "Warum ist das Pankreaskarzinom so tödlich?",
       "Lange beschwerdefrei, daher meist spät und nicht mehr operabel entdeckt; dichtes Stroma um den Tumor, frühe Metastasen. 5-Jahres-Überleben rund 10 %. KRAS ist in über 90 % mutiert."
      ],
      [
       "Wie lief der US-Start von Rasonque?",
       "197,6 Mio. $ in den ersten fünf Wochen, über 5.000 Patienten; Listenpreis 39.800 $ pro Monat."
      ]
     ],
     "quellen": [
      "https://www.fiercepharma.com/pharma/revmed-wows-analysts-eye-popping-rasonque-debut-even-management-tempers-expectations"
     ],
     "kern": [
      0,
      2,
      4,
      5
     ]
    },
    {
     "id": "giredestrant",
     "name": "Giredestrant",
     "marke": "Wilserdly",
     "firma": "Roche",
     "zulassung": "FDA 16.11. und 23.11.2026",
     "thema": "Hormontherapie · Brustkrebs",
     "farbe": "Onkologie",
     "warum": "Die erste Östrogenrezeptor-Tablette für die Zeit nach der Operation. Das betrifft die häufigste Brustkrebsform, und das Prinzip SERD erklärt, wie Hormontherapie überhaupt funktioniert.",
     "abschnitte": [
      [
       "Was es ist",
       "Ein oraler selektiver Östrogenrezeptor-Degrader (SERD). Zugelassen am 16.11. mit Everolimus bei ESR1-mutiertem fortgeschrittenem ER+/HER2− Brustkrebs und am 23.11. allein adjuvant in Stadium I–III mit mittlerem bis hohem Rückfallrisiko."
      ],
      [
       "Hintergrund: hormonabhängiger Brustkrebs",
       "Etwa 70 % der Brustkrebse tragen den Östrogenrezeptor (ER+) und wachsen unter Östrogen. Nach der Operation nehmen Betroffene deshalb 5 bis 10 Jahre eine Hormontherapie. Bisher drei Wege: Tamoxifen (SERM) blockiert den Rezeptor, wirkt aber in manchen Geweben wie Östrogen. Aromatasehemmer (Letrozol, Anastrozol) senken nach den Wechseljahren die Östrogenbildung. SERDs binden den Rezeptor und lassen ihn abbauen. Der erste SERD, Fulvestrant, muss in den Muskel gespritzt werden und erreicht nur begrenzte Spiegel; deshalb das Rennen um Tabletten."
      ],
      [
       "Hintergrund: ESR1-Mutation",
       "Unter Aromatasehemmern entwickeln viele Tumoren mit der Zeit Mutationen im Rezeptor-Gen ESR1. Der Rezeptor ist dann auch ohne Östrogen aktiv, und weniger Östrogen hilft nicht mehr. Ein SERD greift den Rezeptor selbst an und wirkt deshalb weiter. Nachgewiesen wird die Mutation meist im Blut (zirkulierende Tumor-DNA)."
      ],
      [
       "Die Daten",
       "evERA: mit Everolimus (mTOR-Hemmer) 62 % geringeres Risiko für Fortschreiten oder Tod, PFS 10 vs. 5,5 Monate gegenüber Standard-Hormontherapie plus Everolimus. lidERA (adjuvant, 4.170 Patientinnen): Rückfallrisiko (iDFS) HR 0,70, 3-Jahres-iDFS 92,4 % vs. 89,6 %; weniger Abbrüche wegen Nebenwirkungen (5,3 % vs. 8,2 %). Das zählt, weil viele die Hormontherapie wegen Gelenkschmerzen oder Hitzewallungen vorzeitig abbrechen."
      ],
      [
       "Bedeutung",
       "Vierte orale SERD nach Orserdu (Elacestrant), Inluriyo (Imlunestrant) und Etcamah (Camizestrant), aber die erste adjuvante. Roche erwartet über 3 Mrd. CHF Spitzenumsatz; etwa 70 % des Potenzials liegen in der adjuvanten Behandlung."
      ]
     ],
     "karten": [
      [
       "Giredestrant (Wilserdly): Klasse und die zwei Zulassungen?",
       "Oraler SERD. 16.11.2026: mit Everolimus bei ESR1-mutiertem fortgeschrittenem ER+/HER2− Brustkrebs. 23.11.2026: allein adjuvant, Stadium I–III, mittleres bis hohes Rückfallrisiko."
      ],
      [
       "SERM, Aromatasehemmer, SERD: Wie unterscheiden sie sich?",
       "SERM (Tamoxifen): blockiert den Rezeptor, gewebeabhängig teils agonistisch. Aromatasehemmer: senken die Östrogenbildung (postmenopausal). SERD: bindet den Rezeptor und lässt ihn abbauen."
      ],
      [
       "Warum suchte man orale SERDs, obwohl es Fulvestrant gibt?",
       "Fulvestrant muss intramuskulär gespritzt werden und erreicht nur begrenzte Wirkspiegel; Tabletten sind bequemer und können höher dosiert wirken."
      ],
      [
       "Was ist eine ESR1-Mutation, und warum hilft dann ein SERD?",
       "Erworbene Mutation im Östrogenrezeptor-Gen, meist unter Aromatasehemmern. Der Rezeptor ist ohne Östrogen aktiv; Östrogenentzug hilft nicht mehr, der Abbau des Rezeptors durch einen SERD schon. Nachweis meist per Liquid Biopsy."
      ],
      [
       "Welcher Anteil der Brustkrebse ist ER-positiv, und wie lange dauert die adjuvante Hormontherapie?",
       "Etwa 70 %. Hormontherapie 5 bis 10 Jahre nach der Operation."
      ],
      [
       "evERA: Ergebnis?",
       "Giredestrant + Everolimus: 62 % geringeres Risiko für Progression oder Tod, PFS 10 vs. 5,5 Monate."
      ],
      [
       "lidERA: Ergebnis und warum die Abbruchrate wichtig ist?",
       "iDFS HR 0,70 (3 Jahre 92,4 % vs. 89,6 %); Abbrüche wegen Nebenwirkungen 5,3 % vs. 8,2 %. Viele brechen Hormontherapie wegen Nebenwirkungen ab und verlieren so Schutz vor Rückfällen."
      ],
      [
       "Was misst iDFS?",
       "Invasive disease-free survival: Zeit ohne invasiven Rückfall, neuen invasiven Brustkrebs oder Tod."
      ],
      [
       "Was ist Everolimus?",
       "Ein mTOR-Hemmer; mTOR-Signale helfen Tumoren, eine Hormontherapie zu umgehen. Kombination verzögert diese Resistenz."
      ]
     ],
     "quellen": [
      "https://www.fiercepharma.com/pharma/roche-next-big-breast-cancer-drug-wilserdly-secures-fda-approval-4th-oral-serd",
      "https://www.drugs.com/history/wilserdly.html"
     ],
     "kern": [
      0,
      1,
      3,
      6
     ]
    },
    {
     "id": "oveporexton",
     "name": "Oveporexton",
     "marke": "Orzeyful",
     "firma": "Takeda",
     "zulassung": "FDA 05.08.2026 · Japan 24.08.2026",
     "thema": "Schlaf-Wach-System · Narkolepsie",
     "farbe": "Neurologie",
     "warum": "Erstes Medikament, das bei Narkolepsie Typ 1 das fehlende Signal ersetzt statt Symptome zu dämpfen. Dasselbe Orexin-System wird mit Schlafmitteln in die andere Richtung gesteuert, für Psychiatrie und Neurologie ein Schlüsselsystem.",
     "abschnitte": [
      [
       "Was es ist",
       "Eine Tablette zweimal täglich, die den Orexin-2-Rezeptor aktiviert. Zugelassen für Erwachsene mit Narkolepsie Typ 1. In den USA seit November erhältlich, als Betäubungsmittel der Stufe IV und nur über eine Spezialapotheke."
      ],
      [
       "Hintergrund: Orexin",
       "Orexin (auch Hypocretin) wird von nur einigen zehntausend Nervenzellen im seitlichen Hypothalamus gebildet. Sie halten den Wachzustand stabil, indem sie die Wach-Zentren aktivieren: Locus coeruleus (Noradrenalin), Raphe-Kerne (Serotonin), tuberomammillärer Kern (Histamin). Ohne Orexin kippt das Gehirn unkontrolliert zwischen Wachen und Schlafen."
      ],
      [
       "Hintergrund: Narkolepsie Typ 1",
       "Bei Typ 1 sind über 90 % der Orexin-Neurone zerstört, vermutlich durch einen Autoimmunprozess; fast alle Betroffenen tragen das Gewebemerkmal HLA-DQB1*06:02. Leitsymptome: starke Tagesschläfrigkeit und Kataplexie, also plötzlicher Muskeltonusverlust bei Emotionen wie Lachen, ein Stück REM-Schlaf im Wachzustand. Typ 2 hat keine Kataplexie und meist normale Orexinwerte. In den USA haben etwa 120.000 Menschen Typ 1; die Diagnose dauert im Schnitt 10 Jahre."
      ],
      [
       "Bisherige Behandlung",
       "Nur symptomatisch: Modafinil und Solriamfetol gegen Schläfrigkeit, Pitolisant (H3-Rezeptor), Natriumoxybat in der Nacht, Stimulanzien. Der Vorgänger TAK-994 wirkte, wurde aber wegen Leberschäden gestoppt."
      ],
      [
       "Die Gegenrichtung",
       "Orexin-Rezeptor-Antagonisten wie Suvorexant oder Daridorexant sind seit Jahren Schlafmittel: Sie blockieren dasselbe System, das Oveporexton aktiviert."
      ],
      [
       "Die Daten",
       "Zwei Phase-3-Studien: deutlich weniger Tagesschläfrigkeit und Kataplexie, bessere Lebensqualität. Keine schweren therapiebedingten Nebenwirkungen; häufig Schlaflosigkeit und Harndrang."
      ],
      [
       "Bedeutung",
       "Listenpreis 16.500 $ pro 60 Tabletten, also rund ein Monat. Takeda erwartet 2–3 Mrd. $ Spitzenumsatz. Weitere Orexin-Agonisten (z. B. Alixorexton von Alkermes) sollen auch Typ 2 und andere Schlafstörungen abdecken."
      ]
     ],
     "karten": [
      [
       "Oveporexton (Orzeyful): Wirkprinzip und Indikation?",
       "Oraler Orexin-2-Rezeptor-Agonist. Narkolepsie Typ 1 bei Erwachsenen (FDA 05.08.2026, Japan 24.08.2026)."
      ],
      [
       "Wo wird Orexin gebildet, und was macht es?",
       "In wenigen Zehntausend Neuronen im lateralen Hypothalamus. Es stabilisiert Wachheit, indem es Locus coeruleus, Raphe-Kerne und histaminerge Neurone aktiviert."
      ],
      [
       "Was ist die Ursache der Narkolepsie Typ 1?",
       "Verlust von über 90 % der Orexin-Neurone, vermutlich autoimmun; starke Assoziation mit HLA-DQB1*06:02. Orexin im Liquor erniedrigt."
      ],
      [
       "Was ist Kataplexie?",
       "Plötzlicher Verlust des Muskeltonus bei starken Emotionen (z. B. Lachen) bei erhaltenem Bewusstsein; REM-Schlaf-Atonie, die in den Wachzustand einbricht. Leitsymptom von Typ 1."
      ],
      [
       "Narkolepsie Typ 1 vs. Typ 2?",
       "Typ 1: Kataplexie und/oder niedriges Orexin im Liquor. Typ 2: keine Kataplexie, Orexin meist normal. Oveporexton ist nur für Typ 1 zugelassen."
      ],
      [
       "Wie wird das Orexin-System in der anderen Richtung genutzt?",
       "Orexin-Rezeptor-Antagonisten (Suvorexant, Daridorexant) sind Schlafmittel gegen Insomnie."
      ],
      [
       "Woran scheiterte der Vorgänger TAK-994?",
       "An Lebertoxizität, obwohl er wirkte."
      ],
      [
       "Typische Nebenwirkungen von Oveporexton?",
       "Schlaflosigkeit sowie Harndrang und häufiges Wasserlassen."
      ],
      [
       "Bisherige Narkolepsie-Therapie?",
       "Symptomatisch: Modafinil, Solriamfetol, Pitolisant (H3-Inverser-Agonist), Natriumoxybat, Stimulanzien."
      ]
     ],
     "quellen": [
      "https://www.fiercepharma.com/pharma/takeda-gains-fda-nod-first-class-narcolepsy-treatment-orzeyful",
      "https://www.managedhealthcareexecutive.com/view/takeda-launches-orzeyful-first-orexin-agonist-narcolepsy-type-1"
     ],
     "kern": [
      0,
      2,
      3,
      5
     ]
    },
    {
     "id": "centanafadine",
     "name": "Centanafadin",
     "marke": "Simtriyo",
     "firma": "Otsuka",
     "zulassung": "FDA 24.07.2026",
     "thema": "Psychopharmakologie · ADHS",
     "farbe": "Psychiatrie",
     "warum": "Ein neuer Wirkmechanismus bei ADHS seit Jahren, und ein guter Anlass, die Pharmakologie von Stimulanzien und Nicht-Stimulanzien sauber zu sortieren.",
     "abschnitte": [
      [
       "Was es ist",
       "Eine Retardkapsel einmal täglich, die die Wiederaufnahme von Noradrenalin, Dopamin und Serotonin hemmt (in dieser Stärke-Reihenfolge). Zugelassen bei ADHS ab 6 Jahren."
      ],
      [
       "Hintergrund: ADHS-Pharmakologie",
       "Die wirksamsten Mittel erhöhen Dopamin und Noradrenalin im präfrontalen Kortex. Methylphenidat blockiert die Transporter für Dopamin und Noradrenalin (DAT, NET). Amphetamine blockieren sie ebenfalls und setzen zusätzlich Botenstoffe aus den Speichervesikeln frei. Nicht-Stimulanzien: Atomoxetin hemmt nur NET, Guanfacin und Clonidin wirken über α2A-Rezeptoren. Stimulanzien wirken stärker, haben aber Missbrauchspotenzial und sind in den USA Betäubungsmittel der Stufe II (strengste Verschreibung, keine Folgerezepte)."
      ],
      [
       "Warum noch Serotonin?",
       "Viele Menschen mit ADHS haben zusätzlich Angst oder Stimmungsprobleme. Otsuka hat eine eigene Studie bei ADHS mit Angst gemacht, die positiv war. Ob die serotonerge Komponente dafür ursächlich ist, ist nicht belegt."
      ],
      [
       "Die Daten",
       "Vier Phase-3-Studien positiv: zwei bei Kindern (ADHD-RS-5) und zwei bei Erwachsenen (AISRS). Die Effekte lagen nach früheren Angaben eher im moderaten Bereich, kleiner als bei Stimulanzien. Häufige Nebenwirkungen: weniger Appetit, Übelkeit, Kopfschmerzen, Schlaflosigkeit, bei Kindern Hautausschlag."
      ],
      [
       "Bedeutung",
       "Die FDA stuft Centanafadin wegen der Dopamin-Wirkung als Stimulans ein; welche Betäubungsmittel-Stufe die DEA vergibt, entscheidet stark über den Erfolg. Otsuka zielt auf über 100 Mrd. Yen (rund 610 Mio. $) Spitzenumsatz."
      ]
     ],
     "karten": [
      [
       "Centanafadin (Simtriyo): Mechanismus und Indikation?",
       "Noradrenalin-, Dopamin- und Serotonin-Wiederaufnahmehemmer (NE > DA > 5-HT), einmal täglich. ADHS ab 6 Jahren (FDA 24.07.2026)."
      ],
      [
       "Wie wirkt Methylphenidat, wie wirken Amphetamine?",
       "Methylphenidat blockiert DAT und NET. Amphetamine blockieren sie auch und setzen zusätzlich Dopamin/Noradrenalin aus Vesikeln frei (VMAT2, Umkehr des Transporters)."
      ],
      [
       "Welche Nicht-Stimulanzien gibt es bei ADHS, und wie wirken sie?",
       "Atomoxetin (und Viloxazin): NET-Hemmung. Guanfacin, Clonidin: α2A-Agonisten im präfrontalen Kortex."
      ],
      [
       "Was bedeutet Schedule II in den USA für ein ADHS-Medikament?",
       "Strengste Stufe für verschreibbare Betäubungsmittel: hohe Missbrauchsgefahr anerkannt, keine Folgerezepte ohne neues Rezept, strenge Kontrolle. Eine niedrigere Stufe würde den Einsatz erleichtern."
      ],
      [
       "Wo im Gehirn wirken ADHS-Medikamente vor allem, und auf welche Botenstoffe?",
       "Präfrontaler Kortex; Erhöhung von Dopamin und Noradrenalin, die Aufmerksamkeit und Impulskontrolle stützen."
      ],
      [
       "Welche Studienlage hatte Centanafadin?",
       "Vier positive Phase-3-Studien (zwei Kinder, zwei Erwachsene) plus eine positive Phase-3b bei ADHS mit Angst. Effekte nach früheren Angaben moderat, kleiner als bei Stimulanzien."
      ],
      [
       "Häufige Nebenwirkungen von Centanafadin?",
       "Weniger Appetit, Übelkeit, Kopfschmerzen, Schlaflosigkeit, Mundtrockenheit; bei Kindern auch Hautausschlag."
      ]
     ],
     "quellen": [
      "https://www.fiercepharma.com/pharma/fda-approves-otsuka-adhd-drug-simtriyo-teeing-its-next-major-cns-launch",
      "https://www.drugs.com/history/simtriyo.html"
     ],
     "kern": [
      0,
      1,
      2,
      5
     ]
    }
   ]
  }
 ]
};
