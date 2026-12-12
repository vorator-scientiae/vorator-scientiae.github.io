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

  // Personalize the actual native graph (graph 1.0.10 reads data-cfg and
  // Obsidian-compatible color classes on every render).
  const graphKey = "workspace-native-graph:v1";
  const graphFields = [
    ["depth","Profundidad",-1,6,1],
    ["linkDistance","Distancia entre nodos",10,150,5],
    ["repelForce","Repulsión",0,3,.1],
    ["centerForce","Atracción al centro",0,1,.05],
    ["fontSize","Tamaño de etiquetas",.3,1.8,.1],
    ["opacityScale","Visibilidad de etiquetas al hacer zoom",0,3,.1],
    ["showTags","Mostrar etiquetas (#tags)"],
    ["focusOnHover","Resaltar vecinos al señalar"],
    ["enableRadial","Distribución radial"]
  ];
  const colorFields = [
    ["fill","Nodos","#aaaaaa"],["fill-focused","Nota actual","#55ffff"],
    ["fill-tag","Etiquetas","#ffff55"],["line","Enlaces","#555555"],
    ["line-highlight","Enlaces resaltados","#aaaaaa"],["text","Texto","#ffffff"]
  ];
  const bases = new WeakMap();
  let graphSettingsDialog = null;
  function readGraphPrefs() {
    try { return JSON.parse(localStorage.getItem(graphKey)||"{}") || {}; } catch { return {}; }
  }
  function baseConfig(container) {
    if (!bases.has(container)) {
      try { bases.set(container,JSON.parse(container.dataset.cfg||"{}")); } catch { bases.set(container,{}); }
    }
    return bases.get(container);
  }
  function applyGraphPrefs(prefs=readGraphPrefs()) {
    document.querySelectorAll(".global-graph-container[data-cfg]").forEach(container=>{
      const cfg={...baseConfig(container)};
      for(const [key,,min,max] of graphFields) {
        const value=prefs[key];
        if(min===undefined ? typeof value==="boolean" : typeof value==="number"&&Number.isFinite(value)&&value>=min&&value<=max) cfg[key]=value;
      }
      container.dataset.cfg=JSON.stringify(cfg);
    });
    let style=document.getElementById("workspace-native-graph-colors");
    if(!style){style=document.createElement("style");style.id="workspace-native-graph-colors";document.head.append(style);}
    style.textContent=prefs.custom===true ? colorFields.map(([key])=>{
      const value=prefs.colors?.[key];
      return typeof value==="string"&&/^#[0-9a-f]{6}$/i.test(value) ? ".global-graph-container .graph-view.color-"+key+" {color:"+value+" !important;}" : "";
    }).join("\n") : "";
  }
  function closeGraphSettings() {
    if(!graphSettingsDialog)return;
    const dialog=graphSettingsDialog;
    graphSettingsDialog=null;
    dialog.close();
    dialog.remove();
    document.querySelector(".global-graph-outer.active .workspace-graph-customize")?.focus();
  }
  function openGraphSettings() {
    if(graphSettingsDialog){closeGraphSettings();return;}
    const container=document.querySelector(".global-graph-outer.active .global-graph-container[data-cfg]");
    if(!container)return;
    const original=baseConfig(container), saved=readGraphPrefs();
    const dialog=document.createElement("dialog");graphSettingsDialog=dialog;
    dialog.className="workspace-tool";
    dialog.setAttribute("aria-label","Personalizar grafo clásico");
    dialog.addEventListener("click",e=>e.stopPropagation());
    dialog.addEventListener("keydown",e=>{if(e.key==="Escape")e.stopPropagation();});
    dialog.addEventListener("cancel",e=>{e.preventDefault();closeGraphSettings();});
    const make=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
    const button=(text,fn)=>{const b=make("button",text);b.type="button";b.addEventListener("click",fn);return b;};
    const header=make("header");header.className="workspace-tool-title";
    header.append(make("h2","F3 / PERSONALIZAR GRAFO"),button("Cerrar [Esc]",closeGraphSettings));
    const body=make("section");body.className="workspace-tool-body";
    body.append(make("p","Ajusta el grafo clásico. Profundidad -1 muestra todo el jardín; 0 solo la nota actual. Los cambios se guardan en este navegador."));
    const controls=make("div");controls.className="workspace-graph-controls";
    const inputs=new Map(),colors=new Map();
    function field(parent,title,input) {
      const label=make("label");label.append(make("span",title),input);parent.append(label);
    }
    for(const [key,title,min,max,step] of graphFields) {
      const input=make("input");const v=saved[key]??original[key];
      if(min===undefined){input.type="checkbox";input.checked=v===true;}
      else {input.type="number";input.min=String(min);input.max=String(max);input.step=String(step);input.value=String(v??min);input.required=true;}
      inputs.set(key,input);field(controls,title,input);
    }
    body.append(controls,make("h3","Colores"));
    const custom=make("input");custom.type="checkbox";custom.checked=saved.custom===true;
    const colorGrid=make("div");colorGrid.className="workspace-graph-controls";
    field(colorGrid,"Usar colores personalizados",custom);
    for(const [key,title,def] of colorFields) {
      const input=make("input");input.type="color";const v=saved.colors?.[key];
      input.value=typeof v==="string"&&/^#[0-9a-f]{6}$/i.test(v)?v:def;
      colors.set(key,input);field(colorGrid,title,input);
    }
    function syncColors(){for(const input of colors.values())input.disabled=!custom.checked;}
    custom.addEventListener("change",syncColors);syncColors();
    body.append(colorGrid);
    const actions=make("div");actions.className="workspace-tool-actions";
    function save(prefs) {
      try{localStorage.setItem(graphKey,JSON.stringify(prefs));}catch{}
      applyGraphPrefs(prefs);
      closeGraphSettings();
      // Re-render only the native global graph, preserving its original renderer.
      if(document.querySelector(".global-graph-outer.active")){toggle();toggle();}
      sync();
    }
    actions.append(button("Aplicar",()=>{
      for(const input of inputs.values())if(!input.reportValidity())return;
      const prefs={custom:custom.checked,colors:{}};
      for(const [key,input] of inputs)prefs[key]=input.type==="checkbox"?input.checked:input.valueAsNumber;
      for(const [key,input] of colors)prefs.colors[key]=input.value;
      save(prefs);
    }),button("Restablecer",()=>save({})));
    body.append(actions);dialog.append(header,body);document.body.append(dialog);dialog.showModal();
  }
  function closeWorkspace() { closeGraphSettings(); window.workspaceTools?.close(); }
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
    applyGraphPrefs(); toggle(); sync();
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
      customize.type="button"; customize.className="workspace-graph-customize"; customize.dataset.workspaceAction="graph-settings"; customize.textContent="Personalizar grafo";
      active.append(button,customize);
    }
  }
  // Capture before the native outside-click listener. Otherwise opening via
  // a jardín digital menu button immediately closes the freshly opened native overlay.
  document.addEventListener("click", e=>{
    const action = e.target.closest?.('[data-workspace-action]');
    if (!action) {
      if(e.target.closest?.(".global-graph-icon"))applyGraphPrefs();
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
  let avatarDialog;
  function closeAvatar(){ if(avatarDialog?.open) avatarDialog.close(); }
  function openAvatar(){
    const trigger=document.querySelector(".workspace-logo");
    const source=trigger?.querySelector("img");
    if(!source || avatarDialog?.open)return;
    closeWorkspace();
    const d=document.createElement("dialog"); avatarDialog=d;
    d.className="workspace-tool workspace-avatar-viewer";
    d.setAttribute("aria-label","Avatar ampliado");
    const header=document.createElement("header");header.className="workspace-tool-title";
    const title=document.createElement("h2");title.textContent="AVATAR";
    const close=document.createElement("button");close.type="button";close.textContent="Cerrar [Esc]";
    close.addEventListener("click",closeAvatar);header.append(title,close);
    const stage=document.createElement("div");stage.className="workspace-avatar-stage";
    const img=document.createElement("img");img.src=source.currentSrc||source.src;img.alt=source.alt;
    function fit(){
      if(!img.naturalWidth)return;
      const ratio=Math.min(stage.clientWidth/img.naturalWidth,stage.clientHeight/img.naturalHeight);
      const scale=ratio>=1?Math.floor(ratio):1/Math.ceil(1/Math.max(ratio,.001));
      img.style.width=Math.floor(img.naturalWidth*scale)+"px";
      img.style.height=Math.floor(img.naturalHeight*scale)+"px";
    }
    const resize=new ResizeObserver(fit);img.addEventListener("load",fit);
    stage.append(img);d.append(header,stage);document.body.append(d);
    d.addEventListener("close",()=>{resize.disconnect();d.remove();avatarDialog=null;if(trigger.isConnected)trigger.focus();},{once:true});
    stage.addEventListener("click",e=>{if(e.target===stage)closeAvatar();});
    d.showModal();resize.observe(stage);fit();close.focus();
  }
  const mobileFiles=matchMedia("(max-width: 800px)");
  function setupFiles(){
    document.querySelectorAll(".explorer").forEach((explorer,i)=>{
      let control=explorer.previousElementSibling;
      if(!control?.classList.contains("workspace-mobile-files")){
        control=document.createElement("button");control.type="button";control.className="workspace-mobile-files";
        explorer.before(control);
        control.addEventListener("click",()=>setFiles(explorer,!explorer.classList.contains("workspace-files-open")));
      }
      explorer.id ||= "workspace-explorer-"+i;
      control.setAttribute("aria-controls",explorer.id);
      setFiles(explorer,false);
    });
  }
  function setFiles(explorer,open){
    explorer.classList.toggle("workspace-files-open",open);
    const control=explorer.previousElementSibling;
    if(control?.classList.contains("workspace-mobile-files")){
      control.textContent=open?"Cerrar archivos [×]":"Abrir archivos";
      control.setAttribute("aria-expanded",String(open));
    }
  }
  mobileFiles.addEventListener("change",setupFiles);
  document.addEventListener("click",e=>{
    if(!mobileFiles.matches)return;
    const link=e.target.closest?.(".explorer a[href]");
    if(link && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey)setFiles(link.closest(".explorer"),false);
  });
  document.addEventListener("keydown",e=>{
    if(e.key==="Escape" && mobileFiles.matches && !document.querySelector("dialog[open]")){
      document.querySelectorAll(".explorer.workspace-files-open").forEach(explorer=>{setFiles(explorer,false);explorer.previousElementSibling?.focus();});
    }
  });

  function dispatch(action) {
    if(action==="avatar"){openAvatar();return;}
    if(action==="test-404"){
      if(document.querySelector(".bsod-404"))return;
      audio()?.unlock();audio()?.suppressWindows();closeWorkspace();
      const root=(document.body.dataset.basepath||"").replace(/\/$/,"");
      const target=new URL(root+"/__workspace-404-test__",location.origin);
      if(typeof window.spaNavigate==="function") {
        // Fetch the real missing URL through Quartz so AudioContext survives.
        window.spaNavigate(target);
      } else if(audio()) audio().navigate(target,"error");
      else location.assign(target);
      return;
    }
    if(action==="audio"){audio()?.toggle();return;}
    if(action==="search"){toggleSearch();return;}
    if(action==="native-graph"||action==="graph"){toggleGraph();return;}
    if(action==="graph-settings"){openGraphSettings();return;}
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
    if(!["links","random","themes"].includes(action))return;
    closeGraphSettings();
    const url = new URL("workspace-workspace.js?v=relations-2", window.quartzStaticUrl || new URL((document.body.dataset.basepath||"")+"/static/",location.href));
    loading ||= import(url.href).catch(error=>{loading=null;throw error;});
    loading.then(module=>module.open(action,()=>{
      if(action==="random") audio()?.suppressWindows();
      if(document.querySelector(".search-container.active")) document.querySelector(".search-container.active").click();
      if(document.querySelector(".global-graph-outer.active")) toggle();
    },()=>dispatch("test-404"))).catch(()=>{
      const message="No se pudo cargar la herramienta. Recarga la página e inténtalo de nuevo.";
      if(audio()) audio().report(message); else alert(message);
    });
  }
  window.addEventListener("keydown",e=>{
    if(document.querySelector(".workspace-welcome[open], .workspace-avatar-viewer[open]"))return;
    if((e.ctrlKey||e.metaKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="g"){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)toggleGraph();return;}
    if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
    const key = /^F[1-9]$/.test(e.key) ? e.key : e.code;
    if(key==="F9" && !document.querySelector(".bsod-404")){
      e.preventDefault(); e.stopImmediatePropagation();
      if(e.repeat)return;
      dispatch("test-404");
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

  // First-visit setup, independent of the SPA route and existing F8 preferences.
  let welcomed = false;
  function welcome() {
    if(welcomed || !document.querySelector(".workspace-bottom") || document.querySelector(".bsod-404")) return;
    try { if(localStorage.getItem("workspace-welcome:v1")==="done") return; } catch {}
    welcomed=true;
    const audio=window.workspaceAudio;
    const originalTheme=document.documentElement.dataset.workspaceTheme||"vga";
    let savedAudio=null;
    try { savedAudio=localStorage.getItem("workspace-audio:v1"); } catch {}
    if(savedAudio===null && audio?.enabled) audio.toggle();
    const d=document.createElement("dialog");d.className="workspace-tool workspace-welcome";
    const make=(tag,txt,cls)=>{const n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;if(cls)n.className=cls;return n;};
    const header=make("header",undefined,"workspace-tool-title");
    const title=make("h2","Bienvenido a Vorator Scientiae");title.id="workspace-welcome-title";d.setAttribute("aria-labelledby",title.id);header.append(title);
    const body=make("section",undefined,"workspace-tool-body");
    body.append(make("p","Un jardín digital para explorar conocimientos, ideas y conexiones. Personaliza tu experiencia antes de empezar."));
    body.append(make("h3","Elige tu tema"));
    const themes=[["vga","EGA/VGA — 16 colores"],["edit","EDIT.EXE — azul, gris y negro"],["cga","CGA — cian y magenta"],["green","Terminal de fósforo verde"],["amber","Terminal ámbar"],["chicago","Chicago — interfaz clásica"],["aero","Frutiger Aero — cristal, cielo y naturaleza"]];
    for(const [id,name] of themes){
      const label=make("label",undefined,"workspace-theme-option"),input=make("input");
      input.type="radio";input.name="workspace-welcome-theme";input.value=id;input.checked=id===originalTheme;
      input.addEventListener("change",()=>{document.documentElement.dataset.workspaceTheme=id;});
      label.append(input,document.createTextNode(name));body.append(label);
    }
    body.append(make("h3","Sonidos de interfaz"));
    const label=make("label",undefined,"workspace-theme-option"),check=make("input");check.type="checkbox";check.checked=audio?.enabled===true;
    label.append(check,document.createTextNode("Habilitar sonidos de interfaz"));body.append(label);
    const actions=make("div",undefined,"workspace-tool-actions");
    const preview=make("button","Probar sonido");preview.type="button";preview.disabled=!check.checked||!audio;
    check.addEventListener("change",()=>{if(audio && audio.enabled!==check.checked)audio.toggle();preview.disabled=!check.checked||!audio;});
    preview.addEventListener("click",()=>audio?.play("random"));
    const enter=make("button","Entrar al jardín");enter.type="button";
    function finish(){
      try {
        localStorage.setItem("workspace-theme",document.documentElement.dataset.workspaceTheme||"vga");
        localStorage.setItem("workspace-audio:v1",check.checked?"on":"off");
        localStorage.setItem("workspace-welcome:v1","done");
      }catch{}
      d.close();d.remove();
    }
    enter.addEventListener("click",finish);
    d.addEventListener("cancel",e=>{e.preventDefault();finish();});
    actions.append(preview,enter);body.append(actions,make("p","Puedes cambiar estas preferencias en cualquier momento desde F8 / Temas.","workspace-tool-hint"));
    d.append(header,body);document.body.append(d);d.showModal();
  }
  // Explorer is populated asynchronously by the native plugin. Reconcile after
  // navigation and after it inserts rows, without changing its collapse state.
  function highlightFiles(){
    const current = (document.body.dataset.slug || "").replace(/(^|\/)index$/, "$1").replace(/\/$/, "");
    const normalize = value => {
      try {
        const url = new URL(value, location.href);
        if(url.origin !== location.origin) return null;
        const base = (document.body.dataset.basepath || "").replace(/\/$/, "");
        return decodeURIComponent(url.pathname.slice(base.length)).replace(/^\/+|\/+$/g,"").replace(/\.html$/,"").replace(/(^|\/)index$/,"$1").replace(/\/$/,"");
      } catch { return null; }
    };
    document.querySelectorAll(".explorer a[href]").forEach(a=>{
      const key = normalize(a.href);
      const exact = key !== null && key === current;
      const ancestor = !!key && current.startsWith(key + "/");
      a.classList.toggle("workspace-file-current",exact);
      a.classList.toggle("workspace-folder-current",ancestor);
      if(exact) a.setAttribute("aria-current","page");
      else if(a.getAttribute("aria-current")==="page") a.removeAttribute("aria-current");
    });
  }
  const fileObserver = new MutationObserver(highlightFiles);
  function watch(){
    closeAvatar();
    setupFiles();
    closeGraphSettings();
    highlightFiles();
    fileObserver.disconnect();
    document.querySelectorAll(".explorer").forEach(el=>fileObserver.observe(el,{childList:true,subtree:true,attributes:true,attributeFilter:["href"]}));
    applyGraphPrefs();
    observer.disconnect();
    audioObserver.disconnect();
    dockObserver?.disconnect();
    const dock = document.querySelector(".workspace-bottom > .workspace-keys");
    if(dock) dockObserver?.observe(dock);
    measureDock();
    document.querySelectorAll(".global-graph-outer").forEach(el=>observer.observe(el,{attributes:true,attributeFilter:["class"]}));
    sync();
    if(document.body) audioObserver.observe(document.body, {subtree:true, childList:true, attributes:true, attributeFilter:["class","open"]});
    welcome();
    syncAudio();
  }
  document.addEventListener("nav",watch);
  document.addEventListener("render",watch);
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",watch,{once:true});else watch();
})();
