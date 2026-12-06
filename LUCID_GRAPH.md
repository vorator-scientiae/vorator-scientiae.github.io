# Grafo de LucidOS

Se ha restaurado el plugin nativo `@quartz-community/graph`. Mantiene la distribución dinámica mediante fuerzas, el arrastre de nodos, el zoom, los nodos de etiquetas y la distinción entre grafo local y global. Las opciones se ajustan en `quartz.config.yaml`.

El botón Grafo global y F3 llaman al control nativo. Ctrl/Cmd+G y Escape son atajos del plugin. Las etiquetas se han ampliado y se ajustó el parámetro de opacidad al hacer zoom; el plugin decide cuándo mostrarlas, por lo que pueden seguir ocultas antes del primer zoom o hover.

Los campos `graphColor`, `graphParent` y `graphIcon` previamente añadidos a las notas se conservan como metadatos para una posible integración futura. El plugin nativo no los interpreta; no hay herencia de color ni iconos personalizados activos. No se ha modificado el motor gráfico.

La shell simulada permanece retirada.
