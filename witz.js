/* Echo · 5 Minuten Sprechen & Witz (abends). Eine kurze Übung pro Abend, laut gesprochen, im Wechsel:
   Impro ("Ja, und"), Rückfragen, Geschichte mit Wendung, Übertreiben, Dreierregel, Meinung in 30 s, Gruppen-Einstieg.
   Idee dahinter: Gesprächs- und Humorfertigkeiten wachsen durch kurzes, häufiges Üben mit Rückmeldung (Impro-Training,
   Humor-Training nach McGhee). Bewusst spielerisch und schnell, nicht analytisch.
   Kosten: Übung, Timer und Prompts sind offline und kostenlos. Rückmeldung entweder gratis im Claude-Chat
   (Prompt kopieren) oder optional ein kurzer KI-Aufruf in Echo mit dem schnellen Modell.
   Storage 'echo-witz' = { days: { 'YYYY-MM-DD': { ex, text, fb } } } */
'use strict';
const KEY = 'echo-witz';
const W = Object.assign({ days: {} }, LS.get(KEY, {}) || {});
const save = () => { W.updated = Date.now(); LS.set(KEY, W); };
const app = document.getElementById('app');
const pick = (arr, seed) => arr[Math.abs(seed) % arr.length];
const doy = () => { const d = new Date(); return Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5); };

const PREM = ['Dein Kühlschrank hat angefangen, dir Ratschläge zu geben.', 'Mannheim führt eine Pflicht ein: Jeder muss beim Bäcker ein Gedicht aufsagen.', 'Du wachst auf und alle Menschen sprechen nur noch in Fragen.', 'Dein Laptop hat gekündigt und eine Abschiedsmail geschrieben.', 'Auf dem Weihnachtsmarkt verkauft jemand Glühwein, der glücklich macht, aber nur dienstags.', 'Eine Studie zeigt: Wer Socken falsch herum trägt, lernt schneller Spanisch.', 'Deine Pflanze ist beleidigt, weil du sie seit Tagen nicht gelobt hast.', 'Der Zug hat Verspätung, weil der Lokführer erst noch meditieren muss.'];
const AUSSAGEN = ['Ich habe letzte Woche mit Bouldern angefangen.', 'Ich ziehe nächstes Jahr nach Portugal.', 'Ich habe am Wochenende meine Wohnung komplett umgestellt.', 'Ich koche seit einem Monat jeden Tag vegan.', 'Ich war gestern auf meinem ersten Poetry Slam.', 'Ich habe meinen Job gekündigt, ohne einen neuen zu haben.', 'Ich lerne gerade Saxophon.'];
const THEMEN = ['Montage', 'Arztpraxen', 'Weihnachtsmärkte', 'WG-Küchen', 'Gruppenarbeit an der Uni', 'Deutsche Bahn', 'Fitnessstudios im Januar', 'Familienfeiern', 'Kaffeemaschinen im Büro', 'Bewerbungsgespräche'];
const MEINUNG = ['Gehört Ananas auf Pizza?', 'Ist früh aufstehen überbewertet?', 'Sollte man Geschenke lieber selbst aussuchen lassen?', 'Sind Sprachnachrichten eine Zumutung?', 'Ist Smalltalk sinnlos?', 'Lieber Berge oder Meer?', 'Sollte es eine Vier-Tage-Woche geben?'];
const RUNDE = ['den letzten Urlaub', 'eine Serie, die alle gerade schauen', 'Weihnachtspläne', 'das schlechteste Essen, das sie je hatten', 'peinliche Momente in der Schule', 'Pläne fürs Wochenende'];

const EX = [
  { id: 'jaund', em: '🎭', t: 'Ja, und …', s: 60, how: 'Sprich 60 Sekunden lang über diese Situation. Jeder Satz beginnt mit „Ja, und …“ und baut auf dem vorigen auf. Nichts ablehnen, nichts erklären, einfach weiterspinnen.', item: s => pick(PREM, s), crit: 'Hat er Angebote angenommen und weitergebaut? Gab es eine überraschende Wendung? Wurde es absurd genug?' },
  { id: 'rueck', em: '❓', t: 'Drei Rückfragen', s: 60, how: 'Jemand sagt dir den Satz unten. Stell drei Rückfragen, die echtes Interesse zeigen und das Gespräch vertiefen (keine Ja/Nein-Fragen). Danach ein Satz, der eine Brücke zu dir schlägt.', item: s => pick(AUSSAGEN, s), crit: 'Sind die Fragen offen, konkret und neugierig? Gehen sie in die Tiefe statt in die Breite? Ist die Brücke zu ihm natürlich?' },
  { id: 'story', em: '📖', t: 'Geschichte mit Wendung', s: 90, how: 'Erzähl in 60 bis 90 Sekunden etwas von heute oder dieser Woche: kurzer Anfang, ein Problem oder eine Überraschung, eine Wendung, ein Schlusssatz mit Pointe oder Erkenntnis. Lieber klein und konkret als groß.', item: () => 'Etwas von heute: ein Gespräch, ein Moment unterwegs, etwas, das schiefging', crit: 'Ist der Einstieg schnell? Gibt es konkrete Details? Sitzt der Schlusssatz? Was war überflüssig?' },
  { id: 'ueber', em: '🔍', t: 'Übertreiben', s: 60, how: 'Nimm eine kleine Alltagsbeobachtung zum Thema unten (oder etwas, das dich heute genervt hat) und übertreib sie in drei Stufen, jede absurder als die vorige.', item: s => pick(THEMEN, s), crit: 'Ist die Beobachtung wiedererkennbar? Steigert sich die Übertreibung klar? Ist die letzte Stufe die stärkste?' },
  { id: 'drei', em: '3️⃣', t: 'Dreierregel', s: 45, how: 'Bilde drei Aufzählungen zum Thema unten: zwei normale Punkte und ein dritter, der überraschend bricht. Beispiel: „Ein gutes Bewerbungsgespräch braucht Vorbereitung, saubere Schuhe und eine Mutter, die vor der Tür wartet.“', item: s => pick(THEMEN, s + 3), crit: 'Etablieren die ersten zwei ein Muster? Bricht der dritte es klar und kurz? Ist das Timing knapp genug?' },
  { id: 'meinung', em: '💬', t: 'Meinung in 30 Sekunden', s: 30, how: 'Bezieh in 30 Sekunden klar Stellung: Haltung in einem Satz, ein Grund, ein konkretes Beispiel, gern mit einem Augenzwinkern. So steigt man in Gruppengespräche ein.', item: s => pick(MEINUNG, s), crit: 'Ist die Haltung im ersten Satz klar? Ist das Beispiel konkret? Gibt es eine Prise Humor oder Persönlichkeit?' },
  { id: 'gruppe', em: '👥', t: 'Gruppen-Einstieg', s: 60, how: 'Stell dir vor, vier Leute reden über das Thema unten und du willst einsteigen. Sprich drei verschiedene Einstiege: eine anknüpfende Frage, eine kurze eigene Mini-Geschichte (2 Sätze) und eine Bemerkung, die an etwas Gesagtes anknüpft.', item: s => pick(RUNDE, s), crit: 'Sind die Einstiege kurz genug für eine laufende Runde? Knüpfen sie an statt das Thema zu wechseln? Würde die Gruppe darauf reagieren?' }
];
const exToday = () => { const n = doy(); return { ex: EX[n % EX.length], item: EX[n % EX.length].item(n * 7 + 3) }; };

let T = null, LEFT = 0, REC = null, DRAFT = (W.days[today()] || {}).text || '';
const fmt = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
function streak() { let n = 0; const d = new Date(); if (!W.days[today()]) d.setDate(d.getDate() - 1); while (W.days[dk(d)]) { n++; d.setDate(d.getDate() - 1); } return n; }

function promptFor(ex, item, text) {
  return `Du bist mein Sparringspartner für Gesprächs- und Humortraining. Ich (23, eher still in Gruppen, will lockerer, schlagfertiger und humorvoller werden) mache jeden Abend eine 5-Minuten-Übung.

Heutige Übung: ${ex.t}
Anleitung: ${ex.how}
Vorgabe: ${item}
${text ? `\nMeine Antwort (gesprochen, per Spracherkennung, Erkennungsfehler ignorieren):\n${text}\n` : '\nIch schreibe dir gleich meine Antwort.\n'}
Gib mir danach kurzes, ehrliches Feedback auf Deutsch, höchstens 6 Zeilen:
1. Was hat funktioniert (konkret, ein Punkt)
2. Was am meisten bringen würde (ein Punkt, mit Beispiel, wie es besser klingt)
3. Eine stärkere Version eines meiner Sätze
Bewertungsmaßstab: ${ex.crit}
Danach eine Mini-Variante der Übung, die ich direkt noch einmal machen kann. Keine Lobhudelei, kein Analysieren von Humortheorie.`;
}

function render() {
  const { ex, item } = exToday(), d = W.days[today()], st = streak();
  const last = Object.keys(W.days).sort().reverse().slice(0, 7);
  app.innerHTML = `<div class="topbar"><a class="link" href="index.html">← Echo</a><span class="small muted">${st ? '🔥 ' + st + (st === 1 ? ' Abend' : ' Abende') : ''}</span></div>
  <div class="stack"><span class="eyebrow">Abends · 5 Minuten</span><h1>🎭 Sprechen & Witz</h1><p class="muted">Eine kurze Übung, laut gesprochen. Spielen, nicht analysieren.</p></div>
  <section class="card"><div class="row spread"><span class="eyebrow">${ex.em} ${esc(ex.t)} · ${ex.s} s</span>${d ? '<span class="xp">✓ heute</span>' : ''}</div>
    <p style="margin:6px 0">${esc(ex.how)}</p><div class="ans"><b>${esc(item)}</b></div></section>
  <section class="card"><div class="row spread"><b>Timer 5 Minuten</b><span class="mono" id="wt">${fmt(LEFT || 300)}</span></div>
    <div class="row" style="gap:8px"><button class="btn ${T ? '' : 'primary'} grow" data-act="timer">${T ? 'Pause' : LEFT ? 'Weiter' : '▶ Start'}</button><button class="btn" data-act="rec">${REC ? '■ Stopp' : '🎙 Mitschreiben'}</button></div>
    <textarea id="wtx" rows="4" placeholder="Optional: Antwort tippen oder mitschreiben lassen, für das Feedback">${esc(DRAFT)}</textarea></section>
  <section class="card"><span class="eyebrow">Feedback</span>
    <button class="btn primary" data-act="copy">📋 Prompt für Claude kopieren (kostenlos)</button>
    <span class="small muted">Im Claude-Chat einfügen. Hast du oben deine Antwort stehen, ist sie im Prompt schon drin.</span>
    ${hasAI() ? `<button class="btn" data-act="ai">⚡ Kurzes Feedback hier (KI, unter 1 Cent)</button>` : ''}
    ${d && d.fb ? `<div class="ans small" style="white-space:pre-wrap">${esc(d.fb)}</div>` : ''}
    <div id="fbBusy"></div></section>
  <button class="btn ${d ? '' : 'primary'} big" data-act="done">${d ? '✓ Erledigt' : '✓ Übung gemacht'}</button>
  ${last.length ? `<details class="card"><summary>Letzte Abende</summary><div class="stack" style="gap:6px">${last.map(k => { const x = W.days[k], e = EX.find(y => y.id === x.ex) || EX[0]; return `<div class="small">${k.slice(8, 10)}.${k.slice(5, 7)}. · ${e.em} ${esc(e.t)}${x.text ? ' · ' + esc(x.text.slice(0, 80)) + (x.text.length > 80 ? '…' : '') : ''}</div>`; }).join('')}</div></details>` : ''}`;
}
function mark(extra) { const { ex } = exToday(), t = DRAFT; const d = W.days[today()] || {}; W.days[today()] = Object.assign(d, { ex: ex.id, text: t.trim().slice(0, 3000) }, extra || {}); save(); }

document.addEventListener('click', async e => {
  const b = e.target.closest('[data-act]'); if (!b) return; const a = b.dataset.act;
  if (a === 'timer') {
    if (T) { clearInterval(T); T = null; render(); return; }
    if (!LEFT) LEFT = 300;
    T = setInterval(() => { LEFT--; const el = document.getElementById('wt'); if (el) el.textContent = fmt(LEFT); if (LEFT <= 0) { clearInterval(T); T = null; LEFT = 0; toast('5 Minuten um. Schön gemacht.'); render(); } }, 1000); render(); return;
  }
  if (a === 'rec') {
    if (REC) { REC.stop(); REC = null; render(); return; }
    REC = dictate('de-DE', txt => { DRAFT = (DRAFT ? DRAFT + ' ' : '') + txt; const el = document.getElementById('wtx'); if (el) el.value = DRAFT; }, () => { REC = null; render(); });
    if (REC) render(); return;
  }
  if (a === 'copy') {
    const { ex, item } = exToday(), t = DRAFT.trim(), p = promptFor(ex, item, t);
    try { await navigator.clipboard.writeText(p); toast('Kopiert. Jetzt im Claude-Chat einfügen.'); }
    catch { const ta = document.getElementById('wtx'); ta.value = p; ta.select(); toast('Kopieren ging nicht. Der Prompt steht markiert im Feld, bitte selbst kopieren.'); }
    return;
  }
  if (a === 'ai') {
    const { ex, item } = exToday(), t = DRAFT.trim();
    if (!t) { toast('Erst deine Antwort oben eintippen oder mitschreiben'); return; }
    const busy = document.getElementById('fbBusy'); busy.innerHTML = '<span class="small muted">Feedback kommt …</span>';
    try { const fb = await askAI('Du bist ein knapper, ehrlicher Sparringspartner für Gesprächs- und Humortraining. Antworte auf Deutsch, höchstens 6 Zeilen, ohne Lobhudelei.', [{ role: 'user', content: promptFor(ex, item, t) }], 450); mark({ fb }); render(); }
    catch (err) { busy.innerHTML = `<span class="small muted">Ging nicht: ${esc(err.message || err)}</span>`; }
    return;
  }
  if (a === 'done') { const first = !W.days[today()]; mark(); if (first) { gainXP('witz', 15); toast('🎭 Erledigt · +15 XP'); } render(); return; }
});
document.addEventListener('input', e => { if (e.target.id === 'wtx' && !/^Du bist mein Sparringspartner/.test(e.target.value)) DRAFT = e.target.value; });
render();
