/* Zulassungs-Radar · Auswertung (27.12.2026, Julian: „prediction sowie Kursentwicklungen nach versch. Parametern zusammenfassen und
   darstellen, am besten auch nach prädiktiven Parametern"). Zwei Datensätze: entschiedene Fälle (zulassungen-bilanz.js, Merkmale vom
   Radar-Stand VOR der Entscheidung, Verläufe aus zulassungen-kurse.js) und offene Kandidaten (zulassungen-data.js).
   Radar-Fehler zählen beim Kurs als das, was sie waren (zugelassen), nicht aber bei der Prognose. */
(() => {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const LK = 'echo-zl-auswertung';
  let A = { daten: 'zu', g: 'ergebnis', z: 't21', x: true, ziel: 'kurs' };
  try { Object.assign(A, JSON.parse(localStorage.getItem(LK) || '{}')); } catch (e) { /* Standard */ }
  const merke = () => { try { localStorage.setItem(LK, JSON.stringify(A)); } catch (e) { /* voll */ } };
  const vz = (v, n = 0) => (v > 0 ? '+' : v < 0 ? '−' : '±') + Math.abs(v).toFixed(n).replace('.', ',');
  const med = l => { const s = l.slice().sort((a, b) => a - b), m = s.length >> 1; return !s.length ? null : s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
  const mittel = l => l.reduce((a, b) => a + b, 0) / (l.length || 1);

  /* ---------- Merkmale und Gruppen ---------- */
  const stufe = (v, gr, na) => { if (v == null || v === '' || isNaN(+v)) return [na.length, 'unbekannt']; let i = 0; while (i < gr.length && +v >= gr[i]) i++; return [i, na[i]]; };
  const typ = m => { const t = String(m || '').toLowerCase(); return !t ? [9, 'unbekannt'] : /mrna|vaccine|impfstoff/.test(t) ? [3, 'Impfstoff'] : /aso|antisense|sirna|gene|gen|cell|zell|car-t|crispr/.test(t) && !/small mol/.test(t) ? [2, 'RNA, Gen, Zelle'] : /mab|antikörper|antibod|protein|adc|peptid|bispe/.test(t) ? [1, 'Antikörper, Eiweiß'] : [0, 'Kleines Molekül']; };
  const status = d => /breakthrough|voucher|sakigake|senku|rmat/i.test(d || '') ? [0, 'Breakthrough o. Ä.'] : /priority|fast|orphan|accelerated/i.test(d || '') ? [1, 'anderer Sonderstatus'] : [2, 'keiner bekannt'];
  const ERG = { ja: [0, 'zugelassen'], nein: [1, 'abgelehnt / gescheitert'], spaeter: [2, 'verschoben'] };
  const G = {
    ergebnis: ['Ergebnis', r => r.erg ? ERG[r.erg] : null, 'zu'],
    ueber: ['Überraschung', r => { if (!r.erg) return null; if (r.erg === 'spaeter') return [4, 'verschoben']; if (r.p == null) return [5, 'ohne Prognose']; const h = r.p >= 50, j = r.erg === 'ja'; return j ? (h ? [0, 'Ja, wie erwartet'] : [1, 'Ja, überraschend']) : h ? [2, 'Nein, überraschend'] : [3, 'Nein, wie erwartet']; }, 'zu'],
    p: ['Prognosehöhe', r => { const x = stufe(r.p, [50, 80, 90], ['unter 50 %', '50 bis 79 %', '80 bis 89 %', 'ab 90 %']); return x[1] === 'unbekannt' ? [4, 'ohne Prognose'] : x; }],
    hebel: ['Hebel für die Firma', r => stufe(r.hebel, [.05, .3], ['klein (unter 5 %)', 'mittel (5 bis 30 %)', 'groß (ab 30 %)'])],
    firma: ['Firmengröße', r => stufe(r.mcap, [10, 100], ['unter 10 Mrd $', '10 bis 100 Mrd $', 'über 100 Mrd $'])],
    bereich: ['Bereich', r => [0, r.gruppe]],
    neu: ['Neuheit', r => stufe(r.neuheit, [3, 4], ['gering (1–2)', 'mittel (3)', 'hoch (4–5)'])],
    fic: ['First-in-class', r => r.fic == null ? [2, 'unbekannt'] : r.fic ? [0, 'ja'] : [1, 'nein']],
    effekt: ['Effektstärke', r => stufe(r.effekt, [3, 4], ['klein (1–2)', 'mittel (3)', 'groß (4–5)'])],
    need: ['Unmet Need', r => stufe(r.need, [3, 4], ['gering (1–2)', 'mittel (3)', 'hoch (4–5)'])],
    status: ['Sonderstatus', r => status(r.desig)],
    typ: ['Wirkstofftyp', r => typ(r.mod)],
    behoerde: ['Behörde', r => [0, r.behoerde], 'zu'],
    wann: ['Entscheidung', r => { const x = stufe(r.tage, [91, 366, 731], ['in 90 Tagen', 'in 1 Jahr', 'in 2 Jahren', 'später']); return r.tage < 0 ? [0, 'in 90 Tagen'] : x; }, 'offen'],
  };
  const ZEIT = { t1: ['Tag 1', 1], t5: ['1 Woche', 5], t21: ['1 Monat', 21], heute: ['bis heute', 0] };

  const zeilen = () => {
    const merk = m => m ? { mod: m.modalitaet, fic: m.first_in_class, desig: m.designations, need: +m.unmet_need || null, effekt: +m.effekt || null, neuheit: +m.neuheit || null, peak: m.peak_sales_mrd, mcap: +m.marktkap_mrd || null, pat: +m.patienten || null, hebel: m.peak_sales_mrd != null && m.marktkap_mrd ? m.peak_sales_mrd / m.marktkap_mrd : null } : { fic: null };
    if (A.daten === 'offen') { const D = window.ZULASSUNGEN, t0 = new Date(D.stand.stand); return D.kandidaten.map(k => Object.assign(merk(k), { id: k.id, name: k.wirkstoff, gruppe: k.gruppe, p: +k.p_zulassung, tage: Math.round((new Date(k.erste_entscheidung) - t0) / 864e5), wann: k.erste_entscheidung_text + (k.erste_entscheidung < new Date().toISOString().slice(0, 10) ? ' (Termin vorbei, Ergebnis folgt im Update)' : '') })); }
    const KU = window.ZL_KURSE || {}, K = new Map(window.ZULASSUNGEN.kandidaten.map(k => [k.id, k]));
    return window.ZL_BILANZ.eintraege.map(b => {
      const s = KU[b.id], k = b.kurs, r = Object.assign(merk(b.merkmale || K.get(b.radar_id)), { id: b.id, name: b.wirkstoff, gruppe: b.gruppe, behoerde: b.behoerde === 'Daten' ? 'Studiendaten' : b.behoerde, ticker: k && k.ticker, fehler: b.ergebnis === 'radarfehler', s,
        erg: b.ergebnis === 'zugelassen' || b.ergebnis === 'radarfehler' ? 'ja' : b.ergebnis === 'verschoben' ? 'spaeter' : 'nein' });
      r.p = b.prognose && !r.fehler && !b.prognose.bekannt ? b.prognose.p : null;
      r.kurs = z => { if (z === 'heute') return k && k.seit != null ? k.seit - (A.x ? k.xbi_seit || 0 : 0) : null; const i = s ? s.t.indexOf(ZEIT[z][1]) : -1; return i < 0 ? null : s.k[i] - (A.x ? s.x[i] : 0); };
      return r;
    });
  };
  const gruppen = (l, key) => { const m = new Map(); for (const r of l) { const x = G[key][1](r); if (!x) continue; if (!m.has(x[1])) m.set(x[1], { n: x[1], o: x[0], l: [] }); m.get(x[1]).l.push(r); } return [...m.values()].sort((a, b) => a.o - b.o || b.l.length - a.l.length || a.n.localeCompare(b.n)); };

  /* ---------- Bausteine ---------- */
  const chips = (attr, l, an) => `<div class="chips">${l.map(([k, t]) => `<button class="chip" data-aw="${attr}" data-v="${k}" aria-pressed="${an === k}">${esc(t)}</button>`).join('')}</div>`;
  /* Punkte, die sich überdecken würden, rutschen in eine eigene Zeile */
  const schwarm = l => { const rows = []; const o = l.slice().sort((a, b) => a.x - b.x).map(q => { let i = 0; while (rows[i] != null && q.x - rows[i] < 5) i++; rows[i] = q.x; return Object.assign({ i }, q); }); return { o, n: Math.max(1, rows.length) }; };
  const hoehe = n => 14 + n * 16, oben = i => 15 + i * 16;
  const faelle = (l, attr, txt) => `<details class="aw-f"><summary class="tiny muted">Fälle ansehen</summary>${l.map(([r, v]) => `<button data-${attr}="${esc(r.id)}"><span>${esc(r.name)}${r.ticker ? ` <span class="muted">${esc(r.ticker)}</span>` : ''}</span><span class="mono">${txt(v)}</span></button>`).join('')}</details>`;
  const FORM = { ja: 'ja', nein: 'nein', spaeter: 'sp' };
  const leg = '<div class="aw-leg tiny muted"><span><i class="aw-pt ja"></i>zugelassen</span><span><i class="aw-pt nein"></i>abgelehnt / gescheitert</span><span><i class="aw-pt sp"></i>verschoben</span></div>';
  /* Skala: Ausreißer sollen den Rest nicht zusammendrücken, deshalb bei ±60 % gekappt und beschriftet */
  const KAPP = 60;
  const kursKarte = gs => {
    const alle = gs.flatMap(g => g.l.map(r => r.kurs(A.z))).filter(v => v != null); if (!alle.length) return '';
    const m = Math.min(KAPP, Math.max(10, Math.ceil(Math.max(...alle.map(Math.abs)) / 10) * 10)), pos = v => 50 + Math.max(-m, Math.min(m, v)) / m * 46;
    return `<div class="card"><h3>Aktie nach ${esc(G[A.g][0])}</h3><span class="small muted">${ZEIT[A.z][0]}${A.x ? ', Abstand zum Biotech-Index in Prozentpunkten' : ', Veränderung in %'} · Strich = Median, Punkt antippen</span>
      ${gs.map(g => { const l = g.l.map(r => [r, r.kurs(A.z)]).filter(x => x[1] != null), md = med(l.map(x => x[1])); if (!l.length) return `<div class="aw-r"><div class="aw-k"><b>${esc(g.n)}</b><span class="tiny muted">kein Kurs</span></div></div>`;
        const sw = schwarm(l.map(([r, v]) => ({ r, v, x: pos(v) }))), aus = l.filter(x => Math.abs(x[1]) > m);
        return `<div class="aw-r"><div class="aw-k"><b>${esc(g.n)}</b><span class="tiny muted">${l.length} ${l.length === 1 ? 'Fall' : 'Fälle'} · ${l.filter(x => x[1] > 0).length} im Plus · Median <b class="${md < 0 ? 'down' : 'up'}">${vz(md, 1)}${A.x ? '' : ' %'}</b></span></div>
          <div class="aw-s" style="height:${hoehe(sw.n)}px"><i class="aw-null"></i><i class="aw-med" style="left:${pos(md)}%"></i>${sw.o.map(({ r, v, x, i }) => `<button class="aw-pt ${FORM[r.erg]}" data-bid="${esc(r.id)}" style="left:${x}%;top:${oben(i)}px" title="${esc(r.name)} ${vz(v, 1)}" aria-label="${esc(r.name)} ${vz(v, 1)} Prozent"></button>`).join('')}</div>${aus.map(([r, v]) => `<span class="tiny muted">${v > 0 ? '→' : '←'} ${esc(r.name)} ${vz(v)}, außerhalb der Skala</span>`).join('')}${faelle(l.slice().sort((a, b) => b[1] - a[1]), 'bid', v => vz(v, 1))}</div>`; }).join('')}
      <div class="aw-ax tiny muted"><span>−${m}</span><span>0</span><span>+${m}</span></div>${leg}</div>`;
  };
  const FARB = ['var(--g4)', 'var(--g2)', 'var(--g3)', 'var(--g0)', 'var(--g1)', 'var(--g5)', 'var(--g6)', 'var(--g7)'];
  const farbeVon = (g, i) => ({ zugelassen: 'var(--calm)', 'abgelehnt / gescheitert': 'var(--rec)', verschoben: 'var(--gold)' }[g.n] || FARB[i % 8]);
  const verlauf = gs => {
    const w = 360, h = 210, l0 = 34, r0 = 16, t0 = 8, b0 = 22, a = -10, e = 30; let hi = 10, lo = -10;
    const wert = (s, i) => s.k[i] - (A.x ? s.x[i] : 0), all = gs.flatMap((g, gi) => g.l.filter(r => r.s).map(r => ({ r, gi, p: r.s.t.map((t, i) => [t, wert(r.s, i)]).filter(x => x[0] >= a && x[0] <= e) })));
    if (!all.length) return ''; for (const x of all) for (const [, v] of x.p) { hi = Math.max(hi, v); lo = Math.min(lo, v); } hi = Math.min(KAPP, Math.ceil(hi / 10) * 10); lo = Math.max(-KAPP, Math.floor(lo / 10) * 10);
    const X = t => l0 + (t - a) / (e - a) * (w - l0 - r0), Y = v => t0 + (hi - Math.max(lo, Math.min(hi, v))) / (hi - lo) * (h - t0 - b0), pfad = p => p.map(([t, v], i) => (i ? 'L' : 'M') + X(t).toFixed(1) + ' ' + Y(v).toFixed(1)).join('');
    const st = hi - lo > 60 ? 20 : 10, gy = []; for (let v = Math.ceil(lo / st) * st; v <= hi; v += st) gy.push(v);
    /* Median je Gruppe nur, solange mindestens 2 Fälle (und die Hälfte der Gruppe) an dem Tag Kurse haben */
    const mds = gs.map((g, gi) => { const xs = all.filter(x => x.gi === gi); if (xs.length < 2) return xs.length ? { gi, p: xs[0].p, einzeln: true } : null; const p = []; for (let t = a; t <= e; t++) { const v = xs.map(x => (x.p.find(q => q[0] === t) || [])[1]).filter(v => v != null); if (v.length >= 2 && v.length * 2 >= xs.length) p.push([t, med(v)]); } return { gi, p }; }).filter(Boolean);
    return `<div class="card"><h3>Kursverlauf um die Entscheidung</h3><span class="small muted">Handelstage, Tag 0 = letzter Schlusskurs davor · ${A.x ? 'Abstand zum Biotech-Index' : 'Veränderung in %'} · dick = Median der Gruppe, dünn = einzelne Fälle</span>
      <svg class="aw-v" viewBox="0 0 ${w} ${h}" role="img" aria-label="Kursverlauf je Gruppe">${gy.map(v => `<line x1="${l0}" x2="${w - r0}" y1="${Y(v)}" y2="${Y(v)}" class="${v ? 'g' : 'n'}"/><text x="${l0 - 5}" y="${Y(v) + 3.5}" text-anchor="end">${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v)}</text>`).join('')}<line x1="${X(0)}" x2="${X(0)}" y1="${t0}" y2="${h - b0}" class="d"/>${[-10, 0, 10, 20, 30].map(t => `<text x="${X(t)}" y="${h - 6}" text-anchor="middle">${t > 0 ? '+' : t < 0 ? '−' : ''}${Math.abs(t)}</text>`).join('')}
      ${all.map(x => `<path d="${pfad(x.p)}" fill="none" style="stroke:${farbeVon(gs[x.gi], x.gi)}" stroke-width="1" opacity=".3"/>`).join('')}${mds.map(m => `<path d="${pfad(m.p)}" fill="none" style="stroke:${farbeVon(gs[m.gi], m.gi)}" stroke-width="2.6" stroke-linejoin="round" ${m.einzeln ? 'stroke-dasharray="4 3"' : ''}/>`).join('')}</svg>
      <div class="aw-leg tiny">${gs.map((g, i) => { const n = all.filter(x => x.gi === i).length; return n ? `<span><i style="background:${farbeVon(g, i)}"></i>${esc(g.n)} <span class="muted">${n}${n === 1 ? ' (gestrichelt)' : ''}</span></span>` : ''; }).join('')}</div></div>`;
  };
  const progKarte = gs => {
    const xs = gs.map(g => ({ n: g.n, l: g.l.filter(r => r.p != null && r.erg !== 'spaeter') })).filter(g => g.l.length); if (!xs.length) return '';
    return `<div class="card"><h3>Prognose nach ${esc(G[A.g][0])}</h3><span class="small muted">${A.g === 'ergebnis' || A.g === 'ueber' ? 'Kreis = mittlere Prognose, Raute = Ergebnis. Hier siehst du, wie hoch die Prognose vor dem jeweiligen Ausgang lag.' : 'Kreis = mittlere Prognose, Raute = tatsächlich zugelassen. Je näher beieinander, desto besser geeicht.'}</span>
      ${xs.map(g => { const p = mittel(g.l.map(r => r.p)), q = 100 * mittel(g.l.map(r => r.erg === 'ja' ? 1 : 0)), br = mittel(g.l.map(r => (r.p / 100 - (r.erg === 'ja' ? 1 : 0)) ** 2)), ri = g.l.filter(r => (r.p >= 50) === (r.erg === 'ja')).length, po = v => 3 + v * .94;
        return `<div class="aw-r"><div class="aw-k"><b>${esc(g.n)}</b><span class="tiny muted">${ri} von ${g.l.length} richtig · Brier ${br.toFixed(2).replace('.', ',')}</span></div><div class="aw-s fl"><i class="aw-st" style="left:${po(Math.min(p, q))}%;width:${Math.abs(p - q) * .94}%"></i><i class="aw-pr" style="left:${po(p)}%"></i><i class="aw-ist" style="left:${po(q)}%"></i></div><span class="tiny muted">Prognose ${Math.round(p)} % · eingetreten ${Math.round(q)} %</span></div>`; }).join('')}
      <div class="aw-ax tiny muted"><span>0 %</span><span>50 %</span><span>100 %</span></div></div>`;
  };

  /* Gesamturteil über die Prognosen, gleiche Rechnung wie im Reiter Bilanz */
  const guete = () => {
    const s = window.ZL_STATS && ZL_STATS(); if (!s || !s.n) return ''; const k = x => x.toFixed(2).replace('.', ','), q = 100 * s.ja / s.n, sk = Math.round(s.skill * 100);
    return `<div class="card"><h3>Wie gut waren die Prognosen?</h3><div class="nums"><div>Richtung richtig<b>${s.richtig} von ${s.n}</b></div><div>Termin gehalten<b>${s.termin} von ${s.terN}</b></div><div>Fehler (Brier)<b>${k(s.brier)}</b></div></div>
      <p class="small">Der Fehler ist <b>${Math.abs(sk)} % ${sk >= 0 ? 'kleiner' : 'größer'}</b> als bei einer Schätzung nur nach historischer Erfolgsrate (${k(s.naiv)}; 0 wäre perfekt). Vorhergesagt waren im Mittel ${Math.round(s.mittelP)} % Zulassungen, eingetreten sind ${Math.round(q)} %.</p>
      ${s.daneben.length ? `<p class="small">Daneben: ${s.daneben.map(b => `<button class="link" style="padding:0;text-decoration:underline;white-space:normal" data-bid="${esc(b.id)}">${esc(b.wirkstoff)}</button> (${b.prognose.p} %, ${esc(b.ergebnis)})`).join(', ')}</p>` : ''}
      <span class="tiny muted">${s.n} auswertbare Entscheidungen${s.n < 30 ? ', für ein sicheres Urteil noch zu wenige' : ''}. Nicht gezählt: Fälle, deren Ausgang bei der Prognose schon feststand.</span></div>`;
  };
  /* ---------- Vorhersagekraft: Rangkorrelation mit Permutationstest ---------- */
  const rang = l => { const s = l.map((v, i) => [v, i]).sort((a, b) => a[0] - b[0]), r = []; for (let i = 0; i < s.length;) { let j = i; while (j < s.length && s[j][0] === s[i][0]) j++; for (let k = i; k < j; k++) r[s[k][1]] = (i + j - 1) / 2; i = j; } return r; };
  const korr = (a, b) => { const x = mittel(a), y = mittel(b); let o = 0, p = 0, q = 0; a.forEach((v, i) => { o += (v - x) * (b[i] - y); p += (v - x) ** 2; q += (b[i] - y) ** 2; }); return p && q ? o / Math.sqrt(p * q) : null; };
  const test = (a, b) => { const x = rang(a), y = rang(b), r = korr(x, y); if (r == null) return null; let s = 7, c = 0; const z = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648, N = 2000; for (let k = 0; k < N; k++) { const u = y.slice(); for (let i = u.length - 1; i > 0; i--) { const j = Math.floor(z() * (i + 1)); [u[i], u[j]] = [u[j], u[i]]; } if (Math.abs(korr(x, u)) >= Math.abs(r) - 1e-9) c++; } return { r, p: (c + 1) / (N + 1) }; };
  const PAR = [['Prognose vorab', r => r.p], ['Überraschung', r => r.p == null || r.erg === 'spaeter' ? null : (r.erg === 'ja' ? 1 : 0) - r.p / 100], ['Hebel für die Firma', r => r.hebel], ['Firmengröße', r => r.mcap], ['Spitzenumsatz', r => r.peak], ['Patientenzahl', r => r.pat], ['Neuheit', r => r.neuheit], ['Effektstärke', r => r.effekt], ['Unmet Need', r => r.need], ['First-in-class', r => r.fic == null ? null : +r.fic], ['Sonderstatus', r => r.desig == null ? null : 2 - status(r.desig)[0]]];
  const parKarte = l => {
    const ziel = A.ziel, y = r => ziel === 'ja' ? (r.fehler || r.p == null || r.erg === 'spaeter' ? null : r.erg === 'ja' ? 1 : 0) : (v => v == null ? null : ziel === 'staerke' ? Math.abs(v) : v)(r.kurs(A.z));
    const xs = PAR.filter(([n]) => !(ziel === 'ja' && n === 'Überraschung')).map(([n, f]) => { const d = l.map(r => [f(r), y(r)]).filter(x => x[0] != null && x[1] != null && !isNaN(x[0])); const t = d.length >= 6 ? test(d.map(x => +x[0]), d.map(x => x[1])) : null; return { n, c: d.length, t }; }).sort((a, b) => (b.t ? Math.abs(b.t.r) : -1) - (a.t ? Math.abs(a.t.r) : -1));
    const k = xs.filter(x => x.t).length, sig = x => x.t && x.t.p * k < .05;
    return `<div class="card"><h3>Welche Merkmale sagen etwas voraus?</h3><span class="small muted">Alle Merkmale stammen vom Radar-Stand vor der Entscheidung, nur die Überraschung kennt das Ergebnis. Rechts = je höher das Merkmal, desto ${ziel === 'ja' ? 'eher zugelassen' : ziel === 'staerke' ? 'größer der Ausschlag' : 'besser die Aktie'}.</span>
      ${chips('ziel', [['kurs', 'Aktie: Richtung'], ['staerke', 'Aktie: Ausschlag'], ['ja', 'Zulassung']], ziel)}
      ${xs.map(x => `<div class="aw-p"><span>${esc(x.n)}</span><span class="aw-b">${x.t ? `<i class="${sig(x) ? 'sig' : ''}" style="left:${x.t.r < 0 ? 50 + x.t.r * 50 : 50}%;width:${Math.abs(x.t.r) * 50}%"></i>` : ''}</span><span class="tiny muted">${x.t ? `${vz(x.t.r, 2)} · n ${x.c}${sig(x) ? ' · <b>auffällig</b>' : ''}` : `zu wenig (n ${x.c})`}</span></div>`).join('')}
      <p class="note">${xs.some(sig) ? 'Kräftige Balken fallen auch nach Korrektur für die Merkmale in dieser Liste auf. Weil du hier viele Zeiträume und Ziele durchblättern kannst, ist das ein Hinweis, noch kein Beleg.' : 'Noch hält kein Zusammenhang der Korrektur für mehrere Tests stand, alle Balken können Zufall sein.'} Rangkorrelation (−1 bis +1), ${k} Merkmale getestet. Mehrere Fälle betreffen dieselbe Firma, das macht die Zahlen eher zu optimistisch.</p></div>`;
  };

  /* ---------- Offene Kandidaten ---------- */
  const offenKarten = gs => {
    const po = v => 3 + v * .94;
    return `<div class="card"><h3>Offene Prognosen nach ${esc(G[A.g][0])}</h3><span class="small muted">Jeder Punkt ein Kandidat, Strich = Median, antippen für Details</span>
      ${gs.map(g => { const p = g.l.map(r => r.p), sum = p.reduce((a, b) => a + b, 0) / 100, sw = schwarm(g.l.map(r => ({ r, x: po(r.p) }))); return `<div class="aw-r"><div class="aw-k"><b>${esc(g.n)}</b><span class="tiny muted">${g.l.length} offen · im Mittel ${Math.round(mittel(p))} % · etwa ${sum.toFixed(sum < 10 ? 1 : 0).replace('.', ',')} Zulassungen erwartet</span></div><div class="aw-s fl" style="height:${hoehe(sw.n)}px"><i class="aw-med" style="left:${po(med(p))}%"></i>${sw.o.map(({ r, i }) => `<button class="aw-pt off" data-id="${esc(r.id)}" style="left:${po(r.p)}%;top:${oben(i)}px" title="${esc(r.name)} ${r.p} %" aria-label="${esc(r.name)} ${r.p} Prozent"></button>`).join('')}</div>${faelle(g.l.map(r => [r, r.p]).sort((a, b) => b[1] - a[1]), 'id', v => v + ' %')}</div>`; }).join('')}
      <div class="aw-ax tiny muted"><span>0 %</span><span>50 %</span><span>100 %</span></div></div>
      <div class="card"><h3>Größter Hebel für die Firma</h3><span class="small muted">Geschätzter Spitzenumsatz im Verhältnis zum Börsenwert: Hier bewegt eine Entscheidung die Aktie voraussichtlich am stärksten.</span>
      ${gs.flatMap(g => g.l).filter(r => r.hebel).sort((a, b) => b.hebel - a.hebel).slice(0, 10).map(r => `<button class="aw-h" data-id="${esc(r.id)}"><span><b>${esc(r.name)}</b><br><span class="tiny muted">${esc(r.wann)} · Prognose ${r.p} %</span></span><b class="mono">${Math.round(r.hebel * 100)} %</b></button>`).join('')}</div>`;
  };

  const css = document.createElement('style');
  css.textContent = `.aw-r{display:grid;gap:3px}.aw-k{display:flex;flex-wrap:wrap;justify-content:space-between;gap:0 10px;align-items:baseline;font-size:14px}.aw-s{position:relative;height:30px;background:var(--surface-2);border-radius:9px}.aw-s>*{position:absolute;top:50%}
  .aw-null{left:50%;top:0!important;height:100%;border-left:1px dashed var(--muted);opacity:.6}.aw-med{top:3px!important;height:calc(100% - 6px);width:3px;margin-left:-1.5px;border-radius:2px;background:var(--ink)}
  .aw-pt{width:13px;height:13px;border-radius:50%;border:2px solid var(--surface);padding:0;transform:translate(-50%,-50%);background:var(--calm)}button.aw-pt::after{content:'';position:absolute;inset:-2px}.aw-pt.nein{background:var(--surface);border:3px solid var(--rec);border-radius:2px;transform:translate(-50%,-50%) rotate(45deg);width:12px;height:12px}.aw-pt.sp{background:var(--gold);border-radius:3px}.aw-pt.off{background:var(--g1);opacity:.75}
  .aw-ax{display:flex;justify-content:space-between;padding:0 6px}.aw-leg{display:flex;flex-wrap:wrap;gap:4px 14px}.aw-leg span{display:inline-flex;align-items:center;gap:6px}.aw-leg i{position:static;display:inline-block;width:12px;height:12px;border-radius:50%;flex:none}.aw-leg i.aw-pt{transform:none}.aw-leg i.aw-pt.nein{transform:rotate(45deg);border-radius:2px}.aw-leg i.aw-pt.sp{border-radius:3px}
  .aw-st{height:4px;margin-top:-2px;background:var(--muted);opacity:.45;border-radius:2px}.aw-pr{width:15px;height:15px;border-radius:50%;border:3px solid var(--g1);background:var(--surface);transform:translate(-50%,-50%)}.aw-ist{width:11px;height:11px;background:var(--ink);transform:translate(-50%,-50%) rotate(45deg)}
  .aw-v{width:100%;height:auto;display:block}.aw-v text{font:500 10.5px var(--f-body);fill:var(--muted)}.aw-v .g{stroke:var(--line);stroke-width:.7}.aw-v .n{stroke:var(--muted);stroke-width:1}.aw-v .d{stroke:var(--ink);stroke-dasharray:2 3;stroke-width:1}
  .aw-p{display:grid;grid-template-columns:118px minmax(0,1fr) 104px;gap:8px;align-items:center;font-size:13.5px}.aw-b{position:relative;height:12px;background:linear-gradient(90deg,transparent calc(50% - .5px),var(--muted) 0 calc(50% + .5px),transparent 0),var(--surface-2);border-radius:6px}.aw-b i{position:absolute;top:2px;bottom:2px;background:var(--g1);opacity:.45;border-radius:4px}.aw-b i.sig{opacity:1}
  .aw-f summary{cursor:pointer;padding:3px 0}.aw-f button{display:flex;justify-content:space-between;gap:12px;width:100%;text-align:left;background:none;border:0;border-top:1px solid var(--line);padding:9px 2px;font-size:13.5px}
  .aw-h{display:flex;justify-content:space-between;align-items:center;gap:12px;text-align:left;background:none;border:0;border-top:1px solid var(--line);padding:9px 0 0;font-size:14px}`;
  document.head.appendChild(css);

  window.ZL_AUSWERTUNG = {
    view() {
      const off = A.daten === 'offen', art = off ? 'offen' : 'zu', wahl = Object.entries(G).filter(([, g]) => !g[2] || g[2] === art).map(([k, g]) => [k, g[0]]);
      if (!wahl.some(x => x[0] === A.g)) A.g = off ? 'wann' : 'ergebnis';
      const l = zeilen(), gs = gruppen(l, A.g), d = s => String(s || '').split('-').reverse().join('.'), B = window.ZL_BILANZ;
      return `<div class="seg"><button data-aw="daten" data-v="zu" aria-pressed="${!off}">Entschieden (${B.eintraege.length})</button><button data-aw="daten" data-v="offen" aria-pressed="${off}">Offen (${window.ZULASSUNGEN.kandidaten.length})</button></div>
        <div class="stack" style="display:grid;gap:6px"><h4>Zusammenfassen nach</h4>${chips('g', wahl, A.g)}</div>
        ${off ? offenKarten(gs) : `<div style="display:grid;gap:6px"><h4>Kurs-Zeitraum</h4><div class="chips">${Object.entries(ZEIT).map(([k, z]) => `<button class="chip" data-aw="z" data-v="${k}" aria-pressed="${A.z === k}">${z[0]}</button>`).join('')}<button class="chip" data-aw="x" aria-pressed="${A.x}">gegen Biotech-Index</button></div></div>
        ${guete()}${progKarte(gs)}${kursKarte(gs)}${verlauf(gs)}${parKarte(l)}
        <p class="note">Kurse bis ${d(B.kurse_stand || B.stand)}. ${l.filter(r => r.p == null).length} Fälle waren schon vor der ersten Prognose entschieden oder bekannt; sie zählen beim Kurs mit, bei der Prognose nicht. Kursbewegungen können andere Gründe haben, bei Konzernen fast immer. Keine Anlageberatung.</p>`}`;
    },
    klick(b) { const k = b.dataset.aw; if (k === 'x') A.x = !A.x; else A[k] = b.dataset.v; merke(); },
  };
})();
