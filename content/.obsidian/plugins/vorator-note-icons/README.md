# Vorator Scientiae – Títulos e iconos para Obsidian

Usa la propiedad `title` como título en línea editable y muestra el icono
indicado por `icono` junto al encabezado y en los enlaces internos, incluidos
los wikienlaces con alias. Funciona sin conexión en Lectura y Vista previa en vivo.

## Instalación manual

1. Obtén la carpeta del plugin en `content/.obsidian/plugins/vorator-note-icons/`
   de tu copia del repositorio o descomprime el ZIP de la versión 1.2.0.
2. Copia la carpeta `vorator-note-icons/` dentro de `.obsidian/plugins/` de tu
   bóveda. Crea `plugins/` si no existe. Comprueba que `main.js`,
   `manifest.json` y `styles.css` queden directamente dentro de
   `.obsidian/plugins/vorator-note-icons/`.
3. Si vas a usar los iconos en tus propias notas, copia `note-icons/` a la
   raíz de la bóveda o a la carpeta que contiene esas notas. Si ya tienes una
   copia de Vorator, usa la carpeta `note-icons/` que ya existe dentro de `content/`.
4. En Obsidian, abre **Ajustes → Plugins de la comunidad** y activa
   **Vorator Scientiae – Iconos de notas**. Si es necesario, habilita los
   plugins de la comunidad y vuelve a abrir Obsidian para que detecte el plugin.
5. Activa **Mostrar título en línea** en **Ajustes → Apariencia** para usar el
   encabezado editorial y ver su icono.

## Editar el título editorial

Haz clic o toca el encabezado. Pulsa Intro o sal del campo para guardar, o
pulsa Escape para descartar. Si lo vacías, el plugin elimina `title` y muestra
el nombre del archivo. También lo muestra si `title` falta, está vacío o no
es texto. Obsidian guarda el cambio mediante `processFrontMatter`, que puede
normalizar el formato del YAML.

Mientras está visible el encabezado editorial, el panel de propiedades de esa
nota oculta la fila `title`. En modo Fuente puedes editar el YAML directamente
y usas el encabezado nativo. Para renombrar el archivo, usa el explorador. Las
pestañas, los enlaces, el grafo y la URL siguen usando sus reglas habituales.

El encabezado reutiliza los estilos del tema y depende del DOM del encabezado y
del panel de propiedades de Obsidian. La comprobación de interfaz se realiza
en escritorio. La edición también está disponible para pantallas táctiles, con
guardado al salir del campo.

## Asignar un icono

Añade a la nota la propiedad `icono` con el nombre del PNG. Usa minúsculas
ASCII, dígitos y guiones. Conserva la resolución nativa del PNG cuadrado y su transparencia: el plugin adapta el tamaño visual a 32 o 64 px sin reducir la imagen. Obsidian busca el archivo en las carpetas
`note-icons/` desde la nota hacia la raíz y usa la primera coincidencia.

```yaml
---
icono: aleman.png
---
```

Por ejemplo, `[[Alemán|Recursos de alemán]]` conserva el alias y muestra
`aleman.png` si la nota de destino tiene la propiedad anterior. Si falta la
propiedad o el archivo, el título y el enlace se ven sin icono.

## Actualización

Desactiva el plugin, sustituye sus tres archivos por los de la nueva versión y
vuelve a activarlo. Conserva tu carpeta `note-icons/` si contiene imágenes
propias. Los nombres antiguos sin extensión se leen como nombres de PNG. Si
usabas un alias personalizado, sustitúyelo por el nombre real del archivo.
