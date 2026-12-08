import { siteBasePath } from "../../util/basePath"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "../types"

const NotFound: QuartzComponent = ({ cfg, ctx }: QuartzComponentProps) => {
  const url = new URL(`https://${cfg.baseUrl ?? "example.com"}`)
  const baseDir = ctx.argv.serve ? `${siteBasePath(ctx.argv)}/` : url.pathname

  return (
    <article class="bsod-404">
      <style>{`
        .bsod-404 { position: fixed; inset: 0; z-index: 2147483647; overflow: auto; box-sizing: border-box; background: #0000aa; color: white; font: 18px/1.5 "Lucida Console", "Courier New", monospace; padding: 32px 20px; display: flex; flex-direction: column; align-items: center; }
        .bsod-404 .bsod-content { width: min(100%, 760px); margin: auto; }
        .bsod-404 h1 { font: inherit; font-weight: bold; text-align: center; color: white; margin: 0 0 24px; }
        .bsod-404 h1 span { background: #c0c0c0; color: #0000aa; padding: 2px 12px; }
        .bsod-404 p { color: white; font: inherit; }
        .bsod-404 a, .bsod-404 a:visited { color: white; text-decoration: underline; background: transparent; font: inherit; }
        .bsod-404 a:focus-visible { outline: 2px solid white; outline-offset: 4px; }
        .bsod-404 img { display: block; width: min(256px, 70vw); height: auto; margin: 20px auto; image-rendering: pixelated; }
        .bsod-404 .bsod-end { text-align: center; }
        @media (max-width: 480px) { .bsod-404 { font-size: 15px; padding: 20px 16px; } }
      `}</style>
      <div class="bsod-content">
        <h1><span>Vorator Scientiae</span></h1>
        <p>Se ha producido un error 404: PAGE_NOT_FOUND.</p>
        <p>Esa página que has solicitado no existe... todavía.</p>
        <p>Si crees que debería existir, <a href="https://github.com/vorator-scientiae/vorator-scientiae.github.io/issues/new">crea una incidencia en el repositorio</a> y la investigaré.</p>
        <img src={baseDir.replace(/\/?$/, "/") + "static/Pixel-Art-Figur%20mit%20Kapuze%20und%20Ordnern.png"} alt="Personaje con capucha y mascarilla encogiéndose de hombros entre hojas y carpetas" />
        <p>* <a href={baseDir} id="bsod-home">Pulsa ENTER para volver al inicio.</a></p>
        <p class="bsod-end">Presiona ENTER para continuar _</p>
      </div>
      <script
        dangerouslySetInnerHTML={{
          __html: `
          document.addEventListener("keydown", function(event) {
            var home = document.getElementById("bsod-home");
            if (home && event.key === "Enter" && !event.defaultPrevented && !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey && (document.activeElement === document.body || document.activeElement === document.documentElement)) {
              event.preventDefault();
              window.location.assign(home.href);
            }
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
