# Vorator Scientiae – Iconos de notas para Obsidian

Muestra el icono indicado por la propiedad `icono` junto al título en línea y en
los enlaces internos, incluidos los wikienlaces con alias. Funciona sin conexión
en los modos Lectura y Vista previa en vivo.

## Instalación manual

1. Descarga y descomprime el archivo `vorator-note-icons-1.0.1.zip` de la
   [versión 1.0.1 en GitHub](https://github.com/vorator-scientiae/vorator-scientiae.github.io/releases/tag/obsidian-note-icons-v1.0.1).
2. Copia la carpeta `vorator-note-icons/` dentro de `.obsidian/plugins/` de tu
   bóveda. Crea `plugins/` si no existe. Comprueba que `main.js`,
   `manifest.json` y `styles.css` queden directamente dentro de
   `.obsidian/plugins/vorator-note-icons/`.
3. Si vas a usar los iconos en tus propias notas, copia `note-icons/` a la
   raíz de la bóveda o a la carpeta que contiene esas notas. Si ya tienes una
   copia de Vorator, usa el catálogo incluido en su directorio `content/`.
4. En Obsidian, abre **Ajustes → Plugins de la comunidad** y activa
   **Vorator Scientiae – Iconos de notas**. Si es necesario, habilita los
   plugins de la comunidad y vuelve a abrir Obsidian para que detecte el plugin.
5. Activa **Mostrar título en línea** en **Ajustes → Apariencia** para ver el
   icono junto al título.

## Asignar un icono

Añade `icono` a las propiedades de la nota. El identificador se define en
`note-icons/catalog.json` y apunta a un PNG en la misma carpeta.

```yaml
---
icono: kanban
---
```

Por ejemplo, `[[Kanban|Tablero de tareas]]` conserva el alias y muestra el icono
de Kanban. El plugin usa el catálogo más cercano al archivo de destino. Si
falta el identificador o el PNG, el título y el enlace se ven sin icono.

## Actualización

Desactiva el plugin, sustituye sus tres archivos por los de la nueva versión y
vuelve a activarlo. Conserva tu carpeta `note-icons/` si has personalizado el
catálogo.
