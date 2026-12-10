/*
 * Resúmenes de estudio de la modalidad de Artes: Artes Plásticas, Imagen y Diseño, y
 * Música y Artes Escénicas (escritos por Órbita, no son texto oficial).
 * Mismo formato que js/resumenes.js.
 */
(function () {
  const proyectosGraficos = {
    resumen:
      "Trabajar en un proyecto gráfico en equipo: repartir tareas, seguir sus fases (idea, bocetos, desarrollo, presentación), elegir técnicas adecuadas y evaluar el proceso y el resultado.",
    clave: ["Fases del proyecto", "Bocetos", "Trabajo en equipo", "Evaluación"],
  };
  const coro = (curso) => ({
    A: {
      resumen:
        curso === 1
          ? "Escuchar y analizar piezas vocales sencillas de distintas épocas y estilos con el vocabulario adecuado."
          : "Analizar con más detalle la relación entre texto y música, los recursos interpretativos y la curva dramática de piezas vocales de distintas épocas.",
      clave: ["Escucha activa", "Estilos y géneros vocales", curso === 1 ? "Vocabulario musical" : "Relación texto-música"],
    },
    B: {
      resumen: "Cuidar y entrenar la voz: relajación y concentración, postura, respiración, emisión, resonancia y articulación, con vocalizaciones e improvisaciones.",
      clave: ["Respiración costodiafragmática", "Emisión y resonancia", "Articulación", "Higiene vocal"],
      ejercicio: "Prepara una rutina de calentamiento vocal de cinco minutos: respiración, sirenas y una escala cantada.",
    },
    C: {
      resumen: "Cantar en grupo: empaste, afinación, ataque y final de las notas, improvisación, percusión corporal, lectura de partituras y memoria musical.",
      clave: ["Empaste y afinación", "Lectura de partituras", "Improvisación", "Memoria musical"],
    },
  });
  const escenicas = (curso) => ({
    A: {
      resumen:
        curso === 1
          ? "Qué son las artes escénicas (teatro, danza, ópera, circo, performance…), su historia y tradiciones, y el patrimonio escénico inmaterial."
          : "Historia y significado social de las artes escénicas, rituales y espectáculos, y las tendencias actuales de la escena, incluidas las manifestaciones no verbales.",
      clave: ["Tipologías escénicas", "Historia del teatro", "Teatralidad y performatividad", "Patrimonio inmaterial"],
    },
    B: {
      resumen:
        curso === 1
          ? "Cómo comunica la escena: códigos de significación, espacio escénico, escenografía, iluminación, vestuario, el texto dramático y el conflicto (personaje, situación, acción)."
          : "Expresión escénica actual: actos performativos, espacios no convencionales, estructuras dramáticas contemporáneas y el personaje en acción.",
      clave: ["Signos escénicos", "Espacio escénico", "Conflicto dramático", "Escenografía e iluminación"],
    },
    C: {
      resumen:
        curso === 1
          ? "La interpretación: preparación física y expresiva, métodos de interpretación (Stanislavski y otros), voz y cuerpo como instrumentos, y construcción del personaje."
          : "Métodos interpretativos actuales, profundización en la voz y el cuerpo, construcción contemporánea del personaje y creación performativa.",
      clave: ["Método de Stanislavski", "Expresión corporal y vocal", "Construcción del personaje", "Partitura interpretativa"],
      ejercicio: "Elige un personaje de una obra y escribe qué quiere, qué se lo impide y cómo cambia a lo largo de la escena.",
    },
    D: {
      resumen:
        curso === 1
          ? "Montar un espectáculo: tipos de espectáculo, equipos y fases de producción, y organización de los ensayos."
          : "Dirigir y producir un proyecto escénico: dramaturgia, producción, dirección artística y dirección de ensayos.",
      clave: ["Fases de producción", "Equipo artístico y técnico", "Ensayos", "Dirección escénica"],
    },
    E: {
      resumen:
        curso === 1
          ? "El público y la recepción: tipos de público, efectos como la catarsis o el distanciamiento, análisis de espectáculos y respeto a la propiedad intelectual."
          : "Análisis y crítica de espectáculos con criterio propio y respeto a la propiedad intelectual.",
      clave: ["Catarsis y distanciamiento", "Análisis de espectáculos", "Crítica teatral"],
      ejercicio: "Escribe una crítica breve de una obra de teatro, danza o musical que hayas visto (en directo o grabada).",
    },
  });

  Object.assign(window.RESUMENES, {
    // ---------- Artes Plásticas, Imagen y Diseño ----------
    "dibujo-artistico-1": {
      A: {
        resumen: "El dibujo como forma de mirar y pensar: su historia desde la Antigüedad, su papel en distintos procesos artísticos y su función como herramienta de observación.",
        clave: ["Dibujo como proceso", "Historia del dibujo", "Boceto y apunte"],
      },
      B: {
        resumen: "Los elementos básicos de la expresión gráfica: materiales, punto, línea, trama, forma y niveles de iconicidad de la imagen.",
        clave: ["Punto y línea", "Tramas", "Forma", "Iconicidad"],
        ejercicio: "Dibuja el mismo objeto tres veces: solo con puntos, solo con líneas y solo con tramas.",
      },
      C: {
        resumen: "Percepción y composición: cómo vemos (Gestalt, ilusiones ópticas) y cómo ordenar los elementos en el formato para conseguir equilibrio, ritmo y tensión.",
        clave: ["Leyes de la Gestalt", "Ilusiones ópticas", "Equilibrio compositivo", "Ritmo"],
      },
      D: {
        resumen: "Luz, volumen y color: tipos de iluminación, valoración tonal y claroscuro, y la teoría del color (percepción, psicología, simbolismo, armonías).",
        clave: ["Claroscuro", "Escala de valores", "Círculo cromático", "Colores complementarios"],
        ejemplo: "Los complementarios se oponen en el círculo cromático (azul-naranja, rojo-verde, amarillo-violeta) y se refuerzan al ponerse juntos.",
      },
      E: {
        resumen: "Herramientas digitales: dibujo vectorial, edición de imágenes y programas de pintura digital.",
        clave: ["Vectorial y mapa de bits", "Edición de imagen", "Pintura digital"],
      },
      F: proyectosGraficos,
    },
    "dibujo-artistico-2": {
      A: {
        resumen: "El dibujo en el arte de los siglos XIX y XX: de la representación objetiva a la subjetiva, la Bauhaus y el dibujo como expresión contemporánea.",
        clave: ["Representación subjetiva", "Bauhaus", "Dibujo contemporáneo"],
      },
      B: {
        resumen: "Recursos gráficos avanzados: memoria visual, transformación de las formas, textura visual y táctil, y técnicas tradicionales y alternativas.",
        clave: ["Memoria visual", "Abstracción de la forma", "Textura", "Técnicas mixtas"],
      },
      C: {
        resumen: "Dibujar el espacio: línea y tridimensionalidad, perspectiva cónica en el dibujo del natural, encuadre, y espacios interiores, urbanos y naturales.",
        clave: ["Perspectiva cónica", "Encuadre", "Dibujo del natural", "Paisaje urbano"],
        ejercicio: "Haz un apunte de una calle o de tu habitación usando un punto de fuga.",
      },
      D: {
        resumen: "Luz y color avanzados: sombreado y mancha, claves tonales, contrastes y dimensiones del color, perspectiva atmosférica y arte óptico.",
        clave: ["Claves tonales", "Tono, saturación y luminosidad", "Perspectiva atmosférica", "Op Art"],
      },
      E: {
        resumen: "La figura humana: su representación en la historia, nociones de anatomía artística, proporciones, apunte del natural, retrato y el cuerpo como soporte.",
        clave: ["Canon y proporciones", "Anatomía artística", "Apunte del natural", "Retrato"],
        ejemplo: "Un canon habitual toma la cabeza como módulo: la figura adulta mide unas 7,5 u 8 cabezas.",
      },
      F: proyectosGraficos,
    },
    "dibujo-tecnico-artes-1": {
      A: {
        resumen: "Geometría en el arte y el entorno: formas geométricas en la naturaleza y el diseño, composición, proporción, escalas y trazados básicos aplicados.",
        clave: ["Geometría y naturaleza", "Proporción áurea", "Escalas", "Trazados geométricos"],
        formulas: ["Número de oro φ = (1 + √5) / 2 ≈ 1,618"],
      },
      B: {
        resumen: "Representar el espacio: tipos de proyección, sistema diédrico, perspectivas isométrica y caballera, y perspectiva cónica aplicada al diseño.",
        clave: ["Proyecciones", "Vistas diédricas", "Isométrica y caballera", "Perspectiva cónica"],
      },
      C: {
        resumen: "Normalización y proyectos: normas básicas, documentación gráfica de un proyecto y elaboración de bocetos y croquis.",
        clave: ["Normas UNE e ISO", "Croquis", "Documentación gráfica"],
      },
      D: {
        resumen: "Iniciación al diseño digital: herramientas 2D y modelado 3D aplicados a proyectos.",
        clave: ["Diseño 2D", "Modelado 3D"],
      },
    },
    "dibujo-tecnico-artes-2": {
      A: {
        resumen: "Geometría aplicada al diseño: composiciones modulares, ilusiones ópticas, curvas cónicas y transformaciones geométricas en el arte y el diseño.",
        clave: ["Redes modulares", "Ilusiones ópticas", "Cónicas", "Transformaciones"],
      },
      B: {
        resumen: "Representación avanzada: circunferencias y sólidos en perspectiva, poliedros (sólidos platónicos) y perspectiva cónica aplicada.",
        clave: ["Sólidos platónicos", "Circunferencia en perspectiva", "Perspectiva cónica"],
      },
      C: {
        resumen: "Un proyecto de diseño completo: del croquis al plano, representación por vistas, cortes y acotación.",
        clave: ["Fases del proyecto", "Vistas y cortes", "Acotación"],
      },
      D: {
        resumen: "Dibujo asistido por ordenador aplicado a proyectos de diseño.",
        clave: ["CAD", "Presentación digital"],
      },
    },
    "cultura-audiovisual": {
      A: {
        resumen: "Historia de la fotografía y del cine, sus principales corrientes, la diversidad de miradas y los formatos audiovisuales actuales (cortometraje, serie, videoclip, publicidad…).",
        clave: ["Historia de la fotografía", "Corrientes cinematográficas", "Formatos audiovisuales"],
      },
      B: {
        resumen: "El lenguaje de la imagen: tipos de plano y angulación, exposición y enfoque, iluminación, composición y significado del color.",
        clave: ["Escala de planos", "Angulación", "Profundidad de campo", "Iluminación", "Composición"],
        ejemplo: "Un contrapicado (cámara por debajo) suele hacer que el personaje parezca poderoso; un picado, vulnerable.",
        ejercicio: "Fotografía a la misma persona en plano general, plano medio y primer plano y explica qué transmite cada uno.",
      },
      C: {
        resumen: "Contar historias con imágenes: guion literario y técnico, storyboard, puesta en escena, banda sonora y montaje.",
        clave: ["Guion literario", "Guion técnico y storyboard", "Banda sonora", "Montaje"],
      },
      D: {
        resumen: "Producir un audiovisual: equipo humano, reparto de tareas, fases (preproducción, rodaje, posproducción) y medios técnicos.",
        clave: ["Preproducción", "Rodaje", "Posproducción", "Equipo de producción"],
      },
    },
    "proyectos-artisticos": {
      A: {
        resumen: "La creatividad como destreza que se entrena: técnicas para generar ideas y estrategias para superar el bloqueo creativo.",
        clave: ["Pensamiento divergente", "Lluvia de ideas", "Bloqueo creativo"],
        ejercicio: "Escribe 20 usos distintos para un clip en cinco minutos, sin juzgar las ideas.",
      },
      B: {
        resumen: "Gestionar un proyecto artístico: metodología proyectual, trabajo en equipo, documentación, sostenibilidad y difusión del proyecto.",
        clave: ["Metodología proyectual", "Documentación", "Sostenibilidad", "Difusión"],
      },
    },
    volumen: {
      A: {
        resumen: "Materiales y técnicas tridimensionales: herramientas y procedimientos aditivos, sustractivos, de modelado, de construcción y de vaciado.",
        clave: ["Técnicas aditivas y sustractivas", "Modelado", "Vaciado y moldes"],
      },
      B: {
        resumen: "El lenguaje de la forma tridimensional: masa y espacio, composición, relación entre forma y estructura, luz y movimiento en el volumen.",
        clave: ["Forma y espacio", "Estructura", "Luz y volumen", "Movimiento"],
      },
      C: {
        resumen: "Analizar obras tridimensionales: escultura en la historia, arte objetual e instalación, perspectiva de género e intercultural, e iconicidad.",
        clave: ["Escultura", "Instalación", "Arte objetual", "Iconicidad"],
      },
      D: {
        resumen: "Proyectos tridimensionales: fundamentos del diseño en volumen, metodología proyectual, maquetas y producciones artísticas.",
        clave: ["Diseño tridimensional", "Maquetas", "Metodología proyectual"],
      },
    },
    diseno: {
      A: {
        resumen: "Qué es el diseño: campos (gráfico, de producto, de interiores, de moda…), historia y escuelas (Arts and Crafts, Bauhaus…), diseño sostenible e inclusivo.",
        clave: ["Campos del diseño", "Bauhaus", "Diseño sostenible", "Diseño inclusivo"],
      },
      B: {
        resumen: "Forma, función y método: elementos del lenguaje visual, composición y módulos, significado del diseño y metodología para resolver un problema.",
        clave: ["Forma y función", "Lenguaje visual", "Composición modular", "Metodología del diseño"],
      },
      C: {
        resumen: "Diseño gráfico: funciones comunicativas, tipografía y legibilidad, composición, procesos de producción e identidad corporativa.",
        clave: ["Tipografía", "Legibilidad", "Retícula", "Identidad corporativa"],
        ejercicio: "Diseña un logotipo para un club de tu instituto y explica la tipografía y los colores elegidos.",
      },
      D: {
        resumen: "Diseño de producto: tipologías, representación, ergonomía y antropometría, accesibilidad, materiales y acabados.",
        clave: ["Ergonomía", "Antropometría", "Materiales", "Accesibilidad"],
      },
    },
    "fundamentos-artisticos": {
      A: {
        resumen: "Fundamentos del arte: materiales y técnicas, vocabulario de arte y arquitectura, contexto histórico, teorías del arte y perspectiva de género.",
        clave: ["Técnicas artísticas", "Terminología", "Teorías del arte", "Perspectiva de género"],
      },
      B: {
        resumen: "Visión y representación: arte no europeo, sistemas de representación del espacio, impresionismo y posimpresionismo, realismo, hiperrealismo y surrealismo.",
        clave: ["Impresionismo", "Posimpresionismo", "Realismo", "Surrealismo"],
      },
      C: {
        resumen: "El arte clásico y su herencia: arquitectura y escultura griega y romana, y su recuperación en el Renacimiento, el Neoclasicismo y la época contemporánea.",
        clave: ["Órdenes clásicos", "Escultura griega", "Renacimiento", "Neoclasicismo"],
      },
      D: {
        resumen: "Arte y expresión: Barroco, Romanticismo, Expresionismo, Fauvismo, Dadá y el arte intermedia.",
        clave: ["Barroco", "Romanticismo", "Expresionismo", "Dadaísmo"],
      },
      E: {
        resumen: "Arte, sociedad y comunicación: Modernismo, Bauhaus, arquitectura del hierro y el vidrio, Movimiento Moderno, cartel, publicidad y arte en pantalla.",
        clave: ["Modernismo", "Bauhaus", "Movimiento Moderno", "Videoarte"],
      },
      F: {
        resumen: "Metodologías para estudiar obras y desarrollar proyectos artísticos propios en equipo.",
        clave: ["Análisis de obras", "Metodología proyectual"],
      },
    },
    "tecnicas-expresion": {
      A: {
        resumen: "Bases de las técnicas gráfico-plásticas: lenguaje plástico, soportes, pigmentos y aglutinantes, seguridad y toxicidad, conservación de obras y propiedad intelectual.",
        clave: ["Pigmento y aglutinante", "Soportes", "Seguridad", "Conservación"],
      },
      B: {
        resumen: "Técnicas de dibujo: secas (grafito, carboncillo, sanguina, lápices de color, pastel) y húmedas (tinta, plumilla, pincel).",
        clave: ["Técnicas secas", "Técnicas húmedas", "Grafito y carboncillo", "Tinta"],
      },
      C: {
        resumen: "Técnicas de pintura: al agua (acuarela, témpera, acrílico) y sólidas, oleosas y mixtas (temple, óleo, encáustica).",
        clave: ["Acuarela", "Acrílico", "Óleo", "Temple"],
      },
      D: {
        resumen: "Grabado y estampación: en relieve (xilografía, linóleo), en hueco (calcografía) y plana (litografía, serigrafía), y la obra seriada.",
        clave: ["Xilografía", "Calcografía", "Litografía", "Serigrafía"],
      },
      E: {
        resumen: "Técnicas mixtas y alternativas: collage, ensamblaje, materiales no convencionales e imagen digital.",
        clave: ["Collage", "Técnicas mixtas", "Arte digital"],
      },
      F: {
        resumen: "Proyectos gráfico-plásticos: planificación, desarrollo de una obra, exposición y difusión, y evaluación.",
        clave: ["Metodología proyectual", "Exposición", "Evaluación"],
      },
    },

    // ---------- Música y Artes Escénicas ----------
    "analisis-musical-1": {
      A: {
        resumen: "Aprender a escuchar y analizar: escucha activa, lectura de partituras, elementos básicos de la música (melodía, ritmo, armonía, timbre, textura) y redacción de reseñas.",
        clave: ["Escucha activa", "Elementos de la música", "Textura", "Reseña musical"],
      },
      B: {
        resumen: "La forma musical: de la célula y el motivo a la frase y la sección; formas simples, compuestas y libres; y procedimientos como la repetición, la variación y el contraste.",
        clave: ["Motivo, semifrase y frase", "Forma binaria y ternaria", "Rondó", "Repetición y variación"],
        formulas: ["Binaria: A B", "Ternaria: A B A", "Rondó: A B A C A"],
        ejercicio: "Escucha una canción actual y escribe su forma con letras (estrofa, estribillo, puente…).",
      },
    },
    "analisis-musical-2": {
      A: {
        resumen: "Técnicas de análisis más completas: comparar obras, analizar audición y partitura, situar la obra en su contexto y escribir comentarios y críticas.",
        clave: ["Análisis comparado", "Contexto de creación", "Comentario crítico"],
      },
      B: {
        resumen: "Los géneros musicales desde la Edad Media hasta hoy (sinfonía, ópera, concierto, sonata, música popular urbana…) y sus características sonoras y estilísticas.",
        clave: ["Forma sonata", "Sinfonía y concierto", "Ópera", "Música popular urbana"],
        formulas: ["Forma sonata: exposición – desarrollo – reexposición"],
      },
    },
    "lenguaje-musical": {
      A: {
        resumen: "Teoría musical: escritura de los parámetros del sonido, intervalos y escalas, compases y ritmos, acordes y armonía básica (círculo de quintas, cadencias) y forma.",
        clave: ["Intervalos", "Escalas mayores y menores", "Compases", "Acordes y cadencias", "Círculo de quintas"],
        ejemplo: "La escala mayor sigue el patrón T-T-S-T-T-T-S (tono y semitono): do-re-mi-fa-sol-la-si-do.",
        ejercicio: "Escribe la escala de sol mayor e indica qué alteración necesita.",
      },
      B: {
        resumen: "Práctica musical: escucha, dictados melódicos y rítmicos, lectura a primera vista, interpretación con la voz o un instrumento e improvisación.",
        clave: ["Dictado musical", "Lectura rítmica", "Entonación", "Improvisación"],
      },
    },
    "coro-1": coro(1),
    "coro-2": coro(2),
    "artes-escenicas-1": escenicas(1),
    "artes-escenicas-2": escenicas(2),
    "historia-musica": {
      A: {
        resumen: "Escuchar y mirar con criterio: identificar los elementos de la música y la danza y los rasgos de cada época, y cómo las recibía el público.",
        clave: ["Escucha y visionado", "Rasgos de estilo", "Recepción del público"],
      },
      B: {
        resumen: "La música y la danza en su contexto histórico, de la Antigüedad a hoy: periodos (Edad Media, Renacimiento, Barroco, Clasicismo, Romanticismo, siglos XX y XXI), autores, papel del intérprete y relación con las otras artes.",
        clave: ["Barroco", "Clasicismo", "Romanticismo", "Siglo XX", "Danza en la historia"],
        ejercicio: "Haz una línea del tiempo con un compositor y una obra de cada periodo.",
      },
      C: {
        resumen: "Investigar sobre música y danza, formar una opinión crítica y difundirla con herramientas digitales.",
        clave: ["Investigación musical", "Crítica", "Difusión digital"],
      },
      D: {
        resumen: "Aprender practicando: interpretar obras sencillas, bailar danzas de distintas épocas y dramatizar.",
        clave: ["Interpretación", "Danzas históricas", "Dramatización"],
      },
    },
    "literatura-dramatica": {
      A: {
        resumen:
          "Leer e interpretar textos teatrales: la estructura del texto dramático (actos, escenas, diálogo, acotaciones), la acción y el conflicto, el personaje y su evolución, y el espacio escénico, a través de obras de distintas épocas.",
        clave: ["Actos y escenas", "Acotaciones", "Conflicto dramático", "Personaje", "Espacio escénico"],
        ejercicio: "Lee una escena de una tragedia clásica y otra de una obra contemporánea: compara cómo se presenta el conflicto.",
      },
      B: {
        resumen: "Lectura y asistencia autónoma: elegir obras dramáticas, verlas o leerlas, y compartir y argumentar la experiencia como lector o espectador.",
        clave: ["Lectura autónoma", "Espectador crítico", "Recomendación"],
      },
    },
  });
})();
