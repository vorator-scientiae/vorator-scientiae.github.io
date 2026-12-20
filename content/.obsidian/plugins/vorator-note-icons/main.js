const { Plugin, MarkdownView, Notice, TFile, editorInfoField, editorLivePreviewField, parseLinktext } = require("obsidian");
const { StateEffect } = require("@codemirror/state");
const { Decoration, ViewPlugin, WidgetType } = require("@codemirror/view");

const DIRECTORY = "note-icons";
const isAsset = path => path?.split("/").includes(DIRECTORY);
const CLASS = "vorator-note-icon";
const HIDDEN_TITLE = "vorator-native-title-hidden";
const validIcon = /^[a-z0-9][a-z0-9-]*(?:\.png)?$/;
const singleLine = text => text.trim().replace(/\s*\r?\n\s*/g, " ");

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
  onload() {
    this.editors = new Set();
    this.headings = new Map();
    this.sources = new WeakMap();
    this.refreshEffect = StateEffect.define();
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
        plugin.scheduleRefresh();
      }
      update(update) {
        const modeChanged = update.startState.field(editorLivePreviewField, false) !==
          update.state.field(editorLivePreviewField, false);
        if (modeChanged) plugin.scheduleRefresh();
        if (update.docChanged || update.viewportChanged ||
            modeChanged ||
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
        if (isAsset(file.path) || isAsset(oldPath) || file.extension === "md" ||
            event === "rename" && !(file instanceof TFile)) {
          this.scheduleRefresh();
        }
      }));
    }
    this.registerEvent(this.app.workspace.on("layout-change", () => this.scheduleRefresh()));
    this.registerEvent(this.app.workspace.on("file-open", () => this.scheduleRefresh()));
    this.app.workspace.onLayoutReady(() => {
      if (!this.unloaded) this.scheduleRefresh();
    });
    this.scheduleRefresh();
  }

  iconUrl(file) {
    if (!(file instanceof TFile) || file.extension !== "md") return null;
    const name = this.app.metadataCache.getFileCache(file)?.frontmatter?.icono;
    if (typeof name !== "string" || !validIcon.test(name)) return null;
    const filename = name.endsWith(".png") ? name : name + ".png";
    const relative = DIRECTORY + "/" + filename;
    let root = file.path.slice(0, file.path.lastIndexOf("/") + 1);
    while (true) {
      const icon = this.app.vault.getAbstractFileByPath(root + relative);
      if (icon instanceof TFile) return this.app.vault.getResourcePath(icon);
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

  editorialTitle(file) {
    const title = this.app.metadataCache.getFileCache(file)?.frontmatter?.title;
    return (typeof title === "string" && title.trim()) || file.basename;
  }

  restoreHeading(view) {
    const heading = this.headings.get(view);
    if (!heading) return;
    heading.editor.onblur = null;
    heading.editor.remove();
    heading.native.classList.remove(HIDDEN_TITLE);
    this.headings.delete(view);
  }

  refreshHeading(view) {
    const file = view.file;
    const native = view.inlineTitleEl;
    const visible = file instanceof TFile && file.extension === "md" && native &&
      view.contentEl.contains(native) && (view.getMode() === "preview" || view.getState().source === false);
    let heading = this.headings.get(view);
    if (heading && (!visible || heading.file !== file || heading.native !== native)) {
      this.restoreHeading(view);
      heading = undefined;
    }
    if (!visible) return;

    if (!heading) {
      // Reuse Obsidian's theme class, with a separate editing element and no rename handlers.
      const editor = native.ownerDocument.createElement("div");
      editor.className = "inline-title vorator-editorial-title";
      editor.setAttribute("contenteditable", "plaintext-only");
      if (editor.contentEditable !== "plaintext-only") editor.contentEditable = "true";
      editor.spellcheck = native.spellcheck;
      editor.setAttribute("autocapitalize", "on");
      editor.setAttribute("enterkeyhint", "done");
      editor.setAttribute("role", "textbox");
      editor.setAttribute("aria-label", "Título editorial");
      heading = { native, editor, file, initial: null, draft: null, saving: false };
      this.headings.set(view, heading);
      editor.onfocus = () => {
        heading.initial = editor.textContent;
        heading.draft = null;
      };
      editor.oninput = () => {
        heading.initial ??= this.editorialTitle(file);
        heading.draft = editor.innerText;
      };
      editor.onblur = () => void this.saveHeading(heading);
      editor.onkeydown = event => {
        if (event.isComposing || (event.key !== "Enter" && event.key !== "Escape")) return;
        event.preventDefault();
        event.stopPropagation();
        if (event.key === "Escape") {
          heading.initial = null;
          editor.textContent = this.editorialTitle(file);
        } else {
          void this.saveHeading(heading);
        }
        editor.blur();
      };
      editor.onbeforeinput = event => {
        if (event.isComposing || !["insertLineBreak", "insertParagraph"].includes(event.inputType)) return;
        event.preventDefault();
        void this.saveHeading(heading);
        editor.blur();
      };
    }
    const { editor } = heading;
    if (native.nextElementSibling !== editor) native.after(editor);
    native.classList.add(HIDDEN_TITLE);
    if (heading.initial === null && !heading.saving) {
      const title = this.editorialTitle(file);
      if (editor.textContent !== title) editor.textContent = title;
    }
    this.decorate(editor, this.iconUrl(file));
  }

  async saveHeading(heading) {
    const { file, editor, initial } = heading;
    heading.initial = null;
    if (this.unloaded || initial === null || heading.saving) return;
    const title = singleLine(heading.draft ?? editor.innerText);
    if (title === singleLine(initial)) {
      this.scheduleRefresh();
      return;
    }
    heading.saving = true;
    const editable = editor.contentEditable;
    editor.contentEditable = "false";
    try {
      await this.app.fileManager.processFrontMatter(file, frontmatter => {
        if (title) frontmatter.title = title;
        else delete frontmatter.title;
      });
    } catch (error) {
      new Notice("No se pudo guardar el título de la nota.");
      console.error("Vorator: error al guardar el título editorial", error);
    } finally {
      heading.saving = false;
      editor.contentEditable = editable;
      this.scheduleRefresh();
    }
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
      const closed = new Set(this.headings.keys());
      this.app.workspace.iterateAllLeaves(leaf => {
        const view = leaf.view;
        if (!(view instanceof MarkdownView) || !view.file) return;
        closed.delete(view);
        this.refreshHeading(view);
        for (const link of view.contentEl.querySelectorAll(".markdown-reading-view a.internal-link")) {
          const source = this.sources.get(link);
          this.decorateLink(link, source instanceof TFile ? source.path : source || view.file.path);
        }
      });
      for (const view of closed) this.restoreHeading(view);
      for (const view of this.editors) view.dispatch({ effects: this.refreshEffect.of(null) });
    }, 40);
  }

  onunload() {
    this.unloaded = true;
    if (this.timer !== null) clearTimeout(this.timer);
    for (const view of this.headings.keys()) this.restoreHeading(view);
    this.app.workspace.iterateAllLeaves(leaf => {
      if (!(leaf.view instanceof MarkdownView)) return;
      for (const el of leaf.view.contentEl.querySelectorAll("." + CLASS)) this.decorate(el, null);
    });
    this.editors.clear();
  }
};
