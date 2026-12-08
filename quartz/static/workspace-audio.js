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
  };
  const profiles = {
    vga: ["square", 2100, .045], edit: ["square", 1400, .045],
    cga: ["square", 4500, .035], green: ["triangle", 2600, .065],
    amber: ["triangle", 1100, .065], chicago: ["triangle", 4000, .065],
    aero: ["sine", 4500, .075],
  };
  let context, output, serial = 0, errorUntil = 0, suppressedUntil = 0;
  let active = [];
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
    const duration = notes.reduce((sum, note) => sum + note[1], 0) + (notes.length - 1) * 20;
    if (event === "error") errorUntil = Date.now() + duration;
    const schedule = () => {
      if (!enabled || id !== serial || context.state !== "running" || document.hidden) return;
      const [wave, cutoff, level] = profiles[document.documentElement.dataset.workspaceTheme] || profiles.vga;
      let start = context.currentTime + .005;
      for (const [frequency, ms] of notes) {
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
  function navigate(url, event) {
    suppressWindows();
    const duration = play(event);
    if (typeof window.spaNavigate === "function") window.spaNavigate(new URL(url, location.href));
    else if (duration) setTimeout(() => location.assign(url), duration + 15);
    else location.assign(url);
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
  window.workspaceAudio = { play, toggle, syncControls, suppressWindows, windowEffect, navigate, report };
})();
