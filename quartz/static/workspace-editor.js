import {data,encodePath,noteURL,el,btn,link,frame,onClose} from "./workspace-workspace.js?v=chicago-2";
const repo="https://github.com/vorator-scientiae/vorator-scientiae.github.io";
export function safePath(p){return typeof p==="string"&&/\.md$/i.test(p)&&!p.includes("\\")&&p.split("/").every(x=>x&&x!=="."&&x!=="..")}
export function pending(text){
  const m=text.match(/^---\r?\n([\s\S]*?)\r?\n---(?=\r?\n|$)/);if(!m)return text;
  const key=/^(?:reviewed|"reviewed"|'reviewed')\s*:/m;
  const yaml=key.test(m[1])?m[1].replace(/^(?:reviewed|"reviewed"|'reviewed')\s*:.*$/gm,"reviewed: false"):m[1]+"\nreviewed: false";
  return text.replace(m[0],"---\n"+yaml+"\n---")
}
function preview(text,target){
  target.replaceChildren();let code=null,list=null,para=null;
  for(const line of text.replace(/^---\r?\n[\s\S]*?\r?\n---(?=\r?\n|$)/,"").split(/\r?\n/)){
    if(/^\s*(?:\x60{3}|~{3})/.test(line)){if(code)code=null;else{code=el("pre","");target.append(code)}list=para=null;continue}
    if(code){code.textContent+=line+"\n";continue}
    const h=line.match(/^(#{1,6})\s+(.*)$/),item=line.match(/^\s*(?:[-*+] |\d+\. )(.*)$/);
    if(h){target.append(el("h"+h[1].length,h[2]));list=para=null}
    else if(item){if(!list){list=el("ul");target.append(list)}list.append(el("li",item[1]));para=null}
    else if(!line.trim()){list=para=null}
    else{list=null;if(!para){para=el("p",line);target.append(para)}else para.textContent+=" "+line}
  }
}
export function diffLines(before,after){
  const a=before.split("\n"),b=after.split("\n"),out=[];let start=0,endA=a.length,endB=b.length;
  while(start<endA&&start<endB&&a[start]===b[start])start++;
  while(endA>start&&endB>start&&a[endA-1]===b[endB-1]){endA--;endB--}
  const x=a.slice(start,endA),y=b.slice(start,endB);
  if(!x.length||!y.length||x.length*y.length>250000)return [...x.map(l=>["-",l]),...y.map(l=>["+",l])];
  const dp=Array.from({length:x.length+1},()=>new Uint32Array(y.length+1));
  for(let i=x.length-1;i>=0;i--)for(let j=y.length-1;j>=0;j--)dp[i][j]=x[i]===y[j]?1+dp[i+1][j+1]:Math.max(dp[i+1][j],dp[i][j+1]);
  let i=0,j=0;
  while(i<x.length||j<y.length){
    if(i<x.length&&j<y.length&&x[i]===y[j]){out.push([" ",x[i]]);i++;j++}
    else if(j===y.length||(i<x.length&&dp[i+1][j]>=dp[i][j+1]))out.push(["-",x[i++]]);
    else out.push(["+",y[j++]]);
  }
  return out
}
export async function editor(){
  const body=frame("F4 / EDITOR MARKDOWN"),path=data().path;
  if(!safePath(path)){body.append(el("p","Esta página no corresponde a una nota Markdown pública editable."));return}
  body.append(el("p","~/"+path));const status=el("p","Cargando original de GitHub…","workspace-tool-hint");body.append(status);
  const key="workspace-draft:v1:"+path,editURL=repo+"/edit/v5/content/"+encodePath(path);
  const controller=new AbortController();onClose(()=>controller.abort());
  let base;
  try{
    const r=await fetch("https://raw.githubusercontent.com/vorator-scientiae/vorator-scientiae.github.io/v5/content/"+encodePath(path),{cache:"no-store",credentials:"omit",signal:controller.signal});
    if(!r.ok)throw Error("HTTP "+r.status);
    base=await r.text();
  }catch(e){if(body.isConnected){status.textContent="No se pudo cargar el archivo: "+e.message+". Vuelve a abrir el editor.";window.workspaceAudio?.play("error");}return}
  if(!body.isConnected)return;
  let saved=null;try{saved=JSON.parse(localStorage.getItem(key)||"null")}catch{}
  const area=el("textarea");area.value=typeof saved?.text==="string"?saved.text:base;area.setAttribute("aria-label","Markdown de "+path);area.spellcheck=false;area.rows=16;
  let conflict=!!saved&&typeof saved.base==="string"&&saved.base!==base&&saved.text!==base,draftBase=conflict?saved.base:base;
  const warning=el("p","","workspace-tool-warning"),panel=el("div",undefined,"workspace-tool-preview"),tabs=el("div",undefined,"workspace-tool-actions");let mode="edit";body.append(warning);
  const changed=()=>area.value!==base,output=()=>changed()?pending(area.value):base;
  function persist(){
    try{
      if(changed())localStorage.setItem(key,JSON.stringify({base:draftBase,text:area.value}));else localStorage.removeItem(key);
      status.textContent=changed()?"Borrador guardado en este navegador.":"Sin cambios.";return true;
    }catch{status.textContent="No se pudo guardar localmente. Copia o descarga tu borrador.";return false}
  }
  function display(){
    warning.textContent=conflict?"GitHub cambió desde que guardaste el borrador. Descárgalo o cópialo, compáralo y restaura el original antes de proponer un cambio.":"";
    area.hidden=mode!=="edit";panel.hidden=mode==="edit";
    if(mode==="preview")preview(area.value,panel);
    if(mode==="diff"){
      panel.replaceChildren();const diff=diffLines(base,output());
      if(!diff.length)panel.append(el("p","Sin modificaciones."));
      else for(const [sign,line] of diff)panel.append(el("div",sign+" "+line,sign==="+"?"workspace-add":sign==="-"?"workspace-remove":""));
    }
    copyPR.disabled=!changed()||conflict;gitEdit.hidden=!changed()||conflict
  }
  for(const [name,label] of [["edit","Editar"],["preview","Vista previa básica"],["diff","Cambios"]])tabs.append(btn(label,()=>{if(mode!==name)window.workspaceAudio?.play("tab");mode=name;display()}));
  body.append(tabs,area,panel);
  const actions=el("div",undefined,"workspace-tool-actions");
  async function copy(value){
    try{await navigator.clipboard.writeText(value);status.textContent="Copiado al portapapeles."}
    catch{status.textContent="Portapapeles no disponible. Descarga el archivo o copia manualmente el borrador.";mode="edit";display();area.focus();area.select()}
  }
  const copyPR=btn("Copiar para PR",()=>copy(output())),gitEdit=link("Abrir editor de GitHub ↗",editURL);gitEdit.target="_blank";gitEdit.rel="noopener noreferrer";
  actions.append(btn("Guardar borrador",persist));
  actions.append(btn("Restaurar original",()=>{if(changed()&&!confirm("¿Descartar el borrador local?"))return;area.value=base;conflict=false;draftBase=base;persist();display()}));
  actions.append(btn("Copiar borrador",()=>copy(area.value)));
  actions.append(btn("Descargar .md",()=>{const u=URL.createObjectURL(new Blob([output()],{type:"text/markdown;charset=utf-8"}));const a=link("",u);a.download=path.split("/").pop();a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}));
  actions.append(copyPR,gitEdit);
  body.append(actions,el("p","Para un PR: copia la propuesta, abre GitHub, pega el texto y confirma la contribución. La propuesta restablece reviewed: false en el frontmatter existente.","workspace-tool-hint"));
  const issueText=el("textarea");issueText.rows=3;issueText.placeholder="Describe el error o sugerencia (sin datos privados)";issueText.setAttribute("aria-label","Descripción del issue");
  body.append(el("h3","Reportar un error / sugerencia"),issueText);
  body.append(btn("Abrir issue público en GitHub ↗",()=>{
    const params=new URLSearchParams({title:"Corrección: "+path,body:"Nota: "+location.origin+noteURL(document.body.dataset.slug||"index")+"\nArchivo: content/"+path+"\n\n"+issueText.value.slice(0,1200)+"\n\nSi procede, adjunta el Markdown modificado o un diff."});
    window.open(repo+"/issues/new?"+params.toString(),"_blank","noopener,noreferrer");
  }));
  body.append(el("p","Vista previa básica: títulos, listas, párrafos y código. Los wikilinks, tablas y bloques especiales se conservan como texto. No se ejecuta HTML ni código del visitante.","workspace-tool-hint"));
  let timer;area.addEventListener("input",()=>{clearTimeout(timer);timer=setTimeout(persist,250);display()});
  const saveOnExit=()=>{clearTimeout(timer);persist()};window.addEventListener("pagehide",saveOnExit);
  onClose(()=>{window.removeEventListener("pagehide",saveOnExit);saveOnExit()});
  status.textContent=changed()?"Borrador local recuperado.":"Original cargado desde GitHub.";display();area.focus()
}
