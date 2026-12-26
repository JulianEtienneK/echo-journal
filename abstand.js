/* Echo · Abstand (25.12.2026, Julian: „hab nicht das Ziel, nach 180 d zu stoppen … Faktoren entsprechend Science je nach Leichtigkeit
   anpassen, bis 100 Jahre"). Gemeinsame Zeitplanung für alle Module mit Wiederholung: FSRS-4.5, dieselben Gewichte wie im
   Medizin-Atlas (med.js). Je Karte: S = Stabilität in Tagen (so lange, bis die Erinnerung auf 90 % gefallen ist),
   D = Schwierigkeit 1–10, L = letzte Antwort (ms). Der nächste Abstand ist S: Er wächst nach jeder richtigen Antwort um einen
   Faktor, der von D, S und davon abhängt, wie viel schon verblasst war. Keine feste Leiter, keine Obergrenze außer 100 Jahren.
   Noten g: 1 nicht gewusst · 2 mit Mühe/teilweise · 3 gewusst · 4 leicht. */
(function () {
  'use strict';
  const W = [0.4872, 1.4003, 3.7145, 13.8206, 5.1618, 1.2298, 0.8975, 0.031, 1.6474, 0.1367, 1.0461, 2.1072, 0.0793, 0.3246, 1.587, 0.2272, 2.8755];
  const F = 19 / 81, DAY = 864e5, MAX = 36500, cd = x => Math.max(1, Math.min(10, x));
  const tage = S => Math.max(1, Math.min(MAX, Math.round(S)));
  const erinnert = (t, S) => Math.pow(1 + F * t / S, -0.5);
  /* Karte aus der alten Leiter: alt = bisheriger Abstand in Tagen, wird zur Startstabilität. Der Lernstand bleibt. */
  function uebernehmen(c, o) {
    if (c.S || !(o.alt > 0)) return;
    c.S = o.alt; c.D = cd(W[4] + Math.min(3, (o.fehler || 0) * .7)); c.L = Math.min(o.jetzt, (o.faellig || o.jetzt) - o.alt * DAY);
  }
  /* 26.12.2026: Es zählt, ob eine Nacht dazwischen lag, nicht ob 12 Stunden um sind (so rechnet auch FSRS in Anki, dort Tageswechsel
     4 Uhr, hier 3 Uhr). Vorher brachte eine Abendkarte in der Runde um 3 Uhr morgens keinen Zuwachs. */
  const lerntag = ms => { const d = new Date(ms - 3 * 36e5); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY); };
  const vergangen = (L, jetzt) => { const n = lerntag(jetzt) - lerntag(L); return n < 1 ? 0 : Math.max(1, (jetzt - L) / DAY); };
  /* Termin in n Tagen, ab Tagesbeginn: sonst wäre eine abends gelernte Karte erst am Abend wieder fällig */
  const termin = (n, jetzt = Date.now()) => { const d = new Date(jetzt - 3 * 36e5); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + n); return d.getTime(); };
  /* Antwort verbuchen; gibt die Tage bis zur nächsten Abfrage zurück. o = { alt, faellig (ms), fehler, frueher (teilweise → halber Abstand) } */
  function note(c, g, o) {
    o = Object.assign({ jetzt: Date.now() }, o); uebernehmen(c, o);
    if (!c.S) { c.D = cd(W[4] - (g - 3) * W[5]); c.S = W[g - 1]; }
    else {
      const t = vergangen(c.L || o.jetzt, o.jetzt), S = c.S, D = c.D;
      if (t < .5) { if (g === 1) c.S = Math.min(S, W[0] * 2); c.D = cd(D - W[6] * (g - 3) * .3); } // am selben Tag: kein Zuwachs
      else {
        const R = erinnert(t, S);
        if (g === 1) c.S = Math.min(S, W[11] * Math.pow(D, -W[12]) * (Math.pow(S + 1, W[13]) - 1) * Math.exp(W[14] * (1 - R)));
        else c.S = S * (1 + Math.exp(W[8]) * (11 - D) * Math.pow(S, -W[9]) * (Math.exp(W[10] * (1 - R)) - 1) * (g === 2 ? W[15] : 1) * (g === 4 ? W[16] : 1));
        c.D = cd(W[7] * W[4] + (1 - W[7]) * (D - W[6] * (g - 3)));
      }
    }
    c.S = Math.max(.1, Math.min(MAX, c.S)); c.L = o.jetzt;
    if (g === 1) return 1;
    const d = tage(g === 2 && o.frueher ? c.S / 2 : c.S);
    return d < 5 || o.genau ? d : Math.max(4, Math.min(MAX, Math.round(d * (.95 + Math.random() * .1)))); // leicht streuen, sonst kommen Karten in Klumpen
  }
  const vorschau = (c, g, o) => note(Object.assign({}, c), g, Object.assign({ genau: 1 }, o));
  const text = d => d <= 1 ? 'morgen' : d < 31 ? d + ' Tage' : d < 365 ? (d < 45 ? '1 Monat' : Math.round(d / 30.4) + ' Monate') : d < 548 ? '1 Jahr' : (d < 3650 ? (d / 365).toFixed(1).replace('.', ',').replace(',0', '') : Math.round(d / 365)) + ' Jahre';
  /* 26.12.2026, Julian: „geh systematisch durch die App und fix die Repetition-Styles, so wie bei StB". Eine Knopfreihe für alle Module:
     Nicht · Mit Mühe · Gewusst · Leicht, darunter jeweils, wann die Karte wiederkommt.
     o = { attr(g): Attribute, wann(g): Text oder leer, haupt: hervorgehobene Note, erst: Beschriftung von 1, cls/pc: Klassen, id: am hervorgehobenen, nur: Noten } */
  const NAMEN = ['', 'Nicht', 'Mit Mühe', 'Gewusst', 'Leicht'];
  function knoepfe(o) {
    const h = o.haupt || 3, gs = o.nur || [1, 2, 3, 4];
    return `<div class="ab4" style="--n:${gs.length}">${gs.map(g => { const w = o.wann && o.wann(g); return `<button type="button" class="${o.cls || 'btn'}${g === h ? ' ' + (o.pc || 'primary') : ''}" ${o.attr(g)}${g === h && o.id ? ` id="${o.id}"` : ''}>${g === 1 && o.erst || NAMEN[g]}${w ? `<small>${w}</small>` : ''}</button>`; }).join('')}</div>`;
  }
  { const st = document.createElement('style'); st.textContent = '.ab4{display:grid;grid-template-columns:repeat(var(--n,4),minmax(0,1fr));gap:6px}.ab4>button{display:grid;gap:1px;justify-items:center;align-content:center;min-width:0;min-height:54px;padding:9px 2px;font-size:14px;line-height:1.2;white-space:normal;text-align:center}.ab4 small{font-size:12px;font-weight:500;opacity:.8}'; document.head.appendChild(st); }
  /* Selbst geprüfte Fragen (Auswahl, Tippen): erst zählt „Gewusst"; wer danach eine andere Note wählt, setzt auf den Stand davor zurück */
  const zurueck = (c, snap) => { for (const k of Object.keys(c)) delete c[k]; return Object.assign(c, JSON.parse(snap)); };
  /* Stufe 0–6 für die Anzeigen, entspricht den Sprossen der früheren Leiter 1·3·7·16·35·90·180 */
  const stufe = S => [2.5, 6, 14, 30, 80, 170].filter(x => (S || 0) >= x).length;
  const LEITER = [1, 3, 7, 16, 35, 90, 180];
  const ms = d => typeof d === 'number' ? d : d ? new Date(d + 'T12:00').getTime() : 0;
  /* Kurzform für Karten { b, due, n, lapses }: alter Stand aus b */
  const alt = (c, leiter) => ({ alt: c.S || !(c.n > 0) ? 0 : (leiter || LEITER)[Math.min(c.b || 0, (leiter || LEITER).length - 1)], faellig: ms(c.due != null ? c.due : c.d), fehler: c.lapses || c.w || 0 });
  /* 26.12.2026: Die Tagesrunde (runde.js) öffnet Modulseiten unsichtbar im Rahmen, um deren Karten zu lesen und zu bewerten.
     Dort laufen dann weder Eule noch Zeitzählung oder Nutzungshaken. */
  try { window.IN_RUNDE = !!(window.frameElement && window.frameElement.dataset.runde); } catch { window.IN_RUNDE = false; }
  window.ABSTAND = { erinnert, vergangen, termin, note, vorschau, knoepfe, zurueck, text, stufe, tage, alt, LEITER, MAX };
})();
