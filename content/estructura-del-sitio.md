---
title: Estructura e implementación de las páginas
description: Organización del contenido, tipos de páginas, metadatos y convenciones para ampliar Vorator Scientiae.
graphParent: proyectos
graphColor: "#dca85c"
icono: estructura-del-sitio
reviewed: false
tags: [documentacion, desarrollo]
---

Esta página documenta cómo se construyen y organizan las páginas de Vorator Scientiae. No pretende explicar el funcionamiento interno de [Quartz](https://quartz.jzhao.xyz/), sino servir como guía para mantener y ampliar el sitio.

## Organización del contenido

Cada nota se mantiene como un archivo Markdown dentro de `content/`. La ruta del archivo determina su ubicación en el sitio. Las carpetas permiten agrupar contenidos relacionados, mientras que los enlaces internos conectan temas que pertenecen a distintas áreas.

Ejemplo parcial de la estructura existente:

```text
content/
├── index.md
├── proyectos.md
├── laboratorio.md
├── identidad.md
├── curriculum.md
├── roadmap.md
├── revision-editorial.md
├── licencias.md
├── estructura-del-sitio.md
├── formacion/
│   ├── grado-ingenieria-informatica.md
│   └── gestion-de-proyectos-informaticos.md
├── productividad/
│   ├── index.md
│   └── kanban.md
├── investigando/
│   ├── index.md
│   ├── metodo-karpathy.md
│   └── devops.md
├── fotografia/
│   └── index.md
└── idiomas/
    └── lengua-de-signos-espanola.md
```

## Tipos de páginas

Estas categorías describen la función editorial de cada página. No constituyen clases de TypeScript ni requieren un campo obligatorio de tipo en el frontmatter.

| Tipo | Función | Ejemplo |
| --- | --- | --- |
| Inicio | Punto de entrada y directorio de secciones | [[index|Inicio]] |
| Sección principal | Agrupar grandes áreas temáticas | [[proyectos]], [[ferrocarril/index|Ferrocarril y Metro]] |
| Índice temático | Presentar un área y enlazar sus notas | [[productividad/index|Productividad y gestión del tiempo]] |
| Nota de conocimiento | Desarrollar un concepto con ejemplos y referencias | [[productividad/kanban|Kanban]] |
| Portfolio | Presentar trayectoria y proyectos | [[curriculum]], [[proyectos]] |
| Laboratorio | Reservar espacio para experimentos | [[laboratorio]] |
| Investigación | Documentar preguntas, fuentes y experimentos pendientes | [[investigando/index|Investigando]] |
| Documentación del sitio | Explicar decisiones, evolución y mantenimiento | [[roadmap]], [[estructura-del-sitio]] |
| Página editorial o legal | Informar sobre revisión y atribuciones | [[revision-editorial]], [[licencias]] |

Una página puede combinar funciones. Por ejemplo, [[fotografia/index|Fotografía]] es a la vez entrada temática y nota de conocimiento; su galería personal está todavía en preparación.

## Anatomía de una página

Un archivo contiene dos partes: el frontmatter YAML, delimitado por tres guiones, y el cuerpo Markdown.

```markdown
---
title: Ejemplo de nota
description: Descripción breve del contenido.
reviewed: false
graphParent: proyectos
graphColor: "#6aa9ff"
icono: estructura-del-sitio
tags:
  - tecnologia
---

## Concepto

Explicación del tema.

## Ejemplo

Aplicación práctica.

## Notas relacionadas

[[proyectos|Proyectos]]

## Referencias

Fuentes consultadas.
```

### Metadatos

| Campo | Finalidad |
| --- | --- |
| `title` | Título visible de la página |
| `description` | Resumen descriptivo |
| `tags` | Clasificación temática transversal |
| `aliases` | Nombres alternativos de una nota |
| `graphParent` | Referencia al nodo padre en la organización del grafo |
| `graphColor` | Color asociado al nodo |
| `icono` | Identificador del icono de la nota en el catálogo `note-icons/catalog.json` (título y enlaces; no modifica el grafo) |
| `reviewed` | Estado de revisión humana |

Los campos del grafo aparecen en las páginas principales y en algunos índices; no todas las notas los declaran. No deben confundirse con la ruta física del archivo ni con los enlaces del cuerpo.

### Revisión humana

El componente [WorkspaceReview.tsx](https://github.com/vorator-scientiae/vorator-scientiae.github.io/blob/v5/quartz/components/WorkspaceReview.tsx) distingue tres estados:

- `reviewed: false`: muestra el aviso de revisión pendiente.
- `reviewed: true`: no muestra el aviso y contabiliza la nota como revisada.
- Campo ausente u otro valor: no muestra el aviso y clasifica la nota como sin estado declarado.

Las notas nuevas deben comenzar con `reviewed: false`. Véase [[revision-editorial|la política editorial]].

## Elementos del cuerpo

| Elemento | Sintaxis de ejemplo |
| --- | --- |
| Apartado | `## Concepto` |
| Subapartado | `### Ejemplo` |
| Lista | `- Elemento` |
| Enlace interno | `[[productividad/kanban]]` |
| Enlace con texto personalizado | `[[productividad/kanban\|Kanban]]` |
| Enlace externo | `[Fuente](https://example.org)` |
| Código en línea | Texto entre acentos graves |
| Bloque de código | Tres acentos graves y lenguaje opcional |
| Tabla | Columnas separadas por barras verticales |
| Aviso | Callout mediante `> [!note]` |
| Imagen | `![Texto alternativo](ruta-de-imagen)` |

Ejemplo de aviso:

> [!note] Nota
> Los avisos permiten destacar información complementaria sin interrumpir la estructura del texto.

Los bloques de código documentan ejemplos; no implican ejecución automática.


### Referencia de callouts (avisos)

Los 13 tipos nativos de Quartz tienen iconos pixel art propios. Los alias de cada tipo comparten su icono. La [documentación de Quartz](https://quartz.jzhao.xyz/features/callouts) describe la sintaxis original.

Escribe `> [!tipo] Título` y comienza cada línea del contenido con `>`. El título es opcional. Los identificadores se escriben en inglés.

#### Nota

```markdown
> [!note] Nota
> Información complementaria.
```

> [!note] Nota
> Información complementaria.

#### Resumen

Alias: `summary`, `tldr`.

```markdown
> [!abstract] Resumen
> Síntesis de los puntos principales.
```

> [!abstract] Resumen
> Síntesis de los puntos principales.

#### Información

```markdown
> [!info] Información
> Dato contextual.
```

> [!info] Información
> Dato contextual.

#### Pendiente

```markdown
> [!todo] Pendiente
> Tarea por completar.
```

> [!todo] Pendiente
> Tarea por completar.

#### Consejo

Alias: `hint`, `important`.

```markdown
> [!tip] Consejo
> Recomendación práctica.
```

> [!tip] Consejo
> Recomendación práctica.

#### Éxito

Alias: `check`, `done`.

```markdown
> [!success] Éxito
> Resultado comprobado.
```

> [!success] Éxito
> Resultado comprobado.

#### Pregunta

Alias: `help`, `faq`.

```markdown
> [!question] Pregunta
> Cuestión por resolver.
```

> [!question] Pregunta
> Cuestión por resolver.

#### Advertencia

Alias: `attention`, `caution`.

```markdown
> [!warning] Advertencia
> Precaución antes de continuar.
```

> [!warning] Advertencia
> Precaución antes de continuar.

#### Fallo

Alias: `missing`, `fail`.

```markdown
> [!failure] Fallo
> Resultado no alcanzado.
```

> [!failure] Fallo
> Resultado no alcanzado.

#### Peligro

Alias: `error`.

```markdown
> [!danger] Peligro
> Riesgo o error grave.
```

> [!danger] Peligro
> Riesgo o error grave.

#### Error de software

```markdown
> [!bug] Error de software
> Defecto conocido.
```

> [!bug] Error de software
> Defecto conocido.

#### Ejemplo

```markdown
> [!example] Ejemplo
> Caso ilustrativo.
```

> [!example] Ejemplo
> Caso ilustrativo.

#### Cita

Alias: `cite`.

```markdown
> [!quote] Cita
> Texto citado; añade su fuente.
```

> [!quote] Cita
> Texto citado; añade su fuente.

#### Avisos plegables y anidados

Añade `+` para mostrar el aviso abierto inicialmente o `-` para mostrarlo cerrado. Sin signo, el aviso no es plegable.

```markdown
> [!question]+ Pregunta
> ¿Cómo se anida un aviso?
>
> > [!example]- Ejemplo plegado
> > Contenido del ejemplo.
```

> [!question]+ Pregunta
> ¿Cómo se anida un aviso?
>
> > [!example]- Ejemplo plegado
> > Contenido del ejemplo.

Los iconos se mantienen en `quartz/static/callout-icons.png`, con celdas de 64 × 64 píxeles. No es necesario añadir imágenes manualmente a las notas.

## Convenciones según el contenido

### Índices y secciones

**No crear páginas que únicamente actúen como intermediarias cuando existe otra página que cumple mejor esa función.** Las carpetas pueden organizar archivos sin requerir un índice editorial propio. Los índices deben aportar una organización temática diferenciada.

Introducción breve, enlaces a notas existentes y navegación hacia áreas superiores. Una carpeta puede disponer de un archivo `index.md` propio. La portada general se mantiene en `content/index.md`.

### Notas técnicas

Como estructura orientativa: concepto, funcionamiento, ejemplos, aplicación, notas relacionadas y referencias. No es obligatorio utilizar todos los apartados; deben adaptarse al tema.

### Proyectos y experimentos

Conviene distinguir objetivo, implementación, estado, resultados comprobados y limitaciones. Los experimentos interactivos requieren implementación adicional; escribir una nota Markdown no crea por sí solo una herramienta ejecutable.

### Fotografía y otros recursos

Las imágenes deben acompañarse de texto alternativo y, cuando se conozcan, datos relevantes de captura o procedencia. No atribuir datos desconocidos ni confundir una galería prevista con una ya implementada.

## Convención de enlaces

- Enlazar la primera mención relevante de cada concepto directamente en el texto. Preferir una nota existente del jardín mediante wikilinks; si no existe, usar documentación oficial o una referencia enciclopédica fiable.
- Enlazar los proyectos y repositorios concretos de los que se habla, sin sustituirlos por enlaces genéricos a GitHub.
- Reunir al final, bajo `## Referencias`, todos los enlaces externos utilizados en el cuerpo, una sola vez por URL. Mantener también las fuentes bibliográficas existentes. No incluir enlaces internos, ejemplos de código ni recursos decorativos en esta lista.

## Cómo añadir una página

1. Elegir una ruta coherente dentro de `content/`, con un nombre descriptivo.
2. Crear el archivo Markdown con su título, descripción y `reviewed: false`.
3. Redactar el contenido, enlazar los conceptos y recopilar las referencias externas al final.
4. Enlazar la nota desde su índice o sección correspondiente.
5. Comprobar enlaces, metadatos y resultado de publicación.
6. Marcarla como revisada únicamente después de la revisión humana.

No es necesario modificar el código del generador para cada nueva nota. Los cambios de presentación o comportamiento interactivo se mantienen separados del contenido.

## Código fuente

- [Directorio de contenidos](https://github.com/vorator-scientiae/vorator-scientiae.github.io/tree/v5/content)
- [Configuración del sitio](https://github.com/vorator-scientiae/vorator-scientiae.github.io/blob/v5/quartz.config.yaml)
- [Componentes](https://github.com/vorator-scientiae/vorator-scientiae.github.io/tree/v5/quartz/components)

[[proyectos|Proyectos]] · [[roadmap|Hoja de ruta]] · [[index|Inicio]]

## Referencias

- [Quartz](https://quartz.jzhao.xyz/)
- [WorkspaceReview.tsx](https://github.com/vorator-scientiae/vorator-scientiae.github.io/blob/v5/quartz/components/WorkspaceReview.tsx)
- [Directorio de contenidos](https://github.com/vorator-scientiae/vorator-scientiae.github.io/tree/v5/content)
- [Configuración del sitio](https://github.com/vorator-scientiae/vorator-scientiae.github.io/blob/v5/quartz.config.yaml)
- [Componentes](https://github.com/vorator-scientiae/vorator-scientiae.github.io/tree/v5/quartz/components)
- [Quartz — Callouts](https://quartz.jzhao.xyz/features/callouts)
