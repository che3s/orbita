/*
 * Resúmenes de estudio de Humanidades y Ciencias Sociales y de la modalidad General
 * (escritos por Órbita, no son texto oficial). Mismo formato que js/resumenes.js.
 * En Latín y Griego los bloques se numeran I–V, como en el Real Decreto.
 */
(function () {
  const socio = {
    resumen:
      "Actitudes para aprender matemáticas: gestionar el bloqueo y la frustración, aprender de los errores, trabajar en equipo y valorar lo que las matemáticas aportan a la sociedad. Se evalúa a lo largo del curso.",
    clave: ["Gestión emocional", "Aprender del error", "Trabajo en equipo"],
  };

  // Latín y Griego comparten estructura; cambian los ejemplos.
  const clasica = (lengua, cultura, curso) => ({
    I: {
      resumen:
        curso === 1
          ? `Leer y traducir textos ${lengua === "latín" ? "latinos" : "griegos"} sencillos: ${lengua === "latín" ? "el abecedario y la pronunciación" : "el alfabeto griego, la pronunciación y los acentos"}, las clases de palabras, la flexión nominal (casos y declinaciones) y verbal, la concordancia y las estructuras básicas de la oración. La traducción se hace analizando la morfología y la sintaxis y usando el diccionario.`
          : `Traducir textos ${lengua === "latín" ? "latinos" : "griegos"} originales de más dificultad: repaso completo de la flexión, sintaxis de los casos, oraciones compuestas (subordinadas), formas nominales del verbo y uso del diccionario. También se comparan traducciones publicadas y se comentan sus recursos de estilo.`,
      clave:
        lengua === "latín"
          ? ["Las cinco declinaciones", "Sistema verbal: infectum y perfectum", "Sintaxis de los casos", curso === 1 ? "Oración simple y coordinada" : "Subordinadas y participio"]
          : ["Las tres declinaciones", "Sistema verbal: temas de presente, aoristo y futuro", "Sintaxis de los casos", curso === 1 ? "Oración simple y coordinada" : "Subordinadas y participio"],
      ejemplo:
        lengua === "latín"
          ? "«Puella rosam amat»: puella (nominativo, sujeto), rosam (acusativo, complemento directo), amat (verbo). Traducción: «La niña ama la rosa»."
          : "«ὁ ἄνθρωπος τὸν ἵππον λύει»: ὁ ἄνθρωπος (nominativo, sujeto), τὸν ἵππον (acusativo, complemento directo). Traducción: «El hombre suelta al caballo».",
      ejercicio:
        lengua === "latín"
          ? "Declina en singular y plural «rosa, -ae» y «dominus, -i», y señala qué caso corresponde a cada función."
          : "Escribe tu nombre con letras griegas y declina en singular «ἡ χώρα» y «ὁ λόγος».",
    },
    II: {
      resumen:
        lengua === "latín"
          ? "Del latín a las lenguas actuales: origen indoeuropeo, etapas del latín (culto y vulgar), cómo evolucionaron sus sonidos hasta el castellano y las demás lenguas romances, y el léxico de origen latino (cultismos, palabras patrimoniales, prefijos y sufijos)."
          : "El griego en nuestras lenguas: del indoeuropeo al griego, la historia del alfabeto y la enorme cantidad de palabras científicas y técnicas formadas con raíces, prefijos y sufijos griegos.",
      clave:
        lengua === "latín"
          ? ["Lenguas indoeuropeas", "Latín vulgar", "Evolución fonética", "Cultismos y palabras patrimoniales"]
          : ["Alfabeto griego", "Etapas del griego", "Composición y derivación", "Helenismos"],
      ejemplo:
        lengua === "latín"
          ? "De «oculum» salen «ojo» (palabra patrimonial, evolucionada) y «ocular» (cultismo, casi igual al latín)."
          : "«Democracia» = δῆμος (pueblo) + κράτος (poder); «biología» = βίος (vida) + λόγος (estudio).",
      ejercicio:
        lengua === "latín"
          ? "Busca la palabra patrimonial y el cultismo que proceden de «directum», «fabulam» y «clavem»."
          : "Explica el significado de «cronómetro», «fotosíntesis» y «hemiciclo» a partir de sus raíces griegas.",
    },
    III: {
      resumen: `La literatura ${lengua === "latín" ? "latina" : "griega"}: cómo se ha transmitido, sus géneros (épica, lírica, teatro, historiografía, oratoria${lengua === "griego" ? ", filosofía" : ", fábula"}) y sus autores principales, y su influencia en la literatura posterior. Incluye comentar textos traducidos.`,
      clave:
        lengua === "latín"
          ? ["Épica: Virgilio", "Lírica: Catulo, Horacio, Ovidio", "Historiografía: César, Livio, Tácito", "Oratoria: Cicerón", "Teatro: Plauto, Terencio"]
          : ["Épica: Homero", "Lírica: Safo, Píndaro", "Teatro: Esquilo, Sófocles, Eurípides, Aristófanes", "Historiografía: Heródoto, Tucídides"],
      ejercicio: `Elige un mito o un personaje de la literatura ${lengua === "latín" ? "latina" : "griega"} y busca cómo se ha recreado en una obra moderna (novela, película o canción).`,
    },
    IV: {
      resumen:
        lengua === "latín"
          ? "Roma: su geografía y expansión, sus etapas (Monarquía, República e Imperio), su organización política y social, sus creencias y su vida cotidiana, y su relación con Grecia y otros pueblos del Mediterráneo."
          : "Grecia: su geografía, sus etapas (de la época micénica al helenismo), la polis y la democracia ateniense, sus instituciones, creencias y formas de vida, y su relación con Persia, Roma y otros pueblos.",
      clave:
        lengua === "latín"
          ? ["Monarquía, República, Imperio", "Magistraturas y Senado", "Patricios, plebeyos y esclavos", "Religión romana"]
          : ["La polis", "Democracia ateniense", "Guerras Médicas y del Peloponeso", "Helenismo"],
      ejercicio:
        lengua === "latín"
          ? "Haz una línea del tiempo con cinco hechos clave de la historia de Roma, desde su fundación hasta el fin del Imperio de Occidente."
          : "Compara la organización política de Atenas y Esparta en una tabla.",
    },
    V: {
      resumen:
        lengua === "latín"
          ? "Lo que Roma nos dejó: la romanización de Hispania, obras públicas y urbanismo, el derecho romano, instituciones, mitología en el arte y principales yacimientos y museos."
          : "Lo que Grecia nos dejó: mitología, teatro y festivales, competiciones atléticas, educación, instituciones políticas, arte y arquitectura, y principales yacimientos y museos.",
      clave:
        lengua === "latín"
          ? ["Romanización de Hispania", "Derecho romano", "Calzadas, acueductos y teatros", "Mitología en el arte"]
          : ["Mitología", "Teatro griego", "Juegos Olímpicos", "Órdenes arquitectónicos"],
      ejercicio:
        lengua === "latín"
          ? "Busca un resto romano cerca de donde vives (o en tu comunidad) y explica su función original."
          : "Identifica los tres órdenes arquitectónicos griegos en edificios de tu ciudad o de fotografías.",
    },
  });

  Object.assign(window.RESUMENES, {
    "macs-1": {
      A: {
        resumen:
          "Números aplicados a la vida real: recuento sistemático, números reales, potencias, raíces y logaritmos, y educación financiera (porcentajes, interés simple y compuesto, préstamos, TAE).",
        clave: ["Técnicas de recuento", "Logaritmos", "Interés simple y compuesto", "TAE"],
        formulas: ["Cₙ = C₀ (1 + r)ⁿ", "I = C · r · t (interés simple)"],
        ejemplo: "1000 € al 3 % anual compuesto durante 5 años: 1000 · 1,03⁵ ≈ 1159,27 €.",
        ejercicio: "¿Cuántos años tarda en duplicarse un capital al 4 % de interés compuesto? (usa logaritmos)",
      },
      B: {
        resumen: "Estudiar cómo cambian las funciones: límites, continuidad y la derivada como tasa de variación instantánea, aplicada a situaciones económicas y sociales.",
        clave: ["Tasa de variación media", "Límites", "Continuidad", "Derivada"],
        formulas: ["TVM = (f(b) − f(a)) / (b − a)", "(xⁿ)' = n xⁿ⁻¹"],
      },
      C: {
        resumen:
          "Modelizar con álgebra: ecuaciones, inecuaciones y sistemas, y las funciones elementales (lineales, cuadráticas, exponenciales, logarítmicas, a trozos) para describir situaciones reales.",
        clave: ["Sistemas y método de Gauss", "Inecuaciones", "Funciones elementales", "Funciones a trozos"],
        ejercicio: "Una tarifa de taxi cobra 3 € de bajada de bandera y 1,20 € por km. Escribe la función y represéntala.",
      },
      D: {
        resumen:
          "Estadística y probabilidad: estadística bidimensional (correlación y regresión), probabilidad en experimentos simples, distribuciones binomial y normal, y diseño de estudios estadísticos.",
        clave: ["Correlación y regresión", "Regla de Laplace", "Distribución binomial", "Distribución normal"],
        formulas: ["r = s_xy / (s_x s_y)", "P(A) = casos favorables / casos posibles", "Z = (X − μ) / σ"],
        ejercicio: "Si el 30 % de los alumnos usa la bicicleta, ¿cuál es la probabilidad de que en un grupo de 10 la usen exactamente 3?",
      },
      E: socio,
    },

    "macs-2": {
      A: {
        resumen: "Matrices como herramienta para organizar datos: operaciones, matriz inversa y su uso para plantear y resolver problemas.",
        clave: ["Operaciones con matrices", "Matriz inversa", "Ecuaciones matriciales"],
        ejercicio: "Una tienda vende tres productos en dos sucursales: organiza las ventas en una matriz y calcula los ingresos multiplicando por la matriz de precios.",
      },
      B: {
        resumen:
          "Análisis aplicado: derivadas para estudiar el crecimiento y optimizar (máximo beneficio, mínimo coste) e integrales para calcular áreas con la regla de Barrow.",
        clave: ["Monotonía y extremos", "Optimización", "Primitivas", "Regla de Barrow"],
        formulas: ["Máximo/mínimo: f'(x) = 0", "∫ₐᵇ f(x) dx = F(b) − F(a)"],
        ejercicio: "El beneficio de una empresa es B(x) = −x² + 40x − 300. ¿Cuántas unidades maximizan el beneficio?",
      },
      C: {
        resumen:
          "Sistemas de ecuaciones con matrices y programación lineal: plantear un problema con restricciones, dibujar la región factible y encontrar el óptimo en sus vértices.",
        clave: ["Método de Gauss", "Región factible", "Función objetivo", "Vértices"],
        ejemplo: "Maximizar 3x + 2y con x + y ≤ 4, x ≤ 3, x, y ≥ 0: el óptimo está en (3, 1) con valor 11.",
        ejercicio: "Plantea y resuelve un problema de programación lineal sobre la producción de dos tipos de mesas.",
      },
      D: {
        resumen:
          "Probabilidad e inferencia: probabilidad condicionada, teorema de Bayes, distribución normal, muestreo y estimación de la media y de la proporción con intervalos de confianza.",
        clave: ["Probabilidad total y Bayes", "Muestreo", "Intervalos de confianza", "Tamaño de muestra"],
        formulas: ["IC(μ) = x̄ ± z_(α/2) · σ / √n", "IC(p) = p̂ ± z_(α/2) · √(p̂(1−p̂)/n)"],
        ejercicio: "En una muestra de 100 personas la media de horas de sueño es 7 con σ = 1. Calcula el intervalo de confianza al 95 %.",
      },
      E: socio,
    },

    "matematicas-generales": {
      A: {
        resumen: "Números para la vida diaria: recuentos, interpretar información numérica, proporciones, porcentajes y tasas, y educación financiera.",
        clave: ["Porcentajes y tasas", "Proporcionalidad", "Interés compuesto", "Presupuestos"],
        ejemplo: "Una subida del 10 % seguida de una bajada del 10 % no deja el precio igual: 100 → 110 → 99.",
      },
      B: {
        resumen: "Medir el cambio: variación absoluta y media, y una primera idea de la derivada como ritmo de cambio instantáneo.",
        clave: ["Variación absoluta y relativa", "Tasa de variación media", "Derivada"],
      },
      C: {
        resumen: "Grafos: representar redes (carreteras, contactos, tareas) con puntos y líneas, y resolver problemas de recorridos (eulerianos, hamiltonianos) y de camino mínimo.",
        clave: ["Grafos", "Caminos eulerianos", "Ciclos hamiltonianos", "Camino mínimo (Dijkstra)"],
        ejercicio: "Dibuja el grafo de cinco ciudades con sus distancias y encuentra el camino más corto entre dos de ellas.",
      },
      D: {
        resumen: "Modelos con funciones (lineales, cuadráticas, exponenciales…), sistemas, programación lineal y pensamiento computacional para resolver problemas reales.",
        clave: ["Funciones como modelos", "Sistemas de ecuaciones", "Programación lineal", "Algoritmos"],
      },
      E: {
        resumen: "Estadística y probabilidad: interpretar datos de los medios, correlación y regresión, cálculo de probabilidades, distribuciones y diseño de estudios con muestras.",
        clave: ["Lectura crítica de gráficos", "Regresión", "Probabilidad", "Muestreo"],
      },
      F: socio,
    },

    "latin-1": clasica("latín", "Roma", 1),
    "latin-2": clasica("latín", "Roma", 2),
    "griego-1": clasica("griego", "Grecia", 1),
    "griego-2": clasica("griego", "Grecia", 2),

    economia: {
      A: {
        resumen:
          "El problema económico: necesidades ilimitadas y recursos escasos obligan a elegir. Se estudia el coste de oportunidad, los sistemas económicos, la toma de decisiones (y sus sesgos) y la planificación financiera personal.",
        clave: ["Escasez", "Coste de oportunidad", "Frontera de posibilidades de producción", "Economía del comportamiento"],
        ejemplo: "Si dedicas la tarde a estudiar, el coste de oportunidad es lo mejor a lo que renuncias (por ejemplo, trabajar y ganar 30 €).",
      },
      B: {
        resumen: "Microeconomía: cómo funcionan los mercados (oferta, demanda y equilibrio), la elasticidad, los tipos de mercado y los fallos de mercado.",
        clave: ["Oferta y demanda", "Precio de equilibrio", "Elasticidad", "Competencia y monopolio", "Externalidades"],
        formulas: ["Elasticidad precio = (%ΔQ) / (%ΔP)"],
        ejercicio: "Con Qd = 100 − 2P y Qo = 20 + 2P, calcula el precio y la cantidad de equilibrio.",
      },
      C: {
        resumen:
          "Macroeconomía: el flujo circular de la renta, el PIB, el crecimiento y el desarrollo, el mercado de trabajo y el paro, la inflación, el comercio internacional y el sistema financiero.",
        clave: ["PIB", "Inflación e IPC", "Tasa de paro", "Dinero y bancos", "Comercio internacional"],
        formulas: ["PIB = C + I + G + (X − M)", "Tasa de paro = parados / población activa · 100"],
      },
      D: {
        resumen: "Las políticas económicas: por qué y cómo interviene el Estado, la política fiscal (impuestos y gasto público, estado del bienestar) y la política monetaria.",
        clave: ["Economía positiva y normativa", "Política fiscal", "Política monetaria", "Estado del bienestar"],
      },
      E: {
        resumen: "Retos de la economía española en un mundo global: globalización, economía digital, futuro del estado del bienestar, debates sobre el decrecimiento y los Objetivos de Desarrollo Sostenible.",
        clave: ["Globalización", "Economía digital", "Sostenibilidad", "ODS"],
      },
    },

    "economia-emprendimiento": {
      A: {
        resumen:
          "Fundamentos de economía: escasez y coste de oportunidad, cómo asigna recursos el mercado y cuándo falla, el flujo circular de la renta, el dinero y las finanzas personales, y la relación entre economía y ecología.",
        clave: ["Coste de oportunidad", "Mercado", "Flujo circular de la renta", "Finanzas personales"],
      },
      B: {
        resumen: "La persona emprendedora: competencias, detección de necesidades y oportunidades, miedo al fracaso, trabajo en equipo y construcción de una marca personal.",
        clave: ["Competencias emprendedoras", "Oportunidades de negocio", "Gestión del fracaso", "Marca personal"],
      },
      C: {
        resumen: "La empresa actual: transformación tecnológica, clientes y marketing digital, nuevos modelos de negocio, gestión del talento y análisis estratégico con DAFO.",
        clave: ["Marketing digital", "Modelos de negocio", "Liderazgo", "Análisis DAFO"],
        ejercicio: "Haz el DAFO de una tienda de tu barrio.",
      },
    },

    empresa: {
      A: {
        resumen: "La empresa y su entorno: perfiles de emprendedores, tipos de empresa (por tamaño, sector, forma jurídica), localización, responsabilidad social e innovación.",
        clave: ["Formas jurídicas", "Entorno general y específico", "Responsabilidad social corporativa", "I+D+i"],
      },
      B: {
        resumen:
          "Las áreas de la empresa: comercial (clientes y marketing), producción (costes, productividad), recursos humanos, finanzas (inversión y financiación) e información contable (balance y cuenta de resultados).",
        clave: ["Marketing mix", "Costes fijos y variables", "Productividad", "Balance", "Rentabilidad"],
        formulas: ["Umbral de rentabilidad: Q = CF / (P − CVu)", "Productividad = producción / factor", "Rentabilidad económica = BAII / Activo total"],
        ejercicio: "Una empresa tiene 12 000 € de costes fijos, vende a 50 € y el coste variable unitario es 30 €. ¿Cuántas unidades debe vender para no perder dinero?",
      },
      C: {
        resumen: "Herramientas para innovar: lienzo de modelo de negocio (Canvas), mapa de empatía, técnicas creativas, análisis de la competencia, prototipado y presentación del proyecto.",
        clave: ["Business Model Canvas", "Mapa de empatía", "Propuesta de valor", "Prototipado"],
      },
      D: {
        resumen: "Estrategia y validación: análisis del entorno y DAFO, metodología Lean Startup, protección de marca y patentes, simulación en hoja de cálculo y análisis de resultados.",
        clave: ["DAFO y CAME", "Lean Startup", "Producto mínimo viable", "Propiedad industrial"],
      },
    },

    "historia-mundo": {
      A: {
        resumen:
          "Los grandes procesos desde finales del siglo XVIII: revoluciones liberales e industriales, nacionalismos, imperialismo, movimiento obrero, guerras mundiales, totalitarismos, Guerra Fría, descolonización y democratización, incluyendo la historia de las mujeres.",
        clave: ["Revoluciones liberales", "Revolución industrial", "Imperialismo", "Guerras mundiales", "Guerra Fría"],
        ejercicio: "Explica tres causas de la Primera Guerra Mundial y relaciónalas con el imperialismo y el nacionalismo.",
      },
      B: {
        resumen: "Problemas del mundo actual vistos con perspectiva histórica: globalización, revolución digital, nuevo orden multipolar, terrorismo, migraciones, emergencia climática y retos de las democracias.",
        clave: ["Globalización", "Orden multipolar", "Integración europea", "Migraciones", "Emergencia climática"],
      },
      C: {
        resumen: "Ciudadanía democrática: memoria democrática, identidades, igualdad de género, compromiso ecosocial, respeto a la diversidad y cuidado del patrimonio.",
        clave: ["Memoria democrática", "Igualdad", "Diversidad", "Patrimonio"],
      },
    },

    "literatura-universal": {
      A: {
        resumen:
          "Leer clásicos de la literatura universal por temas en lugar de por orden cronológico: decir el yo (lírica, autobiografía), dialogar con los otros (tragedia, drama, comedia), imaginar y observar el mundo (mitos, novela, ensayo) y la relación con la naturaleza. Se interpretan las obras en su contexto y se relacionan con otras artes.",
        clave: ["Lírica", "Tragedia, drama y comedia", "Novela de formación", "Ensayo", "Intertextualidad"],
        ejercicio: "Compara un monólogo de Hamlet con un poema lírico moderno: ¿cómo expresa cada uno la duda sobre uno mismo?",
      },
      B: {
        resumen: "Lectura autónoma: elegir obras del patrimonio universal, comentarlas con criterio y recomendar lecturas.",
        clave: ["Itinerario lector", "Reseña", "Recomendación argumentada"],
      },
    },

    geografia: {
      A: {
        resumen: "España en el mundo y en Europa: localización, efectos de la globalización, la Unión Europea y la organización territorial y administrativa del Estado.",
        clave: ["Situación geográfica", "Globalización", "Unión Europea", "Comunidades autónomas"],
      },
      B: {
        resumen: "El medio físico de España y su sostenibilidad: relieve, climas, vegetación, suelos, ríos y las políticas ambientales españolas y europeas.",
        clave: ["Unidades de relieve", "Climas de España", "Vertientes hidrográficas", "Espacios protegidos"],
        ejercicio: "Interpreta un climograma: indica temperatura media, amplitud térmica, precipitación total y tipo de clima.",
      },
      C: {
        resumen: "La población y los espacios humanos: estructura demográfica, ciudades, espacios rurales, litoral, industria y servicios, con un enfoque de ordenación del territorio sostenible.",
        clave: ["Pirámide de población", "Movimientos migratorios", "Urbanización", "Sectores económicos"],
        formulas: ["Tasa de natalidad = nacimientos / población · 1000", "Crecimiento natural = natalidad − mortalidad"],
      },
    },

    "historia-arte": {
      A: {
        resumen: "Qué es el arte y cómo se analiza: el debate sobre su definición, el lenguaje artístico, el vocabulario específico y un método para comentar una obra (análisis formal, contexto, función).",
        clave: ["Comentario de obra", "Elementos formales", "Iconografía", "Contexto histórico"],
        ejercicio: "Comenta una obra que te guste siguiendo tres pasos: descripción formal, contexto y significado.",
      },
      B: {
        resumen: "Las funciones del arte a lo largo de la historia: mágico-ritual, propaganda y poder, religiosa y didáctica, mecenazgo, crítica social, expresión de emociones y avance técnico.",
        clave: ["Arte y poder", "Arte religioso", "Mecenazgo", "Arte y tecnología"],
      },
      C: {
        resumen: "Arte e identidad: el retrato y el autorretrato, escuelas y estilos colectivos, la representación de la mujer y las mujeres artistas.",
        clave: ["Retrato", "Escuelas y estilos", "Mujeres artistas"],
      },
      D: {
        resumen: "Arte, espacio y territorio: imitación e interpretación de la realidad, la arquitectura y el espacio, la perspectiva en pintura, el urbanismo, el paisaje y la protección del patrimonio.",
        clave: ["Arquitectura", "Perspectiva", "Urbanismo", "Patrimonio"],
      },
    },

    "ciencias-generales": {
      A: {
        resumen: "Cómo se hace ciencia: método científico, experimentos, búsqueda de información fiable y comunicación de resultados, y el papel de científicas y científicos.",
        clave: ["Método científico", "Experimentación", "Fuentes fiables"],
      },
      B: {
        resumen: "Materia y energía: modelos de la materia, sustancias puras y mezclas, estructura atómica, formulación, reacciones químicas y transformaciones de la energía.",
        clave: ["Modelo cinético", "Mezclas y sustancias", "Reacciones químicas", "Conservación de la energía"],
      },
      C: {
        resumen: "El sistema Tierra: origen del universo y de la vida, movimientos de la Tierra, geosfera, atmósfera e hidrosfera, ecosistemas, problemas ambientales, sostenibilidad y salud.",
        clave: ["Origen del sistema solar", "Ecosistemas", "Cambio climático", "Desarrollo sostenible"],
      },
      D: {
        resumen: "Biología para el siglo XXI: biomoléculas, expresión de la información genética, ingeniería genética y biotecnología, y herencia de caracteres.",
        clave: ["ADN y proteínas", "Biotecnología", "Herencia mendeliana"],
        ejercicio: "Cruza dos plantas heterocigotas (Aa × Aa) y calcula las proporciones de la descendencia.",
      },
      E: {
        resumen: "Fuerzas y movimiento: las fuerzas fundamentales de la naturaleza, la estática de estructuras y las leyes de Newton aplicadas a movimientos cotidianos.",
        clave: ["Fuerzas fundamentales", "Leyes de Newton", "Equilibrio"],
        formulas: ["F = m · a", "P = m · g"],
      },
    },

    "movimientos-culturales": {
      A: {
        resumen: "Claves para entender el arte contemporáneo: evolución del concepto de arte, lenguajes artísticos, grandes movimientos, función social, censura y estereotipos.",
        clave: ["Concepto de arte", "Movimientos contemporáneos", "Función social", "Censura"],
      },
      B: {
        resumen: "Arte y naturaleza: de la pintura al aire libre a la fotografía de naturaleza, el arte ecológico, el Arte Povera y el Land Art.",
        clave: ["Plein air", "Land Art", "Arte Povera", "Arte y sostenibilidad"],
      },
      C: {
        resumen: "El arte que mira a otro arte: influencias de culturas no europeas, pervivencia de lo clásico, cultura popular y Pop Art, y relaciones con literatura, cine y música.",
        clave: ["Primitivismo", "Pervivencia clásica", "Pop Art"],
      },
      D: {
        resumen: "Arte en la ciudad: arquitectura y sociedad, intervenciones urbanas, muralismo y arte urbano, y los espacios del arte (museos, ferias, festivales).",
        clave: ["Arquitectura contemporánea", "Arte urbano", "Museos"],
      },
      E: {
        resumen: "Lenguajes actuales: performance y body art, diseño, arte digital, instalaciones inmersivas, series audiovisuales y videojuegos.",
        clave: ["Performance", "Arte digital", "Instalación", "Videojuegos"],
      },
    },
  });
})();
