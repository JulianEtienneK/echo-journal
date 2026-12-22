/* Echo · Sonntagsprüfung — 20 Multiple-Choice-Fragen quer durch alle Spuren.
   Eine Prüfung je Woche, festgelegt auf den Sonntag. Die Auswahl ist aus dem Datum gewürfelt:
   derselbe Sonntag ergibt dieselbe Prüfung, egal wie oft die Seite neu lädt — sonst würfelt man
   sich die leichten Fragen zusammen. Falsch beantwortete Fragen bekommen in späteren Wochen Vorrang
   und wandern als Karten in die Eule.
   Spanisch und Dänisch werden aus den Vokabellisten erzeugt, Nutritional Medicine zieht zusätzlich
   aus den Mikronährstoff-Fragen des Medizin-Atlas. */
'use strict';
const KEY = 'echo-pruef';
const C = Object.assign({ tests: {}, miss: {}, seen: {} }, LS.get(KEY, {}) || {});
const save = () => { C.updated = Date.now(); LS.set(KEY, C); };
const app = document.getElementById('app');

const TRACKS = [
  { id: 'stb', em: '⚖️', t: 'StB-Pfad', n: 4 },
  { id: 'wiwi', em: '📚', t: 'Wirtschaftswissenschaften', n: 3 },
  { id: 'kardio', em: '🫀', t: 'Kardiologie', n: 3 },
  { id: 'med', em: '🧠', t: 'Medizin & Psychologie', n: 3 },
  { id: 'nm', em: '🥗', t: 'Nutritional Medicine', n: 3 },
  { id: 'bcc', em: '🧫', t: 'Kalundborg', n: 2 },
  { id: 'es', em: '🇪🇸', t: 'Spanisch', n: 1 },
  { id: 'da', em: '🇩🇰', t: 'Dänisch', n: 1 },
];
const TBY = {}; for (const t of TRACKS) TBY[t.id] = t;

/* ---- Zufall mit Keim: gleiche Woche, gleiche Prüfung ---- */
function seeded(str) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; }
  let a = h >>> 0;
  return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
const pickN = (arr, n, rnd) => {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a.slice(0, n);
};

/* ---- Sonntag der laufenden Woche ---- */
function sundayOf(d = new Date()) {
  const x = new Date(d); const wd = (x.getDay() + 6) % 7; // Montag = 0
  x.setDate(x.getDate() + (6 - wd));
  return dk(x);
}
const SUN = sundayOf();
const isSunday = new Date().getDay() === 0;

/* ---- Fragenquellen ---- */
const BANK = window.PRUEF_Q || {};
/* Mikronährstoff-Fragen aus dem Medizin-Atlas: gleiches Format, andere Herkunft */
function nmExtra() {
  const out = [];
  for (const n of (window.MEDNUT || [])) for (const m of (n.mcq || [])) if (m && m.q && m.a && Array.isArray(m.w)) out.push([m.q, m.a, m.w.slice(0, 3), n.name]);
  return out;
}
/* Vokabelfrage: Wort, drei Ablenker aus demselben Niveau */
function vocab(list, rnd, dir) {
  const pool = list.filter(w => w.a && w.b);
  if (pool.length < 4) return null;
  const w = pool[Math.floor(rnd() * pool.length)];
  const same = pool.filter(x => x.lvl === w.lvl && x !== w);
  const others = pickN(same.length >= 3 ? same : pool.filter(x => x !== w), 3, rnd);
  return dir
    ? [`Was heißt „${w.a}"?`, w.b, others.map(x => x.b), w.hint || '']
    : [`Wie heißt „${w.b}" auf ${w.langName}?`, w.a, others.map(x => x.a), w.hint || ''];
}
const esList = () => (window.ES_WORDS || []).map(x => ({ a: x.es, b: x.de, lvl: x.b, langName: 'Spanisch' }));
const daList = () => (window.DANSK ? window.DANSK.w : []).map(x => ({ a: x[0], b: x[1], lvl: x[3], langName: 'Dänisch', hint: 'Aussprache etwa: ' + x[2] }));

/* Fragenschlüssel für Merken von Fehlern: Spur + Kurzform der Frage */
const qid = (track, q) => track + ':' + String(q).slice(0, 48).replace(/\s+/g, ' ');

/* ---- Prüfung bauen ---- */
function build(sun) {
  const rnd = seeded('pruef-' + sun);
  const out = [];
  for (const tr of TRACKS) {
    let pool;
    if (tr.id === 'es' || tr.id === 'da') {
      const list = tr.id === 'es' ? esList() : daList();
      for (let i = 0; i < tr.n; i++) { const v = vocab(list, rnd, rnd() < 0.5); if (v) out.push({ tr: tr.id, q: v[0], a: v[1], w: v[2], why: v[3] }); }
      continue;
    }
    pool = (BANK[tr.id] || []).slice();
    if (tr.id === 'nm') pool = pool.concat(nmExtra());
    if (!pool.length) continue;
    /* Was zuletzt falsch war, kommt zuerst; danach, was am längsten nicht dran war */
    const score = x => (C.miss[qid(tr.id, x[0])] ? -2 : 0) + (C.seen[qid(tr.id, x[0])] || 0);
    const ranked = pool.map(x => [score(x), rnd(), x]).sort((p, q2) => p[0] - q2[0] || p[1] - q2[1]).map(p => p[2]);
    const top = ranked.slice(0, Math.max(tr.n * 3, 6));
    for (const x of pickN(top, tr.n, rnd)) out.push({ tr: tr.id, q: x[0], a: x[1], w: x[2], why: x[3] || '' });
  }
  /* Optionen mischen, Reihenfolge der Fragen mischen — beides aus demselben Keim */
  for (const it of out) { it.opts = pickN([it.a, ...it.w], 4, rnd); }
  return pickN(out, out.length, rnd);
}

/* ---- Zustand des Durchlaufs ---- */
let T = null, IDX = 0, PICKED = [], PRACTICE = false;
const startTest = practice => { PRACTICE = practice; T = build(practice ? SUN + '-u' + today() : SUN); IDX = 0; PICKED = []; render(); };

function finish() {
  const byTrack = {};
  T.forEach((it, i) => {
    const ok = PICKED[i] === it.a, k = qid(it.tr, it.q);
    const b = byTrack[it.tr] || (byTrack[it.tr] = { n: 0, ok: 0 });
    b.n++; if (ok) b.ok++;
    if (!PRACTICE) { C.seen[k] = (C.seen[k] || 0) + 1; if (ok) delete C.miss[k]; else C.miss[k] = today(); }
  });
  const ok = T.filter((it, i) => PICKED[i] === it.a).length;
  if (!PRACTICE) {
    C.tests[SUN] = { n: T.length, ok, byTrack, d: today() };
    save();
    gainXP('pruef', 30 + ok * 5);
  } else save();
  /* Was falsch war, kommt abends in der Eule wieder */
  if (window.EULE) T.forEach((it, i) => { if (PICKED[i] !== it.a) EULE.push({ src: 'quiz:pruefung', q: it.q, a: it.a + (it.why ? ' — ' + it.why : ''), t: TBY[it.tr].t }); });
  return { ok, byTrack };
}

/* ---- Ansichten ---- */
function viewStart() {
  const done = C.tests[SUN], hist = Object.keys(C.tests).sort().reverse().slice(0, 8);
  const pool = TRACKS.map(t => t.id === 'es' ? esList().length : t.id === 'da' ? daList().length : ((BANK[t.id] || []).length + (t.id === 'nm' ? nmExtra().length : 0)));
  return `<section class="card">
    <span class="eyebrow">Sonntagsprüfung · ${fmtDay(SUN)}</span>
    <h1 style="margin:.2em 0">📝 20 Fragen, alle Spuren</h1>
    <p class="small muted">Multiple Choice, eine Antwort je Frage. Die Auswahl steht für diese Woche fest — Neuladen würfelt nicht neu. Was du falsch hast, kommt in späteren Wochen wieder und abends in die Eule.</p>
    ${done ? `<div class="ans"><b>Diese Woche schon geschrieben:</b> ${done.ok} von ${done.n} richtig (${Math.round(done.ok / done.n * 100)} %), am ${fmtDay(done.d)}.</div>` : ''}
    ${!isSunday && !done ? `<p class="small muted">Heute ist nicht Sonntag. Du kannst die Prüfung trotzdem öffnen — sie zählt dann als Übungslauf und wird nicht gewertet.</p>` : ''}
    <div class="row" style="gap:8px;margin-top:10px">
      ${isSunday || done ? `<button class="btn primary" data-act="start">${done ? 'Noch einmal (Übung)' : 'Prüfung starten'}</button>` : `<button class="btn primary" data-act="start">Prüfung starten</button>`}
      ${!isSunday && !done ? `<button class="btn ghost" data-act="practice">Übungslauf</button>` : ''}
    </div>
  </section>
  <section class="card flat"><b class="small">Woraus gezogen wird</b>
    <div class="stack" style="gap:4px;margin-top:8px">
      ${TRACKS.map((t, i) => `<div class="row spread"><span class="small">${t.em} ${esc(t.t)} <span class="muted">· ${t.n} ${t.n === 1 ? 'Frage' : 'Fragen'}</span></span><span class="small muted mono">${pool[i]} im Pool</span></div>`).join('')}
    </div></section>
  ${hist.length ? `<section class="card flat"><b class="small">Bisher</b><div class="stack" style="gap:4px;margin-top:8px">
    ${hist.map(k => { const r = C.tests[k]; return `<div class="row spread"><span class="small">${fmtDay(k)}</span><span class="small mono">${r.ok}/${r.n} · ${Math.round(r.ok / r.n * 100)} %</span></div>`; }).join('')}
    </div>${trackTrend()}</section>` : ''}`;
}

/* Trend je Spur über alle geschriebenen Prüfungen — zeigt, wo es hakt */
function trackTrend() {
  const agg = {};
  for (const k of Object.keys(C.tests)) for (const [tr, b] of Object.entries(C.tests[k].byTrack || {})) {
    const a = agg[tr] || (agg[tr] = { n: 0, ok: 0 }); a.n += b.n; a.ok += b.ok;
  }
  const rows = TRACKS.filter(t => agg[t.id]).map(t => {
    const a = agg[t.id], p = Math.round(a.ok / a.n * 100);
    return `<div class="row spread" style="gap:8px"><span class="small">${t.em} ${esc(t.t)}</span>
      <span class="row" style="gap:6px"><span style="width:64px;height:6px;border-radius:3px;background:rgba(127,127,127,.2);overflow:hidden;display:inline-block"><span style="display:block;height:100%;width:${p}%;background:${p >= 70 ? 'var(--calm,#1B8173)' : p >= 50 ? 'var(--gold,#C8A24A)' : '#D96A5B'}"></span></span><span class="small muted mono">${p} %</span></span></div>`;
  }).join('');
  return rows ? `<div style="margin-top:10px"><b class="small">Trefferquote je Spur</b><div class="stack" style="gap:5px;margin-top:6px">${rows}</div></div>` : '';
}

function viewQ() {
  const it = T[IDX], picked = PICKED[IDX], tr = TBY[it.tr];
  const state = o => picked == null ? '' : o === it.a ? 'ok' : o === picked ? 'bad' : 'dim';
  return `<section class="card">
    <div class="row spread"><span class="eyebrow">${tr.em} ${esc(tr.t)}</span><span class="small muted mono">${IDX + 1} / ${T.length}</span></div>
    <div style="height:5px;border-radius:3px;background:rgba(127,127,127,.18);margin:8px 0 14px;overflow:hidden"><div style="height:100%;width:${Math.round((IDX + (picked != null ? 1 : 0)) / T.length * 100)}%;background:var(--calm,#1B8173);transition:width .3s"></div></div>
    <p style="font-size:17px;line-height:1.45;margin:0 0 14px"><b>${esc(it.q)}</b></p>
    <div class="stack" style="gap:8px">
      ${it.opts.map(o => `<button class="opt ${state(o)}" data-act="pick" data-v="${esc(o)}" ${picked != null ? 'disabled' : ''}>${esc(o)}</button>`).join('')}
    </div>
    ${picked != null ? `<div class="ans" style="margin-top:12px">
      <b>${picked === it.a ? '✓ Richtig.' : '✗ Richtig wäre: ' + esc(it.a)}</b>${it.why ? '<br>' + esc(it.why) : ''}</div>
      <button class="btn primary" style="margin-top:12px" data-act="next">${IDX + 1 < T.length ? 'Weiter' : 'Auswerten'}</button>` : ''}
  </section>
  <p class="small muted" style="text-align:center">${PRACTICE ? 'Übungslauf · wird nicht gewertet' : 'Prüfung der Woche'}</p>`;
}

function viewResult(res) {
  const p = Math.round(res.ok / T.length * 100);
  const wrong = T.map((it, i) => [it, PICKED[i]]).filter(([it, pk]) => pk !== it.a);
  return `<section class="card">
    <span class="eyebrow">${PRACTICE ? 'Übungslauf' : 'Sonntagsprüfung · ' + fmtDay(SUN)}</span>
    <h1 style="margin:.2em 0;font-size:34px">${res.ok} von ${T.length}</h1>
    <p class="small muted">${p} % · ${p >= 85 ? 'Sitzt.' : p >= 70 ? 'Tragfähig, mit Lücken.' : p >= 50 ? 'Die Hälfte steht. Der Rest ist die Arbeit der Woche.' : 'Noch zu dünn — die Fragen kommen wieder.'}</p>
    <div class="stack" style="gap:5px;margin-top:12px">
      ${TRACKS.filter(t => res.byTrack[t.id]).map(t => { const b = res.byTrack[t.id]; return `<div class="row spread"><span class="small">${t.em} ${esc(t.t)}</span><span class="small mono ${b.ok === b.n ? '' : 'muted'}">${b.ok}/${b.n}</span></div>`; }).join('')}
    </div>
  </section>
  ${wrong.length ? `<section class="card flat"><b class="small">Das saß nicht (${wrong.length})</b>
    <div class="stack" style="gap:10px;margin-top:8px">
      ${wrong.map(([it]) => `<div><div class="small"><b>${TBY[it.tr].em} ${esc(it.q)}</b></div><div class="small" style="color:var(--calm,#1B8173)">${esc(it.a)}</div>${it.why ? `<div class="small muted">${esc(it.why)}</div>` : ''}</div>`).join('')}
    </div>
    <p class="small muted" style="margin-top:10px">${window.EULE && EULE.active() ? 'Diese Fragen liegen als Karten in der heutigen Eule.' : 'Diese Fragen kommen in den n\u00e4chsten Pr\u00fcfungen bevorzugt wieder.'}</p></section>` : ''}
  <div class="row" style="gap:8px"><button class="btn ghost" data-act="home">Zurück</button></div>`;
}

let RESULT = null;
function render() {
  app.innerHTML = !T ? viewStart() : RESULT ? viewResult(RESULT) : viewQ();
  window.scrollTo(0, 0);
}

app.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const a = b.dataset.act;
  if (a === 'start') { RESULT = null; startTest(!isSunday); return; }
  if (a === 'practice') { RESULT = null; startTest(true); return; }
  if (a === 'pick') { if (PICKED[IDX] == null) { PICKED[IDX] = b.dataset.v; render(); } return; }
  if (a === 'next') { if (IDX + 1 < T.length) { IDX++; render(); } else { RESULT = finish(); render(); } return; }
  if (a === 'home') { T = null; RESULT = null; render(); return; }
});
render();
