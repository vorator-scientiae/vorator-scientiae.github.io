# Iconos de notas (Quartz y Obsidian)

## Una sola propiedad
Cada nota tiene un único identificador de icono en su frontmatter YAML:
```yaml
---
title: Kanban
icono: kanban
---
```

`icono` sustituye al antiguo `graphIcon` (que el grafo nativo no interpretaba).
El grafo, las URLs y el contenido de las notas no cambian. Las 33 notas existentes
se han migrado, reutilizando el arte original de los atlas y los PNG individuales.
Los estados de revisión humana se conservan: no se modificó el contenido editorial
de las notas, salvo la descripción técnica de esta propiedad.

El catálogo compartido es [content/note-icons/catalog.json](content/note-icons/catalog.json).
Rutas relativas al directorio de contenido/vault. Cada ID enlaza a un PNG individual de
64 × 64 px; se pueden reutilizar iconos en varias notas. Las imágenes se extraen de los
recursos del propio proyecto sin reescalado. Los atlas originales permanecen
porque todavía se usan en las tarjetas del explorador y avisos editoriales (fuera de #2).

### Añadir, sustituir o quitar
1. Guarda un PNG de pixel art en `content/note-icons/`, idealmente 64 × 64 con fondo
   transparente. Usa nombres ASCII en minúsculas, dígitos y guiones.
2. Añade al JSON la pareja `"mi-icono": "mi-icono.png"` (respeta las comas).
3. Asigna `icono: mi-icono` a la nota. No insertes el icono como imagen en el Markdown.
4. Sustituye un PNG manteniendo su nombre para actualizar las notas que lo usan.
   Borra la propiedad para quitar el icono. Un ID desconocido, un catálogo inválido
   o un archivo inexistente significa «sin icono», nunca un enlace roto.

Las menciones usan el icono de la **nota de destino**, no de la etiqueta visible
(`[[productividad/kanban|Tablero de tareas]]`). El alias, el texto y la navegación
no se reescriben. En Quartz se respeta la resolución de enlaces nativa (`data-slug`).
No se modifica el explorador, el grafo ni los callouts.

## Obsidian (local y sin conexión)
El [README de instalación](content/.obsidian/plugins/vorator-note-icons/README.md)
explica cómo instalar el ZIP del plugin con su catálogo desde GitHub.

Abre `content/` como vault o sincroniza su contenido con tu vault. El plugin viene
preparado en
[`content/.obsidian/plugins/vorator-note-icons/`](content/.obsidian/plugins/vorator-note-icons/).
Si el vault está en otra ubicación, copia esa carpeta completa a
`.obsidian/plugins/vorator-note-icons/` en la raíz del vault. Si el proyecto
está en una subcarpeta de ese vault, deja `note-icons/` junto a las notas del
sitio, dentro de `content/`. El plugin usa el catálogo más cercano en las
carpetas ascendentes de cada nota. Si copias las notas sueltas a la raíz del
vault, coloca allí también `note-icons/`.

1. Abre Ajustes → Plugins de la comunidad; desactiva el modo restringido si procede.
2. Activa **Vorator Scientiae – Iconos de notas**. Si no aparece, reinicia Obsidian.
3. En Apariencia, activa «Mostrar título en línea» si quieres ver el icono del título.
4. Cambia entre lectura y vista previa en vivo. En modo fuente no se añaden widgets.
   No requiere red, npm, servicio externo ni acceso fuera del vault.

No se versionan ajustes privados ni la lista de plugins activados; los tres archivos
de esta carpeta son el plugin distribuible. Para actualizarlo, desactívalo, sustituye
`main.js`, `manifest.json` y `styles.css`, y vuelve a activarlo. Se puede desactivar
sin tocar ninguna nota. El catálogo se vuelve a cargar automáticamente al editarlo.

La vista de lectura usa posprocesado de Markdown y enlaces nativos; Live Preview
usa decoraciones de CodeMirror 6 en las posiciones de enlaces que indexa Obsidian.
Al renombrar o editar metadatos, se refrescan las vistas sin insertar texto ni duplicar
iconos. Mientras Obsidian reindexa un documento editado puede haber un breve retraso.

## Quartz
La integración es de renderizado estático (CSS por página), con los iconos publicados
por el emisor de recursos incluso bajo `publishAssets: referenced`. La navegación SPA
no necesita scripts adicionales. Para probar cambios de catálogo/metadatos durante
desarrollo, haz una compilación completa; el despliegue de Pages ya lo hace.

```sh
node --test tests/obsidian-note-icons.test.cjs
npx tsx --test quartz/util/noteIcons.test.ts
npx quartz build
```

La prueba manual en Obsidian (escritorio y móvil) debe incluir:
- abrir Kanban, luego otra nota que lo enlaza con y sin alias;
- alternar lectura y vista previa en vivo, y desconectar la red;
- quitar el icono, asignar un ID desconocido, quitar temporalmente el PNG;
- enlazar una nota de una subcarpeta con espacios, acentos y un encabezado;
- renombrar esa nota con la actualización de enlaces de Obsidian habilitada;
- desactivar el plugin: no debe quedar icono ni alterarse el Markdown.
