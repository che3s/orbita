/*
 * Contenido del portal.
 *
 * Cada materia es un planeta. Cada tema pertenece a un curso (1 o 2).
 * Para publicar un tema, rellena su campo `contenido` con HTML.
 * Mientras `contenido` sea null, el tema aparece como "Pendiente".
 *
 * Campos de una materia:
 *   id          identificador para la URL (sin espacios ni tildes)
 *   nombre      nombre visible
 *   corto       (opcional) nombre breve para la órbita en pantallas pequeñas
 *   color       pigmento del planeta (hex)
 *   anillo      true para dibujar anillos alrededor del planeta
 *   superficie  aspecto del planeta: "bandas", "rocosa" o "continentes"
 *   descripcion una o dos frases que presentan la materia
 *   temas       lista de temas
 *
 * Campos de un tema:
 *   id, curso (1 | 2), titulo, resumen, contenido (HTML o null)
 */
window.PORTAL = {
  nombre: "Órbita",
  lema: "Ciencias, letras y lenguas para 1º y 2º de Bachillerato.",

  materias: [
    {
      id: "fisica",
      superficie: "bandas",
      nombre: "Física",
      color: "#6FA8FF",
      anillo: false,
      descripcion:
        "Movimiento, fuerzas, energía y campos: las leyes que gobiernan desde una pelota en caída hasta las órbitas de los satélites.",
      temas: [
        { id: "cinematica", curso: 1, titulo: "Cinemática", resumen: "Posición, velocidad y aceleración. Movimientos rectilíneos, circulares y parabólicos.", contenido: null },
        { id: "dinamica", curso: 1, titulo: "Dinámica", resumen: "Leyes de Newton, rozamiento, fuerzas elásticas y dinámica del movimiento circular.", contenido: null },
        { id: "energia", curso: 1, titulo: "Trabajo y energía", resumen: "Trabajo, potencia, energía mecánica y su conservación.", contenido: null },
        { id: "campo-gravitatorio", curso: 2, titulo: "Campo gravitatorio", resumen: "Ley de gravitación universal, intensidad de campo, potencial y órbitas.", contenido: null },
        { id: "campo-electrico", curso: 2, titulo: "Campo eléctrico", resumen: "Ley de Coulomb, campo y potencial eléctrico, teorema de Gauss.", contenido: null },
        { id: "campo-magnetico", curso: 2, titulo: "Campo magnético e inducción", resumen: "Fuerza de Lorentz, campos creados por corrientes y leyes de Faraday y Lenz.", contenido: null },
        { id: "ondas", curso: 2, titulo: "Vibraciones y ondas", resumen: "Movimiento armónico simple, ondas mecánicas y sonido.", contenido: null },
        { id: "optica", curso: 2, titulo: "Óptica", resumen: "Naturaleza de la luz, reflexión, refracción, espejos y lentes.", contenido: null },
        { id: "fisica-moderna", curso: 2, titulo: "Física relativista, cuántica y nuclear", resumen: "Relatividad especial, efecto fotoeléctrico, radiactividad y partículas.", contenido: null }
      ]
    },
    {
      id: "quimica",
      superficie: "bandas",
      nombre: "Química",
      color: "#FF8A5B",
      anillo: false,
      descripcion:
        "La materia, cómo se une y cómo se transforma: del átomo a las reacciones que mueven la industria y la vida.",
      temas: [
        { id: "leyes-fundamentales", curso: 1, titulo: "Leyes fundamentales y disoluciones", resumen: "Mol, leyes ponderales, gases ideales y concentración de disoluciones.", contenido: null },
        { id: "estequiometria", curso: 1, titulo: "Reacciones químicas y estequiometría", resumen: "Ajuste de ecuaciones, reactivo limitante y rendimiento.", contenido: null },
        { id: "organica-1", curso: 1, titulo: "Química del carbono", resumen: "Formulación orgánica, grupos funcionales e isomería.", contenido: null },
        { id: "estructura-atomica", curso: 2, titulo: "Estructura atómica y sistema periódico", resumen: "Modelos atómicos, configuración electrónica y propiedades periódicas.", contenido: null },
        { id: "enlace", curso: 2, titulo: "Enlace químico", resumen: "Enlace iónico, covalente y metálico. Fuerzas intermoleculares.", contenido: null },
        { id: "termoquimica", curso: 2, titulo: "Termodinámica química", resumen: "Entalpía, entropía, energía libre y espontaneidad.", contenido: null },
        { id: "cinetica", curso: 2, titulo: "Cinética química", resumen: "Velocidad de reacción, factores que la modifican y catalizadores.", contenido: null },
        { id: "equilibrio", curso: 2, titulo: "Equilibrio químico", resumen: "Constantes de equilibrio, principio de Le Châtelier y solubilidad.", contenido: null },
        { id: "acido-base", curso: 2, titulo: "Ácidos y bases", resumen: "Teorías ácido-base, pH, hidrólisis y valoraciones.", contenido: null },
        { id: "redox", curso: 2, titulo: "Reacciones redox", resumen: "Ajuste por ion-electrón, pilas y electrólisis.", contenido: null }
      ]
    },
    {
      id: "biologia",
      superficie: "continentes",
      nombre: "Biología",
      color: "#7BD88F",
      anillo: false,
      descripcion:
        "La vida en todas sus escalas: moléculas, células, organismos y los ecosistemas que forman juntos.",
      temas: [
        { id: "biodiversidad", curso: 1, titulo: "Biodiversidad y clasificación", resumen: "Taxonomía, los grandes grupos de seres vivos y su evolución.", contenido: null },
        { id: "fisiologia-vegetal", curso: 1, titulo: "Fisiología vegetal", resumen: "Nutrición, relación y reproducción de las plantas.", contenido: null },
        { id: "fisiologia-animal", curso: 1, titulo: "Fisiología animal", resumen: "Nutrición, relación y reproducción de los animales.", contenido: null },
        { id: "ecosistemas", curso: 1, titulo: "Ecología y sostenibilidad", resumen: "Ecosistemas, flujos de energía y ciclos de la materia.", contenido: null },
        { id: "biomoleculas", curso: 2, titulo: "Biomoléculas", resumen: "Glúcidos, lípidos, proteínas, ácidos nucleicos y enzimas.", contenido: null },
        { id: "celula", curso: 2, titulo: "Biología celular", resumen: "Estructura de la célula, membrana, orgánulos y ciclo celular.", contenido: null },
        { id: "metabolismo", curso: 2, titulo: "Metabolismo", resumen: "Respiración celular, fermentación y fotosíntesis.", contenido: null },
        { id: "genetica-molecular", curso: 2, titulo: "Genética molecular", resumen: "Replicación, transcripción, traducción y mutaciones.", contenido: null },
        { id: "microbiologia", curso: 2, titulo: "Microbiología y biotecnología", resumen: "Microorganismos, ingeniería genética y sus aplicaciones.", contenido: null },
        { id: "inmunologia", curso: 2, titulo: "Inmunología", resumen: "Defensas del organismo, respuesta inmune y vacunas.", contenido: null }
      ]
    },
    {
      id: "geologia",
      superficie: "rocosa",
      nombre: "Geología",
      color: "#C9925E",
      anillo: false,
      descripcion:
        "El planeta como sistema dinámico: su interior, sus rocas, su historia y los riesgos y recursos que nos ofrece.",
      temas: [
        { id: "tectonica", curso: 1, titulo: "Tectónica de placas", resumen: "Estructura interna de la Tierra y dinámica litosférica.", contenido: null },
        { id: "minerales-rocas", curso: 1, titulo: "Minerales y rocas", resumen: "Procesos magmáticos, metamórficos y sedimentarios.", contenido: null },
        { id: "tiempo-geologico", curso: 2, titulo: "Tiempo geológico", resumen: "Datación, principios de la estratigrafía e historia de la Tierra.", contenido: null },
        { id: "riesgos", curso: 2, titulo: "Riesgos geológicos", resumen: "Sismos, volcanes, inundaciones y su prevención.", contenido: null },
        { id: "recursos", curso: 2, titulo: "Recursos y sostenibilidad", resumen: "Recursos minerales, energéticos e hídricos y su gestión.", contenido: null }
      ]
    },
    {
      id: "matematicas",
      superficie: "bandas",
      nombre: "Matemáticas",
      color: "#B79CFF",
      anillo: true,
      descripcion:
        "El lenguaje de todas las demás: números, funciones, geometría y probabilidad.",
      temas: [
        { id: "numeros", curso: 1, titulo: "Números reales", resumen: "Racionales e irracionales, recta real, intervalos, notación científica, errores, radicales y logaritmos.", contenido: null }, // contenido en js/contenidos/matematicas-numeros.js
        { id: "algebra", curso: 1, titulo: "Polinomios, ecuaciones e inecuaciones", resumen: "Operaciones con polinomios, Ruffini, factorización, fracciones algebraicas, ecuaciones e inecuaciones.", contenido: null }, // contenido en js/contenidos/matematicas-algebra.js
        { id: "sistemas-ecuaciones", curso: 1, titulo: "Sistemas de ecuaciones e inecuaciones", resumen: "Sistemas de dos y tres incógnitas, método de Gauss, discusión, sistemas no lineales y sistemas de inecuaciones.", contenido: null }, // contenido en js/contenidos/matematicas-sistemas.js
        { id: "trigonometria", curso: 1, titulo: "Trigonometría", resumen: "Razones trigonométricas, identidades y resolución de triángulos.", contenido: null },
        { id: "geometria-plana", curso: 1, titulo: "Geometría analítica en el plano", resumen: "Vectores, rectas, distancias y cónicas.", contenido: null },
        { id: "funciones", curso: 1, titulo: "Funciones, límites y derivadas", resumen: "Funciones elementales, continuidad e introducción a la derivada.", contenido: null },
        { id: "estadistica", curso: 1, titulo: "Estadística bidimensional", resumen: "Correlación y rectas de regresión.", contenido: null },
        { id: "matrices", curso: 2, titulo: "Matrices y determinantes", resumen: "Operaciones con matrices, rango, inversa y determinantes.", contenido: null },
        { id: "sistemas", curso: 2, titulo: "Sistemas de ecuaciones", resumen: "Teorema de Rouché-Frobenius y método de Gauss.", contenido: null },
        { id: "geometria-espacio", curso: 2, titulo: "Geometría en el espacio", resumen: "Rectas y planos, posiciones relativas, ángulos y distancias.", contenido: null },
        { id: "analisis", curso: 2, titulo: "Análisis: derivadas", resumen: "Continuidad, derivabilidad, optimización y representación de funciones.", contenido: null },
        { id: "integrales", curso: 2, titulo: "Integrales", resumen: "Primitivas, integral definida y cálculo de áreas.", contenido: null },
        { id: "probabilidad", curso: 2, titulo: "Probabilidad", resumen: "Probabilidad condicionada, distribuciones binomial y normal.", contenido: null }
      ]
    },
    {
      id: "tecnologia",
      corto: "Tecnología",
      superficie: "rocosa",
      nombre: "Tecnología e Ingeniería",
      color: "#4FD1C5",
      anillo: true,
      descripcion:
        "Diseñar, construir y automatizar: materiales, máquinas, circuitos y programación aplicados a problemas reales.",
      temas: [
        { id: "proyectos", curso: 1, titulo: "Proyectos de ingeniería", resumen: "Metodología de proyecto, planificación y documentación técnica.", contenido: null },
        { id: "materiales", curso: 1, titulo: "Materiales y fabricación", resumen: "Propiedades de los materiales y procesos de fabricación.", contenido: null },
        { id: "mecanismos", curso: 1, titulo: "Sistemas mecánicos", resumen: "Máquinas simples, transmisión y transformación del movimiento.", contenido: null },
        { id: "electricidad", curso: 1, titulo: "Sistemas eléctricos y electrónicos", resumen: "Circuitos de corriente continua y alterna, componentes electrónicos.", contenido: null },
        { id: "programacion", curso: 1, titulo: "Programación y robótica", resumen: "Algoritmos, sensores, actuadores y control con microcontroladores.", contenido: null },
        { id: "control", curso: 2, titulo: "Sistemas automáticos de control", resumen: "Lazo abierto y cerrado, funciones de transferencia y estabilidad.", contenido: null },
        { id: "neumatica", curso: 2, titulo: "Neumática e hidráulica", resumen: "Componentes, circuitos y aplicaciones industriales.", contenido: null },
        { id: "digital", curso: 2, titulo: "Electrónica digital", resumen: "Álgebra de Boole, puertas lógicas y circuitos combinacionales.", contenido: null },
        { id: "termicas", curso: 2, titulo: "Máquinas térmicas", resumen: "Ciclos termodinámicos, motores y máquinas frigoríficas.", contenido: null }
      ]
    },
    {
      id: "dibujo",
      corto: "Dibujo",
      superficie: "bandas",
      nombre: "Dibujo Técnico",
      color: "#F27BA8",
      anillo: false,
      descripcion:
        "Representar el espacio con precisión: geometría, sistemas de representación y normalización.",
      temas: [
        { id: "trazados", curso: 1, titulo: "Trazados geométricos", resumen: "Construcciones fundamentales, tangencias y polígonos.", contenido: null },
        { id: "diedrico-1", curso: 1, titulo: "Sistema diédrico", resumen: "Punto, recta y plano. Intersecciones y vistas.", contenido: null },
        { id: "axonometria", curso: 1, titulo: "Sistemas axonométricos", resumen: "Isométrico, caballera y dibujo de piezas.", contenido: null },
        { id: "normalizacion", curso: 1, titulo: "Normalización", resumen: "Formatos, escalas, acotación y cortes.", contenido: null },
        { id: "conicas", curso: 2, titulo: "Curvas cónicas y técnicas", resumen: "Elipse, hipérbola, parábola y curvas cíclicas.", contenido: null },
        { id: "diedrico-2", curso: 2, titulo: "Diédrico: métodos y superficies", resumen: "Abatimientos, giros, cambios de plano y secciones.", contenido: null },
        { id: "conica", curso: 2, titulo: "Perspectiva cónica", resumen: "Perspectiva frontal y oblicua.", contenido: null },
        { id: "cad", curso: 2, titulo: "Documentación gráfica y CAD", resumen: "Planos de proyecto y herramientas de diseño asistido.", contenido: null }
      ]
    },
    {
      id: "lengua",
      corto: "Lengua",
      superficie: "bandas",
      nombre: "Lengua Castellana y Literatura",
      color: "#E2585F",
      anillo: false,
      descripcion:
        "Cómo funciona nuestra lengua y qué se ha escrito con ella: gramática, textos y la historia de la literatura en español.",
      temas: [
        { id: "comunicacion", curso: 1, titulo: "La comunicación y los textos", resumen: "Elementos de la comunicación, propiedades textuales y tipologías.", contenido: null },
        { id: "variedades", curso: 1, titulo: "Las variedades de la lengua", resumen: "Variedades geográficas, sociales y de registro. El español en el mundo.", contenido: null },
        { id: "morfologia", curso: 1, titulo: "Clases de palabras", resumen: "Morfología: categorías gramaticales y estructura de la palabra.", contenido: null },
        { id: "oracion-simple", curso: 1, titulo: "La oración simple", resumen: "Sujeto, predicado y complementos. Clases de oraciones.", contenido: null },
        { id: "medieval", curso: 1, titulo: "Literatura medieval", resumen: "Lírica, épica, mester de clerecía y La Celestina.", contenido: null },
        { id: "renacimiento", curso: 1, titulo: "Literatura del Renacimiento", resumen: "Garcilaso, la mística, la novela picaresca y Cervantes.", contenido: null },
        { id: "barroco", curso: 1, titulo: "Literatura del Barroco", resumen: "Góngora, Quevedo, Lope de Vega y Calderón.", contenido: null },
        { id: "xviii-xix", curso: 1, titulo: "Ilustración y Romanticismo", resumen: "La prosa ilustrada, Bécquer, Larra y Espronceda.", contenido: null },
        { id: "comentario", curso: 2, titulo: "El comentario de texto", resumen: "Tema, estructura, resumen y texto argumentativo.", contenido: null },
        { id: "oracion-compuesta", curso: 2, titulo: "La oración compuesta", resumen: "Coordinación, subordinación sustantiva, adjetiva y adverbial.", contenido: null },
        { id: "lexico", curso: 2, titulo: "Léxico y semántica", resumen: "Formación de palabras y relaciones de significado.", contenido: null },
        { id: "modernismo-98", curso: 2, titulo: "Modernismo y Generación del 98", resumen: "Rubén Darío, Unamuno, Machado, Valle-Inclán y Baroja.", contenido: null },
        { id: "generacion-27", curso: 2, titulo: "Novecentismo y Generación del 27", resumen: "Juan Ramón Jiménez, Lorca, Cernuda y Alberti.", contenido: null },
        { id: "posguerra", curso: 2, titulo: "Literatura de posguerra", resumen: "Novela, poesía y teatro desde 1939 hasta 1975.", contenido: null },
        { id: "hispanoamericana", curso: 2, titulo: "Literatura hispanoamericana", resumen: "La novela del siglo XX: Borges, Cortázar, García Márquez.", contenido: null },
        { id: "actual", curso: 2, titulo: "Literatura actual", resumen: "Tendencias desde 1975 hasta hoy.", contenido: null }
      ]
    },
    {
      id: "ingles",
      superficie: "continentes",
      nombre: "Inglés",
      color: "#D9E06A",
      anillo: false,
      descripcion:
        "Gramática, vocabulario y escritura en inglés para comunicarte con soltura y preparar la prueba de acceso.",
      temas: [
        { id: "tiempos", curso: 1, titulo: "Tiempos verbales y narración", resumen: "Presente, pasado y futuro; narrar experiencias en inglés.", contenido: null },
        { id: "modales", curso: 1, titulo: "Verbos modales", resumen: "Obligación, posibilidad, deducción y consejo.", contenido: null },
        { id: "pasiva", curso: 1, titulo: "Voz pasiva y causativa", resumen: "Passive voice y have/get something done.", contenido: null },
        { id: "relativas", curso: 1, titulo: "Oraciones de relativo", resumen: "Defining y non-defining relative clauses.", contenido: null },
        { id: "opinion-essay", curso: 1, titulo: "Writing: opinion essay", resumen: "Estructura, conectores y expresiones de opinión.", contenido: null },
        { id: "phrasal", curso: 1, titulo: "Phrasal verbs y vocabulario", resumen: "Verbos frasales frecuentes y campos léxicos del curso.", contenido: null },
        { id: "estilo-indirecto", curso: 2, titulo: "Estilo indirecto", resumen: "Reported speech: afirmaciones, preguntas y órdenes.", contenido: null },
        { id: "condicionales", curso: 2, titulo: "Condicionales y deseos", resumen: "Conditionals, wish e if only.", contenido: null },
        { id: "word-formation", curso: 2, titulo: "Formación de palabras", resumen: "Prefijos, sufijos y familias léxicas.", contenido: null },
        { id: "reading", curso: 2, titulo: "Comprensión lectora", resumen: "Estrategias para textos y preguntas de la prueba de acceso.", contenido: null },
        { id: "argumentative", curso: 2, titulo: "Writing: argumentative essay", resumen: "Planificar, argumentar y cohesionar un texto.", contenido: null },
        { id: "linkers", curso: 2, titulo: "Conectores y cohesión", resumen: "Linkers de adición, contraste, causa y consecuencia.", contenido: null }
      ]
    },
    {
      id: "filosofia",
      superficie: "rocosa",
      nombre: "Filosofía",
      color: "#C9CEEA",
      anillo: true,
      descripcion:
        "Las grandes preguntas sobre el conocimiento, la realidad y la vida en común. En 2º, su historia a través de los autores.",
      temas: [
        { id: "que-es", curso: 1, titulo: "¿Qué es la filosofía?", resumen: "El paso del mito al logos y las ramas de la filosofía.", contenido: null },
        { id: "logica", curso: 1, titulo: "Lógica y argumentación", resumen: "Argumentos, falacias y lógica proposicional.", contenido: null },
        { id: "conocimiento", curso: 1, titulo: "Conocimiento y verdad", resumen: "Teorías del conocimiento y filosofía de la ciencia.", contenido: null },
        { id: "metafisica", curso: 1, titulo: "La realidad", resumen: "Metafísica y cosmovisiones científicas.", contenido: null },
        { id: "ser-humano", curso: 1, titulo: "El ser humano", resumen: "Antropología filosófica: naturaleza, cultura e identidad.", contenido: null },
        { id: "etica", curso: 1, titulo: "Ética", resumen: "Teorías éticas y problemas morales contemporáneos.", contenido: null },
        { id: "politica", curso: 1, titulo: "Filosofía política", resumen: "Estado, justicia, poder y democracia.", contenido: null },
        { id: "estetica", curso: 1, titulo: "Estética", resumen: "La belleza, el arte y la experiencia estética.", contenido: null },
        { id: "platon", curso: 2, titulo: "Platón", resumen: "La teoría de las Ideas, el alma y el Estado ideal.", contenido: null },
        { id: "aristoteles", curso: 2, titulo: "Aristóteles", resumen: "Sustancia, causas, ética de la felicidad y política.", contenido: null },
        { id: "medieval-filo", curso: 2, titulo: "Agustín y Tomás de Aquino", resumen: "Fe y razón en la filosofía medieval.", contenido: null },
        { id: "descartes", curso: 2, titulo: "Descartes", resumen: "La duda metódica y el racionalismo.", contenido: null },
        { id: "hume", curso: 2, titulo: "Hume", resumen: "El empirismo y la crítica a la causalidad.", contenido: null },
        { id: "kant", curso: 2, titulo: "Kant", resumen: "El idealismo trascendental y la ética del deber.", contenido: null },
        { id: "marx", curso: 2, titulo: "Marx", resumen: "Materialismo histórico y crítica de la alienación.", contenido: null },
        { id: "nietzsche", curso: 2, titulo: "Nietzsche", resumen: "La crítica a la cultura occidental y el superhombre.", contenido: null },
        { id: "contemporanea", curso: 2, titulo: "Filosofía contemporánea", resumen: "Ortega y Gasset, Arendt y la Escuela de Frankfurt.", contenido: null }
      ]
    }
  ],

  /*
   * El Sol: exámenes de prueba de la PAU (Prueba de Acceso a la Universidad).
   *
   * `convocatorias` es la lista de exámenes que aparece en cada asignatura.
   * Para publicar uno, añade sus archivos en `examenes`, con la asignatura y
   * el id de la convocatoria. Por ejemplo, guarda los PDF en una carpeta
   * pau/fisica/ y escribe:
   *
   *   fisica: {
   *     "junio-2025": { enunciado: "pau/fisica/junio-2025.pdf", soluciones: "pau/fisica/junio-2025-soluciones.pdf" }
   *   }
   *
   * Mientras no haya archivo, el examen aparece como "Pendiente".
   */
  pau: {
    nombre: "PAU",
    descripcion:
      "Exámenes de prueba de la Prueba de Acceso a la Universidad, con sus soluciones, para practicar cada asignatura de 2º de Bachillerato.",
    convocatorias: [
      { id: "modelo-2026", titulo: "Modelo 2026", detalle: "Examen modelo para la convocatoria de 2026" },
      { id: "junio-2025", titulo: "Junio 2025", detalle: "Convocatoria ordinaria" },
      { id: "julio-2025", titulo: "Julio 2025", detalle: "Convocatoria extraordinaria" },
      { id: "junio-2024", titulo: "Junio 2024", detalle: "Convocatoria ordinaria" },
      { id: "julio-2024", titulo: "Julio 2024", detalle: "Convocatoria extraordinaria" }
    ],
    examenes: {}
  }
};

// Ejemplo de tema con contenido real, para ver cómo se muestra.
window.PORTAL.materias[0].temas[0].contenido = `
<h2 id="teoria">Teoría</h2>
<p>La cinemática estudia el movimiento de los cuerpos sin atender a sus causas. Para describirlo necesitamos un <strong>sistema de referencia</strong>, un vector de posición y su variación con el tiempo.</p>
<p>La velocidad media entre dos instantes es el cociente entre el desplazamiento y el tiempo empleado:</p>
<div class="formula">v<sub>m</sub> = Δr / Δt</div>
<p>Este texto es un ejemplo de cómo se verá un tema con contenido. Sustitúyelo por el material definitivo.</p>
<h2 id="ejemplos">Ejemplos resueltos</h2>
<p>Un coche recorre 120 km en 1,5 h. Su velocidad media es 120 / 1,5 = 80 km/h.</p>
<h2 id="ejercicios">Ejercicios</h2>
<ol>
  <li>Un ciclista recorre 30 km en 75 minutos. Calcula su velocidad media en m/s.</li>
  <li>Se lanza una pelota verticalmente hacia arriba a 15 m/s. ¿Qué altura máxima alcanza?</li>
</ol>
`;
