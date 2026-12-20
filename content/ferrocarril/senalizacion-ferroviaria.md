---
icono: senalizacion-ferroviaria.png
reviewed: false
title: ASFA, PATO y sistemas ferroviarios
description: Protección, conducción automática, apertura de puertas y control del tráfico ferroviario.
tags: [ferrocarril, senalizacion, sistemas-embebidos, automatizacion]
---

## Concepto

La seguridad y automatización ferroviaria se construyen mediante subsistemas complementarios. Un sistema de protección del tren no es lo mismo que la conducción automática, la gestión de tráfico o la apertura de puertas.

## Comparación

| Sistema | Función principal | Contexto |
| --- | --- | --- |
| [ASFA](https://es.wikipedia.org/wiki/ASFA) / ASFA Digital | Anuncio de señales y frenado automático; supervisión discreta | Red ferroviaria española |
| [ATP](https://www.comunidad.madrid/infraestructuras/instalaciones) | Protección automática del tren | Familia de sistemas de seguridad |
| [ATO](https://es.wikipedia.org/wiki/ATO_%28ferrocarril%29) | Conducción automática bajo protección | Metro y ferrocarril automatizado |
| [PATO](https://www.comunidad.madrid/noticias/2018/05/26/metro-culmina-implantacion-sistema-apertura-puertas-automatica-linea-1) | Apertura automática de puertas | [[ferrocarril/metro-madrid-material-movil\|Metro de Madrid]] |
| ATC | Control automático de trenes | Arquitectura de control |
| [CBTC](https://es.wikipedia.org/wiki/CBTC) | Control de trenes basado en comunicaciones | Metro y transporte urbano |
| ETCS | Sistema europeo de control de trenes | Red ferroviaria interoperable |
| [ERTMS](https://www.era.europa.eu/domains/infrastructure/european-rail-traffic-management-system-ertms_en) | Marco europeo de gestión del tráfico ferroviario | Ferrocarril convencional y alta velocidad |
| LZB | Supervisión continua del tren | Determinadas líneas ferroviarias |
| CTC | Control de tráfico centralizado | Gestión de circulación |

## ASFA

Anuncio de Señales y Frenado Automático. Es un sistema de protección utilizado en la red ferroviaria española. El equipo embarcado obtiene información puntual de balizas asociadas a la señalización y supervisa el cumplimiento de determinadas restricciones. ASFA Digital añade procesamiento y controles de velocidad, entre otras funciones. Su supervisión no equivale a la de un sistema continuo que reciba información actualizada de la autorización de movimiento.

## ATP y ATO

ATP (Automatic Train Protection) engloba funciones de seguridad que supervisan el movimiento del tren y pueden intervenir cuando se incumplen límites autorizados. ATO (Automatic Train Operation) automatiza funciones de conducción, como la marcha y la parada en estación, dentro de los límites impuestos por el sistema de protección.

En Metro de Madrid existen instalaciones con ATP y ATO, documentadas por la Comunidad de Madrid. La conducción automática no implica necesariamente ausencia de maquinista.

## PATO — apertura automática de puertas

PATO es una funcionalidad real de Metro de Madrid, documentada oficialmente como sistema de apertura automática de puertas. Automatiza la apertura al llegar a la estación, reduciendo intervenciones manuales y contribuyendo a la regularidad del servicio. No sustituye a ATP ni a ASFA: gestiona una función diferente.

La Comunidad de Madrid anunció su implantación en línea 1 en mayo de 2018. Los contratos de 2019 documentan actuaciones para las series 3000, 7000, 8000 y 9000. En 2024 se anunció también su incorporación en el marco de la renovación de señalización de línea 7. Estos documentos acreditan proyectos o actuaciones, no que cada unidad esté equipada o que la funcionalidad esté activa en cualquier modo de conducción.

## ATC, CBTC y otros sistemas urbanos

ATC (Automatic Train Control) es una denominación general de arquitecturas de control automático; según el diseño puede integrar funciones de ATP, ATO y supervisión. CBTC (Communications-Based Train Control) utiliza comunicaciones tren-tierra para disponer de información actualizada del movimiento y gestionar la separación de trenes. Puede permitir intervalos menores, según la infraestructura y diseño de seguridad.

ATS (Automatic Train Supervision) supervisa el servicio, horarios y regulación. Los enclavamientos, circuitos de vía y contadores de ejes aportan funciones de seguridad y detección complementarias.

## ERTMS / ETCS y LZB

ERTMS (European Rail Traffic Management System) promueve la interoperabilidad europea. ETCS es su componente de control y protección; las comunicaciones ferroviarias forman parte de su arquitectura. LZB (Linienzugbeeinflussung) es un sistema de supervisión continua utilizado en determinadas líneas. ASFA, ERTMS y LZB son sistemas diferenciados que aparecen en la documentación de [Adif](https://www.adif.es/).

## Grados de automatización (GoA)

| Grado | Descripción general |
| --- | --- |
| GoA0 | Conducción a la vista |
| GoA1 | Conducción manual con protección |
| GoA2 | Conducción automática con personal responsable a bordo |
| GoA3 | Operación sin conductor, con personal a bordo |
| GoA4 | Operación sin personal necesario a bordo |

La clasificación describe el reparto de funciones entre humanos y sistemas, no una certificación universal de seguridad. La nueva línea 6 automatizada es un ejemplo de transición hacia GoA4, con entrada en servicio prevista para 2027.

## Relación con la ingeniería informática

Los ferrocarriles son un ejemplo de sistemas distribuidos y de tiempo real: control, comunicaciones, redundancia, verificación, gestión de fallos y seguridad funcional. Un mismo tren puede utilizar varios subsistemas coordinados. Esta nota es divulgativa, no un manual de operación ni mantenimiento.

[[ferrocarril/metro-madrid-material-movil|Material móvil de Metro de Madrid]] · [[ferrocarril/index|Ferrocarril y Metro]] · [[formacion/grado-ingenieria-informatica|Ingeniería informática]]

## Señalización exterior

Consulta [[ferrocarril/senales-ferrocarril-espana|Señales de ferrocarril en España]] para estudiar las familias de señales y su relación con los sistemas de protección.

## Referencias

- [BOE — Reglamento de Circulación Ferroviaria](https://www.boe.es/eli/es/rd/2015/07/17/664/con)
- [Adif — Sistemas e instalaciones de seguridad](https://www.adif.es/w/adif-adjudica-contrato-apoyo-mantenimiento-instalaciones-seguridad-red-ferroviaria-100-m%E2%82%AC)
- [Comunidad de Madrid — Instalaciones y ATP](https://www.comunidad.madrid/infraestructuras/instalaciones)
- [Comunidad de Madrid — PATO en línea 1 (2018)](https://www.comunidad.madrid/noticias/2018/05/26/metro-culmina-implantacion-sistema-apertura-puertas-automatica-linea-1)
- [Contrato PATO serie 3000](https://contratos-publicos.comunidad.madrid/contrato-publico/servicio-adecuacion-funcionalidad-apertura-automatica-puertas-pato-trenes-serie)
- [Contrato PATO series 7000 y 9000](https://contratos-publicos.comunidad.madrid/contrato-publico/servicio-instalacion-funcionabilidad-pato-trenes-series-7000-9000-metro-madrid-sa)
- [Contrato PATO series 8000](https://contratos-publicos.comunidad.madrid/contrato-publico/servicio-instalacion-funcionalidad-pato-trenes-series-8000-1a-8000-lote-2-metro)
- [Comunidad de Madrid — Renovación de señalización de línea 7](https://www.comunidad.madrid/noticias/2024/11/23/comunidad-madrid-renueva-sistema-senalizacion-linea-7-metro-mejorar-su-frecuencia-seguridad)

- [ASFA](https://es.wikipedia.org/wiki/ASFA)
- [ATO](https://es.wikipedia.org/wiki/ATO_%28ferrocarril%29)
- [CBTC](https://es.wikipedia.org/wiki/CBTC)
- [ERTMS](https://www.era.europa.eu/domains/infrastructure/european-rail-traffic-management-system-ertms_en)
- [Adif](https://www.adif.es/)
