/* Echo · Zeit (24.12.2026, Julian: „sammel nebenbei von den jeweiligen Modulen auch die investierte Zeit
   sowie Echozeit insgesamt"). Läuft still auf jeder Seite mit.

   Speicher 'echo-zeit' = { seit, d: { 'YYYY-MM-DD': { <modul>: sekunden } }, pl: [{ i, m, min, d }], updated }.
   pl = nachgetragene Podcasts (25.12.2026). StB- und WiWi-Pfade führen ihr Podcast-Log selbst (P.pod.log, P.days[tag].pod),
   weil die Minuten dort aufs Tagesziel zählen; bei den Sprachen wandern sie aus demselben Grund zusätzlich in sec.
   Gezählt wird, solange die Seite sichtbar ist und in den letzten drei Minuten etwas passiert ist (tippen,
   klicken, scrollen) oder gerade Ton läuft bzw. aufgenommen wird. Sind mehrere Echo-Fenster zugleich
   sichtbar, zählt nur eines ('echo-zeit-wer'), sonst wäre die Gesamtzeit doppelt.

   Ältere Zeiten bleiben in den Modulen, wo sie immer lagen, und werden beim Lesen dazugenommen:
   je Tag gilt der größere der beiden Werte, nie die Summe. Podcast-Minuten und die WiWi-Uhr
   (Studienbriefe) gehören zum Modul, aber nicht zur Echozeit: sie entstehen außerhalb der App. */
(function () {
  'use strict';
  const K = 'echo-zeit', LOCK = 'echo-zeit-wer', IDLE = 180e3, TICK = 5000;
  const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch { return d; } };
  const p2 = n => String(n).padStart(2, '0');
  const dk = (x = new Date()) => x.getFullYear() + '-' + p2(x.getMonth() + 1) + '-' + p2(x.getDate());
  const kurs = /\/(habla|dansk|nederlands)\/(index\.html)?$/.exec(location.pathname);
  const seite = kurs ? kurs[1] : (location.pathname.split('/').pop() || 'index').replace(/\.html?$/, '') || 'index';
  /* Die Startseite enthält auch Rätsel und den Dialog; die bekommen eigene Zeilen. */
  const modul = () => { if (window.ZEIT_MODUL) return window.ZEIT_MODUL; // Tagesrunde: Zeit gehört dem Modul der gezeigten Karte
    if (seite !== 'index') return seite; let tab = ''; try { tab = S.tab; } catch { /* S noch nicht da */ }
    return tab === 'xw' || tab === 'games' ? 'raetsel' : tab === 'socratic' ? 'dialog' : 'index'; };

  /* ---- zählen ---- */
  const ich = Math.random().toString(36).slice(2), puf = {}, ton = new Set();
  let akt = Date.now(), last = Date.now();
  for (const e of ['pointerdown', 'pointermove', 'keydown', 'wheel', 'touchstart', 'scroll']) addEventListener(e, () => { akt = Date.now(); }, { passive: true, capture: true });
  try { const pl = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { ton.add(this); return pl.apply(this, arguments); }; } catch { /* egal */ }
  try { const st = MediaRecorder.prototype.start; MediaRecorder.prototype.start = function () { ton.add(this); return st.apply(this, arguments); }; } catch { /* kein Mikro */ }
  const laeuft = () => { let on = false; for (const m of ton) { const an = 'paused' in m ? !m.paused && !m.ended && !m.muted : m.state === 'recording'; if (an) on = true; else ton.delete(m); }
    try { on = on || speechSynthesis.speaking; } catch { /* egal */ } return on; };
  const dran = now => { if (!document.hasFocus()) { const w = read(LOCK, {}); if (w.id && w.id !== ich && now - w.t < TICK * 1.8) return false; }
    try { localStorage.setItem(LOCK, JSON.stringify({ id: ich, t: now })); } catch { /* voll */ } return true; };
  function flush() {
    if (!Object.keys(puf).length) return;
    const Z = read(K, {}); Z.d = Z.d || {}; Z.seit = Z.seit || dk();
    for (const [d, m] of Object.entries(puf)) { const t = Z.d[d] || (Z.d[d] = {}); for (const [id, s] of Object.entries(m)) t[id] = Math.round(((t[id] || 0) + s) * 10) / 10; delete puf[d]; }
    Z.updated = Date.now(); try { localStorage.setItem(K, JSON.stringify(Z)); } catch { /* voll */ }
  }
  let n = 0;
  function tick() {
    const now = Date.now(), dt = Math.min((now - last) / 1000, TICK / 1000 + 1); last = now;
    if (document.hidden || dt <= 0 || (now - akt > IDLE && !laeuft()) || !dran(now)) return;
    const d = dk(), t = puf[d] || (puf[d] = {}), id = modul(); t[id] = (t[id] || 0) + dt;
    if (++n % 3 === 0) flush();
  }
  if (window.top === window.self) {
    setInterval(tick, TICK);
    document.addEventListener('visibilitychange', () => { if (document.hidden) { flush(); } else { last = akt = Date.now(); } });
    addEventListener('pagehide', flush);
  }

  /* ---- lesen ---- */
  const NR = ['31021', '31071', '55207', '31681'];
  function quellen() {
    const w = {}; for (const nr of NR) w[nr] = (read('echo-wiwi-' + nr, {}).days) || {};
    const Z = read(K, {}); return { z: Z.d || {}, pl: Z.pl || [], stb: read('echo-stbpfad', {}).days || {}, lab: read('echo-labor', {}).sec || {}, es: read('echo-es', {}).sec || {}, da: read('echo-dansk', {}).sec || {}, nl: read('echo-nl', {}).sec || {}, w, frei: read('echo-wiwi-free', {}).days || {} };
  }
  /* Ein Tag: mods = Sekunden je Modul (inkl. außerhalb), echo = Zeit in der App, extern = nur außerhalb */
  function tag(d, Q) {
    Q = Q || quellen(); const m = Object.assign({}, Q.z[d] || {}), hoch = (id, s) => { if (s > (m[id] || 0)) m[id] = s; };
    const ph = {}; for (const e of Q.pl) if (e.d === d) ph[e.m] = (ph[e.m] || 0) + e.min * 60;
    const sp = ((Q.stb[d] || {}).pod || 0) * 60; if (sp) ph['stb-pfad'] = sp;
    hoch('stb-pfad', Math.max(0, ((Q.stb[d] || {}).sec || 0) - sp)); hoch('labor', Q.lab[d] || 0);
    hoch('habla', (Q.es[d] || 0) - (ph.habla || 0) - (m['spanisch-training'] || 0)); hoch('dansk', (Q.da[d] || 0) - (ph.dansk || 0)); hoch('nederlands', (Q.nl[d] || 0) - (ph.nederlands || 0));
    const pod = {}; for (const nr of NR) { const x = Q.w[nr][d] || {}; pod[nr] = (x.pod || 0) * 60; hoch('wiwi-' + nr, Math.max(0, (x.sec || 0) - pod[nr])); }
    let echo = 0; for (const s of Object.values(m)) echo += s;
    let extern = 0; for (const nr of NR) if (pod[nr]) { m['wiwi-' + nr] = (m['wiwi-' + nr] || 0) + pod[nr]; extern += pod[nr]; }
    for (const [k, s] of Object.entries(ph)) { m[k] = (m[k] || 0) + s; extern += s; }
    /* WiWi-Uhr: läuft beim Lesen der Studienbriefe; was davon auf der offenen WiWi-Seite lag, ist schon Echozeit */
    const f = Q.frei[d]; if (f && f.sec) {
      const drin = Math.min(m.wiwi || 0, f.sec); m.wiwi = (m.wiwi || 0) - drin; extern += f.sec - drin; let rest = f.sec;
      for (const nr of NR) { const s = Math.min(rest, (f.by || {})[nr] || 0); if (s) { m['wiwi-' + nr] = (m['wiwi-' + nr] || 0) + s; rest -= s; } }
      m.wiwi += rest;
    }
    for (const k of Object.keys(m)) if (!(m[k] >= 1)) delete m[k];
    return { mods: m, echo, extern };
  }
  function alleTage(Q) { const s = new Set(Q.pl.map(e => e.d)); for (const o of [Q.z, Q.stb, Q.lab, Q.es, Q.da, Q.nl, Q.frei, ...Object.values(Q.w)]) for (const d of Object.keys(o)) if (/^\d{4}-\d\d-\d\d$/.test(d)) s.add(d); return [...s].sort(); }
  /* n = Anzahl Tage bis heute, 0 = alles */
  function summe(n) {
    flush(); const Q = quellen(); let T = alleTage(Q);
    if (n) { const a = new Date(); a.setHours(12, 0, 0, 0); a.setDate(a.getDate() - n + 1); const ab = dk(a); T = T.filter(d => d >= ab && d <= dk()); }
    const R = { mods: {}, echo: 0, extern: 0, tage: 0 };
    for (const d of T) { const x = tag(d, Q); if (x.echo + x.extern < 1) continue; R.tage++; R.echo += x.echo; R.extern += x.extern; for (const [k, s] of Object.entries(x.mods)) R.mods[k] = (R.mods[k] || 0) + s; }
    return R;
  }
  /* Sicherung einspielen: je Tag und Modul gewinnt der größere Wert, nichts geht verloren */
  function mischen(B) {
    if (!B || !B.d) return; flush(); const Z = read(K, {}); Z.d = Z.d || {};
    for (const [d, m] of Object.entries(B.d)) { const t = Z.d[d] || (Z.d[d] = {}); for (const [k, s] of Object.entries(m)) if (s > (t[k] || 0)) t[k] = s; }
    if (B.pl) { Z.pl = Z.pl || []; const da = new Set(Z.pl.map(e => e.i)); for (const e of B.pl) if (!da.has(e.i)) Z.pl.push(e); }
    if (B.seit && (!Z.seit || B.seit < Z.seit)) Z.seit = B.seit; Z.updated = Date.now(); try { localStorage.setItem(K, JSON.stringify(Z)); } catch { /* voll */ }
  }

  /* ---- Podcasts nachtragen ---- */
  const PFADE = { 'stb-pfad': 'echo-stbpfad', 'wiwi-31021': 'echo-wiwi-31021', 'wiwi-31071': 'echo-wiwi-31071', 'wiwi-55207': 'echo-wiwi-55207', 'wiwi-31681': 'echo-wiwi-31681' };
  const SPRACHE = { habla: 'echo-es', dansk: 'echo-dansk', nederlands: 'echo-nl' };
  const schreib = (k, v) => { v.updated = Date.now(); try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
  const secPlus = (k, d, s) => { const o = read(k, {}); o.sec = o.sec || {}; o.sec[d] = Math.max(0, (o.sec[d] || 0) + s); schreib(k, o); };
  function podLog(mod) { return PFADE[mod] ? ((read(PFADE[mod], {}).pod || {}).log || []) : (read(K, {}).pl || []).filter(e => e.m === mod); }
  /* Ist der Pfad selbst geöffnet, hält er seinen Stand im Speicher: dann trägt er ein (window.PODPFAD), sonst ginge der Eintrag beim nächsten Sichern verloren. */
  function podAdd(mod, min, d) {
    min = Math.max(1, Math.min(600, Math.round(min))); d = d || dk();
    if (PFADE[mod]) {
      if (window.PODPFAD && seite === mod) { window.PODPFAD.add(min, d); return min; }
      const P = read(PFADE[mod], {}); P.pod = P.pod || {}; (P.pod.log = P.pod.log || []).push({ d, min }); P.days = P.days || {};
      const t = P.days[d] || (P.days[d] = { sec: 0, rev: 0 }); t.sec = (t.sec || 0) + min * 60; t.pod = (t.pod || 0) + min; return schreib(PFADE[mod], P) && min;
    }
    flush(); const Z = read(K, {}); Z.seit = Z.seit || dk(); (Z.pl = Z.pl || []).push({ i: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), m: mod, min, d });
    if (!schreib(K, Z)) return 0; if (SPRACHE[mod]) secPlus(SPRACHE[mod], d, min * 60); return min;
  }
  function podUndo(mod) {
    if (PFADE[mod]) {
      if (window.PODPFAD && seite === mod) return window.PODPFAD.undo();
      const P = read(PFADE[mod], {}), e = ((P.pod || {}).log || []).pop(); if (!e) return 0; const t = (P.days || {})[e.d];
      if (t) { t.sec = Math.max(0, (t.sec || 0) - e.min * 60); t.pod = Math.max(0, (t.pod || 0) - e.min); } schreib(PFADE[mod], P); return e.min;
    }
    flush(); const Z = read(K, {}), l = Z.pl || []; let i = l.length - 1; while (i >= 0 && l[i].m !== mod) i--; if (i < 0) return 0;
    const [e] = l.splice(i, 1); schreib(K, Z); if (SPRACHE[mod]) secPlus(SPRACHE[mod], e.d, -e.min * 60); return e.min;
  }
  const dauer = m => m >= 60 ? Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + m % 60 + ' min' : '') : m + ' min';
  /* mods = [[id, Name], …]; bei einem Modul ohne Auswahl. Das Feld zeichnet sich nach dem Eintragen selbst neu. */
  function podFeld(mods, wahl, klasse = 'card') {
    if (!mods.some(m => m[0] === wahl)) wahl = mods[0][0];
    const l = podLog(wahl), h = l.filter(e => e.d === dk()).reduce((a, e) => a + e.min, 0), g = l.reduce((a, e) => a + e.min, 0);
    const tage = Array.from({ length: 15 }, (_, i) => { const x = new Date(); x.setHours(12, 0, 0, 0); x.setDate(x.getDate() - i); return `<option value="${dk(x)}">${i === 0 ? 'Heute' : i === 1 ? 'Gestern' : x.toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'numeric' })}</option>`; }).join('');
    return `<div class="${klasse} podf" data-mods='${JSON.stringify(mods).replace(/'/g, '&#39;').replace(/</g, '&lt;')}' data-kl="${klasse}"><div class="podk"><b>🎧 Podcast nachtragen</b><span>${h ? dauer(h) + ' heute' : g ? dauer(g) + ' gesamt' : ''}</span></div>
      ${mods.length > 1 ? `<select data-pod="mod" aria-label="Modul">${mods.map(m => `<option value="${m[0]}"${m[0] === wahl ? ' selected' : ''}>${m[1]}</option>`).join('')}</select>` : ''}
      <div class="podr"><input data-pod="min" type="number" inputmode="numeric" min="1" max="600" placeholder="min" aria-label="Minuten"><select data-pod="tag" aria-label="Tag">${tage}</select>
      <button type="button" data-pod="add">Eintragen</button>${l.length ? '<button type="button" data-pod="undo" aria-label="Letzten Eintrag zurücknehmen">↺</button>' : ''}</div></div>`;
  }
  const css = document.createElement('style');
  css.textContent = `.podf{display:grid;gap:8px;padding:12px 14px}.podf .podk{display:flex;justify-content:space-between;gap:10px;font-size:14px}.podf .podk span{color:var(--muted)}
  .podf .podr{display:flex;gap:8px}.podf input,.podf select,.podf button{box-sizing:border-box;min-width:0;height:44px;margin:0;border-radius:12px;border:1px solid var(--line);background:var(--surface-2,var(--surface));color:var(--ink);font:inherit;font-size:15px;padding:0 12px}
  .podf input{flex:1 1 90px;width:90px;appearance:textfield;-moz-appearance:textfield}.podf input::-webkit-inner-spin-button{display:none}.podf .podr select{flex:0 1 118px}.podf button{font-weight:600;cursor:pointer;flex:none}.podf button[data-pod=add]{color:var(--calm)}.podf select option{background:var(--surface);color:var(--ink)}`;
  document.head.appendChild(css);
  const neu = (f, wahl) => { const o = document.createElement('div'); o.innerHTML = podFeld(JSON.parse(f.dataset.mods), wahl, f.dataset.kl); f.replaceWith(o.firstElementChild); };
  const modOf = f => { const s = f.querySelector('[data-pod=mod]'); return s ? s.value : JSON.parse(f.dataset.mods)[0][0]; };
  const sag = t => { if (typeof toast === 'function') toast(t, 'ok'); };
  function podKlick(f, was) {
    const mod = modOf(f); try { localStorage.setItem('echo-pod-modul', JSON.stringify(mod)); } catch { /* egal */ }
    if (was === 'undo') { const m = podUndo(mod); sag(m ? `🎧 ${m} min zurückgenommen` : 'Nichts zurückzunehmen'); }
    else { const v = parseInt(f.querySelector('[data-pod=min]').value, 10) || 0, s = f.querySelector('[data-pod=tag]'); if (v < 1) { sag('Minuten eintragen'); return; }
      const m = podAdd(mod, v, s.value); if (!m) { sag('Speichern ging nicht'); return; } sag(`🎧 ${m} min eingetragen${s.selectedIndex ? ' (' + s.options[s.selectedIndex].text + ')' : ''}`); }
    neu(f, mod); dispatchEvent(new Event('podcast'));
  }
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('button[data-pod]'); if (b) podKlick(b.closest('.podf'), b.dataset.pod); });
  document.addEventListener('change', e => { if (e.target.matches && e.target.matches('.podf [data-pod=mod]')) neu(e.target.closest('.podf'), e.target.value); });
  document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches && e.target.matches('.podf [data-pod=min]')) { e.preventDefault(); podKlick(e.target.closest('.podf'), 'add'); } });
  window.ZEIT = { tag, summe, mischen, flush, podFeld, podAdd, podUndo, podLetztes: () => read('echo-pod-modul', ''), seit: () => read(K, {}).seit || dk() };
})();
