// Workspace tools are loaded only on demand.
const root=()=> (document.body.dataset.basepath||"").replace(/\/$/,"");
export const data=()=>JSON.parse(document.body.dataset.workspace||"{}");
export const encodePath=p=>p.split("/").map(encodeURIComponent).join("/");
export const noteURL=s=>root()+"/"+encodePath(s.replace(/(^|\/)index$/,"$1"));
export const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n};
export const btn=(label,fn)=>{const n=el("button",label);n.type="button";n.addEventListener("click",fn);return n};
export const link=(label,url)=>{const n=el("a",label);n.href=url;return n};
let dialog,dispose=()=>{};
function close(){document.querySelectorAll('[data-workspace-action="graph"][aria-expanded]').forEach(b=>b.setAttribute("aria-expanded","false"));dispose();dispose=()=>{};if(dialog){const d=dialog;dialog=null;d.close();d.remove()}}
window.workspaceTools={close};
document.addEventListener("nav",close);
document.addEventListener("render",close);
export function frame(title){
  close();dialog=el("dialog",undefined,"workspace-tool");const node=dialog;
  const h=el("header",undefined,"workspace-tool-title"),heading=el("h2",title);
  heading.id="workspace-tool-heading";node.setAttribute("aria-labelledby",heading.id);
  h.append(heading,btn("Cerrar [Esc]",close));const body=el("section",undefined,"workspace-tool-body");
  node.append(h,body);
  const dock=document.querySelector(".workspace-bottom > .workspace-keys")?.cloneNode(true);
  if(dock){dock.setAttribute("aria-label","Atajos de funciones de la ventana");node.append(dock);}
  document.body.append(node);
  node.addEventListener("cancel",e=>{e.preventDefault();close()});
  node.showModal();window.workspaceAudio?.syncControls();return body
}
export function onClose(fn){dispose=fn}
function relations(){
  const body=frame("F6 / RELACIONES"),d=data();body.append(el("p","~/"+(d.path||document.body.dataset.slug||"")));
  const columns=el("div",undefined,"workspace-relations");body.append(columns);
  for(const [title,items] of [["→ Enlaces salientes",d.outgoing],["← Enlaces entrantes",d.incoming]]){
    const column=el("section");columns.append(column);column.append(el("h3",title));const list=el("ul");
    if(!items?.length)list.append(el("li","Sin relaciones internas."));
    else for(const item of [...items].sort((a,b)=>a.title.localeCompare(b.title,"es"))){const li=el("li");li.append(link(item.title,noteURL(item.slug)));list.append(li)}
    column.append(list)
  }
  const external=el("section");external.append(el("h3","↗ Referencias externas"));const list=el("ul");
  for(const item of d.external||[]){if(!/^https?:\/\//i.test(item.url))continue;const li=el("li");li.append(link(item.title,item.url));list.append(li)}
  if(!list.children.length)list.append(el("li","Sin referencias externas."));
  external.append(list);body.append(external,el("p","Relaciones públicas de Quartz y enlaces externos del artículo.","workspace-tool-hint"))
}
function random(){
  const audio=window.workspaceAudio;
  audio?.suppressWindows();
  close();
  const notes=data().random||[];
  if(notes.length){
    const url=noteURL(notes[Math.floor(Math.random()*notes.length)]);
    if(audio)audio.navigate(url,"random");else location.assign(url);
  }else{
    frame("F7 / ALEATORIO").append(el("p","No hay otras notas públicas."));
    audio?.play("error");
  }
}
const themes=[["vga","EGA/VGA — 16 colores"],["edit","EDIT.EXE — azul, gris y negro"],["cga","CGA — cian y magenta"],["green","Terminal de fósforo verde"],["amber","Terminal ámbar"],["chicago","Chicago — interfaz clásica"],["aero","Frutiger Aero — cristal, cielo y naturaleza"]];
function themePicker(test404Action){
  const body=frame("F8 / TEMAS"),status=el("p","","workspace-tool-hint");body.append(el("p","La preferencia se conserva en este navegador."));
  for(const [id,title] of themes){
    const label=el("label",undefined,"workspace-theme-option"),input=el("input");input.type="radio";input.name="workspace-theme";input.value=id;input.checked=(document.documentElement.dataset.workspaceTheme||"vga")===id;
    input.addEventListener("change",()=>{document.documentElement.dataset.workspaceTheme=id;window.workspaceAudio?.play("tab");try{localStorage.setItem("workspace-theme",id)}catch{status.textContent="No se ha podido guardar la preferencia.";window.workspaceAudio?.play("error")}});
    label.append(input,document.createTextNode(title));body.append(label)
  }
  const preview=btn("Probar sonido",()=>{
    const audio=window.workspaceAudio;
    if(!audio?.enabled){status.textContent="Activa el sonido en esta ventana para escuchar la prueba.";return}
    status.textContent="Prueba de sonido del tema seleccionado.";
    audio.play("random");
  });
  const toggle=el("button","♫ Sonido: ON");toggle.type="button";toggle.dataset.workspaceAction="audio";
  // Invoke the same navigation action as F9 directly, including inside the modal.
  const test404=btn("F9 Probar error 404",test404Action);
  const actions=el("div",undefined,"workspace-tool-actions");actions.append(toggle,preview,test404);
  body.append(actions,status);window.workspaceAudio?.syncControls();
}
export async function open(action,beforeOpen=()=>{},test404Action){
  if(action==="editor"){const module=await import("./workspace-editor.js?v=chicago-2");beforeOpen();return module.editor()}
  beforeOpen();
  if(action==="links")return relations();
  if(action==="random")return random();
  if(action==="themes")return themePicker(test404Action)
}
