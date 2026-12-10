/*
 * Comunidades autónomas y su concreción del currículo de Bachillerato.
 *
 * El Real Decreto 243/2022 fija las enseñanzas mínimas estatales. Cada
 * comunidad publica después su propio decreto, que puede ampliar o concretar
 * saberes, añadir materias propias y decidir qué optativas se ofrecen.
 *
 * Todo lo autonómico está vacío a propósito: no se ha comprobado aún. Para
 * personalizar una comunidad, rellena sus campos con datos de su boletín oficial:
 *
 *   normativa     nombre del decreto u orden autonómica, tal y como se publicó
 *   enlace        URL oficial del currículo de la comunidad
 *   ampliaciones  { idAsignatura: [ { bloque: "A", texto: "..." }, ... ] }
 *                 contenidos que la comunidad añade o concreta en cada bloque
 *   optativas     [ { nombre, curso: 1 | 2, nota } ] optativas propias de la comunidad
 *   cooficial     lengua cooficial, si la hay (ya rellenado)
 *
 * Ejemplo (inventado, solo para mostrar el formato):
 *   ampliaciones: { "historia-espana": [{ bloque: "A", texto: "Historia de la comunidad en ..." }] }
 */
window.CCAA = [
  { id: "andalucia", nombre: "Andalucía" },
  { id: "aragon", nombre: "Aragón" },
  { id: "asturias", nombre: "Principado de Asturias" },
  { id: "baleares", nombre: "Illes Balears", cooficial: "catalán" },
  { id: "canarias", nombre: "Canarias" },
  { id: "cantabria", nombre: "Cantabria" },
  { id: "castilla-leon", nombre: "Castilla y León" },
  { id: "castilla-la-mancha", nombre: "Castilla-La Mancha" },
  { id: "cataluna", nombre: "Cataluña", cooficial: "catalán" },
  { id: "valenciana", nombre: "Comunitat Valenciana", cooficial: "valenciano" },
  { id: "extremadura", nombre: "Extremadura" },
  { id: "galicia", nombre: "Galicia", cooficial: "gallego" },
  { id: "madrid", nombre: "Comunidad de Madrid" },
  { id: "murcia", nombre: "Región de Murcia" },
  { id: "navarra", nombre: "Comunidad Foral de Navarra", cooficial: "euskera (en la zona vascófona)" },
  { id: "pais-vasco", nombre: "País Vasco", cooficial: "euskera" },
  { id: "la-rioja", nombre: "La Rioja" },
  { id: "ceuta", nombre: "Ceuta", ministerio: true },
  { id: "melilla", nombre: "Melilla", ministerio: true },
].map((c) =>
  Object.assign({ cooficial: null, ministerio: false, normativa: null, enlace: null, ampliaciones: {}, optativas: [] }, c)
);
