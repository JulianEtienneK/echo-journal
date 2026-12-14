/* Grundlagen-Schicht des Medizin-Atlas (14.12.2026): Physiologie- und Psychologie-Basics vor Organen, Krankheiten und Schaltkreisen.
   Data: window.GRUND (grundlagen-data.js). Two groups as their own "organs": '_gm' (Medizin) and '_gp' (Psychologie), stages 1–3.
   New cards from here come first in every round (see buildRound in med.js), so basics are laid before details. */
'use strict';
(function () {
  const G = window.GRUND; if (!G || !window.MEDEXT) return;
  const X = window.MEDEXT;
  const GROUPS = [['_gm', 'med', 'Grundlagen Medizin'], ['_gp', 'psy', 'Grundlagen Psychologie']];
  for (const [organ, key] of GROUPS)
    for (const c of G[key] || []) {
      const it = { id: 'g.' + key + '.' + c.id, kind: 'grund', organ, stage: c.s || 1, ref: c };
      ITEMS[it.id] = it; ALL.push(it); (BY_ORGAN[organ] = BY_ORGAN[organ] || []).push(it);
    }
  const label = it => (it.organ === '_gm' ? 'Grundlagen Medizin' : 'Grundlagen Psychologie') + ' · ' + it.ref.t;
  X.q.grund = it => { const c = it.ref; return { it, type: 'mc', eyebrow: label(it), prompt: c.q, opts: mcOpts(c.a, c.w.slice(0, 3)), why: c.why, long: (c.a + c.w.join('')).length > 140 }; };
  X.info.grund = it => `<div class="dcard"><span class="small muted">${esc(label(it))}</span><h3>${esc(it.ref.q)}</h3><span><b>${esc(it.ref.a)}</b></span><span class="small">${esc(it.ref.why)}</span></div>`;
  X.title.grund = it => it.ref.q;
  window.grundStats = key => { const its = ALL.filter(i => i.kind === 'grund' && i.organ === (key === 'psy' ? '_gp' : '_gm')); return { n: its.length, known: its.filter(i => known(i.id)).length }; };
})();
