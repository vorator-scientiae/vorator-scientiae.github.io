---
graphParent: "proyectos"
reviewed: false
title: Hoja de ruta de guillefdezq.github.io
description: Visión, líneas futuras y experimentos previstos para el portfolio y jardín digital.
tags:
  - jardin-digital
  - roadmap
  - proyectos
---

# guillefdezq.github.io — Next steps

> [!note] Proyecto vivo
> Esta hoja de ruta recoge ideas y líneas de exploración, no funcionalidades ya terminadas ni compromisos con fechas de entrega.

## Visión

Quiero que guillefdezq.github.io evolucione desde un portfolio y jardín digital hacia un espacio personal interactivo inspirado en los sistemas operativos, donde convivan mis conocimientos técnicos, proyectos, experimentos, música y aficiones. La interfaz debe invitar a explorar y descubrir conexiones, sin renunciar a la velocidad, la accesibilidad ni la independencia del contenido Markdown.

## Líneas que quiero explorar

### Identidades visuales intercambiables

- **Unix / MS-DOS / VGA:** conservar la interfaz actual como tema principal, con IBM VGA 8×16, paneles negros, grises y azules.
- **Chicago / Windows 95 y 98:** ventanas biseladas, escritorio clásico, menús y barras de tareas.
- **Frutiger Aero / Windows Vista y 7:** cristal, transparencias, degradados y naturaleza vectorial.
- Selector de temas persistente, sin recargar la página y sin alterar las notas.
- Logotipos, iconos y fondos realizados mediante SVG y CSS, respetando la identidad de guillefdezq.github.io.

### Música y cultura

Crear una sección dedicada a la música: descubrimientos, álbumes, géneros, artistas, listas de reproducción y notas personales, conectados mediante el grafo.

Me gustaría explorar un reproductor inspirado en Winamp o en las interfaces multimedia clásicas, con controles de reproducción y volumen, sin reproducción automática. Utilizaría audio propio o autorizado y enlaces a plataformas externas para música de terceros, evitando redistribuir contenido protegido sin permiso.

### Terminal y herramientas Linux

La terminal simulada se ha retirado de la interfaz. Como línea futura, quiero explorar una terminal funcional opcional que permita explorar el sitio, ejecutar scripts de Bash o herramientas de Linux en un entorno adecuado y consultar información actualizada.

Comandos propuestos:

| Comando | Función prevista |
| --- | --- |
| `help`, `ls`, `cd`, `pwd`, `cat` | Navegar y consultar notas |
| `grep docker`, `find linux` | Buscar contenido dentro del jardín digital |
| `search <consulta>` | Buscar información en fuentes externas compatibles |
| `github <repositorio>` | Consultar datos públicos de repositorios |
| `man <comando>` | Consultar referencias y ejemplos de Linux |
| `run <script>` | Ejecutar ejemplos autorizados en un entorno aislado, si es viable |

#### Arquitectura y límites

GitHub Pages sirve archivos estáticos: no puede ejecutar Bash en el servidor al recibir una petición. La primera vía será JavaScript en el navegador, con comandos de navegación, búsqueda local y consultas a APIs públicas que admitan CORS. Las respuestas externas dependerán de disponibilidad, límites de uso y actualización de las fuentes.

Como línea experimental, me gustaría investigar la ejecución de herramientas compiladas a WebAssembly o de un sistema Linux emulado en el navegador, cargado únicamente bajo demanda y aislado del sitio. No equivale a disponer de una shell del servidor y puede resultar demasiado pesado en móviles modestos.

GitHub Actions podrá ejecutar scripts reales de Bash en tareas programadas o al publicar cambios, generando archivos JSON y otros datos que la web pueda leer. Estas tareas no constituyen una API interactiva en tiempo real.

Si algún experimento necesita un backend, se evaluará aparte; no quiero que el funcionamiento básico dependa de un servidor propio. No se expondrán secretos, tokens de escritura, ni ejecución arbitraria de comandos en infraestructura compartida.

### Markdown ejecutable y componentes interactivos (bloques interactivos)

- [ ] Implementar bloques de código ejecutable y componentes web nativos dentro de las notas Markdown.

Quiero que las notas técnicas no sean únicamente documentación estática. Cuando explique cómo implementar un algoritmo, una herramienta, una interfaz o un procedimiento, me gustaría integrar su implementación real en la propia página: controles, formularios, botones, gráficos y resultados que respondan a la interacción del visitante. No se trata de mostrar una captura ni de simular la ejecución mediante la terminal de guillefdezq.github.io.

#### Ejemplos previstos

- Una nota sobre redes que incluya una calculadora de subredes IPv4 funcional.
- Una explicación de algoritmos que permita modificar los datos de entrada y visualizar los pasos y el resultado del algoritmo real.
- Un tutorial de JavaScript o CSS que incluya la demostración funcional de la interfaz descrita.
- Una nota sobre APIs que permita introducir una consulta, solicitar datos a una fuente pública compatible y mostrar los resultados reales con su procedencia y fecha de consulta.
- Una explicación de un script Bash que permita ejecutar su lógica real cuando exista un entorno compatible y aislado; en caso contrario, mostrar el código y explicar sus requisitos sin fingir la ejecución.

#### Propuesta técnica

Investigar una extensión o plugin de Quartz que reconozca bloques Markdown explícitamente marcados como interactivos y los transforme durante la compilación en componentes HTML, CSS y JavaScript. Por ejemplo, un bloque `interactive` podría declarar el identificador de un componente revisado y sus parámetros. El código de implementación podría mantenerse en módulos versionados o, para notas de confianza, compilarse desde bloques de código autorizados tras una revisión. La sintaxis definitiva se decidirá durante el desarrollo.

Los componentes se renderizarán dentro del cuerpo de la nota, compartirán las variables CSS y la tipografía del tema activo y podrán utilizarse con teclado y en móvil. Deberán funcionar también tras la navegación SPA de Quartz, sin duplicar listeners ni conservar recursos innecesarios entre páginas. Los bloques de código convencionales seguirán siendo ejemplos de solo lectura.

#### Restricciones y seguridad

- Ejecución explícita y limitada a código propio revisado. Nunca ejecutar automáticamente código copiado de fuentes externas, contenido generado sin revisar o datos introducidos por visitantes.
- Preferir un registro de componentes y parámetros validados; evitar `eval`, `new Function` y la inyección indiscriminada de scripts o HTML.
- Los componentes de confianza podrán integrarse directamente en el DOM de la nota. El código experimental o editable por visitantes deberá ejecutarse en un entorno aislado (por ejemplo, un iframe sandbox sin acceso al origen principal, o un worker con permisos limitados, según el caso), con límites de tiempo y recursos. El aislamiento técnico no implica que la interfaz tenga que parecer una simulación.
- JavaScript puede ejecutarse realmente en el navegador; Bash, Python y otros lenguajes requieren un runtime compatible, WebAssembly, emulación o ejecución durante la compilación. No se afirmará que un script Bash se ejecuta en vivo si solo se está reproduciendo su salida.
- No exponer credenciales ni permitir acceso arbitrario al sistema de archivos, al repositorio o a servicios externos. Las consultas de red se limitarán a fuentes autorizadas y compatibles con CORS, con tratamiento de errores.
- Cargar los módulos pesados bajo demanda, ofrecer alternativa estática accesible y mantener el sitio usable en dispositivos de bajo rendimiento.

Esta funcionalidad es independiente de una futura terminal opcional: bloques interactivos convierte cada nota en una posible aplicación interactiva integrada en el sitio.

## Otras ideas para explorar

Las siguientes son propuestas abiertas, no decisiones definitivas.

- **Escritorio interactivo:** lanzador de aplicaciones, ventanas opcionales, navegación por teclado y paneles adaptables a móvil.
- **Laboratorio de ingeniería:** demostraciones interactivas de algoritmos, redes, estructuras de datos, compiladores y sistemas de recomendación.
- **Biblioteca técnica:** fichas de comandos, fragmentos de código, apuntes, tutoriales y documentación enlazada.
- **Panel de proyectos:** repositorios, lenguajes y actividad pública mediante datos de GitHub, con caché y actualización controlada.
- **Museo de interfaces:** evolución de sistemas operativos, diseño gráfico y tecnología, con recreaciones originales.
- **Registro de actividad:** diario de aprendizaje, changelog, notas recientes y RSS.
- **Grafo avanzado:** mantener el grafo nativo de Quartz; mejorar la legibilidad y explorar colores por categoría e iconos solo si pueden integrarse sin alterar su visualización original.
- **Modo ligero y offline:** evaluar caché local y PWA, manteniendo una experiencia usable sin cargar experimentos pesados.
- **Herramientas de consulta:** calculadoras de redes, conversores, codificación de texto y utilidades de desarrollo locales.

## Orden orientativo de desarrollo

| Fase | Objetivo |
| --- | --- |
| 1 | Estabilizar la interfaz VGA, accesibilidad y rendimiento |
| 2 | Ampliar el contenido técnico, portfolio y música |
| 3 | Crear un sistema de temas y preferencias persistentes |
| 4 | Explorar una terminal funcional opcional y ampliar la búsqueda local; crear los primeros bloques interactivos ejecutables |
| 5 | Integrar fuentes públicas de información y datos actualizados mediante APIs o Actions |
| 6 | Experimentar con herramientas Linux aisladas, WebAssembly y escritorio interactivo |

## Principios

- GitHub Pages y Quartz como base estática.
- Markdown y wikilinks como fuente principal del conocimiento.
- Recursos gráficos vectoriales y tipografías servidas localmente.
- Carga progresiva: música, emulación y herramientas avanzadas solo cuando se soliciten.
- Seguridad, privacidad, licencias, accesibilidad y navegación por teclado.
- Mantener la web ligera, especialmente para dispositivos de bajo rendimiento.

## Referencias técnicas

- [GitHub Pages: creación de un sitio estático](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)
- [Frutiger Aero — CARI](https://cari.institute/aesthetics/frutiger-aero)

## Nodos relacionados

- [[index|Inicio]]
- [[proyectos|Proyectos]]
- [[laboratorio|Laboratorio]]
- [[tecnologia|Tecnología]]
- [[hobbies|Aficiones]]
