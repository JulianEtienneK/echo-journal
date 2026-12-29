/* Echo · Eule: a short learning window before sleep: the evening round is Spanisch, StB-Pfad and Medizin or Psychologie (alternating daily; King's College until 12.12.2026), 5 minutes each (Comedy taken out again on 06.12.2026: too heady before sleep) (extendable), and a morning recall of everything learned in it.
   Why: sleep after learning consolidates facts, and relearning the next morning makes it stick with less effort (Mazza et al. 2016).
   Storage 'echo-eule' = { cur: {start, end, items} | null, sessions: [{id, start, end, after, items, done, res}], snooze, updated }.
   Item = { src: 'stb'|'med'|'quiz:<bank>'|'wege'|'frei', q, a, ref, t }. Pages call EULE.push(item); it only records while a window is open.
   Morning: on the Echo start page a popup asks each item first (retrieval), reveals, and a missed item returns once at the end.
   Missed items also go back into their own learning plan (StB card due tomorrow, medicine card due now, quiz question due now). */
'use strict';
(() => {
  const K = 'echo-eule';
  const get = () => { try { return Object.assign({ cur: null, sessions: [] }, JSON.parse(localStorage.getItem(K) || '{}')); } catch { return { cur: null, sessions: [] }; } };
  const put = E => { E.updated = Date.now(); try { localStorage.setItem(K, JSON.stringify(E)); } catch { /* blocked */ } };
  const lsj = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } };
  const lsset = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* blocked */ } };
  const e = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // formulas in cards from the learning paths (same notation as stb-pfad.js mf): \frac{a}{b}, \sqrt{x}, x^{…}, x_{…}, and the older ASCII forms √(…), x^(…), (A) / (B)
  const fm = raw => {
    const h = e(raw);
    const grp = (s, i, o = '{', c = '}') => { if (s[i] !== o) return null; let d = 0; for (let j = i; j < s.length; j++) { if (s[j] === o) d++; else if (s[j] === c && --d === 0) return [s.slice(i + 1, j), j + 1]; } return null; };
    const par = (s, i) => grp(s, i, '(', ')');
    const walk = s => { let out = '', i = 0;
      while (i < s.length) {
        if (s.startsWith('\\frac', i)) { const a = grp(s, i + 5), b = a && grp(s, a[1]); if (a && b) { out += `<span class="mfrac"><span>${walk(a[0])}</span><span>${walk(b[0])}</span></span>`; i = b[1]; continue; } }
        if (s.startsWith('\\sqrt', i)) { const a = grp(s, i + 5); if (a) { out += `√<span class="msqrt">${walk(a[0])}</span>`; i = a[1]; continue; } }
        if (s[i] === '√' && s[i + 1] === '(') { const a = par(s, i + 1); if (a) { out += `√<span class="msqrt">${walk(a[0])}</span>`; i = a[1]; continue; } }
        if (s[i] === '^' && s[i + 1] === '(' && i > 0) { const a = par(s, i + 1); if (a) { out += `<sup>${walk(a[0])}</sup>`; i = a[1]; continue; } }
        if (s[i] === '(') { const a = par(s, i), m = a && s.slice(a[1]).match(/^\s?\/\s?\(/); if (m) { const b = par(s, a[1] + m[0].length - 1); if (b) { out += `<span class="mfrac"><span>${walk(a[0])}</span><span>${walk(b[0])}</span></span>`; i = b[1]; continue; } } }
        if ((s[i] === '^' || s[i] === '_') && i > 0) { const tag = s[i] === '^' ? 'sup' : 'sub', a = grp(s, i + 1);
          if (a) { out += `<${tag}>${walk(a[0])}</${tag}>`; i = a[1]; continue; }
          const m = s.slice(i + 1).match(/^[−-]?[0-9A-Za-zα-ωµ*]+(?:[,.][0-9]+)?/); if (m) { out += `<${tag}>${m[0]}</${tag}>`; i += 1 + m[0].length; continue; } }
        out += s[i]; i++; }
      return out; };
    return walk(h);
  };
  const dk = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const MIN = 60000;
  // 26.12.2026: auch in den Sprachkursen (Unterordner) geladen
  const KURS = (/\/(habla|dansk|nederlands)\/(index\.html)?$/.exec(location.pathname) || [])[1], ROOT = KURS ? '../' : '';
  const SEITE = KURS ? KURS + '/index.html' : location.pathname.split('/').pop() || 'index.html';
  // evening round: three blocks of 5 minutes; the window moves on block by block (Julian, 01.12.2026: 4 × 5 incl. Comedy; 06.12.2026: Comedy out, 3 × 5)
  const BLOCK = 5;
  const ROUND = [[...(Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 864e5) % 2
    ? ['da', 'dansk/index.html', '🇩🇰', 'Dänisch', 'Hören, Karten, einen Satz bauen – bis Kalundborg']
    : ['es', 'spanisch.html', '🇪🇸', 'Spanisch', 'Vokabeln oder Grammatik'])], ['stb', 'stb-pfad.html#heute', '⚖️', 'Steuerberater', 'StB-Pfad: fällige Karten oder nächste Lektion'], // 12.12.2026: King's College prep left the round; Medizin and Psychologie alternate by day instead
    ...(Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 864e5) % 2
      ? [['med', 'medizin.html#round-psy', '🧠', 'Psychologie', 'Erst die Grundlagen, dann Gehirn, Botenstoffe und Störungen']]
      : [['med', 'medizin.html#round-med', '🩺', 'Medizin', 'Erst die Grundlagen, dann Organe und Krankheiten']]),
    // 12.12.2026: optional closing block, spoken and playful; deliberately NO cards and no morning recall (that version was dropped on 06.12.)
    ['witz', 'witz.html', '🎭', 'Sprechen & Witz', 'Zum Abschluss, freiwillig: eine Übung laut, keine Karten']];
  // review opens at the next 3 am after the window (26.12.2026: war 4 Uhr, Julian steht früh auf), and at least 3 hours after it ended
  function afterOf(end) { const d = new Date(end); d.setHours(3, 0, 0, 0); if (d.getTime() <= end) d.setDate(d.getDate() + 1); return Math.max(d.getTime(), end + 3 * 60 * MIN); }
  function xp(n) {
    const G = lsj('echo-games', null) || { xp: 0, days: {}, rechnen: { best: 0 }, quiz: {}, sound: true };
    G.days = G.days || {}; const t = dk(new Date()), d = G.days[t] || (G.days[t] = { xp: 0 });
    d.eule = (d.eule || 0) + 1; d.xp = (d.xp || 0) + n; G.xp = (G.xp || 0) + n; G.updated = Date.now(); lsset('echo-games', G);
  }
  /* 23.12.2026: Mehrere Fenster an einem Abend sind EINE Sitzung. Vorher legte jedes Fenster eine eigene an —
     der Zaehler und die erledigten Bloecke fingen wieder bei null an, und morgens wurde nur ein Teil abgefragt. */
  const SAMENIGHT = 6 * 60 * MIN;
  const openSession = (E, now) => E.sessions.filter(s => !s.done && !s.res && now - s.end < SAMENIGHT && s.after > now).pop() || null;
  function close(E) {
    if (!E.cur) return E;
    const c = E.cur; c.end = Math.min(c.end, Date.now());
    if (c.end - c.start >= 4 * MIN) { const d = new Date(c.start - 3 * 60 * MIN); (E.abend = E.abend || {})[dk(d)] = 1; } // Haken „Eule" im Plan; nach Mitternacht zählt noch der Vorabend
    if (c.items.length || (c.done || []).length) {
      const prev = openSession(E, Date.now());
      if (prev) { // an dieselbe Sitzung anhaengen statt eine neue anzulegen
        const key = x => x.src + '|' + (x.ref || x.q);
        const have = new Set(prev.items.map(key));
        for (const it of c.items) if (!have.has(key(it))) { prev.items.push(it); have.add(key(it)); }
        prev.end = Math.max(prev.end, c.end); prev.after = afterOf(prev.end);
        prev.topics = [...new Set((prev.topics || []).concat(c.done || [], c.topic ? [c.topic] : []))];
      } else if (c.items.length) {
        E.sessions.push({ id: 's' + c.start, start: c.start, end: c.end, after: afterOf(c.end), items: c.items, done: false, topics: [...new Set((c.done || []).concat(c.topic ? [c.topic] : []))] });
      }
    }
    E.sessions = E.sessions.filter(s => !s.done || s.end > Date.now() - 30 * 24 * 60 * MIN).slice(-40);
    E.cur = null; return E;
  }
  const active = () => { const E = get(); return !!(E.cur && E.cur.end > Date.now()); };

  /* ---------- styles ---------- */
  const css = `.eu-badge{position:fixed;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:9999;display:flex;gap:6px;align-items:center;background:var(--surface,#fff);color:var(--ink,#1a1e1c);border:2px solid var(--gold,#A87D14);border-radius:99px;padding:6px 8px 6px 12px;box-shadow:0 6px 24px rgba(0,0,0,.18);font:600 14px/1 var(--f-body,system-ui)}
  .eu-badge button{font:inherit;border:1px solid var(--line,#ddd);background:var(--surface-2,#eee);color:inherit;border-radius:99px;padding:5px 9px;cursor:pointer}
  .eu-ov{position:fixed;inset:0;z-index:10000;background:rgba(10,14,12,.55);display:grid;place-items:end center;padding:12px}
  .eu-box{width:min(520px,100%);max-height:90vh;overflow:auto;background:var(--bg,#F2F3EF);color:var(--ink,#1a1e1c);border-radius:22px;padding:18px;display:grid;gap:12px;font-family:var(--f-body,system-ui)}
  .eu-box h2{margin:0;font-family:var(--f-display,inherit);font-size:22px}
  .eu-opt{display:grid;grid-template-columns:auto minmax(0,1fr);gap:12px;align-items:center;text-align:left;text-decoration:none;color:inherit;background:var(--surface,#fff);border:1px solid var(--line,#ddd);border-radius:16px;padding:12px 14px;cursor:pointer;font:inherit}
  .eu-opt.hi{border:2px solid var(--calm,#1B8173)}
  .eu-opt b{display:block}.eu-opt small{color:var(--muted,#666)}
  .eu-row{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
  .eu-btn{font:600 15px var(--f-body,system-ui);border:1px solid var(--line,#ddd);background:var(--surface,#fff);color:inherit;border-radius:14px;padding:12px;cursor:pointer}
  .eu-btn.p{background:var(--calm,#1B8173);color:#fff;border-color:transparent}
  .eu-a{background:rgba(27,129,115,.12);border-radius:12px;padding:10px 12px;line-height:1.5;white-space:pre-wrap}
  .mfrac{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;margin:0 .15em;line-height:1.15}.mfrac>span:first-child{border-bottom:1px solid currentColor;padding:0 .2em .1em}.mfrac>span:last-child{padding:.1em .2em 0}.msqrt{border-top:1px solid currentColor;padding:0 .1em}
  .eu-box textarea,.eu-box input{width:100%;box-sizing:border-box;font:inherit;padding:10px 12px;border-radius:12px;border:1px solid var(--line,#ddd);background:var(--surface,#fff);color:inherit}
  .eu-muted{color:var(--muted,#666);font-size:13px;line-height:1.45}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const ov = (html, fest) => { document.querySelectorAll('.eu-ov').forEach(x => x.remove()); const o = document.createElement('div'); o.className = 'eu-ov'; o.innerHTML = `<div class="eu-box">${html}</div>`; document.body.appendChild(o); o.addEventListener('click', ev => { if (ev.target === o && !fest) o.remove(); }); return o; }; // fest: ein Tipp daneben schließt nicht

  /* ---------- the window ---------- */
  function start(min = BLOCK) {
    const E = get(); if (E.cur && E.cur.end > Date.now()) return choose();
    close(E);
    const now = Date.now(), prev = openSession(E, now); // dieselbe Sitzung fortsetzen, wenn der Abend schon lief
    if (prev) { E.cur = { start: prev.start, end: now + min * MIN, items: prev.items, done: prev.topics || [] }; E.sessions = E.sessions.filter(x => x !== prev); }
    else E.cur = { start: now, end: now + min * MIN, items: [], done: [] };
    put(E); badge(); choose();
  }
  function extend(min = 5) { const E = get(); if (!E.cur) return; E.cur.end = Math.max(E.cur.end, Date.now()) + min * MIN; put(E); badge(); }
  function stop() { const E = get(), n = E.cur ? E.cur.items.length : 0; put(close(E)); badge(); goodnight(n); }
  function goodnight(n) {
    const o = ov(`<h2>🦉 Gute Nacht</h2><span>${n ? `${n} ${n === 1 ? 'Sache' : 'Sachen'} gemerkt. Morgen früh fragt Echo sie dich ab, bevor du nachschaust.` : 'Diesmal wurde nichts aufgezeichnet. Für Gelerntes außerhalb von Echo gibt es den ✍️-Knopf.'}</span>
      <div style="border-top:1px solid rgba(127,127,127,.25);padding-top:10px;display:grid;gap:8px"><b>📓 Freiwillig: 2 Minuten Journaling</b><span class="eu-muted">Was war heute das Wichtigste, das du gehört oder erlebt hast, aus einer Doku, einem Podcast oder einem Gespräch? Kurz erzählen. Als Frage notiert, fragt Echo es dich morgen früh ab.</span>
      <div class="eu-row"><a class="eu-btn" href="${ROOT}index.html#journal" style="text-align:center;text-decoration:none">🎙 Ins Journal sprechen</a><button class="eu-btn" data-eu="note">✍️ Als Frage notieren</button></div></div>
      <span class="eu-muted">Danach das Handy auf den Schrank. Schlaf ist der Teil, in dem das Gelernte fest wird.</span><button class="eu-btn p" data-eu="x">Gute Nacht</button>`);
    o.querySelector('[data-eu=x]').onclick = () => o.remove();
    o.querySelector('[data-eu=note]').onclick = free;
    o.querySelector('a[href$="index.html#journal"]').addEventListener('click', () => { if (SEITE === 'index.html') setTimeout(() => location.reload(), 30); });
  }
  // start one block of the round: fresh 5 minutes, then open its page
  function go(topic) {
    const E = get();
    if (!E.cur) {
      close(E);
      const now = Date.now(), prev = openSession(E, now); // heute Abend schon gelernt? Dann dort weiter
      if (prev) { E.cur = { start: prev.start, end: 0, items: prev.items, done: prev.topics || [] }; E.sessions = E.sessions.filter(x => x !== prev); }
      else E.cur = { start: now, end: 0, items: [], done: [] };
    }
    E.cur.done = E.cur.done || []; if (E.cur.topic && E.cur.topic !== topic && !E.cur.done.includes(E.cur.topic)) E.cur.done.push(E.cur.topic);
    E.cur.topic = topic; E.cur.asked = false; E.cur.end = Date.now() + BLOCK * MIN; put(E); badge();
  }
  function nextBlock(r) {
    const E = get(), n = E.cur ? E.cur.items.length : 0;
    const o = ov(`<h2>🦉 5 Minuten um</h2><span>${r[0] === 'witz' ? `Die drei Lernblöcke sind durch. Zum Abschluss noch <b>🎭 Sprechen & Witz</b>? Eine kurze Übung laut, spielen statt lernen.` : `Weiter mit <b>${r[2]} ${r[3]}</b>? ${r[4]}.`}</span><span class="eu-muted">${n} ${n === 1 ? 'Sache' : 'Sachen'} bisher gemerkt.</span>
      <div class="eu-row"><button class="eu-btn" data-eu="night">Gute Nacht</button><a class="eu-btn p" style="text-align:center;text-decoration:none" href="${ROOT}${r[1]}" data-eu="go">Weiter (5 min)</a></div>
      <button class="eu-btn" data-eu="finish">Erst fertig machen (+3 min)</button>`);
    o.onclick = null;
    // 06.12.2026: finish the current lesson first (e.g. a Spanish round), then Eule asks again
    o.querySelector('[data-eu=finish]').onclick = () => { const E2 = get(); if (E2.cur) { E2.cur.end = Date.now() + 3 * MIN; E2.cur.asked = false; put(E2); } o.remove(); badge(); };
    o.querySelector('[data-eu=go]').addEventListener('click', () => { go(r[0]); if (r[1].split('#')[0] === SEITE) setTimeout(() => location.reload(), 30); });
    o.querySelector('[data-eu=night]').onclick = () => { o.remove(); stop(); };
  }
  function choose() {
    const E = get(), done = E.cur ? (E.cur.done || []).concat(E.cur.topic && E.cur.end <= Date.now() ? [E.cur.topic] : []) : [], now = E.cur && E.cur.end > Date.now() ? E.cur.topic : null;
    const L = [['medizin.html', '🩺', 'Medizin', 'Lernrunde Anatomie, Krankheiten, Stoffwechsel'],
      ['dansk/index.html', '🇩🇰', 'Dänisch', 'Hören, Karten, einen Satz bauen'], ['spanisch.html', '🇪🇸', 'Spanisch', 'Vokabeln oder Grammatik'],
      ['labor.html', '🫀', 'Kardiologie', 'Ein Thema in deinem Tempo'], ['bcc.html', '🧫', 'Kalundborg', 'Grundlagen, Case, Sprechen'],       ['spiele.html#quiz-ernmed', '🥗', 'Ernährungsmedizin-Quiz', ''], ['spiele.html#quiz-steuer', '🧾', 'Steuer-Fallquiz', ''], ['wege.html', '🪷', 'Buddhismus und Stoa', '']];
    const o = ov(`<h2>🦉 Abendrunde · 3 × 5 Minuten</h2><span class="eu-muted">Was du dabei neu lernst oder falsch hast, fragt Echo dich morgen früh ab. Nach 5 Minuten schlägt Eule den nächsten Block vor. 🎭 zum Abschluss ist freiwillig und landet nicht in der Abfrage.</span>
      ${ROUND.map(r => `<a class="eu-opt hi" href="${ROOT}${r[1]}" data-topic="${r[0]}" style="${done.includes(r[0]) ? 'opacity:.55' : ''}"><span style="font-size:30px">${r[2]}</span><span><b>${r[3]} · 5 min${r[0] === 'witz' ? ' · freiwillig' : ''}${done.includes(r[0]) ? ' ✓' : now === r[0] ? ' · läuft' : ''}</b><small>${r[4]}</small></span></a>`).join('')}
      <details><summary class="eu-muted" style="cursor:pointer">Stattdessen etwas anderes</summary><div style="display:grid;gap:8px;margin-top:8px">
      ${L.map(x => `<a class="eu-opt" href="${ROOT}${x[0]}"><span style="font-size:22px">${x[1]}</span><span><b>${x[2]}</b>${x[3] ? `<small>${x[3]}</small>` : ''}</span></a>`).join('')}
      <button class="eu-opt" data-eu="free"><span style="font-size:22px">✍️</span><span><b>Etwas anderes</b><small>Buch, Skript, Video: Frage und Antwort selbst notieren</small></span></button></div></details>`);
    o.querySelector('[data-eu=free]').onclick = free;
    o.querySelectorAll('a.eu-opt').forEach(a => a.addEventListener('click', () => { if (a.dataset.topic && a.dataset.topic !== now) go(a.dataset.topic); if (a.getAttribute('href').split('#')[0] === ROOT + SEITE) setTimeout(() => location.reload(), 30); }));
  }
  function free() {
    const o = ov(`<h2>✍️ Was hast du gelernt?</h2><span class="eu-muted">Als Frage formulieren, die du dir morgen selbst stellen würdest. Das Formulieren ist schon Lernen.</span>
      <input id="eu-q" placeholder="Frage, z. B. Was regelt § 11 EStG?"><textarea id="eu-a" rows="4" placeholder="Antwort"></textarea>
      <div class="eu-row"><button class="eu-btn" data-eu="x">Fertig</button><button class="eu-btn p" data-eu="save">Speichern, noch eine</button></div>`);
    const sv = () => { const q = o.querySelector('#eu-q').value.trim(), a = o.querySelector('#eu-a').value.trim(); if (q && a) push({ src: 'frei', q, a, force: true }); return !!(q && a); };
    o.querySelector('[data-eu=save]').onclick = () => { if (sv()) free(); };
    o.querySelector('[data-eu=x]').onclick = () => { sv(); o.remove(); };
    setTimeout(() => o.querySelector('#eu-q').focus(), 50);
  }
  /* 26.12.2026, Julian: „warum werden da so wenige angezeigt, hatte heute 4 und deutlich mehr Karten gemacht".
     Aufgezeichnet wurde nur im laufenden 5-Minuten-Fenster. Jetzt zählt der ganze Abend ab 18 Uhr, auch ohne gestartete Eule. */
  const abend = () => { const h = new Date().getHours(); return h >= 18 || h < 3; };
  function push(it) {
    if (window.IN_RUNDE) return false;
    const E = get(), offen = E.cur && E.cur.end >= Date.now(); if (!offen && !it.force && !abend()) return false;
    // a note after the round is over (journaling on the good-night card) goes into tonight's session for the morning recall
    let tgt = E.cur;
    if (!tgt) { const now = Date.now(); tgt = openSession(E, now); if (tgt) { tgt.end = now; tgt.after = afterOf(now); } else { tgt = { id: 's' + now, start: now, end: now, after: afterOf(now), items: [], done: false }; E.sessions.push(tgt); } }
    const key = it.src + '|' + (it.ref || it.q);
    if (tgt.items.some(x => x.src + '|' + (x.ref || x.q) === key)) return false;
    tgt.items.push({ src: it.src, q: String(it.q).slice(0, 400), a: String(it.a).slice(0, 900), ref: it.ref || null, ctx: it.ctx ? String(it.ctx).slice(0, 160) : null, opts: Array.isArray(it.opts) && it.opts.length > 1 ? it.opts.slice(0, 6).map(x => String(x).slice(0, 300)) : null, t: Date.now() }); put(E);
    const n = document.getElementById('eu-n'); if (n) n.textContent = tgt.items.length;
    return true;
  }
  let timer = null;
  function badge() {
    document.querySelectorAll('.eu-badge').forEach(x => x.remove()); clearInterval(timer);
    const E = get(); if (!E.cur) return;
    if (E.cur.end <= Date.now()) {
      const left = ROUND.filter(r => !(E.cur.done || []).includes(r[0]) && r[0] !== E.cur.topic);
      if (E.cur.topic && left.length && !E.cur.asked) { E.cur.asked = true; put(E); return nextBlock(left[0]); }
      const n = E.cur.items.length; put(close(E)); goodnight(n); return;
    }
    const b = document.createElement('div'); b.className = 'eu-badge'; if (KURS) b.style.bottom = 'calc(84px + env(safe-area-inset-bottom))';
    b.innerHTML = `<span>🦉 <span id="eu-t"></span> · <span id="eu-n">${E.cur.items.length}</span></span><button data-eu="free" aria-label="Notieren">✍️</button><button data-eu="ext">+5</button><button data-eu="menu" aria-label="Themen">☰</button><button data-eu="stop" aria-label="Beenden">✕</button>`;
    document.body.appendChild(b);
    b.querySelector('[data-eu=free]').onclick = free; b.querySelector('[data-eu=ext]').onclick = () => extend(5);
    b.querySelector('[data-eu=menu]').onclick = choose; b.querySelector('[data-eu=stop]').onclick = stop;
    const upd = () => { const E2 = get(); if (!E2.cur) { badge(); return; } const left = E2.cur.end - Date.now(); if (left <= 0) { badge(); return; } const s = Math.ceil(left / 1000); const el = document.getElementById('eu-t'); if (el) el.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
    upd(); timer = setInterval(upd, 1000);
  }

  /* ---------- morning recall ---------- */
  const ikey = it => it.src + '|' + (it.ref || it.q);
  // was in dieser Sitzung noch abgefragt werden kann (15.12.2026: alte „NICHT"-Fragen ohne Auswahl fallen weg; Comedy und Wege ohne Abfrage)
  const offenIn = s => { const a = new Set(s.asked || []); return (s.items || []).filter(it => it.src !== 'comedy' && it.src !== 'wege' && !a.has(ikey(it)) && !(it.src === 'med' && !it.opts && /\bNICHT\b|\bKEINE?\b/.test(it.q))); };
  const ready = () => { const E = get(), now = Date.now(); return E.sessions.filter(s => !s.done && s.after <= now && s.after > now - 3 * 24 * 60 * MIN && offenIn(s).length); };
  function morning(force) {
    const E = get(), rs = ready(); if (!rs.length) return;
    if (!force && E.snooze && E.snooze > Date.now()) return;
    // interleave sources so two items of the same topic rarely follow each other, newest night first
    const items = []; for (const s of rs) for (const it of offenIn(s)) items.push(Object.assign({ sid: s.id }, it));
    if (!items.length) { const E3 = get(); for (const s of E3.sessions) if (rs.some(r => r.id === s.id)) s.done = true; put(E3); return; }
    const by = {}; for (const it of items.sort(() => Math.random() - 0.5)) (by[it.src] = by[it.src] || []).push(it);
    const lists = Object.values(by), q = []; while (lists.some(l => l.length)) for (const l of lists) if (l.length) q.push(l.shift());
    const CAP = 40; // 23.12.2026: war 25 — der Rest wurde stillschweigend als erledigt abgehakt
    const M = { q: q.slice(0, CAP).map(it => ({ it })), i: 0, shown: false, ok: 0, miss: new Set(), rest: Math.max(0, q.length - CAP) };
    const label = s => s === 'stb' ? '⚖️ StB-Pfad' : s.startsWith('pfad:echo-wiwi-') ? '🎓 WiWi ' + s.slice(15) : s === 'med' ? '🩺 Medizin' : s.startsWith('quiz:') ? '🎯 Quiz' : s === 'wege' ? '🪷 Wege' : s === 'comedy' ? '😂 Comedy' : s === 'kcl' ? "🎓 King's College" : s === 'es' ? '🇪🇸 Spanisch' : s === 'da' ? '🇩🇰 Dänisch' : s === 'nl' ? '🇳🇱 Niederländisch' : s === 'labor' ? '🫀 Kardiologie' : s === 'bcc' ? '🧫 Kalundborg' : '✍️ Eigene Notiz';
    const o = ov('', true), box = o.querySelector('.eu-box');
    o.onclick = null;
    // Phone challenge (Echo, 'echo-phone'): ask about yesterday first, if it is still open.
    const BQ = (() => { try { const pd = lsj('echo-phone', null); if (!pd) return null; const td = dk(new Date()), y = new Date(); y.setDate(y.getDate() - 1); const yd = dk(y);
      const c = (pd.list || []).find(x => x.start <= td && td <= x.end); if (!c || yd < c.start) return null; const v = c.days[yd] || {}; return v.box || v.asked ? null : { pd, c, yd }; } catch { return null; } })();
    const VQ = (() => { try { const v = lsj('echo-vplan', null) || { days: {} }, y = new Date(); y.setDate(y.getDate() - 1); const yd = dk(y);
      return yd >= '2026-12-01' && yd <= '2026-12-31' && !v.days[yd] ? { v, yd } : null; } catch { return null; } })();
    function vplanCard() {
      box.innerHTML = `<span class="eu-muted">🌅 Guten Morgen · 📵 Dezember</span><h2 style="font-size:19px;line-height:1.35">Gestern Handy nach Plan? (unter 1 Stunde, Hinge nur 18 bis 19 Uhr draußen)</h2>
        <span class="eu-muted">Ehrlich antworten. Ein Nein ist ein Datenpunkt, kein Reset.</span><div class="eu-row"><button class="eu-btn" data-eu="vn">Nein</button><button class="eu-btn p" data-eu="vy">Ja</button></div>`;
      const fin = ok => { VQ.v.days[VQ.yd] = ok ? 'ok' : 'no'; lsset('echo-vplan', VQ.v); VQ.done = true; draw(); };
      box.querySelector('[data-eu=vy]').onclick = () => fin(true); box.querySelector('[data-eu=vn]').onclick = () => fin(false);
    }
    function boxCard() {
      box.innerHTML = `<span class="eu-muted">🌅 Guten Morgen · 📦 Challenge</span><h2 style="font-size:19px;line-height:1.35">Gestern beim Heimkommen: Handy direkt in die Box?</h2>
        <span class="eu-muted">Ehrlich antworten, ein Nein ist ein Datenpunkt, kein Reset.</span><div class="eu-row"><button class="eu-btn" data-eu="bn">Nein</button><button class="eu-btn p" data-eu="by">Ja</button></div>`;
      const fin = yes => { const d = BQ.c.days[BQ.yd] || {}; if (yes) d.box = true; else d.asked = true; BQ.c.days[BQ.yd] = d;
        if (yes && !BQ.c.won && Object.values(BQ.c.days).filter(v => v && v.box).length >= BQ.c.goal) BQ.c.won = true; lsset('echo-phone', BQ.pd); BQ.done = true; draw(); };
      box.querySelector('[data-eu=by]').onclick = () => fin(true); box.querySelector('[data-eu=bn]').onclick = () => fin(false);
    }
    /* 26.12.2026: Karten mit Platz in einem Modul werden hier richtig benotet wie bei StB und sind damit für heute erledigt
       (vorher kamen sie in der Tagesrunde gleich noch einmal). Ohne Platz (eigene Notiz, einzelner Fallschritt) bleibt es bei zwei Knöpfen. */
    // jede Antwort sofort abhaken, auch wenn die Runde danach mit „Später" oder durch Schließen der Seite endet
    const haken = it => { const E2 = get(), k = ikey(it); for (const s of E2.sessions) if (rs.some(r => r.id === s.id)) s.asked = [...new Set((s.asked || []).concat(k))]; put(E2); };
    const plan = c => c.again ? null : c.plan === undefined ? (c.plan = lerne(c.it)) : c.plan;
    const kn = (c, erst) => ABSTAND.knoepfe({ attr: g => `data-eu-g="${g}"`, wann: g => ABSTAND.text(plan(c).wann(g)), cls: 'eu-btn', pc: 'p', erst });
    function draw() {
      if (VQ && !VQ.done) return vplanCard();
      if (M.i >= M.q.length) return finish();
      const c = M.q[M.i], it = c.it, KT = window.KARTE, qt = KT ? KT.q(it.q, it.a) : it.q;
      box.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center"><span class="eu-muted">🌅 Guten Morgen · ${Math.min(M.i + 1, M.q.length)}/${M.q.length}${c.again ? ' · noch einmal' : ''}</span><button class="eu-btn" style="padding:6px 10px" data-eu="later">Später</button></div>
        <span class="eu-muted">${label(it.src)}${it.ctx ? ` · <b style="font-weight:600">${e(it.ctx)}</b>` : ''}</span><h2 style="font-size:19px;line-height:1.35">${fm(qt)}</h2>
        ${it.opts ? (c.pick == null
            ? `<div style="display:grid;gap:8px">${(c.order = c.order || it.opts.slice().sort(() => Math.random() - 0.5)).map((x, j) => `<button class="eu-btn" style="text-align:left" data-eu-pick="${j}">${fm(x)}</button>`).join('')}</div>`
            : `<div class="eu-a">${c.pick === it.a ? '✓ Richtig: ' : '✗ Du hattest: ' + fm(c.pick) + '<br>Richtig: '}${fm(it.a)}</div>${c.pick === it.a && plan(c) ? kn(c, 'Geraten') : `<button class="eu-btn p" data-eu="${c.pick === it.a ? 'yes' : 'no'}">Weiter</button>`}`)
          : M.shown ? `<div class="eu-a">${fm(it.a)}</div>${plan(c) ? kn(c) : '<div class="eu-row"><button class="eu-btn" data-eu="no">Nicht gewusst</button><button class="eu-btn p" data-eu="yes">Gewusst</button></div>'}`
          : `<span class="eu-muted">Erst aus dem Kopf beantworten, am besten halblaut, dann aufdecken.</span><button class="eu-btn p" data-eu="show">Aufdecken</button>`}
        ${KT ? KT.btn({ q: qt, a: it.a, ctx: it.ctx || label(it.src), opts: it.opts ? it.opts.join(' | ') : '', shown: M.shown || c.pick != null }) : ''}<button data-eu="del" style="align-self:flex-start;background:none;border:0;color:var(--muted,#888);font:inherit;font-size:13px;cursor:pointer;padding:4px 0">🗑 Karte löschen</button>`;
      box.querySelector('[data-eu=later]').onclick = () => { const E2 = get(); E2.snooze = Date.now() + 2 * 60 * MIN; put(E2); o.remove(); try { render(); } catch { /* nur auf der Startseite */ } };
      const sh = box.querySelector('[data-eu=show]'); if (sh) sh.onclick = () => { M.shown = true; draw(); };
      box.querySelectorAll('[data-eu-pick]').forEach(bt => bt.onclick = () => { c.pick = c.order[+bt.dataset.euPick]; draw(); });
      // delete: drop the card from this round (and its repeat) without counting it; 26.12.2026: und aus dem Modul selbst (mit Rückgängig)
      box.querySelector('[data-eu=del]').onclick = () => { M.q = M.q.filter((x, j) => j < M.i || x.it !== it); M.miss.delete(it); M.shown = false; if (KT && it.ref && SPEICHER(it.src)) KT.weg({ m: SPEICHER(it.src), id: it.ref, q: qt }); const E2 = get(); for (const s of E2.sessions) s.items = (s.items || []).filter(x => !(x.q === it.q && x.a === it.a)); put(E2); draw(); };
      box.querySelectorAll('[data-eu-g]').forEach(bt => bt.onclick = () => {
        const g = +bt.dataset.euG; plan(c).note(g); haken(it);
        if (g > 1) M.ok++; else { M.weg = (M.weg || []).concat(it); M.q.push({ it, again: true }); } M.i++; M.shown = false; draw(); });
      const y = box.querySelector('[data-eu=yes]'), n = box.querySelector('[data-eu=no]');
      if (y) y.onclick = () => { if (!c.again) { M.ok++; haken(it); } M.i++; M.shown = false; draw(); };
      if (n) n.onclick = () => { if (!c.again) { M.miss.add(it); haken(it); feedBack(it); M.q.push({ it, again: true }); } M.i++; M.shown = false; draw(); }; // the repeat gets its own c (no pick, new order)
    }
    function finish() {
      const missed = [...M.miss];
      missed.push(...(M.weg || []));
      const E2 = get(), askedKeys = M.q.filter(x => !x.again).map(x => x.it.src + '|' + (x.it.ref || x.it.q));
      for (const s of E2.sessions) if (rs.some(r => r.id === s.id)) {
        s.asked = [...new Set((s.asked || []).concat(askedKeys))];
        const open = offenIn(s).length;
        if (open) continue;                       // Sitzung bleibt offen, bis wirklich alles dran war
        s.done = true; s.res = { ok: (s.res ? s.res.ok : 0) + M.ok, n: (s.res ? s.res.n : 0) + M.q.filter(x => !x.again).length };
      }
      E2.snooze = 0; put(E2); xp(10 + M.ok * 2);
      const runde = !M.rest && window.RUNDE && RUNDE.offen(); if (window.RUNDE) RUNDE.haken(true);
      box.innerHTML = `<h2>🦉 ${M.ok} von ${M.q.filter(x => !x.again).length} gewusst</h2>
        <span>${missed.length ? `${missed.length} ${missed.length === 1 ? 'Sache kommt' : 'Sachen kommen'} in ${[...new Set(missed.map(x => label(x.src)))].join(', ')} bald wieder dran.` : 'Alles saß. Die normalen Abstände übernehmen ab hier.'}</span>
        <span class="eu-muted">+${10 + M.ok * 2} XP</span>${M.rest ? `<button class="eu-btn p" data-eu="rest">Weiter: noch ${M.rest} ${M.rest === 1 ? 'Karte' : 'Karten'}</button>` : ''}${runde ? `<button class="eu-btn p" data-eu="runde">☀️ Weiter zur Tagesrunde (7 min)</button><button class="eu-btn" data-eu="x">Fertig</button>` : '<button class="eu-btn p" data-eu="x">Fertig</button>'}`;
      const ru = box.querySelector('[data-eu=runde]'); if (ru) ru.onclick = () => { o.remove(); RUNDE.start(); };
      box.querySelector('[data-eu=x]').onclick = () => o.remove();
      const rb = box.querySelector('[data-eu=rest]'); if (rb) rb.onclick = () => { o.remove(); morning(true); };
      try { render(); } catch { /* nur auf der Startseite */ }
    }
    const redraw = () => { if (!o.isConnected) removeEventListener('karte', redraw); else if (M.i < M.q.length) draw(); }; addEventListener('karte', redraw);
    draw();
  }
  // a missed item goes back into its own plan
  const SPEICHER = s => s === 'stb' ? 'echo-stbpfad' : s.startsWith('pfad:') ? s.slice(5) : s === 'med' || s === 'kcl' || s === 'labor' || s === 'bcc' ? 'echo-' + s : KURSE[s] || null;
  const KURSE = { es: 'echo-habla', da: 'echo-dansk-kursus', nl: 'echo-nl-kursus' };
  /* Karte im Speicher ihres Moduls: { wann(g): Tage, note(g) } oder null. Fälle (k.…) werden nur als Ganzes in der Lernrunde geplant. */
  function lerne(it) {
    const m = it.ref && window.ABSTAND && window.KARTE && SPEICHER(it.src); if (!m || (it.src === 'med' && it.ref.startsWith('k.'))) return null;
    const teil = KARTE.teil(m), hol = () => { const S = lsj(m, null), c = S && (S[teil] || {})[it.ref]; return c && !c.x ? { S, c } : null; };
    if (!hol()) return null;
    const opt = c => Object.assign(teil === 'srs' ? { alt: c.iv, faellig: c.due, fehler: Math.max(0, (2.5 - c.ef) / .2) } : teil === 'wd' ? { alt: c.iv, faellig: new Date(c.due + 'T12:00').getTime() } : ABSTAND.alt(c, teil === 'c' ? [0, 1, 3, 7, 16, 35, 80, 180] : null), { frueher: 1 });
    const tag = n => { const d = new Date(); d.setDate(d.getDate() + n); return dk(d); };
    return {
      wann: g => { const { c } = hol() || { c: {} }; return ABSTAND.vorschau(c, g, opt(c)); },
      note(g) {
        const h = hol(); if (!h) return; const { S, c } = h, n = ABSTAND.note(c, g, opt(c));
        if (teil === 'srs') { c.iv = g > 1 ? n : 0; c.due = ABSTAND.termin(n); }
        else if (teil === 'c') { if (g > 1) c.n = (c.n || 0) + 1; else { c.w = (c.w || 0) + 1; c.lp = (c.lp || 0) + 1; } c.d = ABSTAND.termin(n); c.t = Date.now(); c.b = [1, 3, 7, 16, 35, 80, 180].filter(x => c.S >= x).length; }
        else { c.due = tag(n); if (teil === 'wd') c.iv = n; else { c.n = (c.n || 0) + 1; if (g === 1) c.lapses = (c.lapses || 0) + 1; c.last = dk(new Date()); if (teil === 'cards') c.b = g > 1 ? ABSTAND.stufe(c.S) : 0; } }
        S.updated = Date.now(); lsset(m, S);
      },
    };
  }
  function feedBack(it) {
    try {
      if (it.src === 'stb' && it.ref) { const P = lsj('echo-stbpfad', null); if (P && P.cards && P.cards[it.ref]) { const c = P.cards[it.ref]; if (c.x) return; if (c.S && window.ABSTAND) ABSTAND.note(c, 1); c.b = 0; c.due = dk(new Date()); P.updated = Date.now(); lsset('echo-stbpfad', P); } }
      else if (it.src.startsWith('pfad:') && it.ref) { const k = it.src.slice(5), P = lsj(k, null); if (P && P.cards && P.cards[it.ref]) { const c = P.cards[it.ref]; if (c.x) return; if (c.S && window.ABSTAND) ABSTAND.note(c, 1); c.b = 0; c.due = dk(new Date()); P.updated = Date.now(); lsset(k, P); } }
      else if (it.src === 'med' && it.ref) { const M = lsj('echo-med', null); if (M && M.c && M.c[it.ref] && !M.c[it.ref].x) { M.c[it.ref].d = Date.now(); M.updated = Date.now(); lsset('echo-med', M); } }
      else if (it.src.startsWith('quiz:') && it.ref) { const G = lsj('echo-games', null), bank = it.src.slice(5); const s = G && G.quiz && G.quiz[bank] && G.quiz[bank][it.ref]; if (s) { s.b = 0; s.d = Date.now(); G.updated = Date.now(); lsset('echo-games', G); } }
      else if (it.src === 'kcl' && it.ref) { const C = lsj('echo-kcl', null); if (C && C.cards && C.cards[it.ref]) { const c = C.cards[it.ref]; if (c.x) return; if (c.S && window.ABSTAND) ABSTAND.note(c, 1); c.b = 0; c.due = dk(new Date()); C.updated = Date.now(); lsset('echo-kcl', C); } }
      else if (KURSE[it.src] && it.ref && it.ref.includes(':')) { const k = KURSE[it.src], K = lsj(k, null), c = K && K.srs && K.srs[it.ref]; if (c && !c.x) { if (c.S && window.ABSTAND) ABSTAND.note(c, 1); c.iv = 0; c.due = Date.now(); lsset(k, K); } }
      else if (it.src === 'da' && it.ref) { const K = lsj('echo-dansk', null); if (K && K.w && K.w[it.ref]) { K.w[it.ref].b = 0; K.w[it.ref].due = dk(new Date()); K.updated = Date.now(); lsset('echo-dansk', K); } }
      else if (it.src === 'wege' && it.ref) { const W = lsj('echo-wege', null); if (W) { W.rev = W.rev || {}; W.rev[it.ref] = { b: 0, due: dk(new Date()) }; W.updated = Date.now(); lsset('echo-wege', W); } }
    } catch { /* the morning review still counts */ }
  }

  window.EULE = { start, extend, stop, push, active, choose, free, morning, ready: () => ready().reduce((a, s) => a + offenIn(s).length, 0), _afterOf: afterOf, ov, fm };
  const boot = () => {
    badge();
    if (SEITE !== 'index.html') return;
    // 04.12.2026: no delay any more, the morning round opens right away; 26.12.2026: ab 3 Uhr, danach bzw. sonst die Tagesrunde
    /* 29.12.2026, Julian: „einmal täglich". Es zählt das Öffnen, nicht das Beenden: Nach „Später" oder einem Neuladen
       kommt am selben Tag kein Fenster mehr von selbst, auch nicht ersatzweise die Tagesrunde. Beides wartet als Karte auf der Startseite. */
    const E = get(), td = dk(new Date()); if (new Date().getHours() < 3 || E.autoDay === td) return;
    if (ready().length) { E.autoDay = td; E.snooze = 0; put(E); morning(true); }
    else if (window.RUNDE && RUNDE.auto()) { const E2 = get(); E2.autoDay = td; put(E2); }
  };
  if (window.IN_RUNDE) return;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
