---
title: "Desarrollo de software con IA: el enfoque de Andrej Karpathy"
description: Investigación sobre Software 1.0, 2.0 y 3.0, vibe coding, agentes de programación y verificación del código generado.
graphParent: "investigando/index"
graphColor: "#e5ba62"
icono: karpathy.png
reviewed: false
aliases: ["Método Karpathy", "Software 3.0", "Vibe coding"]
tags: [investigacion, inteligencia-artificial, desarrollo-de-software, programacion]
---

## Pregunta de investigación

**¿Cómo cambia la ingeniería del software cuando una parte significativa del código la produce un modelo de lenguaje?** Y, sobre todo: ¿qué responsabilidades siguen recayendo en quien diseña, revisa y mantiene el sistema?

Se utiliza a veces la expresión «método Karpathy», pero **no hay una metodología formal y única con ese nombre**. Para evitar atribuciones incorrectas, esta nota separa las ideas que [Andrej Karpathy](https://karpathy.github.io/) ha expuesto de una propuesta práctica de trabajo que construiremos aquí.

## Los tres paradigmas

En su planteamiento [*Software 2.0*](https://karpathy.medium.com/software-2-0-a64152b37c35) y en la charla [*Software Is Changing (Again)*](https://www.youtube.com/watch?v=LCEmiRjPEtQ), Karpathy distingue tres formas de especificar el comportamiento de un sistema:

| Paradigma | Qué se «programa» principalmente | Ejemplo |
| --- | --- | --- |
| **Software 1.0** | Instrucciones explícitas escritas por desarrolladores | Una función implementada en Python |
| **Software 2.0** | Pesos de un modelo aprendidos mediante entrenamiento | Una red neuronal entrenada para clasificar imágenes |
| **Software 3.0** | Instrucciones y contexto en lenguaje natural que orientan a un modelo | Pedir a un LLM que transforme datos o programe una función |

Estas categorías son un modelo conceptual: en un producto real pueden convivir código tradicional, modelos entrenados y sistemas basados en instrucciones.

## Vibe coding: definición y límites

Karpathy acuñó el término [*vibe coding* en febrero de 2025](https://x.com/karpathy/status/1886192184808149383) para describir una forma experimental de crear pequeñas aplicaciones en la que se acepta código generado por un modelo sin estudiar detenidamente cada cambio y se corrigen errores mediante nuevas instrucciones.

**No equivale a cualquier programación asistida por IA.** Si un desarrollador inspecciona el código, comprende el diseño, escribe pruebas y asume la responsabilidad de los cambios, está realizando un trabajo más supervisado que el *vibe coding* descrito originalmente.

El enfoque puede acelerar prototipos, pero plantea riesgos claros si se traslada sin controles a sistemas mantenidos en producción:

- Errores funcionales que una demostración visual no detecta.
- Dependencias, licencias o configuraciones inseguras.
- Cambios difíciles de mantener y comportamiento no documentado.
- Pruebas que confirman una implementación equivocada, en lugar del requisito real.

## Contexto y programación agéntica

En aplicaciones basadas en modelos de lenguaje, el contexto puede incluir objetivos, archivos relevantes, convenciones del repositorio, ejemplos, restricciones y resultados de pruebas. Esta práctica suele llamarse *context engineering*, pero **no debe presentarse como una metodología exclusiva de Karpathy**.

Los agentes de programación amplían la interacción: pueden inspeccionar un repositorio, proponer un plan, editar archivos, ejecutar comprobaciones y reintentar tras un fallo. Su autonomía no elimina la necesidad de establecer permisos, criterios de aceptación y controles de revisión.

## Propuesta de ciclo de trabajo para experimentar

> [!important] Protocolo propio, no una receta atribuida a Karpathy
> El siguiente flujo es una hipótesis de trabajo para estudiar en este jardín digital.

1. **Definir el problema:** comportamiento esperado, restricciones, riesgos y ejemplos comprobables.
2. **Explorar antes de editar:** arquitectura existente, código relacionado, pruebas y convenciones.
3. **Planificar cambios pequeños:** identificar archivos afectados y criterios de aceptación.
4. **Implementar con asistencia de IA:** generar o modificar código sin perder trazabilidad.
5. **Verificar:** revisar diferencias, pruebas automatizadas, accesibilidad y seguridad relevantes.
6. **Integrar:** documentar la decisión, revisar el cambio y comprobar el despliegue.
7. **Aprender:** registrar fallos de la IA, retrabajo y tareas donde realmente ahorró tiempo.

## Experimento pendiente: este portfolio

Aplicar el protocolo anterior a una mejora pequeña en el [repositorio del jardín digital](https://github.com/vorator-scientiae/vorator-scientiae.github.io), por ejemplo un nuevo componente o una prueba de navegación.

**Medidas propuestas:** tiempo de implementación y revisión, número de iteraciones, fallos detectados después de generar el código, cobertura de los criterios de aceptación y facilidad para explicar el cambio una semana después. No hay resultados todavía: esta es una propuesta de experimento.

## Preguntas abiertas

- ¿Cuánto trabajo de revisión es necesario para que la generación de código sea realmente rentable?
- ¿En qué momento un agente debe detenerse y pedir intervención humana?
- ¿Cómo evitar que el código generado incremente la deuda técnica?
- ¿Qué controles de [[investigando/devops|DevOps]] ayudan a detectar fallos antes de publicar?

[[investigando/index|Investigando]] · [[laboratorio|Laboratorio]] · [[index|Inicio]]

## Referencias

- [Página personal de Andrej Karpathy](https://karpathy.github.io/)
- [Andrej Karpathy — Software 2.0](https://karpathy.medium.com/software-2-0-a64152b37c35)
- [Andrej Karpathy — Software Is Changing (Again), conferencia de 2025](https://www.youtube.com/watch?v=LCEmiRjPEtQ)
- [Andrej Karpathy — publicación original sobre vibe coding (2 de febrero de 2025)](https://x.com/karpathy/status/1886192184808149383)
- [Repositorio de Vorator Scientiae](https://github.com/vorator-scientiae/vorator-scientiae.github.io)
