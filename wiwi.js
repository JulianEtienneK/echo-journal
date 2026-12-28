/* Echo · WiWi hub: weekly study time (goal 2 h, StB-Pfad excluded), a free study timer for everything outside Echo
   (study letters, Moodle, exercises), and the module paths with exam countdowns.
   Storage 'echo-wiwi-free' = { days: {day: {sec, by: {nr: sec}}}, run: {start, nr} | null, updated }. */
'use strict';
const app = document.getElementById('app');
const F = Object.assign({ days: {}, run: null }, LS.get('echo-wiwi-free', {}));
const saveF = () => { F.updated = Date.now(); LS.set('echo-wiwi-free', F); };
const mmss = s => { const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, x = s % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(x).padStart(2, '0'); };
const hm = min => min >= 60 ? Math.floor(min / 60) + ' h' + (min % 60 ? ' ' + (min % 60) + ' min' : '') : min + ' min';
const MAX_RUN = 4 * 3600; // a forgotten timer stops counting after 4 hours
let sel = (F.run && F.run.nr) || LS.get('echo-wiwi-last', '31021');

function addTime(sec, nr, day = today()) {
  const d = F.days[day] || (F.days[day] = { sec: 0, by: {} });
  d.sec = (d.sec || 0) + sec; d.by = d.by || {}; d.by[nr] = (d.by[nr] || 0) + sec;
}
function stopRun() {
  if (!F.run) return 0;
  const sec = Math.min(MAX_RUN, Math.round((Date.now() - F.run.start) / 1000));
  addTime(sec, F.run.nr, dayKeyOf(F.run.start)); F.run = null; saveF();
  if (sec >= 60) { gainXP('wiwi-zeit', Math.round(sec / 60) * 2); }
  return sec;
}
const dayKeyOf = ts => { const d = new Date(ts); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

// Plan vs. actual (06.12.2026): the plan rises linearly from the start of exam prep to 100 % of the lessons on the exam date.
// Actual = lessons learned / lessons in the path. Totals as fallback until a path has been opened once.
const PLAN_START = '2026-12-01', TOTALS = { 31021: 21, 31071: 23, 55207: 30, 31681: 37 };
function planOf(m) {
  const P = LS.get('echo-wiwi-' + m.nr, null), meta = P && P.meta, total = (meta && meta.total) || TOTALS[m.nr] || 0, done = (meta && meta.done) || 0;
  const d = s => new Date(s + 'T12:00').getTime(), now = d(today());
  const soll = m.exam ? Math.max(0, Math.min(1, (now - d(PLAN_START)) / (d(m.exam) - d(PLAN_START)))) : null;
  const weeks = m.exam ? Math.max(0.1, (d(m.exam) - now) / (7 * 864e5)) : null;
  return { total, done, ist: total ? done / total : 0, soll, sollN: soll != null ? soll * total : null, perWeek: weeks ? Math.max(0, total - done) / weeks : null };
}
function planBar(ist, soll, col, h = 10) {
  return `<div style="position:relative;height:${h}px;border-radius:${h}px;background:var(--line);overflow:visible">
    <i style="position:absolute;left:0;top:0;bottom:0;width:${Math.min(100, ist * 100)}%;background:${col};border-radius:${h}px"></i>
    ${soll != null ? `<i title="Soll heute" style="position:absolute;top:-4px;bottom:-4px;left:calc(${Math.min(100, soll * 100)}% - 1px);width:2px;background:var(--ink,#fff);border-radius:2px"></i>` : ''}</div>`;
}
const diffTxt = (done, sollN) => { if (sollN == null) return 'Klausurtermin fehlt, nur Ist'; const x = done - sollN; return Math.abs(x) < 0.5 ? 'genau im Plan' : x > 0 ? `${Math.round(x)} Lektion${Math.round(x) === 1 ? '' : 'en'} voraus` : `${Math.round(-x)} Lektion${Math.round(-x) === 1 ? '' : 'en'} im Rückstand`; };
/* „Heute dran" (28.12.2026): Modul mit dem größten Rückstand; was heute schon 20 Minuten hatte, rückt nach hinten */
function heuteDran(rows) {
  const L = rows.filter(r => r.p.soll != null && r.p.done < r.p.total && r.m.exam >= today()).map(r => ({ ...r, gap: r.p.sollN - r.p.done, min: Math.round(WIWI.secMod(r.m.nr, today()) / 60) }));
  if (!L.length) return '';
  L.sort((a, b) => (a.min >= 20) - (b.min >= 20) || b.gap - a.gap || (a.m.exam < b.m.exam ? -1 : 1));
  const { m, p, min } = L[0];
  return `<a class="btn" href="${m.page}" style="text-decoration:none;color:inherit;justify-content:flex-start;text-align:left;border-left:4px solid ${m.col};padding:12px 14px"><span class="grow"><b>${min >= 20 ? 'Alle dran gewesen. Weiter mit' : 'Heute dran:'} ${m.nr}</b><br><span class="small muted" style="font-weight:500">${esc(m.t)} · ${diffTxt(p.done, p.sollN)}${min ? ` · heute ${min} min` : ''}</span></span><span aria-hidden="true">→</span></a>`;
}
function planCard() {
  const rows = WIWI.MODS.map(m => ({ m, p: planOf(m) }));
  const withExam = rows.filter(r => r.p.soll != null), T = withExam.reduce((a, r) => a + r.p.total, 0), D = withExam.reduce((a, r) => a + r.p.done, 0), SN = withExam.reduce((a, r) => a + r.p.sollN, 0);
  const pw = withExam.reduce((a, r) => a + r.p.perWeek, 0);
  return `<section class="card"><div class="row spread"><h3>Fortschritt nach Plan</h3><span class="small muted">Soll: 100 % zur Klausur</span></div>
    <div class="stack" style="gap:6px"><div class="row spread"><b>Alle Module mit Termin</b><span class="mono small">${D}/${T} · Ist ${Math.round(D / Math.max(1, T) * 100)} % · Soll ${Math.round(SN / Math.max(1, T) * 100)} %</span></div>
      ${planBar(D / Math.max(1, T), SN / Math.max(1, T), 'var(--calm)', 12)}
      <span class="small ${D >= SN - 0.5 ? '' : 'muted'}">${D - SN >= -0.5 ? '✓ ' : ''}${diffTxt(D, SN)} · nötig ab jetzt: ${pw.toFixed(1).replace('.', ',')} Lektionen pro Woche</span></div>
    ${heuteDran(rows)}
    ${rows.map(({ m, p }) => `<div class="stack" style="gap:4px;margin-top:6px"><div class="row spread"><span class="small"><i class="dot" style="background:${m.col}"></i> ${m.nr}</span><span class="mono small muted">${p.done}/${p.total}${p.soll != null ? ` · Soll ${Math.round(p.sollN)}` : ''}</span></div>
      ${planBar(p.ist, p.soll, m.col, 8)}<span class="small muted">${diffTxt(p.done, p.sollN)}${p.perWeek != null && p.done < p.total ? ` · ${p.perWeek.toFixed(1).replace('.', ',')}/Woche nötig` : ''}</span></div>`).join('')}
    <span class="small muted">Farbiger Balken = gelernte Lektionen, weißer Strich = wo du heute laut Plan wärst (linear vom ${PLAN_START.split('-').reverse().join('.')} bis zum Klausurtag). Probeklausuren und Wiederholung kommen obendrauf; wer früher fertig ist, hat mehr Zeit dafür.</span></section>`;
}
/* ---------- Wochen (28.12.2026): zurückblättern, vergleichen, Tage öffnen und korrigieren ---------- */
let back = 0, tagSel = null, UNDO = null;
const SRCS = () => [...WIWI.MODS.map(m => ({ nr: m.nr, col: m.col, label: m.nr })), { nr: 'sonst', col: '#8a948f', label: 'Sonstiges' }];
const kurz = d => new Date(d + 'T12:00').toLocaleDateString('de-DE', { day: 'numeric', month: 'short' });
const spanne = ds => kurz(ds[0]) + ' – ' + kurz(ds[6]);
// Index 0 = diese Woche, dann rückwärts bis zur ersten Woche mit Lernzeit
function wochen() {
  const all = [F.days, ...WIWI.MODS.map(m => (LS.get('echo-wiwi-' + m.nr, null) || {}).days || {})].flatMap(o => Object.keys(o).filter(d => /^\d{4}-\d\d-\d\d$/.test(d) && (o[d].sec || 0) >= 30)).sort(), first = all[0] || today(), out = [];
  for (let i = 0; i < 104; i++) { const ref = new Date(); ref.setHours(12, 0, 0, 0); ref.setDate(ref.getDate() - 7 * i); const days = WIWI.weekDays(ref); if (i && days[6] < first) break; out.push({ days, min: WIWI.weekMin(ref) }); }
  return out;
}
function vergleich(wo, i, goal) {
  const W = wo[i], alt = wo[i + 1], best = Math.max(0, ...wo.filter((x, j) => j !== i).map(x => x.min)), t = [];
  if (i === 0) {
    const rest = 7 - (new Date().getDay() + 6) % 7, fehlt = goal - W.min;
    if (fehlt > 0) t.push(`noch ${hm(fehlt)}${rest > 1 ? `, das sind ${Math.ceil(fehlt / rest)} min pro Tag` : ' heute'}`);
    if (alt) { const n = 8 - rest, bis = Math.round(alt.days.slice(0, n).reduce((a, d) => a + WIWI.secOn(d), 0) / 60); t.push(`letzte Woche zum gleichen Tag: ${hm(bis)}`); }
  } else if (alt) { const x = W.min - alt.min; t.push(x === 0 ? 'gleich viel wie in der Woche davor' : `${hm(Math.abs(x))} ${x > 0 ? 'mehr' : 'weniger'} als in der Woche davor`); }
  if (best >= 10) t.push(W.min > best ? '🏆 Bestwoche' : `Bestwoche: ${hm(best)}`);
  return t.length ? `<span class="small muted">${t.join(' · ')}</span>` : '';
}
function verlauf(wo, i, goal) {
  if (wo.length < 2) return '';
  const von = Math.max(0, Math.min(i - 4, wo.length - 10)), L = wo.slice(von, von + 10), mx = Math.max(goal, ...L.map(x => x.min)), H = 48;
  const voll = wo.slice(1), sch = Math.round(voll.reduce((a, x) => a + x.min, 0) / voll.length), ok = voll.filter(x => x.min >= goal).length;
  return `<div class="stack" style="gap:6px"><div class="row spread small"><b>Verlauf</b><span class="muted">Schnitt ${hm(sch)} · Ziel in ${ok} von ${voll.length} ${voll.length === 1 ? 'Woche' : 'Wochen'}</span></div>
    <div class="wks" style="grid-template-columns:repeat(${L.length},minmax(0,1fr))"><i class="zl" style="bottom:${18 + goal / mx * H}px"></i>${L.map((x, j) => { const k = von + j; return `<button data-act="week" data-v="${k}" aria-pressed="${k === i}" aria-label="Woche ${spanne(x.days)}: ${hm(x.min)}"><i style="height:${Math.max(3, x.min / mx * H)}px;background:${x.min >= goal ? 'var(--gold)' : 'var(--calm)'}"></i><span>${new Date(x.days[0] + 'T12:00').getDate()}.${+x.days[0].slice(5, 7)}.</span></button>`; }).reverse().join('')}</div></div>`;
}
function tagCard(days, SRC) {
  if (!tagSel || !days.includes(tagSel)) return '';
  const rows = SRC.map(x => { const frei = (((F.days[tagSel] || {}).by) || {})[x.nr] || 0; return { x, frei, pfad: Math.max(0, WIWI.secMod(x.nr, tagSel) - frei) }; }).filter(r => r.frei || r.pfad), m = s => (s < 60 ? '< 1 min' : hm(Math.round(s / 60)));
  return `<div class="tmr"><div class="row spread"><b>${new Date(tagSel + 'T12:00').toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })}</b><button class="link" data-act="day" data-v="${tagSel}" aria-label="Schließen">✕</button></div>
    ${rows.map(({ x, frei, pfad }) => `<div class="small row spread"><span class="grow"><i class="dot" style="background:${x.col}"></i>${x.label}: ${[pfad ? `${m(pfad)} im Pfad` : '', frei ? `${m(frei)} Uhr oder Nachtrag` : ''].filter(Boolean).join(', ')}</span>${frei ? `<button class="link" data-act="frei-weg" data-v="${x.nr}" aria-label="Uhr und Nachtrag bei ${x.label} löschen">löschen</button>` : ''}</div>`).join('') || '<span class="small muted">Nichts gelernt. Etwas vergessen? Unten bei „Zeit nachtragen“ eintragen.</span>'}
    ${UNDO && UNDO.day === tagSel ? `<button class="btn" data-act="undo">↩ Löschen rückgängig (${m(UNDO.sec)})</button>` : ''}</div>`;
}
function view() {
  const goal = WIWI.WEEK_GOAL_MIN, dn = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'], wo = wochen(), akt = Math.min(back, wo.length - 1), W = wo[akt], wk = W.min, days = W.days, jetzt = akt === 0;
  const SRC = SRCS();
  const per = days.map(d => SRC.map(x => Math.round(WIWI.secMod(x.nr, d) / 60))), tot = per.map(r => r.reduce((a, b) => a + b, 0)), mx = Math.max(30, ...tot);
  const wkBy = SRC.map((x, j) => per.reduce((a, r) => a + r[j], 0));
  const wkNow = WIWI.weekDays();
  const run = F.run, el = run ? Math.min(MAX_RUN, Math.round((Date.now() - run.start) / 1000)) : 0, rs = run && SRC.find(x => x.nr === run.nr);
  const modCard = m => {
    const P = LS.get('echo-wiwi-' + m.nr, null), meta = P && P.meta, dt = WIWI.daysTo(m.exam), wkm = Math.round(wkNow.reduce((a, d) => a + WIWI.secMod(m.nr, d), 0) / 60);
    return `<a class="card" href="${m.page}" style="text-decoration:none;color:inherit;border-left:4px solid ${m.col}"><div class="row"><span class="big">${m.em}</span><div class="stack grow" style="gap:0;min-width:0"><h3>${m.nr} ${esc(m.t)}</h3>
      <span class="small muted">${m.kind}${dt != null ? ` · Klausur in ${dt} Tagen` : ''}${wkm ? ` · ${wkm} min diese Woche` : ''}</span>
      <span class="small muted">${m.viaStb ? 'Vorerst über den ' + esc(m.viaStb) : meta ? `Lektion ${meta.done}/${meta.total} gelernt${meta.mp != null ? ' · Mastery ' + meta.mp + ' %' : ''}${meta.streak ? ' · 🔥 ' + meta.streak : ''}` : 'Pfad starten'}</span></div></div></a>`;
  };
  return `<div class="topbar"><a class="link" href="index.html#games">← Spiele</a></div>
  <header class="stack" style="gap:4px"><span class="eyebrow">FernUni Hagen · WS 2026/27</span><h1>🎓 WiWi</h1></header>
  <section class="card" style="border:2px solid ${wk >= goal ? 'var(--gold)' : 'var(--calm)'}">
    <div class="row spread"><button class="wnav" data-act="week" data-v="${akt + 1}" ${akt >= wo.length - 1 ? 'disabled' : ''} aria-label="Eine Woche zurück">‹</button>
      <div style="text-align:center"><h3>${jetzt ? 'Diese Woche' : akt === 1 ? 'Letzte Woche' : 'Vor ' + akt + ' Wochen'}</h3><span class="small muted">${spanne(days)}</span></div>
      <button class="wnav" data-act="week" data-v="${akt - 1}" ${jetzt ? 'disabled' : ''} aria-label="Eine Woche vor">›</button></div>
    <span class="mono" style="font-size:20px;font-weight:700">${hm(wk)} / ${hm(goal)}${wk >= goal ? ' ✓' : ''}</span>
    ${vergleich(wo, akt, goal)}
    <div class="bar"><i style="width:${Math.min(100, wk / goal * 100)}%"></i></div>
    <div class="days">${per.map((r, i) => `<button data-act="day" data-v="${days[i]}" ${days[i] > today() ? 'disabled' : ''} aria-pressed="${tagSel === days[i]}" aria-label="${dn[i]}: ${tot[i]} Minuten"><div class="stackbar" style="height:${Math.max(3, tot[i] / mx * 76)}px">${r.map((v, j) => v ? `<i style="flex:${v};background:${SRC[j].col}" title="${SRC[j].label}: ${v} min"></i>` : '').join('') || '<i style="flex:1;background:var(--line)"></i>'}</div><span class="${days[i] === today() ? 'heute' : ''}">${dn[i]}${tot[i] ? ' ' + tot[i] : ''}</span></button>`).join('')}</div>
    <div class="legend">${SRC.map((x, j) => wkBy[j] || x.nr !== 'sonst' ? `<span><i style="background:${x.col}"></i>${x.label} ${wkBy[j] ? hm(wkBy[j]) : '–'}</span>` : '').join('')}</div>
    ${tagCard(days, SRC)}
    ${verlauf(wo, akt, goal)}
    <div class="tmr ${run ? 'on' : ''}">
      ${run ? `<div class="row spread"><span><i class="dot" style="background:${rs ? rs.col : '#888'}"></i> <b>${esc(rs ? rs.label : run.nr)}</b> läuft</span><span class="timer" id="tm">${mmss(el)}</span></div>
        <button class="btn primary" data-act="stop">Stopp und speichern</button>`
      : `<span class="small muted">⏱ Außerhalb von Echo gelernt? Modul antippen.</span>
        <div class="chips">${SRC.map(x => `<button class="chip" data-act="start" data-v="${x.nr}"><i class="dot" style="background:${x.col}"></i>${x.label}</button>`).join('')}</div>`}
      <details><summary class="small muted">Zeit nachtragen</summary><div class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap"><input type="date" id="addday" value="${tagSel || today()}" max="${today()}" aria-label="Tag" style="flex:1 1 140px;width:auto"><select id="nr" aria-label="Modul" style="flex:1 1 110px;width:auto">${SRC.map(x => `<option value="${x.nr}" ${x.nr === sel ? 'selected' : ''}>${x.label}</option>`).join('')}</select><input type="number" id="addmin" min="1" max="600" placeholder="Min." style="max-width:90px"><button class="btn" data-act="add">Eintragen</button></div></details>
      <details><summary class="small muted">Wochenziel: ${hm(goal)}</summary><div class="chips" style="margin-top:8px">${[60, 120, 180, 240, 360, 480].map(m => `<button class="chip" data-act="ziel" data-v="${m}" aria-pressed="${goal === m}">${m / 60} h</button>`).join('')}</div></details>
    </div>
    <span class="small muted">Zählt Pfade und Timer zusammen. Der StB-Pfad zählt nicht dazu.</span></section>
  ${window.ZEIT ? ZEIT.podFeld(WIWI.MODS.map(m => ['wiwi-' + m.nr, m.nr + ' ' + m.t]), ZEIT.podLetztes()) : ''}
  ${planCard()}
  <h3 style="margin:8px 4px 0">Module</h3>
  ${WIWI.MODS.map(modCard).join('')}
  <details class="card"><summary>So lernst du hier</summary><div class="stack small" style="gap:6px;line-height:1.5;margin-top:8px">
    <span>Jedes Modul hat einen eigenen Pfad: Lektionen mit Vorab-Frage, Fall, eigenen Worten und Verknüpfung, Karten in wachsenden Abständen, Rechentrainer mit immer neuen Zahlen und Probeklausuren auf Zeit.</span>
    <span>Das Tempo richtet sich nach dem Klausurtermin: Bleibt bis zur Klausur zu wenig Zeit, kommen neue Lektionen täglich statt jeden zweiten Tag.</span>
    <span>Alle Lektionen geben doppelte XP.</span></div></details>`;
}
function render() { const auf = [...app.querySelectorAll('details')].map(d => d.open); app.innerHTML = view(); const n = app.querySelectorAll('details'); if (n.length === auf.length) n.forEach((d, i) => { d.open = auf[i]; }); }
addEventListener('podcast', render);
app.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b) return; const a = b.dataset.act;
  if (a === 'start') { if (F.run) stopRun(); sel = b.dataset.v; LS.set('echo-wiwi-last', sel); F.run = { start: Date.now(), nr: sel }; saveF(); render(); }
  if (a === 'stop') { const s = stopRun(); toast(`${hm(Math.round(s / 60))} gespeichert`); render(); }
  if (a === 'week') { back = Math.max(0, +b.dataset.v); tagSel = null; UNDO = null; render(); }
  if (a === 'day') { tagSel = tagSel === b.dataset.v ? null : b.dataset.v; render(); }
  if (a === 'ziel') { F.ziel = +b.dataset.v; saveF(); toast('Wochenziel: ' + hm(F.ziel)); render(); }
  if (a === 'frei-weg') { const d = F.days[tagSel], nr = b.dataset.v, sec = d.by[nr]; UNDO = { day: tagSel, nr, sec }; delete d.by[nr]; d.sec = Math.max(0, (d.sec || 0) - sec); saveF(); render(); }
  if (a === 'undo' && UNDO) { addTime(UNDO.sec, UNDO.nr, UNDO.day); UNDO = null; saveF(); render(); }
  if (a === 'add') { const m = Math.max(0, Math.min(600, parseInt(document.getElementById('addmin').value, 10) || 0)); if (!m) return; sel = document.getElementById('nr').value; const day = document.getElementById('addday').value || today(); if (day > today()) { toast('Der Tag liegt in der Zukunft'); return; } addTime(m * 60, sel, day); saveF(); gainXP('wiwi-zeit', m * 2); toast(`${hm(m)} eingetragen${day === today() ? '' : ' am ' + kurz(day)}`); render(); }
});
// Zweites Fenster offen: Stand von dort übernehmen, statt ihn beim nächsten Speichern zu überschreiben
addEventListener('storage', e => { if (e.key !== 'echo-wiwi-free') return; for (const k of Object.keys(F)) delete F[k]; Object.assign(F, { days: {}, run: null }, LS.get('echo-wiwi-free', {})); render(); });
setInterval(() => { if (!F.run) return; const el = document.getElementById('tm'); if (el) el.textContent = mmss(Math.min(MAX_RUN, Math.round((Date.now() - F.run.start) / 1000))); }, 1000);
render();
