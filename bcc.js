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

const PFAD = window.BCCPFAD || [];
/* 28.12.2026: drei Tiefenstufen je Baustein (bcc-tief.js). lv 1 Überblick · 2 Vertiefung · 3 Prüfung. */
const TIEF = window.BCCTIEF || {}, PRUEF = window.BCCPRUEF || {}, SYN = window.BCCSYN || [];
const LV = [null,
  { n: 'Überblick', em: '📖', s: 'Lesen, zuklappen, selbst sagen' },
  { n: 'Vertiefung', em: '🔬', s: 'Zwei Schritte mehr: Mechanismus, Zahlen, Grenzfälle' },
  { n: 'Prüfung', em: '🎯', s: 'Kein Text: alle Fragen am Stück, dazu eine Transferfrage' }];
const hatTief = id => !!(TIEF[id] && TIEF[id].st);
/* 29.12.2026, Julian: der Wettbewerb läuft auf Englisch, also soll der Stoff auch so im Kopf liegen.
   EN[id] ersetzt Titel, Schritte und Zusammenfassung; fehlt die Übersetzung, bleibt der deutsche Text. */
const EN = window.BCCEN || {};
const enAn = () => !!B.en && Object.keys(EN).length > 0;
function unitTxt(u) { const e = enAn() && EN[u.id]; return e ? Object.assign({}, u, { t: e.t || u.t, st: e.st || u.st, sum: e.sum || u.sum, x: e.x || u.x }) : u; }
const stepsOf = (u, lv) => lv >= 2 && hatTief(u.id) ? u.st.concat(TIEF[u.id].st) : u.st;
const maxLv = id => (B.st[id] || {}).lv || 0;

const MODES = {
  step: { em: '🪜', t: 'Schritt für Schritt', s: 'Kurz lesen, zuklappen, selbst zusammenfassen, am Ende auflösen', list: () => PFAD },
  say: { em: '🗣', t: 'Sprechen mit Gerüst', s: 'Laut antworten, dann mit der Musterantwort vergleichen', list: () => X.SAY },
  phrase: { em: '💬', t: 'Sprachbausteine', s: 'Deutsche Absicht, englische Wendung — selbst sagen, dann aufdecken', list: () => X.PHRASE },
  pos: { em: '⚖️', t: 'Position beziehen', s: '60 Sekunden dafür, 60 dagegen', list: () => X.POS },
  fermi: { em: '🧮', t: 'Zahl schätzen', s: 'Überschlag laut rechnen, dann vergleichen', list: () => X.FERMI },
  case: { em: '🧩', t: 'Case-Struktur', s: 'Struktur in Stichworten, dann die Lösungsskizze', list: () => D.C },
  read: { em: '📚', t: 'Grundlagen', s: 'Kurz lesen, prüfen, Karten in die Eule', list: () => D.G },
  bg: { em: '🧠', t: 'Hintergrund', s: 'Zum Mitreden: Fakten, die am Tisch gebraucht werden', list: () => X.BG },
  bio: { em: '🧪', t: 'Biochemie & Formeln', s: 'Die Grundlagen hinter Myco und Bluu — mit Rechenweg und Aufgabe', list: () => window.BCCBIO || [] }
};
/* 25.12.2026, Julian: zu viel Lesen, es bleibt nichts hängen. Der Lernweg ist jetzt Standard, danach Sprechen und Produzieren.
   Die drei alten Lesetexte bleiben nur zum Nachschlagen. */
const ROT = ['say', 'phrase', 'case', 'say', 'fermi', 'pos'];
const LESEN = ['read', 'bg', 'bio'];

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
const modeOfDay = () => PFAD.length ? 'step' : 'say'; // Biochemie jeden Tag zuerst, die anderen Formate schlägt suggest() reihum vor
const items = k => MODES[k].list() || [];
function pick(k) { const l = items(k); if (!l.length) return null; const s = state(); return l[(dayNo() + (s.adv[k] || 0)) % l.length]; }
/* Abhaken zählt die Einheit und legt gleich die nächste Aufgabe bereit (24.12.2026: vorher kam nach dem Ende dieselbe noch einmal). */
function tick(k) { const s = state(); if (!s.done.includes(k)) s.done.push(k); B.n[k] = (B.n[k] || 0) + 1; s.adv[k] = (s.adv[k] || 0) + 1; save(); }
const didToday = k => state().done.includes(k);
function next(k) { const s = state(); s.adv[k] = (s.adv[k] || 0) + 1; save(); }

let ANS = '', FIN = false, LAST = null;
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
  <div class="chips" style="margin:2px 0 6px"${MODE === 'step' && !FIN && B.run && B.run.ph !== 'start' ? ' hidden' : ''}>${Object.keys(MODES).filter(k => !LESEN.includes(k)).map(k => `<button class="chip${k === MODE ? ' on' : ''}" data-act="mode" data-k="${k}">${MODES[k].em} ${esc(MODES[k].t)}${didToday(k) ? ' ✓' : ''}</button>`).join('')}</div>`;
}
const nachlesen = () => `<details class="card"${LESEN.includes(MODE) ? ' open' : ''}><summary><b>Zum Nachlesen</b> <span class="small muted">· die längeren Texte</span></summary>
  <div class="chips" style="margin-top:10px">${LESEN.map(k => `<button class="chip${k === MODE ? ' on' : ''}" data-act="mode" data-k="${k}">${MODES[k].em} ${esc(MODES[k].t)}</button>`).join('')}</div></details>`;
const footer = () => {
  const tot = Object.keys(MODES).reduce((a, k) => a + (B.n[k] || 0), 0);
  return `${MODE === 'step' ? leiter() : ''}${window.ZEIT ? ZEIT.podFeld([['bcc', 'Kalundborg']], 'bcc') : ''}${nachlesen()}${caseBox()}${notes()}<section class="card" style="text-align:center"><span class="small muted">Insgesamt ${tot} Einheiten${Object.keys(MODES).filter(k => B.n[k]).length ? ' · ' + Object.keys(MODES).filter(k => B.n[k]).map(k => MODES[k].em + ' ' + B.n[k]).join(' · ') : ''}</span></section>`;
};
const nextBtn = k => `<button class="btn sm" data-act="more" data-k="${k}">➕ Nächste Einheit</button>`;

function bodyFin() {
  const st = MODE === 'step', nu = st && nextUnit(), k = suggest(), rest = LEFT > 0 && LEFT < 600;
  return `<section class="card" style="border-color:var(--calm)"><h3 style="margin:0">✓ ${esc(MODES[MODE].t)} erledigt</h3>
    <span class="small muted">${rest ? 'Noch ' + mmss(LEFT) + ' auf der Uhr.' : 'Für heute zählt der Tag.'} Weiter, oder Schluss für heute?</span>
    ${st && LAST && maxLv(LAST) < 3 ? `<button class="btn primary" data-act="st-pick" data-id="${LAST}" data-lv="${maxLv(LAST) + 1 === 2 && !hatTief(LAST) ? 3 : maxLv(LAST) + 1}">${LV[maxLv(LAST) + 1 === 2 && !hatTief(LAST) ? 3 : maxLv(LAST) + 1].em} Gleicher Baustein, Stufe ${LV[maxLv(LAST) + 1 === 2 && !hatTief(LAST) ? 3 : maxLv(LAST) + 1].n}</button>` : ''}
    ${st ? `<button class="btn${LAST && maxLv(LAST) < 3 ? '' : ' primary'}" data-act="again">Nächster Baustein: ${nu.em} ${esc(nu.t)}</button>` : ''}
    ${k ? `<button class="btn${st ? '' : ' primary'}" data-act="mode" data-k="${k}">Weiter: ${MODES[k].em} ${esc(MODES[k].t)}</button>` : ''}
    ${st ? '' : `<button class="btn${k ? '' : ' primary'}" data-act="again">${MODES[MODE].em} ${MODE === 'phrase' ? 'Acht neue Wendungen' : 'Gleiches Format, neue Aufgabe'}</button>`}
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
/* ---------- Schritt für Schritt ----------
   Ein Baustein: vier Häppchen → je eine eigene Zusammenfassung → alles in zwei, drei Sätzen → Auflösung → eine Aufgabe.
   B.st[id] = { d, n } erledigt · B.wd['id:schritt'] = { due, iv } Einzelschritte, die an späteren Tagen vorweg abgefragt werden
   B.run = laufender Baustein, überlebt ein Neuladen. */
B.st = B.st || {}; B.wd = B.wd || {};
const unit = id => { const u = PFAD.find(x => x.id === id); return u ? unitTxt(u) : u; };
const addD = n => { const d = new Date(today() + 'T12:00:00'); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
/* 28.12.2026: Schlüssel sind ':0..n' die Schritte (inkl. Vertiefung), ':x' und ':x2' die Aufgaben, ':p' die Transferfrage */
const wdAsk = k => {
  const [id, i] = k.split(':'), u = unit(id); if (!u) return null;
  if (i === 'x') return u.x ? { u, q: u.x[0], a: u.x[1] } : null;
  if (i === 'x2') { const t = TIEF[id] && TIEF[id].x2; return t ? { u, q: t[0], a: t[1] } : null; }
  if (i === 'p') { const t = PRUEF[id]; return t ? { u, q: t[0], a: t[1] } : null; }
  const st = stepsOf(u, 2)[+i]; return st ? { u, q: st[2], a: st[3] } : null;
};
const wdDue = () => Object.keys(B.wd).filter(k => B.wd[k].due <= today() && wdAsk(k)).sort((a, b) => B.wd[a].due < B.wd[b].due ? -1 : 1);
function nextUnit() { return unitTxt(PFAD.find(u => !B.st[u.id]) || PFAD.slice().sort((a, b) => B.st[a.id].d < B.st[b.id].d ? -1 : 1)[0]); }
function startUnit(id, lv) {
  const u = unit(id); lv = +lv || Math.min(3, Math.max(1, maxLv(id) + 1)); if (lv === 2 && !hatTief(id)) lv = 3;
  B.run = { id, lv, ph: 'start', i: 0, tx: stepsOf(u, lv).map(() => ''), all: '', ok: {}, w: wdDue().slice(0, 4), wi: 0, show: false }; save();
}
/* Prüfungsstufe: alle Fragen des Bausteins, dann Transfer, am Schluss der englische Satz */
function pruefList(u) {
  const out = stepsOf(u, 2).map((s, i) => ({ k: u.id + ':' + i, q: s[2], a: s[3] }));
  if (u.x) out.push({ k: u.id + ':x', q: u.x[0], a: u.x[1] });
  const t = TIEF[u.id] && TIEF[u.id].x2; if (t) out.push({ k: u.id + ':x2', q: t[0], a: t[1] });
  const p = PRUEF[u.id]; if (p) out.push({ k: u.id + ':p', q: p[0], a: p[1], hart: 1 });
  return out;
}
/* Kapitelfrage: erscheint, wenn alle Bausteine des Kapitels mindestens einmal durch sind */
function synFor(u) {
  const s = SYN.find(x => x.b === u.b); if (!s) return null;
  return PFAD.filter(x => x.b === u.b).every(x => B.st[x.id]) ? s : null;
}
function runNow() { if (!B.run || !unit(B.run.id)) startUnit(nextUnit().id); const r = B.run; if (r.ph === 'start' && !r.wi && r.d !== today()) { r.w = wdDue().slice(0, 4); r.d = today(); } return r; }
/* gewusst: Abstand wächst · nicht gewusst: morgen wieder. */
/* 25.12.2026: nichts fällt mehr nach 40 Tagen heraus. 28.12.2026, Julian: auch Gewusstes wird geplant, nur mit mehr
   Abstand (erstes Mal 4 Tage, „Leicht" 14). Vorher kam es nicht extra wieder. */
const wdOpt = c => ({ alt: c.iv, faellig: c.due ? new Date(c.due + 'T12:00').getTime() : 0, frueher: 1 });
/* Knöpfe wie bei StB (26.12.2026). gew = schon gewählte Note in der Auflösung */
const wdKn = (act, i, k, gew) => { const c = B.wd[k] || {}; return ABSTAND.knoepfe({ attr: g => `data-act="${act}" data-i="${i}" data-v="${g}"${gew !== undefined ? ` aria-pressed="${gew === g}"` : ''}`,
  wann: g => ABSTAND.text(ABSTAND.vorschau(c, g, wdOpt(c))), haupt: gew === undefined ? 3 : gew || 9 }); };
const alsNote = v => v === true ? 3 : v === false ? 1 : v || null; // angefangene Bausteine von früher
function wdSet(k, ok, neu, g) {
  const w = B.wd[k]; if (w && w.x) return;
  const c = w || (B.wd[k] = {}), iv = ABSTAND.note(c, g || (ok ? 3 : 1), wdOpt(c));
  c.iv = iv; c.due = addD(iv);
  if (!neu && window.EULE && (!ok || c.S < 45)) { const x = wdAsk(k); if (x) EULE.push({ src: 'bcc', ctx: 'Biochemie · ' + x.u.t, q: x.q, a: x.a, ref: k }); }
}
{ let i = 0; for (const id of Object.keys(B.st)) if (unit(id) && unit(id).x && !B.wd[id + ':x']) B.wd[id + ':x'] = { iv: 4, due: addD(1 + (i++ >> 1)) }; }
/* Einmalig: Gewusstes aus schon fertigen Bausteinen nachholen, höchstens drei pro Tag, damit kein Berg entsteht */
if (!B.wdAlle) { let i = 0; for (const u of PFAD) if (B.st[u.id]) u.st.forEach((_, n) => { const k = u.id + ':' + n; if (!B.wd[k]) B.wd[k] = { iv: 4, due: addD(1 + Math.floor(i++ / 3)) }; }); B.wdAlle = 1; if (i) save(); }
const feld = (v, ph) => `<textarea class="input" id="bc-st" rows="3" placeholder="${ph}">${esc(v)}</textarea><button class="btn sm" data-act="st-mic" style="align-self:flex-start">🎙 Diktieren</button>`;
function bodyStep() {
  if (!PFAD.length) return '';
  const r = runNow(), u = unit(r.id), ST = stepsOf(u, r.lv || 1), s = ST[r.i], n = ST.length;
  const kopf = `<div class="row spread"><span class="eyebrow">${u.em} ${esc(u.b)}</span><span class="small muted">Baustein ${PFAD.findIndex(x => x.id === u.id) + 1}/${PFAD.length}</span></div><h3 style="margin:0;font-size:20px">${esc(u.t)}</h3>`;
  const punkte = `<div class="stp">${ST.map((_, i) => `<i class="${i < r.i || !['read', 'write'].includes(r.ph) ? 'on' : i === r.i ? 'now' : ''}"></i>`).join('')}<i class="${['end', 'x'].includes(r.ph) ? 'on' : r.ph === 'all' ? 'now' : ''}"></i></div>`;
  const card = x => `<section class="card">${kopf}${x}</section>`;
  if (r.ph === 'start' && r.w.length > r.wi) {
    const w = wdAsk(r.w[r.wi]);
    if (w) return `<section class="card"><div class="row spread"><span class="eyebrow">Aufwärmen · ${esc(w.u.t)}</span><span class="small muted">${r.wi + 1}/${r.w.length}</span></div>
      <p style="margin:6px 0;font-size:18px"><b>${esc(KARTE.q(w.q, w.a))}</b></p>${r.show ? `<div class="ans">${esc(KARTE.a(w.q, w.a))}</div>${KARTE.btn({ del: r.w[r.wi], q: KARTE.q(w.q, w.a), q0: w.q, a: w.a, ctx: 'Biochemie · ' + w.u.t, shown: true })}${wdKn('st-wd', r.wi, r.w[r.wi])}` : `<span class="small muted">Wiederholung. Erst selbst antworten.</span><button class="btn primary" data-act="st-show">Antwort zeigen</button>`}</section>`;
  }
  if (r.ph === 'start') {
    const lv = r.lv || 1, m = maxLv(u.id);
    const chips = [1, 2, 3].map(x => `<button class="chip${lv === x ? ' on' : ''}" data-act="st-lv" data-v="${x}" ${x === 2 && !hatTief(u.id) ? 'disabled title="Für diesen Baustein gibt es keine Vertiefung"' : ''} aria-pressed="${lv === x}">${LV[x].em} ${LV[x].n}${m >= x ? ' ✓' : ''}</button>`).join('');
    return card(`<div class="chips">${chips}</div><span class="small muted">${esc(LV[lv].s)} · ${lv === 3 ? pruefList(u).length + ' Fragen' : n + ' Schritte'}${m ? ' · zuletzt ' + LV[m].n : ''}</span>
      ${lv === 3 ? '<button class="btn primary" data-act="st-pr">Abfrage starten</button>'
        : `<button class="btn primary" data-act="st-go">${lv === 2 ? 'Vertiefung lesen' : 'Auffrischen: Häppchen lesen'}</button><button class="btn" data-act="st-test">Kenne ich noch: direkt abfragen</button>`}`);
  }
  if (r.ph === 'pr') {
    const L = pruefList(u), syn = synFor(u), tot = L.length + (syn ? 1 : 0);
    if (r.i >= L.length) {
      if (syn && !r.synDone) return card(`<span class="eyebrow">Kapitelfrage · ${esc(u.b)}</span><span class="small muted">Frage ${tot}/${tot} · verbindet mehrere Bausteine</span>
        <p style="margin:6px 0;font-size:18px"><b>${esc(syn.q)}</b></p>
        ${r.show ? `<div class="ans" style="line-height:1.6">${esc(syn.a)}</div><button class="btn primary" data-act="st-syn">Weiter</button>`
          : '<span class="small muted">Erst laut antworten, am besten auf Englisch.</span><button class="btn primary" data-act="st-show">Antwort zeigen</button>'}`);
      return card(`<span class="eyebrow">Letzter Schritt</span><p style="margin:0;font-size:18px"><b>Erklär ${esc(u.t)} in 30 Sekunden auf Englisch.</b></p>
        <span class="small muted">So, wie du es am Tisch sagen würdest. Erst reden, dann vergleichen.</span>
        <div style="text-align:center;font-size:34px" class="mono" id="bc-mini">0:30</div>
        <button class="btn" data-act="mini" data-s="30">▶ 30 Sekunden</button>
        ${r.show ? `<div class="ans" style="line-height:1.6">${esc(u.en)}</div>
          <span class="small muted">Ein Satz, der am Tisch sitzt. Hattest du den Kern drin?</span>
          <div class="row" style="gap:8px"><button class="btn sm" data-act="st-say" aria-label="Vorlesen">🔊</button><button class="btn primary grow" data-act="st-fin">Baustein fertig</button></div>`
          : '<button class="btn primary" data-act="st-show">Vergleichssatz zeigen</button>'}`);
    }
    const q = L[r.i];
    return card(`<span class="eyebrow">${q.hart ? 'Transfer · Klausurniveau' : 'Abfrage'}</span><span class="small muted">Frage ${r.i + 1}/${tot}</span>
      <p style="margin:6px 0;font-size:18px"><b>${esc(q.q)}</b></p>
      ${r.show ? `<div class="ans" style="line-height:1.6">${esc(q.a)}</div>${wdKn('st-prok', r.i, q.k, alsNote(r.ok[r.i]))}`
        : '<span class="small muted">Erst selbst antworten, dann aufdecken.</span><button class="btn primary" data-act="st-show">Antwort zeigen</button>'}`);
  }
  if (r.ph === 'read') return card(`${punkte}<span class="small muted">Schritt ${r.i + 1} von ${n}</span><b style="font-size:17px">${esc(s[0])}</b>
    <p style="margin:0;font-size:18px;line-height:1.6">${esc(s[1])}</p><button class="btn primary" data-act="st-zu">Zuklappen und selbst sagen</button>`);
  if (r.ph === 'write') return card(`${punkte}<span class="small muted">Schritt ${r.i + 1} von ${n} · ${esc(s[0])}</span><p style="margin:0;font-size:18px"><b>${esc(s[2])}</b></p>
    ${feld(r.tx[r.i], 'In eigenen Worten, ein Satz. Oder laut sagen.')}
    <div class="row" style="gap:8px"><button class="btn sm" data-act="st-auf">Häppchen ansehen</button><button class="btn primary grow" data-act="st-next">Weiter</button></div>`);
  if (r.ph === 'all') return card(`${punkte}<p style="margin:0;font-size:18px"><b>Jetzt alles zusammen: Was ist der rote Faden?</b></p><span class="small muted">Zwei, drei Sätze aus dem Kopf: ${ST.map(x => esc(x[0])).join(' · ')}</span>
    ${feld(r.all, 'Als würdest du es jemandem im Team erklären')}<button class="btn primary" data-act="st-end">Auflösen</button>`);
  if (r.ph === 'end') return card(`${punkte}<span class="small muted">Vergleiche den Inhalt, nicht den Wortlaut. Lücken kommen morgen wieder, Gewusstes mit mehr Abstand.</span>
    ${ST.map((x, i) => `<div class="stv"><b class="small">${esc(x[2])}</b><span class="small muted">${r.tx[i].trim() ? 'Du: ' + esc(r.tx[i].trim()) : 'Du: laut gesagt'}</span><span>${esc(KARTE.a(x[2], x[3]))}</span>${KARTE.btn({ q: x[2], a: x[3], ctx: 'Biochemie · ' + u.t, shown: true, nurA: 1 })}${wdKn('st-ok', i, r.id + ':' + i, alsNote(r.ok[i]))}</div>`).join('')}
    <div class="stv" style="border-color:var(--calm)"><b class="small">Der rote Faden</b>${r.all.trim() ? `<span class="small muted">Du: ${esc(r.all.trim())}</span>` : ''}<span style="line-height:1.55">${esc(u.sum)}</span></div>
    <div class="row" style="gap:8px;align-items:flex-start"><button class="btn sm" data-act="st-say" aria-label="Vorlesen">🔊</button><span class="small"><b>Auf Englisch:</b> ${esc(u.en)}</span></div>
    ${u.pj ? `<span class="small muted">🧫 Fürs Projekt: ${esc(u.pj)}</span>` : ''}
    <button class="btn primary" data-act="${u.x ? 'st-x' : 'st-fin'}">${u.x ? 'Noch eine Aufgabe' : 'Baustein fertig'}</button>`);
  return card(`${punkte}<span class="eyebrow">Klausurniveau</span><p style="margin:0;font-size:18px"><b>${esc(u.x[0])}</b></p>
    ${r.show ? `<div class="ans" style="line-height:1.6">${esc(u.x[1])}</div>${wdKn('st-xok', 'x', r.id + ':x', alsNote(r.ok.x))}` : '<span class="small muted">Erst selbst festlegen, dann aufdecken.</span><button class="btn primary" data-act="st-show">Lösung zeigen</button>'}
    ${r.show ? '<button class="btn primary" data-act="st-fin">Baustein fertig</button>' : ''}`);
}
/* Übersicht aller Bausteine, jeder ist frei wählbar */
function leiter() {
  const g = [...new Set(PFAD.map(u => u.b))], n = PFAD.filter(u => B.st[u.id]).length, w = Object.keys(B.wd).length;
  const enN = PFAD.filter(u => EN[u.id]).length;
  const tief = PFAD.filter(u => maxLv(u.id) >= 2).length, pr = PFAD.filter(u => maxLv(u.id) >= 3).length;
  return `<details class="card"><summary><b>Alle Bausteine</b> <span class="small muted">· ${n} von ${PFAD.length} geschafft${tief ? ' · 🔬 ' + tief : ''}${pr ? ' · 🎯 ' + pr : ''}${w ? ' · ' + w + ' Karten in Wiederholung' : ''}</span></summary>
    ${Object.keys(EN).length ? `<div class="row spread" style="margin-top:10px"><span class="small"><b>🇬🇧 Auf Englisch lernen</b><br><span class="muted">${enN} von ${PFAD.length} Bausteinen übersetzt, der Rest bleibt deutsch</span></span><button class="chip${enAn() ? ' on' : ''}" data-act="st-en" aria-pressed="${enAn()}">${enAn() ? 'An' : 'Aus'}</button></div>` : ''}
    <span class="small muted" style="margin-top:8px;display:block">Jeder Baustein hat drei Stufen: 📖 Überblick, 🔬 Vertiefung, 🎯 Prüfung. Die Punkte zeigen, wie weit du bist.</span><div class="stack" style="gap:14px;margin-top:12px">
    ${g.map(b => { const l = PFAD.filter(u => u.b === b); return `<div class="stack" style="gap:6px"><span class="small"><b>${esc(b)}</b> <span class="muted">${l.filter(u => B.st[u.id]).length}/${l.length}</span></span><div class="chips">${l.map(v => { const u = unitTxt(v); return `<button class="chip${B.run && B.run.id === u.id ? ' on' : ''}" data-act="st-pick" data-id="${u.id}" title="${esc(u.t)}${maxLv(u.id) ? ' · ' + LV[maxLv(u.id)].n : ''}">${u.em} ${esc(u.t)}${maxLv(u.id) ? ' <span class="lvd">' + '•'.repeat(maxLv(u.id)) + '</span>' : ''}</button>`; }).join('')}</div></div>`; }).join('')}</div></details>`;
}
function stepAct(a, b) {
  const r = runNow(), el = document.getElementById('bc-st'), g = +b.dataset.v;
  if (el) { if (r.ph === 'write') r.tx[r.i] = el.value; if (r.ph === 'all') r.all = el.value; }
  if (a === 'st-pick') { startUnit(b.dataset.id, b.dataset.lv); FIN = false; }
  else if (a === 'st-lv') { startUnit(r.id, b.dataset.v); }
  else if (a === 'st-pr') { r.ph = 'pr'; r.i = 0; r.show = false; r.ok = {}; }
  else if (a === 'st-prok') { const L = pruefList(unit(r.id)); wdSet(L[r.i].k, g > 1, false, g); r.i++; r.show = false; }
  else if (a === 'st-syn') { r.synDone = 1; r.show = false; }
  else if (a === 'st-en') { B.en = !B.en; if (B.run) B.run.tx = stepsOf(unit(B.run.id), B.run.lv || 1).map((_, i) => B.run.tx[i] || ''); toast(B.en ? '🇬🇧 Englisch an' : 'Deutsch an'); }
  else if (a === 'st-show') r.show = true;
  else if (a === 'st-wd') { wdSet(r.w[r.wi], g > 1, false, g); r.wi++; r.show = false; }
  else if (a === 'st-go' || a === 'st-test') { r.test = a === 'st-test'; r.ph = r.test ? 'write' : 'read'; if (!RUN && LEFT > 0) startClock(); }
  else if (a === 'st-zu') r.ph = 'write';
  else if (a === 'st-auf') r.ph = 'read';
  else if (a === 'st-next') { if (r.i + 1 < stepsOf(unit(r.id), r.lv || 1).length) { r.i++; r.ph = r.test ? 'write' : 'read'; } else r.ph = 'all'; }
  else if (a === 'st-end') r.ph = 'end';
  else if (a === 'st-ok') r.ok[b.dataset.i] = g;
  else if (a === 'st-xok') r.ok.x = g;
  else if (a === 'st-x') { r.ph = 'x'; r.show = false; }
  else if (a === 'st-say') { try { const m = new SpeechSynthesisUtterance(unit(r.id).en); m.lang = 'en-GB'; speechSynthesis.cancel(); speechSynthesis.speak(m); } catch { /* ohne Sprachausgabe */ } return; }
  else if (a === 'st-mic') { if (el) { b.textContent = '🎙 Höre zu …'; dictate('de-DE', t => { const f = document.getElementById('bc-st'); if (f) { f.value = (f.value.trim() ? f.value.trim() + ' ' : '') + t; f.dispatchEvent(new Event('input', { bubbles: true })); } }, () => { b.textContent = '🎙 Diktieren'; }); } return; }
  else if (a === 'st-fin') {
    const u = unit(r.id);
    for (const [i, w0] of Object.entries(r.ok)) { const g = alsNote(w0), ok = g > 1; if (!g) continue; wdSet(r.id + ':' + i, ok, true, g); if (!ok && window.EULE) { const w = wdAsk(r.id + ':' + i); EULE.push({ src: 'bcc', ctx: 'Biochemie · ' + u.t, q: w.q, a: w.a, ref: r.id + ':' + i }); } }
    LAST = r.id;
    B.st[r.id] = { d: today(), n: ((B.st[r.id] || {}).n || 0) + 1, lv: Math.max(maxLv(r.id), r.lv || 1) }; B.run = null; tick('step'); FIN = true;
    toast(r.lv === 3 ? '✓ Prüfungsstufe geschafft' : '✓ Baustein geschafft');
  }
  save(); render(); if (!['st-ok', 'st-xok', 'st-show'].includes(a)) scrollTo(0, 0);
  const f = document.getElementById('bc-st'); if (f && (a === 'st-zu' || a === 'st-next') && matchMedia('(pointer:fine)').matches) f.focus();
}
addEventListener('karte', render);
app.addEventListener('input', e => { if (e.target.id !== 'bc-st' || !B.run) return; if (B.run.ph === 'write') B.run.tx[B.run.i] = e.target.value; else if (B.run.ph === 'all') B.run.all = e.target.value; save(); });

const BODY = { step: bodyStep, bio: bodyBio, say: bodySay, phrase: bodyPhrase, pos: bodyPos, fermi: bodyFermi, case: bodyCase, read: bodyRead, bg: bodyBg };

function render() {
  if (!D.G.length) { app.innerHTML = head() + '<section class="card">Keine Inhalte geladen.</section>'; return; }
  const auf = [...app.querySelectorAll('details')].map(d => d.open);   // 29.12.2026: offene Klapplisten bleiben offen
  app.innerHTML = head() + (FIN ? bodyFin() : BODY[MODE] ? BODY[MODE]() : '') + footer();
  const n = app.querySelectorAll('details'); if (n.length === auf.length) n.forEach((d, i) => { d.open = auf[i]; });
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
  if (a.startsWith('st-')) { stepAct(a, b); return; }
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

/* Schnittstelle für die Tagesrunde (runde.js) */
window.RUNDEN = {
  key: 'echo-bcc', karte: id => B.wd[id], save: () => save(),
  weiter(id) { const r = B.run; if (r && r.w) { r.w = r.w.filter((x, i) => i < r.wi || x !== id); r.show = false; save(); } render(); },
  due: () => wdDue().map(k => { const w = wdAsk(k), c = B.wd[k]; return { id: k, q: w.q, a: w.a, ctx: w.u.t, S: c.S || c.iv, L: c.L || (new Date(c.due + 'T12:00').getTime() - (c.iv || 1) * 864e5) }; }),
  note(k, g) { wdSet(k, g > 1, false, g); save(); gainXP('bcc', g > 1 ? 3 : 1); },
};
