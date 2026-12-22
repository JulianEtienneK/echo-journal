/* Echo · Stimmen (22.12.2026)

   Warum eigenes Stück: Die Seiten nahmen bisher die erste Stimme, die zur Sprache passte. Auf den
   meisten Geräten ist das die alte, formantsynthetische Systemstimme — daher der Roboterklang.
   Die neueren Stimmen heißen je nach System „Natural", „Neural", „Online", „Premium", „Enhanced"
   oder tragen den Namen des Herstellers (Google, Siri). Sie werden hier bevorzugt, und zwar nach
   Punkten statt nach Reihenfolge.

   Dazu zwei Dinge, die den Klang mehr ausmachen als die Stimme selbst:
   - Tempo: Lernsprache wird langsamer gesprochen, aber nicht so langsam, dass die Satzmelodie zerfällt.
     0.9 trägt noch, 0.6 klingt gezogen — deshalb ist „langsam" ein eigener Modus und nicht der Standard.
   - Satzzeichen: Ein Punkt am Ende erzeugt eine fallende Melodie, ein fehlender lässt den Satz hängen.
     Deshalb wird am Ende ein Punkt ergänzt, wenn keines da ist, und „…" entfernt.

   window.Voice.say(text, lang, opt) · Voice.list(lang) · Voice.pick(lang) · Voice.set(lang, name)
   Voice.mount(el, lang) hängt eine Auswahl mit Hörprobe in ein Element.
   lang: 'da', 'nl', 'es', 'de', 'en' oder vollständig wie 'da-DK'. */
(function () {
  const KEY = 'echo-voices';
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
  const write = v => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* gesperrt */ } };

  const FULL = { da: 'da-DK', nl: 'nl-NL', es: 'es-ES', de: 'de-DE', en: 'en-GB' };
  const short = l => String(l || '').slice(0, 2).toLowerCase();

  /* Hörproben für die Auswahl */
  const SAMPLE = {
    da: 'Hej, jeg hedder Julian. Toget kører klokken halv ni.',
    nl: 'Hallo, ik heet Julian. De trein vertrekt om half negen.',
    es: 'Hola, me llamo Julian. El tren sale a las ocho y media.',
    de: 'Hallo, ich heiße Julian.',
    en: 'Hello, my name is Julian.',
  };

  /* Punkte für Natürlichkeit. Höher ist besser. */
  function score(v, lang) {
    const n = (v.name || '').toLowerCase();
    let s = 0;
    if (short(v.lang) === short(lang)) s += 40;
    if (/natural|neural|premium|enhanced|wavenet|journey|studio/.test(n)) s += 30;
    if (/online/.test(n)) s += 14;            // Microsofts Cloud-Stimmen
    if (/google/.test(n)) s += 12;
    if (/siri/.test(n)) s += 10;
    if (v.localService === false) s += 8;     // Cloud-Stimmen klingen meist besser als lokale
    if (/compact|eloquence|espeak|novelty|karen|fred|albert|zarvox|whisper/.test(n)) s -= 40;
    if (/desktop/.test(n)) s -= 10;           // alte Microsoft-Desktop-Stimmen
    /* Landesvariante bevorzugen, wo es eine gibt */
    if ((v.lang || '').replace('_', '-').toLowerCase() === (FULL[short(lang)] || '').toLowerCase()) s += 6;
    return s;
  }

  const all = () => { try { return window.speechSynthesis ? speechSynthesis.getVoices() : []; } catch { return []; } };

  function list(lang) {
    const l = short(lang);
    return all().filter(v => short(v.lang) === l).map(v => ({ v, s: score(v, l) }))
      .sort((a, b) => b.s - a.s).map(x => x.v);
  }

  function pick(lang) {
    const l = short(lang), saved = read()[l];
    const cands = list(l);
    if (!cands.length) return null;
    if (saved) { const hit = cands.find(v => v.name === saved); if (hit) return hit; }
    return cands[0];
  }

  const set = (lang, name) => { const v = read(); v[short(lang)] = name; write(v); };

  function say(text, lang, opt) {
    opt = opt || {};
    if (!window.speechSynthesis || !text) return;
    try { speechSynthesis.cancel(); } catch { /* egal */ }
    let t = String(text).replace(/…/g, '').trim();
    if (!/[.!?]$/.test(t)) t += '.';          // sonst bleibt die Satzmelodie oben hängen
    const u = new SpeechSynthesisUtterance(t);
    const l = short(lang);
    u.lang = FULL[l] || lang || 'de-DE';
    const v = pick(l); if (v) { u.voice = v; u.lang = v.lang; }
    u.rate = opt.slow ? 0.68 : (opt.rate || 0.9);
    u.pitch = opt.pitch || 1;
    u.volume = opt.volume == null ? 1 : opt.volume;
    speechSynthesis.speak(u);
    return u;
  }

  /* Auswahl mit Hörprobe; schreibt die Wahl in echo-voices und meldet sie über onchange */
  function mount(el, lang, onchange) {
    if (!el) return;
    const l = short(lang);
    const draw = () => {
      const cands = list(l), cur = pick(l);
      if (!cands.length) { el.innerHTML = '<span class="small mute">Für diese Sprache ist auf dem Gerät keine Stimme installiert.</span>'; return; }
      el.innerHTML = `<label class="small mute" style="display:block;margin-bottom:4px">Stimme</label>
        <div class="row" style="gap:8px;flex-wrap:wrap">
          <select id="vsel" class="btn sec" style="font-weight:400;max-width:230px">
            ${cands.map(v => `<option value="${v.name.replace(/"/g, '&quot;')}" ${cur && v.name === cur.name ? 'selected' : ''}>${v.name}${v.localService === false ? ' · online' : ''}</option>`).join('')}
          </select>
          <button class="btn sm sec" id="vtest">🔊 Hörprobe</button>
          <button class="btn sm sec" id="vslow">🐢 langsam</button>
        </div>
        <p class="small mute" style="margin-top:6px">Stimmen mit „Natural", „Neural" oder „Online" im Namen klingen deutlich menschlicher. Fehlen sie, lassen sie sich in den Systemeinstellungen nachinstallieren.</p>`;
      el.querySelector('#vsel').onchange = e => { set(l, e.target.value); say(SAMPLE[l] || 'Hallo.', l); if (onchange) onchange(e.target.value); };
      el.querySelector('#vtest').onclick = () => say(SAMPLE[l] || 'Hallo.', l);
      el.querySelector('#vslow').onclick = () => say(SAMPLE[l] || 'Hallo.', l, { slow: true });
    };
    draw();
    if (window.speechSynthesis) speechSynthesis.onvoiceschanged = draw;   // Chrome lädt die Liste nach
  }

  window.Voice = { say, list, pick, set, mount, score, SAMPLE };
})();
