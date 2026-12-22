/* Echo · Lernuhr (22.12.2026) — dieselbe Uhr wie im StB-Pfad und in der Kardiologie-Vorbereitung,
   hier als gemeinsames Stück für Seiten, die sie nur einhängen wollen (Dänisch, Spanisch).

   Regeln: Sie läuft, solange die Seite sichtbar ist, und hält an, wenn drei Minuten lang nichts
   angetippt, getippt oder gescrollt wird. Die Sekunden des Tages liegen im Speicher der Seite
   unter sec['YYYY-MM-DD'], ein Neuladen zählt also weiter. Beim Ziel wird der Rand golden.

   window.startUhr({ key, min, label }) gibt eine Funktion zum Stoppen zurück.
   key   = localStorage-Schlüssel der Seite (die Uhr legt dort nur das Feld sec an)
   min   = Tagesziel in Minuten
   label = kurzer Name für die Meldung am Ende, z. B. 'Dänisch' */
(function () {
  const dayKey = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const mmss = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  const read = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* voll oder gesperrt */ } };

  window.startUhr = function (opt) {
    opt = opt || {};
    const key = opt.key, goal = (opt.min || 10) * 60;
    if (!key || document.getElementById('uhr')) return () => {};

    let last = Date.now();
    const touch = () => { last = Date.now(); };
    ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach(ev => addEventListener(ev, touch, { passive: true }));

    const secOf = () => (read(key).sec || {})[dayKey()] || 0;
    const bump = () => { const C = read(key); C.sec = C.sec || {}; C.sec[dayKey()] = (C.sec[dayKey()] || 0) + 1; C.updated = Date.now(); write(key, C); return C.sec[dayKey()]; };

    const el = document.createElement('div');
    el.id = 'uhr';
    el.style.cssText = 'position:fixed;bottom:calc(12px + env(safe-area-inset-bottom,0px));left:12px;z-index:50;' +
      'background:var(--surface,#171B19);border:2px solid var(--calm,#1B8173);border-radius:99px;padding:6px 12px;' +
      'font:600 13px/1 var(--f-mono,ui-monospace,monospace);color:var(--ink,#E8ECE7);box-shadow:0 6px 18px rgba(0,0,0,.35);pointer-events:none';
    document.body.appendChild(el);

    let hit = secOf() >= goal;
    const draw = pause => {
      const s = secOf();
      el.innerHTML = (pause ? '⏸' : '⏱') + ' ' + mmss(s) + ' <span style="opacity:.6;font-weight:500">/ ' + (goal / 60) + ' min</span>';
      el.style.borderColor = s >= goal ? 'var(--gold,#C8A24A)' : 'var(--calm,#1B8173)';
    };
    const iv = setInterval(() => {
      const pause = document.visibilityState !== 'visible' || Date.now() - last > 180000;
      if (!pause) {
        const s = bump();
        if (!hit && s >= goal) { hit = true; if (window.toast) toast('🎯 ' + (goal / 60) + ' Minuten ' + (opt.label || '') + ' geschafft'); }
      }
      draw(pause);
    }, 1000);
    draw(false);

    return function stop() {
      clearInterval(iv); el.remove();
      ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach(ev => removeEventListener(ev, touch));
    };
  };
})();
