/* Echo · Krankheitsbilder im Medizin-Atlas (25.12.2026): jede vierte Karte einer Runde ist ein Fall (Medizin und Psychologie).
   Ein Fall hat mehrere Teilfragen: Diagnose, Defekt, Hintergrund, Häufigkeit. Die Lösung zeigt genau das, was gefragt wurde.
   Nicht Gewusstes kommt am Ende der Runde einzeln wieder. Daten: krank-data.js, Bilder: krank-bilder.js; Einbau in buildRound (med.js). */
'use strict';
(function () {
  const K = window.KRANK, X = window.MEDEXT, B = window.KRANKBILD || {}; if (!K || !X) return;
  for (const k of K) { const it = { id: 'k.' + k.id, kind: 'fall', organ: k.a === 'psy' ? '_fp' : '_fm', stage: k.s || 1, ref: k }; ITEMS[it.id] = it; ALL.push(it); (BY_ORGAN[it.organ] = BY_ORGAN[it.organ] || []).push(it); }
  const FALL = ALL.filter(i => i.kind === 'fall');
  const txt = p => p.k === 'kette' ? p.steps.join(' → ') : p.a;

  function teile(it) {
    const k = it.ref, fest = ((M.c[it.id] || {}).S || 0) >= 10; // sitzt der Fall, wird die Diagnose frei abgefragt
    const dia = fest ? { k: 'karte', t: 'Diagnose', q: 'Welche Krankheit ist das?', a: k.n } : { k: 'mc', t: 'Diagnose', q: 'Welche Krankheit ist das?', a: k.n, opts: mcOpts(k.n, k.w) };
    return [dia, ...k.f.map(f => f[0] === 'mc' ? { k: 'mc', t: f[1], q: f[2], a: f[3], opts: mcOpts(f[3], f[4]) } : f[0] === 'kette' ? { k: 'kette', t: f[1], q: f[2], steps: f[3], mix: mische(f[3]) } : { k: 'karte', t: f[1], q: f[2], a: f[3] })];
  }
  const mische = xs => { let m = shuffle(xs.map((_, i) => i)); if (m.every((x, i) => x === i)) m = m.reverse(); return m; };
  X.q.fall = it => ({ it, type: 'fall', eyebrow: it.ref.a === 'psy' ? 'Fall · Psyche' : 'Fall · Medizin', prompt: it.ref.v, parts: teile(it), i: 0, ord: [] });
  X.title.fall = it => 'Fall: ' + it.ref.n;

  /* Fälle für eine Runde: Fälliges zuerst, dann Neues in der Reihenfolge der Stufen; ohne Bereich wechseln Medizin und Psyche */
  X.faelle = (scope, n) => {
    if (n < 1 || scope.leech || scope.path || scope.kind) return [];
    const passt = it => { const k = it.ref; if (scope.area) return k.a === scope.area; if (scope.fall) return scope.fall === true || k.a === scope.fall; if (scope.organ) return scope.organ === '_psy' ? k.a === 'psy' : k.a === 'med' && k.o === scope.organ; if (scope.sys) return k.a === 'med' && sysOf(k.o) === scope.sys; return true; };
    const now = Date.now(), pool = FALL.filter(i => passt(i) && !(M.c[i.id] || {}).x), due = pool.filter(i => seen(i.id) && M.c[i.id].d <= now).sort((a, b) => M.c[a.id].d - M.c[b.id].d);
    const neu = shuffle(pool.filter(i => !seen(i.id))).sort((a, b) => a.stage - b.stage), out = due.slice(0, n);
    let letzte = out.length ? out[out.length - 1].ref.a : (M.kArt || 'psy');
    while (out.length < n && neu.length) { let j = scope.area || scope.fall || scope.organ ? 0 : neu.findIndex(x => x.ref.a !== letzte); if (j < 0) j = 0; const x = neu.splice(j, 1)[0]; letzte = x.ref.a; out.push(x); }
    if (out.length) M.kArt = letzte;
    return out;
  };
  X.fallZahl = art => { const p = FALL.filter(i => i.ref.a === art); return { n: p.length, known: p.filter(i => known(i.id)).length }; };

  /* 26.12.2026: Note des ganzen Falls. Fehlt etwas, gilt die bisherige Regel; sonst zählt die unsicherste selbst bewertete Antwort. */
  function fallNote(ps) {
    const f = ps.filter(p => !p.ok).length; if (f) return f * 2 <= ps.length && ps[0].ok ? 2 : 1;
    const g = ps.filter(p => p.g).map(p => p.g); return g.length ? Math.min(...g) : 3;
  }
  /* Vorschau je Knopf: noch offene Fragen gelten als gewusst */
  function wann(cur, p, g) {
    if (cur.nur) return ''; const ps = cur.q.parts.map(x => x === p ? { ok: g > 1, g } : x.ok == null ? { ok: true } : x), G = fallNote(ps);
    if (G === 1) return 'nochmal'; return medWann(JSON.stringify(memInit(Object.assign({ b: 0, d: 0, n: 0, w: 0 }, M.c[cur.it.id]))), G, .8);
  }
  function fertig(cur) {
    const q = cur.q, ps = q.parts, falsch = ps.map((p, i) => p.ok ? -1 : i).filter(i => i >= 0), it = cur.it, erst = !seen(it.id);
    R.xp += ps.filter(p => p.ok).length * 2 + 1; R.ans = -2;
    if (cur.nur) { cur.ok = !falsch.length; if (cur.ok) R.ok++; saveM(); beep(cur.ok); return; }
    const s = memInit(st(it.id)), G = fallNote(ps);
    cur.snap = JSON.stringify(s); cur.G = G; cur.ok = G > 1; review(s, G, wGew(G, .8)); if (cur.ok) R.ok++;
    if (erst) { const d = today(); M.kNeu = M.kNeu && M.kNeu.day === d ? M.kNeu : { day: d, n: 0 }; M.kNeu.n++; }
    if (falsch.length) R.seq.push({ it, q: null, ok: null, again: true, nur: falsch });
    if (window.EULE) for (const i of falsch.length ? falsch : erst || s.S < 45 ? [0] : []) { const p = ps[i]; EULE.push({ src: 'med', q: (i ? it.ref.n + ' · ' : it.ref.v + ' ') + p.q, a: txt(p), ref: it.id, opts: p.opts ? p.opts.map(o => o.label) : undefined }); }
    saveM(); beep(cur.ok);
  }
  X.nurTeile = cur => { if (cur.nur && cur.q && cur.q.type === 'fall') cur.q.parts = cur.q.parts.filter((_, i) => cur.nur.includes(i)); };

  const bild = k => { const b = B[k.img]; return b ? `<figure class="kbild"><img src="med-img/fall/${b.f}" alt="Befundbild zum Fall" loading="lazy">${b.t ? `<figcaption>${esc(b.t)}</figcaption>` : ''}</figure>` : ''; };
  const quelle = k => { const b = B[k.img]; return b ? `<span class="small muted">Beispielbild${b.d ? ': ' + esc(b.d) : ''}. Quelle: ${b.u ? `<a href="${b.u}" target="_blank" rel="noopener">${esc(b.q)}</a>` : esc(b.q)}, ${esc(b.l)}, zugeschnitten</span>` : ''; };
  const los = (p, da) => `<div class="kteil ${p.ok ? 'ok' : 'bad'}"><span class="flab">${p.ok ? '✓' : '✗'} ${esc(p.t)}</span>${da ? `<span class="small muted">${esc(p.q)}</span>` : ''}<span>${p.k === 'kette' ? p.steps.map((x, i) => `<b>${i + 1}.</b> ${esc(x)}`).join('<br>') : esc(p.k === 'karte' && window.KARTE ? KARTE.a(p.q, p.a) : p.a)}</span></div>`;

  X.fall = (cur, prog) => {
    const q = cur.q, k = cur.it.ref, p = q.parts[q.i], kopf = `${topbar('home')}${prog}<div class="row spread"><span class="eyebrow">🧬 ${esc(q.eyebrow)}${k.echt ? ' · echter Fall' : ''}${cur.nur ? ' · nochmal, was fehlte' : ''}</span><span class="small muted">${R.ans != null ? '' : 'Frage ' + (q.i + 1) + ' von ' + q.parts.length}</span></div>`;
    const benannt = cur.nur ? cur.nur[0] !== 0 : q.i > 0;
    if (R.ans != null) {
      const f = q.parts.filter(x => x.ok).length, md = k.d && DIS_ID[k.d], pd = k.p && ITEMS['pd.' + k.p];
      return `${kopf}<div class="fb ${cur.ok ? 'ok' : 'bad'}"><b>${cur.skip ? '↷ Übersprungen' : f + ' von ' + q.parts.length + ' gewusst'}</b><span class="small">${cur.nur ? '' : backIn(cur)}</span></div>
        <div class="dcard"><h3>${esc(k.n)}</h3><span class="small muted">${esc(k.v)}</span>${bild(k)}${q.parts.map(x => los(cur.skip ? Object.assign({}, x, { ok: true }) : x, true)).join('')}${quelle(k)}</div>
        ${window.KARTE ? KARTE.notizBox('med:' + cur.it.id) + KARTE.btn({ del: cur.it.id, nid: 'med:' + cur.it.id, q: k.n + ': ' + k.v, a: q.parts.map(x => x.t + ': ' + txt(x)).join(' | '), ctx: 'Medizin' }) : ''}
        ${md || pd ? `<details class="dis"><summary>Mehr nachlesen <span class="small muted">wird hier nicht abgefragt</span></summary>${pd ? X.info.pdis(pd) : disCard(md, { all: true, actions: false })}</details>` : ''}
        <button class="btn primary big" data-act="next" id="qnext">Weiter</button>`;
    }
    let mitte = '';
    if (p.k === 'mc') mitte = `<div class="opts long">${p.opts.map((o, i) => `<button class="opt ${p.pick == null ? '' : o.ok ? 'ok' : i === p.pick ? 'bad' : ''}" data-act="fall-mc" data-v="${i}" ${p.pick == null ? '' : 'disabled'}><span class="k">${i + 1}</span><span>${esc(o.label)}</span></button>`).join('')}</div>`;
    else if (p.k === 'karte') mitte = p.show ? `<div class="qsub"><b>${esc(window.KARTE ? KARTE.a(p.q, p.a) : p.a)}</b></div>${window.KARTE ? KARTE.btn({ q: p.q, a: p.a, ctx: k.n, shown: true, nurA: 1 }) : ''}${p.ok == null ? ABSTAND.knoepfe({ attr: g => `data-act="fall-note" data-v="${g}"`, wann: g => wann(cur, p, g) }) + (cur.nur ? '' : '<span class="small muted">Der Termin gilt für den ganzen Fall, die unsicherste Antwort entscheidet.</span>') : ''}` : '<span class="small muted">Erst selbst antworten, laut oder im Kopf.</span><button class="btn primary big" data-act="fall-zeig">Antwort zeigen</button>';
    else mitte = p.ok != null ? los(p) : `<div class="opts long">${p.mix.map(j => { const n = q.ord.indexOf(j); return `<button class="opt ${n >= 0 ? 'gew' : ''}" data-act="fall-ord" data-v="${j}"><span class="k">${n >= 0 ? n + 1 : '·'}</span><span>${esc(p.steps[j])}</span></button>`; }).join('')}</div><span class="small muted">Tippe die Schritte der Reihe nach an. Nochmal tippen nimmt zurück.</span>${q.ord.length === p.steps.length ? '<button class="btn primary big" data-act="fall-pruef">Prüfen</button>' : ''}`;
    const durch = p.ok != null;
    return `${kopf}<div class="qsub kfall">${esc(k.v)}${benannt ? `<br><b>→ ${esc(k.n)}</b>` : ''}</div>${bild(k)}
      <div class="q"><span class="flab">${esc(p.t)}</span>${esc(p.q)}</div>${mitte}
      ${durch ? `${p.k === 'mc' ? `<div class="fb ${p.ok ? 'ok' : 'bad'}"><b>${p.ok ? '✓ Richtig' : '✗ Nicht ganz'}</b></div>` : ''}<button class="btn primary big" data-act="fall-weiter" id="qnext">${q.i + 1 < q.parts.length ? 'Nächste Frage' : 'Zur Lösung'}</button>` : ''}
      ${!q.i && !durch && !cur.again ? '<button class="skipb" data-act="skipeasy">Kann ich schon · seltener fragen</button>' : ''}`;
  };
  const jetzt = () => { const c = V.view === 'round' && R && !R.done && R.ans == null && R.seq[R.i]; return c && c.q && c.q.type === 'fall' ? c : null; };
  const teil = () => { const c = jetzt(); return c && c.q.parts[c.q.i]; };
  X.acts['fall-mc'] = v => { const p = teil(); if (!p || p.pick != null) return; p.pick = +v; p.ok = p.opts[+v].ok; beep(p.ok); render(); };
  X.acts['fall-zeig'] = () => { const p = teil(); if (p) { p.show = true; render(); } };
  X.acts['fall-note'] = v => { const p = teil(); if (p && p.ok == null) { p.g = +v; p.ok = p.g > 1; X.acts['fall-weiter'](); } };
  X.acts['fall-ord'] = v => { const c = jetzt(); if (!c) return; const j = +v, n = c.q.ord.indexOf(j); if (n >= 0) c.q.ord.splice(n); else c.q.ord.push(j); render(); };
  X.acts['fall-pruef'] = () => { const c = jetzt(), p = teil(); if (!p) return; p.ok = c.q.ord.every((x, i) => x === i); beep(p.ok); render(); };
  X.acts['fall-weiter'] = () => { const c = jetzt(); if (!c) return; if (c.q.i + 1 < c.q.parts.length) { c.q.i++; c.q.ord = []; } else fertig(c); render(); scrollTo(0, 0); };
  X.acts['round-fall'] = v => startRound({ fall: v || true });
  document.addEventListener('keydown', e => { if (/INPUT|TEXTAREA/.test(e.target.tagName)) return; const p = teil(), n = parseInt(e.key, 10); if (p && p.k === 'mc' && p.pick == null && n >= 1 && n <= p.opts.length) X.acts['fall-mc'](n - 1); });
  const css = document.createElement('style');
  css.textContent = `.kfall{line-height:1.55}.q .flab{display:block;font:700 11px/1.6 var(--f-body);letter-spacing:.08em;text-transform:uppercase;color:var(--calm)}.opt.gew{border-color:var(--calm)}.opt.gew .k{color:var(--calm);font-weight:700}
  .kteil{display:grid;gap:2px;border-left:3px solid var(--calm);padding:2px 0 2px 12px;line-height:1.5}.kteil,.kteil.ok,.kteil.bad{color:var(--ink)}.kteil.bad{border-color:var(--rec)}.kteil .flab{font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
  .kbild{margin:0;display:grid;gap:4px}.kbild img{display:block;max-width:100%;max-height:340px;margin:0 auto;border-radius:14px;background:#000}.kbild figcaption{font-size:13px;color:var(--muted);text-align:center}`;
  document.head.appendChild(css);
})();
