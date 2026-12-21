/* Echo · Laborgrundlagen — 30 Minuten am Morgen, ab 19.12.2026.
   Ablauf je Tag: Hintergrund lesen, drei Fragen frei beantworten, Karten wandern in die Eule,
   eine Frage fürs Labor notieren. Reihenfolge: Grundlagen zuerst, dann Methoden, dann Versuchsplanung;
   was länger nicht dran war, kommt zuerst. */
'use strict';
const KEY = 'echo-labor';
const C = Object.assign({ t: {}, asks: [], days: {}, log: {} }, LS.get(KEY, {}) || {});
const save = () => { C.updated = Date.now(); LS.set(KEY, C); };
const app = document.getElementById('app');
const D = window.LABOR || { weeks: [], topics: [] };
const TBY = {}; for (const x of D.topics) TBY[x.id] = x;

function curWeek() {
  const td = today();
  return D.weeks.find(w => td >= w[1] && td <= w[2]) || D.weeks.find(w => td < w[1]) || null;
}
/* topic of the day: stays the same all day; otherwise the one seen least and longest ago, stages in order */
function todaysTopic() {
  const td = today();
  if (C.days[td] && TBY[C.days[td]]) return TBY[C.days[td]];
  const st = id => C.t[id] || { n: 0, last: '' };
  const pool = D.topics.slice().sort((a, b) => (st(a.id).n - st(b.id).n) || (st(a.id).last < st(b.id).last ? -1 : 1) || (a.s - b.s));
  const pick = pool[0] || D.topics[0];
  if (pick) { C.days[td] = pick.id; save(); }
  return pick;
}

let STEP = 0, SHOW = {}, ANS = {}, ASK = '';
const done = id => (C.t[id] || {}).last === today();

function finish(topic, score) {
  const s = C.t[topic.id] || (C.t[topic.id] = { n: 0, score: 0 });
  s.n++; s.last = today(); C.log = C.log || {}; C.log[today()] = true; s.score = score;
  for (const [q, a] of topic.cards) if (window.EULE) EULE.push({ src: 'labor', ctx: 'Labor · ' + topic.t, q, a });
  save();
}

function head() {
  const w = curWeek(), n = Object.values(C.t).filter(x => x.n).length;
  return `<div class="topbar"><a class="link" href="index.html">← Echo</a><span class="small muted">${n}/${D.topics.length} Themen</span></div>
  <div class="stack"><span class="eyebrow">Morgens · 30 Minuten</span><h1>🫀 Kardiologie-Vorbereitung</h1>
  ${w ? `<p class="muted">KW ${w[0]} · ${esc(w[3])}<br><span class="small">${esc(w[4])}</span></p>` : '<p class="muted">Makrophagen, Efferocytose und die Methoden drumherum \u2014 ein Thema am Tag.</p>'}</div>`;
}

function render() {
  const topic = todaysTopic();
  if (!topic) { app.innerHTML = head() + '<section class="card">Keine Themen geladen.</section>'; return; }
  if (done(topic.id) && !STEP) {
    app.innerHTML = `${head()}<section class="card"><div class="row spread"><b>${topic.em} ${esc(topic.t)}</b><span class="xp">✓ heute</span></div>
      <span class="small muted">Die Karten liegen heute Abend in der Eule. Morgen kommt das nächste Thema.</span></section>
      ${askList()}${plan()}${overview()}`;
    return;
  }
  const n = topic.q.length;
  if (STEP === 0) {
    app.innerHTML = `${head()}
    <section class="card"><span class="eyebrow">${topic.em} Thema ${esc(['', 'Grundlage', 'Methode', 'Projekt'][topic.s])}</span><h2 style="margin:4px 0">${esc(topic.t)}</h2>
      ${topic.txt.map(([h, t]) => `<h3 style="margin:14px 0 2px;font-size:16px">${esc(h)}</h3><p style="margin:0;line-height:1.6">${esc(t)}</p>`).join('')}</section>
    <section class="card"><span class="small muted">Erst lesen, dann ohne Nachschauen antworten. Das Abrufen aus dem Gedächtnis ist der Teil, der hängen bleibt.</span>
      <button class="btn primary" data-act="toq">${n} Fragen beantworten →</button></section>${plan()}`;
    return;
  }
  if (STEP === 1) {
    app.innerHTML = `${head()}<section class="card"><span class="eyebrow">${topic.em} ${esc(topic.t)} · Fragen</span>
      <span class="small muted">Antworte laut oder tippe stichwortartig, dann aufdecken und ehrlich bewerten.</span></section>
    ${topic.q.map(([q, a], i) => `<section class="card"><b>${i + 1}. ${esc(q)}</b>
      <textarea class="input" data-a="${i}" rows="3" placeholder="Deine Antwort">${esc(ANS[i] || '')}</textarea>
      ${SHOW[i] ? `<div class="ans">${esc(a)}</div><div class="row" style="gap:8px"><button class="btn sm ${ANS['g' + i] === 1 ? 'primary' : ''}" data-act="grade" data-i="${i}" data-v="1">saß</button><button class="btn sm ${ANS['g' + i] === 0 ? 'primary' : ''}" data-act="grade" data-i="${i}" data-v="0">Lücke</button></div>`
        : `<button class="btn sm" data-act="show" data-i="${i}">Antwort zeigen</button>`}</section>`).join('')}
    <section class="card"><span class="eyebrow">Eine Frage für die Betreuer</span>
      <span class="small muted">Eine echte Frage pro Tag. Vorschlag zum Thema: „${esc(topic.ask)}“</span>
      <textarea class="input" id="ask" rows="2" placeholder="Was willst du im Labor fragen?">${esc(ASK)}</textarea>
      <button class="btn primary" data-act="fin">Fertig für heute</button></section>`;
    return;
  }
  app.innerHTML = `${head()}<section class="card" style="text-align:center"><span style="font-size:40px">🔬</span>
    <h2>${esc(topic.t)} ✓</h2><span class="small muted">${topic.cards.length} Karten sind in der Eule. Deine Frage steht unten auf der Liste.</span>
    <a class="btn primary" href="index.html">Zurück zu Echo</a></section>${askList()}${plan()}`;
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
  const a = b.dataset.act, topic = todaysTopic();
  const grab = () => { app.querySelectorAll('[data-a]').forEach(t => { ANS[t.dataset.a] = t.value; }); const el = document.getElementById('ask'); if (el) ASK = el.value; };
  if (a === 'toq') { STEP = 1; render(); return; }
  if (a === 'show') { grab(); SHOW[b.dataset.i] = true; render(); return; }
  if (a === 'grade') { grab(); ANS['g' + b.dataset.i] = +b.dataset.v; render(); return; }
  if (a === 'fin') {
    grab();
    const g = topic.q.map((_, i) => ANS['g' + i]).filter(x => x === 1).length;
    finish(topic, g);
    if (ASK.trim()) { C.asks.push({ d: today(), topic: topic.t, text: ASK.trim(), done: false }); save(); }
    STEP = 2; ANS = {}; SHOW = {}; ASK = ''; render(); return;
  }
  if (a === 'askdone') { const k = +b.dataset.k; if (C.asks[k]) { C.asks[k].done = true; save(); } render(); return; }
});
render();
