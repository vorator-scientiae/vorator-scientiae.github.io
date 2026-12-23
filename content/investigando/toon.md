---
title: "TOON: Token-Oriented Object Notation"
description: Formato de serialización de datos para reducir el consumo de tokens en el contexto de modelos de lenguaje; comparación con JSON y CSV.
graphParent: "investigando/index"
graphColor: "#e5ba62"
icono: toon.png
reviewed: false
aliases: ["TOON", "Token-Oriented Object Notation"]
tags: [investigacion, inteligencia-artificial, serializacion, llm, optimizacion]
---

## Pregunta de investigación

**¿Podemos reducir el número de tokens que necesita un modelo de lenguaje para interpretar datos estructurados sin perder información ni precisión?**

La idea surge de una [publicación de Aymane Mrini en LinkedIn](https://lnkd.in/p/edfC-_fe) sobre TOON. En ella se plantean ahorros considerables en tokens de entrada. La referencia a un posible ahorro millonario de Duolingo es especulativa: no aporta pruebas de que la empresa utilice este formato ni de cuánto ahorraría.

## Qué es TOON

[Token-Oriented Object Notation (TOON)](https://github.com/toon-format/toon) es una representación textual del modelo de datos de [JSON](https://www.rfc-editor.org/rfc/rfc8259). Está orientada especialmente a enviar información estructurada como contexto a los modelos de lenguaje (LLM).

Su objetivo es reducir la repetición de claves, comillas y delimitadores. Combina una estructura basada en indentación, similar a [YAML](https://yaml.org/spec/1.2.2/), con una representación tabular inspirada en [CSV](https://www.rfc-editor.org/rfc/rfc4180). El formato conserva los tipos básicos de JSON y permite reconstruir los datos mediante un decodificador compatible.

La [especificación oficial](https://github.com/toon-format/spec/blob/main/SPEC.md) consultada en diciembre de 2026 corresponde a la versión 4.4, todavía en estado de borrador de trabajo.

## Ejemplo: JSON frente a TOON

Datos de ejemplo en JSON:

```json
{
  "productos": [
    {"id": 1, "nombre": "Teclado", "stock": 12},
    {"id": 2, "nombre": "Raton", "stock": 8},
    {"id": 3, "nombre": "Monitor", "stock": 5}
  ]
}
```

Representación equivalente en TOON:

```text
productos[3]{id,nombre,stock}:
  1,Teclado,12
  2,Raton,8
  3,Monitor,5
```

- `productos`: clave que contiene el array.
- `[3]`: número de elementos declarados.
- `{id,nombre,stock}`: campos en el orden en que aparecerán los valores de cada fila.
- Cada línea posterior representa un objeto del array.

En arrays uniformes las claves se declaran una sola vez. Si el array contiene objetos heterogéneos, el formato puede utilizar una representación en forma de lista; los objetos también pueden expresarse mediante niveles de indentación. Las longitudes declaradas y los campos facilitan la detección de determinadas inconsistencias sintácticas, pero no garantizan la veracidad ni la calidad semántica de la información.

## Comparación entre formatos

| Formato | Ventajas | Limitaciones |
| --- | --- | --- |
| JSON | Interoperabilidad, tipos, anidamiento y amplio soporte en APIs. | Las claves repetidas y el formato con espacios pueden aumentar el número de tokens. |
| TOON | Representación compacta y estructura explícita para listas uniformes; admite jerarquías. | Requiere conversión y soporte adicional; no siempre supera a JSON compacto. |
| CSV | Especialmente compacto para tablas planas y ampliamente compatible. | No representa jerarquías ni tipos JSON de manera nativa. |
| YAML | Cómodo para leer estructuras jerárquicas. | La sintaxis es más amplia y no está específicamente optimizada para reducir tokens en un LLM. |

## ¿Cuánto se ahorra realmente?

Los [benchmarks del proyecto TOON](https://github.com/toon-format/toon#benchmarks) utilizan, entre otras medidas, el tokenizador `o200k_base`. Algunos resultados publicados, consultados el 23 de diciembre de 2026:

| Conjunto evaluado | JSON formateado | JSON compacto | TOON | CSV |
| --- | ---: | ---: | ---: | ---: |
| Registros uniformes de empleados | 127 061 | 79 057 | 49 978 | 47 153 |
| Configuración muy anidada | 905 | 552 | 589 | No comparable |

Las cifras son tokens del benchmark, no mediciones propias. En el primer caso, TOON reduce aproximadamente un 60,7 % frente a JSON formateado y un 36,8 % frente a JSON compacto, pero CSV es aún más compacto. En el segundo, TOON necesita aproximadamente un 6,7 % más de tokens que JSON compacto.

Por tanto, el ahorro anunciado del 30–60 % puede ser plausible para determinados datos, pero **no es una propiedad universal del formato**. También debe distinguirse el número de caracteres del número de tokens: cada modelo puede tokenizar el mismo texto de forma diferente.

Reducir tokens de entrada puede disminuir el coste de una API si esta factura por tokens, pero el ahorro total dependerá también de las respuestas generadas, la caché, las tarifas y el coste de la conversión. Menos tokens no implica necesariamente menor latencia ni mayor precisión.

## Aplicación mediante una capa de conversión

Una posible arquitectura consiste en mantener JSON como formato de intercambio entre servicios y convertir los datos a TOON exclusivamente cuando se preparan las entradas de un modelo.

La [implementación de referencia para TypeScript](https://github.com/toon-format/toon#installation--quick-start) puede instalarse mediante:

```bash
npm install @toon-format/toon
```

Ejemplo de uso en JavaScript:

```javascript
import { encode } from '@toon-format/toon'

const productos = [
  { id: 1, nombre: 'Teclado', stock: 12 },
  { id: 2, nombre: 'Raton', stock: 8 },
  { id: 3, nombre: 'Monitor', stock: 5 }
]

console.log(encode({ productos }))
```

No es necesario modificar el formato de la base de datos o de una API REST existente. En particular, TOON no sustituye los esquemas JSON ni la validación de respuestas de herramientas, y no evita por sí mismo la inyección de instrucciones a través de datos no confiables.

## Experimento pendiente

Para comprobar su utilidad en un sistema de agentes o en el [[investigando/metodo-karpathy|desarrollo asistido por IA]]:

1. Seleccionar conjuntos de datos planos, uniformes, heterogéneos y profundamente anidados.
2. Serializar exactamente los mismos datos en JSON compacto, TOON y, cuando proceda, CSV.
3. Verificar que la conversión TOON → JSON conserva los valores y tipos.
4. Medir los tokens de entradas completas con el tokenizador del modelo elegido, incluyendo las instrucciones necesarias para interpretarlas.
5. Plantear las mismas preguntas de recuperación, filtrado y agregación sobre cada representación.
6. Comparar exactitud, latencia, errores de interpretación y coste total.

Todavía no se ha ejecutado este experimento en Vorator Scientiae. Es una línea de investigación para evaluar con datos propios.

[[investigando/index|Investigando]] · [[laboratorio|Laboratorio]] · [[index|Inicio]]

## Referencias

- [Aymane Mrini — publicación en LinkedIn que motivó esta investigación](https://lnkd.in/p/edfC-_fe)
- [TOON — repositorio oficial, implementación y benchmarks](https://github.com/toon-format/toon)
- [TOON — especificación oficial](https://github.com/toon-format/spec/blob/main/SPEC.md)
- [TOON — metodología de los benchmarks](https://github.com/toon-format/toon/blob/main/benchmarks/README.md)
- [TOON — guía de instalación y uso](https://github.com/toon-format/toon#installation--quick-start)
- [RFC 8259 — JSON](https://www.rfc-editor.org/rfc/rfc8259)
- [RFC 4180 — CSV](https://www.rfc-editor.org/rfc/rfc4180)
- [YAML 1.2.2 — especificación](https://yaml.org/spec/1.2.2/)
