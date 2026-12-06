// LucidOS chrome, rendered on every Quartz page. Native content and plugins stay in the frame.
const sections = [
  ["index", "/", "Inicio", "home"],
  ["tecnologia", "/tecnologia", "Tecnología", "file"],
  ["proyectos", "/proyectos", "Proyectos", "folder"],
  ["laboratorio", "/laboratorio", "Laboratorio", "shell"],
  ["hobbies", "/hobbies", "Aficiones", "star"],
  ["identidad", "/identidad", "Sobre mí", "user"],
  ["revision-editorial", "/revision-editorial", "Revisión", "file"],
] as const

const icons: Record<string, string> = {
  home: "M3 11 12 3l9 8v10H3z M9 21v-7h6v7",
  file: "M5 2h10l4 4v16H5z M15 2v5h4 M8 12h8 M8 16h8",
  folder: "M2 5h8l3 3h9v12H2z",
  shell: "M2 4h20v16H2z M5 8l5 4-5 4 M12 16h6",
  star: "M12 2l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z",
  user: "M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10 M3 22v-3a9 9 0 0 1 18 0v3",
  graph: "M5 5l14 3-7 12z M5 5l7 15 M19 8l-7 12",
}
function Icon({name}: {name: string}) {
  return <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d={icons[name]} /></svg>
}
function Logo() {
  return <svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true"><rect x="2" y="2" width="60" height="60"/><path d="M14 16v31h15 M35 16l15 15-15 15 M39 49h14"/></svg>
}
export function LucidHeader({slug, basePath}: {slug: string; basePath: string}) {
  const root = basePath.replace(/\/$/, "")
  return <header class="lucid-header">
    <div class="lucid-top"><span>◆ LUCIDOS / WORKSPACE</span><span>v0.2.1</span></div>
    <nav class="lucid-menu" aria-label="Navegación principal">
      {sections.map(([key, href, label, icon]) => <a key={key} href={root + href} data-lucid-page={key} aria-current={slug === key ? "page" : undefined}><Icon name={icon}/>{label}</a>)}
      <button type="button" data-lucid-action="graph"><Icon name="graph"/>Grafo</button>
    </nav>
    <div class="lucid-hero">
      <div class="lucid-logo"><Logo/></div>
      <div><div class="lucid-kicker">PERSONAL KNOWLEDGE SYSTEM / QUARTZ</div>
      <a class="lucid-brand" href={root + "/"}>LUCID<span>.SYS</span>_</a>
      <div class="lucid-name">Guillermo Fernández Quesada</div>
      <div class="lucid-kicker">Technology · Knowledge · Curiosity</div></div>
    </div>
    <div class="lucid-path">02 / ~/{slug === "index" ? "index" : slug}.md</div>
  </header>
}
export function LucidFooter({basePath}: {basePath: string}) {
  const root = basePath.replace(/\/$/, "")
  return <section class="lucid-bottom" aria-label="Terminal y estado del sistema">
    <div class="lucid-shell" id="lucid-shell">
      <div class="lucid-panel-title">05 / LUCID SHELL — SIMULATED</div>
      <div class="lucid-shell-body">
        <pre id="lucid-output" role="log" aria-live="polite">{"LucidOS [OK]\nEscribe help para ver los comandos."}</pre>
        <form id="lucid-command-form">
          <label for="lucid-command">guest@lucid:~$</label>
          <input id="lucid-command" type="text" autoComplete="off" spellcheck={false} aria-label="Comando de terminal" placeholder="_" maxLength={200}/>
          <button type="submit">RUN</button>
        </form>
      </div>
    </div>
    <nav class="lucid-keys" aria-label="Atajos de funciones">
      <a href={root + "/"} data-lucid-key="F1">F1 Inicio</a>
      <a href={root + "/tecnologia"} data-lucid-key="F2">F2 Wiki</a>
      <button type="button" data-lucid-action="graph" data-lucid-key="F3">F3 Grafo</button>
      <button type="button" data-lucid-action="shell" data-lucid-key="F4">F4 Shell</button>
    </nav>
    <div class="lucid-status"><span>● SYSTEM ONLINE</span><span>UTF-8 | STATIC | VGA</span></div>
    <div class="lucid-credit">IBM VGA 8×16 — <a href="https://int10h.org/oldschool-pc-fonts/">VileR / The Ultimate Oldschool PC Font Pack</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Sin modificaciones</div>
  </section>
}
