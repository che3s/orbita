/*
 * Resúmenes de estudio de Órbita, organizados por los bloques de saberes
 * básicos del Real Decreto 243/2022. Están redactados para estudiar: no son
 * texto oficial. El texto oficial de cada bloque está en js/curriculo.js.
 *
 * Este archivo tiene las primeras asignaturas; el resto está repartido por áreas en
 * js/resumenes-comunes.js, js/resumenes-ciencias.js, js/resumenes-humanidades.js y
 * js/resumenes-artes.js, que se cargan después y amplían window.RESUMENES.
 *
 * Formato: RESUMENES[idAsignatura][letraBloque] = {
 *   resumen    párrafo con la idea central del bloque
 *   clave      conceptos clave (lista corta)
 *   formulas   (opcional) fórmulas o relaciones que conviene tener a mano
 *   ejemplo    (opcional) un ejemplo resuelto breve
 *   ejercicio  (opcional) una propuesta para practicar
 *   temas      (opcional) ids de temas de Órbita que desarrollan el bloque
 * }
 */
window.RESUMENES = {
  "matematicas-1": {
    A: {
      resumen:
        "Trabajar con soltura con los números reales y con vectores del plano: operar, comparar y elegir la forma de cálculo más eficaz. Aparecen los números complejos como las soluciones que faltan a ecuaciones como x² + 1 = 0.",
      clave: ["Números reales e intervalos", "Radicales y logaritmos", "Vectores: suma y producto escalar", "Números complejos"],
      formulas: ["u · v = |u| |v| cos α", "log_a (x · y) = log_a x + log_a y", "i² = −1"],
      ejemplo: "Si u = (3, 4) y v = (4, −3), entonces u · v = 12 − 12 = 0: los vectores son perpendiculares.",
      ejercicio: "Calcula el ángulo que forman u = (1, 2) y v = (3, 1) y comprueba el resultado dibujándolos.",
      temas: ["numeros"],
    },
    B: {
      resumen:
        "Medir con trigonometría (longitudes y ángulos) y estudiar cómo cambian las funciones: límites, continuidad y una primera idea de derivada como ritmo de cambio.",
      clave: ["Razones trigonométricas", "Teoremas del seno y del coseno", "Límites y continuidad", "Tasa de variación"],
      formulas: ["a² = b² + c² − 2bc cos A", "a / sen A = b / sen B = c / sen C", "TVM = (f(b) − f(a)) / (b − a)"],
      ejercicio: "Un triángulo tiene lados 7 y 9 cm que forman 60°. Calcula el tercer lado.",
      temas: ["trigonometria", "funciones"],
    },
    C: {
      resumen:
        "Geometría analítica del plano: describir puntos, rectas y lugares geométricos con coordenadas y ecuaciones, y elegir la ecuación más útil en cada problema.",
      clave: ["Ecuaciones de la recta", "Posiciones relativas", "Distancias y ángulos", "Lugares geométricos y cónicas"],
      formulas: ["d(P, r) = |Ax₀ + By₀ + C| / √(A² + B²)"],
      ejercicio: "Halla la distancia del punto (2, −1) a la recta 3x + 4y − 7 = 0.",
      temas: ["geometria-plana"],
    },
    D: {
      resumen:
        "Traducir situaciones a lenguaje algebraico: polinomios, ecuaciones, inecuaciones y sistemas, y estudiar las funciones elementales como modelos. Incluye pensamiento computacional para automatizar procesos.",
      clave: ["Ecuaciones e inecuaciones", "Sistemas y método de Gauss", "Funciones elementales", "Algoritmos"],
      ejemplo: "«El doble de un número más tres es menor que once» se escribe 2x + 3 < 11, es decir, x < 4.",
      ejercicio: "Resuelve el sistema x + y + z = 6, x − y = 1, 2y − z = 0 por el método de Gauss.",
      temas: ["algebra", "sistemas-ecuaciones"],
    },
    E: {
      resumen:
        "Estadística bidimensional: estudiar si dos variables están relacionadas, medir la fuerza de esa relación y usar la recta de regresión para predecir con prudencia.",
      clave: ["Nube de puntos", "Covarianza", "Coeficiente de correlación r", "Recta de regresión"],
      formulas: ["r = s_xy / (s_x s_y)", "y − ȳ = (s_xy / s_x²)(x − x̄)"],
      ejercicio: "Con cinco pares de datos inventados, calcula r e interpreta si la predicción es fiable.",
      temas: ["estadistica"],
    },
    F: {
      resumen:
        "Actitudes para aprender matemáticas: gestionar el bloqueo ante un problema, tratar el error como información y trabajar en equipo. Se evalúa en todo el curso, no en un tema concreto.",
      clave: ["Perseverancia", "Aprender del error", "Trabajo en equipo"],
    },
  },

  "fisica-quimica": {
    A: {
      resumen:
        "Cómo son los átomos y por qué se unen. La configuración electrónica explica la tabla periódica y las propiedades periódicas, y de ahí se deduce qué tipo de enlace se forma.",
      clave: ["Configuración electrónica", "Propiedades periódicas", "Enlace iónico, covalente y metálico", "Formulación inorgánica"],
      ejemplo: "El sodio pierde un electrón con facilidad y el cloro lo gana: forman NaCl, un compuesto iónico.",
      ejercicio: "Escribe la configuración electrónica del Mg (Z = 12) y razona qué ion forma.",
    },
    B: {
      resumen:
        "Contar materia en las reacciones químicas: el mol, las leyes ponderales, los gases ideales, las disoluciones y la estequiometría con reactivo limitante y rendimiento.",
      clave: ["Mol y masa molar", "Gases ideales", "Concentración", "Reactivo limitante"],
      formulas: ["n = m / M", "pV = nRT", "M = n_soluto / V_disolución (L)"],
      ejemplo: "2 H₂ + O₂ → 2 H₂O: 4 g de H₂ (2 mol) necesitan 1 mol de O₂ y dan 2 mol de agua (36 g).",
      ejercicio: "¿Qué volumen ocupan 0,5 mol de un gas a 27 °C y 1 atm? (R = 0,082 atm·L/(mol·K))",
    },
    C: {
      resumen:
        "Los compuestos del carbono: grupos funcionales, cómo nombrarlos y formularlos con las reglas de la IUPAC, y cómo su estructura explica sus propiedades.",
      clave: ["Hidrocarburos", "Grupos funcionales", "Nomenclatura IUPAC", "Isomería"],
      ejercicio: "Formula el propan-2-ol y la propanona y señala su grupo funcional.",
    },
    D: {
      resumen:
        "Describir movimientos sin preguntarse por sus causas: posición, velocidad y aceleración como vectores, y su aplicación a los movimientos rectilíneos, circulares y parabólicos.",
      clave: ["Vector posición", "MRU y MRUA", "Movimiento circular", "Tiro parabólico"],
      formulas: ["x = x₀ + v₀t + ½at²", "v = v₀ + at", "a_n = v² / R"],
      ejercicio: "Se lanza un objeto a 20 m/s con 30° sobre la horizontal. Calcula su alcance (g = 9,8 m/s²).",
    },
    E: {
      resumen:
        "Las causas del movimiento: las leyes de Newton, el equilibrio de partículas y sólidos, el rozamiento y la conservación del momento lineal.",
      clave: ["Leyes de Newton", "Rozamiento", "Momento lineal e impulso", "Equilibrio"],
      formulas: ["ΣF = m a", "p = m v", "F · Δt = Δp"],
      ejercicio: "Un bloque de 5 kg sube por un plano inclinado 30° sin rozamiento. ¿Qué fuerza paralela al plano lo mantiene a velocidad constante?",
    },
    F: {
      resumen:
        "Trabajo, potencia y energía: cuándo se conserva la energía mecánica, qué ocurre cuando hay rozamiento y cómo se relacionan calor y temperatura.",
      clave: ["Trabajo y potencia", "Energía cinética y potencial", "Conservación de la energía", "Calor y temperatura"],
      formulas: ["W = F · d · cos α", "E_c = ½ m v²", "E_p = m g h", "Q = m c ΔT"],
      ejercicio: "Una pelota cae desde 5 m. ¿Con qué velocidad llega al suelo si no hay rozamiento?",
    },
  },

  "historia-espana": {
    A: {
      resumen:
        "Cómo se ha construido la España contemporánea: del Estado liberal y el constitucionalismo a la II República, la Guerra Civil y el franquismo, mirando también la economía, la sociedad, la religión y el papel de las mujeres. Se estudia con fuentes y debates historiográficos, no solo con fechas.",
      clave: ["Estado liberal y constituciones", "Industrialización", "Movimiento obrero", "II República", "Guerra Civil y franquismo"],
      ejercicio: "Compara dos constituciones españolas del siglo XIX: quién tiene la soberanía y qué derechos reconocen.",
    },
    B: {
      resumen:
        "Los retos de la España actual vistos desde la historia: la memoria democrática, la cuestión nacional, el crecimiento económico, la Transición y la Constitución de 1978, y el papel de España en Europa y el mundo.",
      clave: ["Memoria democrática", "Transición", "Constitución de 1978", "Integración europea"],
      ejercicio: "Explica tres cambios que introdujo la Constitución de 1978 respecto al franquismo.",
    },
    C: {
      resumen:
        "Lo que la historia aporta a la ciudadanía: valores democráticos, identidades múltiples, compromiso con los Objetivos de Desarrollo Sostenible, europeísmo y cuidado del patrimonio.",
      clave: ["Valores constitucionales", "Identidad y pertenencia", "Europeísmo", "Patrimonio"],
    },
  },

  filosofia: {
    A: {
      resumen:
        "Qué es la filosofía y para qué sirve, cuáles son sus métodos y qué preguntas plantea sobre el ser humano: naturaleza o cultura, identidad personal, mente y lenguaje.",
      clave: ["Saber filosófico", "Naturaleza humana", "Identidad personal", "Análisis de textos"],
      ejercicio: "Escribe un argumento a favor y otro en contra de que la naturaleza humana es fija.",
    },
    B: {
      resumen:
        "Qué podemos conocer y qué es real: teorías del conocimiento y de la verdad, lógica y falacias, el método científico, y problemas metafísicos como la relación mente-cuerpo, la libertad o la existencia de Dios.",
      clave: ["Racionalismo y empirismo", "Verdad y posverdad", "Lógica y falacias", "Problema mente-cuerpo"],
      ejemplo: "«Todos los expertos que conozco lo dicen, así que es verdad» es una falacia de autoridad.",
      ejercicio: "Busca un anuncio o un titular y señala la falacia que contiene.",
    },
    C: {
      resumen:
        "Cómo debemos actuar y organizarnos: las grandes teorías éticas, los derechos humanos, la justicia y el poder político, y la reflexión sobre el arte y la belleza.",
      clave: ["Éticas del deber, consecuencialistas y de la virtud", "Derechos humanos", "Contractualismo", "Estética"],
      ejercicio: "Aplica una ética consecuencialista y una del deber al mismo dilema y compara sus respuestas.",
    },
  },

  "lengua-1": {
    A: {
      resumen:
        "Las lenguas de España y las variedades del español en España y América: cómo se formaron, cómo conviven y por qué hay que desmontar los prejuicios lingüísticos.",
      clave: ["Lenguas de España", "Variedades dialectales", "Bilingüismo y diglosia", "Prejuicios lingüísticos"],
    },
    B: {
      resumen:
        "Comprender y producir textos orales y escritos: el contexto, los géneros académicos y de los medios, las propiedades textuales y los mecanismos de cohesión.",
      clave: ["Adecuación, coherencia y cohesión", "Géneros discursivos", "Marcadores y conectores", "Fiabilidad de las fuentes"],
      ejercicio: "Resume una noticia en cinco líneas y subraya los conectores que has usado.",
    },
    C: {
      resumen:
        "Leer literatura: lectura autónoma de obras contemporáneas y lectura guiada de clásicos españoles desde la Edad Media hasta el Romanticismo, situándolos en su época.",
      clave: ["Edad Media", "Renacimiento", "Barroco", "Ilustración y Romanticismo"],
    },
    D: {
      resumen:
        "Reflexionar sobre cómo funciona la lengua: categorías y funciones, la oración simple y compuesta, la formación de palabras y las relaciones de significado.",
      clave: ["Categorías gramaticales", "Funciones sintácticas", "Oración simple y compuesta", "Formación de palabras"],
      ejercicio: "Analiza sintácticamente: «Los alumnos entregaron el trabajo a la profesora el lunes».",
    },
  },
};
