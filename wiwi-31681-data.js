/* Echo · WiWi 31681 Grundlagen der Unternehmensbesteuerung (FernUni Hagen, Lehrstuhl Meyering): eigener Pfad.
   Gliederung nach dem Studienbrief (Inhaltsverzeichnis Version 4.6, öffentlich auf fernuni-hagen.de/meyering):
   Kap. 1–2 Einordnung und Steuersystem, Kap. 3 Ertragsteuern (ESt, KSt, GewSt), Kap. 4 Substanzsteuern (ErbSt, GrSt),
   Kap. 5 Verkehrsteuern (GrESt, USt), Kap. 6 Besteuerung von Unternehmen (Veranlagungssimulation), Kap. 7 Steuerplanung (Steuersätze, Tarife).
   Die Lektionen kommen größtenteils aus dem StB-Pfad (gleicher Stoff, hier mit eigenem Fortschritt und eigenen Karten); t1–t3 sind eigens für 31681.
   Kein Text aus dem Studienbrief; Beispiele und Zahlen sind eigene. Lädt nach den StB-Dateien und ersetzt window.STB_PFAD für diese Seite. */
(() => {
  const S = window.STB_PFAD, by = {};
  for (const ls of Object.values(S.LESSONS)) for (const l of ls) by[l.id] = l;
  const pick = ids => ids.map(id => by[id]).filter(Boolean);
  const OWN = {
    t1: { id: 't1', t: 'Steuersätze: Grenz- und Durchschnittssteuersatz', norms: ['§ 32a EStG', '§ 23 KStG', '§ 32d EStG'],
      why: 'Jede Steuerplanung fragt: Was kostet der nächste Euro Gewinn, und was kostet der Gewinn insgesamt? Dafür gibt es zwei verschiedene Sätze, und wer sie verwechselt, rechnet falsch.',
      core: ['Durchschnittssteuersatz = Steuer ÷ Bemessungsgrundlage. Er sagt, welcher Anteil des Ganzen an den Staat geht.',
        'Grenzsteuersatz = zusätzliche Steuer ÷ zusätzlicher Euro Bemessungsgrundlage. Er entscheidet über jede Mehr- oder Mindereinnahme: eine zusätzliche Betriebsausgabe spart Steuer in Höhe des Grenzsteuersatzes, nicht des Durchschnittssatzes.',
        'Tarifarten: proportional (Grenz- = Durchschnittssatz, z. B. KSt 15 %, Abgeltungsteuer 25 %), progressiv (Grenzsatz über dem Durchschnittssatz, ESt mit Grundfreibetrag, Progressionszonen und Spitzensatz 42 % bzw. 45 %), regressiv (selten). Beim progressiven Tarif liegt der Durchschnittssatz immer unter dem Grenzsatz.'],
      schema: ['Welche Steuer, welcher Tarif (proportional oder progressiv)?', 'Für Entscheidungen über einen zusätzlichen Betrag: Grenzsteuersatz', 'Für die Gesamtbelastung: Durchschnittssteuersatz = Steuer ÷ Bemessungsgrundlage', 'Zuschlagsteuern (Soli, KiSt) nicht vergessen'],
      case: { sv: 'Mia hat ein zu versteuerndes Einkommen von 60.000 €, ihre Einkommensteuer beträgt 13.000 €. Bei 61.000 € wären es 13.420 €. (Beträge vereinfacht.)',
        steps: [['Durchschnittssteuersatz?', 'Formel: Steuer ÷ zvE\nEingesetzt: 13.000 ÷ 60.000\nErgebnis: 21,7 %'],
          ['Grenzsteuersatz für den nächsten 1.000-€-Schritt?', 'Formel: Δ Steuer ÷ Δ zvE\nEingesetzt: (13.420 − 13.000) ÷ 1.000\nErgebnis: 42 %'],
          ['Mia überlegt eine zusätzliche Fortbildung für 1.000 € (voll abziehbar). Wie viel spart sie an ESt?', 'Formel: Ausgabe × Grenzsteuersatz\nEingesetzt: 1.000 × 42 %\nErgebnis: 420 €, nicht 217 €']],
        res: 'Durchschnitt 21,7 %, Grenze 42 %; Entscheidungen laufen über den Grenzsteuersatz.' },
      nav: [['Wo steht der Einkommensteuertarif?', '§ 32a EStG'], ['Wo steht der Körperschaftsteuersatz?', '§ 23 Abs. 1 KStG']],
      cards: [['Durchschnittssteuersatz?', 'Steuer ÷ Bemessungsgrundlage.'], ['Grenzsteuersatz?', 'Zusätzliche Steuer auf den nächsten Euro Bemessungsgrundlage.'], ['Welcher Satz zählt, wenn du über eine zusätzliche Betriebsausgabe entscheidest?', 'Der Grenzsteuersatz.'], ['Woran erkennt man einen progressiven Tarif?', 'Der Grenzsteuersatz liegt über dem Durchschnittssteuersatz, der Durchschnittssatz steigt mit dem Einkommen.']] },
    t2: { id: 't2', t: 'Gesamtbelastung: Einzelunternehmen oder GmbH?', norms: ['§ 35 EStG', '§ 23 KStG', '§ 11 GewStG', '§ 32d EStG', '§ 3 Nr. 40 EStG'], link: 'k10',
      why: 'Die Veranlagungssimulation führt alles zusammen: Dieselbe Gewinnsumme wird je nach Rechtsform ganz unterschiedlich belastet. Für Klausuren ist das die typische Rechenaufgabe, in der man jede Steuerart braucht.',
      core: ['Einzelunternehmen (und Personengesellschaft): Der Gewinn unterliegt der Gewerbesteuer (3,5 % Messzahl × Hebesatz, Freibetrag 24.500 €) und beim Inhaber der Einkommensteuer nach seinem persönlichen Tarif. § 35 EStG rechnet das 4,0-Fache des Messbetrags auf die ESt an, gedeckelt auf die tatsächliche GewSt.',
        'GmbH: Auf Ebene der Gesellschaft KSt 15 % plus Soli 5,5 % darauf (zusammen 15,825 %) und Gewerbesteuer ohne Freibetrag und ohne Anrechnung. Bei 400 % Hebesatz sind das zusammen knapp 30 %.',
        'Schüttet die GmbH aus, kommt beim Gesellschafter die zweite Stufe: Abgeltungsteuer 25 % plus Soli (26,375 %) auf die Dividende im Privatvermögen, oder Teileinkünfteverfahren (60 % steuerpflichtig) im Betriebsvermögen bzw. auf Antrag. Gesamtbelastung bei Vollausschüttung und 400 % Hebesatz: rund 48 %. Thesauriert die GmbH, bleibt es vorerst bei rund 30 %; darin liegt ihr Vorteil, solange Gewinne im Unternehmen bleiben.'],
      schema: ['Gewinn vor Steuern festlegen', 'Gewerbesteuer: Gewinn (− Freibetrag bei natürlichen Personen/PersG) × 3,5 % × Hebesatz', 'GmbH: KSt 15 % + Soli; Ausschüttung: Dividende × 26,375 % (Privatvermögen)', 'Einzelunternehmen: ESt nach Tarif, minus § 35 (4,0 × Messbetrag, max. tatsächliche GewSt), plus Soli', 'Belastungen addieren und vergleichen'],
      case: { sv: 'Gewinn 100.000 € vor Steuern, Hebesatz 400 %. GmbH mit Vollausschüttung an den Alleingesellschafter (Privatvermögen). Vereinfachungen: kein Soli auf die ESt des Einzelunternehmers, seine ESt auf die 100.000 € (ohne § 35) betrage 33.000 €.',
        steps: [['GmbH: Gewerbesteuer?', 'Formel: Gewinn × 3,5 % × Hebesatz (kein Freibetrag)\nEingesetzt: 100.000 × 3,5 % × 400 %\nErgebnis: 14.000 €'],
          ['GmbH: KSt und Soli?', 'Formel: Gewinn × 15 % × 1,055\nEingesetzt: 100.000 × 15 % = 15.000; × 1,055\nErgebnis: 15.825 €'],
          ['Ausschüttung und Abgeltungsteuer?', 'Formel: Ausschüttung = Gewinn − GewSt − KSt − Soli; Steuer = Ausschüttung × 26,375 %\nEingesetzt: 100.000 − 14.000 − 15.825 = 70.175; × 26,375 %\nErgebnis: 18.508,66 €'],
          ['GmbH gesamt?', 'Formel: GewSt + KSt/Soli + Abgeltungsteuer\nEingesetzt: 14.000 + 15.825 + 18.508,66\nErgebnis: 48.333,66 € (rund 48,3 %)'],
          ['Einzelunternehmen: GewSt und § 35?', 'Formel: (Gewinn − 24.500) × 3,5 % = Messbetrag; GewSt = Messbetrag × 400 %; Anrechnung = 4,0 × Messbetrag\nEingesetzt: 75.500 × 3,5 % = 2.642,50; × 400 % = 10.570; 4,0 × 2.642,50 = 10.570\nErgebnis: GewSt 10.570 €, Anrechnung 10.570 € (bei 400 % genau neutral)'],
          ['Einzelunternehmen gesamt?', 'Formel: ESt − Anrechnung + GewSt\nEingesetzt: 33.000 − 10.570 + 10.570\nErgebnis: 33.000 € (33 %); bei Vollausschüttung ist hier das Einzelunternehmen günstiger']],
        res: 'GmbH mit Vollausschüttung rund 48,3 %, Einzelunternehmen 33 %. Bei Thesaurierung läge die GmbH bei 29,8 %.' },
      nav: [['Wo ist die Anrechnung der Gewerbesteuer auf die ESt geregelt?', '§ 35 EStG'], ['Wo steht der Freibetrag von 24.500 € bei der Gewerbesteuer?', '§ 11 Abs. 1 S. 3 Nr. 1 GewStG']],
      cards: [['Ertragsteuerbelastung der thesaurierenden GmbH bei 400 % Hebesatz?', 'Rund 29,8 %: 15,825 % KSt/Soli plus 14 % GewSt.'], ['Abgeltungsteuer mit Soli?', '26,375 %.'], ['Warum ist die GewSt beim Einzelunternehmer bei 400 % Hebesatz fast neutral?', '§ 35 rechnet das 4,0-Fache des Messbetrags auf die ESt an; das entspricht der GewSt bei Hebesatz 400 %.'], ['Was unterscheidet die GewSt der GmbH von der des Einzelunternehmers?', 'GmbH: kein Freibetrag von 24.500 € und keine Anrechnung nach § 35.']] },
    t3: { id: 't3', t: 'Grunderwerbsteuer und Grundsteuer', norms: ['§ 1 GrEStG', '§ 11 GrEStG', '§ 13 GrStG'],
      why: 'Zwei Steuern auf Grundstücke, die Unternehmen ständig treffen: die eine einmal beim Kauf (Verkehrsteuer), die andere jedes Jahr fürs Halten (Substanzsteuer).',
      core: ['Grunderwerbsteuer: Der Erwerb eines inländischen Grundstücks (Kaufvertrag, § 1 Abs. 1 Nr. 1) ist steuerbar. Bemessungsgrundlage ist die Gegenleistung, meist der Kaufpreis. Den Steuersatz legen die Länder fest, je nach Land zwischen 3,5 % und 6,5 %. Ausnahmen u. a. für kleine Erwerbe bis 2.500 € und Erwerbe unter Ehegatten und Verwandten in gerader Linie (§ 3). Auch Anteilsübertragungen an grundbesitzenden Gesellschaften können ab bestimmten Quoten steuerpflichtig sein.',
        'Grundsteuer seit 2025 (Reform): Grundsteuerwert × Steuermesszahl = Messbetrag; Messbetrag × Hebesatz der Gemeinde = Grundsteuer. Einige Länder (z. B. Baden-Württemberg, Bayern) nutzen eigene Modelle statt des Bundesmodells.',
        'Ertragsteuerlich: Grunderwerbsteuer gehört zu den Anschaffungskosten des Grundstücks (wird also mit dem Gebäude abgeschrieben, beim Grund und Boden gar nicht); Grundsteuer ist laufende Betriebsausgabe bzw. Werbungskosten.'],
      schema: ['Welche Steuer: Erwerb (GrESt) oder Halten (GrSt)?', 'GrESt: steuerbarer Erwerb, Befreiung?, Gegenleistung × Landessteuersatz', 'GrSt: Grundsteuerwert × Messzahl × Hebesatz', 'Ertragsteuerliche Behandlung: Anschaffungskosten oder laufender Aufwand?'],
      case: { sv: 'Eine GmbH kauft in Schleswig-Holstein (Steuersatz 6,5 %) ein bebautes Betriebsgrundstück für 800.000 €; davon entfallen 200.000 € auf Grund und Boden.',
        steps: [['Grunderwerbsteuer?', 'Formel: Kaufpreis × Steuersatz\nEingesetzt: 800.000 × 6,5 %\nErgebnis: 52.000 €'],
          ['Wie wird sie bilanziert?', 'Als Anschaffungsnebenkosten, aufgeteilt wie der Kaufpreis: 13.000 € auf Grund und Boden (keine AfA), 39.000 € auf das Gebäude (über die Nutzungsdauer abgeschrieben).'],
          ['Und die jährliche Grundsteuer?', 'Sofort abziehbare Betriebsausgabe.']],
        res: 'GrESt 52.000 €, als Anschaffungskosten aktiviert; Grundsteuer laufend Aufwand.' },
      nav: [['Wo ist der steuerbare Grundstückskauf geregelt?', '§ 1 Abs. 1 Nr. 1 GrEStG'], ['Wo stehen die Befreiungen von der Grunderwerbsteuer?', '§ 3 GrEStG']],
      cards: [['Bemessungsgrundlage der Grunderwerbsteuer?', 'Die Gegenleistung, meist der Kaufpreis.'], ['Wer legt den Grunderwerbsteuersatz fest?', 'Die Länder; je nach Land 3,5 % bis 6,5 %.'], ['Wie berechnet sich die Grundsteuer nach dem Bundesmodell?', 'Grundsteuerwert × Steuermesszahl × Hebesatz.'], ['Grunderwerbsteuer ertragsteuerlich?', 'Anschaffungsnebenkosten des Grundstücks, keine sofort abziehbare Ausgabe.']] },
  };
  window.STB_PFAD = {
    RANKS: S.RANKS, EXTRA: S.EXTRA || {}, BOSS: { u6: S.BOSS.kst },
    ROADMAP: [
      { id: 'u1', n: 'Steuersystem und Verfahren', em: '🧭', goal: 'Kap. 1–2: Steuerbegriff, Steuerarten, Bescheid, Fristen, Verjährung.' },
      { id: 'u2', n: 'Einkommensteuer', em: '🧱', goal: 'Kap. 3.2: Steuerpflicht, Schema, Einkunftsarten, Gewinnermittlung, Abgeltungsteuer, Tarif.' },
      { id: 'u3', n: 'Gewinnermittlung und Beteiligungen', em: '📒', goal: 'Kap. 3.2: Betriebsvermögensvergleich, EÜR, Entnahmen, § 17, Verluste.' },
      { id: 'u6', n: 'Körperschaft- und Gewerbesteuer', em: '🏢', goal: 'Kap. 3.3–3.4: KSt-Pflicht, Einkommen, vGA, § 8b, Ausschüttung, GewSt, § 35.' },
      { id: 'u4', n: 'Substanz- und Verkehrsteuern', em: '🏠', goal: 'Kap. 4–5: Erbschaft- und Schenkungsteuer, Grundsteuer, Grunderwerbsteuer, Umsatzsteuer.' },
      { id: 'u5', n: 'Besteuerung von Unternehmen und Steuerplanung', em: '⚖️', goal: 'Kap. 6–7: Mitunternehmerschaft, Rechtsformvergleich, Grenz- und Durchschnittssteuersatz.' },
    ],
    LESSONS: {
      u1: pick(['e1', 'a1', 'a3', 'a5']),
      u2: pick(['e2', 'e3', 'e4', 'e5', 'e7', 'e8', 'e9', 'e10', 'e12']),
      u3: pick(['g1', 'g2', 'g6', 'g8', 'g10']),
      u6: pick(['k1', 'k2', 'k3', 'k5', 'k6', 'k9', 'k10']),
      u4: [...pick(['r1', 'r2', 'r3']), OWN.t3, ...pick(['u1', 'u2', 'u7', 'u9'])],
      u5: [...pick(['p1', 'p2', 'p3', 'p7']), OWN.t1, OWN.t2],
    },
    DRILLS: [
      { id: 'gmbh', t: 'Belastung der GmbH', em: '🏢', sub: 'KSt, Soli, GewSt, Ausschüttung', fx: 'GewSt = G · 3,5 % · H; KSt/Soli = G · 15,825 %; Abgeltung = (G − GewSt − KSt/Soli) · 26,375 %',
        gen: () => { const g = 50000 + 10000 * Math.floor(Math.random() * 16), h = [380, 400, 420, 450, 490][Math.floor(Math.random() * 5)];
          const gew = g * 0.035 * h / 100, k = g * 0.15825, aus = g - gew - k, ab = aus * 0.26375, sum = gew + k + ab;
          return { q: `GmbH, Gewinn vor Steuern ${g.toLocaleString('de-DE')} €, Hebesatz ${h} %, Vollausschüttung an einen privaten Alleingesellschafter. Gesamte Steuerbelastung in €?`, a: Math.round(sum * 100) / 100, tol: 2, unit: '€',
            steps: [`GewSt: ${g.toLocaleString('de-DE')} × 3,5 % × ${h} % = ${gew.toLocaleString('de-DE', { maximumFractionDigits: 2 })} €`, `KSt/Soli: × 15,825 % = ${k.toLocaleString('de-DE', { maximumFractionDigits: 2 })} €`, `Ausschüttung ${aus.toLocaleString('de-DE', { maximumFractionDigits: 2 })} € × 26,375 % = ${ab.toLocaleString('de-DE', { maximumFractionDigits: 2 })} €`, `Summe ${sum.toLocaleString('de-DE', { maximumFractionDigits: 2 })} € (${(sum / g * 100).toFixed(1).replace('.', ',')} %)`] }; } },
      { id: 'p35', t: 'Gewerbesteuer und § 35 beim Einzelunternehmer', em: '🧾', sub: 'Freibetrag, Messbetrag, Anrechnung', fx: 'Messbetrag = (G − 24.500) · 3,5 %; GewSt = Messbetrag · H; Anrechnung = min(4,0 · Messbetrag; GewSt)',
        gen: () => { const g = 40000 + 5000 * Math.floor(Math.random() * 25), h = [320, 360, 400, 440, 480][Math.floor(Math.random() * 5)];
          const mb = Math.floor((g - 24500) / 100) * 100 * 0.035, gew = mb * h / 100, an = Math.min(4 * mb, gew), rest = gew - an;
          return { q: `Einzelunternehmer, Gewerbeertrag ${g.toLocaleString('de-DE')} €, Hebesatz ${h} %. Wie viel Gewerbesteuer bleibt nach der Anrechnung nach § 35 wirtschaftlich übrig (in €)? (ESt reicht für die volle Anrechnung.)`, a: Math.round(rest * 100) / 100, tol: 1, unit: '€',
            steps: [`Messbetrag: (${g.toLocaleString('de-DE')} − 24.500, auf volle 100 € abgerundet) × 3,5 % = ${mb.toLocaleString('de-DE', { maximumFractionDigits: 2 })} €`, `GewSt: × ${h} % = ${gew.toLocaleString('de-DE', { maximumFractionDigits: 2 })} €`, `Anrechnung: min(4,0 × Messbetrag; GewSt) = ${an.toLocaleString('de-DE', { maximumFractionDigits: 2 })} €`, `Rest: ${rest.toLocaleString('de-DE', { maximumFractionDigits: 2 })} €${h <= 400 ? ' (bis 400 % voll neutralisiert)' : ''}`] }; } },
      { id: 'satz', t: 'Grenz- oder Durchschnittssteuersatz', em: '📈', sub: 'aus zwei Steuerbeträgen', fx: 'Durchschnitt = Steuer ÷ zvE; Grenze = ΔSteuer ÷ ΔzvE',
        gen: () => { const z = 30000 + 5000 * Math.floor(Math.random() * 15), s = Math.round(z * (0.12 + Math.random() * 0.14)), gs = [0.3, 0.33, 0.36, 0.4, 0.42][Math.floor(Math.random() * 5)], dz = 1000, ds = Math.round(dz * gs), grenze = Math.random() < 0.5;
          return grenze ? { q: `zvE ${z.toLocaleString('de-DE')} € → ESt ${s.toLocaleString('de-DE')} €; zvE ${(z + dz).toLocaleString('de-DE')} € → ESt ${(s + ds).toLocaleString('de-DE')} €. Grenzsteuersatz in %?`, a: Math.round(ds / dz * 1000) / 10, tol: 0.2, unit: '%', dec: 1, steps: [`(${(s + ds).toLocaleString('de-DE')} − ${s.toLocaleString('de-DE')}) ÷ ${dz.toLocaleString('de-DE')} = ${(ds / dz * 100).toFixed(1).replace('.', ',')} %`] }
            : { q: `zvE ${z.toLocaleString('de-DE')} €, ESt ${s.toLocaleString('de-DE')} €. Durchschnittssteuersatz in %?`, a: Math.round(s / z * 1000) / 10, tol: 0.2, unit: '%', dec: 1, steps: [`${s.toLocaleString('de-DE')} ÷ ${z.toLocaleString('de-DE')} = ${(s / z * 100).toFixed(1).replace('.', ',')} %`] }; } },
    ],
  };
})();
