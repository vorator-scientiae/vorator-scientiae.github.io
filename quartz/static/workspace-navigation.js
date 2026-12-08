/* Bridge jardín digital shortcuts to the native Quartz graph, without reimplementing its renderer. */
(() => {
  if (window.__workspaceNavigation) return;
  window.__workspaceNavigation = true;
  const audio = () => window.workspaceAudio;
  const icon = () => document.querySelector(".graph .global-graph-icon");
  function toggle() {
    const control = icon();
    if (!control) {
      // The 404 layout intentionally has no graph. Return to the home page.
      location.href = (document.body.dataset.basepath || "") + "/";
      return;
    }
    control.click();
  }
  function closeWorkspace() { window.workspaceTools?.close(); }
  function toggleSearch() {
    closeWorkspace();
    const button = document.querySelector(".search .search-button");
    if (!button) return;
    if (document.querySelector(".global-graph-outer.active")) toggle();
    const active = document.querySelector(".search-container.active");
    // Open using the native Search button; close using the native backdrop
    // click handler (verified against search v1.1.5 / utils v1.3.1).
    if (active) active.click(); else button.click();
  }
  function toggleGraph() {
    closeWorkspace();
    if (document.querySelector(".search-container.active")) toggleSearch();
    toggle(); sync();
  }
  function sync() {
    const active = document.querySelector(".global-graph-outer.active");
    document.querySelectorAll('[data-workspace-action="graph"][aria-expanded]').forEach(b=>b.setAttribute("aria-expanded",String(!!active)));
    if (active && !active.querySelector(".workspace-native-graph-close")) {
      const button = document.createElement("button");
      button.type="button"; button.className="workspace-native-graph-close";
      button.dataset.workspaceAction="native-graph"; button.textContent="Cerrar [Esc]";
      button.setAttribute("aria-label","Cerrar grafo global");
      const customize = document.createElement("button");
      customize.type="button"; customize.className="workspace-graph-customize"; customize.dataset.workspaceAction="graph"; customize.textContent="Personalizar grafo";
      active.append(button,customize);
    }
  }
  // Capture before the native outside-click listener. Otherwise opening via
  // a jardín digital menu button immediately closes the freshly opened native overlay.
  document.addEventListener("click", e=>{
    const action = e.target.closest?.('[data-workspace-action]');
    if (!action) {
      const home = e.target.closest?.('a[data-workspace-key="F1"], a.workspace-brand, a#bsod-home');
      if (home && e.button === 0 && !e.ctrlKey && !e.metaKey && !e.altKey && !e.shiftKey && audio()) {
        e.preventDefault(); e.stopImmediatePropagation();
        closeWorkspace();
        audio().navigate(home.href, "home");
        return;
      }
      const tab = e.target.closest?.('[role="tab"]');
      if (tab && tab.getAttribute("aria-selected") !== "true" && !tab.disabled) audio()?.play("tab");
      return;
    }
    e.preventDefault(); e.stopImmediatePropagation();
    dispatch(action.dataset.workspaceAction);
  },true);
  let loading;
  function dispatch(action) {
    if(action==="audio"){audio()?.toggle();return;}
    if(action==="search"){toggleSearch();return;}
    if(action==="native-graph"){toggleGraph();return;}
    if(action==="reload"){location.reload();return;}
    if(action==="editor"){
      let path;
      try{path=JSON.parse(document.body.dataset.workspace||"{}").path}catch{}
      if(typeof path!=="string"||!/\.md$/i.test(path)||path.includes("\\")||!path.split("/").every(x=>x&&x!=="."&&x!=="..")){
        if(audio()) audio().report("Esta página no corresponde a una nota Markdown pública editable.");
        else alert("Esta página no corresponde a una nota Markdown pública editable.");
        return;
      }
      const url="https://github.com/vorator-scientiae/vorator-scientiae.github.io/edit/v5/content/"+path.split("/").map(encodeURIComponent).join("/");
      audio()?.play("open");
      window.open(url,"_blank","noopener,noreferrer");
      return;
    }
    if(!["links","random","themes","graph"].includes(action))return;
    const url = new URL("workspace-workspace.js?v=chicago-2", window.quartzStaticUrl || new URL((document.body.dataset.basepath||"")+"/static/",location.href));
    loading ||= import(url.href).catch(error=>{loading=null;throw error;});
    loading.then(module=>module.open(action,()=>{
      if(action==="random") audio()?.suppressWindows();
      if(document.querySelector(".search-container.active")) document.querySelector(".search-container.active").click();
      if(document.querySelector(".global-graph-outer.active")) toggle();
    })).catch(()=>{
      const message="No se pudo cargar la herramienta. Recarga la página e inténtalo de nuevo.";
      if(audio()) audio().report(message); else alert(message);
    });
  }
  window.addEventListener("keydown",e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
    const key = /^F[1-9]$/.test(e.key) ? e.key : e.code;
    if(key==="F9" && !document.querySelector(".bsod-404")){
      e.preventDefault(); e.stopImmediatePropagation();
      if(e.repeat)return;
      const root=(document.body.dataset.basepath||"").replace(/\/$/,"");
      const target=new URL(root+"/__workspace-404-test__",location.origin);
      audio()?.unlock();
      audio()?.suppressWindows();
      if(typeof window.spaNavigate==="function") {
        // Fetch the real missing URL through Quartz so AudioContext survives.
        window.spaNavigate(target);
      } else if(audio()) audio().navigate(target,"error");
      else location.assign(target);
      return;
    }
    // A 404 fetched by the SPA may not execute its inline keyboard handler.
    if(document.querySelector(".bsod-404")){
      if(e.defaultPrevented||e.repeat||e.isComposing||e.target!==document.body&&e.target!==document.documentElement)return;
      if(["Tab","Shift","Control","Alt","Meta","CapsLock","NumLock","ScrollLock","AltGraph","Fn","ContextMenu"].includes(e.key)||/^F[0-9]+$/.test(e.key))return;
      const home=document.getElementById("bsod-home"), report=document.getElementById("bsod-issue");
      if(!home||!report)return;
      e.preventDefault();e.stopImmediatePropagation();
      if(e.key==="Enter")location.assign(report.href);
      else if(audio())audio().navigate(home.href,"home");
      else location.assign(home.href);
      return;
    }
    const action = {F2:"search",F3:"graph",F4:"editor",F6:"links",F7:"random",F8:"themes"}[key];
    if(action){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)dispatch(action);return;}
    // F5 remains the browser\u0027s native reload, including Ctrl+F5.
    if(key==="F1"&&!document.querySelector(".global-graph-outer.active, .search-container.active")){
      closeWorkspace();
      const c=document.querySelector('.workspace-bottom [data-workspace-key="F1"]');if(c){e.preventDefault();c.click();}
    }
  },true);
  const observer = new MutationObserver(sync);
  // Compare actual visible windows, not clicks: this covers Esc, backdrop, native
  // Quartz shortcuts and a tool being replaced by another without double tones.
  function visibleWindow() {
    const dialog = document.querySelector("dialog.workspace-tool[open]");
    if (dialog) return "dialog:" + (dialog.querySelector("h2")?.textContent || "");
    if (document.querySelector(".global-graph-outer.active")) return "graph";
    if (document.querySelector(".search-container.active")) return "search";
    return "";
  }
  let previousWindow = "", previous404 = false;
  function syncAudio() {
    const current = visibleWindow();
    if (current !== previousWindow) {
      audio()?.windowEffect(current ? (previousWindow ? "tab" : "open") : "close");
      previousWindow = current;
    }
    const errorPage = !!document.querySelector(".bsod-404");
    if (errorPage && !previous404) {
      audio()?.suppressWindows();
      audio()?.play("error");
    }
    if (errorPage) {
      // The script inside the fetched HTML may not run during DOM morphing.
      // Keep the 404 issue link pointing to the actual requested URL.
      for (const id of ["bsod-issue","bsod-issue-key"]) {
        const link=document.getElementById(id);
        if(!link)continue;
        const url=new URL(link.href);
        url.searchParams.set("title","Página no encontrada: "+location.pathname);
        url.searchParams.set("body","Página solicitada: "+location.origin+location.pathname+"\n\nMotivo por el que debería existir:\n");
        link.href=url.href;
      }
    }
    previous404 = errorPage;
    audio()?.syncControls();
  }
  const audioObserver = new MutationObserver(records => {
    const selector = "dialog.workspace-tool, .search-container, .global-graph-outer, .bsod-404";
    if(records.some(record => record.type === "attributes"
      ? record.target.matches?.(selector)
      : [...record.addedNodes, ...record.removedNodes].some(node =>
          node.nodeType === 1 && (node.matches(selector) || node.querySelector(selector))))) syncAudio();
  });
  const measureDock = () => {
    const dock = document.querySelector(".workspace-bottom > .workspace-keys");
    if(dock) document.documentElement.style.setProperty("--workspace-keys-height", Math.ceil(dock.getBoundingClientRect().height)+"px");
  };
  const dockObserver = typeof ResizeObserver === "function" ? new ResizeObserver(measureDock) : null;
  window.addEventListener("resize",measureDock);
  function watch(){
    observer.disconnect();
    audioObserver.disconnect();
    dockObserver?.disconnect();
    const dock = document.querySelector(".workspace-bottom > .workspace-keys");
    if(dock) dockObserver?.observe(dock);
    measureDock();
    document.querySelectorAll(".global-graph-outer").forEach(el=>observer.observe(el,{attributes:true,attributeFilter:["class"]}));
    sync();
    if(document.body) audioObserver.observe(document.body, {subtree:true, childList:true, attributes:true, attributeFilter:["class","open"]});
    syncAudio();
  }
  document.addEventListener("nav",watch);
  document.addEventListener("render",watch);
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",watch,{once:true});else watch();
})();
