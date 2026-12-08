import {data,el,btn,link,noteURL,frame} from "./workspace-workspace.js?v=chicago-2";
const NS="http://www.w3.org/2000/svg";
const svg=(name,attrs={})=>{const n=document.createElementNS(NS,name);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));return n};
const normalize=s=>String(s).replace(/^\/+|\/+$/g,"").replace(/(^|\/)index$/,"$1").replace(/\/$/,"");
const folder=s=>s.includes("/")?s.split("/")[0]:"Raíz";
const fold=s=>String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const palette=["#2a9d8f","#e76f51","#5b8def","#a879db","#cb8b20","#38a169","#d55a9b","#778899"];
const defaults={node:"#55aadd",edge:"#8095a9",custom:false,group:true,labels:true,isolated:true};
const key="workspace-graph:v1";
function settings(){try{const s=JSON.parse(localStorage.getItem(key)||"{}");return {...defaults,...Object.fromEntries(Object.keys(defaults).filter(k=>typeof s[k]===typeof defaults[k]&&(typeof defaults[k]!=="string"||/^#[0-9a-f]{6}$/i.test(s[k]))).map(k=>[k,s[k]]))}}catch{return {...defaults}}}
function layout(nodes,edges){
  const n=nodes.length,r=Math.max(55,Math.min(260,20*n));const points=nodes.map((node,i)=>({x:400+r*Math.cos(i*2*Math.PI/n),y:260+r*.67*Math.sin(i*2*Math.PI/n)}));
  if(n>180)return points;
  const pos=new Map(nodes.map((node,i)=>[normalize(node.slug),i]));
  for(let k=0;k<95;k++){
    const dx=new Float64Array(n),dy=new Float64Array(n);
    for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let x=points[i].x-points[j].x,y=points[i].y-points[j].y;const d=Math.max(10,Math.hypot(x,y)),f=Math.min(8,1600/(d*d));x=x/d*f;y=y/d*f;dx[i]+=x;dy[i]+=y;dx[j]-=x;dy[j]-=y}
    for(const [a,b] of edges){const i=pos.get(a),j=pos.get(b),x=points[j].x-points[i].x,y=points[j].y-points[i].y,d=Math.max(1,Math.hypot(x,y)),f=(d-84)*.018;dx[i]+=x/d*f;dy[i]+=y/d*f;dx[j]-=x/d*f;dy[j]-=y/d*f}
    for(let i=0;i<n;i++){const p=points[i];p.x=Math.max(40,Math.min(760,p.x+dx[i]+(400-p.x)*.012));p.y=Math.max(30,Math.min(490,p.y+dy[i]+(260-p.y)*.012))}
  }
  return points
}
export function openGraph(){
  const body=frame("F3 / GRAFO DE VORATOR SCIENTIAE"),dialog=body.closest("dialog");dialog.classList.add("workspace-graph-dialog");
  document.querySelectorAll('[data-workspace-action="graph"][aria-expanded]').forEach(b=>b.setAttribute("aria-expanded","true"));
  const nodes=Array.isArray(data().graph)?data().graph:[],all=new Map(nodes.map(n=>[normalize(n.slug),n])),edgeMap=new Map();
  for(const n of nodes)for(const to of n.links||[]){const a=normalize(n.slug),b=normalize(to);if(a!==b&&all.has(b)){const pair=[a,b].sort();edgeMap.set(JSON.stringify(pair),pair)}}
  const edges=[...edgeMap.values()],prefs=settings(),controls=el("div",undefined,"workspace-graph-controls"),status=el("p","","workspace-tool-hint");
  status.setAttribute("aria-live","polite");body.append(controls);
  const control=(name,input)=>{const label=el("label");label.append(el("span",name),input);controls.append(label);return input};
  const field=(name,type,value)=>{const input=el("input");input.type=type;if(type==="checkbox")input.checked=value;else input.value=value;return control(name,input)};
  const select=(name,values)=>{const input=el("select");input.append(new Option("Todas",""));for(const value of values)input.append(new Option(value,value));return control(name,input)};
  const folders=[...new Set(nodes.map(n=>folder(n.slug)))].sort(),tags=[...new Set(nodes.flatMap(n=>Array.isArray(n.tags)?n.tags:[]).map(String))].sort();
  const search=field("Buscar nota","search",""),dir=select("Carpeta",folders),tag=select("Etiqueta",tags),isolated=field("Mostrar aisladas","checkbox",prefs.isolated),group=field("Colores por carpeta","checkbox",prefs.group),labels=field("Mostrar títulos","checkbox",prefs.labels),custom=field("Usar colores personalizados","checkbox",prefs.custom),nodeColor=field("Color de nodos","color",prefs.node),edgeColor=field("Color de enlaces","color",prefs.edge);
  const zoom=field("Zoom","range","1");zoom.min=".7";zoom.max="3";zoom.step=".1";
  const actions=el("div",undefined,"workspace-tool-actions"),classic=el("button","Grafo clásico");classic.type="button";classic.dataset.workspaceAction="native-graph";actions.append(classic,btn("Restablecer",()=>{search.value=dir.value=tag.value="";zoom.value="1";isolated.checked=defaults.isolated;group.checked=defaults.group;labels.checked=defaults.labels;custom.checked=defaults.custom;nodeColor.value=defaults.node;edgeColor.value=defaults.edge;draw()}));body.append(actions,status);
  const chart=svg("svg",{class:"workspace-graph-svg",viewBox:"0 0 800 520",role:"group","aria-label":"Grafo de notas públicas. Cada nodo abre su nota."});body.append(chart,el("h3","Notas visibles"));
  const table=el("table",undefined,"workspace-graph-table"),thead=el("thead"),tr=el("tr"),th1=el("th","Nota"),th2=el("th","Vecinos"),tbody=el("tbody");th1.scope=th2.scope="col";tr.append(th1,th2);thead.append(tr);table.append(thead,tbody);body.append(table);
  function setZoom(){const z=Number(zoom.value);chart.setAttribute("viewBox",[(800-800/z)/2,(520-520/z)/2,800/z,520/z].join(" "))}
  function draw(){
    const pref={node:nodeColor.value,edge:edgeColor.value,custom:custom.checked,group:group.checked,labels:labels.checked,isolated:isolated.checked};try{localStorage.setItem(key,JSON.stringify(pref))}catch{}
    nodeColor.disabled=edgeColor.disabled=!custom.checked;
    const q=fold(search.value.trim());let visible=nodes.filter(n=>(!q||fold(n.title+" "+n.slug).includes(q))&&(!dir.value||folder(n.slug)===dir.value)&&(!tag.value||(Array.isArray(n.tags)&&n.tags.map(String).includes(tag.value))));
    const ids=new Set(visible.map(n=>normalize(n.slug)));const connections=edges.filter(([a,b])=>ids.has(a)&&ids.has(b)),degree=new Map();
    for(const [a,b] of connections){degree.set(a,(degree.get(a)||0)+1);degree.set(b,(degree.get(b)||0)+1)}
    if(!isolated.checked)visible=visible.filter(n=>degree.has(normalize(n.slug)));
    const points=layout(visible,connections),coords=new Map(visible.map((n,i)=>[normalize(n.slug),points[i]]));chart.replaceChildren();tbody.replaceChildren();
    for(const [a,b] of connections){const p=coords.get(a),q=coords.get(b);if(p&&q)chart.append(svg("line",{x1:p.x,y1:p.y,x2:q.x,y2:q.y,stroke:custom.checked?edgeColor.value:"var(--workspace-border)","stroke-width":1.5,opacity:.8}))}
    for(const n of visible){const id=normalize(n.slug),p=coords.get(id),count=degree.get(id)||0,a=svg("a",{href:noteURL(n.slug),"aria-label":n.title}),title=svg("title");title.textContent=n.title+" · "+count+" vecinos";const color=custom.checked?nodeColor.value:group.checked?palette[folders.indexOf(folder(n.slug))%palette.length]:"var(--secondary)";
      a.append(title,svg("circle",{cx:p.x,cy:p.y,r:Math.min(12,5+Math.sqrt(count)*2),fill:color,stroke:"var(--dark)","stroke-width":.6}));
      if(labels.checked){const t=svg("text",{x:p.x,y:p.y+19,fill:"var(--dark)","font-size":11,"text-anchor":"middle"});t.textContent=n.title.length>36?n.title.slice(0,34)+"…":n.title;a.append(t)}chart.append(a)}
    for(const n of [...visible].sort((a,b)=>a.title.localeCompare(b.title,"es"))){const r=el("tr"),cell=el("td"),count=el("td",String(degree.get(normalize(n.slug))||0));cell.append(link(n.title,noteURL(n.slug)));r.append(cell,count);tbody.append(r)}
    status.textContent=visible.length+" de "+nodes.length+" notas · "+connections.length+" relaciones"+(visible.length?"":" · No hay coincidencias.");setZoom()
  }
  search.addEventListener("input",draw);zoom.addEventListener("input",setZoom);
  for(const c of [dir,tag,isolated,group,labels,custom,nodeColor,edgeColor])c.addEventListener("change",draw);
  draw()
}
