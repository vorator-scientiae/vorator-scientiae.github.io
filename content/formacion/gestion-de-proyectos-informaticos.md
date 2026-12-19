---
reviewed: false
title: Gestión de Proyectos Informáticos — UNED
description: Asignatura 71014052 y notas sobre planificación, estimación, seguimiento y gestión del flujo de trabajo.
tags: [uned, gestion-de-proyectos, ingenieria-del-software]
---

## Ficha académica

Asignatura obligatoria del cuarto curso, segundo semestre, de 6 ECTS. La cursé durante 2024/2025.

[Guía docente oficial de la UNED](https://www.uned.es/universidad/inicio/estudios/grados/grado-en-ingenieria-informatica/asignaturas.html?codAsignatura=71014052&codTitulacion=7101&idContenido=1).

## Áreas de conocimiento

- Fundamentos y gestión de proyectos.
- Planificación, estimación y gestión de riesgos.
- Seguimiento, control y mejora del proceso.

## Notas de estudio

- [[productividad/kanban|Kanban]] — flujo de trabajo, límites WIP y mejora continua.
- [[productividad/gantt|Diagrama de Gantt]] — cronogramas, dependencias e hitos.
- [[productividad/timeboxing|Timeboxing]] — intervalos de trabajo delimitados.

[[productividad/kanban|Kanban]] y [[productividad/gantt|Gantt]] se vinculan directamente con esta asignatura según mi experiencia académica. La guía pública no los enumera necesariamente como epígrafes individuales; las notas incluyen también referencias especializadas.

## Extraído del texto base - Por analizar

Síntesis de Pressman y Maxim, *Ingeniería de software. Un enfoque práctico*, 9.ª edición. Las páginas corresponden a la numeración impresa. El caso de la importación de matrículas, sus cifras y las preguntas finales son ejemplos propios para contrastar las ideas del libro.

### Cómo delimitar el proyecto

**Las cuatro P** (cap. 24, pp. 491–500) permiten detectar huecos en un plan. Si se encarga «importar matrículas», todavía quedan cuatro decisiones pendientes.

| Perspectiva | Decisión que falta |
| --- | --- |
| Personas | ¿Quién conoce las excepciones de matrícula, quién desarrolla el importador y quién acepta el resultado? |
| Producto | ¿Qué formatos admite? ¿Qué ocurre si una fila es inválida o está duplicada? |
| Proceso | ¿Conviene validar primero un prototipo con Secretaría? ¿Qué revisiones y pruebas hacen falta? |
| Proyecto | ¿Qué se puede entregar antes de abrir la matrícula y qué dependencias amenazan esa fecha? |

El **principio W5HH** de Boehm (apartado 24.6, p. 501) sirve como guion para la reunión inicial. Hay que justificar **por qué** merece la pena la inversión, precisar **qué** se hará y **cuándo**, identificar **quién** responde de cada tarea y **dónde** se sitúa esa responsabilidad en la organización, acordar **cómo** se trabajará y calcular **cuántos recursos** harán falta.

La distinción entre quién y dónde tiene consecuencias. El equipo puede programar la detección de duplicados, pero Secretaría debe decidir qué combinación de campos identifica una matrícula. Esa decisión externa también necesita responsable y fecha.

### Del alcance a una estimación defendible

**Viabilidad y recursos** (cap. 25, pp. 505–511). Antes de fijar un plazo, conviene escribir las entradas, salidas, restricciones, interfaces y exclusiones. Para una primera entrega se podría admitir un único formato CSV y dejar fuera la corrección automática de datos. Una prueba con un fichero representativo permitiría comprobar si el lector existente se puede reutilizar y cuánto costaría adaptarlo. También hacen falta un entorno de pruebas y disponibilidad de quien valida los resultados.

**Dos estimaciones independientes** (pp. 511–519).

1. Por producto, descomponer la funcionalidad en lectura, validación, registro e informe. Estimar su tamaño mediante líneas de código o puntos de función y aplicar datos históricos comparables. Los puntos de función consideran entradas, salidas, consultas, ficheros internos e interfaces externas.
2. Por proceso, cruzar cada función con las actividades que exige. Sumar el esfuerzo de análisis, diseño, construcción, pruebas e integración. Esta matriz ayuda a descubrir trabajo omitido, como probar la recuperación ante una importación interrumpida.

El libro pondera tres escenarios de tamaño mediante **S = (optimista + 4 × más probable + pesimista) / 6**. Para 400, 700 y 1.200 líneas, el resultado es unas 733 líneas. Con una productividad histórica de 100 líneas por persona y día, el esfuerzo estimado sería de 7,3 jornadas-persona. Esa conversión solo tiene sentido si el histórico cubre actividades, lenguaje y condiciones comparables.

Si la segunda estimación da 12 jornadas, antes de promediarlas hay que investigar la diferencia. ¿Incluye el histórico las pruebas de integración? ¿Se ha supuesto que el lector es reutilizable sin comprobarlo? En un desarrollo iterativo se puede revisar la previsión con el trabajo que el equipo termina en cada iteración.

### Qué determina la fecha de entrega

**Red de tareas y camino crítico** (cap. 25, pp. 520–530). El esfuerzo mide trabajo acumulado. La duración depende además de las precedencias y de la disponibilidad de personas. Incorporar gente a un proyecto retrasado puede consumir tiempo en formación y coordinación.

Supongamos que dos personas pueden trabajar en paralelo y que cada tarea requiere una sola persona.

| Tarea | Depende de | Duración |
| --- | --- | ---: |
| A. Acordar el formato | — | 2 días |
| B. Implementar la validación | A | 5 días |
| C. Preparar datos de prueba | A | 3 días |
| D. Probar la importación completa | B y C | 2 días |

El esfuerzo suma **12 jornadas-persona**. La entrega más temprana sería al cabo de **9 días** por el camino A → B → D. La tarea C tiene dos días de holgura. Acortarla un día no adelantaría la entrega. Si B y C dependieran de la misma persona y se ejecutaran en serie, harían falta 12 días.

El [[productividad/gantt|Gantt]] permite representar esas dependencias. En [[productividad/kanban|Kanban]] interesa observar dónde se acumula el trabajo bloqueado. Para el seguimiento, un hito verificable sería «Secretaría comprueba que al importar dos veces el mismo fichero no se duplican matrículas». Con esa evidencia resulta más fácil evaluar el avance que con un porcentaje declarado.

### Qué hacer antes de que falle algo

**Gestión proactiva del riesgo** (cap. 26, pp. 533–547). Conviene distinguir riesgos del proyecto, como perder disponibilidad de personal, riesgos técnicos, como una incompatibilidad de formatos, y riesgos de negocio, como la retirada de financiación. Para poder actuar, describir la condición que origina cada riesgo y su consecuencia.

Si el proveedor cambia el formato sin avisar, la importación podría fallar al abrirse el plazo. Con una probabilidad estimada del 20 % y un coste de recuperación de 5.000 €, la **exposición al riesgo** es 0,20 × 5.000 € = **1.000 €**. Es una pérdida esperada. Si ocurre el incidente, podrían hacer falta los 5.000 € completos.

El plan **RMMM** (apartados 26.6 y 26.7) separa tres decisiones que suelen confundirse.

- **Mitigación.** Acordar un esquema versionado con el proveedor y probarlo antes de cada entrega.
- **Seguimiento.** El responsable de integración compara una muestra semanal con el esquema acordado. Cualquier columna obligatoria ausente activa una revisión.
- **Contingencia.** Si llega un fichero incompatible, detener la carga antes de escribir datos, conservar el original y solicitar una exportación compatible.

Una medida de 600 € que reduzca la probabilidad del 20 % al 10 % ahorraría 500 € de pérdida esperada. Por sí sola, esa reducción no cubre el coste. La decisión podría cambiar si cerrar la matrícula durante un día tuviera consecuencias que los 5.000 € no recogen.

### Cómo interpretar el avance y la calidad

**Medidas, métricas e indicadores** (cap. 23, pp. 461–463 y 476–487). Contar fallos aporta una medida. Relacionarlos con el número de importaciones permite comparar periodos con volúmenes distintos. Si la tasa sube tras cambiar el lector, hay un motivo para investigar esa versión. La coincidencia temporal por sí sola no demuestra la causa.

La **eficiencia de eliminación de defectos** se calcula como **DRE = E / (E + D)**. Si se detectan 18 errores antes de entregar y aparecen 2 defectos después, la DRE observada es del 90 %. Si más adelante se descubren otros 4, baja al 75 %. Para comparar entregas hay que fijar ventanas de observación equivalentes y considerar también la gravedad de los fallos.

El **coste de la calidad** (apartado 15.3.2, p. 317) ayuda a interpretar esas cifras. Se puede invertir en prevenir errores al acordar el esquema, en detectarlos mediante revisiones y pruebas, o asumir el coste de corregirlos. Un duplicado descubierto en pruebas exige repetir la carga. En producción puede obligar además a rectificar expedientes y atender reclamaciones.

### Cambios de alcance y soporte tras la entrega

**Control de cambios** (cap. 22, pp. 448–458). Si se pide aceptar hojas de cálculo además de CSV, registrar la petición, identificar los requisitos, componentes, pruebas y manuales afectados, estimar el impacto y decidir quién aprueba la nueva versión del alcance. La trazabilidad debe permitir reconstruir qué se autorizó, qué versión lo incorpora y cómo se verificó.

**Mantenimiento** (cap. 27, pp. 550–562). Reservar capacidad para el soporte exige distinguir qué origina el trabajo.

| Tipo | Ejemplo tras la puesta en servicio |
| --- | --- |
| Correctivo | Corregir un fallo que duplica registros. |
| Adaptativo | Ajustar el lector a un cambio obligatorio del sistema de origen. |
| Perfectivo | Añadir al informe una explicación de cada fila rechazada. |
| Preventivo | Separar las reglas de validación del lector para facilitar futuros cambios sin alterar el comportamiento actual. |

### Preguntas para analizar

- Si la fecha de apertura es inamovible, ¿qué funcionalidad se podría aplazar sin comprometer la integridad de los datos?
- Si la preparación de datos de prueba tarda seis días en vez de tres, ¿cuál pasa a ser el camino crítico y qué fecha se puede defender?
- ¿Qué dato permitiría decidir si merece la pena adaptar el lector existente o sustituirlo?
- ¿Cómo podría mejorar la DRE y, al mismo tiempo, aumentar el perjuicio para los usuarios?

## Bibliografía

Guía docente de referencia 2026/2027 (no necesariamente idéntica a la de mi año de matrícula):

- Texto básico: Roger S. Pressman y Bruce R. Maxim, *Ingeniería de software. Un enfoque práctico*, 9.ª edición, McGraw-Hill Interamericana. ISBN 9781456287726.
- Bibliografía complementaria: Capers Jones, *Estimación de costos y administración de proyectos de software*, 2.ª edición, 2008. ISBN 9789701067055.

[[formacion/grado-ingenieria-informatica|Grado en Ingeniería Informática]] · [[productividad/index|Productividad]]

## Referencias

- [Guía docente oficial de la UNED](https://www.uned.es/universidad/inicio/estudios/grados/grado-en-ingenieria-informatica/asignaturas.html?codAsignatura=71014052&codTitulacion=7101&idContenido=1)
