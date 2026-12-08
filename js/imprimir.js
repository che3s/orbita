/*
 * Pinta uno o varios temas en imprimir.html para convertirlos en PDF.
 *   ?m=<materia>&t=<tema>  → un tema
 *   ?m=<materia>&c=<curso> → todos los temas publicados de ese curso, con portada e índice
 *
 * Las soluciones desplegables de los ejercicios no sirven en papel: se quitan de
 * su sitio y se reúnen al final de cada tema, numeradas igual que los ejercicios.
 */
(function () {
  const DATA = window.PORTAL;
  const doc = document.getElementById("doc");
  const q = new URLSearchParams(location.search);
  const m = DATA.materias.find((x) => x.id === q.get("m"));
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const cursoNombre = (c) => (c === 1 ? "1º de Bachillerato" : "2º de Bachillerato");

  if (!m) {
    doc.textContent = "Falta la materia (?m=…).";
    return;
  }

  // El color de la asignatura, oscurecido para que se lea sobre papel blanco.
  function oscuro(hex, k) {
    const n = parseInt(hex.slice(1), 16);
    const f = (v) => Math.round(v * k);
    return `rgb(${f(n >> 16)}, ${f((n >> 8) & 255)}, ${f(n & 255)})`;
  }
  document.documentElement.style.setProperty("--c", oscuro(m.color, 0.62));
  document.documentElement.style.setProperty("--c-suave", m.color);

  const numero = (t) => m.temas.filter((x) => x.curso === t.curso).indexOf(t) + 1;

  function tema(t, suelto) {
    const sec = document.createElement("section");
    sec.className = "tema" + (suelto ? "" : " nueva-pagina");
    sec.innerHTML = `
      <header class="tema-cab">
        <p class="tema-meta">${esc(m.nombre)} · ${cursoNombre(t.curso)} · Tema ${numero(t)}</p>
        <h1>${esc(t.titulo)}</h1>
        <p class="tema-resumen">${esc(t.resumen)}</p>
      </header>
      <div class="prose">${t.contenido}</div>`;

    // Soluciones al final.
    const sols = [];
    sec.querySelectorAll("details.sol").forEach((d) => {
      const li = d.closest("li");
      const ol = li && li.parentElement;
      let n = null;
      if (ol && ol.tagName === "OL") n = (Number(ol.getAttribute("start")) || 1) + [...ol.children].indexOf(li);
      sols.push({ n, html: d.querySelector(":scope > div").innerHTML });
      d.remove();
    });
    if (sols.length) {
      const s = document.createElement("div");
      s.className = "prose soluciones";
      s.innerHTML = `<h2>Soluciones</h2>
        <p class="sol-nota">Intenta cada ejercicio antes de mirar su solución.</p>
        <ol>${sols.map((x) => `<li${x.n ? ` value="${x.n}"` : ""}>${x.html}</li>`).join("")}</ol>`;
      sec.appendChild(s);
    }
    return sec;
  }

  const fecha = new Date().toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" });
  let titulo;

  if (q.get("t")) {
    const t = m.temas.find((x) => x.id === q.get("t"));
    if (!t || !t.contenido) {
      doc.textContent = "Ese tema no existe o aún no tiene contenido.";
      return;
    }
    titulo = `${m.nombre} · ${t.titulo}`;
    doc.appendChild(tema(t, true));
  } else {
    const c = Number(q.get("c"));
    const temas = m.temas.filter((x) => x.curso === c && x.contenido);
    if (!temas.length) {
      doc.textContent = "Ese curso aún no tiene temas publicados.";
      return;
    }
    titulo = `${m.nombre} · ${cursoNombre(c)}`;
    const portada = document.createElement("section");
    portada.className = "portada";
    portada.innerHTML = `
      <p class="portada-marca">Órbita · Apuntes de Bachillerato</p>
      <h1>${esc(m.nombre)}</h1>
      <p class="portada-curso">${cursoNombre(c)}</p>
      <ol class="portada-indice">
        ${temas.map((t) => `<li value="${numero(t)}"><strong>${esc(t.titulo)}</strong><span>${esc(t.resumen)}</span></li>`).join("")}
      </ol>
      <p class="portada-fecha">Versión del ${fecha}. ${temas.length < m.temas.filter((x) => x.curso === c).length ? "Los temas que faltan se irán añadiendo." : ""}</p>`;
    doc.appendChild(portada);
    temas.forEach((t) => doc.appendChild(tema(t, false)));
  }

  document.title = `${titulo} | Órbita`;
  // Texto del pie de página (lo usa @page en imprimir.css).
  const pie = document.createElement("style");
  pie.textContent = `@page { @bottom-left { content: ${JSON.stringify(`Órbita · ${titulo}`)}; } }`;
  document.head.appendChild(pie);
  document.documentElement.dataset.listo = "1";
})();
