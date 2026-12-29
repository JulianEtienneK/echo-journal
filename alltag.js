/* Echo · Alltagsfragen-Schicht des Medizin-Atlas (29.12.2026): die Fragen, die am Tisch wirklich gestellt werden.
   Daten: window.ALLTAG (alltag-data.js). Zwei eigene „Organe": '_am' (Medizin) und '_ap' (Psychologie), Stufen 1–3.
   Reihenfolge in jeder Runde: Grundlagen zuerst (die bleiben der Boden), dann Alltagsfragen, dann der Rest.
   Jede Karte hat neben der Erklärung einen Satz zum Weitersagen und oft einen Fun Fact. */
'use strict';
(function () {
  const A = window.ALLTAG; if (!A || !window.MEDEXT) return;
  const X = window.MEDEXT;
  const GROUPS = [['_am', 'med', 'Alltagsfragen Medizin'], ['_ap', 'psy', 'Alltagsfragen Psyche']];
  for (const [organ, key] of GROUPS)
    for (const c of A[key] || []) {
      const it = { id: 'a.' + key + '.' + c.id, kind: 'alltag', organ, stage: c.s || 1, ref: c };
      ITEMS[it.id] = it; ALL.push(it); (BY_ORGAN[organ] = BY_ORGAN[organ] || []).push(it);
    }
  const label = it => (it.organ === '_am' ? '💬 Alltag' : '💬 Alltag · Psyche') + ' · ' + it.ref.t;

  X.q.alltag = it => { const c = it.ref; return { it, type: 'mc', eyebrow: label(it), prompt: c.q, opts: mcOpts(c.a, c.w.slice(0, 3)), long: (c.a + c.w.join('')).length > 140 }; };
  X.info.alltag = it => { const c = it.ref; return `<div class="dcard"><span class="small muted">${esc(label(it))}</span><h3>${esc(c.q)}</h3>
    <span><b>${esc(c.a)}</b></span><span class="small">${esc(c.why)}</span>
    ${c.sag ? `<div class="frow sag"><span class="flab">So sagst du es</span><span>${esc(c.sag)}</span></div>` : ''}
    ${c.fun ? `<div class="frow fun"><span class="flab">🖤 Nebenbei</span><span>${esc(c.fun)}</span></div>` : ''}</div>`; };
  X.title.alltag = it => it.ref.q;

  window.alltagStats = key => { const its = ALL.filter(i => i.kind === 'alltag' && i.organ === (key === 'psy' ? '_ap' : '_am')); return { n: its.length, known: its.filter(i => known(i.id)).length }; };

  /* ---------- Nachschlagen: alle Fragen nach Thema ---------- */
  let AV = 'med';
  const kurz = x => x.length > 64 ? x.slice(0, 62).trimEnd() + '…' : x;
  X.views.alltag = () => {
    const key = AV, organ = key === 'psy' ? '_ap' : '_am', list = A[key] || [], st = window.alltagStats(key);
    const themen = [...new Set(list.map(c => c.t))];
    return `${topbar('home')}<div class="row spread" style="align-items:flex-end"><div style="display:grid;gap:2px"><span class="eyebrow">Medizin-Atlas</span><h2>💬 Alltagsfragen</h2></div><span class="small muted">${st.known}/${st.n} gelernt</span></div>
      <p class="small muted" style="margin:0">Die Fragen, die am Tisch gestellt werden: Mythen, Halbwissen und das, was Leute wirklich wissen wollen. Zu jeder Karte ein Satz zum Weitersagen.</p>
      <div class="seg">${GROUPS.map(([, k, l]) => `<button data-act="alltag-tab" data-v="${k}" aria-pressed="${AV === k}">${l.replace('Alltagsfragen ', '')}</button>`).join('')}</div>
      <button class="btn primary big" data-act="alltag-round" data-v="${organ}">Abfragen</button>
      ${themen.map(t => { const xs = list.filter(c => c.t === t); return `<div class="tierhead"><b>${esc(t)}</b><span class="small muted">${xs.length}</span></div>${xs.map(c => `<details class="dis"><summary><span>${esc(kurz(c.q))}</span>${known('a.' + key + '.' + c.id) ? '<span class="ok">✓</span>' : ''}</summary>${X.info.alltag({ organ, ref: c })}</details>`).join('')}`; }).join('')}`;
  };
  const AC = X.acts;
  AC['alltag-open'] = v => { AV = v === 'psy' ? 'psy' : 'med'; go('alltag'); };
  AC['alltag-tab'] = v => { AV = v; render(); scrollTo(0, 0); };
  AC['alltag-round'] = v => startRound({ organ: v });

  const css = document.createElement('style');
  css.textContent = `.frow.sag{border-left:3px solid var(--calm);padding-left:10px}.frow.sag .flab{color:var(--calm)}
  .frow.fun{border-left:3px solid var(--muted);padding-left:10px;opacity:.9}.frow.fun .flab{color:var(--muted)}`;
  document.head.appendChild(css);
})();
