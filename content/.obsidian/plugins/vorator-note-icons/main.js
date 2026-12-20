const { Plugin, MarkdownView, TFile, editorInfoField, editorLivePreviewField, parseLinktext } = require("obsidian");
const { StateEffect } = require("@codemirror/state");
const { Decoration, ViewPlugin, WidgetType } = require("@codemirror/view");

const DIRECTORY = "note-icons";
const CATALOG = DIRECTORY + "/catalog.json";
const isCatalog = path => path === CATALOG || path?.endsWith("/" + CATALOG);
const isAsset = path => path?.startsWith(DIRECTORY + "/") || path?.includes("/" + DIRECTORY + "/");
const CLASS = "vorator-note-icon";
const validId = /^[a-z0-9][a-z0-9-]*$/;
const validFile = /^[a-z0-9][a-z0-9-]*\.png$/;

class IconWidget extends WidgetType {
  constructor(url) {
    super();
    this.url = url;
  }
  eq(other) { return this.url === other.url; }
  toDOM(view) {
    const img = view.dom.ownerDocument.createElement("img");
    img.className = "vorator-note-icon-widget";
    img.src = this.url;
    img.alt = "";
    img.setAttribute("aria-hidden", "true");
    img.draggable = false;
    img.addEventListener("error", () => { img.hidden = true; }, { once: true });
    return img;
  }
  ignoreEvent() { return true; }
}

module.exports = class NoteIcons extends Plugin {
  async onload() {
    this.catalogs = new Map();
    this.editors = new Set();
    this.sources = new WeakMap();
    this.refreshEffect = StateEffect.define();
    this.revision = 0;
    this.unloaded = false;
    this.timer = null;
    const plugin = this;

    this.registerMarkdownPostProcessor((el, ctx) => {
      const source = plugin.app.vault.getAbstractFileByPath(ctx.sourcePath);
      for (const link of el.querySelectorAll("a.internal-link")) {
        plugin.sources.set(link, source instanceof TFile ? source : ctx.sourcePath);
        plugin.decorateLink(link, ctx.sourcePath);
      }
    });

    this.registerEditorExtension(ViewPlugin.fromClass(class {
      constructor(view) {
        this.view = view;
        plugin.editors.add(view);
        this.decorations = plugin.decorations(view);
      }
      update(update) {
        if (update.docChanged || update.viewportChanged ||
            update.startState.field(editorLivePreviewField, false) !== update.state.field(editorLivePreviewField, false) ||
            update.startState.field(editorInfoField, false)?.file !== update.state.field(editorInfoField, false)?.file ||
            update.transactions.some(t => t.effects.some(e => e.is(plugin.refreshEffect)))) {
          this.decorations = plugin.decorations(update.view);
        }
      }
      destroy() { plugin.editors.delete(this.view); }
    }, { decorations: instance => instance.decorations }));

    this.registerEvent(this.app.metadataCache.on("changed", () => this.scheduleRefresh()));
    this.registerEvent(this.app.metadataCache.on("resolved", () => this.scheduleRefresh()));
    for (const event of ["create", "modify", "delete", "rename"]) {
      this.registerEvent(this.app.vault.on(event, (file, oldPath) => {
        if (isCatalog(file.path) || isCatalog(oldPath) || event === "rename" && !(file instanceof TFile)) {
          void this.loadCatalog();
        } else if (isAsset(file.path) || isAsset(oldPath) || file.extension === "md") {
          this.scheduleRefresh();
        }
      }));
    }
    this.registerEvent(this.app.workspace.on("layout-change", () => this.scheduleRefresh()));
    this.registerEvent(this.app.workspace.on("file-open", () => this.scheduleRefresh()));
    this.app.workspace.onLayoutReady(() => {
      if (!this.unloaded) this.scheduleRefresh();
    });
    await this.loadCatalog();
  }

  async loadCatalog() {
    const revision = ++this.revision;
    const catalogs = new Map();
    const paths = this.app.vault.getFiles().map(file => file.path).filter(isCatalog);
    await Promise.all(paths.map(async path => {
      const root = path.slice(0, -CATALOG.length);
      const entries = new Map();
      catalogs.set(root, entries);
      try {
        const value = JSON.parse(await this.app.vault.adapter.read(path));
        if (value && typeof value === "object" && !Array.isArray(value)) {
          for (const [id, file] of Object.entries(value)) {
            if (validId.test(id) && typeof file === "string" && validFile.test(file)) {
              entries.set(id, root + DIRECTORY + "/" + file);
            }
          }
        }
      } catch { /* missing/invalid catalog: notes remain unchanged */ }
    }));
    if (this.unloaded || revision !== this.revision) return;
    this.catalogs = catalogs;
    this.scheduleRefresh();
  }

  iconUrl(file) {
    if (!(file instanceof TFile) || file.extension !== "md") return null;
    const id = this.app.metadataCache.getFileCache(file)?.frontmatter?.icono;
    if (typeof id !== "string") return null;
    let root = file.path.slice(0, file.path.lastIndexOf("/") + 1);
    while (true) {
      const catalog = this.catalogs.get(root);
      if (catalog) {
        const path = catalog.get(id);
        const icon = path && this.app.vault.getAbstractFileByPath(path);
        return icon instanceof TFile ? this.app.vault.getResourcePath(icon) : null;
      }
      if (!root) return null;
      root = root.slice(0, root.lastIndexOf("/", root.length - 2) + 1);
    }
  }

  target(linktext, sourcePath) {
    if (!linktext) return null;
    const { path } = parseLinktext(linktext);
    if (!path || /^[a-z][a-z0-9+.-]*:|^\/\//i.test(path)) return null;
    let file = this.app.metadataCache.getFirstLinkpathDest(path, sourcePath);
    // Markdown links may contain percent escapes; Obsidian's resolver always gets first say.
    if (!file) {
      try {
        const decoded = decodeURIComponent(path);
        if (decoded !== path) file = this.app.metadataCache.getFirstLinkpathDest(decoded, sourcePath);
      } catch { /* invalid escape */ }
    }
    return file;
  }

  decorate(el, url) {
    if (!url) {
      el.classList.remove(CLASS);
      el.style.removeProperty("--vorator-note-icon-url");
      return;
    }
    el.classList.add(CLASS);
    el.style.setProperty("--vorator-note-icon-url", "url(" + JSON.stringify(url) + ")");
  }

  decorateLink(link, sourcePath) {
    const text = link.getAttribute("data-href") || link.getAttribute("href");
    this.decorate(link, this.iconUrl(this.target(text, sourcePath)));
  }

  decorations(view) {
    const state = view.state;
    const file = state.field(editorInfoField, false)?.file;
    if (!state.field(editorLivePreviewField, false) || !(file instanceof TFile)) return Decoration.none;
    const links = this.app.metadataCache.getFileCache(file)?.links || [];
    const ranges = [];
    const seen = new Set();
    for (const entry of links) {
      // Use Obsidian's parsed link positions instead of regexing code blocks, embeds or comments.
      const start = entry.position.start, end = entry.position.end;
      if (start.line >= state.doc.lines || end.line >= state.doc.lines) continue;
      const sl = state.doc.line(start.line + 1), el = state.doc.line(end.line + 1);
      if (start.col > sl.length || end.col > el.length) continue;
      const from = sl.from + start.col, to = el.from + end.col;
      if (!view.visibleRanges.some(r => from >= r.from && from <= r.to) || seen.has(from)) continue;
      // Metadata indexing is asynchronous; never decorate the wrong token while typing.
      const original = state.doc.sliceString(from, to);
      if (original !== entry.original || !original.startsWith("[") || original.startsWith("![")) continue;
      const url = this.iconUrl(this.target(entry.link, file.path));
      if (url) {
        seen.add(from);
        ranges.push(Decoration.widget({ widget: new IconWidget(url), side: -1 }).range(from));
      }
    }
    return Decoration.set(ranges, true);
  }

  scheduleRefresh() {
    if (this.unloaded || this.timer !== null) return;
    this.timer = setTimeout(() => {
      this.timer = null;
      if (this.unloaded) return;
      this.app.workspace.iterateAllLeaves(leaf => {
        const view = leaf.view;
        if (!(view instanceof MarkdownView) || !view.file) return;
        for (const title of view.contentEl.querySelectorAll(".inline-title")) {
          this.decorate(title, this.iconUrl(view.file));
        }
        for (const link of view.contentEl.querySelectorAll(".markdown-reading-view a.internal-link")) {
          const source = this.sources.get(link);
          this.decorateLink(link, source instanceof TFile ? source.path : source || view.file.path);
        }
      });
      for (const view of this.editors) view.dispatch({ effects: this.refreshEffect.of(null) });
    }, 40);
  }

  onunload() {
    this.unloaded = true;
    if (this.timer !== null) clearTimeout(this.timer);
    this.app.workspace.iterateAllLeaves(leaf => {
      if (!(leaf.view instanceof MarkdownView)) return;
      for (const el of leaf.view.contentEl.querySelectorAll("." + CLASS)) this.decorate(el, null);
    });
    this.editors.clear();
  }
};
