/* Echo · Karten umformulieren (22.12.2026): a card question that is too ambiguous for its answer can be reworded, by AI or by hand, for every card
   (prepared, own, from questions). Loaded before eule.js and the page scripts on every page that quizzes cards.
   Storage 'echo-karten' = { f: { key: new question }, updated }, key = shown question + answer, so the same question with another answer stays untouched.
   Card data itself is never changed: KARTE.q(q, a) returns the wording to show, learning progress and intervals stay as they are. */
/* 25.12.2026 (Julian: „ermögliche auch Antworten anzupassen, damit Begriffe erklärt oder Abkürzungen ausgeschrieben werden"):
   s.a[key(ursprüngliche Frage, ursprüngliche Antwort)] = neue Antwort → KARTE.a(q0, a0) liefert die Fassung zum Anzeigen. Geprüft und
   gespeichert wird weiter mit dem Original. s.n[id] = eigene Erklärung unter einer Karte, deren Antwortoptionen fest sind (Medizin-Atlas). */
'use strict';
(() => {
  const K = 'echo-karten';
  const lsj = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } };
  const get = () => { const s = lsj(K, null) || {}; s.f = s.f || {}; s.a = s.a || {}; s.n = s.n || {}; s.x = s.x || []; return s; };
  const e = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // same cuts as EULE.push, so a card and its copy in the morning recall share one key
  const key = (q, a) => String(q).slice(0, 400) + '\u00a6' + String(a).slice(0, 200);
  let mem = null, memRaw = null; // parsed once per stored state: lists look up many cards per render
  function map() { let raw = null; try { raw = localStorage.getItem(K); } catch { /* blocked */ } if (!mem || raw !== memRaw) { memRaw = raw; mem = get(); } return mem; }
  // follow the chain (reworded twice: old → new → newer)
  function q(q0, a) { const f = map().f, seen = new Set(); let x = q0; for (;;) { const k = key(x, a); if (seen.has(k) || !Object.prototype.hasOwnProperty.call(f, k)) return x; seen.add(k); x = f[k]; } }
  function set(from, a, to) {
    const s = get(); delete s.f[key(to, a)]; // back to an earlier wording must not loop
    s.f[key(from, a)] = to; s.updated = Date.now();
    try { localStorage.setItem(K, JSON.stringify(s)); return true; } catch { return false; }
  }
  // 29.12.2026: q1 = eindeutigere Fassung aus den Daten; eine eigene Umformulierung (am Original oder an q1) geht immer vor
  const frage = (q0, q1, a) => { const x = q(q0, a); return x !== q0 || !q1 ? x : q(q1, a); };
  /* „Fall: Sachverhalt\n→ Frage": oben steht nur die Frage, der Sachverhalt klein darunter zum Aufklappen. fmt = Formel-Darstellung der Seite */
  const kopf = (text, fmt = e, tag = '<h2 style="font-size:19px;line-height:1.35">') => {
    const m = String(text).match(/^Fall: ([\s\S]*)\n→ ([\s\S]*)$/); if (!m) return tag + fmt(text) + '</h2>';
    return tag + fmt(m[2]) + '</h2><details open style="font-size:14px;line-height:1.5;opacity:.85"><summary style="cursor:pointer;font-weight:600">Sachverhalt</summary>' + fmt(m[1]) + '</details>';
  };
  const own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  const a = (q0, a0) => { const m = map().a, k = key(q0, a0); return own(m, k) ? m[k] : a0; };
  const notiz = id => map().n[id] || '';
  function put(teil, k, v, fn) { const s = get(); if (fn) fn(s[teil]); else if (v == null) delete s[teil][k]; else s[teil][k] = v; s.updated = Date.now(); try { localStorage.setItem(K, JSON.stringify(s)); return true; } catch { return false; } }
  const hasAI = () => !!(lsj('echo-settings', {}).anthropicKey || '').trim();
  const SYS = 'Du verbesserst die Frage einer Lernkarte (Abruf aus dem Gedächtnis). Problem: Die Frage ist womöglich zu uneindeutig, sodass man die hinterlegte Antwort nicht erraten kann oder mehrere Antworten passen würden. ' +
    'Formuliere die Frage so um, dass genau die hinterlegte Antwort die einzige passende ist: Nenne Fachgebiet oder Zusammenhang, die gesuchte Art der Antwort (z. B. Norm, Begriff, Grund, Zahl) und bei Aufzählungen die Anzahl. ' +
    'Verrate die Antwort nicht, auch nicht durch Wörter daraus, die sie offensichtlich machen. Behalte Sachverhalt, Zahlen, Formeln und Schreibweisen (z. B. \\frac{a}{b}, x_{1}) unverändert bei, füge keine neuen Fakten hinzu und ändere nicht, was gefragt ist. Sprache der Frage beibehalten, so kurz wie möglich. ' +
    'Gib nur ein JSON-Array mit drei unterschiedlichen Formulierungen als Strings zurück.';
  const SYSA = 'Du überarbeitest die Antwort einer Lernkarte, damit der Lernende sie ohne Nachschlagen versteht. Der fachliche Inhalt bleibt exakt gleich: keine neuen Behauptungen, Zahlen, Normen, Formeln und Schreibweisen (z. B. \\frac{a}{b}, x_{1}) unverändert lassen. ' +
    'Erkläre nur Begriffe und Abkürzungen, bei denen du sicher bist. Sprache der Antwort beibehalten, so kurz wie möglich, kein Markdown. Gib nur ein JSON-Array mit genau drei Strings zurück: ' +
    '1. dieselbe Antwort, jede Abkürzung beim ersten Vorkommen ausgeschrieben (Kurzform in Klammern dahinter); 2. dieselbe Antwort, Fachbegriffe jeweils in Klammern mit wenigen Worten erklärt; 3. dieselbe Antwort in einfacher Alltagssprache.';
  const SYSN = 'Du schreibst eine kurze Verständnishilfe zu einer Lernkarte aus Medizin oder Psychologie: Abkürzungen ausschreiben, Fachbegriffe erklären. Nur gesichertes Lehrbuchwissen, nichts Unsicheres, kein Markdown, höchstens 60 Wörter je Fassung. ' +
    'Gib nur ein JSON-Array mit genau drei Strings zurück: 1. Abkürzungen und Fachbegriffe aus der Karte als kurze Liste „Begriff: Erklärung“, mit Semikolon getrennt; 2. der Zusammenhang in einfacher Alltagssprache; 3. warum die Antwort stimmt, Schritt für Schritt.';
  async function suggest(q0, a, ctx, opts, sys = SYS) {
    const s = lsj('echo-settings', {});
    const r = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': s.anthropicKey.trim(), 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
      body: JSON.stringify({ model: s.model || s.fastModel || 'claude-haiku-5-5', max_tokens: 3000, system: sys, messages: [{ role: 'user', content: (ctx ? 'Thema: ' + ctx + '\n' : '') + 'Frage: ' + q0 + '\nAntwort: ' + a + (opts ? '\nAntwortoptionen: ' + opts : '') }] }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error((j.error && j.error.message) || 'HTTP ' + r.status);
    const t = (j.content || []).filter(b => b.type === 'text').map(b => b.text).join(''), m = t.match(/\[[\s\S]*\]/);
    let xs = []; // formulas may arrive with single backslashes, which JSON rejects (\s) or misreads (\f): double every backslash that does not escape a quote or another backslash
    if (m) { try { xs = JSON.parse(m[0].replace(/\\\\|\\(?!["n])/g, '\\\\')); } catch { /* handled below */ } }
    xs = [...new Set((Array.isArray(xs) ? xs : []).filter(x => typeof x === 'string').map(x => x.trim()).filter(x => x && x !== q0))].slice(0, 3);
    if (!xs.length) throw new Error('kein brauchbarer Vorschlag');
    return xs;
  }

  const st = document.createElement('style');
  st.textContent = `.kt-btn{justify-self:start;align-self:flex-start;background:none;border:0;color:var(--muted,#888);font:inherit;font-size:13px;cursor:pointer;padding:6px 0;text-align:left}
  .kt-ov{position:fixed;inset:0;z-index:10010;background:rgba(10,14,12,.6);display:grid;place-items:end center;padding:12px}
  .kt-box{box-sizing:border-box;width:min(520px,100%);max-height:90vh;overflow:auto;background:var(--bg,#F2F3EF);color:var(--ink,#1a1e1c);border-radius:22px;padding:18px;display:grid;gap:12px;font-family:var(--f-body,system-ui)}
  .kt-box h2{margin:0;font-size:20px}.kt-box small{color:var(--muted,#666);line-height:1.45}
  .kt-box textarea{width:100%;box-sizing:border-box;font:inherit;padding:10px 12px;border-radius:12px;border:1px solid var(--line,#ddd);background:var(--surface,#fff);color:inherit;resize:vertical}
  .kt-b{font:600 15px var(--f-body,system-ui);border:1px solid var(--line,#ddd);background:var(--surface,#fff);color:inherit;border-radius:14px;padding:12px;cursor:pointer}
  .kt-b.s{font-weight:400;text-align:left;line-height:1.4}.kt-b.s.on{border:2px solid var(--calm,#1B8173)}.kt-b.p{background:var(--calm,#1B8173);color:#fff;border-color:transparent}.kt-b:disabled{opacity:.6}
  .kt-row{display:grid;grid-template-columns:1fr 1fr;gap:8px}
  .kt-undo{position:fixed;left:50%;transform:translateX(-50%);top:calc(14px + env(safe-area-inset-top));z-index:10020;display:flex;gap:14px;align-items:center;background:#16211d;color:#fff;border:1px solid rgba(255,255,255,.2);border-radius:99px;padding:8px 8px 8px 16px;box-shadow:0 8px 28px rgba(0,0,0,.35);font:500 14.5px var(--f-body,system-ui);white-space:nowrap}.kt-undo button{font:inherit;font-weight:700;background:rgba(255,255,255,.16);color:#fff;border:0;border-radius:99px;padding:8px 14px;cursor:pointer}
  .kt-notiz{border-left:3px solid var(--calm,#1B8173);padding:4px 0 4px 12px;font-size:14.5px;line-height:1.5;white-space:pre-wrap}`;
  document.head.appendChild(st);

  /* c = { q: gezeigte Frage, a: ursprüngliche Antwort, q0: ursprüngliche Frage (für die Antwort), ctx, opts, shown, nid: nur eigene Erklärung }
     shown: Die Antwort ist schon aufgedeckt, nur dann gibt es den Reiter „Antwort". */
  const NAMEN = { a: ['Abkürzungen ausgeschrieben', 'Begriffe erklärt', 'Einfach gesagt'], n: ['Begriffe und Abkürzungen', 'Einfach gesagt', 'Warum es stimmt'] };
  function open(c, teil) {
    if (c.shown && !c.nid && !c.nurA) return beide(c);
    const { q: q0, a: a0, ctx, opts, shown, nid, nurA } = c, ur = c.q0 == null ? q0 : c.q0; teil = nid ? 'n' : teil || (shown ? 'a' : 'q');
    document.querySelectorAll('.kt-ov').forEach(x => x.remove());
    const alt = teil === 'q' ? q0 : teil === 'a' ? a(ur, a0) : notiz(nid), geaendert = teil === 'a' ? alt !== a0 : teil === 'n' && !!alt;
    const o = document.createElement('div'); o.className = 'kt-ov';
    o.innerHTML = `<div class="kt-box" role="dialog" aria-label="Karte anpassen"><h2>✏️ ${nid ? 'Eigene Erklärung' : 'Karte anpassen'}</h2>
      ${teil === 'q' ? (shown ? `<small><b>Antwort:</b> ${e(a(ur, a0))}</small>` : '') : `<small><b>Frage:</b> ${e(q0)}</small>`}<div data-k="list" style="display:grid;gap:8px"></div>
      <textarea rows="${teil === 'q' ? 4 : 6}" aria-label="${teil === 'q' ? 'Neue Frage' : teil === 'a' ? 'Neue Antwort' : 'Eigene Erklärung'}"${teil === 'n' ? ' placeholder="z. B. Abkürzungen ausschreiben, Begriffe erklären"' : ''}></textarea><small>${teil === 'n' ? 'Steht künftig unter der Lösung dieser Karte.' : 'Vorschlag antippen oder selbst ändern. Der Lernstand der Karte bleibt gleich.'}</small>
      ${geaendert ? `<button class="kt-btn" data-k="orig">↺ ${teil === 'n' ? 'Erklärung löschen' : 'Ursprüngliche Antwort wiederherstellen'}</button>` : ''}
      <div class="kt-row"><button class="kt-b" data-k="x">Abbrechen</button><button class="kt-b p" data-k="save">Übernehmen</button></div></div>`;
    document.body.appendChild(o);
    const ta = o.querySelector('textarea'), list = o.querySelector('[data-k=list]'); ta.value = alt;
    const fertig = ok => { if (!ok) { list.innerHTML = '<small>Speichern ging nicht: Der Browser-Speicher ist voll oder gesperrt.</small>'; return; } o.remove(); dispatchEvent(new Event('karte')); };
    const load = async () => {
      if (!hasAI()) { list.innerHTML = '<small>Für Vorschläge braucht Echo deinen Anthropic-Schlüssel (Echo → Einstellungen). Von Hand ändern geht auch so.</small>'; return; }
      list.innerHTML = `<small>${teil === 'q' ? 'Sucht eindeutigere Formulierungen …' : 'Schreibt Abkürzungen aus und erklärt Begriffe …'}</small>`;
      try {
        const xs = await suggest(q0, a0, ctx, opts, teil === 'q' ? SYS : teil === 'a' ? SYSA : SYSN), nm = NAMEN[teil];
        list.innerHTML = xs.map((x, i) => `<button class="kt-b s" data-i="${i}">${nm && xs.length === 3 ? `<small>${nm[i]}</small><br>` : ''}${e(x)}</button>`).join('') + '<button class="kt-btn" data-k="more">↻ Andere Vorschläge</button>';
        list.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { ta.value = xs[+b.dataset.i]; list.querySelectorAll('.on').forEach(y => y.classList.remove('on')); b.classList.add('on'); });
      } catch (err) { list.innerHTML = `<small>Keine Vorschläge: ${e(err.message)}</small><button class="kt-btn" data-k="more">↻ Nochmal versuchen</button>`; }
      list.querySelector('[data-k=more]').onclick = load;
    };
    o.addEventListener('click', ev => { if (ev.target === o) o.remove(); });
    o.querySelector('[data-k=x]').onclick = () => o.remove();
    const or = o.querySelector('[data-k=orig]'); if (or) or.onclick = () => fertig(teil === 'n' ? put('n', nid, null) : put('a', key(ur, a0), null));
    o.querySelector('[data-k=save]').onclick = () => {
      const v = ta.value.trim(); if (!v && teil !== 'n') return;
      if (v === alt) { o.remove(); return; }
      if (teil === 'q') fertig(set(q0, a0, v));
      else if (teil === 'a') fertig(put('a', key(ur, a0), v === a0 ? null : v));
      else fertig(put('n', nid, v || null));
    };
    load();
  }
  /* 26.12.2026, Julian: „Frage und Antwort gleichzeitig anpassen". Zwei Felder, ein Speichern. Vorschläge kommen hier erst auf Knopfdruck,
     weil jede Anfrage über den eigenen Schlüssel läuft und Geld kostet; von Hand ändern braucht keine. */
  function beide(c) {
    const { q: q0, a: a0, ctx, opts } = c, ur = c.q0 == null ? q0 : c.q0, altA = a(ur, a0), ki = hasAI();
    document.querySelectorAll('.kt-ov').forEach(x => x.remove());
    const o = document.createElement('div'); o.className = 'kt-ov';
    const teil = (t, name, rows) => `<div style="display:grid;gap:6px"><b>${name}</b><textarea data-f="${t}" rows="${rows}" aria-label="${name}"></textarea>
      <div data-l="${t}" style="display:grid;gap:8px"></div>${ki ? `<button class="kt-btn" data-v="${t}">✨ ${t === 'q' ? 'Eindeutigere Fragen vorschlagen' : 'Abkürzungen und Begriffe erklären lassen'}</button>` : ''}</div>`;
    o.innerHTML = `<div class="kt-box" role="dialog" aria-label="Karte anpassen"><h2>✏️ Karte anpassen</h2>${teil('q', 'Frage', 3)}${teil('a', 'Antwort', 5)}
      <small>${ki ? 'Von Hand ändern ist kostenlos, Vorschläge laufen über deinen Anthropic-Schlüssel.' : 'Für Vorschläge braucht Echo deinen Anthropic-Schlüssel (Echo → Einstellungen). Von Hand ändern geht auch so.'} Der Lernstand der Karte bleibt gleich.</small>
      ${altA !== a0 ? '<button class="kt-btn" data-k="orig">↺ Ursprüngliche Antwort wiederherstellen</button>' : ''}
      <div class="kt-row"><button class="kt-b" data-k="x">Abbrechen</button><button class="kt-b p" data-k="save">Übernehmen</button></div></div>`;
    document.body.appendChild(o);
    const f = t => o.querySelector(`[data-f=${t}]`); f('q').value = q0; f('a').value = altA;
    o.addEventListener('click', ev => { if (ev.target === o && f('q').value === q0 && f('a').value === altA) o.remove(); }); // Tipp daneben verwirft keine Änderung
    o.querySelector('[data-k=x]').onclick = () => o.remove();
    const or = o.querySelector('[data-k=orig]'); if (or) or.onclick = () => { f('a').value = a0; or.remove(); };
    o.querySelectorAll('[data-v]').forEach(b => { b.onclick = async () => {
      const t = b.dataset.v, list = o.querySelector(`[data-l=${t}]`); b.disabled = true; list.innerHTML = '<small>Einen Moment …</small>';
      try {
        const xs = await suggest(f('q').value.trim() || q0, t === 'q' ? f('a').value.trim() || a0 : a0, ctx, opts, t === 'q' ? SYS : SYSA);
        list.innerHTML = xs.map((x, i) => `<button class="kt-b s" data-i="${i}">${t === 'a' && xs.length === 3 ? `<small>${NAMEN.a[i]}</small><br>` : ''}${e(x)}</button>`).join('');
        list.querySelectorAll('[data-i]').forEach(y => { y.onclick = () => { f(t).value = xs[+y.dataset.i]; list.querySelectorAll('.on').forEach(z => z.classList.remove('on')); y.classList.add('on'); }; });
        b.textContent = '↻ Andere Vorschläge';
      } catch (err) { list.innerHTML = `<small>Keine Vorschläge: ${e(err.message)}</small>`; }
      b.disabled = false; }; });
    o.querySelector('[data-k=save]').onclick = () => {
      const nq = f('q').value.trim(), na = f('a').value.trim(); if (!nq || !na) return;
      let ok = true; if (na !== altA) ok = put('a', key(ur, a0), na === a0 ? null : na); if (ok && nq !== q0) ok = set(q0, a0, nq);
      if (!ok) { o.querySelector('[data-l=a]').innerHTML = '<small>Speichern ging nicht: Der Browser-Speicher ist voll oder gesperrt.</small>'; return; }
      o.remove(); if (na !== altA || nq !== q0) dispatchEvent(new Event('karte'));
    };
  }

  /* ---------- Karten löschen (26.12.2026, Julian: „auch möglich machen, Karten zu löschen") ----------
     Die Karte bleibt im Modul gespeichert, bekommt x = 1 und einen Termin im Jahr 9999; so taucht sie in keiner Runde und keiner
     Zählung mehr auf und lässt sich zurückholen. s.x = [{ m: Speicher, id, q, due: alter Termin, t }].
     Ist die Modulseite offen (window.RUNDEN), läuft es über deren Stand im Arbeitsspeicher, sonst direkt im Speicher. */
  const TEIL = m => m === 'echo-med' ? 'c' : m === 'echo-labor' ? 'w' : m === 'echo-bcc' ? 'wd' : /habla|kursus/.test(m) ? 'srs' : 'cards';
  function aendere(m, id, api, fn) {
    if (!api && window.RUNDEN && RUNDEN.key === m) api = RUNDEN;
    if (api) { const c = api.karte(id); if (!c) return false; fn(c); api.save(); return true; }
    const S = lsj(m, null), c = S && (S[TEIL(m)] || {})[id]; if (!c) return false;
    fn(c); S.updated = Date.now(); try { localStorage.setItem(m, JSON.stringify(S)); return true; } catch { return false; }
  }
  const feld = m => m === 'echo-med' ? 'd' : 'due';
  /* o = { m, id, q, api(): Schnittstelle der Modulseite oder null, zurueck(): nach „Rückgängig" } */
  function weg(o) {
    const f = feld(o.m); let due = null;
    const ok = aendere(o.m, o.id, o.api && o.api(), c => { if (!c.x) due = c[f]; c.x = 1; c[f] = typeof c[f] === 'number' ? 253402214400000 : '9999-12-31'; });
    if (!ok) return false;
    const E = { m: o.m, id: o.id, q: String(o.q).slice(0, 200), due, t: Date.now() };
    if (due != null) put('x', 'length', null, l => l.push(E));
    leiste('Karte gelöscht', () => { hole(E, o.api && o.api()); if (o.zurueck) o.zurueck(); });
    return true;
  }
  function hole(E, api) {
    const ok = aendere(E.m, E.id, api, c => { delete c.x; c[feld(E.m)] = E.due; });
    put('x', 'length', null, l => { const i = l.findIndex(x => x.m === E.m && x.id === E.id); if (i >= 0) l.splice(i, 1); }); return ok;
  }
  function leiste(t, fn) {
    document.querySelectorAll('.kt-undo').forEach(x => x.remove());
    const d = document.createElement('div'); d.className = 'kt-undo'; d.setAttribute('role', 'status'); d.innerHTML = `<span>🗑 ${e(t)}</span><button type="button">Rückgängig</button>`;
    document.body.appendChild(d); const to = setTimeout(() => d.remove(), 7000);
    d.querySelector('button').onclick = () => { clearTimeout(to); d.remove(); fn(); };
  }
  const MN = { 'echo-stbpfad': 'Steuerberater', 'echo-med': 'Medizin', 'echo-labor': 'Kardiologie', 'echo-bcc': 'Kalundborg', 'echo-wirkstoffe': 'Wirkstoffe', 'echo-kcl': "King's College", 'echo-habla': 'Spanisch', 'echo-dansk-kursus': 'Dänisch', 'echo-nl-kursus': 'Niederländisch' };
  function papierkorb() {
    document.querySelectorAll('.kt-ov').forEach(x => x.remove());
    const l = get().x.slice().reverse(), o = document.createElement('div'); o.className = 'kt-ov';
    o.innerHTML = `<div class="kt-box" role="dialog" aria-label="Gelöschte Karten"><h2>🗑 Gelöschte Karten</h2>${l.length ? l.map((x, i) => `<div style="display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px;align-items:center"><span><small>${e(MN[x.m] || 'WiWi ' + x.m.slice(-5))}</small><br>${e(x.q)}</span><button class="kt-b" data-i="${i}">Zurückholen</button></div>`).join('') : '<small>Nichts gelöscht.</small>'}<button class="kt-b p" data-k="x">Fertig</button></div>`;
    document.body.appendChild(o); o.onclick = ev => { if (ev.target === o) o.remove(); };
    o.querySelector('[data-k=x]').onclick = () => o.remove(); o.querySelectorAll('[data-i]').forEach(b => { b.onclick = () => { hole(l[+b.dataset.i]); papierkorb(); }; });
  }
  // button markup for the pages; pass the question as it is shown right now
  const btn = c => `<button type="button" class="kt-btn" data-karte="${e(JSON.stringify(c))}">✏️ ${c.nid ? (notiz(c.nid) ? 'Erklärung ändern' : 'Begriffe erklären') : c.nurA ? 'Antwort anpassen' : c.shown ? 'Frage und Antwort anpassen' : 'Frage umformulieren'}</button>${c.del ? `<button type="button" class="kt-btn" data-kdel="${e(c.del)}" data-kq="${e(c.q)}">🗑 Karte löschen</button>` : ''}`;
  const notizBox = id => notiz(id) ? `<div class="kt-notiz"><b>Deine Erklärung</b><br>${e(notiz(id))}</div>` : '';
  document.addEventListener('click', ev => { const b = ev.target.closest && ev.target.closest('[data-karte]'); if (b) open(JSON.parse(b.dataset.karte));
    /* auf den Modulseiten: löschen, dann sagt die Seite selbst, wie es weitergeht (RUNDEN.weiter) */
    const d = ev.target.closest && ev.target.closest('[data-kdel]'), A = window.RUNDEN;
    if (d && A && weg({ m: A.key, id: d.dataset.kdel, q: d.dataset.kq })) A.weiter(d.dataset.kdel); });
  window.KARTE = { frage, kopf, teil: TEIL, q, a, btn, open, notizBox, weg, papierkorb, geloescht: () => map().x.length };
})();
