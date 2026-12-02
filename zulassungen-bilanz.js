// Zulassungs-Radar: entschiedene Kandidaten mit der damaligen Prognose, Verlauf nach der Zulassung und Aktienkurs.
// Eigene Datei, damit das Monats-Update von zulassungen-data.js sie nicht überschreibt; das Update ergänzt sie (Scheduled Task).
window.ZL_BILANZ = {
 "stand": "2026-12-02",
 "prognose_stand": "2026-11-03",
 "hinweis": "Prognosen aus dem ersten Radar-Stand (03.11.2026). Kurse: Schlusskurs am Handelstag vor der Entscheidung und letzter Schlusskurs, Vergleich mit dem Biotech-ETF XBI im selben Zeitraum.",
 "eintraege": [
  {
   "id": "asundexian",
   "radar_id": "asundexian",
   "wirkstoff": "Asundexian",
   "marke": "Sunharbo",
   "sponsor": "Bayer",
   "gruppe": "Kardiometabolisch",
   "behoerde": "FDA",
   "datum": "2026-11-09",
   "ergebnis": "zugelassen",
   "indikation": "Sekundärprävention nach nicht-kardioembolischem ischämischem Schlaganfall oder Hochrisiko-TIA, zusätzlich zu Thrombozytenhemmern",
   "prognose": {
    "p": 85,
    "termin": "Q4 2026",
    "termin_bis": "2026-12-31",
    "quelle": "Radar 03.11.2026"
   },
   "basis": 90.6,
   "patient": "Erster zugelassener Faktor-XIa-Hemmer. In OCEANIC-STROKE (>12.000 Pat.) 26 % weniger ischämische Schlaganfälle, schwere Blutungen 1,9 % vs. 1,7 % unter Placebo. Eine Tablette täglich, Listenpreis 748,50 $ für 30 Tage. China hat Ende Oktober als erstes Land zugelassen; EU-Entscheidung Q3 2027 erwartet.",
   "firma": "Bayer nennt keinen Launch-Termin, ist aber nach eigener Aussage für einen breiten Start bereit. Zuerst sollen Schlaganfall-Neurologen verordnen, später Hausärzte. Zugang und Erstattung gelten als begrenzender Faktor. Sunharbo soll den wegbrechenden Xarelto-Umsatz teilweise ersetzen (H1 2026: ca. 738 Mio. €, −43 % durch Generika). Noch keine Verkaufszahlen.",
   "kurs": {
    "ticker": "BAYN.DE",
    "waehrung": "EUR",
    "vorher_datum": "2026-11-06",
    "vorher": 55.58,
    "jetzt_datum": "2026-12-02",
    "jetzt": 53.94,
    "seit": -3.0,
    "tag1_pct": 1.9,
    "xbi_seit": 5.4
   },
   "quellen": [
    "https://www.fiercepharma.com/pharma/bayer-brings-factor-xia-us-stroke-prevention-fda-nod-1st-class-asundexian",
    "https://www.biopharmadive.com/news/bayer-sunharbo-asundexian-fda-approve-stroke-factor-xi/872837/"
   ]
  },
  {
   "id": "giredestrant",
   "radar_id": "giredestrant",
   "wirkstoff": "Giredestrant",
   "marke": "Wilserdly",
   "sponsor": "Roche",
   "gruppe": "Onkologie",
   "behoerde": "FDA",
   "datum": "2026-11-16",
   "ergebnis": "zugelassen",
   "indikation": "ER+/HER2− Brustkrebs: mit Everolimus bei ESR1-Mutation (16.11.) und allein adjuvant in Stadium I–III mit mittlerem bis hohem Rückfallrisiko (23.11.)",
   "prognose": {
    "p": 90,
    "termin": "Nov 2026",
    "termin_bis": "2026-11-30",
    "quelle": "Radar 03.11.2026"
   },
   "basis": 90.6,
   "patient": "Vierte orale SERD-Tablette, aber die erste für die Zeit nach der Operation (adjuvant). evERA: Fortschreiten oder Tod um 62 % seltener, mittleres PFS 10 vs. 5,5 Monate. lidERA: weniger Rückfälle (iDFS HR 0,70), weniger Therapieabbrüche wegen Nebenwirkungen als Standard-Hormontherapie.",
   "firma": "Roche erwartet über 3 Mrd. CHF Spitzenumsatz; Jefferies risikoadjustiert 4,8 Mrd. CHF bis 2034, Konsens 6,6 Mrd. CHF. Rund 70 % des Potenzials liegen in der adjuvanten Indikation. Erste Zulassung kam einen Monat früher als geplant. Preis und Verkaufszahlen noch nicht veröffentlicht.",
   "kurs": {
    "ticker": "ROG",
    "waehrung": "CHF",
    "vorher_datum": "2026-11-13",
    "vorher": 412.0,
    "jetzt_datum": "2026-12-02",
    "jetzt": 412.8,
    "seit": 0.2,
    "tag1_pct": 0.5,
    "xbi_seit": 6.5,
    "notiz": "Roche-Aktie (SIX). Ein einzelnes Medikament bewegt einen Konzern dieser Größe kaum."
   },
   "quellen": [
    "https://www.fiercepharma.com/pharma/roche-next-big-breast-cancer-drug-wilserdly-secures-fda-approval-4th-oral-serd",
    "https://www.drugs.com/history/wilserdly.html"
   ]
  },
  {
   "id": "neladalkib",
   "radar_id": "neladalkib",
   "wirkstoff": "Neladalkib",
   "marke": "Nelkarmi",
   "sponsor": "GSK (Übernahme Nuvalent, 10,6 Mrd. $)",
   "gruppe": "Onkologie",
   "behoerde": "FDA",
   "datum": "2026-11-17",
   "ergebnis": "zugelassen",
   "indikation": "ALK-positives fortgeschrittenes NSCLC nach Alectinib oder nach ≥2 ALK-TKI plus Platin-Chemo (beschleunigte Zulassung)",
   "prognose": {
    "p": 88,
    "termin": "Nov 2026",
    "termin_bis": "2026-11-30",
    "quelle": "Radar 03.11.2026"
   },
   "basis": 90.6,
   "patient": "ALKOVE-1: Ansprechrate 49 % nach Alectinib (n=67) und 32 % nach mehreren ALK-TKI (n=155); bei rund der Hälfte der Ansprechenden hielt die Wirkung ≥12 Monate. Warnhinweise: Leber, Niere, Augen, CK-Anstieg.",
   "firma": "GSK hatte Nuvalent im Juni 2026 für 10,6 Mrd. $ übernommen; Nelkarmi ist das erste Produkt daraus. Die Zulassung kam zehn Tage vor dem PDUFA-Termin. Noch keine Verkaufszahlen.",
   "kurs": {
    "ticker": "GSK",
    "waehrung": "USD",
    "vorher_datum": "2026-11-16",
    "vorher": 50.41,
    "jetzt_datum": "2026-12-01",
    "jetzt": 49.58,
    "seit": -1.6,
    "tag1_pct": -2.3,
    "xbi_seit": 9.9,
    "notiz": "GSK-ADR. Der Kaufpreis war schon im Juni eingepreist."
   },
   "quellen": [
    "https://www.ascopost.com/articles/2026/11-november/fda-grants-accelerated-approval-to-neladalkib-for-alk-positive-nsclc/",
    "https://www.biopharmadive.com/news/gsk-nuvalent-11B-dollar-acquisition-alk-ros1/822340/"
   ]
  },
  {
   "id": "venglustat",
   "radar_id": "venglustat",
   "wirkstoff": "Venglustat",
   "marke": "Infilbray",
   "sponsor": "Sanofi",
   "gruppe": "Selten & Hämatologie",
   "behoerde": "FDA",
   "datum": "2026-11-18",
   "ergebnis": "zugelassen",
   "indikation": "Neurologische Symptome bei Morbus Gaucher Typ 3",
   "prognose": {
    "p": 72,
    "termin": "Nov 2026",
    "termin_bis": "2026-11-30",
    "quelle": "Radar 03.11.2026"
   },
   "basis": 90.6,
   "patient": "Erste Therapie, die ins Gehirn gelangt: Die bisherige Enzymersatztherapie wirkt im Körper, aber nicht im Nervensystem. Sehr kleine Gruppe (in den USA wenige Hundert). Studiendetails in der Recherche nicht verifiziert.",
   "firma": "Für Sanofi finanziell klein (Schätzung <0,3 Mrd. $ Spitzenumsatz). EU-Antrag in Prüfung, Entscheidung Q3 2027 erwartet.",
   "kurs": {
    "ticker": "SNY",
    "waehrung": "USD",
    "vorher_datum": "2026-11-17",
    "vorher": 47.53,
    "jetzt_datum": "2026-12-01",
    "jetzt": 54.2,
    "seit": 14.0,
    "tag1_pct": -0.9,
    "xbi_seit": 10.4,
    "notiz": "Der Anstieg hat mit Infilbray wenig zu tun: Das Medikament ist für Sanofi zu klein."
   },
   "quellen": [
    "https://pharmaphorum.com/news/fda-clears-sanofis-type-3-gaucher-therapy-infilbray"
   ]
  },
  {
   "id": "bezuclastinib",
   "radar_id": "bezuclastinib",
   "wirkstoff": "Bezuclastinib",
   "marke": "Ekitna",
   "sponsor": "Cogent Biosciences",
   "gruppe": "Onkologie",
   "behoerde": "FDA",
   "datum": "2026-11-24",
   "ergebnis": "zugelassen",
   "indikation": "GIST nach Imatinib, in Kombination mit Sunitinib",
   "prognose": {
    "p": 82,
    "termin": "Nov 2026",
    "termin_bis": "2026-11-30",
    "quelle": "Radar 03.11.2026"
   },
   "basis": 90.6,
   "patient": "Selektiver KIT-Hemmer. PEAK (Phase 3): längeres progressionsfreies Überleben mit der Kombination als mit Sunitinib allein (genaue Werte hier nicht verifiziert).",
   "firma": "Erstes eigenes Produkt von Cogent. Zwei weitere Entscheidungen offen: nicht-fortgeschrittene systemische Mastozytose (30.12.2026) und fortgeschrittene (29.06.2027). Die Mastozytose gilt als der größere Markt.",
   "kurs": {
    "ticker": "COGT",
    "waehrung": "USD",
    "vorher_datum": "2026-11-23",
    "vorher": 28.11,
    "jetzt_datum": "2026-12-01",
    "jetzt": 38.78,
    "seit": 38.0,
    "tag1_pct": 17.4,
    "xbi_seit": 9.0,
    "notiz": "Kleines Unternehmen: Hier bewegt die Zulassung den Kurs direkt."
   },
   "quellen": [
    "https://www.pharmaceutical-technology.com/news/cogent-biosciences-fda-ekitna-combo-gist/"
   ]
  },
  {
   "id": "daraxonrasib-eu",
   "radar_id": "daraxonrasib-eu",
   "wirkstoff": "Daraxonrasib (EU)",
   "marke": "Rasonque",
   "sponsor": "Revolution Medicines",
   "gruppe": "Onkologie",
   "behoerde": "EMA",
   "datum": "2026-11-16",
   "ergebnis": "zugelassen",
   "indikation": "Vorbehandeltes metastasiertes Pankreaskarzinom",
   "prognose": {
    "p": 97,
    "termin": "Dez 2026",
    "termin_bis": "2026-12-31",
    "quelle": "Radar 03.11.2026"
   },
   "basis": 99,
   "patient": "Siehe US-Zulassung: Überleben 13,2 statt 6,7 Monate. In der EU folgt jetzt Land für Land die Erstattung; in Deutschland bewertet der G-BA den Zusatznutzen.",
   "firma": "Die EU-Kommission entschied einen Monat früher als erwartet.",
   "kurs": {
    "ticker": "RVMD",
    "waehrung": "USD",
    "vorher_datum": "2026-11-13",
    "vorher": 172.29,
    "jetzt_datum": "2026-12-01",
    "jetzt": 178.3,
    "seit": 3.5,
    "tag1_pct": -3.1,
    "xbi_seit": 6.5
   },
   "quellen": [
    "https://www.fiercepharma.com/pharma/revmed-wows-analysts-eye-popping-rasonque-debut-even-management-tempers-expectations"
   ]
  },
  {
   "id": "daraxonrasib",
   "radar_id": null,
   "wirkstoff": "Daraxonrasib",
   "marke": "Rasonque",
   "sponsor": "Revolution Medicines",
   "gruppe": "Onkologie",
   "behoerde": "FDA",
   "datum": "2026-08-26",
   "ergebnis": "zugelassen",
   "indikation": "Metastasiertes Pankreaskarzinom nach mindestens einer Vortherapie",
   "prognose": null,
   "basis": 90.6,
   "patient": "Erster RAS(ON)-Hemmer, eine Tablette. RASolute 302: medianes Überleben 13,2 statt 6,7 Monate (HR 0,40). In den ersten fünf Wochen über 5.000 Patienten in den USA behandelt. Häufig Hautausschlag und Mundschleimhautentzündung. Listenpreis 39.800 $ pro 30 Tage.",
   "firma": "Umsatz im ersten Quartal (5 Wochen): 197,6 Mio. $, erwartet waren 80–100 Mio. Leerink nennt es den besten Onkologie-Launch bisher; Analysten erwarten für Q4 440–530 Mio. $ und rund 2,8 Mrd. $ für 2027. Das Management bremst die Erwartungen.",
   "kurs": {
    "ticker": "RVMD",
    "waehrung": "USD",
    "vorher_datum": "2026-08-25",
    "vorher": 211.38,
    "jetzt_datum": "2026-12-01",
    "jetzt": 178.3,
    "seit": -15.6,
    "tag1_pct": 1.9,
    "xbi_seit": -5.2,
    "notiz": "Trotz Rekord-Launch unter dem Kurs vor der Zulassung: Die Zulassung war erwartet, der Markt diskutierte Preis und Nachhaltigkeit des Starts."
   },
   "quellen": [
    "https://www.fiercepharma.com/pharma/revmed-wows-analysts-eye-popping-rasonque-debut-even-management-tempers-expectations",
    "https://www.insidermonkey.com/blog/revolution-med-rvmd-priced-rasonque-at-39800-per-30-day-supply-can-access-match-the-clinical-breakthrough-1825700/"
   ]
  },
  {
   "id": "oveporexton",
   "radar_id": null,
   "wirkstoff": "Oveporexton",
   "marke": "Orzeyful",
   "sponsor": "Takeda",
   "gruppe": "Neurologie",
   "behoerde": "FDA",
   "datum": "2026-08-05",
   "ergebnis": "zugelassen",
   "indikation": "Narkolepsie Typ 1 (Erwachsene)",
   "prognose": null,
   "basis": 90.6,
   "patient": "Erster Orexin-2-Rezeptor-Agonist: ersetzt das Signal, das bei Narkolepsie Typ 1 fehlt, statt nur Symptome zu dämpfen. Zwei Phase-3-Studien: weniger Tagesschläfrigkeit und Kataplexie. Häufig Schlaflosigkeit und Harndrang. Seit November in den USA erhältlich (DEA: Schedule IV), nur über die Spezialapotheke Accredo; Listenpreis 16.500 $ pro 60 Tabletten.",
   "firma": "Takeda erwartet 2–3 Mrd. $ Spitzenumsatz. In den USA leben etwa 120.000 Menschen mit Narkolepsie Typ 1, nur die Hälfte ist diagnostiziert. Japan-Zulassung am 24.08.2026. Noch keine Verkaufszahlen.",
   "kurs": {
    "ticker": "TAK",
    "waehrung": "USD",
    "vorher_datum": "2026-08-04",
    "vorher": 16.56,
    "jetzt_datum": "2026-12-01",
    "jetzt": 22.25,
    "seit": 34.4,
    "tag1_pct": 1.0,
    "xbi_seit": 5.6,
    "notiz": "Takeda-ADR. Der Anstieg hat mehrere Gründe, Orzeyful ist einer davon."
   },
   "quellen": [
    "https://www.fiercepharma.com/pharma/takeda-gains-fda-nod-first-class-narcolepsy-treatment-orzeyful",
    "https://www.managedhealthcareexecutive.com/view/takeda-launches-orzeyful-first-orexin-agonist-narcolepsy-type-1"
   ]
  },
  {
   "id": "centanafadine",
   "radar_id": null,
   "wirkstoff": "Centanafadin",
   "marke": "Simtriyo",
   "sponsor": "Otsuka",
   "gruppe": "Psychiatrie",
   "behoerde": "FDA",
   "datum": "2026-07-24",
   "ergebnis": "radarfehler",
   "indikation": "ADHS ab 6 Jahren",
   "prognose": {
    "p": 50,
    "termin": "2027",
    "termin_bis": "2027-12-31",
    "quelle": "Radar 03.11.2026"
   },
   "basis": 90.6,
   "patient": "Erster Noradrenalin-, Dopamin- und Serotonin-Wiederaufnahmehemmer für ADHS, eine Kapsel täglich. Vier positive Phase-3-Studien (zwei bei Kindern, zwei bei Erwachsenen). Häufig weniger Appetit, Übelkeit, Kopfschmerzen. Start erst nach DEA-Einstufung.",
   "firma": "Otsuka will über 100 Mrd. Yen (ca. 610 Mio. $) Spitzenumsatz. Ob es eine Schedule-II-Einstufung wie die Stimulanzien bekommt, entscheidet über den Erfolg.",
   "fehler": "Das Radar führte Centanafadin am 03.11. noch als offen (50 %, 2027), obwohl es schon am 24.07. zugelassen war.",
   "kurs": {
    "ticker": "4578.T",
    "waehrung": "JPY",
    "vorher_datum": "2026-07-23",
    "vorher": 10915.0,
    "jetzt_datum": "2026-12-02",
    "jetzt": 12935.0,
    "seit": 18.5,
    "tag1_pct": 2.2,
    "xbi_seit": 5.3,
    "notiz": "Otsuka (Tokio)."
   },
   "quellen": [
    "https://www.fiercepharma.com/pharma/fda-approves-otsuka-adhd-drug-simtriyo-teeing-its-next-major-cns-launch",
    "https://www.drugs.com/history/simtriyo.html"
   ]
  },
  {
   "id": "dostarlimab",
   "radar_id": null,
   "wirkstoff": "Dostarlimab (Rektumkarzinom)",
   "marke": "Jemperli",
   "sponsor": "GSK",
   "gruppe": "Onkologie",
   "behoerde": "FDA",
   "datum": "2026-10-19",
   "ergebnis": "radarfehler",
   "indikation": "Lokal fortgeschrittenes dMMR/MSI-H-Rektumkarzinom",
   "prognose": {
    "p": 88,
    "termin": "Feb 2027",
    "termin_bis": "2027-02-28",
    "quelle": "Radar 03.11.2026"
   },
   "basis": 90.6,
   "patient": "Ein Teil der Patienten kommt ohne Operation und Bestrahlung aus, weil der Tumor unter der Immuntherapie klinisch verschwindet.",
   "firma": "Erweiterung eines bestehenden Produkts.",
   "fehler": "Im Radar am 03.11. noch als offen geführt (Februar 2027), zugelassen war es bereits am 19.10.",
   "kurs": {
    "ticker": "GSK",
    "waehrung": "USD",
    "vorher_datum": "2026-10-16",
    "vorher": 49.51,
    "jetzt_datum": "2026-12-01",
    "jetzt": 49.58,
    "seit": 0.1,
    "tag1_pct": -0.1,
    "xbi_seit": 11.1
   },
   "quellen": []
  },
  {
   "id": "dato-dxd-japan",
   "radar_id": null,
   "wirkstoff": "Dato-DXd (Japan, TNBC)",
   "marke": "Datroway",
   "sponsor": "Daiichi Sankyo",
   "gruppe": "Onkologie",
   "behoerde": "PMDA",
   "datum": "2026-09-16",
   "ergebnis": "radarfehler",
   "indikation": "Triple-negativer Brustkrebs (Japan)",
   "prognose": {
    "p": 90,
    "termin": "Q1 2027",
    "termin_bis": "2027-03-31",
    "quelle": "Radar 03.11.2026"
   },
   "basis": 90.6,
   "patient": "",
   "firma": "",
   "fehler": "Am 03.11. noch offen geführt, in Japan bereits am 16.09. zugelassen.",
   "kurs": {
    "ticker": "4568.T",
    "waehrung": "JPY",
    "vorher_datum": "2026-09-15",
    "vorher": 2836.5,
    "jetzt_datum": "2026-12-02",
    "jetzt": 2856.0,
    "seit": 0.7,
    "tag1_pct": 0.1,
    "xbi_seit": 4.1
   },
   "quellen": []
  },
  {
   "id": "mrna-1010",
   "radar_id": null,
   "wirkstoff": "mRNA-1010 (USA)",
   "marke": "mFlusiva",
   "sponsor": "Moderna",
   "gruppe": "Weitere",
   "behoerde": "FDA",
   "datum": "2026-08-06",
   "ergebnis": "radarfehler",
   "indikation": "Grippeimpfstoff auf mRNA-Basis",
   "prognose": null,
   "basis": 90.6,
   "patient": "",
   "firma": "",
   "fehler": "Die US-Zulassung vom 06.08. fehlte im Radar; geführt war nur das EU-Verfahren.",
   "kurs": {
    "ticker": "MRNA",
    "waehrung": "USD",
    "vorher_datum": "2026-08-05",
    "vorher": 56.26,
    "jetzt_datum": "2026-12-01",
    "jetzt": 238.53,
    "seit": 324.0,
    "tag1_pct": -4.3,
    "xbi_seit": 4.8,
    "notiz": "Die Vervielfachung lässt sich nicht dieser Zulassung zuschreiben; am Tag danach fiel die Aktie."
   },
   "quellen": []
  },
  {
   "id": "oveporexton-japan",
   "radar_id": null,
   "wirkstoff": "Oveporexton (Japan)",
   "marke": "Orzeyful",
   "sponsor": "Takeda",
   "gruppe": "Neurologie",
   "behoerde": "PMDA",
   "datum": "2026-08-24",
   "ergebnis": "radarfehler",
   "indikation": "Narkolepsie Typ 1 (Japan)",
   "prognose": {
    "p": 90,
    "termin": "H1 2027",
    "termin_bis": "2027-06-30",
    "quelle": "Radar 03.11.2026"
   },
   "basis": 90.6,
   "patient": "",
   "firma": "",
   "fehler": "Am 03.11. noch als offen geführt, in Japan schon am 24.08. zugelassen.",
   "kurs": null,
   "quellen": []
  },
  {
   "id": "obicetrapib-eu",
   "radar_id": null,
   "wirkstoff": "Obicetrapib (EU)",
   "marke": "Ubeslo/Evlarco",
   "sponsor": "NewAmsterdam Pharma",
   "gruppe": "Kardiometabolisch",
   "behoerde": "EMA",
   "datum": "2026-09-15",
   "datum_text": "Sep 2026",
   "ergebnis": "radarfehler",
   "indikation": "Erhöhtes LDL-Cholesterin",
   "prognose": {
    "p": 55,
    "termin": "Q4 2026",
    "termin_bis": "2026-12-31",
    "quelle": "Radar 03.11.2026"
   },
   "basis": 99,
   "patient": "",
   "firma": "",
   "fehler": "EU-Zulassung im September; das Radar wartete am 03.11. noch auf die EC-Entscheidung.",
   "kurs": null,
   "quellen": []
  },
  {
   "id": "auvelity-ad",
   "radar_id": null,
   "wirkstoff": "Auvelity (Alzheimer-Agitation)",
   "marke": "Auvelity",
   "sponsor": "Axsome",
   "gruppe": "Psychiatrie",
   "behoerde": "FDA",
   "datum": "2026-04-30",
   "ergebnis": "radarfehler",
   "indikation": "Agitation bei Alzheimer-Demenz",
   "prognose": {
    "p": 55,
    "termin": "H2 2026",
    "termin_bis": "2026-12-31",
    "quelle": "Radar 03.11.2026"
   },
   "basis": 90.6,
   "patient": "",
   "firma": "",
   "fehler": "Schon am 30.04. zugelassen, am 03.11. noch mit 55 % als offen geführt.",
   "kurs": null,
   "quellen": []
  },
  {
   "id": "ivonescimab",
   "radar_id": "ivonescimab-egfrm-nsclc",
   "wirkstoff": "Ivonescimab (EGFRm-NSCLC)",
   "marke": "",
   "sponsor": "Summit Therapeutics",
   "gruppe": "Onkologie",
   "behoerde": "FDA",
   "datum": "2026-11-15",
   "ergebnis": "abgelehnt",
   "indikation": "EGFR-mutiertes NSCLC nach EGFR-TKI",
   "prognose": {
    "p": 40,
    "termin": "Nov 2026",
    "termin_bis": "2026-11-30",
    "quelle": "Radar 03.11.2026"
   },
   "basis": 90.6,
   "patient": "Abgelehnt: Ein Vorteil beim progressionsfreien Überleben reicht der FDA ohne signifikanten Überlebensvorteil nicht.",
   "firma": "Erst −17 % am Tag danach. Zwei Wochen später schlug Ivonescimab in HARMONi-3 Keytruda plus Chemo in der Erstlinie (PFS HR 0,70), die Aktie stieg um rund 70 %.",
   "kurs": {
    "ticker": "SMMT",
    "waehrung": "USD",
    "vorher_datum": "2026-11-13",
    "vorher": 14.15,
    "jetzt_datum": "2026-12-01",
    "jetzt": 23.48,
    "seit": 65.9,
    "tag1_pct": -16.5,
    "xbi_seit": 6.5,
    "notiz": "Der Anstieg kommt von den HARMONi-3-Daten, nicht von dieser Entscheidung."
   },
   "quellen": [
    "https://fiercepharma.com/pharma/fda-rejects-summit-therapeutics-pd-1-vegf-ivonescimab-nsclc"
   ]
  },
  {
   "id": "saroglitazar",
   "radar_id": "saroglitazar",
   "wirkstoff": "Saroglitazar",
   "marke": "",
   "sponsor": "Zydus Lifesciences",
   "gruppe": "Niere, Leber & GI",
   "behoerde": "FDA",
   "datum": "2026-11-26",
   "ergebnis": "abgelehnt",
   "indikation": "Primär biliäre Cholangitis (PBC)",
   "prognose": {
    "p": 75,
    "termin": "Nov 2026",
    "termin_bis": "2026-11-30",
    "quelle": "Radar 03.11.2026"
   },
   "basis": 90.6,
   "patient": "Abgelehnt wegen Mängeln im Herstellungswerk, nicht wegen der Wirksamkeit. Neueinreichung geplant.",
   "firma": "Zydus will das Werk nachbessern; neuer Termin frühestens H2 2027.",
   "kurs": {
    "ticker": "ZYDUSLIFE.NS",
    "waehrung": "INR",
    "vorher_datum": "2026-11-25",
    "vorher": 1236.0,
    "jetzt_datum": "2026-12-02",
    "jetzt": 1193.4,
    "seit": -3.4,
    "tag1_pct": -3.4,
    "xbi_seit": 2.4
   },
   "quellen": []
  },
  {
   "id": "pelacarsen",
   "radar_id": "pelacarsen",
   "wirkstoff": "Pelacarsen",
   "marke": "",
   "sponsor": "Novartis / Ionis",
   "gruppe": "Kardiometabolisch",
   "behoerde": "Daten",
   "datum": "2026-11-07",
   "ergebnis": "gescheitert",
   "indikation": "Erhöhtes Lp(a) mit Herz-Kreislauf-Erkrankung",
   "prognose": {
    "p": 3,
    "termin": "Q4 2026 (Daten)",
    "termin_bis": "2026-12-31",
    "quelle": "Radar 03.11.2026"
   },
   "basis": 57.8,
   "patient": "Keine Senkung von Herzinfarkt und Schlaganfall (HR 1,02). Programm eingestellt.",
   "firma": "Dämpfer für die ganze Lp(a)-Klasse.",
   "kurs": null,
   "quellen": []
  },
  {
   "id": "povetacicept",
   "radar_id": "povetacicept",
   "wirkstoff": "Povetacicept",
   "marke": "",
   "sponsor": "Vertex",
   "gruppe": "Niere, Leber & GI",
   "behoerde": "FDA",
   "datum": "2026-11-25",
   "ergebnis": "verschoben",
   "indikation": "IgA-Nephropathie",
   "prognose": {
    "p": 90,
    "termin": "Nov 2026",
    "termin_bis": "2026-11-30",
    "quelle": "Radar 03.11.2026"
   },
   "basis": 90.6,
   "patient": "",
   "firma": "PDUFA vom 28.11.2026 auf den 28.02.2027 verschoben, weil Vertex umfangreiche Daten nachgereicht hat (Major Amendment).",
   "kurs": {
    "ticker": "VRTX",
    "waehrung": "USD",
    "vorher_datum": "2026-11-24",
    "vorher": 563.92,
    "jetzt_datum": "2026-12-01",
    "jetzt": 519.73,
    "seit": -7.8,
    "tag1_pct": 0.0,
    "xbi_seit": 2.3
   },
   "quellen": []
  },
  {
   "id": "molgramostim",
   "radar_id": "molgramostim-inhalativ",
   "wirkstoff": "Molgramostim inhalativ",
   "marke": "",
   "sponsor": "Savara",
   "gruppe": "Weitere",
   "behoerde": "FDA",
   "datum": "2026-11-22",
   "ergebnis": "verschoben",
   "indikation": "Autoimmune pulmonale Alveolarproteinose",
   "prognose": {
    "p": 85,
    "termin": "Nov 2026",
    "termin_bis": "2026-11-30",
    "quelle": "Radar 03.11.2026"
   },
   "basis": 90.6,
   "patient": "",
   "firma": "Die FDA hat den Termin am 22.11. verstreichen lassen, ohne zu entscheiden; die Prüfung läuft weiter.",
   "kurs": {
    "ticker": "SVRA",
    "waehrung": "USD",
    "vorher_datum": "2026-11-19",
    "vorher": 5.21,
    "jetzt_datum": "2026-12-01",
    "jetzt": 4.55,
    "seit": -12.7,
    "tag1_pct": -18.2,
    "xbi_seit": 11.3
   },
   "quellen": []
  }
 ]
};
