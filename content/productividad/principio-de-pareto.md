---
icono: pareto.png
reviewed: true
aliases:
  - Regla del 80/20
  - Pareto
title: Principio de Pareto
description: Identificar las pocas causas o actividades que concentran una gran parte de los resultados.
tags:
  - productividad
  - gestion-del-tiempo
  - toma-de-decisiones
  - calidad
---

## Concepto

El [principio de Pareto](https://www.juran.com/blog/a-guide-to-the-pareto-principle-80-20-rule-pareto-analysis/), también conocido como regla del 80/20, describe situaciones en las que una pequeña proporción de las causas concentra una gran parte de los efectos.

En productividad, invita a identificar qué actividades aportan más valor antes de distribuir el esfuerzo entre todas ellas.

> [!note] El 80/20 es orientativo
> No es una ley matemática universal ni implica que dedicar el 20 % del tiempo garantice el 80 % de los resultados. La concentración puede ser distinta y debe comprobarse con datos.

## Origen

El nombre procede del economista Vilfredo Pareto, cuyos estudios analizaban la distribución desigual de la riqueza. Posteriormente, Joseph M. Juran trasladó esta idea a la gestión de la calidad para distinguir las pocas causas de mayor impacto del resto de factores.

## Ejemplo: incidencias de software

Supongamos que un equipo clasifica 100 incidencias de un servicio durante un periodo determinado en cinco categorías excluyentes.

| Categoría | Incidencias | Porcentaje acumulado |
| --- | ---: | ---: |
| Autenticación | 80 | 80 % |
| Validación de datos | 8 | 88 % |
| Interfaz | 6 | 94 % |
| Notificaciones | 4 | 98 % |
| Exportación | 2 | 100 % |

Una de las cinco categorías (20 %) concentra el 80 % de las incidencias. Investigar los problemas de autenticación podría tener un impacto importante, aunque la frecuencia por sí sola no determina la gravedad, el coste ni la solución adecuada.

Los datos son hipotéticos y se han elegido para ilustrar la proporción 80/20.

## Diagrama de Pareto

El [diagrama de Pareto](https://asq.org/quality-resources/pareto) es una herramienta de análisis de calidad. Representa las categorías mediante barras ordenadas de mayor a menor según su contribución a una magnitud, habitualmente acompañadas de una línea de porcentaje acumulado.

1. Definir qué se quiere medir: incidencias, tiempo perdido, coste o cualquier otra magnitud pertinente.
2. Recoger datos durante un periodo representativo y clasificarlos de forma coherente.
3. Ordenar las categorías de mayor a menor según su contribución.
4. Calcular el porcentaje de cada categoría y el porcentaje acumulado respecto al total.
5. Identificar dónde se concentra el impacto y analizar las causas antes de intervenir.
6. Repetir la medición después de aplicar mejoras.

El umbral del 80 % no es obligatorio. La selección de prioridades depende también del riesgo, la gravedad, el coste de intervención y los objetivos.

## Aplicación a la productividad y la ingeniería informática

- **Estudio:** identificar los conceptos que permiten comprender más contenidos, sin abandonar los requisitos esenciales del temario.
- **Desarrollo:** priorizar funcionalidades por valor esperado, coste y dependencias, en lugar de implementar todas con la misma prioridad.
- **Testing:** detectar módulos que concentran defectos y reforzar las pruebas basadas en riesgo.
- **Rendimiento:** medir los cuellos de botella antes de optimizar componentes cuyo impacto es reducido.
- **Gestión del tiempo:** revisar qué actividades contribuyen realmente a los objetivos y reducir las de escaso valor cuando sea posible.

## Relación con otros métodos

- [[productividad/matriz-de-eisenhower|Matriz de Eisenhower]] — distingue importancia y urgencia; Pareto ayuda a detectar dónde se concentra el impacto.
- [[productividad/ley-de-parkinson|Ley de Parkinson]] — permite contener la expansión del tiempo dedicado a las tareas seleccionadas.
- [[productividad/timeboxing|Timeboxing]] — reserva intervalos de trabajo para ejecutar las prioridades.
- [[productividad/kanban|Kanban]] — facilita visualizar y gestionar el flujo de las tareas priorizadas.

## Limitaciones

Un análisis de Pareto describe la concentración de una magnitud observada; no demuestra por sí solo causalidad. Sus conclusiones dependen de la calidad de los datos, el periodo y las categorías utilizadas.

Una incidencia poco frecuente puede ser crítica para la seguridad o la fiabilidad. Tampoco deben descartarse obligaciones legales, mantenimiento, accesibilidad o tareas esenciales por contribuir poco a una métrica inmediata.

El objetivo es orientar el esfuerzo hacia oportunidades de mejora, no eliminar automáticamente el resto del trabajo.

## Notas relacionadas

- [[productividad/index|Productividad y gestión del tiempo]]

## Referencias

- [Juran Institute — Pareto Principle (80/20 Rule) & Pareto Analysis Guide](https://www.juran.com/blog/a-guide-to-the-pareto-principle-80-20-rule-pareto-analysis/)
- [ASQ — What is a Pareto Chart?](https://asq.org/quality-resources/pareto)
