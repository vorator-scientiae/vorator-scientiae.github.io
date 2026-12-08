/* Original, synthesized interface effects. No audio files or network requests. */
(() => {
  if (window.workspaceAudio) return;
  const key = "workspace-audio:v1";
  let enabled = false;
  try { enabled = localStorage.getItem(key) === "on"; } catch {}
  const sequences = {
    home: [[880, 70], [440, 70]],
    open: [[880, 80]],
    close: [[440, 80]],
    tab: [[660, 60]],
    random: [[440, 70], [880, 70]],
    error: [[330, 65], [330, 65], [330, 70]],
    "content-updated": [[523.25, 100], [659.25, 100], [783.99, 130], [1046.5, 180]],
  };
  const profiles = {
    vga: ["square", 2100, .045], edit: ["square", 1400, .045],
    cga: ["square", 4500, .035], green: ["triangle", 2600, .065],
    amber: ["triangle", 1100, .065],
    // Chicago and Aero use sampled virtual instruments instead of basic oscillators.
  };
  let context, output, serial = 0, errorUntil = 0, suppressedUntil = 0;
  let active = [];
  let aeroSample, chicagoSample;
  function makeChicagoSample(context) {
    // Original 1990s-style electric piano / mallet PCM instrument.
    // Bright hammer transient, warm sustained body, detuned tine and dry release.
    const rate = 22050, length = Math.ceil(rate * .44), root = 660;
    const buffer = context.createBuffer(1, length, rate);
    const data = buffer.getChannelData(0);
    const tau = 2 * Math.PI;
    let peak = 0, filtered = 0, seed = 19395, prevNoise = 0;
    const lowpass = 1 - Math.exp(-tau * 4500 / rate);
    for (let i = 0; i < length; i++) {
      const t = i / rate, phase = tau * root * t;
      const attack = 1 - Math.exp(-t / .0016);
      const index = .43 + 2.45 * Math.exp(-t / .044);
      const body = .68 * Math.exp(-t / .19) *
        Math.sin(phase + index * Math.sin(phase * 2));
      const tine = .27 * Math.exp(-t / .11) *
        Math.sin(phase * 1.006 + .9 * Math.exp(-t / .052) * Math.sin(phase * 3.01));
      const octave = .18 * Math.exp(-t / .07) * Math.sin(phase * 2);
      const hammer = .13 * Math.exp(-t / .018) * Math.sin(phase * 3.76);
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const noise = seed / 2147483648 - 1;
      const click = .04 * (noise - prevNoise) * Math.exp(-t / .006);
      prevNoise = noise;
      const fade = Math.min(1, (length - 1 - i) / (rate * .025));
      filtered += lowpass * (attack * (body + tine + octave + hammer + click) - filtered);
      data[i] = filtered * fade;
      peak = Math.max(peak, Math.abs(data[i]));
    }
    if (peak > 0) {
      for (let i = 0; i < length; i++) {
        data[i] = Math.round(data[i] * .86 / peak * 2047) / 2047;
      }
    }
    return buffer;
  }
  function playChicagoNote(frequency, ms, start, event) {
    chicagoSample ||= makeChicagoSample(context);
    const source = context.createBufferSource(), envelope = context.createGain();
    const ratio = frequency / 660;
    source.buffer = chicagoSample;
    source.playbackRate.value = ratio;
    const tail = event === "error" ? .022 : .115;
    const duration = Math.min(chicagoSample.duration / ratio, ms / 1000 + tail);
    const end = start + duration;
    const level = event === "error" ? .12 : .15;
    envelope.gain.setValueAtTime(0, start);
    envelope.gain.linearRampToValueAtTime(level, start + .002);
    envelope.gain.setValueAtTime(level, end - tail);
    envelope.gain.linearRampToValueAtTime(0, end);
    source.connect(envelope).connect(output);
    active.push(source);
    source.onended = () => {
      active = active.filter(node => node !== source);
      source.disconnect(); envelope.disconnect();
    };
    source.start(start); source.stop(end + .002);
  }
  function makeAeroSample(context) {
    // Original virtual instrument: resonant glass modes, a short FM water
    // droplet and baked stereo early reflections. Root pitch is 660 Hz.
    const rate = context.sampleRate;
    const length = Math.ceil(rate * .46);
    const buffer = context.createBuffer(2, length, rate);
    const dry = new Float32Array(length);
    const modes = [
      [1, .63, .115], [2.01, .23, .065], [2.76, .13, .045],
      [4.08, .085, .027], [5.43, .035, .018],
    ];
    const tau = 2 * Math.PI, root = 660;
    const usableModes = modes.filter(([ratio]) => ratio * root * 880 / 660 < rate * .45);
    for (let i = 0; i < length; i++) {
      const t = i / rate;
      const strike = 1 - Math.exp(-t / .0035);
      let glass = 0;
      for (const [ratio, level, decay] of usableModes) {
        const shimmer = .16 * Math.exp(-t / .045) * Math.sin(tau * root * .48 * t);
        glass += level * Math.exp(-t / decay) * Math.sin(tau * root * ratio * t + shimmer);
      }
      const phase = tau * root * (1.45 * t - .55 * .021 * (1 - Math.exp(-t / .021)));
      const water = .18 * (1 - Math.exp(-t / .005)) * Math.exp(-t / .024)
        * Math.sin(phase + .75 * Math.exp(-t / .017) * Math.sin(phase * 2.13));
      dry[i] = strike * glass + water;
    }
    const taps = [
      [[.019, .13], [.043, .085], [.072, .065], [.106, .035], [.143, .024], [.191, .014]],
      [[.026, .13], [.037, .09], [.083, .06], [.119, .038], [.158, .022], [.205, .014]],
    ];
    let peak = 0;
    for (let channel = 0; channel < 2; channel++) {
      const data = buffer.getChannelData(channel);
      const reflections = taps[channel].map(([delay, gain]) => [Math.round(rate * delay), gain]);
      for (let i = 0; i < length; i++) {
        let value = dry[i] * .84;
        for (const [delay, gain] of reflections) {
          if (i >= delay) value += dry[i - delay] * gain;
        }
        const fade = Math.min(1, (length - 1 - i) / (rate * .025));
        data[i] = value * fade;
        peak = Math.max(peak, Math.abs(data[i]));
      }
    }
    if (peak > 0) {
      for (let channel = 0; channel < 2; channel++) {
        const data = buffer.getChannelData(channel);
        for (let i = 0; i < length; i++) data[i] *= .88 / peak;
      }
    }
    return buffer;
  }
  function playAeroNote(frequency, ms, start, event) {
    aeroSample ||= makeAeroSample(context);
    const source = context.createBufferSource(), envelope = context.createGain();
    const ratio = frequency / 660;
    source.buffer = aeroSample;
    source.playbackRate.value = ratio;
    const tail = event === "error" ? .045 : .12;
    const duration = Math.min(aeroSample.duration / ratio, ms / 1000 + tail);
    const end = start + duration;
    const level = event === "error" ? .105 : .12;
    envelope.gain.setValueAtTime(0, start);
    envelope.gain.linearRampToValueAtTime(level, start + .004);
    envelope.gain.setValueAtTime(level, end - tail);
    envelope.gain.linearRampToValueAtTime(0, end);
    source.connect(envelope).connect(output);
    active.push(source);
    source.onended = () => {
      active = active.filter(node => node !== source);
      source.disconnect(); envelope.disconnect();
    };
    source.start(start); source.stop(end + .002);
  }
  let previousRoute = location.pathname + location.search;
  let explicitRoute = null;
  function stop() {
    serial++;
    for (const oscillator of active) {
      try { oscillator.stop(); } catch {}
    }
    active = [];
  }
  function unlock() {
    if (!enabled) return;
    try {
      if (!context) {
        const Audio = window.AudioContext || window.webkitAudioContext;
        if (!Audio) return;
        context = new Audio();
        output = context.createGain();
        output.gain.value = .65;
        output.connect(context.destination);
      }
      if (context.state === "suspended") context.resume().catch(() => {});
    } catch {}
  }
  function play(event) {
    const notes = sequences[event];
    if (!enabled || !notes || document.hidden) return 0;
    if (!context && navigator.userActivation?.hasBeenActive === false) return 0;
    if (event !== "error" && Date.now() < errorUntil) return 0;
    unlock();
    if (!context || !output) return 0;
    stop();
    const id = serial;
    const theme = document.documentElement.dataset.workspaceTheme;
    const aero = theme === "aero", chicago = theme === "chicago";
    const duration = notes.reduce((sum, note) => sum + note[1], 0) + (notes.length - 1) * 20
      + (aero ? (event === "error" ? 45 : 120) : chicago ? (event === "error" ? 22 : 115) : 0)
      + (chicago && event !== "error" ? (notes.length - 1) * 55 : 0);
    if (event === "error") errorUntil = Date.now() + duration;
    const schedule = () => {
      if (!enabled || id !== serial || context.state !== "running" || document.hidden) return;
      const [wave, cutoff, level] = profiles[theme] || profiles.vga;
      let start = context.currentTime + .005;
      for (const [frequency, ms] of notes) {
        if (aero || chicago) {
          if (aero) playAeroNote(frequency, ms, start, event);
          else playChicagoNote(frequency, ms, start, event);
          start += ms / 1000 + (chicago && event !== "error" ? .075 : .02);
          continue;
        }
        const oscillator = context.createOscillator(), envelope = context.createGain(), filter = context.createBiquadFilter();
        oscillator.type = wave;
        oscillator.frequency.value = frequency;
        filter.type = "lowpass";
        filter.frequency.value = cutoff;
        filter.Q.value = .1;
        const end = start + ms / 1000;
        envelope.gain.setValueAtTime(0, start);
        envelope.gain.linearRampToValueAtTime(level, start + .006);
        envelope.gain.setValueAtTime(level, end - .012);
        envelope.gain.linearRampToValueAtTime(0, end);
        oscillator.connect(filter).connect(envelope).connect(output);
        active.push(oscillator);
        oscillator.onended = () => {
          active = active.filter(node => node !== oscillator);
          oscillator.disconnect(); filter.disconnect(); envelope.disconnect();
        };
        oscillator.start(start); oscillator.stop(end + .002);
        start = end + .02;
      }
    };
    const safeSchedule = () => { try { schedule(); } catch { stop(); } };
    if (context.state === "running") safeSchedule();
    else context.resume().then(safeSchedule).catch(() => {});
    return duration;
  }
  function syncControls() {
    document.querySelectorAll('[data-workspace-action="audio"]').forEach(button => {
      const label = enabled ? "♫ Sonido: ON" : "♫ Sonido: OFF";
      if (button.textContent !== label) button.textContent = label;
      button.setAttribute("aria-pressed", String(enabled));
      button.setAttribute("aria-label", enabled ? "Desactivar sonidos de interfaz" : "Activar sonidos de interfaz");
    });
  }
  function toggle() {
    enabled = !enabled;
    try { localStorage.setItem(key, enabled ? "on" : "off"); } catch {}
    if (enabled) play("open");
    else { stop(); errorUntil = suppressedUntil = 0; }
    syncControls();
  }
  function suppressWindows(ms = 300) { suppressedUntil = Date.now() + ms; }
  function windowEffect(event) {
    if (Date.now() >= suppressedUntil) play(event);
  }
  function routeChanged() {
    const route = location.pathname + location.search;
    if (route === previousRoute) return;
    previousRoute = route;
    const special = explicitRoute && Date.now() <= explicitRoute.until;
    explicitRoute = null;
    suppressWindows();
    // The error page owns its own effect; F1 and F7 already played theirs.
    if (!special && !document.querySelector(".bsod-404")) play("tab");
  }
  function navigate(url, event) {
    const target = new URL(url, location.href);
    const changed = target.pathname + target.search !== previousRoute;
    explicitRoute = changed ? { until: Date.now() + 15000 } : null;
    suppressWindows();
    const duration = play(event);
    if (typeof window.spaNavigate === "function") {
      const token = explicitRoute;
      Promise.resolve(window.spaNavigate(target)).finally(() => {
        if (explicitRoute === token) explicitRoute = null;
      });
    } else if (duration) setTimeout(() => location.assign(target), duration + 15);
    else location.assign(target);
  }
  function report(message) {
    suppressWindows();
    const duration = play("error");
    if (duration) setTimeout(() => alert(message), duration + 15);
    else alert(message);
  }
  // Resume only from genuine user interaction; browsers may block autoplay.
  document.addEventListener("pointerdown", unlock, { capture: true, passive: true });
  document.addEventListener("keydown", unlock, true);
  document.addEventListener("visibilitychange", () => { if (document.hidden) stop(); });
  document.addEventListener("prenav", () => suppressWindows());
  document.addEventListener("nav", routeChanged);
  window.workspaceAudio = { play, toggle, unlock, syncControls, suppressWindows, windowEffect, navigate, report, get enabled() { return enabled; }, revision: "update-1" };
})();
