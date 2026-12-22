/* Echo · Hintergrundszene (22.12.2026)
   Ein gerechneter Nachthimmel hinter der ganzen App: Nebelschwaden, Sterne in drei Tiefen,
   zwei Polarlicht-Bänder und gelegentlich eine Sternschnuppe. Keine Bilddatei, alles Canvas.

   Kosten: Der teure Teil — das Rauschen für die Nebel — wird EINMAL beim Start in zwei kleine
   Offscreen-Flächen (je 256×160) gerechnet und danach nur noch verschoben, skaliert und in der
   Deckkraft moduliert. Pro Bild bleiben damit ein paar Zeichenbefehle und die Sterne übrig.
   Standard sind 24 fps; bei verborgener Seite läuft nichts.

   window.initEchoBg(canvas, opt) gibt eine Funktion zum Stoppen zurück.
   opt: { fps, speed, intensity (0–1), warm (0–1 Goldanteil) } */
(function () {
  /* ---------- Perlin-Rauschen ---------- */
  const P = new Uint8Array(512);
  (function seed() {
    const r = []; for (let i = 0; i < 256; i++) r.push(i);
    let s = 20261222; for (let i = 255; i > 0; i--) { s = (s * 1103515245 + 12345) & 0x7fffffff; const j = s % (i + 1); const t = r[i]; r[i] = r[j]; r[j] = t; }
    for (let i = 0; i < 512; i++) P[i] = r[i & 255];
  })();
  const fade = t => t * t * t * (t * (t * 6 - 15) + 10);
  const lerp = (a, b, t) => a + (b - a) * t;
  const grad = (h, x, y) => { const u = (h & 1) ? x : y, v = (h & 2) ? x : y; return ((h & 4) ? -u : u) + ((h & 8) ? -v : v) * 0.5; };
  function noise(x, y) {
    const X = Math.floor(x) & 255, Y = Math.floor(y) & 255;
    x -= Math.floor(x); y -= Math.floor(y);
    const u = fade(x), v = fade(y), A = P[X] + Y, B = P[X + 1] + Y;
    return lerp(lerp(grad(P[A], x, y), grad(P[B], x - 1, y), u),
      lerp(grad(P[A + 1], x, y - 1), grad(P[B + 1], x - 1, y - 1), u), v);
  }
  function fbm(x, y, oct) {
    let s = 0, a = 0.5, f = 1;
    for (let i = 0; i < (oct || 5); i++) { s += a * noise(x * f, y * f); f *= 2.07; a *= 0.5; }
    return s;
  }

  /* Eine Nebelschicht: Rauschen in Alpha, Farbe fest. Wird einmal gerechnet. */
  function nebula(w, h, rgb, scale, off, gain) {
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    const ctx = cv.getContext('2d'), img = ctx.createImageData(w, h), d = img.data;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const n = fbm(x / w * scale + off, y / h * scale * 0.62 + off * 1.7, 5);
        /* Ridged: Kanten betonen, damit Schwaden statt Watte entstehen */
        let v = 1 - Math.abs(n * 2.1);
        v = Math.pow(Math.max(0, v), 2.6) * gain;
        /* Hülle: an allen vier Rändern auf 0, damit die Kachel unsichtbar bleibt */
        const fx = Math.sin(Math.PI * (x + .5) / w), fy = Math.sin(Math.PI * (y + .5) / h);
        v *= Math.pow(fx, .7) * Math.pow(fy, .9);
        const i = (y * w + x) * 4;
        d[i] = rgb[0]; d[i + 1] = rgb[1]; d[i + 2] = rgb[2];
        d[i + 3] = Math.min(255, v * 255) | 0;
      }
    }
    ctx.putImageData(img, 0, 0);
    return cv;
  }

  window.initEchoBg = function (cv, opt) {
    opt = opt || {};
    const fps = opt.fps || 24, speed = opt.speed == null ? 1 : opt.speed;
    const inten = opt.intensity == null ? 1 : opt.intensity;
    const warm = opt.warm == null ? .45 : opt.warm;
    const ctx = cv.getContext('2d');
    if (!ctx) return () => {};

    const NW = 256, NH = 160;
    /* drei Schwaden in verschiedenen Farben und Maßstäben */
    const layers = [
      { cv: nebula(NW, NH, [26, 140, 125], 2.2, 0.0, 1.0), sp: 0.010, sc: 1.7, a: .62, y: -.10, h: .78 },
      { cv: nebula(NW, NH, [120, 90, 190], 3.1, 11.3, 0.85), sp: -0.016, sc: 1.3, a: .34, y: .20, h: .72 },
      { cv: nebula(NW, NH, [230, 170, 70], 4.4, 27.9, 0.7), sp: 0.022, sc: 1.1, a: .24 * (.4 + warm), y: .04, h: .55 },
      { cv: nebula(NW, NH, [40, 120, 160], 2.7, 43.1, 0.9), sp: -0.008, sc: 2.0, a: .30, y: .48, h: .80 },
    ];

    let W = 0, H = 0, dpr = 1, stars = [], ribbons = [], shoot = null, nextShoot = 6;
    function size() {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = cv.clientWidth || window.innerWidth; H = cv.clientHeight || window.innerHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      /* Sterne neu verteilen: drei Tiefen, kleine stehen still, große driften schneller */
      const n = Math.round(Math.min(340, (W * H) / 2600));
      stars = [];
      for (let i = 0; i < n; i++) {
        const dep = i % 3;
        stars.push({
          x: Math.random() * W, y: Math.pow(Math.random(), 1.5) * H * .92,
          r: (dep === 0 ? .6 : dep === 1 ? 1 : 1.5) * (.7 + Math.random() * .7),
          a: .25 + Math.random() * .6, ph: Math.random() * 6.28, tw: .4 + Math.random() * 1.6, dep,
        });
      }
      /* zwei Polarlicht-Bänder im oberen Drittel */
      ribbons = [
        { y: .20, amp: .055, len: 1.9, hue: 'rgba(61,194,173,', a: .30, sp: .07, w: 46 },
        { y: .30, amp: .040, len: 2.7, hue: 'rgba(229,184,76,', a: .16 * (.5 + warm), sp: -.05, w: 30 },
      ];
    }

    function band(t, r) {
      /* Ein Band als weicher Streifen, dessen Mittellinie von Rauschen verformt wird */
      const steps = Math.max(14, Math.round(W / 28));
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const x = i / steps, px = x * W;
        const y = (r.y + Math.sin(x * r.len * 6.28 + t * r.sp * 6.28) * r.amp
          + fbm(x * 2.2 + t * r.sp * .6, t * .05, 3) * .05) * H;
        i ? ctx.lineTo(px, y) : ctx.moveTo(px, y);
      }
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, r.hue + '0)');
      g.addColorStop(Math.min(.98, r.y + .02), r.hue + (r.a * inten).toFixed(3) + ')');
      g.addColorStop(Math.min(1, r.y + .34), r.hue + '0)');
      ctx.strokeStyle = g; ctx.lineWidth = r.w; ctx.lineCap = 'round';
      ctx.filter = 'blur(' + Math.round(r.w * .55) + 'px)';
      ctx.stroke();
      ctx.filter = 'none';
    }

    function draw(t) {
      /* Grundhimmel: oben ein Hauch Farbe, unten tiefes Schwarzgrün */
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, '#071316');
      sky.addColorStop(.42, '#060C0E');
      sky.addColorStop(1, '#04080A');
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);

      /* Nebel: dieselbe Fläche zweimal versetzt, damit kein Rand sichtbar wird */
      ctx.globalCompositeOperation = 'lighter';
      for (const L of layers) {
        const dh = H * L.h, dw = Math.max(W * L.sc, dh * (NW / NH));
        const dx = -((t * L.sp * W * .5) % dw), dy = L.y * H;
        ctx.globalAlpha = L.a * inten * (.82 + .18 * Math.sin(t * .09 + L.sp * 20));
        ctx.drawImage(L.cv, dx, dy, dw, dh);
        ctx.drawImage(L.cv, dx + dw - 1, dy, dw, dh);
      }
      ctx.globalAlpha = 1;

      /* Tiefe: nach unten hin ausdunkeln, damit der Inhalt ruhig liegt */
      ctx.globalCompositeOperation = 'source-over';
      const dark = ctx.createLinearGradient(0, H * .34, 0, H);
      dark.addColorStop(0, 'rgba(4,8,10,0)');
      dark.addColorStop(1, 'rgba(4,8,10,.82)');
      ctx.fillStyle = dark; ctx.fillRect(0, H * .34, W, H * .66);

      /* Polarlicht */
      ctx.globalCompositeOperation = 'lighter';
      for (const r of ribbons) band(t, r);

      /* Sterne: funkeln, tiefere Schichten driften leicht */
      for (const s of stars) {
        const tw = .55 + .45 * Math.sin(t * s.tw + s.ph);
        const x = s.x + Math.sin(t * .02 + s.ph) * s.dep * 2.2;
        ctx.globalAlpha = Math.min(1, s.a * tw * inten);
        ctx.fillStyle = s.dep === 2 ? '#DFF3EE' : '#FFFFFF';
        ctx.beginPath(); ctx.arc(x, s.y, s.r, 0, 6.2832); ctx.fill();
        if (s.dep === 2 && tw > .92) { /* die hellsten bekommen kurz einen Hof */
          ctx.globalAlpha = (tw - .92) * 2.2 * inten;
          ctx.beginPath(); ctx.arc(x, s.y, s.r * 3.4, 0, 6.2832); ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      /* Sternschnuppe: selten, kurz, immer von oben rechts nach unten links */
      if (!shoot && t > nextShoot) {
        shoot = { x: W * (.45 + Math.random() * .7), y: H * (.02 + Math.random() * .22), v: 1 + Math.random() * .7, life: 0 };
      }
      if (shoot) {
        shoot.life += 1 / fps;
        const len = 120 + shoot.v * 90, p = shoot.life / .9;
        const x = shoot.x - p * len * 1.8, y = shoot.y + p * len * .75;
        const g = ctx.createLinearGradient(x, y, x + len * .9, y - len * .38);
        g.addColorStop(0, 'rgba(255,255,255,0)');
        g.addColorStop(1, 'rgba(226,246,240,' + (Math.max(0, 1 - p) * .85 * inten).toFixed(3) + ')');
        ctx.strokeStyle = g; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + len * .9, y - len * .38); ctx.stroke();
        if (p >= 1) { shoot = null; nextShoot = t + 14 + Math.random() * 26; }
      }
      ctx.globalCompositeOperation = 'source-over';
    }

    let raf = 0, last = 0, t0 = performance.now(), stopped = false;
    function loop(now) {
      if (stopped) return;
      raf = requestAnimationFrame(loop);
      if (document.hidden) return;
      if (now - last < 1000 / fps) return;
      last = now;
      draw((now - t0) / 1000 * speed);
    }
    const onResize = () => { size(); };
    size(); nextShoot = 5;
    raf = requestAnimationFrame(loop);
    addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', () => { last = 0; });

    return function stop() {
      stopped = true; cancelAnimationFrame(raf);
      removeEventListener('resize', onResize);
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height);
    };
  };
})();
