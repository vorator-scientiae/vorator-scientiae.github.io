---
graphParent: "identidad"
reviewed: false
title: Currículum
description: Formación, competencias técnicas y proyectos académicos de Guille, el ingeniero.
tags:
  - portfolio
  - ingenieria-informatica
---

# Guille, el ingeniero

**Ingeniero informático · Graduado por la [UNED](https://www.uned.es/) (2026)**

## Perfil profesional

Graduado en Ingeniería Informática con experiencia práctica en proyectos académicos de desarrollo de software, integración de aplicaciones, pruebas automatizadas, compiladores y sistemas. He diseñado y desarrollado individualmente una plataforma web de aprendizaje con arquitectura modular, API REST, persistencia de datos, recomendación híbrida y analítica de actividad.

Trabajo con un enfoque analítico, metódico y orientado a la calidad, combinando aprendizaje autónomo y colaboración. Busco iniciar mi trayectoria profesional en ingeniería informática, con especial interés en el desarrollo de software, los sistemas, el testing y la ciberseguridad, sin limitarme a estas áreas.

## Formación académica

**Grado en Ingeniería Informática** — Universidad Nacional de Educación a Distancia (UNED).

- Periodo: 2 de octubre de 2021 – 26 de octubre de 2026.
- Estudios finalizados.
- Trabajo de Fin de Grado: **9/10**.

[[formacion/grado-ingenieria-informatica|Consultar el plan de estudios y las guías docentes de la UNED]].

## Competencias técnicas

| Área | Conocimientos y herramientas |
| --- | --- |
| Programación | [Python](https://es.wikipedia.org/wiki/Python), [Java](https://es.wikipedia.org/wiki/Java_(lenguaje_de_programaci%C3%B3n)), [C++](https://es.wikipedia.org/wiki/C%2B%2B), [SQL](https://es.wikipedia.org/wiki/SQL), [Bash](https://www.gnu.org/software/bash/), [JavaScript](https://developer.mozilla.org/es/docs/Web/JavaScript) y ensamblador |
| Desarrollo web | [Django](https://www.djangoproject.com/), [Django REST Framework](https://www.django-rest-framework.org/), [APIs REST](https://es.wikipedia.org/wiki/Transferencia_de_Estado_Representacional), [JWT](https://jwt.io/), [React](https://es.react.dev/), [Vite](https://vite.dev/) y [Axios](https://axios-http.com/) |
| Datos e IA | [PostgreSQL](https://www.postgresql.org/), [MySQL](https://www.mysql.com/), [MinIO/S3](https://min.io/), [scikit-learn](https://scikit-learn.org/), sistemas de recomendación y [Hadoop](https://hadoop.apache.org/) |
| Sistemas y herramientas | [Linux](https://es.wikipedia.org/wiki/GNU/Linux), [Git](https://git-scm.com/), [GitHub](https://github.com/), [Docker](https://www.docker.com/) y [Docker Compose](https://docs.docker.com/compose/) |
| Testing y calidad | Pruebas Django/DRF, [Vitest](https://vitest.dev/), [Testing Library](https://testing-library.com/), [Pytest](https://docs.pytest.org/) (conocimiento general), casos de prueba, simulación de usuarios y pruebas básicas de carga |
| Redes y seguridad | [Nmap](https://nmap.org/), [Wireshark](https://www.wireshark.org/), análisis de tráfico, vulnerabilidades en entornos controlados y fundamentos de redes y criptografía |
| Fundamentos de ingeniería | Algoritmos y estructuras de datos, concurrencia, sistemas operativos, compiladores y arquitectura de computadores |

## Proyectos y experiencia práctica

### Plataforma de aprendizaje con sistema híbrido de recomendación

**UNED · 2026 · Trabajo de Fin de Grado individual · 9/10**

Diseño y desarrollo integral de una [plataforma](https://github.com/guillefdezq/PFG-UNED-2026-LSI-DACOR) para gestionar cursos, usuarios, matrículas, actividades, evaluaciones, estadísticas y recomendaciones personalizadas.

- Backend con Python, Django y Django REST Framework, APIs REST y autenticación JWT; frontend con React, Vite y Axios.
- Persistencia con PostgreSQL y almacenamiento de objetos compatible con S3 mediante MinIO.
- Recomendador híbrido con scikit-learn, TF-IDF y similitud coseno, combinando filtrado colaborativo, contenido, preferencias y actividad, con recálculo en segundo plano.
- Integración de los servicios mediante Docker Compose, variables de entorno, volúmenes y comprobaciones de salud.
- Organización del desarrollo mediante [[productividad/kanban|Kanban]], iteraciones incrementales, refactorización y validación por módulos.

#### Validación y pruebas

| Indicador | Resultado documentado |
| --- | ---: |
| Pruebas automatizadas | 393 |
| Pruebas de backend (Django/DRF) | 302 |
| Pruebas de frontend (Vitest y Testing Library) | 91 |
| Usuarios en ejecución local | 6.302 |
| Cursos en ejecución local | 2.574 |

Las suites se describen como superadas en la memoria del proyecto e incluyen pruebas funcionales, negativas, de permisos y regresión. El ensayo básico de rendimiento consistió en 32 peticiones distribuidas entre cuatro endpoints, con concurrencia 2 y sin errores HTTP.

> [!note] Alcance de la validación
> Los resultados corresponden a pruebas en entorno local y no constituyen una prueba de escalabilidad en producción.

[Consultar código fuente del TFG](https://github.com/guillefdezq/PFG-UNED-2026-LSI-DACOR) · [[proyectos|Proyectos]]

### Compilador — Procesadores del Lenguaje I y II

**UNED · 2024 · Prácticas académicas · Calificación de PL2: 10/10**

- Implementación progresiva de fases de un compilador con Java y ensamblador: análisis y procesamiento de lenguajes, generación de código y conceptos de bajo nivel.
- Gestión del código con Git y GitHub: commits, ramas, merges, resolución de conflictos, mantenimiento de alternativas y comparación de soluciones.

### Seguridad informática y redes

**2023 · Experimentación independiente · Laboratorio virtual controlado**

- Experimentación de hacking ético con una máquina virtual deliberadamente vulnerable, facilitada mediante contactos con FDIst, grupo de hacking ético de la Facultad de Informática de la UCM.
- Reconocimiento de servicios, análisis de tráfico y estudio controlado de vulnerabilidades con Nmap y Wireshark.
- Formación académica complementaria en redes, seguridad y criptografía.

Estas actividades se desarrollaron en un entorno de prácticas no productivo.

[[laboratorio|Laboratorio]]

### Colaboración académica y hackathon

- Sesiones de estudio a distancia con otros estudiantes para compartir conocimientos y contrastar soluciones técnicas.
- Participación en una hackathon centrada en los Objetivos de Desarrollo Sostenible (Agenda 2030).

## Competencias transversales

Pensamiento analítico, resolución de problemas, aprendizaje autónomo, adaptabilidad, iniciativa, autonomía, orientación a objetivos, rigor y atención al detalle, colaboración y trabajo en equipo.

## Idiomas

| Idioma | Nivel o formación |
| --- | --- |
| Inglés | C1 (MCER), Aptis ESOL General, British Council, 26 de octubre de 2026 |
| Chino | Conocimientos aproximados al antiguo HSK 3, sin acreditación |
| Alemán | Básico, sin acreditación |
| Francés | Estudiado hasta Bachillerato, sin acreditación |

## Explorar el jardín digital

- [[identidad|Sobre mí]]
- [[tecnologia|Tecnología]]
- [[proyectos|Proyectos]]
- [[laboratorio|Laboratorio]]
- [[index|Inicio]]

## Referencias

- [UNED](https://www.uned.es/)
- [Python](https://es.wikipedia.org/wiki/Python)
- [Java](https://es.wikipedia.org/wiki/Java_(lenguaje_de_programaci%C3%B3n))
- [C++](https://es.wikipedia.org/wiki/C%2B%2B)
- [SQL](https://es.wikipedia.org/wiki/SQL)
- [Bash](https://www.gnu.org/software/bash/)
- [JavaScript](https://developer.mozilla.org/es/docs/Web/JavaScript)
- [Django](https://www.djangoproject.com/)
- [Django REST Framework](https://www.django-rest-framework.org/)
- [APIs REST](https://es.wikipedia.org/wiki/Transferencia_de_Estado_Representacional)
- [JWT](https://jwt.io/)
- [React](https://es.react.dev/)
- [Vite](https://vite.dev/)
- [Axios](https://axios-http.com/)
- [PostgreSQL](https://www.postgresql.org/)
- [MySQL](https://www.mysql.com/)
- [MinIO/S3](https://min.io/)
- [scikit-learn](https://scikit-learn.org/)
- [Hadoop](https://hadoop.apache.org/)
- [Linux](https://es.wikipedia.org/wiki/GNU/Linux)
- [Git](https://git-scm.com/)
- [GitHub](https://github.com/)
- [Docker](https://www.docker.com/)
- [Docker Compose](https://docs.docker.com/compose/)
- [Vitest](https://vitest.dev/)
- [Testing Library](https://testing-library.com/)
- [Pytest](https://docs.pytest.org/)
- [Consultar código fuente del TFG](https://github.com/guillefdezq/PFG-UNED-2026-LSI-DACOR)
- [Nmap](https://nmap.org/)
- [Wireshark](https://www.wireshark.org/)
