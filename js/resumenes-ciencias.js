/*
 * Resúmenes de estudio de Ciencias y Tecnología (escritos por Órbita, no son texto oficial).
 * Mismo formato que js/resumenes.js.
 */
Object.assign(window.RESUMENES, {
  "matematicas-2": {
    A: {
      resumen:
        "Matrices y determinantes como herramienta de cálculo: operar con matrices, calcular determinantes y la inversa, y estudiar el rango. Son la base para resolver sistemas y para la geometría del espacio.",
      clave: ["Operaciones con matrices", "Determinantes y sus propiedades", "Matriz inversa", "Rango"],
      formulas: ["A · A⁻¹ = I", "A⁻¹ = (1/|A|) · (Adj A)ᵗ", "|A · B| = |A| · |B|"],
      ejemplo: "Para A = (2 1; 5 3), |A| = 6 − 5 = 1, así que A⁻¹ = (3 −1; −5 2).",
      ejercicio: "Calcula el rango de la matriz (1 2 3; 2 4 6; 1 0 1) y razona si tiene inversa.",
      temas: ["matrices"],
    },
    B: {
      resumen:
        "Análisis: límites, continuidad y derivadas aplicadas (optimización, monotonía, representación de funciones) y la integral definida como área bajo una curva, calculada con primitivas.",
      clave: ["Continuidad y derivabilidad", "Regla de L'Hôpital", "Optimización", "Primitivas", "Regla de Barrow"],
      formulas: ["f'(a) = lím (f(a+h) − f(a)) / h", "∫ₐᵇ f(x) dx = F(b) − F(a)", "∫ xⁿ dx = xⁿ⁺¹ / (n+1) + C"],
      ejemplo: "El área bajo y = x² entre 0 y 3 es [x³/3] de 0 a 3 = 9.",
      ejercicio: "Halla dos números positivos que sumen 20 y cuyo producto sea máximo.",
      temas: ["analisis", "integrales"],
    },
    C: {
      resumen:
        "Geometría analítica en el espacio: vectores en tres dimensiones, ecuaciones de rectas y planos, posiciones relativas, ángulos y distancias, y productos escalar, vectorial y mixto.",
      clave: ["Ecuaciones de la recta y el plano", "Posiciones relativas", "Producto vectorial y mixto", "Distancias y ángulos"],
      formulas: ["d(P, π) = |Ax₀ + By₀ + Cz₀ + D| / √(A² + B² + C²)", "Área del paralelogramo = |u × v|", "Volumen del paralelepípedo = |[u, v, w]|"],
      ejercicio: "Halla la ecuación del plano que pasa por (1, 0, 2), (0, 1, 1) y (2, 2, 0).",
      temas: ["geometria-espacio"],
    },
    D: {
      resumen:
        "Modelizar con álgebra: plantear y resolver sistemas de ecuaciones lineales con matrices (Gauss, Cramer), discutirlos según un parámetro con el teorema de Rouché-Frobenius y estudiar las funciones.",
      clave: ["Teorema de Rouché-Frobenius", "Método de Gauss", "Regla de Cramer", "Discusión con parámetros"],
      formulas: ["Compatible ⇔ rg(A) = rg(A*)", "Determinado ⇔ rg(A) = nº de incógnitas"],
      ejercicio: "Discute según k el sistema x + y + z = 1, x + ky + z = 1, x + y + kz = 1.",
      temas: ["sistemas"],
    },
    E: {
      resumen:
        "Probabilidad: experimentos compuestos, probabilidad condicionada, teoremas de la probabilidad total y de Bayes, y las distribuciones binomial y normal para modelizar fenómenos aleatorios.",
      clave: ["Probabilidad condicionada", "Probabilidad total y Bayes", "Distribución binomial", "Distribución normal y tipificación"],
      formulas: ["P(A|B) = P(A ∩ B) / P(B)", "P(X = k) = C(n,k) pᵏ (1−p)ⁿ⁻ᵏ", "Z = (X − μ) / σ"],
      ejemplo: "Si X ~ N(170, 10), P(X < 180) = P(Z < 1) ≈ 0,8413.",
      ejercicio: "Un test detecta una enfermedad con un 95 % de acierto y la padece el 2 % de la población. Si alguien da positivo, ¿qué probabilidad tiene de estar enfermo?",
      temas: ["probabilidad"],
    },
    F: {
      resumen:
        "Actitudes para hacer matemáticas: gestionar las emociones ante un problema difícil, analizar los errores, tomar decisiones y trabajar con otros. Se evalúa a lo largo de todo el curso.",
      clave: ["Gestión emocional", "Análisis del error", "Toma de decisiones", "Trabajo en equipo"],
    },
  },

  "biologia-geologia": {
    A: {
      resumen:
        "Cómo se hace ciencia: plantear preguntas e hipótesis, diseñar experimentos de laboratorio o de campo, analizar datos y comunicar resultados con fuentes fiables. Se aplica en todos los bloques.",
      clave: ["Método científico", "Hipótesis y variables", "Análisis de datos", "Fuentes fiables"],
      ejercicio: "Diseña un experimento para comprobar si la luz influye en la germinación de las lentejas: indica variable independiente, dependiente y controlada.",
    },
    B: {
      resumen:
        "Funcionamiento de los ecosistemas (flujos de energía, ciclos de la materia) y los grandes problemas ambientales: cambio climático, pérdida de biodiversidad y residuos, con propuestas de desarrollo sostenible.",
      clave: ["Cadenas y redes tróficas", "Ciclo del carbono", "Cambio climático", "Huella ecológica"],
      ejemplo: "En cada nivel trófico solo pasa aproximadamente un 10 % de la energía al siguiente: por eso las cadenas son cortas.",
      temas: ["ecosistemas"],
    },
    C: {
      resumen:
        "La historia de la Tierra y de la vida: el tiempo geológico y cómo se data, los principios para leer el registro de las rocas, los grandes acontecimientos geológicos y biológicos y los principales grupos de seres vivos.",
      clave: ["Tiempo geológico", "Datación relativa y absoluta", "Principios de superposición", "Grandes grupos taxonómicos"],
      ejercicio: "En un corte geológico, una falla corta a tres estratos. ¿Qué es más antiguo, la falla o los estratos? Razónalo.",
      temas: ["biodiversidad"],
    },
    D: {
      resumen:
        "Cómo es y cómo funciona el planeta: atmósfera, hidrosfera y geosfera; procesos internos (tectónica) y externos (erosión, formación de suelos), riesgos naturales e identificación de minerales y rocas.",
      clave: ["Estructura de la Tierra", "Tectónica de placas", "Procesos geológicos externos", "Minerales y rocas", "Riesgos naturales"],
      temas: ["tectonica", "minerales-rocas"],
    },
    E: {
      resumen:
        "Cómo funcionan los animales: nutrición (digestión, respiración, circulación, excreción), relación (sistemas nervioso y endocrino) y reproducción, comparando distintos grupos.",
      clave: ["Aparato digestivo y respiratorio", "Circulación abierta y cerrada", "Sistema nervioso y hormonal", "Reproducción sexual y asexual"],
      temas: ["fisiologia-animal"],
    },
    F: {
      resumen:
        "Cómo funcionan las plantas: fotosíntesis, transporte de savia bruta y elaborada, respuestas a estímulos (tropismos, hormonas), reproducción y adaptaciones al medio.",
      clave: ["Fotosíntesis", "Savia bruta y elaborada", "Tropismos y fitohormonas", "Ciclos reproductivos"],
      formulas: ["6 CO₂ + 6 H₂O + luz → C₆H₁₂O₆ + 6 O₂"],
      temas: ["fisiologia-vegetal"],
    },
    G: {
      resumen:
        "Bacterias, arqueas y formas acelulares (virus, viroides y priones): sus características, su papel ecológico e industrial, las enfermedades que causan y cómo se cultivan.",
      clave: ["Eubacterias y arqueobacterias", "Metabolismo bacteriano", "Virus, viroides y priones", "Esterilización y cultivo"],
    },
  },

  "dibujo-tecnico-1": {
    A: {
      resumen:
        "Trazados geométricos en el plano: lugares geométricos, arco capaz, proporcionalidad y semejanza, construcción de triángulos, cuadriláteros y polígonos regulares, y tangencias.",
      clave: ["Lugares geométricos", "Arco capaz", "Teorema de Thales", "Polígonos regulares", "Tangencias"],
      ejercicio: "Divide un segmento de 11 cm en 7 partes iguales con el teorema de Thales.",
      temas: ["trazados"],
    },
    B: {
      resumen:
        "Representar el espacio en el plano: sistema diédrico (punto, recta y plano, intersecciones, paralelismo y perpendicularidad), perspectivas axonométricas, planos acotados y una introducción a la perspectiva cónica.",
      clave: ["Sistema diédrico", "Trazas de recta y plano", "Perspectiva isométrica y caballera", "Planos acotados"],
      ejercicio: "Representa en diédrico una recta que pasa por A(2, 3, 1) y B(5, 1, 4) y halla sus trazas.",
      temas: ["diedrico-1", "axonometria"],
    },
    C: {
      resumen:
        "Dibujar planos que cualquiera pueda interpretar: escalas, formatos, normas UNE e ISO, elección de vistas, tipos de líneas y acotación.",
      clave: ["Escalas", "Formatos y doblado", "Vistas normalizadas", "Acotación"],
      formulas: ["Escala = dibujo / realidad"],
      ejemplo: "A escala 1:50, una pared de 4 m se dibuja con 8 cm.",
      temas: ["normalizacion"],
    },
    D: {
      resumen:
        "Dibujo asistido por ordenador: aplicaciones vectoriales 2D y 3D, modelado de piezas a partir de primitivas y trabajo en grupo con archivos compartidos.",
      clave: ["CAD 2D y 3D", "Primitivas", "Operaciones booleanas", "Modelado de piezas"],
    },
  },

  "dibujo-tecnico-2": {
    A: {
      resumen:
        "Geometría plana avanzada: transformaciones (homología y afinidad), potencia de un punto, eje y centro radical, y las curvas cónicas (elipse, hipérbola y parábola) con sus propiedades y trazados.",
      clave: ["Homología y afinidad", "Potencia y eje radical", "Elipse, hipérbola y parábola", "Tangentes a cónicas"],
      ejemplo: "En una elipse, la suma de distancias de cualquier punto a los focos es constante e igual al eje mayor (2a).",
      temas: ["conicas"],
    },
    B: {
      resumen:
        "Sistemas de representación aplicados: abatimientos, giros y cambios de plano en diédrico, sólidos en axonometría, cubiertas en planos acotados y perspectiva cónica de formas tridimensionales.",
      clave: ["Abatimientos", "Giros y cambios de plano", "Verdadera magnitud", "Perspectiva cónica"],
      ejercicio: "Halla la verdadera magnitud de un triángulo contenido en un plano oblicuo mediante abatimiento.",
      temas: ["diedrico-2", "conica"],
    },
    C: {
      resumen:
        "Documentar un proyecto: representar piezas industriales con cortes y secciones, acotarlas, preparar planos de montaje y tener en cuenta la sostenibilidad del diseño.",
      clave: ["Cortes y secciones", "Planos de montaje", "Acotación funcional", "Diseño sostenible"],
    },
    D: {
      resumen: "Uso avanzado de programas CAD para construcciones geométricas y modelado de piezas en soporte digital.",
      clave: ["Construcciones en CAD", "Modelado 3D"],
      temas: ["cad"],
    },
  },

  "tecnologia-1": {
    A: {
      resumen:
        "Desarrollar un proyecto tecnológico de principio a fin: planificar (diagramas de Gantt), diseñar con CAD, pensar en el ciclo de vida del producto y trabajar en equipo con creatividad.",
      clave: ["Fases de un proyecto", "Diagrama de Gantt", "Ciclo de vida del producto", "Design thinking"],
      temas: ["proyectos"],
    },
    B: {
      resumen:
        "Materiales técnicos y cómo se fabrica con ellos: propiedades y criterios de elección, nuevos materiales, prototipado rápido (impresión 3D) y seguridad en el taller.",
      clave: ["Propiedades de los materiales", "Metales, polímeros, cerámicos y compuestos", "Impresión 3D", "Seguridad e higiene"],
      temas: ["materiales"],
    },
    C: {
      resumen:
        "Mecanismos que transmiten y transforman el movimiento: palancas, poleas, engranajes, biela-manivela, levas… y el cálculo de relaciones de transmisión.",
      clave: ["Relación de transmisión", "Engranajes y poleas", "Transformación del movimiento", "Par y potencia"],
      formulas: ["i = n₂ / n₁ = Z₁ / Z₂", "P = M · ω"],
      ejemplo: "Un engranaje de 20 dientes mueve otro de 60: la rueda conducida gira 3 veces más despacio.",
      temas: ["mecanismos"],
    },
    D: {
      resumen:
        "Circuitos de corriente continua: análisis con las leyes de Ohm y Kirchhoff, potencia y energía, máquinas eléctricas y componentes electrónicos básicos.",
      clave: ["Ley de Ohm", "Leyes de Kirchhoff", "Potencia eléctrica", "Motores de corriente continua"],
      formulas: ["V = I · R", "P = V · I", "R_serie = R₁ + R₂", "1/R_paralelo = 1/R₁ + 1/R₂"],
      ejercicio: "Dos resistencias de 6 Ω y 3 Ω en paralelo se conectan a 12 V. Calcula la intensidad total.",
      temas: ["electricidad"],
    },
    E: {
      resumen:
        "Programación textual: variables, estructuras de control y funciones, el proceso de editar, compilar y depurar, y aplicaciones con internet de las cosas.",
      clave: ["Variables y tipos", "Condicionales y bucles", "Funciones", "Internet de las cosas"],
      temas: ["programacion"],
    },
    F: {
      resumen:
        "Sistemas de control: lazo abierto y cerrado, sensores y actuadores, automatización programada, supervisión (SCADA) y robótica.",
      clave: ["Lazo abierto y cerrado", "Sensores y actuadores", "Automatización", "Robótica"],
    },
    G: {
      resumen:
        "Energía y sostenibilidad: fuentes y mercados energéticos, consumo eficiente e instalaciones de una vivienda (eléctrica, agua, climatización).",
      clave: ["Fuentes de energía", "Eficiencia energética", "Instalaciones de la vivienda", "Certificación energética"],
    },
  },

  "tecnologia-2": {
    A: {
      resumen:
        "Gestión avanzada de proyectos y comunicación de la documentación técnica, con iniciativa, creatividad y trabajo colaborativo.",
      clave: ["Gestión de proyectos", "Documentación técnica", "Emprendimiento"],
    },
    B: {
      resumen:
        "La estructura interna de los materiales explica sus propiedades; ensayos para medirlas (tracción, dureza, resiliencia) y tratamientos para mejorarlas.",
      clave: ["Ensayo de tracción", "Dureza", "Tratamientos térmicos", "Diagrama tensión-deformación"],
      formulas: ["σ = F / S", "E = σ / ε (ley de Hooke)"],
    },
    C: {
      resumen:
        "Estructuras y cálculo de esfuerzos, máquinas térmicas (motores, frigorífico, bomba de calor) y circuitos neumáticos e hidráulicos.",
      clave: ["Esfuerzos en estructuras", "Ciclos termodinámicos", "Rendimiento", "Neumática e hidráulica"],
      formulas: ["η = W / Q₁", "p = F / S", "COP_frigorífico = Q₂ / W"],
      temas: ["termicas", "neumatica"],
    },
    D: {
      resumen:
        "Corriente alterna (impedancia, triángulo de potencias) y electrónica digital: álgebra de Boole, puertas lógicas, simplificación por Karnaugh y circuitos secuenciales.",
      clave: ["Potencia activa, reactiva y aparente", "Álgebra de Boole", "Mapas de Karnaugh", "Biestables"],
      formulas: ["S² = P² + Q²", "cos φ = P / S"],
      ejercicio: "Simplifica la función F = A·B + A·B̄ + Ā·B con álgebra de Boole.",
      temas: ["digital"],
    },
    E: {
      resumen: "Tecnologías emergentes: inteligencia artificial, big data, bases de datos distribuidas y ciberseguridad.",
      clave: ["Inteligencia artificial", "Big data", "Ciberseguridad"],
    },
    F: {
      resumen:
        "Sistemas de control automático: diagramas de bloques, función de transferencia, simplificación y estabilidad.",
      clave: ["Diagramas de bloques", "Función de transferencia", "Realimentación", "Estabilidad"],
      formulas: ["Lazo cerrado: G / (1 + G·H)"],
      temas: ["control"],
    },
    G: {
      resumen: "Impacto social y ambiental de la tecnología y cómo evaluarlo con informes y criterios de sostenibilidad.",
      clave: ["Evaluación de impacto", "Sostenibilidad", "Economía circular"],
    },
  },

  fisica: {
    A: {
      resumen:
        "La gravitación: ley de Newton, campo y potencial gravitatorio, energía de un cuerpo en órbita, leyes de Kepler y conservación del momento angular. Aplicaciones a satélites y una introducción a la cosmología.",
      clave: ["Ley de gravitación universal", "Campo y potencial", "Velocidad orbital y de escape", "Leyes de Kepler"],
      formulas: ["F = G M m / r²", "g = G M / r²", "V = −G M / r", "v_orb = √(G M / r)", "v_esc = √(2 G M / R)"],
      ejercicio: "Calcula la velocidad de un satélite en órbita a 400 km de altura (R_T = 6370 km, g₀ = 9,8 m/s²).",
      temas: ["campo-gravitatorio"],
    },
    B: {
      resumen:
        "Campos eléctrico y magnético: ley de Coulomb, campo y potencial de cargas, fuerza de Lorentz sobre cargas en movimiento, campos creados por corrientes e inducción electromagnética (Faraday y Lenz).",
      clave: ["Ley de Coulomb", "Potencial eléctrico", "Fuerza de Lorentz", "Ley de Faraday-Lenz"],
      formulas: ["F = k q₁ q₂ / r²", "E = k q / r²", "F = q v × B", "B = μ₀ I / (2π r)", "ε = −dΦ/dt"],
      ejercicio: "Un protón entra a 10⁶ m/s perpendicular a un campo de 0,1 T. Calcula el radio de su trayectoria.",
      temas: ["campo-electrico", "campo-magnetico"],
    },
    C: {
      resumen:
        "Oscilaciones y ondas: movimiento armónico simple, ecuación de una onda, fenómenos ondulatorios (reflexión, refracción, difracción, interferencias), sonido, naturaleza de la luz y formación de imágenes en espejos y lentes.",
      clave: ["MAS", "Ecuación de onda", "Fenómenos ondulatorios", "Ley de Snell", "Lentes y espejos"],
      formulas: ["x = A sen(ωt + φ)", "y = A sen(ωt − kx)", "v = λ f", "n₁ sen i = n₂ sen r", "1/s' − 1/s = 1/f'"],
      temas: ["ondas", "optica"],
    },
    D: {
      resumen:
        "La física del siglo XX: relatividad especial, efecto fotoeléctrico y dualidad onda-corpúsculo, física nuclear (radiactividad, fisión y fusión) y el modelo estándar de partículas.",
      clave: ["Dilatación del tiempo", "Efecto fotoeléctrico", "Hipótesis de De Broglie", "Desintegración radiactiva", "Modelo estándar"],
      formulas: ["E = h f", "h f = W₀ + E_c", "λ = h / p", "N = N₀ e^(−λt)", "E = m c²"],
      ejercicio: "Una muestra radiactiva tiene un periodo de semidesintegración de 5 días. ¿Qué fracción queda a los 15 días?",
      temas: ["fisica-moderna"],
    },
  },

  quimica: {
    A: {
      resumen:
        "Del átomo al enlace: espectros atómicos y modelo cuántico, números cuánticos y configuración electrónica, propiedades periódicas, tipos de enlace (Lewis, RPECV, hibridación) y fuerzas intermoleculares.",
      clave: ["Números cuánticos", "Configuración electrónica", "Propiedades periódicas", "RPECV e hibridación", "Fuerzas intermoleculares"],
      ejemplo: "El agua es angular (RPECV: 2 pares enlazantes y 2 libres) y por eso es polar y forma puentes de hidrógeno.",
      temas: ["estructura-atomica", "enlace"],
    },
    B: {
      resumen:
        "Las reacciones químicas en profundidad: energía (entalpía, entropía, Gibbs), velocidad (cinética), equilibrio (Kc, Kp, Le Châtelier), ácidos y bases (pH) y oxidación-reducción (ajuste, pilas, electrólisis).",
      clave: ["Ley de Hess", "Espontaneidad", "Constante de equilibrio", "pH y pKa", "Pilas y electrólisis"],
      formulas: ["ΔG = ΔH − TΔS", "Kp = Kc (RT)^Δn", "pH = −log [H₃O⁺]", "E°pila = E°cátodo − E°ánodo", "m = (M I t) / (n F)"],
      ejercicio: "Calcula el pH de una disolución 0,01 M de HCl y el de una 0,01 M de NaOH.",
      temas: ["termoquimica", "cinetica", "equilibrio", "acido-base", "redox"],
    },
    C: {
      resumen:
        "Química orgánica: isomería (estructural y espacial), reactividad de los grupos funcionales (sustitución, adición, eliminación, condensación) y polímeros.",
      clave: ["Isomería", "Tipos de reacciones orgánicas", "Polímeros de adición y condensación"],
      ejemplo: "Eteno + H₂O → etanol es una reacción de adición.",
    },
  },

  biologia: {
    A: {
      resumen:
        "Las moléculas de la vida: agua y sales, glúcidos, lípidos, proteínas y ácidos nucleicos, con su estructura y sus funciones, y el papel de enzimas y vitaminas.",
      clave: ["Propiedades del agua", "Glúcidos y lípidos", "Estructura de las proteínas", "Enzimas", "ADN y ARN"],
      temas: ["biomoleculas"],
    },
    B: {
      resumen:
        "Cómo se copia y se expresa la información genética: replicación del ADN, transcripción y traducción, código genético, mutaciones y regulación de la expresión génica.",
      clave: ["Replicación semiconservativa", "Transcripción", "Traducción", "Código genético", "Mutaciones"],
      ejemplo: "El triplete AUG del ARNm codifica metionina y marca el inicio de la traducción.",
      temas: ["genetica-molecular"],
    },
    C: {
      resumen:
        "La célula: teoría celular, microscopía, membrana y transporte, orgánulos, ciclo celular, mitosis y meiosis, y la relación entre las mutaciones y el cáncer.",
      clave: ["Membrana plasmática", "Transporte activo y pasivo", "Mitosis y meiosis", "Ciclo celular"],
      temas: ["celula"],
    },
    D: {
      resumen:
        "El metabolismo: catabolismo (glucólisis, fermentación, ciclo de Krebs, cadena respiratoria) y anabolismo (fotosíntesis y quimiosíntesis), comparando su rendimiento energético.",
      clave: ["Glucólisis", "Ciclo de Krebs", "Fosforilación oxidativa", "Fotosíntesis"],
      formulas: ["C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + energía"],
      temas: ["metabolismo"],
    },
    E: {
      resumen: "Biotecnología: técnicas de ingeniería genética (PCR, enzimas de restricción, clonación, CRISPR) y sus aplicaciones en salud, agricultura y medio ambiente.",
      clave: ["PCR", "ADN recombinante", "Transgénicos", "Edición genética"],
      temas: ["microbiologia"],
    },
    F: {
      resumen:
        "El sistema inmunitario: barreras, inmunidad innata y adaptativa, respuesta humoral y celular, vacunas y sueros, y enfermedades del sistema inmune (alergias, autoinmunidad, inmunodeficiencias).",
      clave: ["Antígeno y anticuerpo", "Linfocitos B y T", "Memoria inmunológica", "Vacunas y sueros"],
      temas: ["inmunologia"],
    },
  },

  geologia: {
    A: {
      resumen:
        "Trabajar como geólogo: interpretar mapas y cortes geológicos, usar instrumentos de campo, buscar y representar información y valorar el patrimonio geológico.",
      clave: ["Mapas topográficos y geológicos", "Cortes geológicos", "Trabajo de campo", "Patrimonio geológico"],
      temas: ["tiempo-geologico"],
    },
    B: {
      resumen:
        "Tectónica de placas: cómo la dinámica interna crea relieve, el ciclo de Wilson, las deformaciones (pliegues y fallas) y los riesgos sísmicos y volcánicos.",
      clave: ["Bordes de placa", "Ciclo de Wilson", "Pliegues y fallas", "Riesgo sísmico y volcánico"],
      temas: ["riesgos"],
    },
    C: {
      resumen: "Procesos externos (meteorización, erosión, transporte y sedimentación), las formas de relieve que crean y los riesgos asociados (inundaciones, deslizamientos).",
      clave: ["Meteorización", "Modelado del relieve", "Riesgos externos"],
    },
    D: {
      resumen: "Los minerales: qué son, cómo se clasifican según su composición y estructura, cómo se identifican por sus propiedades físicas y en qué condiciones se forman.",
      clave: ["Silicatos", "Propiedades físicas", "Escala de Mohs", "Diagramas de fases"],
    },
    E: {
      resumen: "Las rocas: ígneas (origen en los magmas), sedimentarias (diagénesis) y metamórficas, su identificación y el ciclo litológico que las transforma.",
      clave: ["Rocas ígneas", "Diagénesis", "Metamorfismo", "Ciclo de las rocas"],
    },
    F: {
      resumen: "Atmósfera e hidrosfera: estructura, dinámica y funciones, y los tipos, causas y efectos de su contaminación.",
      clave: ["Capas de la atmósfera", "Ciclo del agua", "Contaminación atmosférica", "Contaminación del agua"],
    },
    G: {
      resumen:
        "Recursos geológicos, hídricos y del suelo: conceptos de recurso, yacimiento y reserva, su explotación, impactos ambientales, gestión de residuos y desarrollo sostenible.",
      clave: ["Recurso, yacimiento y reserva", "Recursos hídricos", "Degradación del suelo", "Gestión de residuos"],
      temas: ["recursos"],
    },
  },
});
