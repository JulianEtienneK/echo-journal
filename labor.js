/* Echo · Laborgrundlagen — 10 Minuten am Morgen, ab 19.12.2026 (Tagesziel am 24.12.2026 von 30 auf 10 gesenkt).
   Ablauf je Thema: Hintergrund lesen, Fragen frei beantworten, Karten wandern in die Eule,
   eine Frage fürs Labor notieren.
   22.12.2026: freies Tempo. Du wählst das Thema selbst und machst so viele am Tag, wie du willst;
   oben steht ein Vorschlag (am längsten nicht dran, Stufen der Reihe nach). Eine Lernuhr zählt die Minuten. */
'use strict';
const KEY = 'echo-labor';
const C = Object.assign({ t: {}, asks: [], days: {}, log: {}, sec: {} }, LS.get(KEY, {}) || {});
const save = () => { C.updated = Date.now(); LS.set(KEY, C); };
const app = document.getElementById('app');
const D = window.LABOR || { weeks: [], topics: [] };
const TBY = {}; for (const x of D.topics) TBY[x.id] = x;

function curWeek() {
  const td = today();
  return D.weeks.find(w => td >= w[1] && td <= w[2]) || D.weeks.find(w => td < w[1]) || null;
}
/* suggestion only, never a lock: least often done, longest ago, stages in order */
function suggested() {
  const st = id => C.t[id] || { n: 0, last: '' };
  const pool = D.topics.slice().sort((a, b) => (st(a.id).n - st(b.id).n) || (st(a.id).last < st(b.id).last ? -1 : 1) || (a.s - b.s));
  return pool[0] || D.topics[0];
}
const STAGE = { 1: 'Grundlagen', 2: 'Methoden', 3: 'Projekt und Praxis' };
const doneToday = () => D.topics.filter(x => done(x.id)).length;

/* learning clock (22.12.2026), same rules as in the StB-Pfad: runs while the page is visible, pauses after 3 minutes without input,
   stops once the topic is finished. Seconds per day in C.sec; reloading the page continues today's total. */
const DAYMIN = 10; // 24.12.2026, Julian: Tagesziel von 30 auf 10 Minuten
let CLK = null, lastInput = Date.now();
['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach(ev => addEventListener(ev, () => { lastInput = Date.now(); }, { passive: true }));
const secToday = () => C.sec[today()] || 0;
const mmss = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
function clock(on) {
  if (!on) { if (CLK) { clearInterval(CLK.iv); CLK.el.remove(); CLK = null; save(); toast('Heute ' + mmss(secToday()) + ' gelernt'); } return; }
  if (CLK) return;
  const el = document.createElement('div'); el.id = 'clk';
  el.style.cssText = 'position:fixed;bottom:calc(12px + env(safe-area-inset-bottom));left:12px;z-index:50;background:var(--surface);border:2px solid var(--calm);border-radius:99px;padding:6px 12px;font:600 14px var(--f-mono);box-shadow:0 4px 16px rgba(0,0,0,.15)';
  document.body.appendChild(el);
  const draw = pause => { const s = secToday(); el.innerHTML = `${pause ? '⏸' : '⏱'} ${mmss(s)} <span style="color:var(--muted);font-weight:500">/ ${DAYMIN} min</span>`; el.style.borderColor = s >= DAYMIN * 60 ? 'var(--gold)' : 'var(--calm)'; };
  CLK = { el, iv: setInterval(() => {
    const pause = document.visibilityState !== 'visible' || Date.now() - lastInput > 180000;
    if (!pause) { const s = C.sec[today()] = secToday() + 1; if (s % 15 === 0) save(); if (s === DAYMIN * 60) toast(`🎯 ${DAYMIN} Minuten geschafft`); }
    draw(pause);
  }, 1000) };
  draw(false);
}
addEventListener('pagehide', () => { if (CLK) save(); });

let CUR = null, STEP = 0, SHOW = {}, ANS = {}, ASK = '';

/* ---------- Wiederholung (25.12.2026, Julian: „auch Kalundborg und Kardio"): Karten und Fragen jedes bearbeiteten Themas,
   Abstände aus abstand.js, nach oben offen. C.w['thema:c0' | 'thema:q0'] = { S, D, L, due, n, lapses } ---------- */
C.w = C.w || {};
const plusTage = n => { const d = new Date(today() + 'T12:00:00'); d.setDate(d.getDate() + n); return dk(d); };
const wKarte = k => { const [id, x] = k.split(':'), t = TBY[id]; if (!t) return null; const r = (x[0] === 'c' ? t.cards : t.q)[+x.slice(1)]; return r ? { t, q: r[0], a: r[1] } : null; };
const wFaellig = () => Object.keys(C.w).filter(k => C.w[k].due <= today() && wKarte(k)).sort((a, b) => C.w[a].due < C.w[b].due ? -1 : 1);
function wNote(k, g) { const c = C.w[k] || (C.w[k] = { n: 0, lapses: 0 }); if (c.x) return; c.n++; if (g === 1) c.lapses++; c.due = plusTage(ABSTAND.note(c, g, { frueher: 1 }));
  if (window.EULE && g < 4 && (g < 3 || c.S < 45)) { const w = wKarte(k); if (w) EULE.push({ src: 'labor', ctx: 'Labor · ' + w.t.t, q: w.q, a: w.a, ref: k }); } }
{ let i = 0; for (const x of D.topics) if ((C.t[x.id] || {}).n) x.cards.forEach((_, j) => { const k = x.id + ':c' + j; if (!C.w[k]) C.w[k] = { n: 0, lapses: 0, due: plusTage(Math.floor(i++ / 8)) }; }); }
let WH = null; // laufende Wiederholung { q, i, show, ok }
function wBox() {
  const n = wFaellig().length, g = Object.keys(C.w).length; if (!g) return '';
  return `<section class="card"><div class="row spread"><b>🔁 Wiederholen</b><span class="small muted">${g} Karten im Umlauf</span></div>
    ${n ? `<button class="btn primary" data-act="wh">${n} ${n === 1 ? 'Karte' : 'Karten'} fällig</button>` : `<span class="small muted">Heute nichts fällig. Die nächste kommt ${(d => d === plusTage(1) ? 'morgen' : 'am ' + d.split('-').reverse().join('.'))(Object.values(C.w).map(c => c.due).sort()[0])}.</span>`}</section>`;
}
function wView() {
  const k = WH.q[WH.i], w = k && wKarte(k);
  if (!w) return `${head(1)}<section class="card" style="text-align:center"><span style="font-size:36px">🔁</span><h2>${WH.ok} von ${WH.n} gewusst</h2><button class="btn primary" data-act="list">Zu den Themen</button></section>`;
  const c = C.w[k], wieder = WH.i >= WH.n;
  return `${head(1)}<section class="card"><div class="row spread"><span class="eyebrow">${w.t.em} ${esc(w.t.t)}</span><span class="small muted">${wieder ? 'nochmal' : (WH.i + 1) + '/' + WH.n}</span></div>
    <p style="margin:6px 0;font-size:18px"><b>${esc(KARTE.q(w.q, w.a))}</b></p>
    ${WH.show ? `<div class="ans">${esc(KARTE.a(w.q, w.a))}</div>${KARTE.btn({ del: k, q: KARTE.q(w.q, w.a), q0: w.q, a: w.a, ctx: w.t.t, shown: true })}<div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px">${[['Nicht', 1], ['Teilweise', 2], ['Gewusst', 3], ['Leicht', 4]].map(([l, g]) => `<button class="btn${g === 3 ? ' primary' : ''}" style="display:grid;gap:1px;justify-items:center;padding:9px 2px;font-size:14px;line-height:1.2" data-act="whg" data-v="${g}">${l}${wieder ? '' : `<small style="font-size:11.5px;font-weight:500;opacity:.75">${ABSTAND.text(ABSTAND.vorschau(c, g, { frueher: 1 }))}</small>`}</button>`).join('')}</div>`
      : '<span class="small muted">Erst selbst antworten.</span><button class="btn primary" data-act="whs">Antwort zeigen</button>'}</section>`;
}
const done = id => (C.t[id] || {}).last === today();

function finish(topic, score) {
  const s = C.t[topic.id] || (C.t[topic.id] = { n: 0, score: 0 });
  s.n++; s.last = today(); C.log = C.log || {}; C.log[today()] = true; s.score = score;
  topic.cards.forEach(([q, a], j) => { const k = topic.id + ':c' + j; if (window.EULE && !(C.w[k] || {}).x) EULE.push({ src: 'labor', ctx: 'Labor · ' + topic.t, q, a, ref: k }); });
  topic.cards.forEach((_, j) => { const k = topic.id + ':c' + j; if (!C.w[k]) C.w[k] = { n: 0, lapses: 0, due: plusTage(1) }; });
  topic.q.forEach((_, i) => { const g = ANS['g' + i]; if (g === 0 || g === 1) wNote(topic.id + ':q' + i, g ? 3 : 1); });
  save();
}

function head(inner) {
  const w = curWeek(), n = Object.values(C.t).filter(x => x.n).length;
  return `<div class="topbar">${inner ? '<button class="link" data-act="list">← Themen</button>' : '<a class="link" href="index.html">← Echo</a>'}<span class="small muted">${n}/${D.topics.length} Themen</span></div>
  ${inner ? '' : `<div class="stack"><span class="eyebrow">Dein Tempo · Vorschlag 10 Minuten</span><h1>🫀 Kardiologie-Vorbereitung</h1>
  ${w ? `<p class="muted">KW ${w[0]} · ${esc(w[3])}<br><span class="small">${esc(w[4])}</span></p>` : '<p class="muted">Makrophagen, Efferocytose und die Methoden drumherum. Wähle selbst, wie weit du heute kommst.</p>'}</div>`}`;
}

/* ---------- Themenliste: alles offen, nichts gesperrt ---------- */
function list() {
  const sug = suggested(), dt = doneToday();
  const row = x => { const st = C.t[x.id] || { n: 0 }, hot = done(x.id);
    return `<button class="card" data-act="go" data-v="${x.id}" style="text-align:left;padding:12px 14px;${x.id === sug.id && !hot ? 'border:2px solid var(--calm)' : ''}">
      <div class="row spread" style="gap:10px"><span><b>${x.em} ${esc(x.t)}</b>${x.id === sug.id && !hot ? ' <span class="small" style="color:var(--calm)">· Vorschlag</span>' : ''}</span>
      <span class="small muted">${hot ? '✓ heute' : st.n ? st.n + '×' : st.n === 0 ? 'neu' : ''}</span></div>
      <span class="small muted">${x.txt.length} Abschnitte · ${x.q.length} Fragen · ${x.cards.length} Karten</span></button>`; };
  return `${head()}
  <section class="card flat"><span class="small muted">${dt ? dt + ' Thema' + (dt === 1 ? '' : 'en') + ' heute geschafft. Weiter, solange du magst.' : 'Such dir aus, womit du anfängst. Du kannst beliebig viele Themen hintereinander machen.'}</span></section>
  ${wBox()}
  ${[1, 2, 3].map(s => { const xs = D.topics.filter(x => x.s === s); if (!xs.length) return '';
    return `<h2 style="margin:16px 4px 2px;font-size:17px">${esc(STAGE[s])}</h2>${xs.map(row).join('')}`; }).join('')}
  ${window.ZEIT ? ZEIT.podFeld([['labor', 'Kardiologie']], 'labor') : ''}${askList()}${plan()}${overview()}`;
}

function render() {
  if (!D.topics.length) { app.innerHTML = head() + '<section class="card">Keine Themen geladen.</section>'; clock(false); return; }
  const topic = CUR && TBY[CUR];
  clock(!!topic || !!WH);
  if (WH) { app.innerHTML = wView(); return; }
  if (!topic) { app.innerHTML = list(); return; }
  const n = topic.q.length;
  if (STEP === 0) {
    app.innerHTML = `${head(1)}
    <section class="card"><span class="eyebrow">${topic.em} Thema ${esc(['', 'Grundlage', 'Methode', 'Projekt'][topic.s])}</span><h2 style="margin:4px 0">${esc(topic.t)}</h2>
      ${topic.txt.map(([h, t]) => `<h3 style="margin:14px 0 2px;font-size:16px">${esc(h)}</h3><p style="margin:0;line-height:1.6">${esc(t)}</p>`).join('')}</section>
    <section class="card"><span class="small muted">Erst lesen, dann ohne Nachschauen antworten. Das Abrufen aus dem Gedächtnis ist der Teil, der hängen bleibt.</span>
      <button class="btn primary" data-act="toq">${n} Fragen beantworten →</button></section>${plan()}`;
    return;
  }
  if (STEP === 1) {
    app.innerHTML = `${head(1)}<section class="card"><span class="eyebrow">${topic.em} ${esc(topic.t)} · Fragen</span>
      <span class="small muted">Antworte laut oder tippe stichwortartig, dann aufdecken und ehrlich bewerten.</span></section>
    ${topic.q.map(([q, a], i) => `<section class="card"><b>${i + 1}. ${esc(KARTE.q(q, a))}</b>
      <textarea class="input" data-a="${i}" rows="3" placeholder="Deine Antwort">${esc(ANS[i] || '')}</textarea>
      ${SHOW[i] ? `<div class="ans">${esc(KARTE.a(q, a))}</div>${KARTE.btn({ q: KARTE.q(q, a), q0: q, a, ctx: topic.t, shown: true })}<div class="row" style="gap:8px"><button class="btn sm ${ANS['g' + i] === 1 ? 'primary' : ''}" data-act="grade" data-i="${i}" data-v="1">saß</button><button class="btn sm ${ANS['g' + i] === 0 ? 'primary' : ''}" data-act="grade" data-i="${i}" data-v="0">Lücke</button></div>`
        : `<button class="btn sm" data-act="show" data-i="${i}">Antwort zeigen</button>`}</section>`).join('')}
    <section class="card"><span class="eyebrow">Eine Frage für die Betreuer</span>
      <span class="small muted">Eine echte Frage pro Tag. Vorschlag zum Thema: „${esc(topic.ask)}“</span>
      <textarea class="input" id="ask" rows="2" placeholder="Was willst du im Labor fragen?">${esc(ASK)}</textarea>
      <button class="btn primary" data-act="fin">Fertig für heute</button></section>`;
    return;
  }
  const nx = D.topics.filter(x => !done(x.id)).sort((a, b) => (a.s - b.s) || 0)[0];
  app.innerHTML = `${head(1)}<section class="card" style="text-align:center"><span style="font-size:40px">🔬</span>
    <h2>${esc(topic.t)} ✓</h2><span class="small muted">${topic.cards.length} Karten sind in der Wiederholung und in der Eule. Heute ${doneToday()} ${doneToday() === 1 ? 'Thema' : 'Themen'} geschafft.</span>
    ${nx ? `<button class="btn primary" data-act="go" data-v="${nx.id}">Weiter: ${nx.em} ${esc(nx.t)}</button>` : ''}
    <button class="btn" data-act="list">Themen ansehen</button>
    <a class="btn" href="index.html" style="text-align:center;text-decoration:none">Zurück zu Echo</a></section>${askList()}${plan()}`;
}

function askList() {
  const open = (C.asks || []).filter(a => !a.done);
  if (!open.length) return '';
  return `<section class="card"><span class="eyebrow">Fragen fürs Labor</span>
    ${open.slice().reverse().map((a, i) => `<div class="row spread" style="gap:10px;align-items:flex-start"><span class="small">${esc(a.text)}<br><span class="muted">${esc(a.topic)} · ${a.d}</span></span>
      <button class="btn sm" data-act="askdone" data-k="${(C.asks || []).indexOf(a)}">gefragt</button></div>`).join('')}</section>`;
}
function plan() {
  const td = today(), w = curWeek();
  if (!(D.weeks || []).length) return '';
  return `<details class="card"><summary><b>Zeitplan Januar–März</b></summary><div class="stack" style="gap:8px;margin-top:8px">
    ${D.weeks.map(x => `<div style="opacity:${w && x[0] === w[0] ? 1 : .62}"><b class="small">${x[1].slice(8)}.${x[1].slice(5, 7)}.–${x[2].slice(8)}.${x[2].slice(5, 7)}. · ${esc(x[3])}</b><br><span class="small muted">${esc(x[4])}</span></div>`).join('')}
    </div></details>`;
}
function overview() {
  return `<details class="card"><summary><b>Alle Themen</b></summary><div class="stack" style="gap:6px;margin-top:8px">
    ${D.topics.map(x => { const s = C.t[x.id] || { n: 0 }; return `<div class="row spread"><span class="small">${x.em} ${esc(x.t)}</span><span class="small muted">${s.n ? s.n + '× · ' + (s.last || '') : '—'}</span></div>`; }).join('')}
    </div></details>`;
}

app.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const a = b.dataset.act, topic = CUR && TBY[CUR];
  const grab = () => { app.querySelectorAll('[data-a]').forEach(t => { ANS[t.dataset.a] = t.value; }); const el = document.getElementById('ask'); if (el) ASK = el.value; };
  if (a === 'go') { CUR = b.dataset.v; STEP = 0; ANS = {}; SHOW = {}; ASK = ''; render(); scrollTo(0, 0); return; }
  if (a === 'wh') { const q = wFaellig().slice(0, 30); WH = { q, n: q.length, i: 0, show: false, ok: 0 }; render(); scrollTo(0, 0); return; }
  if (a === 'whs') { WH.show = true; render(); return; }
  if (a === 'whg') { const k = WH.q[WH.i], g = +b.dataset.v, wieder = WH.i >= WH.n; if (!wieder) { wNote(k, g); if (g > 2) WH.ok++; C.log = C.log || {}; } if (g === 1) WH.q.push(k); WH.i++; WH.show = false; save(); render(); scrollTo(0, 0); return; }
  if (a === 'list') { WH = null; CUR = null; STEP = 0; ANS = {}; SHOW = {}; ASK = ''; render(); scrollTo(0, 0); return; }
  if (a === 'toq') { STEP = 1; render(); scrollTo(0, 0); return; }
  if (a === 'show') { grab(); SHOW[b.dataset.i] = true; render(); return; }
  if (a === 'grade') { grab(); ANS['g' + b.dataset.i] = +b.dataset.v; render(); return; }
  if (a === 'fin') {
    grab();
    const g = topic.q.map((_, i) => ANS['g' + i]).filter(x => x === 1).length;
    finish(topic, g);
    if (ASK.trim()) { C.asks.push({ d: today(), topic: topic.t, text: ASK.trim(), done: false }); save(); }
    STEP = 2; ANS = {}; SHOW = {}; ASK = ''; render(); scrollTo(0, 0); return;
  }
  if (a === 'askdone') { const k = +b.dataset.k; if (C.asks[k]) { C.asks[k].done = true; save(); } render(); return; }
});
addEventListener('karte', () => { app.querySelectorAll('[data-a]').forEach(t => { ANS[t.dataset.a] = t.value; }); render(); });
render();

/* Schnittstelle für die Tagesrunde (runde.js) */
window.RUNDEN = {
  key: KEY, karte: id => C.w[id], save: () => save(),
  weiter(id) { if (WH) { const vor = WH.q.slice(0, WH.i), n = WH.q.slice(WH.i, WH.n).filter(x => x !== id), h = WH.q.slice(Math.max(WH.i, WH.n)).filter(x => x !== id); WH.q = [...vor, ...n, ...h]; if (WH.i < WH.n) WH.n = WH.i + n.length; WH.show = false; } render(); },
  due: () => wFaellig().map(k => { const w = wKarte(k), c = C.w[k]; return { id: k, q: w.q, a: w.a, ctx: w.t.t, S: c.S, L: c.L }; }),
  note(k, g, sec) { wNote(k, g); C.sec[today()] = secToday() + Math.round(sec); save(); gainXP('labor', g > 1 ? 3 : 1); },
};
