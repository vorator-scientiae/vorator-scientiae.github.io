/* Bridge jardín digital shortcuts to the native Quartz graph, without reimplementing its renderer. */
(() => {
  if (window.__workspaceNavigation) return;
  window.__workspaceNavigation = true;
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
    if (!action) return;
    e.preventDefault(); e.stopImmediatePropagation();
    dispatch(action.dataset.workspaceAction);
  },true);
  let loading;
  function dispatch(action) {
    if(action==="search"){toggleSearch();return;}
    if(action==="native-graph"){toggleGraph();return;}
    if(action==="reload"){location.reload();return;}
    if(action==="editor"){
      let path;
      try{path=JSON.parse(document.body.dataset.workspace||"{}").path}catch{}
      if(typeof path!=="string"||!/\.md$/i.test(path)||path.includes("\\")||!path.split("/").every(x=>x&&x!=="."&&x!=="..")){
        alert("Esta página no corresponde a una nota Markdown pública editable.");
        return;
      }
      const url="https://github.com/vorator-scientiae/vorator-scientiae.github.io/edit/v5/content/"+path.split("/").map(encodeURIComponent).join("/");
      window.open(url,"_blank","noopener,noreferrer");
      return;
    }
    if(!["links","random","themes","graph"].includes(action))return;
    if(document.querySelector(".search-container.active")) document.querySelector(".search-container.active").click();
    if(document.querySelector(".global-graph-outer.active")) toggle();
    const url = new URL("workspace-workspace.js", window.quartzStaticUrl || new URL((document.body.dataset.basepath||"")+"/static/",location.href));
    loading ||= import(url.href).catch(error=>{loading=null;throw error;});
    loading.then(module=>module.open(action)).catch(()=>alert("No se pudo cargar la herramienta. Recarga la página e inténtalo de nuevo."));
  }
  window.addEventListener("keydown",e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
    const key = /^F[1-8]$/.test(e.key) ? e.key : e.code;
    const action = {F2:"search",F3:"graph",F4:"editor",F6:"links",F7:"random",F8:"themes"}[key];
    if(action){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)dispatch(action);return;}
    // F5 remains the browser\u0027s native reload, including Ctrl+F5.
    if(key==="F1"&&!document.querySelector(".global-graph-outer.active, .search-container.active")){
      closeWorkspace();
      const c=document.querySelector('.workspace-bottom [data-workspace-key="F1"]');if(c){e.preventDefault();c.click();}
    }
  },true);
  const observer = new MutationObserver(sync);
  const measureDock = () => {
    const dock = document.querySelector(".workspace-bottom > .workspace-keys");
    if(dock) document.documentElement.style.setProperty("--workspace-keys-height", Math.ceil(dock.getBoundingClientRect().height)+"px");
  };
  const dockObserver = typeof ResizeObserver === "function" ? new ResizeObserver(measureDock) : null;
  window.addEventListener("resize",measureDock);
  function watch(){
    observer.disconnect();
    dockObserver?.disconnect();
    const dock = document.querySelector(".workspace-bottom > .workspace-keys");
    if(dock) dockObserver?.observe(dock);
    measureDock();
    document.querySelectorAll(".global-graph-outer").forEach(el=>observer.observe(el,{attributes:true,attributeFilter:["class"]}));
    sync();
  }
  document.addEventListener("nav",watch);
  document.addEventListener("render",watch);
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",watch,{once:true});else watch();
})();
