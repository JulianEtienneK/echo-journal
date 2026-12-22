/* Echo · Wiederholungslogik (22.12.2026)
   SM-2 mit Lernschritten innerhalb der Runde — gemeinsam nutzbar von Karten-Seiten.

   Warum: Ein „Nochmal" muss in derselben Runde wiederkommen, sonst ist es kein Lernen, sondern
   nur ein Verschieben. Vorher lag eine verhauene Karte auf morgen, und die Runde füllte sich
   stattdessen mit neuen Wörtern — genau der Effekt „Karten verschwinden trotzdem".

   Datensatz je Karte: { ef, rep, ivl, due, lapses, seen }
     ef     Leichtigkeit (1.3–2.8), sinkt bei Fehlern
     rep    Zahl der erfolgreichen Wiederholungen in Folge
     ivl    aktueller Abstand in Tagen
     due    'YYYY-MM-DD', ab wann die Karte wieder dran ist

   Noten: 0 Nochmal · 1 Schwer · 2 Sitzt · 3 Zu leicht

   SR.Session hält die Runde: neue Karten müssen zweimal sitzen, bevor sie einen Tagesabstand
   bekommen; eine verhauene Karte kommt nach drei weiteren Karten zurück, eine schwere nach acht. */
(function () {
  const dk = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const today = () => dk(new Date());
  const plus = (days, from) => { const d = from ? new Date(from + 'T12:00') : new Date(); d.setDate(d.getDate() + days); return dk(d); };
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

  /* Alte Leitner-Sätze ({b, due}) weiterverwenden, statt den Fortschritt wegzuwerfen */
  function norm(rec) {
    const r = Object.assign({ ef: 2.5, rep: 0, ivl: 0, due: '', lapses: 0 }, rec || {});
    if (rec && rec.b != null && rec.rep == null) {
      r.rep = Math.max(0, rec.b | 0);
      r.ivl = [0, 1, 2, 4, 8, 16, 30][clamp(rec.b | 0, 0, 6)];
    }
    delete r.b;
    return r;
  }

  /* Eine Note verbuchen. Gibt den neuen Satz zurück; `step` sagt der Runde, ob die Karte
     noch einmal drankommt (null = fertig für heute). */
  function grade(rec, g, opt) {
    const r = norm(rec), o = opt || {};
    r.seen = today();
    if (g === 0) {
      r.ef = clamp(r.ef - 0.2, 1.3, 2.8);
      r.lapses = (r.lapses || 0) + 1;
      r.rep = 0; r.ivl = 0; r.due = today();
      return { rec: r, again: 3 };                 // nach drei Karten zurück in die Runde
    }
    if (g === 1) {
      r.ef = clamp(r.ef - 0.15, 1.3, 2.8);
      if (r.rep === 0) { r.due = today(); return { rec: r, again: 8 }; }
      r.ivl = Math.max(1, Math.round(r.ivl * 1.2));
      r.due = plus(r.ivl);
      return { rec: r, again: 0 };
    }
    /* 2 Sitzt, 3 Zu leicht */
    r.rep += 1;
    if (r.rep === 1 && !o.graduated) {             // neue Karte: einmal sitzt reicht noch nicht
      r.due = today();
      return { rec: r, again: g === 3 ? 0 : 6, learning: g !== 3 };
    }
    if (g === 3) { r.ef = clamp(r.ef + 0.05, 1.3, 2.8); r.ivl = Math.max(4, Math.round((r.ivl || 1) * r.ef * 1.3)); }
    else r.ivl = r.rep <= 1 ? 1 : r.rep === 2 ? 3 : Math.max(1, Math.round((r.ivl || 1) * r.ef));
    r.ivl = Math.min(r.ivl, o.maxIvl || 180);
    r.due = plus(r.ivl);
    return { rec: r, again: 0 };
  }

  const isDue = (rec, day) => { const r = norm(rec); return !!r.due && r.due <= (day || today()); };
  const isNew = rec => !rec || (!rec.due && !rec.rep && rec.b == null);
  const settled = rec => { const r = norm(rec); return r.ivl >= 8; };

  /* Runde: hält die Reihenfolge, schiebt verhauene Karten wieder ein. */
  function Session(items) {
    const q = items.slice();
    return {
      get left() { return q.length; },
      next() { return q.length ? q[0] : null; },
      /* Karte abhaken; `again` = nach wie vielen weiteren Karten sie zurückkommt (0 = nicht mehr) */
      done(again) {
        const it = q.shift();
        if (it && again > 0) q.splice(Math.min(again, q.length), 0, it);
        return q.length;
      },
      add(it) { q.push(it); },
      has(pred) { return q.some(pred); },
    };
  }

  window.SR = { norm, grade, isDue, isNew, settled, Session, today, plus };
})();
