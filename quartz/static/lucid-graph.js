/* LucidOS: SVG graph, no CDN, no shell. */
(() => {
  if (window.__lucidGraph) return;
  window.__lucidGraph = true;
  const $ = id => document.getElementById(id);
  const ns = "http://www.w3.org/2000/svg";
  const icons = {
    home:"M3 11 12 3l9 8v10H3z M9 21v-7h6v7",
    book:"M3 4h8v16H3z M13 4h8v16h-8z",
    code:"M8 6l-6 6 6 6 M16 6l6 6-6 6 M14 3l-4 18",
    folder:"M2 5h8l3 3h9v12H2z",
    train:"M5 3h14v14H5z M5 10h14 M8 17l-3 5 M16 17l3 5",
    clock:"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20 M12 6v6l4 2",
    user:"M12 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10 M3 22v-3a9 9 0 0 1 18 0v3",
    check:"M3 12l6 6L21 5",
    globe:"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20 M2 12h20 M12 2v20",
    flask:"M9 2h6 M10 2v7L4 20h16L14 9V2 M7 15h10",
    file:"M5 2h10l4 4v16H5z M15 2v5h4 M8 12h8 M8 16h8"
  };
  function element(name, attrs = {}, parent) {
    const el = document.createElementNS(ns, name);
    for (const [k,v] of Object.entries(attrs)) el.setAttribute(k, String(v));
    if (parent) parent.append(el);
    return el;
  }
  function lines(title) {
    const out = [];
    let line = "";
    for (const word of title.split(/\s+/)) {
      if (line && (line + " " + word).length > 25) { out.push(line); line = ""; }
      if (word.length > 25) {
        if (line) { out.push(line); line = ""; }
        const chunks = word.match(/.{1,25}/gu) || [];
        out.push(...chunks.slice(0,-1)); line = chunks.at(-1) || "";
      } else line += (line ? " " : "") + word;
    }
    if (line) out.push(line);
    return out.length ? out : ["(Sin título)"];
  }
  function readable(color) {
    let rgb = color.slice(1).match(/../g).map(s => parseInt(s,16));
    const luminance = a => a.map(n=>n/255).map(n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4).reduce((s,n,i)=>s+n*[.2126,.7152,.0722][i],0);
    const bg = luminance([13,18,28]);
    for (let i=0;i<12 && (luminance(rgb)+.05)/(bg+.05)<4.5;i++) rgb = rgb.map(n=>Math.round(n+(255-n)*.16));
    return "#" + rgb.map(n=>n.toString(16).padStart(2,"0")).join("");
  }
  function data(dialog) {
    try { return JSON.parse(dialog.dataset.graph || "[]"); } catch { return []; }
  }
  function render(view, nodes, current, base, local) {
    view.replaceChildren();
    if (!nodes.length) { view.textContent = "No hay notas conectadas."; return; }
    const byId = new Map(nodes.map(n=>[n.id,n]));
    const groups = new Map();
    for (const n of nodes) {
      if (!groups.has(n.category)) groups.set(n.category, []);
      groups.get(n.category).push(n);
    }
    const count = local ? Math.min(2, nodes.length) : Math.min(4, Math.max(2, Math.ceil(Math.sqrt(nodes.length)/1.3)));
    const columns = Array.from({length:count},()=>({height:26,groups:[]}));
    const depth = n => {let d=0,p=n,seen=new Set();while(p.parent&&byId.has(p.parent)&&!seen.has(p.id)){seen.add(p.id);p=byId.get(p.parent);d++;}return d;};
    const sorted = [...groups].sort((a,b)=>b[1].length-a[1].length||a[0].localeCompare(b[0]));
    for (const [category,members] of sorted) {
      members.sort((a,b)=>(a.id===category?-1:b.id===category?1:depth(a)-depth(b))||a.title.localeCompare(b.title,"es"));
      const col = columns.reduce((a,b)=>a.height<=b.height?a:b);
      const positions = members.map(n=>{const y=col.height+26;col.height+=Math.max(100,62+lines(n.title).length*19);return {n,y};});
      col.groups.push({category,positions}); col.height+=24;
    }
    const width=columns.length*270, height=Math.max(200,...columns.map(c=>c.height));
    const svg=element("svg",{viewBox:"0 0 "+width+" "+height,width,height,role:"group","aria-label":local?"Grafo local":"Grafo global"},view);
    svg.dataset.width=width; svg.dataset.height=height;
    const points=new Map();
    columns.forEach((col,i)=>col.groups.forEach(group=>{
      const x=i*270+135;
      for(const {n,y} of group.positions) points.set(n.id,{x,y,n});
    }));
    const edges = element("g",{class:"lucid-graph-edges","aria-hidden":"true"},svg);
    const seen=new Set();
    for(const n of nodes) {
      for(const other of n.links) {
        const a=points.get(n.id), b=points.get(other);
        if(!a||!b)continue;
        const key=[n.id,other].sort().join("|"); if(seen.has(key))continue;seen.add(key);
        element("line",{x1:a.x,y1:a.y,x2:b.x,y2:b.y},edges);
      }
    }
    const layer=element("g",{},svg);
    for(const {x,y,n} of points.values()){
      const link=element("a",{href:base+"/"+n.path+(n.id.endsWith("/index")?"/":""),tabindex:0,"aria-label":n.title,class:"lucid-graph-node"},layer);
      const title=element("title",{},link);title.textContent=n.title;
      element("circle",{cx:x,cy:y,r:n.icon?15:10,fill:n.color,stroke:n.id===current?"#fff":"#b9c1cc","stroke-width":n.id===current?3:1.2},link);
      if(icons[n.icon])element("path",{d:icons[n.icon],transform:"translate("+(x-10)+" "+(y-10)+") scale(.83)",stroke:"#080b10","stroke-width":2.5,fill:"none","stroke-linecap":"round","stroke-linejoin":"round"},link);
      const label=element("text",{x,y:y+32,fill:readable(n.color),"text-anchor":"middle",class:"lucid-graph-label"},link);
      lines(n.title).forEach((line,i)=>{const t=element("tspan",{x,dy:i===0?0:19},label);t.textContent=line;});
    }
    if(!local){
      const legend=$("lucid-graph-legend");legend.replaceChildren();
      for(const [category,members] of sorted){
        const root=byId.get(category)||members[0], item=document.createElement("span");
        const swatch=document.createElement("i");swatch.style.backgroundColor=root.color;
        item.append(swatch,document.createTextNode(root.title));legend.append(item);
      }
    }
  }
  function renderLocal(){
    const dialog=$("lucid-global-graph"), view=$("lucid-local-graph");
    if(!dialog||!view||view.dataset.rendered==="true")return;
    view.dataset.rendered="true";
    const nodes=data(dialog), current=dialog.dataset.current;
    const selected=nodes.find(n=>n.id===current);
    const connected=new Set([current,...(selected?.links||[]),...nodes.filter(n=>n.links.includes(current)).map(n=>n.id)]);
    render(view,nodes.filter(n=>connected.has(n.id)),current,dialog.dataset.base||"",true);
  }
  let opener=null;
  function setExpanded(open){document.querySelectorAll('[data-lucid-action="graph"][aria-expanded]').forEach(b=>b.setAttribute("aria-expanded",String(open)));}
  function toggle(trigger) {
    const dialog=$("lucid-global-graph"); if(!dialog)return false;
    if(dialog.open){dialog.close();return true;}
    opener=trigger||document.activeElement;
    const view=$("lucid-global-viewport");
    if(!view.querySelector("svg"))render(view,data(dialog),dialog.dataset.current,dialog.dataset.base||"",false);
    dialog.showModal();setExpanded(true);dialog.querySelector('[aria-label="Cerrar grafo global"]')?.focus();return true;
  }
  document.addEventListener("click",e=>{
    const action=e.target.closest?.('[data-lucid-action="graph"]');
    if(action){e.preventDefault();toggle(action);return;}
    const zoom=e.target.closest?.("[data-graph-zoom]");
    if(zoom){
      const view=$("lucid-global-viewport"), svg=view?.querySelector("svg");if(!svg)return;
      const previous=Number(svg.dataset.zoom||1);
      const next=zoom.dataset.graphZoom==="reset"?1:Math.max(.5,Math.min(3,previous*(zoom.dataset.graphZoom==="in"?1.25:.8)));
      const cx=(view.scrollLeft+view.clientWidth/2)/previous,cy=(view.scrollTop+view.clientHeight/2)/previous;
      svg.dataset.zoom=next; svg.setAttribute("width",Number(svg.dataset.width)*next);svg.setAttribute("height",Number(svg.dataset.height)*next);
      view.scrollLeft=cx*next-view.clientWidth/2;view.scrollTop=cy*next-view.clientHeight/2;
    }
    if(e.target.closest?.(".lucid-graph-node"))$("lucid-global-graph")?.close();
  });
  document.addEventListener("close",e=>{if(e.target.id==="lucid-global-graph"){setExpanded(false);if(opener?.isConnected)opener.focus();opener=null;}},true);
  document.addEventListener("keydown",e=>{
    if(e.target.closest?.("input,textarea,select,[contenteditable=true]"))return;
    const key=e.key.toLowerCase();
    if((e.key==="F3"&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.shiftKey)||((e.ctrlKey||e.metaKey)&&key==="g"&&!e.altKey&&!e.shiftKey)){
      if(toggle()){e.preventDefault();e.stopPropagation();}return;
    }
    if(!e.altKey&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&["F1","F2"].includes(e.key)&&!$("lucid-global-graph")?.open){
      const control=document.querySelector('[data-lucid-key="'+e.key+'"]');if(control){e.preventDefault();control.click();}
    }
  });
  document.addEventListener("nav",()=>{setExpanded(false);renderLocal();});
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",renderLocal,{once:true});else renderLocal();
})();
