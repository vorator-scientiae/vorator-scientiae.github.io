# Grafo de jardín digital

Se ha restaurado el plugin nativo `@quartz-community/graph`. Mantiene la distribución dinámica mediante fuerzas, el arrastre de nodos, el zoom, los nodos de etiquetas y la distinción entre grafo local y global. Las opciones se ajustan en `quartz.config.yaml`.

El botón Grafo global y F3 llaman al control nativo. Ctrl/Cmd+G y Escape son atajos del plugin. F2 alterna el buscador nativo (Ctrl/Cmd+K). Las etiquetas conservan el tamaño y la opacidad estándar del plugin; la distancia entre nodos enlazados es 35 en vez de 30.

Los campos `graphColor`, `graphParent` y `graphIcon` previamente añadidos a las notas se conservan como metadatos para una posible integración futura. El plugin nativo no los interpreta; no hay herencia de color ni iconos personalizados activos. No se ha modificado el motor gráfico.

La shell simulada permanece retirada.
