# Herramientas del jardín digital

F1 inicio, F2 búsqueda, F3 grafo, F4 editor, F5 recarga nativa, F6 relaciones, F7 nota aleatoria, F8 temas. Todos tienen botones táctiles en una barra fija inferior, con espacio reservado para no cubrir el contenido. Los diálogos propios incluyen una copia de la barra. Ctrl+K y Ctrl+G nativos se conservan. Algunos navegadores/SO interceptan teclas de función.

F4 abre directamente el archivo Markdown público de la nota en el editor de GitHub, en la rama v5, a partir de su ruta original en content/. El visitante debe autenticarse y confirmar allí la contribución; no hay credenciales de escritura en la web. Las páginas sin Markdown público editable no abren el editor. El código del editor local anterior se conserva, pero F4 ya no lo abre. Si se modifica sustancialmente una nota revisada con ayuda de IA, debe restablecerse reviewed: false según la política editorial.

F6 reutiliza los enlaces de Quartz disponibles en la compilación, filtrando páginas ocultas/cifradas. F7 elige otra nota pública. F8 conserva la preferencia en localStorage: VGA predeterminado, EDIT.EXE (escritorio azul, panel gris y texto negro con colores VGA), CGA, verde, ámbar y primeras aproximaciones Chicago/Aero. Los temas alternativos no están limitados a VGA.

No hay automatización issue → PR: requiere diseño de permisos y revisión explícita del propietario.

## Sonidos de interfaz

El botón «Sonido» de la barra inferior activa o desactiva los efectos. Están desactivados inicialmente; la elección se guarda localmente. El navegador puede requerir interacción previa para habilitar Web Audio. No se descargan grabaciones ni se usa un servidor.

`quartz/static/workspace-audio.js` define las secuencias y los timbres de cada tema. Inicio: 880 → 440 Hz; abrir: 880 Hz; cerrar: 440 Hz; cambiar de ventana/pestaña: 660 Hz; aleatorio: 440 → 880 Hz; error: tres pulsos de 330 Hz. Se conserva la secuencia entre temas, con timbres distintos. Inicio y aleatorio tienen prioridad sobre el cierre de ventana; los errores interrumpen otros efectos. No se reproducen sonidos al mover el cursor, escribir o cambiar de pestaña del navegador. La pestaña oculta detiene los efectos. Un 404 puede sonar en navegación interna si el audio ya está habilitado; la reproducción automática en carga directa depende del navegador.

Las transiciones normales entre páginas de Quartz (incluidos Atrás y Adelante) reutilizan el tono intermedio de 660 Hz. No suena al desplazarse entre encabezados de una misma nota ni durante la carga inicial. Inicio, Aleatorio y la pantalla de error conservan sus efectos propios.

### Instrumento Frutiger Aero

Aero utiliza una muestra estéreo original generada localmente por síntesis modal de cristal y modulación FM de una gota, con reflexiones cortas incorporadas. La muestra se construye una sola vez por contexto de audio y se reproduce con `AudioBufferSourceNode` a distintas velocidades para mantener las frecuencias y secuencias de los seis eventos. No es una grabación de cristal o agua reales, no incluye sonidos de Windows ni necesita archivos de terceros. La cola de resonancia se limita a 120 ms (45 ms en el error) y se corta al silenciar u ocultar la página. Los perfiles retro de oscilador simple mantienen su síntesis anterior.

### Instrumento Chicago

Chicago utiliza una muestra monofónica original de piano eléctrico y lámina metálica por síntesis FM de dos operadores, con armónicos de ataque, filtrado y cuantización suave a 12 bits. La fuente PCM se genera una sola vez por contexto a 22,05 kHz y se reproduce con `AudioBufferSourceNode` a las frecuencias originales. La estética evoca las tarjetas de sonido de los PC de los años noventa, sin emular un chip concreto ni copiar sonidos de Windows. La cola de cada nota es de hasta 115 ms (22 ms en el error), sin reverberación añadida. El ataque incluye una lámina ligeramente desafinada y un transitorio percusivo; las secuencias de dos notas tienen mayor separación. El selector F8 permite escuchar una prueba del perfil activo si el sonido está habilitado. No requiere grabaciones, archivos externos ni librerías MIDI.
