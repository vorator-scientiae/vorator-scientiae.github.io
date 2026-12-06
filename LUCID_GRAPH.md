# LucidGraph — configuración de nodos

El grafo SVG utiliza enlaces reales de Quartz y las notas públicas del sitio. El menú Grafo global, F3 y Ctrl/Cmd+G alternan el diálogo. Escape cierra la vista. Los controles +, − y 100% cambian la escala; la superficie se desplaza con ratón, teclado o tacto. El grafo local contiene la nota actual y sus enlaces directos entrantes y salientes.

## Propiedades Markdown

Añadir al frontmatter, junto al título, las etiquetas y el estado editorial:

```yaml
graphColor: "#73bc8c"
graphParent: "formacion/index"
graphIcon: "book"
```

- `graphColor`: color hexadecimal RGB de seis dígitos, entre comillas. Un color explícito inicia una categoría visual nueva. Las etiquetas se aclaran si hace falta para asegurar contraste sobre el fondo oscuro.
- `graphParent`: slug canónico del padre, sin corchetes, extensión ni dominio. Si no se define, se busca el índice de la carpeta de la nota. La jerarquía se usa solo para color y agrupación; las líneas representan wikilinks reales (no se inventan conexiones).
- Si la nota no tiene color explícito, se hereda el color de su padre aclarándolo un 22% hacia blanco por nivel. Si no hay padre válido, se usa azul por defecto. Los ciclos están acotados.
- `graphIcon` es opcional; nombres iniciales: home, book, code, folder, train, clock, user, check, globe, flask, file. El catálogo se puede ampliar con rutas SVG propias. Valores no admitidos se omiten.
- Los nodos son notas; las etiquetas Markdown (tags) no se muestran como nodos independientes en esta versión. Los grupos se definen mediante las propiedades anteriores, no mediante enlaces ambiguos.
- No se incluyen notas ocultas o cifradas ni páginas virtuales. No se cargan D3, PixiJS ni recursos externos.

Las propiedades se leen en la compilación. No cambian el estado de revisión editorial.
