/*
 * Página «Estudiar mejor» (#/estudiar): técnicas de estudio, el pomodoro,
 * un planificador de repasos, una lista para preparar exámenes y enlaces útiles.
 * app.js pinta la página con Estudiar.contenido() y luego llama a Estudiar.init().
 */
window.Estudiar = (function () {
  const titulo = "Estudiar mejor";
  const resumen =
    "Técnicas que ayudan de verdad a recordar, un pomodoro para concentrarte, un planificador de repasos y enlaces útiles para cada asignatura.";

  // Enlaces externos por asignatura (id de la materia en data.js).
  const ENLACES = [
    {
      materia: "matematicas",
      items: [
        ["GeoGebra", "https://www.geogebra.org/?lang=es", "Gráficas, geometría y cálculo interactivos."],
        ["Desmos", "https://www.desmos.com/calculator?lang=es", "Calculadora gráfica muy fácil de usar."],
        ["WolframAlpha", "https://www.wolframalpha.com/", "Comprueba derivadas, integrales y ecuaciones (en inglés)."],
        ["Khan Academy", "https://es.khanacademy.org/", "Vídeos y ejercicios con corrección al momento."],
      ],
    },
    {
      materia: "fisica",
      items: [
        ["Simulaciones PhET", "https://phet.colorado.edu/es/", "Experimentos virtuales de la Universidad de Colorado."],
        ["Khan Academy", "https://es.khanacademy.org/science/physics", "Explicaciones y problemas de física."],
      ],
    },
    {
      materia: "quimica",
      items: [
        ["Ptable", "https://ptable.com/?lang=es", "Tabla periódica interactiva con todas las propiedades."],
        ["Simulaciones PhET", "https://phet.colorado.edu/es/", "Moléculas, reacciones y disoluciones en simulación."],
      ],
    },
    {
      materia: "biologia",
      items: [
        ["Atlas de histología", "https://mmegias.webs.uvigo.es/", "La célula y los tejidos, con imágenes (Universidad de Vigo)."],
        ["Khan Academy", "https://es.khanacademy.org/science/biology", "Biología celular, genética y evolución."],
      ],
    },
    {
      materia: "geologia",
      items: [["Google Earth", "https://earth.google.com/web/", "Recorre relieves, volcanes y cordilleras en 3D."]],
    },
    {
      materia: "tecnologia",
      items: [
        ["Tinkercad", "https://www.tinkercad.com/", "Diseño 3D, circuitos y Arduino en el navegador."],
        ["Simulador de circuitos Falstad", "https://www.falstad.com/circuit/", "Monta un circuito y mira cómo circula la corriente."],
      ],
    },
    {
      materia: "dibujo",
      items: [["GeoGebra Geometría", "https://www.geogebra.org/geometry?lang=es", "Construcciones con regla y compás, sin borrones."]],
    },
    {
      materia: "lengua",
      items: [
        ["Diccionario de la lengua española", "https://dle.rae.es/", "El diccionario de la RAE."],
        ["Diccionario panhispánico de dudas", "https://www.rae.es/dpd/", "Dudas de ortografía, gramática y uso."],
        ["FundéuRAE", "https://www.fundeu.es/", "Recomendaciones sobre el buen uso del español."],
      ],
    },
    {
      materia: "ingles",
      items: [
        ["Cambridge Dictionary", "https://dictionary.cambridge.org/es/", "Definiciones, pronunciación y ejemplos."],
        ["WordReference", "https://www.wordreference.com/es/", "Diccionario inglés-español con foro de dudas."],
        ["BBC Learning English", "https://www.bbc.co.uk/learningenglish/", "Gramática, vocabulario y audios cortos."],
      ],
    },
    {
      materia: "filosofia",
      items: [
        ["Proyecto Filosofía en español", "https://www.filosofia.org/", "Textos y diccionarios de filosofía."],
        ["Stanford Encyclopedia of Philosophy", "https://plato.stanford.edu/", "Artículos de referencia sobre autores y temas (en inglés)."],
      ],
    },
  ];

  const LISTA = [
    {
      titulo: "Una o dos semanas antes",
      items: [
        "Sé qué temas entran y cómo es el examen (tipo de preguntas, duración).",
        "Tengo un calendario con qué repaso cada día.",
        "He hecho al menos un examen de prueba o una tanda de ejercicios sin mirar los apuntes.",
        "He apuntado las dudas y se las he preguntado a alguien.",
      ],
    },
    {
      titulo: "La víspera",
      items: [
        "Repaso rápido de esquemas y fórmulas, sin aprender nada nuevo.",
        "Material preparado: bolígrafos, calculadora permitida, DNI si hace falta.",
        "Sé a qué hora y dónde es.",
        "Me acuesto a una hora razonable.",
      ],
    },
    {
      titulo: "Durante el examen",
      items: [
        "Leo todo el examen antes de empezar y reparto el tiempo.",
        "Empiezo por lo que mejor sé.",
        "Si me atasco, lo dejo y vuelvo después.",
        "Reservo unos minutos para repasar unidades, signos y faltas.",
      ],
    },
  ];

  function contenido(planeta, nombreDe) {
    return `
<p>Estudiar más horas no siempre significa aprender más. Lo que marca la diferencia es <strong>cómo</strong> se estudia. Aquí tienes las técnicas que mejor funcionan según la investigación sobre el aprendizaje, y herramientas para ponerlas en práctica.</p>

<h2>La técnica pomodoro</h2>
<p>Consiste en trabajar en <strong>bloques cortos de concentración total</strong>, separados por descansos. Funciona porque un bloque de 25 minutos asusta menos que «toda la tarde», y porque los descansos evitan que la atención se vaya apagando.</p>
<ol>
  <li>Elige una tarea concreta: «hacer los ejercicios 1 a 5», no «estudiar mates».</li>
  <li>Pon el contador a 25 minutos y trabaja solo en eso. Móvil fuera de la vista.</li>
  <li>Si te acuerdas de otra cosa, apúntala y sigue.</li>
  <li>Al sonar, descansa 5 minutos: levántate, estírate, bebe agua. Mejor sin pantallas.</li>
  <li>Cada 4 bloques, haz un descanso largo de 15 a 30 minutos.</li>
</ol>
<p><button type="button" class="button" data-abrir-pomodoro>Abrir el contador</button></p>
<aside class="nota">El contador está siempre en la barra de arriba, con el icono del reloj. Sigue contando aunque cambies de tema, y la pestaña muestra el tiempo que queda.</aside>

<h2>Técnicas que funcionan</h2>
<div class="tecnicas">
  <div class="tecnica">
    <h3>Ponerte a prueba</h3>
    <p>Intentar recordar sin mirar es la forma más eficaz de fijar algo. Cierra el libro y escribe lo que sabes, haz los ejercicios sin ver la solución o usa tarjetas con pregunta y respuesta.</p>
  </div>
  <div class="tecnica">
    <h3>Repasar espaciado</h3>
    <p>Repasar un tema varias veces separadas en el tiempo funciona mucho mejor que darle muchas horas seguidas. Cada repaso llega cuando estás a punto de olvidarlo, y eso lo refuerza. Más abajo tienes un planificador.</p>
  </div>
  <div class="tecnica">
    <h3>Mezclar tipos de ejercicio</h3>
    <p>Cuando ya entiendes cada tipo, mezcla problemas distintos en lugar de hacer diez iguales seguidos. Así practicas lo que el examen pide de verdad: reconocer qué método usar.</p>
  </div>
  <div class="tecnica">
    <h3>Explicarlo con tus palabras</h3>
    <p>Explica el tema en voz alta como si se lo contaras a alguien que no sabe nada. Donde te atasques está justo lo que no tienes claro.</p>
  </div>
  <div class="tecnica">
    <h3>Primero ejemplos, luego problemas</h3>
    <p>Lee un problema resuelto entendiendo el porqué de cada paso y después haz uno parecido tú solo. Los «Resuelto» de cada tema están pensados para eso.</p>
  </div>
  <div class="tecnica">
    <h3>Palabras y dibujos</h3>
    <p>Convierte el texto en esquemas, diagramas, líneas de tiempo o mapas. Tener la misma idea en dos formatos ayuda a recordarla.</p>
  </div>
</div>
<aside class="nota"><strong>Lo que parece que funciona, pero rinde poco:</strong> releer muchas veces, subrayar casi todo y estudiarlo todo la noche antes. Dan sensación de dominio porque el texto se vuelve familiar, pero se olvida pronto.</aside>

<h2>Planificador de repasos</h2>
<p>Pon el día en que estudias un tema por primera vez y, si quieres, la fecha del examen. Te digo qué días te conviene repasarlo.</p>
<div class="herramienta" id="planificador">
  <div class="campos">
    <label>Estudio el tema el <input type="date" data-pl="inicio" required></label>
    <label>Examen el (opcional) <input type="date" data-pl="examen"></label>
  </div>
  <ol class="repasos" aria-live="polite"></ol>
</div>
<p>En cada repaso, primero intenta recordar sin mirar (escribe un esquema o haz un par de ejercicios) y solo después comprueba con los apuntes.</p>

<h2>Preparar un examen</h2>
<p>Una lista para ir marcando. Se queda guardada en este navegador.</p>
<div class="herramienta" id="lista-examen">
  ${LISTA.map(
    (g, gi) => `<fieldset class="lista">
      <legend>${g.titulo}</legend>
      ${g.items.map((t, i) => `<label class="lista-item"><input type="checkbox" data-li="${gi}-${i}"> <span>${t}</span></label>`).join("")}
    </fieldset>`
  ).join("")}
  <button type="button" class="lista-reset">Desmarcar todo</button>
</div>

<h2>Cuidar el descanso</h2>
<ul>
  <li><strong>Dormir</strong> es parte del estudio: mientras duermes, el cerebro asienta lo que has aprendido. Recortar horas de sueño para estudiar suele salir caro.</li>
  <li><strong>El móvil</strong>, en otra habitación o en silencio y boca abajo. Solo verlo encima de la mesa ya distrae.</li>
  <li><strong>Moverse</strong> un poco en los descansos, aunque sea caminar, ayuda a despejar la cabeza.</li>
  <li><strong>Un sitio fijo</strong> para estudiar, ordenado y con buena luz, hace más fácil ponerse.</li>
  <li>Si notas que la ansiedad no te deja estudiar o dormir, habla con alguien de confianza: familia, tutoría o el departamento de orientación.</li>
</ul>

<h2>Enlaces útiles</h2>
<p>Herramientas gratuitas y de confianza, ordenadas por asignatura. Se abren en una pestaña nueva.</p>
<div class="enlaces">
  ${ENLACES.map(
    (g) => `<section class="enlaces-grupo">
      <h3>${planeta(g.materia)}<span>${nombreDe(g.materia)}</span></h3>
      <ul>${g.items
        .map(([n, url, d]) => `<li><a href="${url}" target="_blank" rel="noopener">${n}</a><span>${d}</span></li>`)
        .join("")}</ul>
    </section>`
  ).join("")}
  <section class="enlaces-grupo">
    <h3><span>Para todas</span></h3>
    <ul>
      <li><a href="https://apps.ankiweb.net/" target="_blank" rel="noopener">Anki</a><span>Tarjetas de memoria que programan solas los repasos espaciados.</span></li>
    </ul>
  </section>
</div>

<h2>En Órbita</h2>
<ul>
  <li>Cada tema tiene <strong>problemas resueltos</strong> paso a paso y <strong>ejercicios con solución</strong> desplegable: intenta hacerlos antes de abrirla.</li>
  <li>El Sol lleva a los <a href="#/pau">exámenes de prueba de la PAU</a>, para practicar con el formato real.</li>
  <li>El botón <strong>Música</strong> pone un fondo tranquilo, sin letra, que no distrae.</li>
</ul>`;
  }

  // ---------- Herramientas interactivas ----------
  const DIAS = [1, 3, 7, 14, 30];
  const fecha = (d) =>
    d.toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" });
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const leer = (v) => {
    const [y, m, d] = v.split("-").map(Number);
    return y ? new Date(y, m - 1, d) : null;
  };
  const sumar = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const entre = (a, b) => Math.round((b - a) / 86400000);

  function init(root) {
    const pom = root.querySelector("[data-abrir-pomodoro]");
    if (pom && window.Pomodoro) pom.addEventListener("click", () => Pomodoro.abrir());

    // Planificador.
    const ini = root.querySelector('[data-pl="inicio"]');
    const exa = root.querySelector('[data-pl="examen"]');
    const out = root.querySelector(".repasos");
    ini.value = iso(new Date());
    function plan() {
      const a = leer(ini.value);
      const e = exa.value ? leer(exa.value) : null;
      if (!a) {
        out.innerHTML = "";
        return;
      }
      if (e && entre(a, e) < 1) {
        out.innerHTML = `<li class="aviso">El examen tiene que ser después del día en que estudias el tema.</li>`;
        return;
      }
      const filas = [];
      DIAS.forEach((n) => {
        const d = sumar(a, n);
        if (!e || d < e) filas.push({ d, t: `Repaso ${filas.length + 1}`, n });
      });
      if (e) {
        const vispera = sumar(e, -1);
        if (entre(a, vispera) > 0 && !filas.some((f) => entre(f.d, vispera) === 0))
          filas.push({ d: vispera, t: "Repaso final", n: entre(a, vispera) });
      }
      let html = filas
        .map((f) => `<li><strong>${fecha(f.d)}</strong><span>${f.t}, ${f.n === 1 ? "al día siguiente" : `a los ${f.n} días`}</span></li>`)
        .join("");
      if (e) html += `<li class="examen"><strong>${fecha(e)}</strong><span>Examen</span></li>`;
      if (e && entre(a, e) <= 2) html += `<li class="aviso">Queda muy poco: prioriza ponerte a prueba con ejercicios y duerme bien.</li>`;
      out.innerHTML = html;
    }
    ini.addEventListener("change", plan);
    exa.addEventListener("change", plan);
    plan();

    // Lista del examen.
    const KEY = "orbita-lista-examen";
    let marcadas = {};
    try {
      marcadas = JSON.parse(localStorage.getItem(KEY)) || {};
    } catch (err) {}
    const cajas = [...root.querySelectorAll("[data-li]")];
    cajas.forEach((c) => {
      c.checked = !!marcadas[c.dataset.li];
      c.addEventListener("change", () => {
        marcadas[c.dataset.li] = c.checked;
        localStorage.setItem(KEY, JSON.stringify(marcadas));
      });
    });
    root.querySelector(".lista-reset").addEventListener("click", () => {
      marcadas = {};
      localStorage.removeItem(KEY);
      cajas.forEach((c) => (c.checked = false));
    });
  }

  return { titulo, resumen, ENLACES, contenido, init };
})();
