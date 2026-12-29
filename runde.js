/* Echo · Tagesrunde (26.12.2026, Julian: „alle fälligen Karten aus allen Modulen gemischt, 7 min am Tag, gern automatisch am Morgen,
   schon so ab 3 Uhr"). Läuft auf der Startseite, nach der Eulen-Abfrage.
   Jedes Modul bleibt Herr seiner Karten: Die Modulseite wird unsichtbar geladen und bietet window.RUNDEN = { due(), note(id, g, sek) }.
   due() liefert { id, q, a, ctx, opts?, S, L, ex }, note() verbucht die Antwort im Modul (Abstand, Lernzeit, XP).
   Reihenfolge: was am stärksten verblasst ist zuerst, Klausurkarten mit Vorrang, nie zweimal dasselbe Modul hintereinander, wenn es anders geht.
   Speicher 'echo-runde' = { d: { 'YYYY-MM-DD': { sec, n, ok, fertig } }, snooze, updated }. */
'use strict';
(() => {
  const K = 'echo-runde', ZIEL = 420, MIN = 60000;
  const lsj = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } };
  const p2 = n => String(n).padStart(2, '0'), dk = (d = new Date()) => d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate());
  const get = () => { const R = lsj(K, null) || {}; R.d = R.d || {}; return R; };
  const put = R => { R.updated = Date.now(); try { localStorage.setItem(K, JSON.stringify(R)); } catch { /* voll */ } };
  const heute = R => R.d[dk()] || (R.d[dk()] = { sec: 0, n: 0, ok: 0 });
  const e = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* schnelle Zählung nur aus dem Speicher, damit die Startseite nichts laden muss */
  const pfad = P => { const td = dk(), ex = P.exVon && td >= P.exVon; return Object.values(P.cards || {}).filter(c => c.due <= td || (ex && !(c.last >= P.exVon))).length; };
  const karten = S => { const td = dk(); return Object.values(S.cards || {}).filter(c => c.due <= td).length; };
  const srs = S => { const n = Date.now(); return Object.values(S.srs || {}).filter(c => c.due <= n).length; };
  const MODS = [
    ['stb-pfad', 'stb-pfad.html', 'echo-stbpfad', '⚖️ Steuerberater', pfad],
    ...['31021 Investition', '31071 Wirtschaftsinformatik', '55207 Steuerrecht', '31681 Unternehmensbesteuerung'].map(t => { const nr = t.slice(0, 5); return ['wiwi-' + nr, 'wiwi-' + nr + '.html', 'echo-wiwi-' + nr, '🎓 ' + t.slice(6), pfad]; }),
    ['medizin', 'medizin.html', 'echo-med', '🩺 Medizin', S => { const n = Date.now(); return Object.entries(S.c || {}).filter(([id, c]) => !id.startsWith('k.') && (c.n + c.w) > 0 && c.d <= n).length; }],
    ['labor', 'labor.html', 'echo-labor', '🫀 Kardiologie', S => { const td = dk(); return Object.values(S.w || {}).filter(c => c.due <= td).length; }],
    ['bcc', 'bcc.html', 'echo-bcc', '🧫 Kalundborg', S => { const td = dk(); return Object.values(S.wd || {}).filter(c => c.due <= td).length; }],
    ['wirkstoffe', 'wirkstoffe.html', 'echo-wirkstoffe', '💊 Wirkstoffe', karten],
    ['kcl', 'kcl.html', 'echo-kcl', "🎓 King's College", karten],
    ['habla', 'habla/index.html', 'echo-habla', '🇪🇸 Spanisch', srs],
    ['dansk', 'dansk/index.html', 'echo-dansk-kursus', '🇩🇰 Dänisch', srs],
    ['nederlands', 'nederlands/index.html', 'echo-nl-kursus', '🇳🇱 Niederländisch', srs],
  ].map(([id, url, key, name, zahl]) => ({ id, url, key, name, zahl }));
  const faellig = () => MODS.map(m => { const S = lsj(m.key, null); let n = 0; try { n = S ? m.zahl(S) : 0; } catch { /* unbekannter Stand */ } return Object.assign({ n }, m); }).filter(m => m.n);
  const summe = l => l.reduce((a, m) => a + m.n, 0);
  const offen = () => { const t = get().d[dk()]; return !(t && t.fertig) && summe(faellig()) > 0; };
  const mm = s => Math.floor(s / 60) + ':' + p2(Math.floor(s % 60));

  let LAUF = null;
  function auto() { // morgens von allein: ab 3 Uhr, höchstens einmal am Tag (merkt sich eule.js, autoDay), danach nur noch über die Karte
    const h = new Date().getHours(), R = get(); if (h < 3 || h >= 12 || R.snooze > Date.now() || !offen()) return false;
    const l = faellig(), n = summe(l), o = EULE.ov(`<span class="eu-muted">🌅 Guten Morgen</span><h2>☀️ Tagesrunde · 7 Minuten</h2>
      <span>${n} ${n === 1 ? 'Karte ist' : 'Karten sind'} fällig. Du bekommst gemischt die, die gerade am meisten verblassen.</span>
      <span class="eu-muted">${l.sort((a, b) => b.n - a.n).map(m => e(m.name) + ' ' + m.n).join(' · ')}</span>
      <div class="eu-row"><button class="eu-btn" data-r="spaeter">Später</button><button class="eu-btn p" data-r="los">Los</button></div>`, true);
    o.querySelector('[data-r=los]').onclick = () => start();
    o.querySelector('[data-r=spaeter]').onclick = () => { const R2 = get(); R2.snooze = Date.now() + 120 * MIN; put(R2); o.remove(); };
    return true;
  }
  function karte() {
    if (!offen()) return ''; const t = get().d[dk()], n = summe(faellig());
    return `<button class="card" onclick="RUNDE.start()" style="text-align:left"><div class="row"><span style="font-size:28px">☀️</span><div class="stack grow" style="gap:0"><h3>Tagesrunde</h3><span class="small muted">${n} ${n === 1 ? 'Karte' : 'Karten'} fällig, alle Module gemischt · ${t && t.sec ? 'noch ' + mm(Math.max(0, ZIEL - t.sec)) : '7 Minuten'}</span></div></div></button>`;
  }

  /* Haken „Morgenrunde" im Plan: erst wenn die Eulen-Abfrage leer ist und die Tagesrunde steht (oder nichts fällig war) */
  function haken(eule) {
    const R = get(), t = heute(R); if (eule) t.eule = true;
    if (!EULE.ready() && (t.fertig || (t.eule && !summe(faellig())))) t.morgen = true;
    put(R);
  }
  /* Antippen im Plan: erst die Eule, sonst die Tagesrunde */
  function morgen() { if (EULE.ready()) EULE.morning(true); else start(offen() ? 0 : 180); }

  function start(extra) {
    if (LAUF) LAUF.zu();
    const mods = faellig(), o = EULE.ov('', true), box = o.querySelector('.eu-box'), halter = document.createElement('div'), t0 = heute(get());
    halter.style.display = 'none'; document.body.appendChild(halter);
    const L = { pool: [], zahl: {}, letzt: '', cur: null, ziel: extra ? t0.sec + extra : ZIEL, sek: 0, n: 0, ok: 0, wieder: [], laden: mods.length, aktiv: Date.now(), ende: false, fehl: [] };
    const tipp = () => { L.aktiv = Date.now(); };
    for (const x of ['pointerdown', 'keydown', 'scroll']) addEventListener(x, tipp, { passive: true, capture: true });

    /* Modulseiten laden, höchstens drei zugleich */
    const schlange = mods.sort(() => Math.random() - 0.5).slice();
    const naechstes = () => {
      const m = schlange.shift(); if (!m || L.ende) return;
      const f = document.createElement('iframe'); f.dataset.runde = '1'; f.title = m.name; let fertig = false;
      const da = () => { if (fertig || L.ende) return; fertig = true; clearTimeout(to); L.laden--;
        try { const api = f.contentWindow.RUNDEN; for (const k of api.due()) L.pool.push(Object.assign({ m, api, f }, k)); } catch (err) { L.fehl.push(m.name); console.warn('Tagesrunde', m.id, err); f.remove(); }
        naechstes(); if (!L.cur) weiter(); };
      const to = setTimeout(da, 20000); f.onload = da; f.src = m.url; halter.appendChild(f);
    };

    const kn = (k, erst) => ABSTAND.knoepfe({ attr: g => `data-g="${g}"`, wann: k.nochmal ? null : g => wann(k, g), cls: 'eu-btn', pc: 'p', erst });
    const wann = (k, g) => { try { if (k.api.wann) return k.api.wann(k.id, g); } catch { /* unten allgemein */ } let D = 5.2; try { D = k.api.karte(k.id).D || D; } catch { /* Seite schon weg */ } return ABSTAND.text(ABSTAND.vorschau(k.S > 0 && k.L ? { S: k.S, D, L: k.L } : {}, g, { frueher: 1 })); };
    const wert = k => { const S = k.S > 0 ? k.S : 1, R = k.L ? ABSTAND.erinnert(Math.max(0, Date.now() - k.L) / 864e5, S) : 0.8; return (1 - R) + (k.ex ? 0.25 : 0) - 0.06 * (L.zahl[k.m.id] || 0); };
    function waehle() {
      const w = L.wieder.findIndex(x => L.n >= x.ab); if (w >= 0) return Object.assign({}, L.wieder.splice(w, 1)[0].k, { nochmal: true });
      let l = L.pool.filter(k => k.m.id !== L.letzt); if (!l.length) l = L.pool;
      if (!l.length) return L.laden ? null : L.wieder.length ? Object.assign({}, L.wieder.shift().k, { nochmal: true }) : null;
      let b = l[0], bw = wert(b); for (const k of l) { const x = wert(k); if (x > bw) { b = k; bw = x; } }
      L.pool.splice(L.pool.indexOf(b), 1); return b;
    }
    const uhr = () => { const s = Math.max(0, L.ziel - heute(get()).sec - Math.floor(L.sek)); return mm(s); };
    const kopf = () => `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><span class="eu-muted">☀️ Tagesrunde · <b data-r="uhr">${uhr()}</b> · ${L.n} ${L.n === 1 ? 'Karte' : 'Karten'}</span><button class="eu-btn" style="padding:6px 10px" data-r="aus">Beenden</button></div>`;
    function weiter() {
      if (L.ende) return;
      if (heute(get()).sec >= L.ziel) return schluss();
      if (!L.n && !L.cur && L.laden > 0 && new Set(L.pool.map(k => k.m.id)).size < Math.min(2, mods.length)) return warte();
      L.cur = waehle(); L.zeig = false; L.wahl = null;
      if (!L.cur) return L.laden ? warte() : schluss();
      L.cur.ord = L.cur.opts ? L.cur.opts.slice().sort(() => Math.random() - 0.5) : null; window.ZEIT_MODUL = L.cur.m.id; L.sek = 0; malen();
    }
    function warte() { box.innerHTML = kopf() + '<span>Karten werden geholt …</span>'; box.querySelector('[data-r=aus]').onclick = zu; }
    function malen() {
      const k = L.cur, KT = window.KARTE, fm = x => EULE.fm(x).replace(/\n/g, '<br>'), q = KT ? KT.q(k.q, k.a) : k.q, a = KT ? KT.a(k.q, k.a) : k.a, auf = L.zeig || L.wahl != null;
      box.innerHTML = `${kopf()}<span class="eu-muted">${e(k.m.name)}${k.ctx ? ` · <b style="font-weight:600">${e(k.ctx)}</b>` : ''}${k.ex ? ' · 📅 vor der Klausur' : ''}${k.nochmal ? ' · noch einmal' : ''}</span>
        <h2 style="font-size:19px;line-height:1.35">${fm(q)}</h2>
        ${k.ord ? (L.wahl == null ? `<div style="display:grid;gap:8px">${k.ord.map((x, j) => `<button class="eu-btn" style="text-align:left" data-w="${j}">${fm(x)}</button>`).join('')}</div>`
          : `<div class="eu-a">${L.wahl === k.a ? '✓ Richtig: ' : '✗ Du hattest: ' + fm(L.wahl) + '<br>Richtig: '}${fm(a)}</div>${L.wahl === k.a ? kn(k, 'Geraten') : '<button class="eu-btn p" data-g="1">Weiter</button>'}`)
        : L.zeig ? `<div class="eu-a">${fm(a)}</div>${kn(k)}`
        : '<button class="eu-btn p" data-r="zeig">Aufdecken</button>'}
        ${KT ? KT.btn({ q, q0: k.q, a: k.a, ctx: k.ctx || k.m.name, opts: k.opts ? k.opts.join(' | ') : '', shown: auf }) : ''}${KT ? '<button class="kt-btn" data-r="weg">🗑 Karte löschen</button>' : ''}`;
      box.scrollTop = 0; box.querySelector('[data-r=aus]').onclick = zu;
      const w = box.querySelector('[data-r=weg]'); if (w) w.onclick = () => { // zählt nicht als Antwort, die Zeit läuft normal weiter
        if (!KT.weg({ m: k.m.key, id: k.id, q, api: () => k.f.isConnected ? k.api : null, zurueck: () => { if (!L.ende) L.pool.push(k); } })) return;
        const [R] = buche(); put(R); L.wieder = L.wieder.filter(x => x.k.id !== k.id || x.k.m !== k.m); L.letzt = k.m.id; L.cur = null; weiter(); };
      const z = box.querySelector('[data-r=zeig]'); if (z) z.onclick = () => { L.zeig = true; malen(); };
      box.querySelectorAll('[data-w]').forEach(b => { b.onclick = () => { L.wahl = k.ord[+b.dataset.w]; malen(); }; });
      box.querySelectorAll('[data-g]').forEach(b => { b.onclick = () => antwort(+b.dataset.g); });
    }
    function buche() { const R = get(), t = heute(R); t.sec += Math.round(L.sek); L.sek = 0; return [R, t]; }
    function antwort(g) {
      const k = L.cur, sek = Math.round(L.sek), [R, t] = buche();
      if (!k.nochmal) { // die Wiederholung in derselben Runde festigt nur und verändert den Abstand nicht
        try { k.api.note(k.id, g, sek); } catch (err) { console.warn('Tagesrunde', k.m.id, err); }
        L.n++; t.n++; if (g > 1) { L.ok++; t.ok++; } L.zahl[k.m.id] = (L.zahl[k.m.id] || 0) + 1;
        if (g === 1) L.wieder.push({ k, ab: L.n + 5 });
      }
      put(R); L.letzt = k.m.id; L.cur = null; weiter();
    }
    function schluss() {
      const R = get(), t = heute(R); t.fertig = true; put(R); haken(); L.cur = null; const rest = L.pool.length, voll = t.sec >= L.ziel;
      aufraeumen();
      box.innerHTML = `<h2>☀️ ${voll ? 'Tagesrunde geschafft' : 'Alles Fällige geschafft'}</h2><span>${L.ok} von ${L.n} gewusst${Object.keys(L.zahl).length > 1 ? ', aus ' + Object.keys(L.zahl).length + ' Modulen' : ''}.</span>
        ${rest ? '<span class="eu-muted">Der Rest wartet, das Dringendste kommt morgen zuerst.</span>' : ''}${L.fehl.length ? `<span class="eu-muted">Nicht geladen: ${e(L.fehl.join(', '))}</span>` : ''}
        ${rest ? '<div class="eu-row"><button class="eu-btn" data-r="mehr">Noch 3 Minuten</button><button class="eu-btn p" data-r="x">Fertig</button></div>' : '<button class="eu-btn p" data-r="x">Fertig</button>'}`;
      box.querySelector('[data-r=x]').onclick = zu; const m = box.querySelector('[data-r=mehr]'); if (m) m.onclick = () => start(180);
    }
    const tick = setInterval(() => {
      if (document.hidden || !L.cur || Date.now() - L.aktiv > 90000) return; L.sek++;
      const u = box.querySelector('[data-r=uhr]'); if (u) u.textContent = uhr();
    }, 1000);
    const neu = () => { if (L.cur) malen(); }; addEventListener('karte', neu);
    function aufraeumen() { if (L.ende) return; L.ende = true; clearInterval(tick); halter.remove(); removeEventListener('karte', neu); for (const x of ['pointerdown', 'keydown', 'scroll']) removeEventListener(x, tipp, { capture: true }); window.ZEIT_MODUL = null; }
    function zu() { if (!L.ende && L.sek >= 1) { const [R] = buche(); put(R); } aufraeumen(); o.remove(); LAUF = null; try { render(); } catch { /* Startseite noch nicht bereit */ } }
    LAUF = { zu, L };
    warte(); if (!mods.length) return schluss(); naechstes(); naechstes(); naechstes();
  }
  window.RUNDE = { auto, start, karte, offen, haken, morgen };
})();
