---
aliases:
  - kanban
title: Kanban
description: Gestión visual del flujo de trabajo y limitación del trabajo en curso.
tags: [productividad, ingenieria-del-software, gestion-de-proyectos, agile]
---

## Concepto

Kanban es un enfoque de gestión del flujo de trabajo basado en visualizar las actividades, controlar el trabajo en curso (WIP) y mejorar continuamente la entrega de valor. Un tablero por sí solo no constituye un sistema Kanban completo. Su origen se relaciona con los sistemas de producción de Toyota; su aplicación al trabajo del conocimiento adapta esos principios.

## Tablero de ejemplo

| Pendiente | En curso (WIP ≤ 2) | Revisión (WIP ≤ 1) | Terminado |
| --- | --- | --- | --- |
| Documentar API | Implementar login | Revisar pruebas | Crear repositorio |
| Añadir búsqueda | Corregir error | — | Configurar CI |

Cuando una columna alcanza su límite, se prioriza terminar o desbloquear trabajo antes de iniciar más. Es un sistema pull: se incorpora trabajo cuando existe capacidad.

## Prácticas y métricas

- Visualizar estados, bloqueos y dependencias; establecer políticas explícitas.
- Limitar el WIP, gestionar el flujo, incorporar feedback y experimentar con mejoras.
- WIP: número de elementos iniciados y no terminados.
- Throughput: elementos finalizados por unidad de tiempo.
- Cycle time: tiempo desde el inicio hasta la finalización según los límites definidos.
- Edad del elemento: tiempo transcurrido desde su inicio mientras permanece abierto.

La interpretación requiere considerar la variabilidad, el tamaño de las tareas y los límites del sistema. Kanban no exige sprints ni roles concretos y puede coexistir con Scrum.

## Ingeniería del software — UNED

En el [[grado-ingenieria-informatica]] se relaciona con [[ingenieria-del-software]], en particular con la asignatura Gestión de Proyectos Informáticos (71014052), cuarto curso, segundo semestre: desarrollo ágil (tema 3), gestión de proyectos (tema 6) y mejora del proceso (tema 16). Es una conexión temática; la guía pública no enumera Kanban expresamente como epígrafe.

Bibliografía docente 2026/2027:

- Gómez Palomo, S. R. y Moraleda Gil, E. A. *Aproximación a la ingeniería del software*, 2.ª ed., CERASA, 2019. ISBN 9788499613291.
- Pressman, R. S. y Maxim, B. R. *Ingeniería de software. Un enfoque práctico*, 9.ª ed., McGraw-Hill Interamericana. ISBN 9781456287726 (bibliografía básica de Gestión de Proyectos Informáticos).

Estas referencias contextualizan la asignatura; no se ha consultado el contenido íntegro de los manuales ni se afirma que contienen un capítulo específico de Kanban. Para el método concreto se utiliza la guía especializada.

## Aplicación

En un proyecto de software, separar desarrollo, revisión y pruebas, fijar límites y revisar los bloqueos ayuda a mejorar la entrega sin aumentar el trabajo simultáneo. En mi TFG utilicé Kanban, iteraciones incrementales y refactorización; véase [[curriculum]].

## Referencias

- [Kanban University — The Official Guide to the Kanban Method](https://kanban.university/kanban-guide/)
- [Kanban Guides](https://kanbanguides.org/)
- [UNED — Introducción a la Ingeniería de Software](https://www.uned.es/universidad/inicio/estudios/grados/grado-en-ingenieria-informatica/asignaturas.html?codAsignatura=71902077&codTitulacion=7101)
- [UNED — Gestión de Proyectos Informáticos](https://www.uned.es/universidad/inicio/estudios/grados/grado-en-ingenieria-informatica/asignaturas.html?codAsignatura=71014052&codTitulacion=7101&idContenido=1)

## Notas relacionadas

- [[productividad]]
- [[timeboxing]]
- [[gantt]]
