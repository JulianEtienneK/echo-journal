/* Echo · Biotech Case Competition — 30 Minuten am Tag bis zum 5.2.2027.
   Drei Blöcke: Grundlagen (12 min) → Case (10 min) → Sprechen (8 min).
   Jeder Block wird abgehakt, Grundlagen-Karten wandern in die Eule, Case-Antworten bleiben als Notiz.
   Storage 'echo-bcc' = { days: {'YYYY-MM-DD': {g,c,s, note, idx:{g,c,s}}}, n: {g,c,s} } */
'use strict';
const KEY = 'echo-bcc';
const B = Object.assign({ days: {}, n: { g: 0, c: 0, s: 0 } }, LS.get(KEY, {}) || {});
const save = () => { B.updated = Date.now(); LS.set(KEY, B); };
const app = document.getElementById('app');
const D = window.BCC || { G: [], C: [], S: [] };

function dayNo() { // 0 am Starttag
  const a = new Date(D.start + 'T00:00:00'), b = new Date(today() + 'T00:00:00');
  return Math.max(0, Math.round((b - a) / 86400000));
}
function daysLeft() {
  const a = new Date(today() + 'T00:00:00'), b = new Date(D.event + 'T00:00:00');
  return Math.round((b - a) / 86400000);
}
function state() {
  const td = today();
  if (!B.days[td]) { const n = dayNo(); B.days[td] = { idx: { g: n % D.G.length, c: n % D.C.length, s: n % D.S.length } }; save(); }
  return B.days[td];
}
const pick = k => ({ g: D.G, c: D.C, s: D.S })[k][state().idx[k]];

let OPEN = '', SHOW = false, NOTE = '';

function tick(k) {
  const s = state();
  if (!s[k]) { s[k] = true; B.n[k] = (B.n[k] || 0) + 1; save(); }
}
function done(k) { return !!state()[k]; }

function head() {
  const left = daysLeft(), s = state();
  const n = ['g', 'c', 's'].filter(done).length;
  return `<div class="topbar"><a class="link" href="index.html">← Echo</a><span class="small muted">${n}/3 heute</span></div>
  <div class="stack" style="gap:4px"><span class="eyebrow">30 Minuten · Kalundborg 5.–7. Februar</span><h1>🧫 Case Competition</h1>
  <span class="small muted">${left > 0 ? 'Noch ' + left + ' Tage' : left === 0 ? 'Heute geht es los' : 'Läuft'} · Tag ${dayNo() + 1} der Vorbereitung</span></div>`;
}
function blockHead(k, em, t, min) {
  return `<div class="row spread" style="gap:10px"><span><b>${em} ${esc(t)}</b> <span class="small muted">· ${min} min</span></span>${done(k) ? '<span class="xp">✓</span>' : ''}</div>`;
}

function render() {
  if (!D.G.length) { app.innerHTML = head() + '<section class="card">Keine Inhalte geladen.</section>'; return; }
  const g = pick('g'), c = pick('c'), s = pick('s');
  app.innerHTML = `${head()}
  <section class="card">${blockHead('g', '📚', 'Grundlagen', 12)}
    <span class="small muted">${g.em} ${esc(g.t)}</span>
    ${OPEN === 'g' ? `${g.txt.map(([h, t]) => `<h3 style="margin:12px 0 2px;font-size:15px">${esc(h)}</h3><p style="margin:0;line-height:1.6">${esc(t)}</p>`).join('')}
      <div class="card" style="margin-top:10px;background:var(--soft,#0001)"><b class="small">Prüffrage</b><p style="margin:4px 0">${esc(g.q[0])}</p>
      ${SHOW ? `<div class="ans">${esc(g.q[1])}</div><button class="btn primary" data-act="gdone">Verstanden, ${g.cards.length} Karten in die Eule</button>`
        : `<button class="btn sm" data-act="gshow">Antwort zeigen</button>`}</div>`
      : `<button class="btn ${done('g') ? 'sm' : 'primary'}" data-act="open" data-k="g">${done('g') ? 'nochmal lesen' : 'Lesen und prüfen'}</button>`}
  </section>

  <section class="card">${blockHead('c', '🧩', 'Case-Denken', 10)}
    <span class="small muted">${esc(c.t)}</span>
    ${OPEN === 'c' ? `<p style="margin:8px 0;line-height:1.6">${esc(c.p)}</p>
      <p class="small muted" style="margin:0">${esc(c.h)}</p>
      <textarea class="input" id="bc-note" rows="5" placeholder="Struktur in Stichworten: Frage · Zerlegung · Annahmen · Zahl · Empfehlung">${esc(NOTE)}</textarea>
      ${SHOW ? `<div class="ans" style="line-height:1.6">${esc(c.s)}</div>` : ''}
      <div class="row" style="gap:8px">${SHOW ? '' : '<button class="btn sm grow" data-act="cshow">Lösungsskizze</button>'}<button class="btn primary grow" data-act="cdone">Fertig</button></div>`
      : `<button class="btn ${done('c') ? 'sm' : 'primary'}" data-act="open" data-k="c">${done('c') ? 'nochmal ansehen' : 'Case öffnen'}</button>`}
  </section>

  <section class="card">${blockHead('s', '🗣', 'Sprechen', 8)}
    ${OPEN === 's' ? `<p style="margin:8px 0;font-size:17px"><b>${esc(s.p)}</b></p>
      <p class="small muted" style="margin:0">${esc(s.r)}</p>
      <div style="text-align:center;font-size:44px;font-variant-numeric:tabular-nums" class="mono" id="bc-clock">1:30</div>
      <div class="row" style="gap:8px"><button class="btn grow" data-act="srun">▶ 90 Sekunden</button><button class="btn primary grow" data-act="sdone">Gesprochen</button></div>
      <span class="small muted">Laut sprechen, stehend, auf Englisch. Danach ein Satz: Was war unklar?</span>`
      : `<button class="btn ${done('s') ? 'sm' : 'primary'}" data-act="open" data-k="s">${done('s') ? 'nochmal üben' : 'Prompt zeigen'}</button>`}
  </section>

  ${['g', 'c', 's'].every(done) ? `<section class="card" style="text-align:center"><b>✓ 30 Minuten erledigt</b><br><span class="small muted">Insgesamt ${B.n.g || 0} Grundlagen, ${B.n.c || 0} Cases, ${B.n.s || 0} Sprechrunden.</span></section>` : ''}
  ${caseBox()}${notes()}`;
}

function caseBox() {
  if (!(D.cases || []).length) return '';
  return `<details class="card"><summary><b>Die drei Cases</b> <span class="small muted">· stehen vorab fest</span></summary>
    <div class="stack" style="gap:12px;margin-top:10px">
      ${D.cases.map(c => `<div><b>${c.em} ${esc(c.t)}</b><br><span class="small">${esc(c.p)}</span>
        <ul class="small muted" style="margin:6px 0 0;padding-left:18px;line-height:1.5">${c.k.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}
      ${(D.plan || []).length ? `<div><b class="small">Ablauf</b>${D.plan.map(([t, x]) => `<br><span class="small"><b>${esc(t)}</b> · ${esc(x)}</span>`).join('')}</div>` : ''}
      <span class="small muted">Die vollständigen Unterlagen gibt es erst vor Ort, das Team wird bei der Ankunft gebildet.</span>
    </div></details>`;
}
function notes() {
  const ds = Object.keys(B.days).filter(d => B.days[d].note).sort().reverse().slice(0, 8);
  if (!ds.length) return '';
  return `<details class="card"><summary><b>Deine Case-Notizen</b></summary><div class="stack" style="gap:10px;margin-top:8px">
    ${ds.map(d => `<div><span class="small muted">${d} · ${esc((D.C[B.days[d].idx.c] || {}).t || '')}</span><br><span class="small" style="white-space:pre-wrap">${esc(B.days[d].note)}</span></div>`).join('')}
    </div></details>`;
}

let T = null;
app.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const a = b.dataset.act;
  const grab = () => { const el = document.getElementById('bc-note'); if (el) NOTE = el.value; };
  if (a === 'open') { grab(); OPEN = b.dataset.k; SHOW = false; if (OPEN === 'c') NOTE = state().note || ''; render(); return; }
  if (a === 'gshow') { SHOW = true; render(); return; }
  if (a === 'gdone') {
    const g = pick('g');
    for (const [q, an] of g.cards) if (window.EULE) EULE.push({ src: 'bcc', ctx: 'Case Competition · ' + g.t, q, a: an });
    tick('g'); OPEN = ''; SHOW = false; render(); return;
  }
  if (a === 'cshow') { grab(); SHOW = true; render(); return; }
  if (a === 'cdone') { grab(); const s = state(); s.note = NOTE; save(); tick('c'); OPEN = ''; SHOW = false; render(); return; }
  if (a === 'sdone') { clearInterval(T); tick('s'); OPEN = ''; render(); return; }
  if (a === 'srun') {
    let left = 90; clearInterval(T);
    T = setInterval(() => {
      const el = document.getElementById('bc-clock'); left--;
      if (!el) { clearInterval(T); return; }
      el.textContent = Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0');
      if (left <= 0) { clearInterval(T); el.textContent = 'fertig'; if (window.toast) toast('🗣 90 Sekunden durch', 'ok'); }
    }, 1000);
  }
});
render();
