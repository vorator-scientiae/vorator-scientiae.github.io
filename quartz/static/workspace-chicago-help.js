/* Windows 98 HTML Help-inspired reader for the Chicago theme. No external runtime. */
let dialog = null;
let notes = [];
let entries = [];
let current = -1;
let history = [];
let position = -1;
let pane = "contents";
let selected = "";
let previewAbort = null;
let previewSequence = 0;
const el = (tag, cls, label) => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (label !== undefined) node.textContent = label;
  return node;
};
const button = (label, action, cls) => {
  const node = el("button", cls, label);
  node.type = "button";
  node.addEventListener("click", action);
  return node;
};
const root = () => (document.body.dataset.basepath || "").replace(/\/$/, "");
const urlFor = slug => root() + "/" + slug.replace(/(^|\/)index$/, "$1").split("/").filter(Boolean).map(encodeURIComponent).join("/");
const norm = value => String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es");
function publicNotes() {
  let payload = {};
  try { payload = JSON.parse(document.body.dataset.workspace || "{}"); } catch {}
  return (Array.isArray(payload.graph) ? payload.graph : [])
    .filter(n => n && typeof n.slug === "string" && typeof n.title === "string")
    .map(n => ({
      slug: n.slug,
      title: n.title,
      tags: Array.isArray(n.tags) ? n.tags.filter(t => typeof t === "string") : [],
      links: Array.isArray(n.links) ? n.links : [],
    }))
    .sort((a,b) => a.title.localeCompare(b.title,"es"));
}
function close() {
  if (!dialog) return;
  previewAbort?.abort();
  previewAbort = null;
  previewSequence++;
  const node = dialog;
  dialog = null;
  node.close();
  node.remove();
  document.querySelector('.workspace-bottom [data-workspace-action="search"]')?.focus();
}
function navigate(slug, record = true) {
  const found = notes.find(n => n.slug === slug);
  if (!found || !dialog) return;
  selected = found.slug;
  if (record) {
    history = history.slice(0,position + 1);
    history.push(slug);
    position = history.length - 1;
  }
  dialog.querySelector(".ch-help-back").disabled = position <= 0;
  dialog.querySelector(".ch-help-forward").disabled = position >= history.length-1;
  dialog.querySelector(".ch-help-open").href = urlFor(slug);
  dialog.querySelector(".ch-help-path").textContent = "~/" + slug;
  dialog.querySelector(".ch-help-document-title").textContent = found.title;
  dialog.querySelector(".ch-help-status").textContent = "Abriendo " + found.title + "…";
  renderList();
  preview(found);
  if (innerWidth <= 720) dialog.classList.add("ch-help-reading");
}
function setPane(value) {
  pane = value;
  if (!dialog) return;
  for (const tab of dialog.querySelectorAll(".ch-help-tabs [role=tab]")) {
    const active = tab.dataset.pane === value;
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
  }
  dialog.querySelector(".ch-help-query").hidden = value === "contents";
  dialog.querySelector(".ch-help-tree-heading").textContent = value === "contents" ? "Temas" : value === "index" ? "Índice de palabras clave" : "Resultados";
  renderList();
}
function renderList() {
  if (!dialog) return;
  const list = dialog.querySelector(".ch-help-tree");
  list.replaceChildren();
  const term = norm(dialog.querySelector(".ch-help-input").value.trim());
  const filtered = !term ? notes : notes.filter(n => norm(n.title+" "+n.slug+" "+n.tags.join(" ")).includes(term));
  const makeItem = note => {
    const item = el("li");
    const control = button(note.title,() => navigate(note.slug),"ch-help-item");
    const active = note.slug === selected;
    if (active) { control.classList.add("selected"); control.setAttribute("aria-current","true"); }
    control.title = note.slug;
    item.append(control);
    return item;
  };
  if (pane === "contents") {
    const branches = new Map();
    for (const note of filtered) {
      const segments = note.slug.split("/");
      const folder = segments.length > 1 ? segments.slice(0,-1).join("/") : "Inicio";
      if (!branches.has(folder)) branches.set(folder, []);
      branches.get(folder).push(note);
    }
    for (const [folder,items] of [...branches.entries()].sort((a,b)=>a[0].localeCompare(b[0],"es"))) {
      const section = el("li","ch-help-folder");
      const details = el("details");
      details.open = true;
      const title = el("summary",null,"📁 " + folder);
      details.append(title);
      const subset = el("ul");
      for (const note of items) subset.append(makeItem(note));
      details.append(subset);
      section.append(details);
      list.append(section);
    }
  } else if (pane === "index") {
    for (const note of filtered) {
      const item = makeItem(note);
      if (note.tags.length) item.title = note.tags.join(", ");
      list.append(item);
    }
  } else {
    for (const note of filtered) list.append(makeItem(note));
  }
  const count = filtered.length;
  dialog.querySelector(".ch-help-count").textContent = count+" tema"+(count===1?"":"s");
  if (!count) list.append(el("li","ch-help-empty","No hay temas coincidentes."));
}
async function preview(note) {
  previewAbort?.abort();
  const controller = new AbortController();
  previewAbort = controller;
  const sequence = ++previewSequence;
  const surface = dialog?.querySelector(".ch-help-document");
  if (!surface) return;
  surface.replaceChildren(el("p",null,"Cargando documento…"));
  try {
    const response = await fetch(urlFor(note.slug), {signal:controller.signal});
    if (!response.ok) throw new Error("HTTP " + response.status);
    const html = await response.text();
    if (controller.signal.aborted || sequence !== previewSequence || !dialog) return;
    const parsed = new DOMParser().parseFromString(html, "text/html");
    const article = parsed.querySelector("#quartz-body article") || parsed.querySelector("article");
    surface.replaceChildren();
    if (!article) throw new Error("Documento sin vista previa.");
    // Text and basic formatting only: no embedded scripts, forms, iframes or user HTML
    // are executed in the Help dialog. Links are always opened in the real site.
    const allowed = new Set(["P","H1","H2","H3","H4","H5","H6","UL","OL","LI","BLOCKQUOTE","PRE","CODE","STRONG","EM","B","I","SPAN","A","HR","BR","TABLE","THEAD","TBODY","TR","TH","TD","FIGCAPTION"]);
    let budget = 1200;
    function cloneSafe(node) {
      if (--budget < 0) return null;
      if (node.nodeType === Node.TEXT_NODE) return document.createTextNode(node.textContent || "");
      if (node.nodeType !== Node.ELEMENT_NODE) return null;
      if (["SCRIPT","STYLE","IFRAME","FORM","BUTTON","INPUT","SVG","MATH","NOSCRIPT","TEMPLATE"].includes(node.tagName)) return null;
      const tag = allowed.has(node.tagName) ? node.tagName.toLowerCase() : "span";
      const result = document.createElement(tag);
      if (tag === "a") {
        const raw = node.getAttribute("href");
        if (raw && !/^javascript:|^data:/i.test(raw)) {
          try {
            const address = new URL(raw, response.url);
            if (["https:","http:","mailto:"].includes(address.protocol)) {
              result.href = address.href;
              result.target = "_blank";
              result.rel = "noopener noreferrer";
            }
          } catch {}
        }
      }
      for (const child of node.childNodes) {
        const safe = cloneSafe(child);
        if (safe) result.append(safe);
      }
      return result;
    }
    for (const child of article.childNodes) {
      const safe = cloneSafe(child);
      if (safe) surface.append(safe);
    }
    if (!surface.childNodes.length) surface.append(el("p",null,"Documento sin contenido de lectura."));
    dialog.querySelector(".ch-help-status").textContent = "Documento: " + note.title;
  } catch(error) {
    if (controller.signal.aborted || sequence !== previewSequence || !dialog) return;
    surface.replaceChildren(el("p",null,"No se pudo cargar la vista previa. Usa «Abrir página» para consultar el documento completo."));
    dialog.querySelector(".ch-help-status").textContent = "Error al cargar " + note.title;
  }
}
function open() {
  if (document.documentElement.dataset.workspaceTheme !== "chicago") return;
  notes = publicNotes();
  selected = "";
  history = [];
  position = -1;
  pane = "contents";
  dialog = el("dialog","workspace-chicago-help");
  dialog.setAttribute("aria-label","Ayuda de Vorator Scientiae");
  const chrome = el("div","ch-help-shell");
  const title = el("header","ch-help-title");
  title.append(el("span","ch-help-title-text","▣ Ayuda de Vorator Scientiae"));
  title.append(button("×",close,"ch-help-close"));
  title.lastChild.setAttribute("aria-label","Cerrar ayuda");
  const toolbar = el("nav","ch-help-toolbar");
  toolbar.setAttribute("aria-label","Navegación de la ayuda");
  const back = button("◀ Atrás",() => {if(position>0) navigate(history[--position],false)},"ch-help-back");
  const forward = button("Adelante ▶",() => {if(position<history.length-1) navigate(history[++position],false)},"ch-help-forward");
  back.disabled = forward.disabled = true;
  const home = button("⌂ Inicio",() => {const first=notes.find(n=>n.slug==="index")||notes[0];if(first) navigate(first.slug)},"ch-help-home");
  const hide = button("☷ Ocultar",() => dialog.classList.toggle("ch-help-sidebar-hidden"),"ch-help-hide");
  const openLink = el("a","ch-help-open","↗ Abrir página");
  openLink.target = "_blank";
  openLink.rel = "noopener noreferrer";
  toolbar.append(hide,back,forward,home,openLink);
  const layout = el("div","ch-help-layout");
  const sidebar = el("aside","ch-help-sidebar");
  const tabs = el("div","ch-help-tabs");
  tabs.setAttribute("role","tablist");
  for (const [id,label] of [["contents","Contenido"],["index","Índice"],["search","Buscar"]]) {
    const tab = button(label,() => setPane(id));
    tab.dataset.pane = id;
    tab.setAttribute("role","tab");
    tab.setAttribute("aria-selected",id==="contents"?"true":"false");
    tab.tabIndex = id==="contents"?0:-1;
    tabs.append(tab);
  }
  const query = el("div","ch-help-query");
  const label = el("label",null,"Palabras clave:");
  const input = el("input","ch-help-input");
  input.type = "search";
  input.placeholder = "Escribe para buscar…";
  input.autocomplete = "off";
  label.append(input);
  query.append(label);
  query.hidden = true;
  input.addEventListener("input",renderList);
  const heading = el("div","ch-help-tree-heading","Temas");
  const tree = el("ul","ch-help-tree");
  tree.setAttribute("aria-label","Temas de ayuda");
  const count = el("div","ch-help-count");
  sidebar.append(tabs,query,heading,tree,count);
  const right = el("section","ch-help-reader");
  const path = el("div","ch-help-path");
  const documentTitle = el("h2","ch-help-document-title");
  const content = el("div","ch-help-document");
  const status = el("div","ch-help-status","Selecciona un tema.");
  const mobile = button("☷ Temas",()=>dialog.classList.remove("ch-help-reading"),"ch-help-mobile-topics");
  right.append(mobile,path,documentTitle,content,status);
  layout.append(sidebar,right);
  chrome.append(title,toolbar,layout);
  dialog.append(chrome);
  document.body.append(dialog);
  dialog.addEventListener("cancel",e=>{e.preventDefault();close()});
  dialog.addEventListener("click",e=>{if(e.target===dialog)close()});
  dialog.addEventListener("keydown",e=>{
    if(e.key==="Escape" && dialog.classList.contains("ch-help-reading") && innerWidth<=720){
      e.preventDefault();e.stopPropagation();dialog.classList.remove("ch-help-reading");
    }
  });
  dialog.showModal();
  renderList();
  const initialSlug = document.body.dataset.slug;
  const currentNote = notes.find(n=>n.slug===initialSlug) || notes.find(n=>n.slug==="index") || notes[0];
  if(currentNote) navigate(currentNote.slug);
  else content.textContent = "No hay notas públicas en el índice.";
}
export function toggle() {
  if (dialog) close();
  else open();
}
window.workspaceChicagoHelp = {close};
document.addEventListener("nav",close);
document.addEventListener("render",close);
