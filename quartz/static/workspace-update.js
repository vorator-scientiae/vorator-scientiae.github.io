/* Check the deployed build, not GitHub commits. One manager per document. */
(() => {
  if (window.__workspaceUpdate) return;
  window.__workspaceUpdate = true;
  const version = document.querySelector('meta[name="workspace-version"]')?.content;
  const script = document.currentScript;
  if (!version || !script) return;
  const endpoint = new URL("version.json", script.src);
  const key = "workspace-update:v1";
  const interval = 60000;
  let checking = false, reloading = false, notice, noticeTimer;
  function read() {
    try { return JSON.parse(sessionStorage.getItem(key) || "null"); } catch { return null; }
  }
  function save(value) {
    try {
      sessionStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch { return false; }
  }
  function clear() {
    try { sessionStorage.removeItem(key); } catch {}
  }
  function show() {
    if (notice) return;
    notice = document.createElement("aside");
    notice.className = "workspace-update-notice";
    notice.setAttribute("role", "status");
    notice.setAttribute("aria-live", "polite");
    const title = document.createElement("div");
    title.className = "workspace-update-title";
    title.textContent = "Actualización del sistema";
    const message = document.createElement("div");
    message.className = "workspace-update-message";
    message.textContent = "Se han actualizado los contenidos";
    const progress = document.createElement("div");
    progress.className = "workspace-update-progress";
    progress.setAttribute("aria-hidden", "true");
    notice.append(title, message, progress);
    document.body.append(notice);
    noticeTimer = setTimeout(() => {
      notice.remove();
      notice = null;
    }, 10000);
  }
  // Quartz morphs the body during SPA navigation; keep an active notice visible.
  document.addEventListener("nav", () => {
    if (notice && !notice.isConnected) document.body.append(notice);
  });
  const pending = read();
  if (pending && pending.from !== version && pending.url === location.href) {
    clear();
    const ready = () => {
      requestAnimationFrame(() => {
        window.scrollTo({ top: pending.y || 0, left: pending.x || 0, behavior: "instant" });
        show();
        // If autoplay permitted no sound in the old document, try once here.
        if (!pending.played) window.workspaceAudio?.play("content-updated");
      });
    };
    if (document.readyState === "complete") ready();
    else window.addEventListener("load", ready, { once: true });
  }
  async function check() {
    if (checking || reloading || document.hidden) return;
    checking = true;
    try {
      const url = new URL(endpoint);
      url.searchParams.set("_", String(Date.now()));
      const response = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(10000) });
      if (!response.ok) return;
      const next = (await response.json()).version;
      if (typeof next !== "string" || !/^[a-f0-9]{40}$/i.test(next) || next === version || document.hidden) return;
      const previous = read();
      // CDN propagation can briefly return old HTML. Never enter a reload loop.
      const attempts = previous?.from === version && previous?.to === next ? previous.attempts || 0 : 0;
      if (attempts >= 3 && Date.now() - previous.at < 300000) return;
      const state = {
        from: version, to: next, url: location.href,
        x: window.scrollX, y: window.scrollY, at: Date.now(),
        attempts: attempts >= 3 ? 1 : attempts + 1, played: false,
      };
      if (!save(state)) return; // Cannot safely carry the notice or retry guard.
      reloading = true;
      // Play before navigating: a new document can lose its autoplay permission.
      const duration = window.workspaceAudio?.play("content-updated") || 0;
      state.played = duration > 0;
      save(state);
      if (duration) await new Promise(resolve => setTimeout(resolve, duration + 30));
      // Do not reload a different route if the reader navigated during the chime.
      if (location.href !== state.url || document.hidden) {
        clear();
        reloading = false;
        return;
      }
      state.x = window.scrollX;
      state.y = window.scrollY;
      save(state);
      location.reload();
    } catch {
      reloading = false;
      // Offline, blocked request, or invalid manifest: keep reading uninterrupted.
    } finally { checking = false; }
  }
  setInterval(check, interval);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) check(); });
  window.addEventListener("online", check);
  check();
})();
