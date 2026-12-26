/* Echo · King's College: Paper-Abend zur Vorbereitung der Masterarbeit bei Prof. Ana Rodriguez-Mateos (KCL, (Poly)phenole, kardiometabolische und psychische Gesundheit).
   Ablauf: 5 Minuten ein Paper lesen (Abstract wird live von PubMed geladen, Volltext über DOI), 3–5 Kernsätze in eigenen Worten,
   daraus Lernkarten (mit KI aus Abstract + Notizen, sonst selbst). Karten laufen mit wachsenden Abständen und gehen in die Eule-Morgenabfrage.
   Storage 'echo-kcl' = { cur: pmid, papers: { pmid: { st: 'neu'|'gelesen', reads: [day], notes } }, cards: { id: { q, a, pmid, b, due, n, lapses } }, days: { day: sec } }.
   Im Repo stehen nur bibliografische Angaben und eigene Einordnungen; Abstracts werden zur Laufzeit von PubMed geholt, nicht gespeichert. */
'use strict';
const K = 'echo-kcl';
const PAPERS = [
  { pmid: '38316606', doi: '10.1017/S0029665124000156', y: 2025, j: 'Proc Nutr Soc', a: 'Rodriguez-Mateos A, …, Cheok A', t: 'Dietary (poly)phenols and cardiometabolic health: from antioxidants to modulators of the gut microbiota', why: 'Ihr Überblick über das ganze Feld: vom alten Antioxidans-Modell zu Metaboliten und Darmmikrobiom. Zum Einstieg.' },
  { pmid: '25182418', doi: '10.1007/s00204-014-1330-7', y: 2014, j: 'Arch Toxicol', a: 'Rodriguez-Mateos A, …, Crozier A', t: 'Bioavailability, bioactivity and impact on health of dietary flavonoids and related compounds: an update', why: 'Grundlagen Bioverfügbarkeit und Stoffwechsel: Warum im Blut fast nur Metaboliten ankommen.' },
  { pmid: '30772905', doi: '10.1093/gerona/glz047', y: 2019, j: 'J Gerontol A', a: 'Rodriguez-Mateos A, …, Heiss C', t: 'Circulating anthocyanin metabolites mediate vascular benefits of blueberries: insights from RCTs, metabolomics, and nutrigenomics', why: 'Ihr Kernargument: Zirkulierende Metaboliten erklären die FMD-Effekte. Methodik RCT + Metabolomik.' },
  { pmid: '36972800', doi: '10.1016/j.ajcnut.2023.03.017', pmc: 'PMC10315404', y: 2023, j: 'Am J Clin Nutr', a: 'Wood E, …, Rodriguez-Mateos A', t: 'Wild blueberry (poly)phenols can improve vascular function and cognitive performance in healthy older individuals: a double-blind RCT', why: 'Vorzeige-RCT ihrer Gruppe: FMD, Blutdruck, Kognition, Mikrobiom in einem Design. Frei lesbar (PMC).' },
  { pmid: '42848805', doi: '10.1080/10408398.2026.2742757', y: 2026, j: 'Crit Rev Food Sci Nutr', a: 'Kamarunzaman NNZ, …, Rodriguez-Mateos A', t: '(Poly)phenol intake and mental health: a scoping review', why: 'Psychische Gesundheit: genau deine Schnittstelle (Ernährung und Depression). Was ist belegt, wo sind Lücken.' },
  { pmid: '42134099', doi: '10.1016/j.clnu.2026.106677', y: 2026, j: 'Clin Nutr', a: 'Kamarunzaman NNZ, …, Rodriguez-Mateos A', t: 'Effects of (poly)phenol-rich cranberry on mental health in university students: the CRANMOOD RCT', why: 'Neuestes Mental-Health-RCT der Gruppe; zeigt, wie sie Stimmung als Endpunkt misst.' },
  { pmid: '36825570', doi: '10.1039/d2fo02951k', y: 2023, j: 'Food Funct', a: 'Ma X, …, Rodriguez-Mateos A', t: 'Plant-based dietary patterns and their association with mood in healthy individuals', why: 'Ernährungsmuster und Stimmung, beobachtend: nah an deiner Bachelorarbeit und am Kolumbien-Paper.' },
  { pmid: '37097300', doi: '10.1039/d3fo00019b', y: 2023, j: 'Food Funct', a: 'Li Y, …, Rodriguez-Mateos A', t: '(Poly)phenol intake, plant-rich dietary patterns and cardiometabolic health: a cross-sectional study', why: 'Wie die Gruppe (Poly)phenol-Aufnahme schätzt und mit kardiometabolischen Markern verknüpft.' },
  { pmid: '41236381', doi: '10.1080/10408398.2025.2571158', y: 2026, j: 'Crit Rev Food Sci Nutr', a: 'Alotaibi W, …, Rodriguez-Mateos A', t: '(Poly)phenol metabotypes and cardiometabolic health: a systematic review', why: 'Metabotypen: Warum Menschen so unterschiedlich auf dieselben Polyphenole reagieren. Aktuelles Forschungsthema.' },
  { pmid: '42547102', doi: '10.1016/j.ajcnut.2026.101343', y: 2026, j: 'Am J Clin Nutr', a: 'Rodriguez-Mateos A, Heiss C', t: 'Anthocyanins and cardiometabolic risk: prevention, treatment, or risk-dependent effects?', why: 'Kurzer Kommentar mit ihrer aktuellen Position: wirken Anthocyane vor allem bei erhöhtem Risiko?' },
  { pmid: '41643817', doi: '10.1016/j.jnutbio.2026.110300', y: 2026, j: 'J Nutr Biochem', a: 'Li Y, …, Rodriguez-Mateos A', t: '(Poly)phenol and methylxanthine metabolites and their association with cognitive and cardiometabolic health in older people', why: 'Biomarker-Ansatz: Metaboliten in Urin/Plasma statt Fragebogen. Verbindet Kognition und Herz-Kreislauf.' },
  { pmid: '41140262', doi: '10.1039/d5fo01106j', y: 2025, j: 'Food Funct', a: 'Murphy BÓ, …, Gill CIR', t: 'The impact of (poly)phenol-rich foods and extracts on flow-mediated dilation (FMD): a narrative review', why: 'FMD ist der Standard-Endpunkt der Gruppe; hier Methode und Befundlage.' },
  { pmid: '40126033', doi: '10.1093/eurjpc/zwaf173', y: 2025, j: 'Eur J Prev Cardiol', a: 'Lagou V, …, Heiss C', t: 'Impact of flavan-3-ols on blood pressure and endothelial function in diverse populations: SR and meta-analysis of RCTs', why: 'Meta-Analyse mit ihr als Koautorin: Effektgrößen für Blutdruck und FMD, Grundlage jeder Einleitung.' },
  { pmid: '31776541', doi: '10.1039/c9fo02291k', y: 2019, j: 'Food Funct', a: 'Wood E, …, Rodriguez-Mateos A', t: 'Blueberries and cardiovascular disease prevention', why: 'Kompakter Review zu Beeren und Herz-Kreislauf, gut für Begriffe und Mechanismen.' },
];
const S = Object.assign({ cur: null, papers: {}, cards: {}, days: {} }, LS.get(K, {}) || {});
const save = () => { S.updated = Date.now(); LS.set(K, S); };
const PBY = Object.fromEntries(PAPERS.map(p => [p.pmid, p]));
const cur = () => PBY[S.cur] || PAPERS.find(p => !(S.papers[p.pmid] || {}).st) || PAPERS[0];
const due = () => Object.entries(S.cards).filter(([, c]) => c.due <= today());
const GAP = [1, 3, 7, 16, 35, 80]; // alte Leiter, nur noch zum Übernehmen des Lernstands; Abstände kommen aus abstand.js
const app = document.getElementById('app');
let V = { view: 'home' }, ABS = {}, REV = null, DRAFT = null, T0 = null;

// reading time counts while the page is visible
setInterval(() => { if (document.hidden || V.view !== 'read') return; const d = today(); S.days[d] = (S.days[d] || 0) + 1; if (S.days[d] % 15 === 0) save(); const el = document.getElementById('rt'); if (el && T0) { const s = Math.floor((Date.now() - T0) / 1000), left = 300 - s; el.textContent = left > 0 ? Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0') : '5 Minuten um'; } }, 1000);

async function loadAbstract(p) {
  if (ABS[p.pmid]) return;
  ABS[p.pmid] = { busy: true }; render();
  try {
    const r = await fetch(`https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=${p.pmid}&rettype=abstract&retmode=xml`);
    const x = new DOMParser().parseFromString(await r.text(), 'text/xml');
    const parts = [...x.querySelectorAll('AbstractText')].map(n => (n.getAttribute('Label') ? n.getAttribute('Label') + ': ' : '') + n.textContent.trim());
    ABS[p.pmid] = { text: parts.join('\n\n') || 'Kein Abstract bei PubMed.' };
  } catch { ABS[p.pmid] = { err: 'PubMed gerade nicht erreichbar. Über den DOI-Link lesen.' }; }
  render();
}

function home() {
  const p = cur(), d = due().length, nRead = Object.values(S.papers).filter(x => x.st === 'gelesen').length, nC = Object.keys(S.cards).length;
  const wk = (() => { let s = 0; for (let i = 0; i < 7; i++) s += S.days[addDays(-i)] || 0; return Math.round(s / 60); })();
  return `<div class="topbar"><a class="link" href="index.html">← Echo</a></div>
  <header class="stack" style="gap:4px"><span class="eyebrow">Masterarbeit · King's College London</span><h1>🎓 Paper-Abend</h1>
    <span class="small muted">5 Minuten lesen, 3–5 Sätze in eigenen Worten, daraus Karten. ${nRead}/${PAPERS.length} gelesen · ${nC} Karten · ${wk} min diese Woche</span></header>
  ${prepCard()}
  ${d ? `<button class="card" data-act="rev" style="text-align:left;border:2px solid var(--gold)"><div class="row spread"><b>🔁 ${d} Karte${d === 1 ? '' : 'n'} fällig</b><span class="small muted">zuerst, 1–2 Minuten</span></div></button>` : ''}
  <section class="card" style="border:2px solid var(--calm)"><span class="eyebrow">Heute lesen</span><h3 style="line-height:1.3">${esc(p.t)}</h3>
    <span class="small muted">${esc(p.a)} · ${esc(p.j)} ${p.y}</span><span class="small">${esc(p.why)}</span>
    <button class="btn primary" data-act="read" data-v="${p.pmid}">📖 5 Minuten lesen</button></section>
  <h3 style="margin:8px 4px 0">Leseliste</h3>
  ${PAPERS.map((x, i) => { const st = (S.papers[x.pmid] || {}).st, nc = Object.values(S.cards).filter(c => c.pmid === x.pmid).length;
    return `<button class="card" data-act="pick" data-v="${x.pmid}" style="text-align:left;padding:12px 14px;${x.pmid === p.pmid ? 'border:2px solid var(--calm)' : ''}"><div class="row spread" style="gap:10px"><span class="small"><b>${i + 1}.</b> ${esc(x.t)}</span><span class="small muted" style="white-space:nowrap">${st === 'gelesen' ? '✓' : ''}${nc ? ' ' + nc + ' 🃏' : ''}</span></div><span class="small muted">${esc(x.j)} ${x.y}</span></button>`; }).join('')}
  <span class="small muted" style="padding:0 4px">Auswahl: Arbeiten aus ihrer Gruppe zu (Poly)phenolen, Gefäßfunktion, Kognition und psychischer Gesundheit, nach PubMed (Stand 27.11.2026). Reihenfolge: Überblick → Methoden → deine Themen.</span>`;
}

function read() {
  const p = PBY[V.pmid], ab = ABS[p.pmid], n = (S.papers[p.pmid] || {}).notes || '';
  if (!ab) setTimeout(() => loadAbstract(p), 0);
  return `<div class="topbar"><button class="link" data-act="home">← Paper-Abend</button><span class="mono small" id="rt">5:00</span></div>
  <header class="stack" style="gap:4px"><h1 style="font-size:20px;line-height:1.3">${esc(p.t)}</h1><span class="small muted">${esc(p.a)} · ${esc(p.j)} ${p.y}</span>
    <span class="row" style="gap:12px;flex-wrap:wrap"><a class="link small" href="https://doi.org/${p.doi}" target="_blank" rel="noopener">Volltext (DOI)</a>${p.pmc ? `<a class="link small" href="https://pmc.ncbi.nlm.nih.gov/articles/${p.pmc}/" target="_blank" rel="noopener">frei bei PMC</a>` : ''}<a class="link small" href="https://pubmed.ncbi.nlm.nih.gov/${p.pmid}/" target="_blank" rel="noopener">PubMed</a></span></header>
  <section class="card"><span class="eyebrow">Abstract (live von PubMed)</span>${ab && ab.text ? `<div class="small" style="white-space:pre-wrap;line-height:1.55">${esc(ab.text)}</div>` : ab && ab.err ? `<span class="small muted">${esc(ab.err)}</span>` : '<span class="small muted">Lädt …</span>'}
    <span class="small muted">Lies mit drei Fragen im Kopf: Was wurde gemacht (Design, n, Dosis, Dauer)? Was kam heraus (Endpunkt, Effektgröße)? Was heißt das für deine Arbeit?</span></section>
  <section class="card"><h3>In deinen Worten</h3><span class="small muted">3–5 Sätze: Frage, Design, Hauptergebnis, Grenze, Bezug zu dir. Aus dem Kopf, nicht abschreiben.</span>
    <textarea id="notes" rows="6" placeholder="z. B. 12 Wochen Blaubeerpulver bei 61 Älteren verbessert FMD und senkt 24-h-Blutdruck …">${esc(n)}</textarea>
    <div class="row" style="gap:8px"><button class="btn" data-act="mic">🎙 Diktieren</button><button class="btn primary grow" data-act="mk">🧠 Karten ansehen und speichern</button></div>
    ${DRAFT && DRAFT.busy ? '<span class="small muted">Vorbereitete Karten sind unten; Zusatzkarten aus deinen Notizen kommen gleich …</span>' : ''}${DRAFT && DRAFT.note ? `<span class="small muted">${esc(DRAFT.note)}</span>` : ''}${DRAFT && DRAFT.err ? `<span class="small" style="color:var(--warn,#b45309)">${esc(DRAFT.err)}</span>` : ''}</section>
  ${DRAFT && DRAFT.cards && DRAFT.cards.length ? `<section class="card"><h3>Karten prüfen</h3><span class="small muted">Behalten, was du morgen wirklich wissen willst. Text antippen zum Ändern.</span>
    ${DRAFT.cards.map((c, i) => `<div class="card flat" style="gap:6px"><span class="eyebrow">${esc(c.src || '')}</span><input data-cq="${i}" value="${esc(c.q)}"><textarea data-ca="${i}" rows="2">${esc(c.a)}</textarea><label class="small row" style="gap:6px"><input type="checkbox" data-ck="${i}" ${c.keep === false ? '' : 'checked'}> behalten</label></div>`).join('')}
    <button class="btn primary" data-act="keep">Karten speichern, Paper als gelesen markieren</button></section>` : ''}
  <section class="card"><h3>Eigene Karte</h3><input id="mq" placeholder="Frage"><textarea id="ma" rows="2" placeholder="Antwort"></textarea><button class="btn" data-act="own">Hinzufügen</button></section>`;
}

function review() {
  if (!REV || REV.i >= REV.q.length) { const n = REV ? REV.ok : 0, t = REV ? REV.q.length : 0; REV = null; V.view = 'home'; toast(`${n} von ${t} gewusst`); return home(); }
  const id = REV.q[REV.i], c = S.cards[id], p = PBY[c.pmid];
  return `<div class="topbar"><button class="link" data-act="home">← Paper-Abend</button><span class="small muted">${REV.i + 1}/${REV.q.length}</span></div>
  <section class="card"><span class="eyebrow">${esc(p ? p.a.split(',')[0] + ' ' + p.y : 'eigene Karte')}</span><h2 style="font-size:19px;line-height:1.35">${esc(KARTE.q(c.q, c.a))}</h2>
    ${REV.shown ? `<div class="ans" style="white-space:pre-wrap">${esc(KARTE.a(c.q, c.a))}</div><div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px">${[['Nicht', 0], ['Teilweise', 1], ['Gewusst', 2], ['Leicht', 3]].map(([l, r]) => `<button class="btn${r === 2 ? ' primary' : ''}" style="display:grid;gap:1px;justify-items:center;padding:9px 2px;font-size:14px;line-height:1.2" data-act="r" data-v="${r}">${l}<small style="font-size:11.5px;font-weight:500;opacity:.75">${ABSTAND.text(ABSTAND.vorschau(c, r + 1, Object.assign(ABSTAND.alt(c, GAP), { frueher: 1 })))}</small></button>`).join('')}</div>` : `<span class="small muted">Erst aus dem Kopf, dann aufdecken.</span><button class="btn primary" data-act="show">Aufdecken</button>`}${KARTE.btn({ del: id, q: KARTE.q(c.q, c.a), q0: c.q, a: c.a, ctx: p ? p.t : '', shown: REV.shown })}</section>`;
}

/* ---------- Gesprächsvorbereitung (kcl-prep.js): Tagesplan, Forschung kompakt, Pitch, Fragen, Orga ---------- */
const PREP = window.KCL_PREP || null;
const prepOn = () => PREP && today() <= PREP.bis;
const prepDay = () => (PREP.tage.find(t => t[0] === today()) || PREP.tage.find(t => t[0] > today()) || PREP.tage[PREP.tage.length - 1]);
const pst = () => (S.prep = S.prep || { done: {}, pitch: '', ideen: '', notes: '', star: {} });
function prepCard() {
  if (!prepOn()) return '';
  const d = prepDay(), P2 = pst(), done = d[4].filter(t => P2.done[d[0] + ':' + t[0]]).length;
  return `<button class="card" data-act="prep" style="text-align:left;border:2px solid var(--gold)"><div class="row spread"><b>🗓 ${esc(PREP.titel)}</b><span class="small muted">${esc(PREP.wann)}</span></div>
    <span class="small">Heute (${esc(d[1])}): ${esc(d[2])} · ${done}/${d[4].length} erledigt</span></button>`;
}
function prep() {
  const P2 = pst(), td = today(), pl = pid => { const p = PBY[pid]; return p ? `<button class="link small" data-act="read" data-v="${pid}">${esc(p.t.length > 60 ? p.t.slice(0, 58) + '…' : p.t)}</button>` : ''; };
  const day = t => { const isT = t[0] === td, past = t[0] < td, n = t[4].filter(x => P2.done[t[0] + ':' + x[0]]).length;
    return `<details class="card" ${isT ? 'open' : ''} style="gap:8px;${isT ? 'border:2px solid var(--calm)' : past ? 'opacity:.7' : ''}"><summary><b>${esc(t[1])}</b> <span class="small muted">· ${esc(t[2])} · ${n}/${t[4].length}</span></summary>
      <div class="stack" style="gap:8px;margin-top:8px">${t[3] ? `<span class="small">🗣 ${esc(t[3])}. Schreib mir morgens einfach „Interview“.</span>` : ''}
      ${t[4].map(x => `<label class="row small" style="gap:10px;align-items:flex-start"><input type="checkbox" data-act="ptask" data-v="${t[0]}:${x[0]}" ${P2.done[t[0] + ':' + x[0]] ? 'checked' : ''}><span>${esc(x[1])} <span class="muted">· ${x[2]} min</span></span></label>`).join('')}</div></details>`; };
  return `<div class="topbar"><button class="link" data-act="home">← Paper-Abend</button><span class="small muted">${esc(PREP.wann)}</span></div>
  <header class="stack" style="gap:4px"><span class="eyebrow">Vorbereitung · 30 min pro Tag</span><h1>🗓 ${esc(PREP.titel)}</h1>
    <span class="small muted">Ziele: ${PREP.ziele.map(esc).join(' · ')}</span></header>
  ${PREP.tage.map(day).join('')}
  <details class="card"><summary><b>🔬 Ihre Forschung kompakt</b></summary><div class="stack" style="gap:12px;margin-top:8px">
    ${PREP.kompakt.map(([t, x, ps]) => `<div class="stack" style="gap:4px"><b class="small">${esc(t)}</b><span class="small" style="line-height:1.55">${esc(x)}</span>${ps.map(pl).join('')}</div>`).join('')}
    <div class="stack" style="gap:4px"><b class="small">Methoden-Werkzeugkasten</b>${PREP.methoden.map(m => `<span class="small">• ${esc(m)}</span>`).join('')}</div></div></details>
  <details class="card"><summary><b>🎤 Dein Pitch (Englisch, ca. 60 Sekunden)</b></summary><div class="stack" style="gap:8px;margin-top:8px">
    ${PREP.pitch_hilfe.map(h => `<span class="small muted">• ${esc(h)}</span>`).join('')}
    <textarea id="pitch" rows="7" placeholder="Hi Ana, I'm Julian …">${esc(P2.pitch || '')}</textarea>
    <span class="small muted mono">${(P2.pitch || '').split(/\s+/).filter(Boolean).length} Wörter · 60 Sekunden ≈ 130–150 Wörter</span>
    <div class="row" style="gap:8px"><button class="btn grow" data-act="pspeak">🔊 Vorlesen</button>${hasAI() ? `<button class="btn grow" data-act="ppolish">✨ Feedback</button>` : ''}</div>
    ${P2.pfb ? `<div class="small" style="white-space:pre-wrap;line-height:1.5;background:var(--line);padding:10px;border-radius:10px">${esc(P2.pfb)}</div>` : ''}</div></details>
  <details class="card"><summary><b>💡 Deine Themenideen</b></summary><textarea id="ideen" rows="5" style="margin-top:8px" placeholder="1. … (Frage, Design, Endpunkt)">${esc(P2.ideen || '')}</textarea></details>
  <details class="card"><summary><b>❓ Fragen an sie</b> <span class="small muted">· ⭐ = Top 5</span></summary><div class="stack" style="gap:10px;margin-top:8px">
    ${PREP.fragen.map(([g, qs], gi) => `<div class="stack" style="gap:4px"><b class="small">${esc(g)}</b>${qs.map((q, qi) => { const k = gi + '.' + qi; return `<button class="small" data-act="pstar" data-v="${k}" style="text-align:left;background:none;border:0;color:inherit;font:inherit;cursor:pointer;padding:2px 0">${P2.star[k] ? '⭐' : '☆'} ${esc(q)}</button>`; }).join('')}</div>`).join('')}</div></details>
  <details class="card"><summary><b>📋 Organisatorisches</b></summary><div class="stack" style="gap:6px;margin-top:8px">${PREP.orga.map((o, i) => `<label class="row small" style="gap:10px"><input type="checkbox" data-act="porga" data-v="${i}" ${(P2.orga || {})[i] ? 'checked' : ''}><span>${esc(o)}</span></label>`).join('')}</div></details>
  <details class="card" ${td >= PREP.datum ? 'open' : ''}><summary><b>📝 Nach dem Gespräch</b></summary><textarea id="pnotes" rows="5" style="margin-top:8px" placeholder="Ergebnis in drei Sätzen, nächste Schritte, Termine">${esc(P2.notes || '')}</textarea></details>`;
}
function render() { app.innerHTML = V.view === 'read' ? read() : V.view === 'rev' ? review() : V.view === 'prep' ? prep() : home(); }

const SYS = 'Du erstellst Lernkarten (Spaced Repetition) auf Deutsch für einen Masterstudenten der Ernährungsmedizin, der seine Masterarbeit bei Prof. Ana Rodriguez-Mateos am King\'s College London vorbereitet ((Poly)phenole, Gefäßfunktion, kardiometabolische und psychische Gesundheit). Grundlage sind das Abstract und seine eigenen Notizen. Erstelle 4 bis 6 Karten: Design und Stichprobe, Intervention und Dosis, Hauptergebnis mit Zahl, Mechanismus oder Biomarker, Limitation, Bedeutung für seine Arbeit. Fragen eindeutig, Antworten kurz (höchstens 2 Sätze), nur was im Abstract oder in den Notizen steht, nichts erfinden. Englische Fachbegriffe beibehalten (FMD, metabolites). Antworte NUR mit einem JSON-Array [{"q": "...", "a": "..."}].';

app.addEventListener('click', async ev => {
  const b = ev.target.closest('[data-act]'); if (!b) return; const a = b.dataset.act, v = b.dataset.v;
  const keepNotes = () => { const t = document.getElementById('notes'); if (t && V.pmid) { (S.papers[V.pmid] = S.papers[V.pmid] || {}).notes = t.value; save(); } };
  if (a === 'home') { keepNotes(); V = { view: 'home' }; DRAFT = null; render(); return; }
  if (a === 'prep') { V = { view: 'prep' }; render(); scrollTo(0, 0); return; }
  if (a === 'ptask') { const P2 = pst(); P2.done[v] = b.checked; save(); if (b.checked) gainXP('kcl', 5); render(); return; }
  if (a === 'porga') { const P2 = pst(); (P2.orga = P2.orga || {})[v] = b.checked; save(); return; }
  if (a === 'pstar') { const P2 = pst(); P2.star[v] = !P2.star[v]; save(); render(); return; }
  if (a === 'pspeak') { const t = (pst().pitch || '').trim(); if (!t || !window.speechSynthesis) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'en-GB'; const vv = speechSynthesis.getVoices().filter(x => /^en/i.test(x.lang)).sort((x, y) => /natural|online|google/i.test(y.name) - /natural|online|google/i.test(x.name))[0]; if (vv) u.voice = vv; speechSynthesis.speak(u); return; }
  if (a === 'ppolish') {
    const P2 = pst(), t = (P2.pitch || '').trim(); if (!t) { toast('Erst einen Entwurf schreiben'); return; }
    P2.pfb = 'Feedback kommt …'; render(); const st = LS.get('echo-settings', {});
    try { P2.pfb = (await askAI('You coach a German master student preparing a first call with Prof. Ana Rodriguez-Mateos (King\'s College London, (poly)phenols, vascular, cognitive and mental health). Give honest, specific feedback on his 60-second spoken self-introduction: what works, what to cut, unclear or unidiomatic English (quote and correct up to three phrases). Then give an improved version of the same length that still sounds like him, natural spoken English, no buzzwords. Answer in German for the feedback, English for the improved version. No markdown.', [{ role: 'user', content: t.slice(0, 3000) }], 1200, st.fastModel || 'claude-haiku-5-5')).trim(); }
    catch (e2) { P2.pfb = 'Feedback ging nicht: ' + e2.message; }
    save(); render(); return;
  }
  if (a === 'pick') { S.cur = v; save(); render(); scrollTo(0, 0); return; }
  if (a === 'read') { S.cur = v; V = { view: 'read', pmid: v }; T0 = Date.now(); DRAFT = null; save(); render(); scrollTo(0, 0); return; }
  if (a === 'mic') { dictate('de-DE', t => { const el = document.getElementById('notes'); if (el) el.value = (el.value ? el.value + ' ' : '') + t; keepNotes(); }); return; }
  if (a === 'mk') {
    keepNotes(); const p = PBY[V.pmid], notes = (S.papers[p.pmid] || {}).notes || '', ab = (ABS[p.pmid] || {}).text || '';
    // prepared cards for this paper first (minus those already saved), then optional extra cards from your notes via AI
    const have = new Set(Object.values(S.cards).filter(c => c.pmid === p.pmid).map(c => c.q));
    const pre = ((window.KCL_CARDS || {})[p.pmid] || []).filter(c => !have.has(c[0])).map(c => ({ q: c[0], a: c[1], src: 'vorbereitet' }));
    DRAFT = { cards: pre, busy: hasAI() && !!notes.trim() }; render();
    if (!DRAFT.busy) { if (!pre.length) DRAFT.err = 'Keine weiteren vorbereiteten Karten. Unten eigene anlegen.'; render(); return; }
    try { const arr = parseJSONLoose(await askAI(SYS, [{ role: 'user', content: `Paper: ${p.t} (${p.j} ${p.y})\n\nAbstract:\n${ab || '(nicht geladen)'}\n\nMeine Notizen:\n${notes}\n\nDiese Karten gibt es schon, nicht wiederholen:\n${pre.map(c => c.q).join('\n')}` }], 1500));
      DRAFT.cards = pre.concat((Array.isArray(arr) ? arr : []).filter(x => x && x.q && x.a).slice(0, 4).map(x => ({ q: String(x.q), a: String(x.a), src: 'aus deinen Notizen' })));
    } catch (e) { DRAFT.note = 'Zusatzkarten aus deinen Notizen gingen nicht (' + e.message + '); die vorbereiteten Karten sind trotzdem da.'; }
    DRAFT.busy = false; render(); return;
  }
  if (a === 'keep') {
    const p = PBY[V.pmid]; let n = 0;
    DRAFT.cards.forEach((c, i) => { if (!app.querySelector(`[data-ck="${i}"]`).checked) return; const q = app.querySelector(`[data-cq="${i}"]`).value.trim(), an = app.querySelector(`[data-ca="${i}"]`).value.trim(); if (!q || !an) return;
      const id = 'k' + uid(); S.cards[id] = { q, a: an, pmid: p.pmid, b: 0, due: addDays(1), n: 0, lapses: 0 }; n++;
      window.EULE && EULE.push({ src: 'kcl', q, a: an, ref: id }); });
    const ps = S.papers[p.pmid] = S.papers[p.pmid] || {}; ps.st = 'gelesen'; (ps.reads = ps.reads || []).push(today());
    const next = PAPERS.find(x => !(S.papers[x.pmid] || {}).st); if (next) S.cur = next.pmid;
    save(); gainXP('kcl', 20 + n * 5); toast(n + ' Karten gespeichert'); DRAFT = null; V = { view: 'home' }; render(); scrollTo(0, 0); return;
  }
  if (a === 'own') {
    const q = document.getElementById('mq').value.trim(), an = document.getElementById('ma').value.trim(); if (!q || !an) return;
    const id = 'k' + uid(); S.cards[id] = { q, a: an, pmid: V.pmid, b: 0, due: addDays(1), n: 0, lapses: 0 };
    const ps = S.papers[V.pmid] = S.papers[V.pmid] || {}; ps.st = 'gelesen'; keepNotes(); save();
    window.EULE && EULE.push({ src: 'kcl', q, a: an, ref: id }); gainXP('kcl', 5); toast('Karte gespeichert'); document.getElementById('mq').value = ''; document.getElementById('ma').value = ''; return;
  }
  if (a === 'rev') { REV = { q: due().map(([id]) => id).sort(() => Math.random() - 0.5), i: 0, ok: 0, shown: false }; V = { view: 'rev' }; render(); return; }
  if (a === 'show') { REV.shown = true; render(); return; }
  if (a === 'r') {
    const c = S.cards[REV.q[REV.i]], r = +b.dataset.v, ok = r >= 2, o = Object.assign(ABSTAND.alt(c, GAP), { frueher: 1 }); c.n++;
    c.due = addDays(ABSTAND.note(c, r + 1, o)); c.b = r ? ABSTAND.stufe(c.S) : 0;
    if (ok) REV.ok++; else if (!r) c.lapses++; if (!ok || c.S < 45) { window.EULE && EULE.push({ src: 'kcl', q: c.q, a: c.a, ref: REV.q[REV.i] }); }
    save(); gainXP('kcl', ok ? 3 : 1); REV.i++; REV.shown = false; render(); return;
  }
});
app.addEventListener('input', ev => { const pk = { pitch: 'pitch', ideen: 'ideen', pnotes: 'notes' }[ev.target.id]; if (pk) { pst()[pk] = ev.target.value; save(); return; }
 if (ev.target.id === 'notes' && V.pmid) { (S.papers[V.pmid] = S.papers[V.pmid] || {}).notes = ev.target.value; save(); } });
addEventListener('karte', () => { if (V.view === 'rev') render(); });
render();

/* Schnittstelle für die Tagesrunde (runde.js) */
window.RUNDEN = {
  key: K, karte: id => S.cards[id], save: () => save(),
  weiter(id) { if (REV) { REV.q = REV.q.filter((x, i) => i < REV.i || x !== id); REV.shown = false; } render(); },
  due: () => due().map(([id, c]) => { const x = ABSTAND.alt(c, GAP); return { id, q: c.q, a: c.a, ctx: '', S: c.S || x.alt, L: c.L || (x.alt ? x.faellig - x.alt * 864e5 : 0) }; }),
  note(id, g) { const c = S.cards[id], o = Object.assign(ABSTAND.alt(c, GAP), { frueher: 1 }); c.n = (c.n || 0) + 1; if (g === 1) c.lapses = (c.lapses || 0) + 1; c.due = addDays(ABSTAND.note(c, g, o)); c.b = g > 1 ? ABSTAND.stufe(c.S) : 0; save(); gainXP('kcl', g > 2 ? 3 : 1); },
};
