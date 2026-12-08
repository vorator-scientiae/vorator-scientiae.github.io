import { siteBasePath } from "../../util/basePath"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "../types"

const NotFound: QuartzComponent = ({ cfg, ctx }: QuartzComponentProps) => {
  const url = new URL(`https://${cfg.baseUrl ?? "example.com"}`)
  const baseDir = ctx.argv.serve ? `${siteBasePath(ctx.argv)}/` : url.pathname

  return (
    <article class="bsod-404">
      <style>{`
        @font-face { font-family: "BSOD IBM VGA"; src: url("${baseDir.replace(/\/?$/, "/")}static/fonts/IBM-VGA-8x16.woff") format("woff"); font-style: normal; font-weight: normal; font-display: block; }
        .bsod-404 { --bsod-bg: #0000aa; --bsod-fg: #ffffff; --bsod-label: #c0c0c0; position: fixed; inset: 0; z-index: 2147483647; overflow: auto; box-sizing: border-box; background: var(--bsod-bg) !important; color: var(--bsod-fg); font: 18px/1.5 "BSOD IBM VGA", "Courier New", monospace; padding: 32px 20px; display: flex; flex-direction: column; align-items: center; }
        html:has(.bsod-404), html:has(.bsod-404) body { background: #0000aa !important; }
        html[data-workspace-theme="green"]:has(.bsod-404), html[data-workspace-theme="green"]:has(.bsod-404) body { background: #000000 !important; }
        html[data-workspace-theme="amber"]:has(.bsod-404), html[data-workspace-theme="amber"]:has(.bsod-404) body { background: #000000 !important; }
        .bsod-404, .bsod-404 * { font-family: "BSOD IBM VGA", "Courier New", monospace !important; }
        .bsod-404 .bsod-content { width: min(100%, 760px); margin: auto; }
        .bsod-404 h1 { font: inherit; font-weight: bold; text-align: center; color: var(--bsod-fg); margin: 0 0 24px; }
        .bsod-404 h1 span { background: var(--bsod-label); color: var(--bsod-bg); padding: 2px 12px; }
        .bsod-404 p { color: var(--bsod-fg); font: inherit; }
        .bsod-404 a, .bsod-404 a:visited { color: var(--bsod-fg); text-decoration: underline; background: transparent; font: inherit; }
        .bsod-404 a:focus-visible { outline: 2px solid var(--bsod-fg); outline-offset: 4px; }
        .bsod-404 img { display: block; width: min(256px, 70vw); height: auto; margin: 20px auto; image-rendering: pixelated; }
        html[data-workspace-theme="green"] .bsod-404 { --bsod-bg: #000000; --bsod-fg: #55ff55; --bsod-label: #55ff55; }
        html[data-workspace-theme="amber"] .bsod-404 { --bsod-bg: #000000; --bsod-fg: #ffbf55; --bsod-label: #ffbf55; }
        html[data-workspace-theme="green"] .bsod-404 img,
        html[data-workspace-theme="amber"] .bsod-404 img { filter: grayscale(1) brightness(.8) sepia(1) saturate(4); }
        html[data-workspace-theme="green"] .bsod-404 img { filter: grayscale(1) brightness(.8) sepia(1) saturate(4) hue-rotate(65deg); }
        .bsod-404 .bsod-end { text-align: center; }
        @media (max-width: 480px) { .bsod-404 { font-size: 15px; padding: 20px 16px; } }
      `}</style>
      <div class="bsod-content">
        <h1><span>Vorator Scientiae</span></h1>
        <p>Se ha producido un error 404: PAGE_NOT_FOUND.</p>
        <p>Esa página que has solicitado no existe... todavía.</p>
        <p>Si crees que debería existir, <a id="bsod-issue" href="https://github.com/vorator-scientiae/vorator-scientiae.github.io/issues/new">crea una incidencia en el repositorio</a> y la investigaré.</p>
        <img src={baseDir.replace(/\/?$/, "/") + "static/Pixel-Art-Figur%20mit%20Kapuze%20und%20Ordnern.png"} alt="Personaje con capucha y mascarilla encogiéndose de hombros entre hojas y carpetas" />
        <p>* <a href="#" id="bsod-back">Pulsa ESC para volver a la página anterior.</a></p>
        <p>* <a href={baseDir} id="bsod-home">Pulsa cualquier otra tecla para volver al inicio.</a></p>
        <p>* <a id="bsod-issue-key" href="https://github.com/vorator-scientiae/vorator-scientiae.github.io/issues/new">Pulsa ENTER para crear una incidencia.</a></p>
        <p class="bsod-end">Presiona cualquier tecla para continuar _</p>
      </div>
      <script
        dangerouslySetInnerHTML={{
          __html: `
          try {
            var storedTheme = localStorage.getItem("workspace-theme");
            if (["vga", "edit", "cga", "green", "amber", "chicago", "aero"].includes(storedTheme)) {
              document.documentElement.dataset.workspaceTheme = storedTheme;
            }
          } catch (_) {}
          var issue = document.getElementById("bsod-issue");
          var issueKey = document.getElementById("bsod-issue-key");
          if (issue && issueKey) {
            var requestedPage = window.location.origin + window.location.pathname;
            var issueUrl = new URL(issue.href);
            issueUrl.searchParams.set("title", "Página no encontrada: " + window.location.pathname);
            issueUrl.searchParams.set("body", "Página solicitada: " + requestedPage + "\\n\\nMotivo por el que debería existir:\\n");
            issue.href = issueKey.href = issueUrl.href;
          }
          function goBack() {
            window.history.back();
          }
          var back = document.getElementById("bsod-back");
          if (back) back.addEventListener("click", function(event) {
            event.preventDefault();
            goBack();
          });
          window.addEventListener("keydown", function(event) {
            if (event.key !== "Escape" || !document.querySelector(".bsod-404")) return;
            event.preventDefault();
            event.stopImmediatePropagation();
            if (!event.repeat && !event.isComposing) goBack();
          }, true);
          document.addEventListener("keydown", function(event) {
            var home = document.getElementById("bsod-home");
            var report = document.getElementById("bsod-issue");
            if (!home || !report || event.defaultPrevented || event.repeat || event.isComposing || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
            if (["Tab", "Shift", "Control", "Alt", "Meta", "CapsLock", "NumLock", "ScrollLock", "AltGraph", "Fn", "ContextMenu"].includes(event.key) || /^F[0-9]+$/.test(event.key)) return;
            if (event.key === "Escape") return;
            if (document.activeElement !== document.body && document.activeElement !== document.documentElement) return;
            event.preventDefault();
            window.location.assign(event.key === "Enter" ? report.href : home.href);
          });
          if (typeof fetchData !== "undefined") {
            fetchData.then(function(index) {
              var basePath = document.body.dataset.basepath || "";
              if (basePath.length > 1 && basePath.endsWith("/")) {
                basePath = basePath.slice(0, -1);
              }
              var pathname = window.location.pathname;
              var hasBasePrefix = basePath.length > 1 && pathname.startsWith(basePath);
              if (hasBasePrefix) {
                pathname = pathname.slice(basePath.length);
              }
              if (pathname.startsWith("/")) {
                pathname = pathname.slice(1);
              }
              if (pathname.endsWith("/")) {
                pathname = pathname.slice(0, -1);
              }
              if (pathname.endsWith(".html")) {
                pathname = pathname.slice(0, -5);
              }
              if (pathname.endsWith("/index")) {
                pathname = pathname.slice(0, -6);
              }
              var lowered = pathname.toLowerCase();
              if (lowered !== pathname && index[lowered] != null) {
                var prefix = hasBasePrefix ? basePath : "";
                var target = prefix + (prefix.endsWith("/") ? "" : "/") + lowered;
                window.location.replace(target);
              }
            });
          }
          `,
        }}
      />
    </article>
  )
}

export default (() => NotFound) satisfies QuartzComponentConstructor
