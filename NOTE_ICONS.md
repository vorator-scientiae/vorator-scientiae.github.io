# Iconos de notas (Quartz y Obsidian)

## Una sola propiedad

Guarda el PNG en `content/note-icons/` y escribe su nombre en el frontmatter:

```yaml
---
title: Alemán
icono: aleman.png
---
```

Usa minúsculas ASCII, dígitos y guiones en los nombres. Conserva la resolución nativa del dibujo, con lienzo cuadrado y fondo transparente. El estilo puede ser pixel art o retro, pero no reduzcas el PNG a 64 × 64 px ni cuantices su paleta para simularlo. Quartz y Obsidian ajustan el tamaño visual (32 o 64 px) mediante CSS, sin alterar el archivo. Puedes reutilizar un PNG en
varias notas y reemplazarlo conservando su nombre. Borra la propiedad para
quitar el icono. Para las notas académicas de la UNED, puedes usar `icono: uned.png`.
Si el PNG no existe, la nota y sus enlaces se muestran sin
icono. Los valores antiguos como `icono: aleman` se leen como `aleman.png`.
Si usabas un alias personalizado, sustituye ese alias por el nombre del archivo PNG.

Las menciones usan el icono de la **nota de destino**, no de la etiqueta visible
(`[[productividad/kanban|Tablero de tareas]]`). El alias, el texto y la navegación
no se reescriben. En Quartz se respeta la resolución de enlaces nativa (`data-slug`).
Las tarjetas de listas también usan el mismo PNG, si está disponible. Se conservan los iconos genéricos de estas tarjetas como respaldo. No se modifica el explorador, el grafo ni los callouts.

## Obsidian (local y sin conexión)
El [README de instalación](content/.obsidian/plugins/vorator-note-icons/README.md)
explica cómo instalar el ZIP del plugin con sus iconos desde GitHub.

Abre `content/` como vault o sincroniza su contenido con tu vault. El plugin viene
preparado en
[`content/.obsidian/plugins/vorator-note-icons/`](content/.obsidian/plugins/vorator-note-icons/).
Si el vault está en otra ubicación, copia esa carpeta completa a
`.obsidian/plugins/vorator-note-icons/` en la raíz del vault. Si el proyecto
está en una subcarpeta de ese vault, deja `note-icons/` junto a las notas del
sitio, dentro de `content/`. El plugin busca el PNG en las carpetas
`note-icons/` desde la nota hacia la raíz y usa la primera coincidencia. Si
copias las notas sueltas a la raíz del vault, coloca allí también `note-icons/`.

1. Abre Ajustes → Plugins de la comunidad; desactiva el modo restringido si procede.
2. Activa **Vorator Scientiae – Iconos de notas**. Si no aparece, reinicia Obsidian.
3. En Apariencia, activa «Mostrar título en línea» si quieres ver el icono del título.
4. Cambia entre lectura y vista previa en vivo. En modo fuente no se añaden widgets.
   No requiere red, npm, servicio externo ni acceso fuera del vault.

No se versionan ajustes privados ni la lista de plugins activados; los tres archivos
de esta carpeta son el plugin distribuible. Para actualizarlo, desactívalo, sustituye
`main.js`, `manifest.json` y `styles.css`, y vuelve a activarlo. Se puede desactivar
sin tocar ninguna nota.

La vista de lectura usa posprocesado de Markdown y enlaces nativos; Live Preview
usa decoraciones de CodeMirror 6 en las posiciones de enlaces que indexa Obsidian.
Al renombrar o editar metadatos, se refrescan las vistas sin insertar texto ni duplicar
iconos. Mientras Obsidian reindexa un documento editado puede haber un breve retraso.

Con el título en línea activado, Obsidian muestra y permite editar `title` desde
el encabezado en Lectura y Vista previa en vivo. Al vaciarlo se recupera el
nombre del archivo. En modo Fuente se conserva el encabezado nativo y se puede
editar el YAML. Quartz sigue consumiendo el mismo `title`. Consulta el
[README del plugin](content/.obsidian/plugins/vorator-note-icons/README.md).

## Quartz
La integración es de renderizado estático (CSS por página), con los iconos publicados
por el emisor de recursos incluso bajo `publishAssets: referenced`. La navegación SPA
no necesita scripts adicionales. Para probar cambios de iconos o metadatos durante
desarrollo, haz una compilación completa; el despliegue de Pages ya lo hace.

```sh
node --test tests/obsidian-note-icons.test.cjs
npx tsx --test quartz/util/noteIcons.test.ts
npx quartz build
```

La prueba manual en Obsidian (escritorio y móvil) debe incluir:
- abrir Kanban, luego otra nota que lo enlaza con y sin alias;
- alternar lectura y vista previa en vivo, y desconectar la red;
- quitar el icono, asignar un nombre de PNG inexistente, quitar temporalmente el PNG;
- enlazar una nota de una subcarpeta con espacios, acentos y un encabezado;
- renombrar esa nota con la actualización de enlaces de Obsidian habilitada;
- desactivar el plugin: no debe quedar icono ni alterarse el Markdown.
