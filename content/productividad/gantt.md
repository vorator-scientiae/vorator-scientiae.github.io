---
title: Diagrama de Gantt
description: Representación temporal de actividades, hitos y dependencias de un proyecto.
aliases: [gantt, Gantt, Cronograma]
tags: [productividad, ingenieria-del-software, gestion-de-proyectos, planificacion]
---

## Concepto

El diagrama de Gantt representa actividades de un proyecto mediante barras horizontales sobre una escala temporal. Permite comunicar fechas de inicio y fin, duración, solapamientos, hitos y, cuando se incorporan, dependencias y progreso.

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

## Ingeniería del software — UNED

Se relaciona con [[ingenieria-del-software]] y con Gestión de Proyectos Informáticos (71014052), especialmente su bloque de planificación y estimación (tema 8: creación de un plan de software viable), y su bloque de seguimiento y control. El vínculo es temático: el resumen público no menciona expresamente Gantt como epígrafe.

Bibliografía docente 2026/2027:

- Pressman, R. S. y Maxim, B. R. *Ingeniería de software. Un enfoque práctico*, 9.ª ed., McGraw-Hill Interamericana. ISBN 9781456287726 (bibliografía básica).
- Gómez Palomo, S. R. y Moraleda Gil, E. A. *Aproximación a la ingeniería del software*, 2.ª ed., CERASA, 2019. ISBN 9788499613291 (texto de Introducción a la Ingeniería de Software).
- Capers Jones, *Estimación de costos y administración de proyectos de software*, 2.ª ed., 2008, McGraw-Hill. ISBN 9789701067055 (bibliografía complementaria de Gestión de Proyectos Informáticos).

Los títulos y ediciones proceden de las guías docentes. No se ha revisado el contenido íntegro de los manuales; para la explicación de Gantt se emplea además la referencia especializada APM.

## Gantt frente a Kanban

| Gantt | Kanban |
| --- | --- |
| Cronograma y previsión temporal | Flujo y estado actual |
| Hitos y dependencias | Capacidad y WIP |
| Seguimiento respecto a un plan | Mejora continua del flujo |

Son complementarios: Gantt para hitos de proyecto, [[kanban]] para trabajo diario y [[timeboxing]] para sesiones delimitadas. Un cronograma excesivamente detallado puede producir falsa precisión en proyectos inciertos.

## Referencias

- [Association for Project Management — What is a Gantt chart?](https://www.apm.org.uk/resources/find-a-resource/gantt-chart/)
- [UNED — Gestión de Proyectos Informáticos](https://www.uned.es/universidad/inicio/estudios/grados/grado-en-ingenieria-informatica/asignaturas.html?codAsignatura=71014052&codTitulacion=7101&idContenido=1)
- [UNED — Introducción a la Ingeniería de Software](https://www.uned.es/universidad/inicio/estudios/grados/grado-en-ingenieria-informatica/asignaturas.html?codAsignatura=71902077&codTitulacion=7101)

## Notas relacionadas

- [[productividad]]
- [[grado-ingenieria-informatica]]
