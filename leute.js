/* Echo · Unter Leute: eigene Challenge neben den Tagesaufgaben (Julian, 28.12.2026, Start Januar 2027).
   Kern: sich 1–5× pro Woche in der Mensa zu Fremden setzen, an festen oder freien Tagen. Vier Stufen, jede Mal für Mal wählbar.
   Gezählt wird der Versuch, nicht die Reaktion. Vorher/nachher (0–10) zeigt, wie sehr die Erwartung übertreibt.
   Speicher 'echo-leute' = { log: [{ id, d, typ, stufe, vor, nach, note }], proWoche, tage: [1..5], stufe, offen: { d, vor }, updated } */
'use strict';
window.LEUTE = (() => {
  const KEY = 'echo-leute', START = '2027-01-01';
  const TAGE = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  const STUFEN = [
    ['Dazusetzen', 'Zu jemandem setzen, der allein isst. „Ist hier noch frei?“ und „Guten Appetit“ reichen.'],
    ['Eine Frage', 'Dazusetzen und eine Frage stellen.'],
    ['Zwei Nachfragen', 'Eine Frage stellen und bei der Antwort zweimal nachhaken.'],
    ['Name oder Gruppe', 'Zu zweien setzen oder am Ende nach dem Namen fragen.'],
  ];
  const SAETZE = [
    'Ist hier noch frei? Ich esse heute allein und dachte, ich setz mich mal dazu.',
    'Was hast du genommen, kann man das essen?',
    'Was studierst du? Und, würdest du es wieder machen?',
    'Bist du öfter hier? Was ist das Beste auf der Karte?',
    'Kommst du gerade aus einer Vorlesung oder gehst du noch hin?',
    'Wie bist du eigentlich in Lübeck gelandet?',
    'War nett, ich bin übrigens Julian.',
  ];
  const EXTRA = [
    ['nach', '💬', 'Gespräch mit zwei Nachfragen', 'an Tagen mit Kontakt', 0],
    ['einl', '📩', 'Konkrete Einladung', '1× pro Woche: wer, was, wann', 1],
    ['satz', '👋', 'Satz zu jemand Fremdem', 'Kasse, Labor, Sport', 0],
    ['bruecke', '🤝', 'Zwei Leute verbunden', 'Bonus, 1× im Monat', 0],
  ];
  const pad = n => String(n).padStart(2, '0');
  const key = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const heute = () => key(new Date());
  const montag = () => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return key(d); };
  const lies = () => { const s = Object.assign({ log: [], proWoche: 1, tage: [2], stufe: 1, offen: null }, LS.get(KEY, null) || {}); if (s.offen && s.offen.d !== heute()) s.offen = null; return s; };
  const schreib = s => { s.updated = Date.now(); LS.set(KEY, s); };
  const woche = (s, typ) => s.log.filter(x => x.typ === typ && x.d >= montag()).length;
  const monat = (s, typ) => s.log.filter(x => x.typ === typ && x.d.slice(0, 7) === heute().slice(0, 7)).length;
  const dran = s => s.tage.includes(new Date().getDay()) && !s.log.some(x => x.typ === 'mensa' && x.d === heute());
  const tageText = s => (s.tage.length ? s.tage.slice().sort().map(t => TAGE[t]).join(', ') : 'Tag flexibel');
  const datum = d => new Date(d + 'T12:00').toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'short' });
  let form = null, satz = Math.floor(Math.random() * 3);

  const regler = (id, label, wert) => `<label class="small" style="display:grid;gap:4px"><span class="row spread"><span>${label}</span><b class="mono" id="${id}-w">${wert}</b></span><input type="range" id="${id}" min="0" max="10" step="1" value="${wert}" style="width:100%"></label>`;
  function vergleich(s) {
    const m = s.log.filter(x => x.typ === 'mensa' && x.vor != null && x.nach != null); if (!m.length) return '';
    const v = m.map(x => x.vor), n = m.map(x => x.nach), zeile = (l, w, f) => `<div class="row small" style="gap:8px"><span style="width:62px">${l}</span><div class="bar grow"><i style="width:${w * 10}%;background:${f}"></i></div><b class="mono" style="width:30px;text-align:right">${String(w).replace('.', ',')}</b></div>`;
    const z = a => Math.round(a.reduce((x, y) => x + y, 0) / a.length * 10) / 10;
    return `<div class="stack" style="display:grid;gap:6px"><span class="small muted">Wie schlimm (0–10), Schnitt aus ${m.length} ${m.length === 1 ? 'Mal' : 'Malen'}</span>${zeile('erwartet', z(v), 'var(--gold)')}${zeile('wirklich', z(n), 'var(--calm)')}</div>`;
  }
  function html() {
    const s = lies(), n = woche(s, 'mensa'), ziel = s.proWoche, monatsname = new Date(heute() < START ? START + 'T12:00' : Date.now()).toLocaleDateString('de-DE', { month: 'long' });
    const st = STUFEN[s.stufe - 1], heuteTag = dran(s);
    const punkte = Array.from({ length: Math.max(ziel, n) }, (_, i) => `<span style="width:16px;height:16px;border-radius:50%;box-sizing:border-box;border:2px solid var(--calm);background:${i < n ? 'var(--calm)' : 'transparent'}"></span>`).join('');
    const f = form && `<div class="card flat" style="gap:10px;padding:14px"><b>Wie war es?</b>
      ${regler('lt-vor', 'Vorher: wie schlimm hast du es erwartet?', form.vor)}${regler('lt-nach', 'Nachher: wie schlimm war es?', form.nach)}
      <label class="small" style="display:grid;gap:4px">Tag<input type="date" id="lt-d" value="${form.d}" max="${heute()}" style="font:inherit;color:inherit;background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:8px"></label>
      <input id="lt-note" placeholder="Notiz, zum Beispiel Name oder Thema (freiwillig)" value="${esc(form.note)}" style="font:inherit;color:inherit;background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:10px;width:100%">
      <div class="row"><button class="btn" data-lt="zu">Abbrechen</button><button class="btn primary grow" data-lt="speichern">Speichern</button></div></div>`;
    return `<section class="card" style="border:2px solid var(--gold)">
      <div class="row spread"><div><span class="eyebrow">👥 Unter Leute · ${monatsname}</span><h3>Mensa mit Fremden</h3></div><div class="row" style="gap:5px" role="img" aria-label="${n} von ${ziel} diese Woche">${punkte}</div></div>
      <span class="small muted">${heute() < START ? 'Startet am 1. Januar. Eintragen geht schon vorher. ' : ''}Diese Woche ${n} von ${ziel} · ${tageText(s)}${heuteTag && n < ziel ? ' · <b style="color:var(--gold)">heute</b>' : ''} · im Monat ${monat(s, 'mensa')}×</span>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px">${STUFEN.map((x, i) => `<button class="chip" data-lt="stufe" data-v="${i + 1}" aria-pressed="${s.stufe === i + 1}" aria-label="Stufe ${i + 1}: ${x[0]}" style="justify-content:center">${i + 1}</button>`).join('')}</div>
      <div><b>Stufe ${s.stufe}: ${st[0]}</b><br><span class="small">${st[1]}</span></div>
      <div class="ans small row spread"><span>„${esc(SAETZE[satz % SAETZE.length])}“</span><button class="link" data-lt="satz" aria-label="Anderer Satz">↻</button></div>
      ${f || (s.offen ? `${regler('lt-erw', 'Wie schlimm wird es, glaubst du?', s.offen.vor)}<span class="small">Dann Tablett nehmen, erster passender Platz, hinsetzen.</span><button class="btn primary" data-lt="fertig">✓ Ich saß dort</button>`
        : `<div class="row"><button class="btn grow" data-lt="los">Ich geh los</button><button class="btn primary grow" data-lt="fertig">✓ Ich saß dort</button></div>`)}
      <span class="small muted">Geschafft ist es, sobald du sitzt und die Stufe gemacht hast. Wie die Person reagiert, zählt nicht.</span>
      ${vergleich(s)}
      <div style="display:grid;gap:8px;border-top:1px solid var(--line);padding-top:12px">${EXTRA.map(([k, e, l, sub, z]) => { const w = woche(s, k); return `<div class="row spread"><span class="grow">${e} ${l}<br><span class="small muted">${sub}</span></span><span class="mono small" style="${z && w >= z ? 'color:var(--calm);font-weight:700' : ''}">${k === 'bruecke' ? monat(s, k) : w}${z ? '/' + z : ''}${z && w >= z ? ' ✓' : ''}</span>
        <button class="btn" data-lt="plus" data-v="${k}" aria-label="${l} eintragen" style="padding:8px 14px">+</button></div>`; }).join('')}</div>
      <details><summary class="small muted">Häufigkeit und Tage</summary><div style="display:grid;gap:8px;margin-top:8px"><span class="small">Mensa pro Woche</span>
        <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px">${[1, 2, 3, 4, 5].map(i => `<button class="chip" data-lt="pro" data-v="${i}" aria-pressed="${ziel === i}" style="justify-content:center">${i}×</button>`).join('')}</div>
        <span class="small">Geplante Tage (keiner gewählt = flexibel)</span>
        <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px">${[1, 2, 3, 4, 5].map(i => `<button class="chip" data-lt="tag" data-v="${i}" aria-pressed="${s.tage.includes(i)}" style="justify-content:center">${TAGE[i]}</button>`).join('')}</div>
        <span class="small muted">Die Tage sind nur eine Erinnerung. Jeder andere Tag zählt genauso.</span></div></details>
      ${s.log.length ? `<details><summary class="small muted">Einträge (${s.log.length})</summary><div style="display:grid;gap:6px;margin-top:8px">${s.log.slice().sort((a, b) => (a.d < b.d ? 1 : a.d > b.d ? -1 : 0)).slice(0, 40).map(x => { const e = EXTRA.find(y => y[0] === x.typ);
        return `<div class="row spread small"><span class="grow">${datum(x.d)} · ${e ? e[1] + ' ' + e[2] : '🍽 Mensa, Stufe ' + x.stufe + ' · ' + x.vor + ' → ' + x.nach}${x.note ? ' · ' + esc(x.note) : ''}</span><button class="link" data-lt="weg" data-v="${x.id}" aria-label="Eintrag löschen">✕</button></div>`; }).join('')}</div></details>` : ''}
    </section>`;
  }
  // Startseite: eine schmale Karte, nur solange das Wochenziel offen ist
  function mini() {
    if (heute() < START) return ''; const s = lies(), n = woche(s, 'mensa'); if (n >= s.proWoche) return '';
    const h = dran(s);
    return `<a class="card" href="komm.html#leute" style="text-align:left;text-decoration:none;color:inherit;padding:14px 16px"><div class="row spread"><span><b>👥 Mensa mit Fremden</b> <span class="small muted">· ${h ? 'heute' : tageText(s)} · Stufe ${s.stufe}</span></span><span class="small muted">${n}/${s.proWoche} →</span></div></a>`;
  }
  const neu = () => { const el = document.getElementById('leute'); if (!el) return; const auf = [...el.querySelectorAll('details')].map(d => d.open && d.querySelector('summary').textContent.slice(0, 6)); el.innerHTML = html(); el.querySelectorAll('details').forEach(d => { if (auf.includes(d.querySelector('summary').textContent.slice(0, 6))) d.open = true; }); };
  const merk = () => { const g = id => document.getElementById(id); if (form && g('lt-vor')) Object.assign(form, { vor: +g('lt-vor').value, nach: +g('lt-nach').value, d: g('lt-d').value || heute(), note: g('lt-note').value.trim() }); };
  document.addEventListener('input', ev => { const w = document.getElementById(ev.target.id + '-w'); if (w && /^lt-/.test(ev.target.id)) w.textContent = ev.target.value; if (ev.target.id === 'lt-erw') { const s = lies(); s.offen = { d: heute(), vor: +ev.target.value }; schreib(s); } });
  document.addEventListener('click', ev => {
    const b = ev.target.closest('[data-lt]'); if (!b) return; const a = b.dataset.lt, v = b.dataset.v, s = lies(); merk();
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    if (a === 'satz') satz++;
    if (a === 'stufe') { s.stufe = +v; schreib(s); }
    if (a === 'pro') { s.proWoche = +v; schreib(s); }
    if (a === 'tag') { s.tage = s.tage.includes(+v) ? s.tage.filter(x => x !== +v) : [...s.tage, +v]; schreib(s); }
    if (a === 'los') { s.offen = { d: heute(), vor: 5 }; schreib(s); }
    if (a === 'fertig') form = { vor: s.offen ? s.offen.vor : 5, nach: 3, d: heute(), note: '' };
    if (a === 'zu') form = null;
    if (a === 'speichern') {
      const d = form.d > heute() ? heute() : form.d; s.log.push({ id, d, typ: 'mensa', stufe: s.stufe, vor: form.vor, nach: form.nach, note: form.note });
      const vorher = s.stufe; s.offen = null; s.stufe = Math.min(4, s.stufe + 1); form = null; schreib(s); if (typeof gainXP === 'function') gainXP('leute', 30);
      toast(vorher < 4 ? 'Stark. Nächstes Mal Stufe ' + s.stufe + ', oder du bleibst bei ' + vorher + '.' : 'Stark. Höchste Stufe geschafft.');
    }
    if (a === 'plus') { s.log.push({ id, d: heute(), typ: v }); schreib(s); if (typeof gainXP === 'function') gainXP('leute', 10); toast('Eingetragen'); }
    if (a === 'weg') { s.log = s.log.filter(x => x.id !== v); schreib(s); toast('Gelöscht'); }
    neu();
  });
  return { html, mini, lies };
})();
