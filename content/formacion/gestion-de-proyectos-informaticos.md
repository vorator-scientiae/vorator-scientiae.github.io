---
icono: gestion-proyectos.png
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

Técnicas de gestión recogidas en Pressman y Maxim, *Ingeniería de software. Un enfoque práctico*, 9.ª edición. Las referencias siguen la paginación impresa. El caso del importador de matrículas y las cifras son ejemplos ilustrativos elaborados para esta nota.

### Alcance y prioridades

#### Las cuatro P

Usar las cuatro perspectivas del capítulo 24 (pp. 491–500) como lista de comprobación al arrancar el proyecto. Cada pregunta pendiente se convierte en una decisión con responsable y fecha.

| Perspectiva | Decisión que falta |
| --- | --- |
| Personas | ¿Quién conoce las excepciones de matrícula, quién desarrolla el importador y quién acepta el resultado? |
| Producto | ¿Qué formatos admite? ¿Qué ocurre si una fila es inválida o está duplicada? |
| Proceso | ¿Conviene validar primero un prototipo con Secretaría? ¿Qué revisiones y pruebas hacen falta? |
| Proyecto | ¿Qué se puede entregar antes de abrir la matrícula y qué dependencias amenazan esa fecha? |

#### W5HH de Boehm

El **principio W5HH** de Boehm (apartado 24.6, p. 501) sirve como guion para la reunión inicial. Hay que justificar **por qué** merece la pena la inversión, precisar **qué** se hará y **cuándo**, identificar **quién** responde de cada tarea y **dónde** se sitúa esa responsabilidad en la organización, acordar **cómo** se trabajará y calcular **cuántos recursos** harán falta.

La distinción entre quién y dónde tiene consecuencias. El equipo puede programar la detección de duplicados, pero Secretaría debe decidir qué combinación de campos identifica una matrícula. Esa decisión externa también necesita responsable y fecha.

#### Votación por puntos de prioridad

Repartir el mismo presupuesto de puntos entre los participantes. Cada persona distribuye sus puntos entre los requisitos sin reutilizarlos. Sumar los votos por requisito y discutir las diferencias antes de decidir el alcance (apartado 7.2.3, p. 108).

Por ejemplo, con diez puntos se pueden asignar seis a la vista previa, tres al informe de errores y uno a la exportación. Conviene separar antes las obligaciones innegociables. El libro llama a esta votación «póquer de planeación». En este recuadro los puntos expresan prioridad, no esfuerzo.

#### Descomposición del producto

Dividir una petición amplia en funciones con entradas y salidas comprobables (apartado 24.3, p. 497). Para «importar matrículas», separar lectura, validación, registro e informe. Para la validación, precisar qué identifica un duplicado, qué ocurre con las filas erróneas y qué datos recibe el informe. Así se puede estimar cada función y detectar decisiones pendientes.

### Estimación del esfuerzo

#### Estimación por tres valores

El libro pondera tres escenarios de tamaño mediante **S = (optimista + 4 × más probable + pesimista) / 6**. Para 400, 700 y 1.200 líneas, el resultado es unas 733 líneas.

El peso central favorece el escenario más probable (apartado 25.6.3, pp. 512–514). Conviene conservar los extremos y anotar qué los explica, por ejemplo, si el lector existente admite el formato o exige una adaptación.

#### Estimación por líneas de código (LOC)

Estimar las líneas de cada función, sumarlas y dividir por la productividad histórica en líneas por jornada-persona (apartado 25.6.3, pp. 512–514). Con una productividad histórica de 100 líneas por persona y día, el esfuerzo estimado sería de 7,3 jornadas-persona. Esa conversión solo tiene sentido si el histórico cubre actividades, lenguaje y condiciones comparables.

#### Estimación por puntos de función (FP)

Delimitar el sistema y contar entradas, salidas, consultas, ficheros lógicos internos y ficheros externos de interfaz. Ponderar cada elemento según su complejidad, sumar y aplicar los factores de ajuste del método. Dividir el resultado por la productividad histórica en FP por unidad de esfuerzo (apartado 25.6.4, pp. 514–515).

El envío de un CSV puede contar como una entrada aunque contenga miles de filas. El volumen de datos sí importa al estimar las pruebas de rendimiento.

#### Estimación por puntos de casos de uso (UCP)

Clasificar los actores y casos de uso por complejidad, sumar sus pesos y ajustar el total según los factores técnicos y del entorno. Convertir los puntos en esfuerzo con datos de proyectos comparables (apartado 25.6.6, pp. 517–518).

Al comparar dos importadores, revisar si ambos casos de uso describen con el mismo detalle las excepciones y los reintentos. Un relato más resumido puede ocultar transacciones que también habrá que implementar.

#### Matriz de funciones y actividades

Colocar las funciones en filas y las actividades del proceso en columnas. Estimar cada celda en jornadas-persona y sumar por filas y columnas (apartado 25.6.5, pp. 515–517).

| Función | Análisis y diseño | Desarrollo | Pruebas e integración | Total |
| --- | ---: | ---: | ---: | ---: |
| Lectura | 0,5 | 1 | 0,5 | 2 |
| Validación | 1 | 2 | 1 | 4 |
| Registro | 1 | 1 | 2 | 4 |
| Informe | 0,5 | 1 | 0,5 | 2 |
| **Total** | **3** | **5** | **4** | **12** |

La columna de pruebas obliga a considerar casos como una interrupción a mitad de la carga. Si se estima solo la programación, se pierden siete de las doce jornadas previstas.

#### Reconciliación de estimaciones

Comparar métodos independientes para el mismo alcance y en las mismas unidades (apartado 25.6.7, p. 518). Aquí las LOC sugieren 7,3 jornadas y la matriz, 12. Antes de promediar, comprobar si el histórico incluye integración y si ambas estimaciones suponen el mismo grado de reutilización. Probar el lector con un fichero representativo permitiría revisar ese supuesto.

#### Estimación ágil por historias de usuario

Descomponer cada historia en tareas, estimarlas y sumar su esfuerzo. Contrastar el conjunto de historias con la capacidad disponible en la iteración (apartado 25.6.8, p. 519).

Para «como responsable de Secretaría quiero previsualizar los errores antes de confirmar», incluir la simulación de la carga, la presentación del informe y la prueba de que la vista previa no modifica expedientes.

### Calendario y seguimiento

#### Estructura de desglose del trabajo (EDT)

Refinar cada bloque de trabajo hasta poder asignar un responsable, estimar el esfuerzo y definir un resultado verificable (apartados 25.8–25.10, pp. 523–526). Por ejemplo, dividir «preparar pruebas» en crear datos ficticios, introducir duplicados y documentar el resultado esperado. La EDT identifica el trabajo. Las dependencias se establecen al construir la red.

#### Red de tareas

Anotar los predecesores inmediatos de cada tarea y su duración. Identificar qué tareas pueden solaparse y comprobar si hay recursos suficientes para hacerlo (apartado 25.9, p. 525).

Supongamos que dos personas pueden trabajar en paralelo y que cada tarea requiere una sola persona.

| Tarea | Depende de | Duración |
| --- | --- | ---: |
| A. Acordar el formato | — | 2 días |
| B. Implementar la validación | A | 5 días |
| C. Preparar datos de prueba | A | 3 días |
| D. Probar la importación completa | B y C | 2 días |

#### Camino crítico y holgura

Sumar las duraciones de cada recorrido desde el inicio hasta la entrega. Con recursos suficientes, el recorrido más largo fija la duración mínima. La holgura total es el retraso que admite una tarea sin mover la fecha final (apartados 25.7 y 25.9–25.10, pp. 520–528).

El esfuerzo suma **12 jornadas-persona**. La entrega más temprana sería al cabo de **9 días** por el camino A → B → D. La tarea C tiene dos días de holgura. Acortarla un día no adelantaría la entrega. Si B y C dependieran de la misma persona y se ejecutaran en serie, harían falta 12 días.

Si C pasa de tres a seis días, A → C → D se convierte en el camino crítico y la entrega pasa al día 10.

#### Seguimiento por hitos

Acordar para cada hito una fecha, una evidencia de finalización y quién la validará. Al llegar a la fecha, contrastar el resultado real con el previsto y actualizar las tareas dependientes (apartado 25.10.2, pp. 528–530).

El [[productividad/gantt|Gantt]] permite representar esas dependencias. En [[productividad/kanban|Kanban]] interesa observar dónde se acumula el trabajo bloqueado. Para el seguimiento, un hito verificable sería «Secretaría comprueba que al importar dos veces el mismo fichero no se duplican matrículas». Con esa evidencia resulta más fácil evaluar el avance que con un porcentaje declarado.

### Gestión de riesgos

#### Refinamiento condición–transición–consecuencia (CTC)

Partir de una condición observable, describir qué podría cambiar y precisar el daño resultante. Dividir las condiciones demasiado amplias hasta encontrar una acción concreta (apartado 26.5, p. 542).

- **Condición.** El proveedor puede modificar el CSV sin previo aviso.
- **Transición.** Desaparece la columna que identifica al estudiante.
- **Consecuencia.** Se bloquea la carga y Secretaría debe solicitar otro fichero.

#### Tabla de riesgos y umbral de actuación

Registrar cada riesgo con categoría, probabilidad, impacto y respuesta. Ordenar por prioridad y fijar un umbral de actuación según la tolerancia del proyecto (apartado 26.4, pp. 538–540).

| Riesgo | Probabilidad | Impacto | Respuesta |
| --- | ---: | --- | --- |
| Cambio de esquema | 20 % | Bloquea la matrícula | Probar una muestra semanal |
| Informe sin formato | 40 % | Dificulta la lectura | Revisar en la siguiente iteración |

El primer riesgo merece atención inmediata aunque sea menos probable. El segundo permite seguir matriculando.

#### Cálculo de la exposición al riesgo

Multiplicar la probabilidad por la pérdida si se materializa el riesgo (apartado 26.4.2, pp. 540–542).

Si el proveedor cambia el formato sin avisar, la importación podría fallar al abrirse el plazo. Con una probabilidad estimada del 20 % y un coste de recuperación de 5.000 €, la **exposición al riesgo** es 0,20 × 5.000 € = **1.000 €**. Es una pérdida esperada. Si ocurre el incidente, podrían hacer falta los 5.000 € completos.

Una medida de 600 € que reduzca la probabilidad del 20 % al 10 % ahorraría 500 € de pérdida esperada. Por sí sola, esa reducción no cubre el coste. La decisión podría cambiar si cerrar la matrícula durante un día tuviera consecuencias que los 5.000 € no recogen.

#### Plan de mitigación, seguimiento y gestión (RMMM)

El plan **RMMM** (apartados 26.6 y 26.7) separa tres decisiones que suelen confundirse.

- **Mitigación.** Acordar un esquema versionado con el proveedor y probarlo antes de cada entrega.
- **Seguimiento.** El responsable de integración compara una muestra semanal con el esquema acordado. Cualquier columna obligatoria ausente activa una revisión.
- **Contingencia.** Si llega un fichero incompatible, detener la carga antes de escribir datos, conservar el original y solicitar una exportación compatible.

### Calidad y control de cambios

#### Análisis de Pareto de las causas de defectos

Clasificar los defectos por causa, contar su frecuencia, ordenar de mayor a menor y calcular el porcentaje acumulado. Investigar primero las causas que concentran más incidencias y repetir el recuento tras intervenir (apartado 17.6, pp. 347–349).

Si 12 de 20 fallos proceden de fechas ambiguas y otros 5 de identificadores vacíos, dos causas explican el 85 %. Conviene probar reglas explícitas para ambos campos. La proporción 80/20 es orientativa y la gravedad se evalúa por separado.

#### Eficiencia de eliminación de defectos (DRE)

Definir un periodo de observación y contar los errores detectados antes de la entrega (E) y los defectos descubiertos después (D), según el apartado 23.8 (pp. 482–485).

La **eficiencia de eliminación de defectos** se calcula como **DRE = E / (E + D)**. Si se detectan 18 errores antes de entregar y aparecen 2 defectos después, la DRE observada es del 90 %. Si más adelante se descubren otros 4, baja al 75 %. Para comparar entregas hay que fijar ventanas de observación equivalentes y considerar también la gravedad de los fallos.

#### Análisis del coste de la calidad

Clasificar los costes en prevención, evaluación, fallos internos y fallos externos. Comparar cuánto cuesta evitar un problema con lo que cuesta descubrirlo en pruebas o resolverlo una vez entregado el sistema (apartado 15.3.2, p. 317).

En el importador, acordar el esquema es prevención y comprobarlo es evaluación. Corregir un duplicado en pruebas es un coste interno. Rectificar expedientes y atender reclamaciones tras la entrega añade costes externos.

#### Análisis de impacto y control de cambios

Si se pide aceptar hojas de cálculo además de CSV, registrar la petición, identificar los requisitos, componentes, pruebas y manuales afectados, estimar el impacto y decidir quién aprueba la nueva versión del alcance. La trazabilidad debe permitir reconstruir qué se autorizó, qué versión lo incorpora y cómo se verificó.

Como comprobación final, partir de la versión publicada y localizar la petición, la decisión y las pruebas asociadas (apartado 22.5, pp. 448–452).

## Bibliografía

Guía docente de referencia 2026/2027 (no necesariamente idéntica a la de mi año de matrícula):

- Texto básico: Roger S. Pressman y Bruce R. Maxim, *Ingeniería de software. Un enfoque práctico*, 9.ª edición, McGraw-Hill Interamericana. ISBN 9781456287726.
- Bibliografía complementaria: Capers Jones, *Estimación de costos y administración de proyectos de software*, 2.ª edición, 2008. ISBN 9789701067055.

[[formacion/grado-ingenieria-informatica|Grado en Ingeniería Informática]] · [[productividad/index|Productividad]]

## Referencias

- [Guía docente oficial de la UNED](https://www.uned.es/universidad/inicio/estudios/grados/grado-en-ingenieria-informatica/asignaturas.html?codAsignatura=71014052&codTitulacion=7101&idContenido=1)
