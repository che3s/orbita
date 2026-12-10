# Órbita

Portal de estudio para 1º y 2º de Bachillerato con forma de sistema solar: cada asignatura es un planeta y cada planeta guarda sus temas.

Al pulsar un planeta la cámara se acerca despacio hasta él. Una vez allí, el planeta gira sobre su eje y los temas lo rodean como lunas: 1º de Bachillerato a un lado y 2º al otro.

> Versión beta. Los temas tienen contenido de ejemplo; solo *Física › Cinemática* incluye un texto de muestra.

## Ver la web en local

Es una web estática, sin dependencias ni compilación. Puedes abrir `index.html` directamente en el navegador o servirla con:

```bash
python -m http.server 5500
```

y entrar en <http://localhost:5500>.

## Estructura

```
index.html        Página única
css/styles.css    Estilos y paleta
js/data.js        Asignaturas, temas y contenidos (lo único que hay que tocar para añadir material)
js/app.js         Navegación, vistas y transiciones (sistema solar, planeta, tema)
js/planet-gl.js   Planeta grande en WebGL que gira sobre su eje
js/textures.js    Texturas procedurales de los planetas (se calculan en un Web Worker)
js/music.js       Música ambiental generada con la Web Audio API (sin archivos de audio)
js/starfield.js   Fondo de estrellas
js/pomodoro.js    Contador pomodoro de la barra superior
js/pdfs.js        Lista de PDF descargables (la genera tools/generar-pdfs.js)
imprimir.html     Página con la que se imprimen los temas en PDF
pdf/              PDF de los temas, por asignatura
tools/            Scripts de mantenimiento
js/estudiar.js    Página «Estudiar mejor»: técnicas, planificador de repasos, lista de examen y enlaces
```

Las direcciones usan `#`, por ejemplo `#/fisica/cinematica`, para funcionar en GitHub Pages sin configuración extra.

## Añadir contenido

Todo vive en `js/data.js`.

- **Publicar un tema**: rellena su campo `contenido` con HTML. Usa `<h2>` para cada apartado; el índice lateral «En este tema» se genera a partir de ellos. Para fórmulas destacadas hay una clase `formula`:

  ```js
  contenido: `
    <h2>Teoría</h2>
    <p>Texto del apartado…</p>
    <div class="formula">F = m · a</div>
    <h2>Ejercicios</h2>
    <ol><li>…</li></ol>
  `
  ```

- **Temas largos**: se pueden escribir en un archivo aparte dentro de `js/contenidos/` (y enlazarlo en `index.html` después de `js/contenidos/ayudas.js`). Mira `js/contenidos/matematicas-numeros.js` `matematicas-algebra.js` y `matematicas-sistemas.js`. En `ayudas.js` hay funciones para fracciones (`fr`), raíces (`rt`), decimales periódicos (`per`), rectas con intervalos (`recta`) y soluciones desplegables (`sol`), problemas paso a paso (`resuelto`), tablas de Ruffini (`ruffini`), sistemas con llave (`sis`), matrices (`mat`), flechas con la operación encima (`fl`), sumas de ecuaciones (`suma`) y planos con rectas y regiones (`plano`), y bloques `ejemplo` y `nota`.
- **Añadir un tema**: añade un objeto a la lista `temas` de su asignatura con `id`, `curso` (1 o 2), `titulo`, `resumen` y `contenido`.
- **Añadir una asignatura**: añade un objeto a `materias` con `id`, `nombre`, `color`, `anillo`, `superficie`, `descripcion` y `temas`. Aparecerá como un planeta nuevo en la órbita exterior. `superficie` elige el aspecto del planeta: `"bandas"`, `"rocosa"` o `"continentes"`. Si el nombre es largo, añade `corto` (por ejemplo `"Lengua"`) para la etiqueta de la órbita en móvil.

## Exámenes de la PAU (el Sol)

El Sol del centro lleva a los exámenes de prueba de la PAU (`#/pau`). Al pulsarlo, la cámara se acerca al Sol y las asignaturas lo rodean; cada una abre su lista de exámenes (`#/pau/fisica`). Desde la vista de cada planeta también hay un enlace «Exámenes PAU».

Se configura en `js/data.js`, dentro de `pau`:

- **`convocatorias`**: la lista de exámenes que aparece en todas las asignaturas, en orden (`id`, `titulo`, `detalle`). Añade una nueva al principio cuando salga.
- **`examenes`**: los archivos de cada asignatura y convocatoria. Guarda los PDF en una carpeta `pau/` y enlázalos así:

  ```js
  examenes: {
    fisica: {
      "junio-2025": { enunciado: "pau/fisica/junio-2025.pdf", soluciones: "pau/fisica/junio-2025-soluciones.pdf" },
    },
  },
  ```

  Lo que no tenga archivo se muestra como «pendiente». También vale un enlace externo (`https://…`).

## Apuntes en PDF

Cada tema publicado tiene su PDF, y cada curso con dos o más temas tiene además un PDF con todos ellos (con portada e índice). Se descargan desde el botón **Apuntes en PDF** de la vista de cada planeta y desde la cabecera de cada tema. En los PDF las soluciones de los ejercicios van al final de cada tema.

**Cada vez que añadas o cambies un tema, vuelve a generar los PDF:**

```bash
node tools/generar-pdfs.js              # todas las asignaturas
node tools/generar-pdfs.js matematicas  # solo una
```

El script usa Microsoft Edge o Google Chrome sin ventana para imprimir `imprimir.html` (si no los encuentra, indica la ruta con la variable `NAVEGADOR`). Copia en `imprimir.html` la lista de contenidos de `index.html`, crea los archivos en `pdf/<asignatura>/`, borra los que ya no corresponden a ningún tema y actualiza `js/pdfs.js`. Los estilos del papel están en `css/imprimir.css`.

## Estudiar mejor y pomodoro

- **Pomodoro**: el botón del reloj de la barra superior abre el contador (25 min de concentración, 5 de descanso y uno largo de 15 cada 4 bloques; todo se puede cambiar en *Ajustes*). Sigue contando al cambiar de página, muestra el tiempo en la pestaña y suena una campana al terminar. El estado se guarda en el navegador.
- **Estudiar mejor** (`#/estudiar`, enlazada desde el inicio y desde el pomodoro): técnicas de estudio, un planificador de repasos espaciados, una lista para preparar exámenes y enlaces externos por asignatura. Los enlaces se cambian en la lista `ENLACES` de `js/estudiar.js`.

## Publicar en GitHub Pages

La web está publicada en **https://che3s.github.io/orbita/**, desde la rama `main` del repositorio [che3s/orbita](https://github.com/che3s/orbita) (carpeta raíz).

Cada `git push` a `main` vuelve a publicarla; tarda alrededor de un minuto. Si un cambio no se ve, recarga la página: el `?v=` de `index.html` obliga a descargar los archivos nuevos.

## Notas

- Las tipografías (Young Serif y Atkinson Hyperlegible) se cargan desde Google Fonts. Si se prefiere no depender de servicios externos, se pueden descargar y servir desde una carpeta `fonts/`.
- El movimiento de las órbitas se puede pausar. Si el sistema tiene activada la opción de reducir movimiento, las órbitas empiezan pausadas, el planeta no gira y las transiciones se acortan a un fundido breve.
- Si el navegador no admite WebGL, el planeta grande se muestra como una imagen fija en lugar de girar.
- La tecla Escape vuelve del planeta al sistema solar.
- La música se genera en el navegador, así que no hay archivos de audio ni derechos de autor de por medio. Los navegadores no permiten reproducir sonido hasta que la persona interactúa, por eso empieza con el primer clic o tecla. El botón Música la apaga y la enciende.
- El botón Transiciones desactiva las animaciones entre vistas (acercamiento, fundidos): los cambios pasan a ser instantáneos. Las órbitas y el giro del planeta siguen funcionando.
- Ambas preferencias se guardan en el navegador.
- En `index.html` los archivos CSS y JS llevan `?v=18` al final. Sube ese número cada vez que cambies código para que los navegadores no sigan usando la versión antigua guardada en caché.
