/* Echo · Biotech Case Competition — 10 Minuten am Tag bis zum 5.2.2027.
   22.12.2026, nach Julians Rückmeldung ("nur Lesen und Fragen beantworten bringt mich nicht weit,
   es geht um Hintergrundwissen und darum, mich auszudrücken"): aus drei Pflichtblöcken à 30 Minuten
   wird EINE Einheit von 10 Minuten, deren Format täglich wechselt — mit Übergewicht auf Sprechen und Produzieren.
   Sieben Formate: Sprechen mit Gerüst, Sprachbausteine, Position beziehen, Zahl schätzen,
   Case-Struktur, Grundlagen, Hintergrund. Jede Einheit lässt sich beliebig oft wiederholen.
   Storage 'echo-bcc' = { days: {'YYYY-MM-DD': {done:[mode], note, adv:{mode:n}}}, n: {mode:gesamt} } */
'use strict';
const KEY = 'echo-bcc';
const B = Object.assign({ days: {}, n: {} }, LS.get(KEY, {}) || {});
const save = () => { B.updated = Date.now(); LS.set(KEY, B); };
const app = document.getElementById('app');
const D = window.BCC || { G: [], C: [], S: [] };
const X = window.BCCP || { SAY: [], PHRASE: [], FERMI: [], POS: [], BG: [] };

const MODES = {
  say: { em: '🗣', t: 'Sprechen mit Gerüst', s: 'Laut antworten, dann mit der Musterantwort vergleichen', list: () => X.SAY },
  phrase: { em: '💬', t: 'Sprachbausteine', s: 'Deutsche Absicht, englische Wendung — selbst sagen, dann aufdecken', list: () => X.PHRASE },
  pos: { em: '⚖️', t: 'Position beziehen', s: '60 Sekunden dafür, 60 dagegen', list: () => X.POS },
  fermi: { em: '🧮', t: 'Zahl schätzen', s: 'Überschlag laut rechnen, dann vergleichen', list: () => X.FERMI },
  case: { em: '🧩', t: 'Case-Struktur', s: 'Struktur in Stichworten, dann die Lösungsskizze', list: () => D.C },
  read: { em: '📚', t: 'Grundlagen', s: 'Kurz lesen, prüfen, Karten in die Eule', list: () => D.G },
  bg: { em: '🧠', t: 'Hintergrund', s: 'Zum Mitreden: Fakten, die am Tisch gebraucht werden', list: () => X.BG },
  bio: { em: '🧪', t: 'Biochemie & Formeln', s: 'Die Grundlagen hinter Myco und Bluu — mit Rechenweg und Aufgabe', list: () => window.BCCBIO || [] }
};
/* Die Rotation: Sprechen kommt am häufigsten, Lesen am seltensten. */
const ROT = ['say', 'bio', 'phrase', 'case', 'bio', 'say', 'fermi', 'read', 'bio', 'say', 'pos', 'bg', 'say', 'bio', 'case', 'read', 'phrase', 'bio'];

function dayNo() { const a = new Date(D.start + 'T00:00:00'), b = new Date(today() + 'T00:00:00'); return Math.max(0, Math.round((b - a) / 86400000)); }
function daysLeft() { const a = new Date(today() + 'T00:00:00'), b = new Date(D.event + 'T00:00:00'); return Math.round((b - a) / 86400000); }
function state() {
  const td = today();
  const d = B.days[td] || (B.days[td] = {});
  d.done = d.done || []; d.adv = d.adv || {};
  if (d.g && !d.done.includes('read')) d.done.push('read');   // Altbestand vor dem 22.12.2026
  if (d.c && !d.done.includes('case')) d.done.push('case');
  if (d.s && !d.done.includes('say')) d.done.push('say');
  return d;
}
const modeOfDay = () => ROT[dayNo() % ROT.length];
const items = k => MODES[k].list() || [];
function pick(k) { const l = items(k); if (!l.length) return null; const s = state(); return l[(dayNo() + (s.adv[k] || 0)) % l.length]; }
/* Abhaken zählt die Einheit und legt gleich die nächste Aufgabe bereit (24.12.2026: vorher kam nach dem Ende dieselbe noch einmal). */
function tick(k) { const s = state(); if (!s.done.includes(k)) s.done.push(k); B.n[k] = (B.n[k] || 0) + 1; s.adv[k] = (s.adv[k] || 0) + 1; save(); }
const didToday = k => state().done.includes(k);
function next(k) { const s = state(); s.adv[k] = (s.adv[k] || 0) + 1; save(); }

let ANS = '', FIN = false;
/* Vorschlag fürs Weitermachen: das nächste Format der Rotation, das heute noch nicht dran war. */
function suggest() { for (let i = 1; i <= ROT.length; i++) { const k = ROT[(dayNo() + i) % ROT.length]; if (!didToday(k) && items(k).length) return k; } return null; }
let MODE = modeOfDay(), SHOW = false, NOTE = '', PI = 0, HIT = {}, CLOCK = null, LEFT = 600, RUN = false, MINI = null, MLEFT = 0;

/* ---------- Uhr: eine Einheit sind zehn Minuten ---------- */
function clockTick() {
  if (!RUN) return;
  LEFT--;
  const el = document.getElementById('bc-main');
  if (el) el.textContent = mmss(Math.max(0, LEFT));
  if (LEFT <= 0) { RUN = false; clearInterval(CLOCK); CLOCK = null; if (window.toast) toast('⏱ Zehn Minuten durch'); render(); }
}
const mmss = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
function startClock() { if (CLOCK) clearInterval(CLOCK); RUN = true; CLOCK = setInterval(clockTick, 1000); }
function stopClock() { RUN = false; if (CLOCK) clearInterval(CLOCK); CLOCK = null; }
function startMini(sec, label) {
  MLEFT = sec; if (MINI) clearInterval(MINI);
  MINI = setInterval(() => {
    MLEFT--; const el = document.getElementById('bc-mini');
    if (!el) { clearInterval(MINI); MINI = null; return; }
    el.textContent = (label ? label + ' · ' : '') + mmss(Math.max(0, MLEFT));
    if (MLEFT <= 0) { clearInterval(MINI); MINI = null; el.textContent = 'fertig'; if (window.toast) toast('🗣 Zeit um'); }
  }, 1000);
}

/* ---------- Kopf ---------- */
function head() {
  const left = daysLeft(), n = state().done.length;
  return `<div class="topbar"><a class="link" href="index.html">← Echo</a><span class="small muted">${n ? n + ' Einheit' + (n === 1 ? '' : 'en') + ' heute' : '10 Minuten'}</span></div>
  <div class="stack" style="gap:4px"><span class="eyebrow">10 Minuten am Tag · Kalundborg 5.–7. Februar</span><h1>🧫 Case Competition</h1>
  <span class="small muted">${left > 0 ? 'Noch ' + left + ' Tage' : left === 0 ? 'Heute geht es los' : 'Läuft'} · Tag ${dayNo() + 1} der Vorbereitung</span></div>
  <section class="card" style="border:2px solid ${LEFT <= 0 ? 'var(--gold)' : 'var(--calm)'}">
    <div class="row spread"><div class="stack" style="gap:0"><b>${MODES[MODE].em} ${esc(MODES[MODE].t)}</b><span class="small muted">${MODE === modeOfDay() ? 'Heute dran' : 'frei gewählt'} · ${esc(MODES[MODE].s)}</span></div>
      <span class="mono" id="bc-main" style="font-size:22px;font-weight:600">${mmss(Math.max(0, LEFT))}</span></div>
    <div class="row" style="gap:8px"><button class="btn grow" data-act="clock">${RUN ? '⏸ Pause' : LEFT === 600 ? '▶ 10 Minuten' : '▶ Weiter'}</button>${LEFT < 600 ? '<button class="btn sm" data-act="reset">↺</button>' : ''}</div>
  </section>
  <div class="chips" style="margin:2px 0 6px">${Object.keys(MODES).map(k => `<button class="chip${k === MODE ? ' on' : ''}" data-act="mode" data-k="${k}">${MODES[k].em} ${esc(MODES[k].t)}${didToday(k) ? ' ✓' : ''}</button>`).join('')}</div>`;
}
const footer = () => {
  const tot = Object.keys(MODES).reduce((a, k) => a + (B.n[k] || 0), 0);
  return `${caseBox()}${notes()}<section class="card" style="text-align:center"><span class="small muted">Insgesamt ${tot} Einheiten${Object.keys(MODES).filter(k => B.n[k]).length ? ' · ' + Object.keys(MODES).filter(k => B.n[k]).map(k => MODES[k].em + ' ' + B.n[k]).join(' · ') : ''}</span></section>`;
};
const nextBtn = k => `<button class="btn sm" data-act="more" data-k="${k}">➕ Nächste Einheit</button>`;

function bodyFin() {
  const k = suggest(), rest = LEFT > 0 && LEFT < 600;
  return `<section class="card" style="border-color:var(--calm)"><h3 style="margin:0">✓ ${esc(MODES[MODE].t)} erledigt</h3>
    <span class="small muted">${rest ? 'Noch ' + mmss(LEFT) + ' auf der Uhr.' : 'Für heute zählt der Tag.'} Weiter, oder Schluss für heute?</span>
    ${k ? `<button class="btn primary" data-act="mode" data-k="${k}">Weiter: ${MODES[k].em} ${esc(MODES[k].t)}</button>` : ''}
    <button class="btn${k ? '' : ' primary'}" data-act="again">${MODES[MODE].em} ${MODE === 'phrase' ? 'Acht neue Wendungen' : 'Gleiches Format, neue Aufgabe'}</button>
    <a class="btn ghost" href="index.html" style="text-align:center;text-decoration:none">Fertig für heute</a></section>`;
}
/* ---------- die sieben Formate ---------- */
function bodySay() {
  const s = pick('say'); if (!s) return '';
  const hits = Object.keys(HIT).filter(x => HIT[x]).length;
  return `<section class="card"><p style="margin:0 0 6px;font-size:18px"><b>${esc(s.p)}</b></p>
    <span class="small muted">${esc(s.r)}</span>
    <div class="stack" style="gap:4px;margin-top:8px"><span class="small"><b>Diese Begriffe sollten vorkommen</b> <span class="muted">· antippen, während du sprichst</span></span>
      <div class="chips">${s.use.map((u, i) => `<button class="chip${HIT[i] ? ' on' : ''}" data-act="hit" data-i="${i}">${esc(u)}</button>`).join('')}</div></div>
    <div style="text-align:center;font-size:34px" class="mono" id="bc-mini">1:30</div>
    <div class="row" style="gap:8px"><button class="btn grow" data-act="mini" data-s="90">▶ 90 Sekunden</button>
      <button class="btn ${SHOW ? 'sm' : 'primary'} grow" data-act="show">${SHOW ? 'Musterantwort offen' : 'Musterantwort'}</button></div>
    ${SHOW ? `<div class="ans" style="line-height:1.65">${esc(s.model)}</div>
      <span class="small muted">Vergleiche nicht den Inhalt, sondern den Bau: Wo setzt sie an, wie viele Sätze, wo steht die Zahl? ${hits}/${s.use.length} Begriffe hattest du.</span>` : ''}
    <div class="row" style="gap:8px"><button class="btn primary grow" data-act="done">Gesprochen</button>${nextBtn('say')}</div></section>`;
}
function bodyPhrase() {
  const groups = X.PHRASE; if (!groups.length) return '';
  const s = state(), off = (dayNo() + (s.adv.phrase || 0)) * 6;
  const flat = []; groups.forEach(g => g.it.forEach(([de, en]) => flat.push([g.g, de, en])));
  const set = Array.from({ length: 8 }, (_, i) => flat[(off + i * 5) % flat.length]);
  const cur = set[Math.min(PI, set.length - 1)];
  return `<section class="card"><div class="row spread"><span class="eyebrow">${esc(cur[0])}</span><span class="small muted">${PI + 1}/${set.length}</span></div>
    <p style="margin:6px 0;font-size:18px"><b>${esc(cur[1])}</b></p>
    <span class="small muted">Sag es laut auf Englisch, bevor du aufdeckst.</span>
    ${SHOW ? `<div class="ans" style="font-size:17px">${esc(cur[2])}</div>
      <div class="row" style="gap:8px">${PI + 1 < set.length ? '<button class="btn primary grow" data-act="pnext">Nächste Wendung</button>' : '<button class="btn primary grow" data-act="done">Durch — fertig</button>'}
        <button class="btn sm" data-act="eule">🦉 In die Eule</button></div>`
      : `<button class="btn primary" data-act="show">Wendung zeigen</button>`}
    ${PI + 1 >= set.length && SHOW ? '' : `<div class="row" style="gap:8px;margin-top:4px"><button class="btn sm grow" data-act="done">Reicht mir, abhaken</button></div>`}</section>`;
}
function bodyPos() {
  const p = pick('pos'); if (!p) return '';
  return `<section class="card"><span class="eyebrow">Position beziehen</span>
    <p style="margin:6px 0;font-size:18px"><b>"${esc(p.c)}"</b></p>
    <span class="small muted">Erst 60 Sekunden dafür, dann 60 Sekunden dagegen — laut, auf Englisch. Erst danach aufdecken.</span>
    <div style="text-align:center;font-size:34px" class="mono" id="bc-mini">1:00</div>
    <div class="row" style="gap:8px"><button class="btn grow" data-act="mini" data-s="60" data-l="dafür">▶ Dafür</button><button class="btn grow" data-act="mini" data-s="60" data-l="dagegen">▶ Dagegen</button></div>
    ${SHOW ? `<div class="stack" style="gap:8px;margin-top:6px">
      <div><b class="small">Dafür</b><ul class="small" style="margin:4px 0;padding-left:18px;line-height:1.55">${p.pro.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
      <div><b class="small">Dagegen</b><ul class="small" style="margin:4px 0;padding-left:18px;line-height:1.55">${p.con.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
      <span class="small muted">Welches Argument hattest du nicht? Das ist dein Gewinn für heute.</span></div>`
      : '<button class="btn" data-act="show">Argumente beider Seiten</button>'}
    <div class="row" style="gap:8px"><button class="btn primary grow" data-act="done">Fertig</button>${nextBtn('pos')}</div></section>`;
}
function bodyFermi() {
  const f = pick('fermi'); if (!f) return '';
  return `<section class="card"><span class="eyebrow">Zahl schätzen</span>
    <p style="margin:6px 0;font-size:17px"><b>${esc(f.q)}</b></p>
    <span class="small muted">Ansatz: ${esc(f.h)} — laut rechnen, Zwischenschritte aufschreiben.</span>
    <textarea class="input" id="bc-note" rows="4" placeholder="Annahme · Rechnung · Ergebnis mit Einheit">${esc(NOTE)}</textarea>
    ${SHOW ? `<div class="ans" style="line-height:1.6">${esc(f.s)}</div><span class="small muted">Nicht die Zahl zählt, sondern ob die Größenordnung stimmt und du die Annahme benennen kannst.</span>`
      : '<button class="btn" data-act="show">Überschlag vergleichen</button>'}
    <div class="row" style="gap:8px"><button class="btn primary grow" data-act="done">Fertig</button>${nextBtn('fermi')}</div></section>`;
}
function bodyCase() {
  const c = pick('case'); if (!c) return '';
  return `<section class="card"><span class="eyebrow">${esc(c.t)}</span>
    <p style="margin:6px 0;line-height:1.6">${esc(c.p)}</p>
    <p class="small muted" style="margin:0">${esc(c.h)}</p>
    <textarea class="input" id="bc-note" rows="5" placeholder="Struktur in Stichworten: Frage · Zerlegung · Annahmen · Zahl · Empfehlung">${esc(NOTE)}</textarea>
    ${SHOW ? `<div class="ans" style="line-height:1.6">${esc(c.s)}</div>` : '<button class="btn" data-act="show">Lösungsskizze</button>'}
    <div class="row" style="gap:8px"><button class="btn primary grow" data-act="done">Fertig</button>${nextBtn('case')}</div></section>`;
}
function bodyRead() {
  const g = pick('read'); if (!g) return '';
  return `<section class="card"><span class="eyebrow">${g.em} ${esc(g.t)}</span>
    ${g.txt.map(([h, t]) => `<h3 style="margin:10px 0 2px;font-size:15px">${esc(h)}</h3><p style="margin:0;line-height:1.6">${esc(t)}</p>`).join('')}
    <div class="card" style="margin-top:10px;background:var(--surface-2)"><b class="small">Prüffrage</b><p style="margin:4px 0">${esc(g.q[0])}</p>
      ${SHOW ? `<div class="ans">${esc(g.q[1])}</div>` : '<button class="btn sm" data-act="show">Antwort zeigen</button>'}</div>
    <div class="row" style="gap:8px"><button class="btn primary grow" data-act="done">${g.cards.length} Karten in die Eule</button>${nextBtn('read')}</div></section>`;
}
function bodyBg() {
  const b = pick('bg'); if (!b) return '';
  return `<section class="card"><span class="eyebrow">${b.em} ${esc(b.t)}</span>
    ${b.txt.map(([h, t]) => `<h3 style="margin:10px 0 2px;font-size:15px">${esc(h)}</h3><p style="margin:0;line-height:1.6">${esc(t)}</p>`).join('')}
    <div class="card" style="margin-top:10px;background:var(--surface-2)"><b class="small">Zum Mitreden</b>
      <ul class="small" style="margin:6px 0 0;padding-left:18px;line-height:1.6">${b.facts.map(f => `<li>${esc(f)}</li>`).join('')}</ul></div>
    <span class="small muted">Jetzt zuklappen und die vier Punkte laut aus dem Kopf sagen — erst dann hast du sie.</span>
    <div class="row" style="gap:8px"><button class="btn primary grow" data-act="done">${b.cards.length} Karten in die Eule</button>${nextBtn('bg')}</div></section>`;
}
function bodyBio() {
  const u = pick('bio'); if (!u) return '';
  const spur = { myco: '🍄 Myco · Pilzfermentation', bluu: '🐟 Bluu · Fischzellkultur', beide: '⚖️ Beide Technologien' }[u.tr];
  return `<section class="card"><div class="row spread"><span class="eyebrow">${u.em} ${esc(u.t)}</span><span class="small muted">${esc(spur)}</span></div>
    ${u.txt.map(([h, t]) => `<h3 style="margin:10px 0 2px;font-size:15px">${esc(h)}</h3><p style="margin:0;line-height:1.65">${esc(t)}</p>`).join('')}
    <div class="frm">${u.frm.map(f => `<div>${esc(f)}</div>`).join('')}</div>
    <details style="margin-top:8px"><summary class="small"><b>Rechenweg</b> · ${esc(u.ex[0])}</summary><p class="small" style="margin:6px 0 0;line-height:1.65">${esc(u.ex[1])}</p></details>
    <div class="card" style="margin-top:10px;background:var(--surface-2)"><b class="small">Selbst rechnen</b><p style="margin:4px 0">${esc(u.q.p)}</p>
      ${SHOW ? `<div class="ans" style="line-height:1.6"><b>${esc(String(u.q.a).replace('.', ','))} ${esc(u.q.u)}</b><br>${esc(u.q.s)}</div>`
        : `<div class="row" style="gap:8px"><input type="number" step="any" id="bc-num" placeholder="${esc(u.q.u)}" style="max-width:140px"><button class="btn sm" data-act="num">Prüfen</button><button class="btn sm" data-act="show">Lösung</button></div>${ANS ? `<span class="small" style="color:${ANS === 'ok' ? 'var(--ok,#2a7)' : 'var(--muted)'}">${ANS === 'ok' ? '✓ Stimmt — Größenordnung sitzt.' : 'Noch nicht. Einheit prüfen und den Rechenweg aufklappen.'}</span>` : ''}`}</div>
    <div class="row" style="gap:8px"><button class="btn primary grow" data-act="done">${u.cards.length} Karten in die Eule</button>${nextBtn('bio')}</div></section>`;
}
const BODY = { bio: bodyBio, say: bodySay, phrase: bodyPhrase, pos: bodyPos, fermi: bodyFermi, case: bodyCase, read: bodyRead, bg: bodyBg };

function render() {
  if (!D.G.length) { app.innerHTML = head() + '<section class="card">Keine Inhalte geladen.</section>'; return; }
  app.innerHTML = head() + (FIN ? bodyFin() : BODY[MODE] ? BODY[MODE]() : '') + footer();
}

function caseBox() {
  if (!(D.cases || []).length) return '';
  return `<details class="card"><summary><b>Die drei Cases</b> <span class="small muted">· stehen vorab fest</span></summary>
    <div class="stack" style="gap:12px;margin-top:10px">
      ${D.cases.map(c => `<div><b>${c.em} ${esc(c.t)}</b><br><span class="small">${esc(c.p)}</span>
        <ul class="small muted" style="margin:6px 0 0;padding-left:18px;line-height:1.5">${c.k.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}
      ${(D.plan || []).length ? `<div><b class="small">Ablauf</b>${D.plan.map(([t, x]) => `<br><span class="small"><b>${esc(t)}</b> · ${esc(x)}</span>`).join('')}</div>` : ''}
      <span class="small muted">Die vollständigen Unterlagen gibt es erst vor Ort, das Team wird bei der Ankunft gebildet.</span>
    </div></details>`;
}
function notes() {
  const ds = Object.keys(B.days).filter(d => B.days[d].note).sort().reverse().slice(0, 8);
  if (!ds.length) return '';
  return `<details class="card"><summary><b>Deine Notizen</b></summary><div class="stack" style="gap:10px;margin-top:8px">
    ${ds.map(d => `<div><span class="small muted">${d}</span><br><span class="small" style="white-space:pre-wrap">${esc(B.days[d].note)}</span></div>`).join('')}
    </div></details>`;
}

function pushEule() {
  if (!window.EULE) return;
  if (MODE === 'read') { const g = pick('read'); for (const [q, a] of g.cards) EULE.push({ src: 'bcc', ctx: 'Case Competition · ' + g.t, q, a }); }
  if (MODE === 'bg') { const b = pick('bg'); for (const [q, a] of b.cards) EULE.push({ src: 'bcc', ctx: 'Case Competition · ' + b.t, q, a }); }
  if (MODE === 'bio') { const u = pick('bio'); for (const [q, a] of u.cards) EULE.push({ src: 'bcc', ctx: 'Biochemie · ' + u.t, q, a }); }
}

app.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const a = b.dataset.act;
  const grab = () => { const el = document.getElementById('bc-note'); if (el) NOTE = el.value; };
  if (a === 'clock') { grab(); if (RUN) stopClock(); else startClock(); render(); return; }
  if (a === 'reset') { stopClock(); LEFT = 600; render(); return; }
  if (a === 'mode') { grab(); FIN = false; MODE = b.dataset.k; SHOW = false; PI = 0; HIT = {}; NOTE = ''; ANS = ''; render(); scrollTo(0, 0); return; }
  if (a === 'again') { FIN = false; render(); scrollTo(0, 0); return; }
  if (a === 'show') { grab(); SHOW = true; render(); return; }
  if (a === 'num') {
    const u = pick('bio'), el = document.getElementById('bc-num'), v = parseFloat((el && el.value || '').replace(',', '.'));
    if (!isFinite(v)) { toast('Zahl eintragen'); return; }
    ANS = Math.abs(v - u.q.a) <= u.q.tol ? 'ok' : 'no';
    if (ANS === 'ok' && window.toast) toast('✓ richtig');
    render(); return;
  }
  if (a === 'hit') { HIT[b.dataset.i] = !HIT[b.dataset.i]; render(); return; }
  if (a === 'mini') { startMini(+b.dataset.s, b.dataset.l || ''); return; }
  if (a === 'pnext') { PI++; SHOW = false; render(); return; }
  if (a === 'eule') {
    const groups = X.PHRASE, s = state(), off = (dayNo() + (s.adv.phrase || 0)) * 6;
    const flat = []; groups.forEach(g => g.it.forEach(([de, en]) => flat.push([g.g, de, en])));
    const cur = flat[(off + PI * 5) % flat.length];
    if (window.EULE) { EULE.push({ src: 'bcc', ctx: 'Case Competition · ' + cur[0], q: cur[1], a: cur[2] }); toast('🦉 gemerkt'); }
    return;
  }
  if (a === 'done') {
    grab();
    if (NOTE && (MODE === 'case' || MODE === 'fermi')) { const s = state(); s.note = (s.note ? s.note + '\n\n' : '') + NOTE; }
    pushEule(); tick(MODE); FIN = true; SHOW = false; PI = 0; HIT = {}; NOTE = ''; ANS = '';
    if (window.toast) toast('✓ Einheit erledigt');
    save(); render(); scrollTo(0, 0); return;
  }
  if (a === 'more') { const k = b.dataset.k; next(k); FIN = false; MODE = k; SHOW = false; PI = 0; HIT = {}; NOTE = ''; ANS = ''; render(); scrollTo(0, 0); return; }
});
render();
