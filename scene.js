/* Echo · prozedurale Szene (22.12.2026)
   Zeichnet eine driftende Staubwolke über einem dunklen Himmel mit Sternen — kein Bild, keine Datei,
   alles im Canvas gerechnet. Technik: fbm-Rauschen auf einer kleinen Offscreen-Fläche (Pixelwerte),
   hochskaliert und weichgezeichnet; darüber Sterne und ein heller Horizontbogen.
   Kosten: ~96×60 Pixel Rauschen bei 20 fps, also auch auf einem alten Telefon unkritisch.
   window.initScene(canvas, {hue, fps, speed}) gibt eine Funktion zum Stoppen zurück. */
(function () {
  const P = new Uint8Array(512);
  (function seed() { const r = []; for (let i = 0; i < 256; i++) r.push(i);
    let s = 1337; for (let i = 255; i > 0; i--) { s = (s * 1103515245 + 12345) & 0x7fffffff; const j = s % (i + 1); const t = r[i]; r[i] = r[j]; r[j] = t; }
    for (let i = 0; i < 512; i++) P[i] = r[i & 255]; })();
  const fade = t => t * t * t * (t * (t * 6 - 15) + 10);
  const lerp = (a, b, t) => a + (b - a) * t;
  const grad = (h, x, y) => { const u = (h & 1) ? x : y, v = (h & 2) ? x : y; return ((h & 4) ? -u : u) + ((h & 8) ? -v : v) * 0.5; };
  function noise(x, y) { // Perlin, 2D
    const X = Math.floor(x) & 255, Y = Math.floor(y) & 255;
    x -= Math.floor(x); y -= Math.floor(y);
    const u = fade(x), v = fade(y), A = P[X] + Y, B = P[X + 1] + Y;
    return lerp(lerp(grad(P[A], x, y), grad(P[B], x - 1, y), u),
      lerp(grad(P[A + 1], x, y - 1), grad(P[B + 1], x - 1, y - 1), u), v);
  }
  function fbm(x, y) { let s = 0, a = 0.5, f = 1; for (let i = 0; i < 4; i++) { s += a * noise(x * f, y * f); f *= 2.1; a *= 0.5; } return s; }

  window.initScene = function (cv, opt) {
    opt = opt || {};
    const hue = opt.hue == null ? 24 : opt.hue;      // 24 = warmes Orange, 170 = Echo-Grün
    const fps = opt.fps || 20, speed = opt.speed == null ? 1 : opt.speed;
    const ctx = cv.getContext('2d', { alpha: false });
    const NW = 96, NH = 60;                            // Rauschfläche, klein gerechnet
    const off = document.createElement('canvas'); off.width = NW; off.height = NH;
    const octx = off.getContext('2d'), img = octx.createImageData(NW, NH);
    const stars = []; for (let i = 0; i < 55; i++) stars.push({ x: Math.random(), y: Math.random() * 0.55, r: 0.4 + Math.random() * 1.1, p: 4 + Math.random() * 18, o: Math.random() * 6.3 });
    let raf = 0, last = 0, t0 = performance.now(), stop = false, w = 0, h = 0;

    function size() {
      const d = Math.min(devicePixelRatio || 1, 2), r = cv.getBoundingClientRect();
      const nw = Math.max(1, Math.round(r.width * d)), nh = Math.max(1, Math.round(r.height * d));
      if (nw !== cv.width || nh !== cv.height) { cv.width = nw; cv.height = nh; w = nw; h = nh; return true; }
      w = cv.width; h = cv.height; return false;
    }

    function paintNoise(t) {
      const d = img.data;
      for (let y = 0; y < NH; y++) {
        const fy = y / NH;
        for (let x = 0; x < NW; x++) {
          const fx = x / NW;
          // Der Horizont wölbt sich: unten dichter Staub, oben Himmel
          const curve = (opt.horizon == null ? 0.62 : opt.horizon) + 0.13 * Math.cos((fx - 0.5) * 2.0);
          const below = (fy - curve) / (1 - curve);
          const i = (y * NW + x) * 4;
          if (below < 0) { // Himmel: fast schwarz, zum Horizont hin ein Hauch Farbe
            const g = Math.max(0, 1 + below * 2.6);
            d[i] = 6 + 14 * g * g; d[i + 1] = 8 + 16 * g * g; d[i + 2] = 12 + 18 * g * g; d[i + 3] = 255;
            continue;
          }
          // Staub: zwei verschobene fbm-Lagen, in Strömungsrichtung gezogen
          const drift = t * 0.012 * speed;
          const n = fbm(fx * 2.6 + drift, fy * 5.2 - drift * 0.35 + below * 1.4);
          const m = fbm(fx * 5.5 - drift * 0.6 + 11, fy * 9 + 7);
          const fine = fbm(fx * 9 + drift * 1.6 + 31, fy * 26 + below * 3);
          let v = 0.55 + n * 1.25 + m * 0.35 + fine * 0.22;
          v *= 0.3 + 1.15 * Math.pow(below, 0.5);          // nach unten heller
          v = Math.max(0, Math.min(1.25, v));
          const warm = Math.pow(v, 1.6);
          const hh = (hue + 18 * (1 - v)) / 60;
          // einfache HSV→RGB mit fester Sättigung
          const c = warm * 0.95, X2 = c * (1 - Math.abs((hh % 2) - 1));
          let r1, g1, b1;
          if (hh < 1) { r1 = c; g1 = X2; b1 = 0; } else if (hh < 2) { r1 = X2; g1 = c; b1 = 0; }
          else if (hh < 3) { r1 = 0; g1 = c; b1 = X2; } else { r1 = 0; g1 = X2; b1 = c; }
          const base = 0.06 + 0.1 * v;
          d[i] = Math.min(255, (r1 + base) * 235);
          d[i + 1] = Math.min(255, (g1 * 0.62 + base) * 225);
          d[i + 2] = Math.min(255, (b1 * 0.5 + base * 1.3) * 215);
          d[i + 3] = 255;
        }
      }
      octx.putImageData(img, 0, 0);
    }

    function frame(now) {
      if (stop) return;
      raf = requestAnimationFrame(frame);
      if (now - last < 1000 / fps) return;
      last = now; size();
      const t = (now - t0) / 1000;
      paintNoise(t);
      ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
      ctx.filter = 'blur(' + (w / NW * 0.42).toFixed(2) + 'px)';
      ctx.drawImage(off, 0, 0, NW, NH, 0, 0, w, h);
      ctx.filter = 'none';
      // Sterne, langsam atmend
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      for (const s of stars) {
        const tw = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * (6.28 / s.p) + s.o));
        ctx.globalAlpha = 0.75 * tw;
        ctx.beginPath(); ctx.arc(s.x * w, s.y * h, s.r * (w / 900), 0, 6.2832); ctx.fillStyle = '#eaf2ff'; ctx.fill();
      }
      ctx.restore();
    }

    size(); raf = requestAnimationFrame(frame);
    const vis = () => { if (document.hidden) { stop = true; cancelAnimationFrame(raf); } else if (stop) { stop = false; last = 0; raf = requestAnimationFrame(frame); } };
    document.addEventListener('visibilitychange', vis);
    addEventListener('resize', size);
    return function () { stop = true; cancelAnimationFrame(raf); document.removeEventListener('visibilitychange', vis); removeEventListener('resize', size); };
  };
})();
