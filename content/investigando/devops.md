---
title: DevOps
description: Investigación sobre cultura DevOps, integración y entrega continua, infraestructura, observabilidad y fiabilidad del software.
graphParent: "investigando/index"
graphColor: "#e5ba62"
graphIcon: "git-branch"
reviewed: false
tags: [investigacion, devops, cicd, automatizacion, sre]
---

## Pregunta de investigación

**¿Cómo entregar cambios de software de forma frecuente, verificable, segura y sostenible?**

[DevOps](https://aws.amazon.com/devops/what-is-devops/) combina colaboración entre desarrollo y operaciones, prácticas técnicas y aprendizaje continuo. No es simplemente un cargo, una herramienta o instalar una canalización de despliegue.

## Cultura y principios

Una forma habitual de organizar el enfoque es **CALMS**: *Culture*, *Automation*, *Lean*, *Measurement* y *Sharing* (cultura, automatización, mejora del flujo, medición y conocimiento compartido). Es un marco orientativo, no una certificación universal.

La investigación [DORA](https://dora.dev/research/) estudia capacidades técnicas, de procesos y culturales asociadas al rendimiento de los equipos. Conviene distinguir las correlaciones observadas, la evidencia disponible y las decisiones particulares de cada organización.

## Flujo de entrega

```text
Cambio de código
      ↓
Control de versiones (Git)
      ↓
Integración continua: build + pruebas + análisis
      ↓
Artefacto versionado
      ↓
Entrega / despliegue controlado
      ↓
Observabilidad → incidencias → aprendizaje
```

- **CI — integración continua:** integrar cambios frecuentemente y comprobarlos mediante compilación, pruebas y verificaciones automatizadas. Véase [DORA: Continuous integration](https://dora.dev/capabilities/continuous-integration/).
- **CD — entrega continua:** mantener el software en condiciones de desplegarse bajo demanda; no implica que todos los cambios deban publicarse automáticamente.
- **Despliegue continuo:** publicar automáticamente los cambios que superan los controles establecidos; es una práctica más específica.
- **Rollback y recuperación:** preparar una forma segura de revertir o mitigar una publicación problemática.

## Áreas que quiero estudiar

| Área | Herramientas o conceptos | Cuestión central |
| --- | --- | --- |
| Control de versiones | Git, GitHub | ¿Cómo revisar e integrar cambios? |
| CI/CD | [GitHub Actions](https://docs.github.com/es/actions), Jenkins | ¿Cómo automatizar pruebas y publicaciones? |
| Contenedores | [Docker](https://docs.docker.com/), Docker Compose | ¿Cómo obtener entornos reproducibles? |
| Orquestación | [Kubernetes](https://kubernetes.io/docs/home/) | ¿Cómo desplegar y gestionar servicios? |
| Infraestructura como código | [Terraform](https://developer.hashicorp.com/terraform/docs), Ansible | ¿Cómo versionar y reproducir infraestructura? |
| Observabilidad | [Prometheus](https://prometheus.io/docs/introduction/overview/), Grafana | ¿Cómo detectar y diagnosticar problemas? |
| GitOps | [Argo CD](https://argo-cd.readthedocs.io/en/stable/) | ¿Cómo reconciliar el estado desplegado con Git? |
| Seguridad | DevSecOps, gestión de secretos | ¿Cómo detectar riesgos durante todo el ciclo? |
| Fiabilidad | [SRE](https://sre.google/books/), SLI, SLO | ¿Cómo medir y gestionar el nivel de servicio? |

Estas tecnologías son **opciones de estudio**, no una lista de herramientas obligatorias para cualquier proyecto. Kubernetes, por ejemplo, puede introducir una complejidad innecesaria en un sitio estático.

## Métricas: qué medir y qué evitar

DORA utiliza métricas de rendimiento de entrega y de fiabilidad. Entre las más conocidas están el tiempo hasta producción, la frecuencia de despliegue, las tasas de fallos asociados a cambios y la recuperación de despliegues fallidos. Las definiciones han evolucionado, por lo que conviene consultar las [fuentes actuales de DORA](https://dora.dev/research/) antes de fijar indicadores.

Medir más despliegues no es un objetivo por sí mismo: deben interpretarse junto con la estabilidad, la experiencia del usuario y la calidad del trabajo.

## Caso práctico: Vorator Scientiae

El [portfolio](https://github.com/vorator-scientiae/vorator-scientiae.github.io) utiliza GitHub y un generador estático basado en Quartz. Es un entorno útil para investigar la cadena de publicación sin necesidad de desplegar una plataforma de microservicios.

**Experimento propuesto (pendiente de ejecutar):**

1. Identificar los *workflows* y el evento que dispara cada uno.
2. Dibujar el flujo desde un commit hasta la publicación en GitHub Pages.
3. Comprobar qué pruebas y validaciones se ejecutan antes del despliegue.
4. Provocar un fallo controlado en una rama de pruebas y analizar los registros.
5. Documentar la recuperación y proponer mejoras medibles.

No se atribuyen aquí pruebas o garantías que aún no se han inspeccionado. Los resultados se incorporarán después del experimento.

## Relación con el desarrollo asistido por IA

Cuando un agente modifica archivos de forma autónoma, las prácticas de CI, revisión, control de cambios y observabilidad adquieren especial importancia. Véase [[investigando/metodo-karpathy|la investigación sobre Karpathy y el software con IA]].

[[investigando/index|Investigando]] · [[proyectos|Proyectos]] · [[index|Inicio]]

## Referencias

- [AWS — ¿Qué es DevOps?](https://aws.amazon.com/devops/what-is-devops/)
- [DORA — Investigación](https://dora.dev/research/)
- [DORA — Integración continua](https://dora.dev/capabilities/continuous-integration/)
- [Documentación de GitHub Actions](https://docs.github.com/es/actions)
- [Documentación de Docker](https://docs.docker.com/)
- [Documentación de Kubernetes](https://kubernetes.io/docs/home/)
- [Documentación de Terraform](https://developer.hashicorp.com/terraform/docs)
- [Documentación de Prometheus](https://prometheus.io/docs/introduction/overview/)
- [Documentación de Argo CD](https://argo-cd.readthedocs.io/en/stable/)
- [Google — SRE Books](https://sre.google/books/)
- [Repositorio de Vorator Scientiae](https://github.com/vorator-scientiae/vorator-scientiae.github.io)
