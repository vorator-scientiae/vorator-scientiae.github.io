const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const pluginFile = path.join(__dirname, "../content/.obsidian/plugins/vorator-note-icons/main.js");
const editorInfoField = Symbol("editorInfoField");
const editorLivePreviewField = Symbol("editorLivePreviewField");
class TFile {
  constructor(path) {
    this.path = path;
    this.extension = path.split(".").pop();
  }
}
class WidgetType {}
const Decoration = {
  none: [],
  widget: spec => ({ range: from => ({ from, spec }) }),
  set: ranges => ranges,
};
const pluginModule = { exports: {} };
vm.runInNewContext(fs.readFileSync(pluginFile, "utf8"), {
  module: pluginModule,
  require: name => ({
    obsidian: {
      Plugin: class {}, MarkdownView: class {}, TFile, editorInfoField, editorLivePreviewField,
      parseLinktext: link => ({ path: link.split("#")[0] }),
    },
    "@codemirror/view": { Decoration, WidgetType, ViewPlugin: {} },
    "@codemirror/state": { StateEffect: {} },
  })[name],
});

function fixture() {
  const instance = new pluginModule.exports();
  const file = new TFile("productividad/Kanban.md");
  const source = new TFile("carpeta/Nota de origen.md");
  const png = new TFile("note-icons/kanban.png");
  const cache = new Map([
    [file, { frontmatter: { icono: "kanban" } }],
    [source, { links: [] }],
  ]);
  let target = file;
  instance.app = {
    metadataCache: {
      getFileCache: f => cache.get(f),
      getFirstLinkpathDest: (p, s) => {
        assert.equal(s, source.path);
        return p === target.path.replace(/\.md$/, "") || p === "Kanban" ? target : null;
      },
    },
    vault: {
      getFiles: () => [new TFile("note-icons/catalog.json")],
      getAbstractFileByPath: p => p === png.path ? png : null,
      getResourcePath: f => "app://local/" + f.path,
      adapter: { read: async () => '{"kanban":"kanban.png","bad":"../outside.png"}' },
    },
  };
  instance.catalogs = new Map([["", new Map([["kanban", png.path]])]]);
  instance.revision = 0;
  instance.scheduleRefresh = () => {};
  return { instance, source, file, png, cache };
}

test("same local catalog, unknown and missing files, encoded paths and headings", async () => {
  const { instance, source, file, png, cache } = fixture();
  await instance.loadCatalog();
  assert.equal(instance.catalogs.get("").size, 1);
  assert.equal(instance.target("productividad/Kanban#Tablero", source.path), file);
  assert.equal(instance.iconUrl(file), "app://local/" + png.path);
  file.path = "productividad/Tablero ágil.md";
  assert.equal(instance.target("productividad/Tablero%20%C3%A1gil#Ejemplo", source.path), file);
  assert.equal(instance.target("productividad/Kanban", source.path), null);
  assert.equal(instance.target("https://example.com/note", source.path), null);
  cache.get(file).frontmatter.icono = "desconocido";
  assert.equal(instance.iconUrl(file), null);
  cache.get(file).frontmatter.icono = "kanban";
  png.path = "note-icons/renamed.png";
  assert.equal(instance.iconUrl(file), null);
});

test("notes in a nested site use its catalog, while other notes use the vault catalog", async () => {
  const { instance, source, file, png, cache } = fixture();
  const prefix = "Vorator científico/content/";
  file.path = prefix + file.path;
  const nestedPng = new TFile(prefix + "note-icons/tablero.png");
  instance.app.vault.getFiles = () => [
    new TFile("note-icons/catalog.json"),
    new TFile(prefix + "note-icons/catalog.json"),
  ];
  instance.app.vault.adapter.read = async path =>
    path.startsWith(prefix) ? '{"kanban":"tablero.png"}' : '{"kanban":"kanban.png"}';
  instance.app.vault.getAbstractFileByPath = path =>
    [png, nestedPng].find(icon => icon.path === path);
  cache.get(source).frontmatter = { icono: "kanban" };
  await instance.loadCatalog();
  assert.equal(instance.iconUrl(file), "app://local/" + nestedPng.path);
  assert.equal(instance.iconUrl(source), "app://local/" + png.path);

  instance.app.vault.adapter.read = async () => '{';
  await instance.loadCatalog();
  assert.equal(instance.iconUrl(file), null);
});

test("reading view is idempotent: no inserted text or duplicate icons", () => {
  const { instance, source, file, cache } = fixture();
  const classes = new Set(), styles = new Map();
  const link = {
    getAttribute: name => name === "data-href" ? "Kanban" : null,
    classList: { add: c => classes.add(c), remove: c => classes.delete(c) },
    style: { setProperty: (k,v) => styles.set(k,v), removeProperty: k => styles.delete(k) },
  };
  instance.decorateLink(link, source.path);
  instance.decorateLink(link, source.path);
  assert.equal(classes.size, 1);
  assert.equal(styles.size, 1);
  cache.get(file).frontmatter.icono = "missing";
  instance.decorateLink(link, source.path);
  assert.equal(classes.size, 0);
  assert.equal(styles.size, 0);
});

test("live preview decorates the parsed alias once; stale cache and source mode do not decorate", () => {
  const { instance, source, cache } = fixture();
  const original = "[[Kanban|Tablero]]";
  cache.get(source).links.push({ link: "Kanban", original, position: {
    start: { line: 0, col: 0 }, end: { line: 0, col: original.length },
  } });
  let text = original, live = true;
  const view = {
    visibleRanges: [{ from: 0, to: original.length }],
    state: {
      field: field => field === editorInfoField ? { file: source } :
        field === editorLivePreviewField ? live : null,
      doc: {
        lines: 1, line: () => ({ from: 0, length: text.length }),
        sliceString: (from, to) => text.slice(from, to),
      },
    },
  };
  assert.equal(instance.decorations(view).length, 1);
  assert.equal(instance.decorations(view)[0].spec.widget.url, "app://local/note-icons/kanban.png");
  assert.equal(instance.decorations(view).length, 1);
  text = "[[Kanban|Cambios]]";
  assert.equal(instance.decorations(view).length, 0);
  live = false; text = original;
  assert.equal(instance.decorations(view).length, 0);
});
