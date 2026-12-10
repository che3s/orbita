/*
 * Catálogo de materias de 1.º y 2.º de Bachillerato según la ordenación
 * estatal LOMLOE (Real Decreto 243/2022). La oferta concreta de materias de
 * modalidad y optativas la decide cada comunidad autónoma y cada centro.
 *
 * Campos de una asignatura:
 *   id       identificador para la URL (#/asignatura/<id>)
 *   nombre   nombre oficial
 *   curso    1 | 2
 *   tipo     "comun" | "modalidad" | "optativa"
 *   mods     modalidades o vías en las que aparece (ids de MODALIDADES)
 *   boe      clave en js/curriculo.js (null si el currículo lo fija cada comunidad)
 *   planeta  { id, curso } (o una lista) si tiene planeta y apuntes en Órbita
 *   corto    (opcional) nombre breve para el planeta en pantallas pequeñas
 *   nota     aclaración breve (elección entre materias, disponibilidad...)
 */
window.CATALOGO = (function () {
  const MODALIDADES = [
    { id: "comunes", nombre: "Materias comunes", corto: "Comunes", color: "#F2D28C",
      desc: "Las cursa todo el alumnado, sea cual sea su modalidad." },
    { id: "ciencias", nombre: "Ciencias y Tecnología", corto: "Ciencias", color: "#6FA8FF",
      desc: "Matemáticas, ciencias experimentales, dibujo técnico y tecnología." },
    { id: "humanidades", nombre: "Humanidades y Ciencias Sociales", corto: "Humanidades y CCSS", color: "#E99AC0",
      desc: "Lenguas clásicas, historia, economía, geografía y matemáticas aplicadas." },
    { id: "artes-plasticas", nombre: "Artes: Artes Plásticas, Imagen y Diseño", corto: "Artes plásticas", color: "#FF9F6B",
      desc: "Dibujo, volumen, diseño, imagen y proyectos artísticos." },
    { id: "artes-musica", nombre: "Artes: Música y Artes Escénicas", corto: "Música y escénicas", color: "#B79BFF",
      desc: "Análisis y práctica musical, coro, artes escénicas y literatura dramática." },
    { id: "general", nombre: "General", corto: "General", color: "#7FD8C8",
      desc: "Una modalidad amplia que combina materias de distintos campos." },
    { id: "optativas", nombre: "Optativas", corto: "Optativas", color: "#AEB6DA",
      desc: "Las fija cada comunidad autónoma y cada centro. Aquí solo hay un punto de partida." },
  ];

  const A = (id, nombre, curso, tipo, mods, boe, extra) => Object.assign({ id, nombre, curso, tipo, mods, boe }, extra || {});
  const COOF = "Solo en comunidades con lengua cooficial. Su currículo lo establece cada comunidad.";

  const ASIGNATURAS = [
    // ---------- Comunes ----------
    A("educacion-fisica", "Educación Física", 1, "comun", ["comunes"], "Educación Física", { corto: "Ed. Física" }),
    A("filosofia", "Filosofía", 1, "comun", ["comunes"], "Filosofía", { planeta: { id: "filosofia", curso: 1 } }),
    A("lengua-1", "Lengua Castellana y Literatura I", 1, "comun", ["comunes"], "Lengua Castellana y Literatura I", { planeta: { id: "lengua", curso: 1 } }),
    A("lengua-extranjera-1", "Lengua Extranjera I", 1, "comun", ["comunes"], "Lengua Extranjera I", { planeta: { id: "ingles", curso: 1 }, nota: "En Órbita, los apuntes publicados son de inglés." }),
    A("lengua-cooficial-1", "Lengua Cooficial y Literatura I", 1, "comun", ["comunes"], null, { nota: COOF, cooficial: true , corto: "Lengua cooficial I" }),
    A("historia-espana", "Historia de España", 2, "comun", ["comunes"], "Historia de España", { corto: "Hª de España" }),
    A("historia-filosofia", "Historia de la Filosofía", 2, "comun", ["comunes"], "Historia de la Filosofía", { planeta: { id: "filosofia", curso: 2 } , corto: "Hª de la Filosofía" }),
    A("lengua-2", "Lengua Castellana y Literatura II", 2, "comun", ["comunes"], "Lengua Castellana y Literatura II", { planeta: { id: "lengua", curso: 2 } }),
    A("lengua-extranjera-2", "Lengua Extranjera II", 2, "comun", ["comunes"], "Lengua Extranjera II", { planeta: { id: "ingles", curso: 2 }, nota: "En Órbita, los apuntes publicados son de inglés." }),
    A("lengua-cooficial-2", "Lengua Cooficial y Literatura II", 2, "comun", ["comunes"], null, { nota: COOF, cooficial: true , corto: "Lengua cooficial II" }),

    // ---------- Artes plásticas, imagen y diseño ----------
    A("dibujo-artistico-1", "Dibujo Artístico I", 1, "modalidad", ["artes-plasticas"], "Dibujo Artístico I"),
    A("cultura-audiovisual", "Cultura Audiovisual", 1, "modalidad", ["artes-plasticas", "artes-musica"], "Cultura Audiovisual", { nota: "Aparece en las dos vías de Artes." , corto: "Cultura Audiovisual" }),
    A("dibujo-tecnico-artes-1", "Dibujo Técnico Aplicado a las Artes Plásticas y al Diseño I", 1, "modalidad", ["artes-plasticas"], "Dibujo Técnico Aplicado a las Artes Plásticas y al Diseño I", { corto: "Dibujo Técnico Artes I" }),
    A("proyectos-artisticos", "Proyectos Artísticos", 1, "modalidad", ["artes-plasticas"], "Proyectos Artísticos", { corto: "Proyectos Artísticos" }),
    A("volumen", "Volumen", 1, "modalidad", ["artes-plasticas"], "Volumen"),
    A("dibujo-artistico-2", "Dibujo Artístico II", 2, "modalidad", ["artes-plasticas"], "Dibujo Artístico II"),
    A("dibujo-tecnico-artes-2", "Dibujo Técnico Aplicado a las Artes Plásticas y al Diseño II", 2, "modalidad", ["artes-plasticas"], "Dibujo Técnico Aplicado a las Artes Plásticas y al Diseño II", { corto: "Dibujo Técnico Artes II" }),
    A("diseno", "Diseño", 2, "modalidad", ["artes-plasticas"], "Diseño"),
    A("fundamentos-artisticos", "Fundamentos Artísticos", 2, "modalidad", ["artes-plasticas"], "Fundamentos Artísticos", { corto: "Fundamentos Artísticos" }),
    A("tecnicas-expresion", "Técnicas de Expresión Gráfico-plástica", 2, "modalidad", ["artes-plasticas"], "Técnicas de Expresión Gráfico-plástica", { corto: "Técnicas gráfico-plásticas" }),

    // ---------- Música y artes escénicas ----------
    A("analisis-musical-1", "Análisis Musical I", 1, "modalidad", ["artes-musica"], "Análisis Musical I", { corto: "Análisis Musical I" }),
    A("artes-escenicas-1", "Artes Escénicas I", 1, "modalidad", ["artes-musica"], "Artes Escénicas I"),
    A("coro-1", "Coro y Técnica Vocal I", 1, "modalidad", ["artes-musica"], "Coro y Técnica Vocal I", { corto: "Coro I" }),
    A("lenguaje-musical", "Lenguaje y Práctica Musical", 1, "modalidad", ["artes-musica"], "Lenguaje y Práctica Musical", { corto: "Lenguaje Musical" }),
    A("analisis-musical-2", "Análisis Musical II", 2, "modalidad", ["artes-musica"], "Análisis Musical II", { corto: "Análisis Musical II" }),
    A("artes-escenicas-2", "Artes Escénicas II", 2, "modalidad", ["artes-musica"], "Artes Escénicas II"),
    A("coro-2", "Coro y Técnica Vocal II", 2, "modalidad", ["artes-musica"], "Coro y Técnica Vocal II", { corto: "Coro II" }),
    A("historia-musica", "Historia de la Música y de la Danza", 2, "modalidad", ["artes-musica"], "Historia de la Música y de la Danza", { corto: "Hª Música y Danza" }),
    A("literatura-dramatica", "Literatura Dramática", 2, "modalidad", ["artes-musica"], "Literatura Dramática", { corto: "Lit. Dramática" }),

    // ---------- Ciencias y Tecnología ----------
    A("matematicas-1", "Matemáticas I", 1, "modalidad", ["ciencias"], "Matemáticas I", { planeta: { id: "matematicas", curso: 1 } }),
    A("biologia-geologia", "Biología, Geología y Ciencias Ambientales", 1, "modalidad", ["ciencias"], "Biología, Geología y Ciencias Ambientales", { planeta: [{ id: "biologia", curso: 1 }, { id: "geologia", curso: 1 }] }),
    A("dibujo-tecnico-1", "Dibujo Técnico I", 1, "modalidad", ["ciencias"], "Dibujo Técnico I", { planeta: { id: "dibujo", curso: 1 } }),
    A("fisica-quimica", "Física y Química", 1, "modalidad", ["ciencias"], "Física y Química", { planeta: [{ id: "fisica", curso: 1 }, { id: "quimica", curso: 1 }] }),
    A("tecnologia-1", "Tecnología e Ingeniería I", 1, "modalidad", ["ciencias"], "Tecnología e Ingeniería I", { planeta: { id: "tecnologia", curso: 1 } }),
    A("matematicas-2", "Matemáticas II", 2, "modalidad", ["ciencias"], "Matemáticas II", { planeta: { id: "matematicas", curso: 2 }, nota: "En Ciencias y Tecnología se cursa Matemáticas II o Matemáticas Aplicadas a las Ciencias Sociales II." }),
    A("biologia", "Biología", 2, "modalidad", ["ciencias"], "Biología", { planeta: { id: "biologia", curso: 2 } }),
    A("dibujo-tecnico-2", "Dibujo Técnico II", 2, "modalidad", ["ciencias"], "Dibujo Técnico II", { planeta: { id: "dibujo", curso: 2 } }),
    A("fisica", "Física", 2, "modalidad", ["ciencias"], "Física", { planeta: { id: "fisica", curso: 2 } }),
    A("geologia", "Geología y Ciencias Ambientales", 2, "modalidad", ["ciencias"], "Geología y Ciencias Ambientales", { planeta: { id: "geologia", curso: 2 } }),
    A("quimica", "Química", 2, "modalidad", ["ciencias"], "Química", { planeta: { id: "quimica", curso: 2 } }),
    A("tecnologia-2", "Tecnología e Ingeniería II", 2, "modalidad", ["ciencias"], "Tecnología e Ingeniería II", { planeta: { id: "tecnologia", curso: 2 } }),

    // ---------- General ----------
    A("matematicas-generales", "Matemáticas Generales", 1, "modalidad", ["general"], "Matemáticas Generales", { corto: "Mat. Generales" }),
    A("economia-emprendimiento", "Economía, Emprendimiento y Actividad Empresarial", 1, "modalidad", ["general"], "Economía, Emprendimiento y Actividad Empresarial", { corto: "Economía y Emprendimiento" }),
    A("ciencias-generales", "Ciencias Generales", 2, "modalidad", ["general"], "Ciencias Generales"),
    A("movimientos-culturales", "Movimientos Culturales y Artísticos", 2, "modalidad", ["general"], "Movimientos Culturales y Artísticos", { corto: "Mov. Culturales" }),

    // ---------- Humanidades y Ciencias Sociales ----------
    A("latin-1", "Latín I", 1, "modalidad", ["humanidades"], "Latín I", { nota: "En Humanidades y Ciencias Sociales se cursa Latín I o Matemáticas Aplicadas a las Ciencias Sociales I." }),
    A("macs-1", "Matemáticas Aplicadas a las Ciencias Sociales I", 1, "modalidad", ["humanidades"], "Matemáticas Aplicadas a las Ciencias Sociales I", { nota: "En Humanidades y Ciencias Sociales se cursa Latín I o Matemáticas Aplicadas a las Ciencias Sociales I." , corto: "Mat. CCSS I" }),
    A("economia", "Economía", 1, "modalidad", ["humanidades"], "Economía"),
    A("griego-1", "Griego I", 1, "modalidad", ["humanidades"], "Griego I"),
    A("historia-mundo", "Historia del Mundo Contemporáneo", 1, "modalidad", ["humanidades"], "Historia del Mundo Contemporáneo", { corto: "Hª Contemporánea" }),
    A("literatura-universal", "Literatura Universal", 1, "modalidad", ["humanidades"], "Literatura Universal", { corto: "Lit. Universal" }),
    A("latin-2", "Latín II", 2, "modalidad", ["humanidades"], "Latín II", { nota: "En Humanidades y Ciencias Sociales se cursa Latín II o Matemáticas Aplicadas a las Ciencias Sociales II." }),
    A("macs-2", "Matemáticas Aplicadas a las Ciencias Sociales II", 2, "modalidad", ["humanidades", "ciencias"], "Matemáticas Aplicadas a las Ciencias Sociales II", { nota: "Alternativa a Latín II en Humanidades y Ciencias Sociales, y a Matemáticas II en Ciencias y Tecnología." , corto: "Mat. CCSS II" }),
    A("empresa", "Empresa y Diseño de Modelos de Negocio", 2, "modalidad", ["humanidades"], "Empresa y Diseño de Modelos de Negocio", { corto: "Empresa" }),
    A("geografia", "Geografía", 2, "modalidad", ["humanidades"], "Geografía"),
    A("griego-2", "Griego II", 2, "modalidad", ["humanidades"], "Griego II"),
    A("historia-arte", "Historia del Arte", 2, "modalidad", ["humanidades"], "Historia del Arte", { corto: "Hª del Arte" }),

    // ---------- Optativas: punto de partida, no una lista cerrada ----------
    A("segunda-lengua-1", "Segunda Lengua Extranjera I", 1, "optativa", ["optativas"], null, { nota: "Su currículo lo concreta cada administración educativa." , corto: "2.ª Lengua Extranjera I" }),
    A("segunda-lengua-2", "Segunda Lengua Extranjera II", 2, "optativa", ["optativas"], null, { nota: "Su currículo lo concreta cada administración educativa." , corto: "2.ª Lengua Extranjera II" }),
  ];

  // En General y en cada vía se pueden cursar también otras materias de modalidad que ofrezca el centro.
  const NOTAS_MODALIDAD = {
    general: "Además de estas materias, el centro puede ofrecer otras materias de modalidad.",
    "artes-plasticas": "La vía de Artes se elige en el centro; no todos ofrecen las dos.",
    "artes-musica": "La vía de Artes se elige en el centro; no todos ofrecen las dos.",
    optativas: "Cada comunidad y cada centro deciden qué optativas ofrecen. Puedes añadir las tuyas.",
  };

  return { MODALIDADES, ASIGNATURAS, NOTAS_MODALIDAD };
})();
