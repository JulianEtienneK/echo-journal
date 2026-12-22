/* Echo · Karten umformulieren (22.12.2026): a card question that is too ambiguous for its answer can be reworded, by AI or by hand, for every card
   (prepared, own, from questions). Loaded before eule.js and the page scripts on every page that quizzes cards.
   Storage 'echo-karten' = { f: { key: new question }, updated }, key = shown question + answer, so the same question with another answer stays untouched.
   Card data itself is never changed: KARTE.q(q, a) returns the wording to show, learning progress and intervals stay as they are. */
'use strict';
(() => {
  const K = 'echo-karten';
  const lsj = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } };
  const get = () => { const s = lsj(K, null) || {}; s.f = s.f || {}; return s; };
  const e = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // same cuts as EULE.push, so a card and its copy in the morning recall share one key
  const key = (q, a) => String(q).slice(0, 400) + '\u00a6' + String(a).slice(0, 200);
  let mem = null, memRaw = null; // parsed once per stored state: lists look up many cards per render
  function map() { let raw = null; try { raw = localStorage.getItem(K); } catch { /* blocked */ } if (!mem || raw !== memRaw) { memRaw = raw; mem = get().f; } return mem; }
  // follow the chain (reworded twice: old → new → newer)
  function q(q0, a) { const f = map(), seen = new Set(); let x = q0; for (;;) { const k = key(x, a); if (seen.has(k) || !Object.prototype.hasOwnProperty.call(f, k)) return x; seen.add(k); x = f[k]; } }
  function set(from, a, to) {
    const s = get(); delete s.f[key(to, a)]; // back to an earlier wording must not loop
    s.f[key(from, a)] = to; s.updated = Date.now();
    try { localStorage.setItem(K, JSON.stringify(s)); return true; } catch { return false; }
  }
  const hasAI = () => !!(lsj('echo-settings', {}).anthropicKey || '').trim();
  const SYS = 'Du verbesserst die Frage einer Lernkarte (Abruf aus dem Gedächtnis). Problem: Die Frage ist womöglich zu uneindeutig, sodass man die hinterlegte Antwort nicht erraten kann oder mehrere Antworten passen würden. ' +
    'Formuliere die Frage so um, dass genau die hinterlegte Antwort die einzige passende ist: Nenne Fachgebiet oder Zusammenhang, die gesuchte Art der Antwort (z. B. Norm, Begriff, Grund, Zahl) und bei Aufzählungen die Anzahl. ' +
    'Verrate die Antwort nicht, auch nicht durch Wörter daraus, die sie offensichtlich machen. Behalte Sachverhalt, Zahlen, Formeln und Schreibweisen (z. B. \\frac{a}{b}, x_{1}) unverändert bei, füge keine neuen Fakten hinzu und ändere nicht, was gefragt ist. Sprache der Frage beibehalten, so kurz wie möglich. ' +
    'Gib nur ein JSON-Array mit drei unterschiedlichen Formulierungen als Strings zurück.';
  async function suggest(q0, a, ctx, opts) {
    const s = lsj('echo-settings', {});
    const r = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': s.anthropicKey.trim(), 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
      body: JSON.stringify({ model: s.model || s.fastModel || 'claude-haiku-5-5', max_tokens: 3000, system: SYS, messages: [{ role: 'user', content: (ctx ? 'Thema: ' + ctx + '\n' : '') + 'Frage: ' + q0 + '\nAntwort: ' + a + (opts ? '\nAntwortoptionen: ' + opts : '') }] }) });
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
  .kt-row{display:grid;grid-template-columns:1fr 1fr;gap:8px}`;
  document.head.appendChild(st);

  // shown: the answer is already uncovered, so the dialog may show it too
  function open({ q: q0, a, ctx, opts, shown }) {
    document.querySelectorAll('.kt-ov').forEach(x => x.remove());
    const o = document.createElement('div'); o.className = 'kt-ov';
    o.innerHTML = `<div class="kt-box" role="dialog" aria-label="Frage umformulieren"><h2>✏️ Frage umformulieren</h2>
      ${shown ? `<small><b>Antwort:</b> ${e(a)}</small>` : ''}<div data-k="list" style="display:grid;gap:8px"></div>
      <textarea rows="4" aria-label="Neue Frage"></textarea><small>Vorschlag antippen oder selbst ändern. Antwort und Lernstand der Karte bleiben gleich.</small>
      <div class="kt-row"><button class="kt-b" data-k="x">Abbrechen</button><button class="kt-b p" data-k="save">Übernehmen</button></div></div>`;
    document.body.appendChild(o);
    const ta = o.querySelector('textarea'), list = o.querySelector('[data-k=list]'); ta.value = q0;
    const load = async () => {
      if (!hasAI()) { list.innerHTML = '<small>Für Vorschläge braucht Echo deinen Anthropic-Schlüssel (Echo → Einstellungen). Von Hand ändern geht auch so.</small>'; return; }
      list.innerHTML = '<small>Sucht eindeutigere Formulierungen …</small>';
      try {
        const xs = await suggest(q0, a, ctx, opts);
        list.innerHTML = xs.map((x, i) => `<button class="kt-b s" data-i="${i}">${e(x)}</button>`).join('') + '<button class="kt-btn" data-k="more">↻ Andere Vorschläge</button>';
        list.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { ta.value = xs[+b.dataset.i]; list.querySelectorAll('.on').forEach(y => y.classList.remove('on')); b.classList.add('on'); });
      } catch (err) { list.innerHTML = `<small>Keine Vorschläge: ${e(err.message)}</small><button class="kt-btn" data-k="more">↻ Nochmal versuchen</button>`; }
      list.querySelector('[data-k=more]').onclick = load;
    };
    o.addEventListener('click', ev => { if (ev.target === o) o.remove(); });
    o.querySelector('[data-k=x]').onclick = () => o.remove();
    o.querySelector('[data-k=save]').onclick = () => {
      const v = ta.value.trim(); if (!v) return;
      if (v !== q0 && !set(q0, a, v)) { list.innerHTML = '<small>Speichern ging nicht: Der Browser-Speicher ist voll oder gesperrt.</small>'; return; }
      o.remove(); if (v !== q0) dispatchEvent(new Event('karte'));
    };
    load();
  }
  // button markup for the pages; pass the question as it is shown right now
  const btn = c => `<button type="button" class="kt-btn" data-karte="${e(JSON.stringify(c))}">✏️ Frage umformulieren</button>`;
  document.addEventListener('click', ev => { const b = ev.target.closest && ev.target.closest('[data-karte]'); if (b) open(JSON.parse(b.dataset.karte)); });
  window.KARTE = { q, btn, open };
})();
