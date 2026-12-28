/* Echo · Kommunikation: einmal pro Woche etwa 10 Minuten, eine Fertigkeit pro Woche im Wechsel (komm-data.js).
   Ablauf: Technik lesen → Aufgabe (bei Gesprächsaufgaben liest Echo die andere Person vor) → frei sprechen →
   Auswertung → zweiter Versuch derselben Aufgabe → Vergleich. Der zweite Versuch ist der eigentliche Trainingseffekt (gezieltes Üben mit Rückmeldung).
   Kosten: Sprache rein über die Spracherkennung des Browsers, Stimme raus über die Systemstimmen (beides kostenlos);
   nur das Feedback nutzt die KI, ein kurzer Aufruf pro Versuch mit dem schnellen Modell. Ohne Schlüssel: Selbsteinschätzung plus lokale Messwerte.
   Storage 'echo-komm' = { sessions: [{ t, week, skill, aufgabe, versuche: [{ text, sek, m: {worte, wpm, fuell, fuellListe, hedge}, scores, fb }] }], voice, rate } */
'use strict';
const KEY = 'echo-komm';
const SK = window.KOMM || [], EN = window.KOMM_EN || {};
const FUELL = { de: window.KOMM_FUELL || [], en: window.KOMM_FUELL_EN || [] }, HEDGE = { de: window.KOMM_HEDGE || [], en: window.KOMM_HEDGE_EN || [] };
const S = Object.assign({ sessions: [], voice: '', rate: 1 }, LS.get(KEY, {}) || {});
const save = () => { S.updated = Date.now(); LS.set(KEY, S); };
const app = document.getElementById('app');
const isoWeek = (d = new Date()) => { const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())); const day = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - day); const y0 = new Date(Date.UTC(t.getUTCFullYear(), 0, 1)); return t.getUTCFullYear() + '-W' + String(Math.ceil(((t - y0) / 864e5 + 1) / 7)).padStart(2, '0'); };
const weekNo = () => +isoWeek().split('-W')[1];
const skillOfWeek = () => SK[weekNo() % SK.length];
const doneThisWeek = () => S.sessions.some(s => s.week === isoWeek());
// Sprache: 'auto' wechselt wöchentlich (gerade KW Deutsch, ungerade Englisch)
const lang = () => (S.sprache === 'de' || S.sprache === 'en' ? S.sprache : weekNo() % 2 ? 'en' : 'de');
let V = { view: 'home' }, SES = null, REC = null;

/* ---------- Stimme (kostenlos über den Browser) ---------- */
let VOICES = [];
const loadVoices = () => { VOICES = (window.speechSynthesis ? speechSynthesis.getVoices() : []).filter(v => /^(de|en)/i.test(v.lang)); };
if (window.speechSynthesis) { loadVoices(); speechSynthesis.onvoiceschanged = () => { loadVoices(); if (V.view === 'home') render(); }; }
const rank = v => (/natural|online|neural/i.test(v.name) ? 3 : /google/i.test(v.name) ? 2 : v.localService ? 0 : 1);
const voice = (l = 'de') => { const pool = VOICES.filter(v => v.lang.toLowerCase().startsWith(l)); const pref = l === 'en' ? S.voiceEn : S.voice; return pool.find(v => v.name === pref) || [...pool].sort((a, b) => rank(b) - rank(a) || (l === 'en' ? /GB/i.test(b.lang) - /GB/i.test(a.lang) : 0))[0]; };
function speak(text, onEnd, l) {
  l = l || (SES ? SES.lang : 'de');
  if (!window.speechSynthesis) { toast('Dieser Browser kann nicht vorlesen'); return; }
  speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text), v = voice(l);
  u.lang = l === 'en' ? 'en-GB' : 'de-DE'; if (v) u.voice = v; u.rate = S.rate || 1; if (onEnd) u.onend = onEnd; speechSynthesis.speak(u);
}

/* ---------- Aufnehmen: Spracherkennung fortlaufend, dazu Audio zum Nachhören ---------- */
async function startRec() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { toast('Spracherkennung geht in diesem Browser nicht. Text unten eintippen.'); return; }
  if (window.speechSynthesis) speechSynthesis.cancel();
  REC = { fin: [], interim: '', t0: Date.now(), on: true, audio: null, chunks: [] };
  const r = new SR(); r.lang = SES.lang === 'en' ? 'en-GB' : 'de-DE'; r.continuous = true; r.interimResults = true;
  r.onresult = e => { let it = ''; for (let i = e.resultIndex; i < e.results.length; i++) { const x = e.results[i]; if (x.isFinal) REC.fin.push(x[0].transcript.trim()); else it += x[0].transcript; } REC.interim = it; liveText(); };
  r.onerror = e => { if (e.error === 'not-allowed' || e.error === 'audio-capture') { toast('Kein Mikrofon-Zugriff'); stopRec(); } };
  r.onend = () => { if (REC && REC.on) try { r.start(); } catch { /* restarts after silence */ } };
  REC.r = r; r.start();
  if (S.aufnahme !== false && navigator.mediaDevices && window.MediaRecorder) {
    try { const st = await navigator.mediaDevices.getUserMedia({ audio: true }); const mr = new MediaRecorder(st); REC.mr = mr; REC.stream = st;
      mr.ondataavailable = e => e.data.size && REC.chunks.push(e.data); mr.start(); } catch { /* playback is optional */ }
  }
  REC.tick = setInterval(() => { const el = document.getElementById('rt'); if (!el || !REC) return; const s = Math.floor((Date.now() - REC.t0) / 1000), lim = SES.skill.sek; el.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') + ' / ' + lim + ' s'; el.style.color = s > lim ? 'var(--rec)' : ''; if (s > lim + 45) stopRec(); }, 500);
  render();
}
function liveText() { const el = document.getElementById('live'); if (el && REC) el.textContent = (REC.fin.join(' ') + ' ' + REC.interim).trim() || '…'; }
function stopRec() {
  if (!REC) return; const R = REC; R.on = false; clearInterval(R.tick); try { R.r.stop(); } catch { /* already stopped */ }
  const sek = Math.max(1, Math.round((Date.now() - R.t0) / 1000));
  const fin = () => { const text = (R.fin.join(' ') + ' ' + R.interim).replace(/\s+/g, ' ').trim(); SES.cur = { text, sek, audio: R.chunks.length ? URL.createObjectURL(new Blob(R.chunks, { type: R.mr.mimeType || 'audio/webm' })) : null }; REC = null; render(); };
  if (R.mr && R.mr.state !== 'inactive') { R.mr.onstop = () => { R.stream.getTracks().forEach(t => t.stop()); setTimeout(fin, 300); }; R.mr.stop(); } else setTimeout(fin, 600);
}

/* ---------- lokale Messwerte ---------- */
function messen(text, sek, l = 'de') {
  const low = ' ' + text.toLowerCase().replace(/[.,!?;:„“"()]/g, ' ').replace(/\s+/g, ' ') + ' ';
  const worte = text.split(/\s+/).filter(Boolean).length;
  const count = list => list.map(w => [w, (low.match(new RegExp('(?<= )' + w + '(?= )', 'g')) || []).length]).filter(x => x[1]);
  const f = count(FUELL[l]), h = count(HEDGE[l]), nf = f.reduce((a, x) => a + x[1], 0);
  return { worte, wpm: Math.round(worte / (sek / 60)), fuell: worte ? Math.round(nf / worte * 1000) / 10 : 0, fuellListe: f.map(x => x[0] + ' ×' + x[1]).join(', '), hedge: h.reduce((a, x) => a + x[1], 0), hedgeListe: h.map(x => x[0]).join(', ') };
}
const tempo = w => (w < 110 ? 'eher langsam' : w > 175 ? 'eher schnell' : 'im üblichen Gesprächstempo');

/* ---------- KI-Feedback (ein kurzer Aufruf pro Versuch) ---------- */
const SYS = sk => `Du bist ein direkter, fachkundiger Kommunikationstrainer. Du bewertest eine gesprochene Antwort (Transkript aus der Spracherkennung, Satzzeichen fehlen, Erkennungsfehler möglich und nicht zu bewerten). Trainiert wird: „${sk.titel}“. Technik: ${sk.technik.join(' ')}
${SES && SES.lang === 'en' ? 'Die Antwort ist auf ENGLISCH. Bewerte auch, ob es natürlich und idiomatisch klingt, und nenne im Feld "besser" höchstens einen Sprachfehler mit Korrektur, falls es einen gibt. Feedback-Felder auf Deutsch, das Feld "beispiel" auf Englisch.\n' : ''}Sei ehrlich und konkret, gern kritisch, kein Lob ohne Grund, keine Floskeln. Beziehe dich auf wörtliche Stellen. Deutsch, du-Form.
Antworte NUR mit JSON: {"scores": [${sk.kriterien.map(k => `{"k": "${k}", "s": 1-5}`).join(', ')}], "gut": "ein Satz, was funktioniert hat", "besser": "die wichtigste Schwäche, ein bis zwei Sätze mit Zitat", "beispiel": "so hätte eine starke Antwort klingen können, gleiche Länge, gesprochene Sprache", "fokus": "genau eine Sache für den nächsten Versuch, als Anweisung"}`;
async function bewerten(v, nr) {
  const sk = SES.skill, s = LS.get('echo-settings', {});
  const ctx = sk.mode === 'dialog' ? `Situation/Gegenüber sagt: ${SES.aufgabe}` : `Aufgabe: ${SES.aufgabe}`;
  const prev = nr > 0 && SES.versuche[0] && SES.versuche[0].fb ? `\nVersuch 1 hatte als Fokus: ${SES.versuche[0].fb.fokus}. Bewerte auch, ob das umgesetzt wurde (im Feld "gut" oder "besser").` : '';
  const raw = await askAI(SYS(sk), [{ role: 'user', content: `${ctx}\nVersuch ${nr + 1}, ${v.getippt ? 'getippt statt gesprochen' : `Dauer ${v.sek} s (Ziel ${sk.sek} s), ${v.m.wpm} Wörter/min`}, Füllwörter ${v.m.fuell} pro 100 Wörter.${prev}\nTranskript:\n${v.text}` }], 1200, s.fastModel || 'claude-haiku-5-5');
  const j = parseJSONLoose(raw); if (!j || !Array.isArray(j.scores)) throw new Error('Antwort ohne Bewertung');
  return j;
}

/* ---------- Ansichten ---------- */
function spark(vals, w = 120, h = 28) {
  if (vals.length < 2) return ''; const mx = Math.max(...vals), mn = Math.min(...vals), r = mx - mn || 1;
  const pts = vals.map((v, i) => `${(i / (vals.length - 1) * w).toFixed(1)},${(h - 3 - (v - mn) / r * (h - 6)).toFixed(1)}`).join(' ');
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><polyline points="${pts}" fill="none" stroke="var(--calm)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}
const avg = sc => (sc && sc.length ? sc.reduce((a, x) => a + (+x.s || 0), 0) / sc.length : null);
function home() {
  const sk = skillOfWeek(), done = doneThisWeek(), last = S.sessions.slice(-12);
  const a2 = last.map(s => avg((s.versuche[s.versuche.length - 1] || {}).scores)).filter(x => x != null);
  const fu = last.map(s => (s.versuche[0] || {}).m).filter(Boolean).map(m => m.fuell);
  const opts = l => VOICES.filter(v => v.lang.toLowerCase().startsWith(l)).map(v => `<option value="${esc(v.name)}" ${voice(l) && voice(l).name === v.name ? 'selected' : ''}>${esc(v.name)}</option>`).join('');
  return `<div class="topbar"><a class="link" href="index.html">← Echo</a></div>
  <header class="stack" style="gap:4px"><span class="eyebrow">🗣 Kommunikation · einmal pro Woche</span><h1>${esc(sk.emoji + ' ' + sk.titel)}</h1>
    <span class="small muted">Fertigkeit dieser Woche. Etwa 10 Minuten: Technik, Aufgabe, Feedback, zweiter Versuch.</span></header>
  <div class="row" style="gap:6px">${[['auto', 'Wöchentlich wechseln'], ['de', '🇩🇪 Deutsch'], ['en', '🇬🇧 English']].map(([k, l]) => `<button class="chip" data-act="lang" data-v="${k}" aria-pressed="${(S.sprache || 'auto') === k}">${l}</button>`).join('')}</div>
  <span class="small muted" style="padding:0 4px">Diese Runde: ${lang() === 'en' ? 'Englisch' : 'Deutsch'}</span>
  <section class="card" style="border:2px solid var(--calm)">
    ${done ? '<b>✓ Diese Woche geschafft.</b><span class="small muted">Du kannst trotzdem jederzeit weiter üben.</span>' : ''}
    <div class="stack small" style="gap:6px">${sk.technik.map(t => `<span>• ${esc(t)}</span>`).join('')}</div>
    <button class="btn primary" data-act="start" data-v="${sk.id}">🎙 ${done ? 'Noch eine Runde' : 'Los, ca. 10 Minuten'}</button>
    <details><summary class="small muted">Warum das wirkt</summary><p class="small" style="line-height:1.55;margin:8px 0 0">${esc(sk.warum)}</p></details></section>
  ${S.sessions.length ? `<section class="card"><h3>Verlauf</h3><div class="row spread"><span class="small">Bewertung im letzten Versuch (1–5)</span>${spark(a2)}<b class="mono">${a2.length ? a2[a2.length - 1].toFixed(1).replace('.', ',') : '—'}</b></div>
    <div class="row spread"><span class="small">Füllwörter pro 100 Wörter (Versuch 1)</span>${spark(fu)}<b class="mono">${fu.length ? String(fu[fu.length - 1]).replace('.', ',') : '—'}</b></div>
    <span class="small muted">${S.sessions.length} Runden · ${new Set(S.sessions.map(s => s.week)).size} Wochen</span>
    ${S.sessions.slice(-5).reverse().map(s => { const sk2 = SK.find(x => x.id === s.skill) || {}; const v1 = avg((s.versuche[0] || {}).scores), v2 = avg((s.versuche[1] || {}).scores); return `<div class="row spread small"><span>${esc(sk2.emoji || '')} ${esc(sk2.titel || s.skill)} <span class="muted">· ${new Date(s.t).toLocaleDateString('de-DE')}</span></span><span class="mono">${v1 != null ? v1.toFixed(1).replace('.', ',') : '—'} → ${v2 != null ? v2.toFixed(1).replace('.', ',') : '—'}</span></div>`; }).join('')}</section>` : ''}
  <div id="leute">${window.LEUTE ? LEUTE.html() : ''}</div>
  <h3 style="margin:8px 4px 0">Wann immer dir danach ist</h3>
  ${SK.filter(x => x.id !== sk.id).map(x => `<button class="card" data-act="start" data-v="${x.id}" style="text-align:left;padding:12px 14px;gap:2px"><b>${esc(x.emoji + ' ' + x.titel)}</b><span class="small muted">${x.mode === 'dialog' ? 'Gespräch: Echo spricht, du antwortest' : 'Frei sprechen'} · ${x.sek} s</span></button>`).join('')}
  <details class="card"><summary><b>Stimme und Aufnahme</b></summary><div class="stack" style="gap:8px;margin-top:8px">
    ${VOICES.length ? `<label class="small">Deutsch <select id="vsel">${opts('de')}</select></label><label class="small">English <select id="vsel-en">${opts('en')}</select></label>` : '<span class="small muted">Keine Systemstimme gefunden.</span>'}
    <label class="small row" style="gap:8px">Tempo <input type="range" id="vrate" min="0.8" max="1.2" step="0.05" value="${S.rate || 1}"></label>
    <button class="btn" data-act="vtest">▶ Probe hören</button>
    <label class="small row" style="gap:8px"><input type="checkbox" id="aufn" ${S.aufnahme !== false ? 'checked' : ''}> eigene Stimme zum Nachhören aufnehmen (bleibt nur auf diesem Gerät)</label>
    <span class="small muted">Am natürlichsten klingen die „Natural“-Stimmen in Edge und die Google-Stimmen in Chrome. Alles kostenlos; nur das Feedback nutzt die KI, ein kurzer Aufruf pro Versuch.</span></div></details>`;
}

function session() {
  const sk = SES.skill, nr = SES.versuche.length, cur = SES.cur, fb = SES.fb;
  const dialog = sk.mode === 'dialog';
  const aufgabeHtml = dialog
    ? `<div class="row" style="gap:8px"><button class="btn grow" data-act="hoer">🔊 ${SES.gehoert ? 'Noch mal hören' : 'Gegenüber anhören'}</button><button class="btn" data-act="txt">${SES.zeig ? 'Text aus' : 'Text'}</button></div>${SES.zeig ? `<div class="ans small">${esc(SES.aufgabe)}</div>` : '<span class="small muted">Erst nur hören, wie im echten Gespräch.</span>'}`
    : `<div class="ans">${esc(SES.aufgabe)}</div>`;
  const versuchListe = SES.versuche.map((v, i) => `<div class="card flat" style="gap:6px"><div class="row spread"><b class="small">Versuch ${i + 1}</b><span class="mono small">${v.scores ? avg(v.scores).toFixed(1).replace('.', ',') + ' / 5' : ''}</span></div>${fbHtml(v, i)}</div>`).join('');
  return `<div class="topbar"><button class="link" data-act="home">← Kommunikation</button><span class="small muted">${esc(sk.emoji + ' ' + sk.titel)}</span></div>
  <section class="card"><span class="eyebrow">Technik</span><div class="stack small" style="gap:4px">${sk.technik.map(t => `<span>• ${esc(t)}</span>`).join('')}</div></section>
  <section class="card"><div class="row spread"><span class="eyebrow">${dialog ? 'Gespräch' : 'Aufgabe'} · ${sk.sek} Sekunden</span>${nr === 0 && !cur ? '<button class="link small" data-act="neu">andere Aufgabe</button>' : ''}</div>${aufgabeHtml}</section>
  ${versuchListe}
  ${fb && fb.busy ? '<section class="card"><span class="small muted">Feedback kommt …</span></section>' : ''}${fb && fb.err ? `<section class="card"><span class="small" style="color:var(--rec)">${esc(fb.err)}</span>${selbst()}</section>` : ''}
  ${nr < 2 && !(fb && (fb.busy || fb.err)) ? `<section class="card" style="border:2px solid var(--calm)"><h3>${nr === 0 ? 'Versuch 1' : 'Versuch 2: dieselbe Aufgabe, mit dem Fokus von oben'}</h3>
    ${REC ? `<div class="row spread"><b style="color:var(--rec)">● Aufnahme</b><span class="mono" id="rt">0:00</span></div><div id="live" class="small" style="min-height:48px;line-height:1.5">…</div><button class="btn primary" data-act="stop">Fertig</button>`
      : cur ? `<span class="small muted">So hat die Spracherkennung dich verstanden. Erkennungsfehler hier korrigieren, nicht deine Formulierung.</span><textarea id="tx" rows="5">${esc(cur.text)}</textarea>${cur.audio ? `<audio controls src="${cur.audio}" style="width:100%"></audio>` : ''}<div class="row" style="gap:8px"><button class="btn" data-act="redo">Neu aufnehmen</button><button class="btn primary grow" data-act="eval">Auswerten</button></div>`
      : `<button class="btn primary big" data-act="rec">🎙 Sprechen</button><details><summary class="small muted">Lieber tippen?</summary><textarea id="tx" rows="4" placeholder="So, wie du es sagen würdest"></textarea><button class="btn" data-act="typed">Übernehmen</button></details>`}</section>` : ''}
  ${nr >= 2 && !(fb && fb.busy) ? fazit() : ''}`;
}
function fbHtml(v, i) {
  const m = v.m, f = v.fb;
  return `<span class="small muted">${v.getippt ? 'getippt' : `${v.sek} s`} · ${m.worte} Wörter${v.getippt ? '' : ` · ${m.wpm}/min (${tempo(m.wpm)})`} · Füllwörter ${String(m.fuell).replace('.', ',')}/100${m.fuellListe ? ` (${esc(m.fuellListe)})` : ''}${m.hedge ? ` · Weichmacher: ${esc(m.hedgeListe)}` : ''}</span>
    ${v.scores ? `<div class="stack small" style="gap:2px">${v.scores.map(x => `<div class="row spread"><span>${esc(x.k)}</span><span class="mono">${'●'.repeat(+x.s || 0)}${'○'.repeat(5 - (+x.s || 0))}</span></div>`).join('')}</div>` : ''}
    ${f ? `${f.gut ? `<span class="small"><b>👍</b> ${esc(f.gut)}</span>` : ''}${f.besser ? `<span class="small"><b>🔧</b> ${esc(f.besser)}</span>` : ''}
      ${f.beispiel ? `<details><summary class="small"><b>So hätte es klingen können</b></summary><div class="ans small" style="margin-top:6px">${esc(f.beispiel)}</div><button class="btn" data-act="say" data-v="${i}" style="margin-top:6px">🔊 Vorlesen</button></details>` : ''}
      ${f.fokus ? `<span class="small" style="border-left:3px solid var(--calm);padding-left:8px"><b>Fokus:</b> ${esc(f.fokus)}</span>` : ''}` : ''}
    ${v.audio ? `<audio controls src="${v.audio}" style="width:100%"></audio>` : ''}`;
}
function selbst() {
  const sk = SES.skill;
  return `<span class="small muted">Dann selbst einschätzen, am besten nach dem Nachhören:</span>${sk.kriterien.map((k, i) => `<div class="row spread small"><span>${esc(k)}</span><span class="row" style="gap:2px">${[1, 2, 3, 4, 5].map(n => `<button class="chip" data-act="self" data-v="${i}:${n}" aria-pressed="${(SES.self || [])[i] === n}" style="padding:4px 9px">${n}</button>`).join('')}</span></div>`).join('')}<button class="btn primary" data-act="selfok">Übernehmen</button>`;
}
function fazit() {
  const [a, b] = SES.versuche, d = avg(b.scores) != null && avg(a.scores) != null ? avg(b.scores) - avg(a.scores) : null;
  return `<section class="card" style="border:2px solid var(--gold)"><h3>Runde fertig</h3>
    <span class="small">${d == null ? '' : d > 0.2 ? `Versuch 2 war besser (+${d.toFixed(1).replace('.', ',')}). Genau dieser Sprung ist das Training.` : d < -0.2 ? 'Versuch 2 war schwächer. Passiert, wenn man auf eine Sache achtet und eine andere verliert; nächste Woche wieder.' : 'Etwa gleich. Nimm den Fokus mit in den Alltag: einmal diese Woche bewusst anwenden.'}</span>
    <span class="small muted">Füllwörter ${String(a.m.fuell).replace('.', ',')} → ${String(b.m.fuell).replace('.', ',')} pro 100 Wörter${a.getippt || b.getippt ? '' : ` · Tempo ${a.m.wpm} → ${b.m.wpm}/min`}</span>
    <span class="small"><b>Für die Woche:</b> ${esc((b.fb && b.fb.fokus) || (a.fb && a.fb.fokus) || SES.skill.technik[0])}</span>
    <div class="row" style="gap:8px"><button class="btn" data-act="noch">Neue Aufgabe</button><button class="btn primary grow" data-act="fertig">Speichern</button></div></section>`;
}

function render() { app.innerHTML = V.view === 'ses' ? session() : home(); if (REC) liveText(); }
function newSession(id) {
  const sk = SK.find(x => x.id === id) || skillOfWeek(), l = lang(), all = l === 'en' && EN[sk.id] ? EN[sk.id] : sk.aufgaben, used = new Set(S.sessions.filter(s => s.skill === sk.id).map(s => s.aufgabe));
  const pool = all.filter(a => !used.has(a)); const list = pool.length ? pool : all;
  SES = { skill: sk, lang: all === sk.aufgaben ? 'de' : 'en', aufgabe: list[Math.floor(Math.random() * list.length)], versuche: [], cur: null, fb: null };
  V = { view: 'ses' };
}
async function auswerten(text, sek, audio, getippt) {
  const v = { text, sek, audio, getippt: !!getippt, m: messen(text, sek, SES.lang) }, nr = SES.versuche.length;
  SES.cur = null;
  if (!hasAI()) { SES.pending = v; SES.fb = { err: 'Kein KI-Schlüssel in den Echo-Einstellungen, daher ohne automatisches Feedback.' }; SES.self = []; render(); return; }
  SES.fb = { busy: true }; SES.pending = v; render();
  try { const j = await bewerten(v, nr); v.scores = j.scores.map((x, i) => ({ k: x.k || SES.skill.kriterien[i], s: Math.max(1, Math.min(5, Math.round(+x.s || 1))) })); v.fb = { gut: j.gut, besser: j.besser, beispiel: j.beispiel, fokus: j.fokus };
    SES.versuche.push(v); SES.fb = null; SES.pending = null; gainXP('komm', 10);
  } catch (e) { SES.fb = { err: 'Feedback ging nicht (' + e.message + ').' }; SES.self = []; }
  render(); scrollTo(0, document.body.scrollHeight);
}

app.addEventListener('click', ev => {
  const b = ev.target.closest('[data-act]'); if (!b) return; const a = b.dataset.act, v = b.dataset.v;
  if (a === 'home') { if (REC) stopRec(); V = { view: 'home' }; SES = null; if (window.speechSynthesis) speechSynthesis.cancel(); render(); scrollTo(0, 0); return; }
  if (a === 'start') { newSession(v); render(); scrollTo(0, 0); if (SES.skill.mode === 'dialog') setTimeout(() => { SES.gehoert = true; speak(SES.aufgabe); render(); }, 400); return; }
  if (a === 'neu') { newSession(SES.skill.id); render(); return; }
  if (a === 'hoer') { SES.gehoert = true; speak(SES.aufgabe); render(); return; }
  if (a === 'txt') { SES.zeig = !SES.zeig; render(); return; }
  if (a === 'vtest') { speak('Hallo Julian. So klinge ich, wenn ich dir im Training etwas vorlese.', () => speak('And this is how I sound in English.', null, 'en'), 'de'); return; }
  if (a === 'lang') { S.sprache = v; save(); render(); return; }
  if (a === 'rec') { startRec(); return; }
  if (a === 'stop') { stopRec(); return; }
  if (a === 'redo') { SES.cur = null; startRec(); return; }
  if (a === 'typed') { const t = document.getElementById('tx').value.trim(); if (!t) return; const w = t.split(/\s+/).length; SES.cur = { text: t, sek: Math.max(10, Math.round(w / 2.4)), audio: null, getippt: true }; render(); return; }
  if (a === 'eval') { const t = document.getElementById('tx').value.trim(); if (!t) { toast('Kein Text erkannt. Noch mal sprechen oder tippen.'); return; } auswerten(t, SES.cur.sek, SES.cur.audio, SES.cur.getippt); return; }
  if (a === 'say') { const f = SES.versuche[+v].fb; if (f) speak(f.beispiel); return; }
  if (a === 'self') { const [i, n] = v.split(':').map(Number); (SES.self = SES.self || [])[i] = n; render(); return; }
  if (a === 'selfok') { const p = SES.pending; if (!p) return; p.scores = SES.skill.kriterien.map((k, i) => ({ k, s: (SES.self || [])[i] || 3 })); p.fb = { fokus: SES.skill.technik[SES.versuche.length % SES.skill.technik.length] }; SES.versuche.push(p); SES.pending = null; SES.fb = null; gainXP('komm', 8); render(); return; }
  if (a === 'noch' || a === 'fertig') {
    S.sessions.push({ t: Date.now(), week: isoWeek(), skill: SES.skill.id, lang: SES.lang, aufgabe: SES.aufgabe, versuche: SES.versuche.map(x => ({ text: x.text, sek: x.sek, getippt: x.getippt, m: x.m, scores: x.scores, fb: x.fb })) });
    S.sessions = S.sessions.slice(-200); save(); gainXP('komm', 20);
    if (a === 'noch') { newSession(SES.skill.id); toast('Gespeichert, neue Aufgabe'); render(); scrollTo(0, 0); if (SES.skill.mode === 'dialog') setTimeout(() => { SES.gehoert = true; speak(SES.aufgabe); render(); }, 400); }
    else { toast('Gespeichert. Bis nächste Woche!'); V = { view: 'home' }; SES = null; render(); scrollTo(0, 0); }
  }
});
app.addEventListener('change', ev => {
  if (ev.target.id === 'vsel') { S.voice = ev.target.value; save(); }
  if (ev.target.id === 'vsel-en') { S.voiceEn = ev.target.value; save(); }
  if (ev.target.id === 'vrate') { S.rate = +ev.target.value; save(); }
  if (ev.target.id === 'aufn') { S.aufnahme = ev.target.checked; save(); }
});
render();
if (location.hash === '#leute') { const el = document.getElementById('leute'); if (el) el.scrollIntoView(); }
