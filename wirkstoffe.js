/* Echo · Wirkstoffe lernen: jeden Monat 5 neu zugelassene Wirkstoffe aus dem Zulassungs-Radar.
   Steckbrief lesen → vorbereitete Karten gehen in die Wiederholung (wachsende Abstände) → eigene Rückfragen an die KI,
   jede Antwort endet mit einer Karte, die ebenfalls in die Wiederholung geht.
   Fällige Karten bietet Eule morgens als freiwilliges Extra an; sie zählen nicht zur Abendrunde und nicht zu Eules Pflichtabfrage.
   Storage 'echo-wirkstoffe' = { cards: { id: { q, a, did, src: 'basis'|'frage', b, due, n, lapses } }, read: { did: day }, asks: { did: [{ q, a, t, cid }] }, days: { day: n } } */
'use strict';
const KEY = 'echo-wirkstoffe';
const D = window.WS_DATA || { monate: [] };
const BIL = (window.ZL_BILANZ || { eintraege: [] }).eintraege;
const S = Object.assign({ cards: {}, read: {}, asks: {}, days: {} }, LS.get(KEY, {}) || {});
const save = () => { S.updated = Date.now(); LS.set(KEY, S); };
const ALL = D.monate.flatMap(m => m.wirkstoffe.map(w => Object.assign({ monat: m.monat, mtitel: m.titel }, w)));
const BY = Object.fromEntries(ALL.map(w => [w.id, w]));
const GAP = [1, 3, 7, 16, 35, 80]; // alte Leiter, nur noch zum Übernehmen des Lernstands; Abstände kommen aus abstand.js
const due = () => Object.entries(S.cards).filter(([, c]) => c.due <= today());
const app = document.getElementById('app');
let V = { view: 'home' }, REV = null, ASK = null;

const known = did => { const cs = Object.values(S.cards).filter(c => c.did === did); return { n: cs.length, sitzt: cs.filter(c => c.b >= 2).length }; };
const bil = did => BIL.find(b => b.id === did);
const sig = v => (v > 0 ? '+' : v < 0 ? '−' : '±') + Math.abs(Math.round(v)) + ' %';

function home() {
  const d = due().length, last = D.monate[0];
  return `<div class="topbar"><a class="link" href="zulassungen.html">← Zulassungs-Radar</a><a class="link small" href="index.html">Echo</a></div>
  <header class="stack" style="gap:4px"><span class="eyebrow">💊 Wirkstoffe lernen</span><h1>${esc(last ? last.titel : 'Wirkstoffe')}</h1>
    <span class="small muted">${esc(last ? last.intro : '')}</span></header>
  ${d ? `<button class="card" data-act="rev" style="text-align:left;border:2px solid var(--gold)"><div class="row spread"><b>🔁 ${d} Karte${d === 1 ? '' : 'n'} fällig</b><span class="small muted">freiwillig, 2–3 Minuten</span></div></button>` : `<span class="small muted" style="padding:0 4px">Keine Karte fällig. ${Object.keys(S.cards).length ? 'Die nächste Wiederholung kommt von selbst.' : 'Steckbrief lesen, dann gehen die Karten in die Wiederholung.'}</span>`}
  ${D.monate.map((m, mi) => `<h3 style="margin:8px 4px 0">${esc(m.titel)}</h3>${m.wirkstoffe.map(w => { const k = known(w.id), r = S.read[w.id];
    return `<button class="card" data-act="open" data-v="${w.id}" style="text-align:left;padding:14px 16px;gap:6px"><div class="row spread"><span><b>${esc(w.name)}</b> <span class="muted">· ${esc(w.marke)}</span></span><span class="small muted">${r ? (k.n ? `${k.sitzt}/${k.n} sitzen` : '✓') : 'neu'}</span></div>
      <span class="small muted">${esc(w.thema)} · ${esc(w.zulassung)}</span>${mi === 0 && !r ? `<span class="small">${esc(w.warum)}</span>` : ''}</button>`; }).join('')}`).join('')}
  <span class="small muted" style="padding:0 4px">Fällige Karten fragt Eule morgens als Extra ab, getrennt von der Abendrunde. Kein Ersatz für Fachinformation oder ärztlichen Rat.</span>`;
}

function drug() {
  const w = BY[V.did]; if (!w) { V = { view: 'home' }; return home(); }
  const r = S.read[w.id], k = known(w.id), b = bil(w.id) || bil(w.id + '-eu'), asks = S.asks[w.id] || [];
  return `<div class="topbar"><button class="link" data-act="home">← Wirkstoffe</button><span class="small muted">${esc(w.mtitel)}</span></div>
  <header class="stack" style="gap:4px"><span class="eyebrow">${esc(w.thema)}</span><h1>${esc(w.name)} <span class="muted" style="font-weight:500">· ${esc(w.marke)}</span></h1>
    <span class="small muted">${esc(w.firma)} · ${esc(w.zulassung)}</span><span class="small">${esc(w.warum)}</span></header>
  ${w.abschnitte.map(([t, x]) => `<section class="card" style="gap:6px"><h3>${esc(t)}</h3><p class="small" style="line-height:1.55;margin:0">${esc(x)}</p></section>`).join('')}
  ${b && b.kurs ? `<section class="card" style="gap:6px"><h3>Seit der Zulassung</h3><p class="small" style="line-height:1.55;margin:0">${esc(b.firma || '')}</p><span class="small muted">Aktie ${esc(b.kurs.ticker)}: ${sig(b.kurs.seit)} seit ${esc(b.kurs.vorher_datum.split('-').reverse().join('.'))} (Biotech-Index ${sig(b.kurs.xbi_seit)}). Keine Anlageberatung.</span><a class="link small" href="zulassungen.html">Im Radar unter „Bilanz“ →</a></section>` : ''}
  <section class="card" style="border:2px solid var(--calm)">${r
    ? `<div class="row spread"><b>🃏 ${k.n} Karten in der Wiederholung</b><span class="small muted">${k.sitzt} sitzen</span></div><div class="row" style="gap:8px"><button class="btn grow" data-act="cards">Karten ansehen</button>${w.karten.some((_, i) => !S.cards[w.id + ':' + i]) ? `<button class="btn grow" data-act="more">+ ${w.karten.filter((_, i) => !S.cards[w.id + ':' + i]).length} weitere (optional)</button>` : ''}</div>`
    : `<b>Gelesen?</b><span class="small muted">Dann gehen die ${(w.kern || [0, 1, 2, 3]).length} wichtigsten Karten in die Wiederholung, erste Abfrage morgen früh. ${w.karten.length - (w.kern || [0, 1, 2, 3]).length} weitere kannst du danach freiwillig dazunehmen.</span><button class="btn primary" data-act="read">🧠 Gelesen, Karten starten</button>`}</section>
  <section class="card"><h3>Rückfrage</h3><span class="small muted">Was ist unklar oder interessiert dich dahinter? Die Antwort endet mit einer Karte, die automatisch in die Wiederholung geht.</span>
    ${asks.map((x, i) => `<div class="card flat" style="gap:6px"><b class="small">${esc(x.q)}</b><div class="small" style="white-space:pre-wrap;line-height:1.55">${esc(x.a)}</div>${x.cid && S.cards[x.cid] ? `<div class="row spread"><span class="small muted">🃏 ${esc(KARTE.q(S.cards[x.cid].q, S.cards[x.cid].a))}</span><button class="link small" data-act="unask" data-v="${i}">Karte entfernen</button></div>` : ''}</div>`).join('')}
    ${ASK && ASK.busy ? '<span class="small muted">Antwort kommt …</span>' : ''}${ASK && ASK.err ? `<span class="small" style="color:var(--rec)">${esc(ASK.err)}</span>` : ''}
    ${hasAI() ? `<textarea id="aq" rows="2" placeholder="z. B. Warum wirkt das nicht bei Vorhofflimmern?"></textarea><div class="row" style="gap:8px"><button class="btn" data-act="mic">🎙</button><button class="btn primary grow" data-act="ask" ${ASK && ASK.busy ? 'disabled' : ''}>Fragen</button></div>`
      : '<span class="small muted">Für Rückfragen in den Echo-Einstellungen einen Anthropic-Schlüssel eintragen. Eigene Karten gehen auch ohne:</span>'}
    <details><summary class="small muted">Eigene Karte</summary><div class="stack" style="gap:6px;margin-top:8px"><input id="mq" placeholder="Frage"><textarea id="ma" rows="2" placeholder="Antwort"></textarea><button class="btn" data-act="own">Hinzufügen</button></div></details></section>
  ${w.quellen && w.quellen.length ? `<div class="stack small" style="gap:4px;padding:0 4px;min-width:0;max-width:100%"><span class="eyebrow">Quellen</span>${w.quellen.map(u => `<a class="link" style="white-space:normal;overflow-wrap:anywhere;display:block;min-width:0" href="${esc(u)}" target="_blank" rel="noopener">${esc(u.replace(/^https:\/\/(www\.)?/, '').slice(0, 70))}</a>`).join('')}</div>` : ''}`;
}

function cards() {
  const w = BY[V.did], cs = Object.entries(S.cards).filter(([, c]) => c.did === w.id);
  return `<div class="topbar"><button class="link" data-act="open" data-v="${w.id}">← ${esc(w.name)}</button></div>
  <h2 style="margin:0 4px">${cs.length} Karten</h2>
  ${cs.map(([id, c]) => `<div class="card" style="gap:6px"><span class="eyebrow">${c.src === 'frage' ? 'aus Rückfrage' : 'vorbereitet'} · fällig ${esc(c.due.split('-').reverse().join('.'))}</span><b class="small">${esc(KARTE.q(c.q, c.a))}</b><span class="small muted">${esc(KARTE.a(c.q, c.a))}</span>
    ${kBtn(c, true)}<button class="link small" data-act="del" data-v="${id}" style="justify-self:start">entfernen</button></div>`).join('')}`;
}

const kBtn = (c, shown, del) => KARTE.btn({ del, q: KARTE.q(c.q, c.a), q0: c.q, a: c.a, ctx: (BY[c.did] || {}).name || 'Wirkstoff', shown: !!shown });
function review() {
  if (!REV || REV.i >= REV.q.length) { const r = REV || { ok: 0, q: [] }; REV = null; V = { view: 'home' }; if (r.q.length) toast(`${r.ok} von ${r.q.length} gewusst`); return home(); }
  const id = REV.q[REV.i], c = S.cards[id], w = BY[c.did];
  return `<div class="topbar"><button class="link" data-act="home">← Wirkstoffe</button><span class="small muted">${REV.i + 1}/${REV.q.length}</span></div>
  <section class="card"><span class="eyebrow">💊 ${esc(w ? w.name + ' · ' + w.thema : 'Wirkstoff')}</span><h2 style="font-size:19px;line-height:1.35">${esc(KARTE.q(c.q, c.a))}</h2>
    ${REV.shown ? `<div class="ans">${esc(KARTE.a(c.q, c.a))}</div><div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px">${[['Nicht', 0], ['Teilweise', 1], ['Gewusst', 2], ['Leicht', 3]].map(([l, r]) => `<button class="btn${r === 2 ? ' primary' : ''}" style="display:grid;gap:1px;justify-items:center;padding:9px 2px;font-size:14px;line-height:1.2" data-act="r" data-v="${r}">${l}<small style="font-size:11.5px;font-weight:500;opacity:.75">${ABSTAND.text(ABSTAND.vorschau(c, r + 1, Object.assign(ABSTAND.alt(c, GAP), { frueher: 1 })))}</small></button>`).join('')}</div>`
      : '<span class="small muted">Erst aus dem Kopf beantworten, dann aufdecken.</span><button class="btn primary" data-act="show">Aufdecken</button>'}${kBtn(c, REV.shown, REV.q[REV.i])}</section>`;
}

function render() { app.innerHTML = V.view === 'drug' ? drug() : V.view === 'cards' ? cards() : V.view === 'rev' ? review() : home(); }
function route() { const h = decodeURIComponent(location.hash.slice(1)); if (h === 'review') startReview(); else if (BY[h] || BY[h.replace(/-eu$/, '')]) V = { view: 'drug', did: BY[h] ? h : h.replace(/-eu$/, '') }; else V = { view: 'home' }; render(); }
function startReview() { Object.assign(S, LS.get(KEY, {}) || {}); REV = { q: due().map(([id]) => id).sort(() => Math.random() - 0.5).slice(0, 20), i: 0, ok: 0, shown: false }; V = { view: 'rev' }; }

const SYS = w => `Du erklärst einem Masterstudenten der Ernährungsmedizin (Praktikum in psychiatrischer Forschung, interessiert an Pharmakologie und Biotech) einen neu zugelassenen Wirkstoff. Antworte auf Deutsch, präzise und verständlich, höchstens etwa 200 Wörter, ohne Markdown. Erkläre Mechanismen und den medizinischen Hintergrund, nenne Zahlen nur, wenn du sie sicher weißt, und sag klar, wenn etwas unsicher oder nach deinem Wissensstand nicht bekannt ist. Keine Behandlungs- oder Anlageempfehlung.
Steckbrief (Stand ${w.mtitel}):
${w.name} (${w.marke}, ${w.firma}), ${w.zulassung}.
${w.abschnitte.map(([t, x]) => t + ': ' + x).join('\n')}
Beende die Antwort mit einer eigenen letzten Zeile im Format „KARTE: <Frage des Lernenden> || <direkte Antwort in ein bis zwei Sätzen>“. Die Karte gehört zur Frage des Lernenden, nicht zu einem Nebenaspekt deiner Antwort: Vorderseite ist seine Frage selbst, nur so weit geglättet, dass sie ohne Kontext verständlich ist (aus „Was meint X?“ wird „Was bedeutet X?“ mit dem Fachgebiet, nicht eine Anwendung von X auf den Fall); Rückseite ist die direkte Antwort genau darauf. Bei einer Nachfrage gilt die neueste inhaltliche Frage. Ist die letzte Nachricht keine Fachfrage, sondern ein Wunsch oder Kritik zur Karte, setze das um und nimm die inhaltliche Frage davor.`;

app.addEventListener('click', async ev => {
  const b = ev.target.closest('[data-act]'); if (!b) return; const a = b.dataset.act, v = b.dataset.v;
  if (a === 'home') { V = { view: 'home' }; ASK = null; history.replaceState(null, '', location.pathname); render(); scrollTo(0, 0); return; }
  if (a === 'open') { V = { view: 'drug', did: v }; ASK = null; history.replaceState(null, '', '#' + v); render(); scrollTo(0, 0); return; }
  if (a === 'cards') { V = { view: 'cards', did: V.did }; render(); scrollTo(0, 0); return; }
  if (a === 'read') {
    const w = BY[V.did]; S.read[w.id] = today();
    const kern = w.kern || w.karten.map((_, i) => i).slice(0, 4);
    kern.forEach(i => { const [q, an] = w.karten[i], id = w.id + ':' + i; if (!S.cards[id]) S.cards[id] = { q, a: an, did: w.id, src: 'basis', b: 0, due: addDays(1), n: 0, lapses: 0 }; });
    save(); gainXP('wirkstoffe', 15); toast(kern.length + ' Karten in der Wiederholung'); render(); return;
  }
  if (a === 'more') {
    const w = BY[V.did]; let n = 0;
    w.karten.forEach(([q, an], i) => { const id = w.id + ':' + i; if (!S.cards[id]) { S.cards[id] = { q, a: an, did: w.id, src: 'basis', b: 0, due: addDays(1), n: 0, lapses: 0 }; n++; } });
    save(); toast(n + ' weitere Karten'); render(); return;
  }
  if (a === 'del') { delete S.cards[v]; save(); render(); return; }
  if (a === 'unask') { const x = (S.asks[V.did] || [])[+v]; if (x && x.cid) { delete S.cards[x.cid]; x.cid = null; } save(); render(); return; }
  if (a === 'own') { const q = document.getElementById('mq').value.trim(), an = document.getElementById('ma').value.trim(); if (!q || !an) return;
    S.cards['e' + uid()] = { q, a: an, did: V.did, src: 'frage', b: 0, due: addDays(1), n: 0, lapses: 0 }; save(); toast('Karte gespeichert'); render(); return; }
  if (a === 'mic') { dictate('de-DE', t => { const el = document.getElementById('aq'); if (el) el.value = (el.value ? el.value + ' ' : '') + t; }); return; }
  if (a === 'ask') {
    const el = document.getElementById('aq'), q = el ? el.value.trim() : ''; if (!q) return;
    const w = BY[V.did], prev = (S.asks[w.id] || []).slice(-3).flatMap(x => [{ role: 'user', content: x.q }, { role: 'assistant', content: x.a }]);
    ASK = { busy: true }; render();
    try {
      const s = LS.get('echo-settings', {}), raw = await askAI(SYS(w), [...prev, { role: 'user', content: q }], 2500, s.model || s.fastModel);
      const m = raw.match(/\n?\s*KARTE:\s*(.+?)\s*\|\|\s*([\s\S]+?)\s*$/), ans = m ? raw.slice(0, m.index).trim() : raw.trim();
      let cid = null; if (m) { cid = 'f' + uid(); S.cards[cid] = { q: m[1].trim(), a: m[2].trim(), did: w.id, src: 'frage', b: 0, due: addDays(1), n: 0, lapses: 0 }; }
      (S.asks[w.id] = S.asks[w.id] || []).push({ q, a: ans, t: Date.now(), cid }); if (!S.read[w.id]) S.read[w.id] = today();
      save(); gainXP('wirkstoffe', 5); ASK = null; if (cid) toast('Antwort da, Karte gespeichert');
    } catch (e) { ASK = { err: 'Keine Antwort: ' + e.message }; }
    render(); return;
  }
  if (a === 'rev') { startReview(); render(); scrollTo(0, 0); return; }
  if (a === 'show') { REV.shown = true; render(); return; }
  if (a === 'r') {
    const r = +v, id = REV.q[REV.i], c = S.cards[id], o = Object.assign(ABSTAND.alt(c, GAP), { frueher: 1 }); c.n++;
    if (r >= 2) REV.ok++; if (r === 0) c.lapses++;
    c.due = addDays(ABSTAND.note(c, r + 1, o)); c.b = r ? ABSTAND.stufe(c.S) : 0;
    const d = today(); S.days[d] = (S.days[d] || 0) + 1; save(); gainXP('wirkstoffe', r >= 2 ? 3 : 1); REV.i++; REV.shown = false; render(); return;
  }
});
addEventListener('karte', render);
addEventListener('hashchange', route);
route();

/* Schnittstelle für die Tagesrunde (runde.js) */
window.RUNDEN = {
  key: KEY, karte: id => S.cards[id], save: () => save(),
  weiter(id) { if (REV) { REV.q = REV.q.filter((x, i) => i < REV.i || x !== id); REV.shown = false; } render(); },
  due: () => due().map(([id, c]) => { const x = ABSTAND.alt(c, GAP); return { id, q: c.q, a: c.a, ctx: (BY[c.did] || {}).name || '', S: c.S || x.alt, L: c.L || (x.alt ? x.faellig - x.alt * 864e5 : 0) }; }),
  note(id, g) { const c = S.cards[id], o = Object.assign(ABSTAND.alt(c, GAP), { frueher: 1 }); c.n = (c.n || 0) + 1; if (g === 1) c.lapses = (c.lapses || 0) + 1; c.due = addDays(ABSTAND.note(c, g, o)); c.b = g > 1 ? ABSTAND.stufe(c.S) : 0; save(); gainXP('wirkstoffe', g > 2 ? 3 : 1); },
};
