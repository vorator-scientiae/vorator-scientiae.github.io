/* Bridge LucidOS shortcuts to the native Quartz graph, without reimplementing its renderer. */
(() => {
  if (window.__lucidNavigation) return;
  window.__lucidNavigation = true;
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
  function toggleSearch() {
    const button = document.querySelector(".search .search-button");
    if (!button) return;
    if (document.querySelector(".global-graph-outer.active")) toggle();
    const active = document.querySelector(".search-container.active");
    // Open using the native Search button; close using the native backdrop
    // click handler (verified against search v1.1.5 / utils v1.3.1).
    if (active) active.click(); else button.click();
  }
  function toggleGraph() {
    if (document.querySelector(".search-container.active")) toggleSearch();
    toggle(); sync();
  }
  function sync() {
    const active = document.querySelector(".global-graph-outer.active");
    document.querySelectorAll('[data-lucid-action="graph"][aria-expanded]').forEach(b=>b.setAttribute("aria-expanded",String(!!active)));
    if (active && !active.querySelector(".lucid-native-graph-close")) {
      const button = document.createElement("button");
      button.type="button"; button.className="lucid-native-graph-close";
      button.dataset.lucidAction="graph"; button.textContent="Cerrar [Esc]";
      button.setAttribute("aria-label","Cerrar grafo global");
      active.append(button);
    }
  }
  // Capture before the native outside-click listener. Otherwise opening via
  // a LucidOS menu button immediately closes the freshly opened native overlay.
  document.addEventListener("click", e=>{
    const action = e.target.closest?.('[data-lucid-action]');
    if (!action || !["graph","search"].includes(action.dataset.lucidAction)) return;
    e.preventDefault(); e.stopImmediatePropagation();
    if (action.dataset.lucidAction === "search") toggleSearch(); else toggleGraph();
  },true);
  window.addEventListener("keydown",e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
    const key = e.key === "F2" || e.key === "F3" ? e.key : e.code;
    if(key==="F2"||key==="F3"){
      e.preventDefault(); e.stopImmediatePropagation();
      if(!e.repeat) { if(key==="F3") toggleGraph(); else toggleSearch(); }
      return;
    }
    if(e.target.closest?.("input,textarea,select,[contenteditable=true]"))return;
    if(e.key==="F1"&&!document.querySelector(".global-graph-outer.active, .search-container.active")){
      const c=document.querySelector('[data-lucid-key="'+e.key+'"]');if(c){e.preventDefault();c.click();}
    }
  },true);
  const observer = new MutationObserver(sync);
  function watch(){
    observer.disconnect();
    document.querySelectorAll(".global-graph-outer").forEach(el=>observer.observe(el,{attributes:true,attributeFilter:["class"]}));
    sync();
  }
  document.addEventListener("nav",watch);
  document.addEventListener("render",watch);
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",watch,{once:true});else watch();
})();
