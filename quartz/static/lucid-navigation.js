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
    if (!e.target.closest?.('[data-lucid-action="graph"]')) return;
    e.preventDefault(); e.stopImmediatePropagation();
    toggle(); sync();
  },true);
  document.addEventListener("keydown",e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.target.closest?.("input,textarea,select,[contenteditable=true]"))return;
    if(e.key==="F3"){e.preventDefault();toggle();sync();return;}
    if(["F1","F2"].includes(e.key)&&!document.querySelector(".global-graph-outer.active")){
      const c=document.querySelector('[data-lucid-key="'+e.key+'"]');if(c){e.preventDefault();c.click();}
    }
  });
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
