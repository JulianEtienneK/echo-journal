/* Echo · Zeit (24.12.2026, Julian: „sammel nebenbei von den jeweiligen Modulen auch die investierte Zeit
   sowie Echozeit insgesamt"). Läuft still auf jeder Seite mit.

   Speicher 'echo-zeit' = { seit, d: { 'YYYY-MM-DD': { <modul>: sekunden } }, updated }.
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
  const modul = () => { if (seite !== 'index') return seite; let tab = ''; try { tab = S.tab; } catch { /* S noch nicht da */ }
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
    return { z: read(K, {}).d || {}, stb: read('echo-stbpfad', {}).days || {}, lab: read('echo-labor', {}).sec || {}, es: read('echo-es', {}).sec || {}, da: read('echo-dansk', {}).sec || {}, nl: read('echo-nl', {}).sec || {}, w, frei: read('echo-wiwi-free', {}).days || {} };
  }
  /* Ein Tag: mods = Sekunden je Modul (inkl. außerhalb), echo = Zeit in der App, extern = nur außerhalb */
  function tag(d, Q) {
    Q = Q || quellen(); const m = Object.assign({}, Q.z[d] || {}), hoch = (id, s) => { if (s > (m[id] || 0)) m[id] = s; };
    hoch('stb-pfad', (Q.stb[d] || {}).sec || 0); hoch('labor', Q.lab[d] || 0);
    hoch('habla', (Q.es[d] || 0) - (m['spanisch-training'] || 0)); hoch('dansk', Q.da[d] || 0); hoch('nederlands', Q.nl[d] || 0);
    const pod = {}; for (const nr of NR) { const x = Q.w[nr][d] || {}; pod[nr] = (x.pod || 0) * 60; hoch('wiwi-' + nr, Math.max(0, (x.sec || 0) - pod[nr])); }
    let echo = 0; for (const s of Object.values(m)) echo += s;
    let extern = 0; for (const nr of NR) if (pod[nr]) { m['wiwi-' + nr] = (m['wiwi-' + nr] || 0) + pod[nr]; extern += pod[nr]; }
    /* WiWi-Uhr: läuft beim Lesen der Studienbriefe; was davon auf der offenen WiWi-Seite lag, ist schon Echozeit */
    const f = Q.frei[d]; if (f && f.sec) {
      const drin = Math.min(m.wiwi || 0, f.sec); m.wiwi = (m.wiwi || 0) - drin; extern += f.sec - drin; let rest = f.sec;
      for (const nr of NR) { const s = Math.min(rest, (f.by || {})[nr] || 0); if (s) { m['wiwi-' + nr] = (m['wiwi-' + nr] || 0) + s; rest -= s; } }
      m.wiwi += rest;
    }
    for (const k of Object.keys(m)) if (!(m[k] >= 1)) delete m[k];
    return { mods: m, echo, extern };
  }
  function alleTage(Q) { const s = new Set(); for (const o of [Q.z, Q.stb, Q.lab, Q.es, Q.da, Q.nl, Q.frei, ...Object.values(Q.w)]) for (const d of Object.keys(o)) if (/^\d{4}-\d\d-\d\d$/.test(d)) s.add(d); return [...s].sort(); }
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
    if (B.seit && (!Z.seit || B.seit < Z.seit)) Z.seit = B.seit; Z.updated = Date.now(); try { localStorage.setItem(K, JSON.stringify(Z)); } catch { /* voll */ }
  }
  window.ZEIT = { tag, summe, mischen, flush, seit: () => read(K, {}).seit || dk() };
})();
