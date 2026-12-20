---
icono: gantt.png
reviewed: true
title: Diagrama de Gantt
description: Representación temporal de actividades, hitos y dependencias de un proyecto.
aliases: [gantt, Cronograma]
tags: [productividad, ingenieria-del-software, gestion-de-proyectos, planificacion]
---

## Concepto

El [diagrama de Gantt](https://www.apm.org.uk/resources/find-a-resource/gantt-chart/) representa actividades de un proyecto mediante barras horizontales sobre una escala temporal. Permite comunicar fechas de inicio y fin, duración, solapamientos, hitos y, cuando se incorporan, dependencias y progreso. Cabe destacar que esta metodología de planificación existe dentro de las herramientas de [Github Proyectos](https://docs.github.com/es/issues/planning-and-tracking-with-projects/learning-about-projects/about-projects), la cual utilicé durante el desarrollo de mi [TFG](https://github.com/guillefdezq/PFG-UNED-2026-LSI-DACOR).

## Ejemplo: planificación de un proyecto de software

| Actividad | S1 | S2 | S3 | S4 | S5 | S6 |
| --- | --- | --- | --- | --- | --- | --- |
| Requisitos | ■ | ■ | | | | |
| Diseño | | ■ | ■ | | | |
| Implementación | | | ■ | ■ | ■ | |
| Pruebas | | | | ■ | ■ | |
| Entrega | | | | | | ◆ |

S = semana; ■ = actividad prevista; ◆ = hito. Cronograma ilustrativo, no datos de un proyecto real. Se supone que parte del trabajo puede solaparse con entregas parciales.

## Construcción

1. Descomponer el alcance en actividades y entregables.
2. Estimar duraciones, capacidad y recursos.
3. Identificar dependencias y restricciones.
4. Asignar fechas, hitos y márgenes.
5. Establecer una línea base y actualizar con datos reales de avance.

La ruta crítica es la secuencia de actividades dependientes que determina la duración mínima del proyecto bajo los supuestos del modelo. No se puede deducir correctamente solo observando barras sin conocer dependencias y duraciones. La duración tampoco equivale necesariamente al esfuerzo en horas-persona.

## Gestión de Proyectos Informáticos — UNED

Esta nota corresponde principalmente a [[formacion/gestion-de-proyectos-informaticos|Gestión de Proyectos Informáticos]] (71014052), especialmente su bloque de planificación y estimación (tema 8: creación de un plan de software viable) y el seguimiento y control. Según mi experiencia académica, Gantt se estudia en esta asignatura; la guía pública no lo menciona expresamente como epígrafe.

Bibliografía docente 2026/2027:

- Pressman, R. S. y Maxim, B. R. *Ingeniería de software. Un enfoque práctico*, 9.ª ed., McGraw-Hill Interamericana. ISBN 9781456287726 (bibliografía básica).
- Capers Jones, *Estimación de costos y administración de proyectos de software*, 2.ª ed., 2008, McGraw-Hill. ISBN 9789701067055 (bibliografía complementaria de Gestión de Proyectos Informáticos).

Los títulos y ediciones proceden de las guías docentes. No se ha revisado el contenido íntegro de los manuales; para la explicación de Gantt se emplea además la referencia especializada APM.

## Gantt frente a Kanban

| Gantt | [[productividad/kanban\|Kanban]] |
| --- | --- |
| Cronograma y previsión temporal | Flujo y estado actual |
| Hitos y dependencias | Capacidad y WIP |
| Seguimiento respecto a un plan | Mejora continua del flujo |

Son complementarios: Gantt para hitos de proyecto, [[productividad/kanban]] para trabajo diario y [[productividad/timeboxing]] para sesiones delimitadas. Un cronograma excesivamente detallado puede producir falsa precisión en proyectos inciertos.

## Notas relacionadas

- [[productividad/index]]
- [[formacion/grado-ingenieria-informatica]]

## Referencias

- [Association for Project Management — What is a Gantt chart?](https://www.apm.org.uk/resources/find-a-resource/gantt-chart/)
- [UNED — Gestión de Proyectos Informáticos](https://www.uned.es/universidad/inicio/estudios/grados/grado-en-ingenieria-informatica/asignaturas.html?codAsignatura=71014052&codTitulacion=7101&idContenido=1)
- [Github Proyectos](https://docs.github.com/es/issues/planning-and-tracking-with-projects/learning-about-projects/about-projects)
- [TFG](https://github.com/guillefdezq/PFG-UNED-2026-LSI-DACOR)
