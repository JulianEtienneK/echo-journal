/* Probeklausuren im Format der StB-Prüfung und Prüfungsradar.
   Eigene Sachverhalte, keine Prüfungstexte. Aufbau wie die echte Prüfung: drei Tage, je 6 Stunden, je 100 Punkte
   (Tag 1: AO ~35, USt ~35, ErbSt/BewG ~30 · Tag 2: Ertragsteuern · Tag 3: Bilanzsteuerrecht).
   Jede Probeklausur ist ein Drittel davon: 30 Punkte in 110 Minuten (gut 3,6 Minuten je Punkt wie im Original).
   Rechtsstand 2025/26. Zahlen vor der Prüfung gegen die aktuelle Fassung prüfen. */
(function () {
  const D = window.STB_PFAD; if (!D) return;
  const SRC = 'eigener Sachverhalt im Prüfungsstil';
  D.EXAMS = (D.EXAMS || []).concat([
    { id: 'stb1', t: 'Tag 1 · AO, Umsatzsteuer, Erbschaftsteuer', min: 110, src: SRC, tasks: [
      { t: 'Abgabenordnung', pts: 11, lid: 'a2', q:
`Anna Berger (A) wohnt in Schwerin. Das Finanzamt gibt ihren Einkommensteuerbescheid 2024 am Montag, 3.11.2025 zur Post. Der Bescheid führt zu einer Nachzahlung, weil das Finanzamt Fahrtkosten nicht anerkennt.
A legt am Montag, 8.12.2025 per E-Mail Einspruch ein.
Bei der Prüfung des Einspruchs stellt das Finanzamt fest, dass A in 2024 Mieteinnahmen von 6.000 € aus einer Garage nicht erklärt hat.
Außerdem erfährt das Finanzamt im November 2025 durch eine Kontrollmitteilung, dass A schon in 2020 Mieteinnahmen von 3.000 € nicht erklärt hatte. Die Erklärung 2020 hatte A im Juli 2021 abgegeben, der Bescheid 2020 erging im Oktober 2021 ohne Vorbehalt der Nachprüfung.

a) Wann gilt der Bescheid 2024 als bekanntgegeben, und wann endet die Einspruchsfrist? (3 P.)
b) Ist der Einspruch zulässig? (2 P.)
c) Darf das Finanzamt im Einspruchsverfahren die Garagenmiete nachträglich besteuern? Was muss es vorher tun? (3 P.)
d) Kann der Bescheid 2020 noch geändert werden? Bis wann? (3 P.)`, sol:
`a) Bekanntgabefiktion § 122 Abs. 2 Nr. 1 AO (seit 2025): vierter Tag nach Aufgabe zur Post → Freitag, 7.11.2025 (1 P.). Einspruchsfrist ein Monat, § 355 Abs. 1 AO, Fristberechnung § 108 Abs. 1 AO mit §§ 187, 188 BGB → Ende rechnerisch 7.12.2025 (1 P.). Das ist ein Sonntag, § 108 Abs. 3 AO → Fristende Montag, 8.12.2025 (1 P.).
b) Einspruch statthaft gegen Steuerbescheid (§ 347 AO), Form: schriftlich oder elektronisch, E-Mail genügt (§ 357 Abs. 1 AO) (1 P.). Frist am 8.12.2025 gewahrt, Beschwer liegt vor (§ 350 AO) → zulässig (1 P.).
c) Gesamtaufrollung: Das Finanzamt prüft die Sache in vollem Umfang neu (§ 367 Abs. 2 S. 1 AO) (1 P.). Verböserung ist möglich, aber erst nach Hinweis auf die Möglichkeit einer verbösernden Entscheidung und Gelegenheit zur Äußerung (§ 367 Abs. 2 S. 2 AO) (1 P.). A kann dann den Einspruch zurücknehmen; die Änderung ginge dann nur noch über eine Korrekturvorschrift, hier § 173 Abs. 1 Nr. 1 AO (neue Tatsache) (1 P.).
d) Korrektur nach § 173 Abs. 1 Nr. 1 AO: nachträglich bekannt gewordene Tatsache, führt zu höherer Steuer (1 P.). Festsetzungsfrist 4 Jahre (§ 169 Abs. 2 S. 1 Nr. 2 AO), Anlaufhemmung § 170 Abs. 2 S. 1 Nr. 1 AO: Beginn mit Ablauf 2021, Ende 31.12.2025 (1 P.). Der geänderte Bescheid muss vor Fristablauf den Bereich der Finanzbehörde verlassen haben (§ 169 Abs. 1 S. 3 Nr. 1 AO). Bei leichtfertiger Verkürzung 5, bei Hinterziehung 10 Jahre (§ 169 Abs. 2 S. 2 AO) (1 P.).` },
      { t: 'Umsatzsteuer', pts: 10, lid: 'u11', q:
`Udo Brandt (U) betreibt in Rostock eine Schreinerei und versteuert nach den allgemeinen Vorschriften. Alle Beteiligten verwenden ihre USt-IdNr.
1. U kauft im März 2025 bei einem französischen Hersteller eine Maschine für 50.000 € netto. Der Hersteller lässt sie nach Rostock bringen und stellt die Rechnung am 20.4.2025 aus.
2. Ein in Polen ansässiger Bauunternehmer errichtet für 20.000 € einen Anbau an Us Betriebsgebäude in Rostock (Werklieferung).
3. U vermietet das Obergeschoss des Gebäudes an eine Ärztin, die dort ihre Praxis betreibt.
4. U nimmt einen betrieblichen Laptop für seine Tochter mit nach Hause. Beim Kauf hatte er den vollen Vorsteuerabzug. Ein gleichartiges Gerät kostet jetzt 600 € netto.

Würdigen Sie die Vorgänge bei U (Steuerbarkeit, Ort, Steuerpflicht, Bemessungsgrundlage, Steuerschuldner, Vorsteuer). (10 P.)`, sol:
`1. Innergemeinschaftlicher Erwerb § 1 Abs. 1 Nr. 5, § 1a Abs. 1 UStG (Gegenstand gelangt aus einem anderen Mitgliedstaat zu einem Unternehmer für sein Unternehmen) (1 P.). Ort: Ende der Beförderung, Rostock (§ 3d S. 1 UStG) (0,5 P.). BMG 50.000 €, USt 9.500 € (§ 10 Abs. 1, § 12 Abs. 1) (0,5 P.). Entstehung mit Ausstellung der Rechnung, spätestens mit Ablauf des Folgemonats (§ 13 Abs. 1 Nr. 6) → April 2025 (0,5 P.). Vorsteuer 9.500 € nach § 15 Abs. 1 S. 1 Nr. 3, im selben Voranmeldungszeitraum (0,5 P.).
2. Werklieferung an einem Grundstück: Ort Rostock (§ 3 Abs. 7 S. 1 bzw. § 3a Abs. 3 Nr. 1) (0,5 P.). Leistender im Ausland ansässig → U schuldet die Steuer (§ 13b Abs. 2 Nr. 1, Abs. 5 S. 1 UStG) (1 P.). USt 3.800 €, zugleich Vorsteuer nach § 15 Abs. 1 S. 1 Nr. 4 (0,5 P.).
3. Grundstücksvermietung steuerfrei (§ 4 Nr. 12 S. 1 Buchst. a) (0,5 P.). Option nach § 9 Abs. 1 möglich nur, wenn die Ärztin das Obergeschoss für Umsätze verwendet, die den Vorsteuerabzug nicht ausschließen (§ 9 Abs. 2) — Heilbehandlungen sind nach § 4 Nr. 14 steuerfrei → keine Option (1 P.). Folge: Vorsteuer aus dem Anbau, soweit er auf das Obergeschoss entfällt, ist ausgeschlossen (§ 15 Abs. 2 Nr. 1, Aufteilung § 15 Abs. 4) (1 P.).
4. Unentgeltliche Wertabgabe: Entnahme für private Zwecke, gleichgestellt einer Lieferung gegen Entgelt (§ 3 Abs. 1b S. 1 Nr. 1), Voraussetzung voller oder teilweiser Vorsteuerabzug erfüllt (1 P.). Ort § 3f UStG, BMG Einkaufspreis im Zeitpunkt der Entnahme 600 € (§ 10 Abs. 4 S. 1 Nr. 1), USt 114 € (1 P.).` },
      { t: 'Erbschaftsteuer und Bewertung', pts: 9, lid: 'r2', q:
`Vater V (wohnhaft in Hamburg) stirbt am 10.5.2025. Alleinerbe ist sein Sohn S (34 Jahre).
Nachlass: Bankguthaben 300.000 €; eine vermietete Eigentumswohnung in Hamburg, die zu Wohnzwecken vermietet ist (Wert nach dem Vergleichswertverfahren 400.000 €); ein Darlehen über 100.000 €, das V für den Kauf dieser Wohnung aufgenommen hatte.
S zahlt nachgewiesene Bestattungskosten von 18.000 €. Frühere Schenkungen gab es nicht.

Ermitteln Sie die Erbschaftsteuer des S. (9 P.)`, sol:
`Persönliche Steuerpflicht: Erblasser Inländer → unbeschränkte Steuerpflicht für den gesamten Erwerb (§ 2 Abs. 1 Nr. 1 S. 2 Buchst. a ErbStG) (1 P.). Erwerb von Todes wegen § 3 Abs. 1 Nr. 1, Entstehung mit dem Tod (§ 9 Abs. 1 Nr. 1) (0,5 P.).
Bewertung: Wohnungseigentum mit dem Vergleichswert (§ 182 Abs. 2 Nr. 1, § 183 BewG) 400.000 € (0,5 P.). Zu Wohnzwecken vermietet → 10 % befreit (§ 13d ErbStG), Ansatz 360.000 € (1 P.).
Schulden: Das Darlehen hängt mit § 13d-Vermögen zusammen → nur zu 90 % abziehbar (§ 10 Abs. 6 S. 4 ErbStG): 90.000 € (1,5 P.). Bestattungskosten § 10 Abs. 5 Nr. 3: nachgewiesen 18.000 € statt der Pauschale (1 P.).
Bereicherung: 300.000 + 360.000 − 90.000 − 18.000 = 552.000 € (0,5 P.).
Steuerklasse I (§ 15 Abs. 1), Freibetrag Kind 400.000 € (§ 16 Abs. 1 Nr. 2) (1 P.). Kein Versorgungsfreibetrag, S ist über 27 (§ 17 Abs. 2) (0,5 P.).
Steuerpflichtiger Erwerb 152.000 € (abgerundet auf volle 100 €, § 10 Abs. 1 S. 6). Steuersatz 11 % (§ 19 Abs. 1, Stufe bis 300.000 €) → 16.720 €. Härteausgleich (§ 19 Abs. 3) greift nicht, weil der Erwerb weit über der Stufengrenze 75.000 € liegt (1,5 P.).` }
    ] },
    { id: 'stb2', t: 'Tag 2 · Ertragsteuern', min: 110, src: SRC, tasks: [
      { t: 'Körperschaftsteuer: verdeckte Gewinnausschüttung', pts: 10, lid: 'k3', q:
`Gerd Fink (G) hält alle Anteile an der Fink GmbH (Sitz Leipzig, Hebesatz 400 %) im Privatvermögen und ist ihr Geschäftsführer. Wirtschaftsjahr = Kalenderjahr.
Der vorläufige Gewinn 2025 vor Steuern beträgt 100.000 €. Darin sind enthalten:
1. Zinsen von 16.000 € an G für ein Darlehen von 200.000 € (8 %). Fremdüblich wären 4 %.
2. 6.000 € für Gs private Geburtstagsfeier, als Werbeaufwand gebucht (keine Vorsteuer gezogen).
3. Eine Dividende von 20.000 € der B-AG, an der die GmbH seit Jahren mit 15 % beteiligt ist (Kapitalertragsteuer vernachlässigen).

a) Ermitteln Sie Einkommen, Körperschaftsteuer mit Solidaritätszuschlag und Gewerbesteuer der GmbH 2025. (7 P.)
b) Wie werden Zinsen und verdeckte Gewinnausschüttungen bei G besteuert? (3 P.)`, sol:
`a) vGA (§ 8 Abs. 3 S. 2 KStG): Vermögensminderung, durch das Gesellschaftsverhältnis veranlasst, wirkt sich auf den Unterschiedsbetrag aus, kein Zusammenhang mit offener Ausschüttung (1 P.). Unangemessener Zinsanteil 8.000 € (200.000 × 4 %) (1 P.), Geburtstagsfeier 6.000 € (0,5 P.) → außerbilanziell hinzurechnen.
Dividende: § 8b Abs. 1 KStG steuerfrei, Beteiligung ≥ 10 % (§ 8b Abs. 4) (1 P.); 5 % gelten als nicht abziehbare Betriebsausgaben (§ 8b Abs. 5): + 1.000 € (0,5 P.).
Einkommen: 100.000 + 8.000 + 6.000 − 20.000 + 1.000 = 95.000 €. KSt 15 % = 14.250 €, SolZ 5,5 % = 783,75 € (1 P.).
GewSt: Gewerbeertrag ausgehend vom Gewinn nach KStG 95.000 € (§ 7 GewStG). Keine Kürzung nach § 9 Nr. 2a für die 1.000 € aus § 8b Abs. 5 (§ 9 Nr. 2a S. 4) (0,5 P.). Hinzurechnung der fremdüblichen Zinsen 8.000 € nach § 8 Nr. 1 Buchst. a: ein Viertel, nur soweit die Summe 200.000 € übersteigt → 0 € (0,5 P.). Kein Freibetrag für Kapitalgesellschaften. Messbetrag 3,5 % = 3.325 €, GewSt 400 % = 13.300 € (1 P.).
b) Fremdübliche Zinsen 8.000 € sind Einkünfte nach § 20 Abs. 1 Nr. 7 EStG; weil G zu mindestens 10 % beteiligt ist, gilt der Abgeltungstarif nicht (§ 32d Abs. 2 Nr. 1 Buchst. b) → tarifliche ESt (1,5 P.). Die vGA von 14.000 € sind Bezüge nach § 20 Abs. 1 Nr. 1 S. 2 EStG, Abgeltungsteuer 25 % (§ 32d Abs. 1) nach Sparer-Pauschbetrag, auf Antrag Teileinkünfteverfahren (§ 32d Abs. 2 Nr. 3) (1,5 P.).` },
      { t: 'Betriebsveräußerung', pts: 10, lid: 'g9', q:
`Eva Kranz (E), 58 Jahre, betreibt als Einzelunternehmerin einen Fahrradhandel (Gewinnermittlung nach § 4 Abs. 1, § 5 EStG). Sie veräußert den gesamten Betrieb zum 30.6.2025 für 300.000 € an einen Konkurrenten. Ihr Kapitalkonto beträgt an diesem Tag 120.000 €, die Veräußerungskosten 5.000 €. Der laufende Gewinn bis zum 30.6.2025 beträgt 40.000 €.
E hat bisher weder einen Freibetrag nach § 16 Abs. 4 noch den ermäßigten Steuersatz nach § 34 Abs. 3 EStG in Anspruch genommen.

a) Ermitteln Sie den Veräußerungsgewinn und den steuerpflichtigen Teil. (5 P.)
b) Welche Tarifermäßigungen kommen in Betracht, und unter welchen Voraussetzungen? (3 P.)
c) Unterliegt der Veräußerungsgewinn der Gewerbesteuer? (2 P.)`, sol:
`a) Veräußerung des ganzen Gewerbebetriebs § 16 Abs. 1 S. 1 Nr. 1 EStG (1 P.). Veräußerungsgewinn = Preis − Kosten − Buchwert (§ 16 Abs. 2): 300.000 − 5.000 − 120.000 = 175.000 € (1 P.). Der laufende Gewinn 40.000 € gehört nicht dazu (0,5 P.). Freibetrag § 16 Abs. 4: 55 Jahre vollendet, Antrag, einmal im Leben (1 P.). 45.000 € gekürzt um den Betrag über 136.000 €: 175.000 − 136.000 = 39.000 → Freibetrag 6.000 €, steuerpflichtig 169.000 € (1,5 P.).
b) § 34 Abs. 3 EStG: auf Antrag 56 % des durchschnittlichen Steuersatzes, mindestens Eingangssteuersatz 14 %, nur einmal im Leben, ab 55 Jahren, für Gewinne bis 5 Mio. € (1,5 P.). Sonst § 34 Abs. 1 (Fünftelregelung) als außerordentliche Einkünfte nach § 34 Abs. 2 Nr. 1 (1 P.). Beides schließt sich für denselben Gewinn aus; § 34 Abs. 3 ist bei diesen Zahlen meist günstiger (0,5 P.).
c) Gewerbesteuer erfasst nur den laufenden Betrieb (Objektsteuer, R 7.1 Abs. 3 GewStR) (1 P.). Der Veräußerungsgewinn einer natürlichen Person aus dem ganzen Betrieb gehört nicht zum Gewerbeertrag (1 P.).` },
      { t: 'Beschränkte Steuerpflicht', pts: 10, lid: 'e1', q:
`Piotr Nowak (P) wohnt ausschließlich in Polen und arbeitet dort als Ingenieur (Gehalt umgerechnet 40.000 €). 2018 hat er in Berlin eine Eigentumswohnung für 250.000 € gekauft und vermietet sie seitdem.
2025: Mieteinnahmen 12.000 €, Werbungskosten einschließlich AfA 4.000 €. Am 15.12.2025 verkauft P die Wohnung für 350.000 €. Bis zum Verkauf hat er insgesamt 28.000 € AfA abgezogen.

a) Ist P in Deutschland steuerpflichtig? Wie weit reicht das, und darf Deutschland nach dem DBA besteuern? (4 P.)
b) Ermitteln Sie die inländischen Einkünfte 2025. (4 P.)
c) Welche Besonderheiten gelten bei der Veranlagung? (2 P.)`, sol:
`a) Kein Wohnsitz oder gewöhnlicher Aufenthalt im Inland → beschränkt steuerpflichtig (§ 1 Abs. 4 EStG), nur mit inländischen Einkünften nach § 49 (1 P.). Antrag nach § 1 Abs. 3 scheidet aus: weniger als 90 % der Einkünfte sind deutsch, die ausländischen übersteigen den Grundfreibetrag (1 P.). DBA Polen: unbewegliches Vermögen darf der Belegenheitsstaat besteuern, Mieten Art. 6, Veräußerungsgewinn Art. 13 Abs. 1 (1 P.). Polen muss die Doppelbesteuerung nach dem Methodenartikel vermeiden; das ist nicht Sache des deutschen Verfahrens (1 P.).
b) Vermietung: § 49 Abs. 1 Nr. 6 i. V. m. § 21 → 12.000 − 4.000 = 8.000 € (1 P.). Verkauf innerhalb von 10 Jahren → privates Veräußerungsgeschäft § 23 Abs. 1 S. 1 Nr. 1, inländisch nach § 49 Abs. 1 Nr. 8 (1 P.). AK gemindert um abgezogene AfA (§ 23 Abs. 3 S. 4): 250.000 − 28.000 = 222.000 €; Gewinn 350.000 − 222.000 = 128.000 € (1,5 P.). Summe 136.000 € (0,5 P.).
c) Kein Abzug von Sonderausgaben und außergewöhnlichen Belastungen, kein Splitting; der Grundfreibetrag wird faktisch nicht gewährt, weil das zu versteuernde Einkommen um ihn erhöht wird (§ 50 Abs. 1 EStG) (1,5 P.). Veranlagung durch das Betriebsstätten-/Belegenheitsfinanzamt, hier Berlin (0,5 P.).` }
    ] },
    { id: 'stb3', t: 'Tag 3 · Bilanzsteuerrecht', min: 110, src: SRC, tasks: [
      { t: 'Rückstellungen', pts: 12, lid: 'b7', q:
`Die Kies GmbH baut seit 1.1.2024 auf einem gepachteten Grundstück Kies ab. Der Pachtvertrag endet am 31.12.2033; dann muss sie das Gelände rekultivieren. Die Kosten dafür betragen nach den Preisen am 31.12.2025 geschätzt 200.000 €. Der Abbau verläuft gleichmäßig.
Weitere Sachverhalte zum 31.12.2025:
1. Die GmbH gewährt auf ihre Kiesverkäufe eine Mängelgewährleistung von sechs Monaten. Umsatz 2025: 2.000.000 €; erfahrungsgemäß fallen 1 % davon als Gewährleistung an.
2. Aus einem Liefervertrag droht ein Verlust von 30.000 €.
3. Für den Jahresabschluss und die Steuererklärungen 2025 berechnet der Steuerberater voraussichtlich 8.000 €.

Mit welchen Werten sind die Rückstellungen in Handels- und Steuerbilanz 31.12.2025 anzusetzen? (12 P.)`, sol:
`Rekultivierung: Ungewisse Verbindlichkeit (§ 249 Abs. 1 S. 1 HGB), über § 5 Abs. 1 S. 1 EStG auch in der Steuerbilanz (1 P.). Wirtschaftlich wird sie durch den laufenden Abbau verursacht → ratierlich ansammeln (§ 6 Abs. 1 Nr. 3a Buchst. d EStG): 2/10 × 200.000 = 40.000 € (1,5 P.). Steuerlich Preisverhältnisse am Stichtag, keine künftigen Steigerungen (Buchst. f) (0,5 P.). Abzinsung 5,5 % über die Zeit bis zur Erfüllung, 8 Jahre (Buchst. e): Vervielfältiger 0,652 → 26.080 € (1,5 P.). Handelsbilanz: Erfüllungsbetrag einschließlich erwarteter Preissteigerungen, abgezinst mit dem Durchschnittszins der Bundesbank (§ 253 Abs. 1 S. 2, Abs. 2 HGB) (1 P.). Der HB-Wert ist zugleich Obergrenze für die Steuerbilanz (R 6.11 Abs. 3 EStR) (0,5 P.).
Gewährleistung: Pauschalrückstellung nach Erfahrungswerten zulässig, 20.000 € in HB und StB (1 P.). Keine Abzinsung, Laufzeit unter 12 Monaten (§ 6 Abs. 1 Nr. 3a Buchst. e S. 1 Hs. 2) (1 P.). Ohne Rechtspflicht (Kulanz) wäre nur in der HB nach § 249 Abs. 1 S. 2 Nr. 2 zu passivieren (1 P.).
Drohverlust: Handelsbilanz Pflicht (§ 249 Abs. 1 S. 1 HGB), 30.000 € (0,5 P.). Steuerbilanz Verbot (§ 5 Abs. 4a EStG) → 0 €, Steuerbilanzgewinn 30.000 € höher (1 P.).
Abschluss- und Erklärungskosten: öffentlich-rechtliche Verpflichtung zur Aufstellung und Erklärung, wirtschaftlich im abgelaufenen Jahr verursacht → 8.000 € in HB und StB (1 P.). Nicht dazu gehören Kosten künftiger Betriebsprüfungen ohne Prüfungsanordnung (Ausnahme Großbetriebe) und die Steuer selbst (0,5 P.).` },
      { t: 'Abschreibungen und Wertaufholung', pts: 10, lid: 'b5', q:
`Die Holz GmbH (Wirtschaftsjahr = Kalenderjahr) hat folgende Sachverhalte:
1. Am 1.9.2025 schafft sie eine Maschine für 120.000 € an, Nutzungsdauer 10 Jahre. Sie möchte steuerlich so viel wie möglich abschreiben.
2. Ein unbebautes Grundstück (Anlagevermögen, AK 500.000 €) wurde zum 31.12.2024 wegen einer behördlichen Bausperre auf den Teilwert 300.000 € abgeschrieben. 2025 wird die Bausperre aufgehoben; Teilwert 31.12.2025: 450.000 €.
3. Aktien der X-AG (Anlagevermögen, AK 100.000 €). Börsenkurs 31.12.2025: 80.000 €, am Tag der Bilanzaufstellung (März 2026): 85.000 €.

Ermitteln Sie die Bilanzansätze 31.12.2025 und die Auswirkungen auf das Einkommen 2025. (10 P.)`, sol:
`1. Degressive AfA für bewegliche Wirtschaftsgüter, angeschafft nach dem 30.6.2025 und vor dem 1.1.2028: höchstens das Dreifache der linearen AfA, höchstens 30 % (§ 7 Abs. 2 EStG) (1 P.). 30 % × 120.000 = 36.000 €, zeitanteilig 4/12 (§ 7 Abs. 1 S. 4) = 12.000 €; linear wären es 4.000 € (1,5 P.). Ansatz 108.000 € (0,5 P.).
2. 2024 voraussichtlich dauernde Wertminderung → Teilwertabschreibung zulässig (§ 6 Abs. 1 Nr. 2 S. 2) (1 P.). 2025 Wertaufholungsgebot: Der Steuerpflichtige müsste eine fortbestehende Wertminderung nachweisen (§ 6 Abs. 1 Nr. 2 S. 3 i. V. m. Nr. 1 S. 4) (1 P.). Ansatz 450.000 € (Obergrenze AK 500.000 €), Ertrag 150.000 € (1 P.).
3. Börsennotierte Aktien: dauernde Wertminderung, wenn der Kurs am Stichtag unter die AK fällt und die Bagatellgrenze von 5 % überschritten ist (BMF 2.9.2016) (1 P.). Teilwert = Kurs am Stichtag 80.000 €; die Erholung nach dem Stichtag ist wertbegründend und bleibt außer Betracht (1 P.). Für die GmbH: Gewinnminderungen aus Anteilen an Kapitalgesellschaften werden nach § 8b Abs. 3 S. 3 KStG außerbilanziell wieder hinzugerechnet → Einkommen wirkt sich nicht aus (2 P.).` },
      { t: 'Gesellschafterwechsel und Ergänzungsbilanz', pts: 8, lid: 'p5', q:
`An der AB-OHG sind A und B je zur Hälfte beteiligt. Zum 1.1.2025 verkauft B seinen Anteil für 300.000 € an C. Bs Kapitalkonto beträgt 200.000 €.
Stille Reserven der OHG zu diesem Zeitpunkt: Grund und Boden (Buchwert 100.000 €, Teilwert 160.000 €), Betriebsgebäude (Buchwert 200.000 €, Teilwert 300.000 €, Bauantrag 2010). Den Rest des Kaufpreises zahlt C für den Geschäftswert.

a) Was ergibt sich für B? (2 P.)
b) Stellen Sie die Ergänzungsbilanz des C zum 1.1.2025 auf und ermitteln Sie ihre Fortentwicklung 2025. (6 P.)`, sol:
`a) Veräußerung eines Mitunternehmeranteils § 16 Abs. 1 S. 1 Nr. 2 EStG: 300.000 − 200.000 = 100.000 € (1 P.). Freibetrag § 16 Abs. 4 und § 34 Abs. 3 nur bei Alter 55 oder Berufsunfähigkeit; sonst § 34 Abs. 1. Gewerbesteuer: § 7 S. 2 Nr. 2 GewStG erfasst den Gewinn nur, soweit er nicht auf eine natürliche Person als unmittelbar beteiligten Mitunternehmer entfällt → hier gewerbesteuerfrei (1 P.).
b) Mehrbetrag 100.000 € = Anschaffungskosten des C über dem übernommenen Kapitalkonto → positive Ergänzungsbilanz (1 P.). Aufteilung: Grund und Boden 50 % × 60.000 = 30.000 €; Gebäude 50 % × 100.000 = 50.000 €; Geschäftswert Rest 20.000 € (1,5 P.). Aktiv: G+B 30.000, Gebäude 50.000, Geschäftswert 20.000; Passiv: Mehrkapital C 100.000 (0,5 P.).
Fortentwicklung: C wird so behandelt, als hätte er die Anteile an den Wirtschaftsgütern angeschafft. Gebäude: AfA nach § 7 Abs. 4 S. 1 Nr. 1 EStG 3 % von 50.000 = 1.500 € (1 P.). Geschäftswert 15 Jahre (§ 7 Abs. 1 S. 3): 1.333 € (1 P.). Grund und Boden keine AfA. Mehr-AfA 2.833 € mindert Cs Gewinnanteil in der zweiten Gewinnermittlungsstufe; Mehrkapital 31.12.2025: 97.167 € (1 P.).` }
    ] }
  ]);

  /* Prüfungsradar: wie oft ein Thema in den Klausuren 2014–2025 dran war (Auswertung steuerkurse.de, zwölf Jahrgänge).
     l = Lektionen im Pfad, die das Thema abdecken; leer heißt Lücke. */
  D.RADAR = { src: 'Auswertung der Prüfungen 2014–2025 (steuerkurse.de)', years: 12, items: [
    ['§ 2 ErbStG, §§ 199 ff. BewG: Steuerpflicht und Betriebsvermögensbewertung', 11, 1, ['r1', 'r5']],
    ['§ 1a UStG: innergemeinschaftlicher Erwerb', 10, 1, ['u11']],
    ['§ 15a UStG: Vorsteuerberichtigung', 10, 1, ['u12']],
    ['§ 13b ErbStG: begünstigtes Betriebsvermögen', 10, 1, ['r6', 'x4']],
    ['Verdeckte Gewinnausschüttung', 9, 2, ['k3', 'x2']],
    ['§ 249 HGB: Rückstellungen', 9, 3, ['b7']],
    ['Vermietung', 9, 1, ['u6', 'e7']],
    ['§ 16 EStG: Betriebsveräußerung und -aufgabe', 7, 2, ['g9', 'x3']],
    ['§ 49 EStG und DBA: beschränkte Steuerpflicht', 7, 2, []],
    ['§ 7 GewStG: Gewerbeertrag', 7, 2, ['k9', 'p7']],
    ['Einspruchsverfahren', 7, 1, ['a8']],
    ['§ 173 AO: neue Tatsachen', 7, 1, ['a7', 'x5']]
  ] };
})();
