/*
 * Ayudas para escribir matemáticas en los temas sin librerías externas.
 * Se usan desde los archivos de js/contenidos/ con:
 *   const { fr, rt, per, sol, c, resuelto, recta, ruffini } = window.Ayudas;
 *
 *   fr(a, b)               fracción a/b
 *   rt(x, n)               raíz n-ésima de x (sin n, raíz cuadrada)
 *   per(x)                 cifras del periodo de un decimal periódico
 *   sol(html)              solución desplegable de un ejercicio
 *   c(html)                línea de cálculo dentro de un paso
 *   resuelto(enunc, pasos) problema resuelto con pasos Primero, Segundo…
 *   recta({...})           recta real con intervalos dibujados
 *   ruffini(coefs, raices) tabla de la regla de Ruffini, encadenando raíces
 *   sis(ec1, ec2, …)       sistema de ecuaciones con llave
 *   mat(filas, barra)      matriz (ampliada si barra es true)
 *   fl(texto)              flecha con la operación escrita encima
 *   suma(a, b, r, op)      dos ecuaciones sumadas o restadas en columna
 *   plano({...})           plano cartesiano con rectas, curvas, segmentos, circunferencias,
 *                          regiones, puntos y textos
 */
window.Ayudas = (function () {
  const num = (v) => (v < 0 ? "−" + -v : String(v));
  const fr = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
  const rt = (x, n) => `<span class="rt">${n ? `<i>${n}</i>` : ""}√<span>${x}</span></span>`;
  const per = (x) => `<span class="per">${x}</span>`;
  const sol = (html) => `<details class="sol"><summary>Ver solución</summary><div>${html}</div></details>`;
  const c = (html) => `<span class="calc">${html}</span>`;
  const ORD = ["Primero", "Segundo", "Tercero", "Cuarto", "Quinto"];
  const resuelto = (enunciado, pasos) =>
    `<div class="ejemplo resuelto"><p class="ej-t">Resuelto</p><p class="ej-q">${enunciado}</p><ol class="pasos">${pasos
      .map((p, i) => `<li><strong>${ORD[i]}.</strong> ${p}</li>`)
      .join("")}</ol></div>`;

  // Recta real. segs: [[a, b, aCerrado, bCerrado], ...]; a o b pueden ser ±Infinity.
  // ticks opcional: [{ v, t }] para poner etiquetas propias.
  function recta(o) {
    const W = 300;
    const L = 14;
    const R = W - 14;
    const y = 16;
    const X = (v) =>
      v === -Infinity ? L : v === Infinity ? R : L + 14 + ((v - o.min) / (o.max - o.min)) * (R - L - 28);
    const ticks = o.ticks || Array.from({ length: o.max - o.min + 1 }, (_, i) => ({ v: o.min + i, t: num(o.min + i) }));
    let s = `<svg class="recta" viewBox="0 0 ${W} 40" role="img" aria-label="${o.label}">`;
    s += `<line class="ax" x1="${L}" y1="${y}" x2="${R}" y2="${y}"/>`;
    ticks.forEach((k) => {
      const x = X(k.v);
      s += `<line class="tk" x1="${x}" y1="${y - 4}" x2="${x}" y2="${y + 4}"/><text x="${x}" y="${y + 19}">${k.t}</text>`;
    });
    (o.segs || []).forEach(([a, b, ca, cb]) => {
      const xa = X(a);
      const xb = X(b);
      if (a !== b) s += `<line class="seg" x1="${xa}" y1="${y}" x2="${xb}" y2="${y}"/>`;
      s += a === -Infinity ? `<path class="arr" d="M${xa} ${y} l9 -5 v10 z"/>` : `<circle class="${ca ? "on" : "off"}" cx="${xa}" cy="${y}" r="4.5"/>`;
      if (a !== b) s += b === Infinity ? `<path class="arr" d="M${xb} ${y} l-9 -5 v10 z"/>` : `<circle class="${cb ? "on" : "off"}" cx="${xb}" cy="${y}" r="4.5"/>`;
    });
    return s + "</svg>";
  }

  // Regla de Ruffini. coefs: coeficientes del dividendo (con 0 en los huecos).
  // raices: valores de a por los que se divide, uno tras otro (x − a).
  function ruffini(coefs, raices) {
    const n = coefs.length;
    const cell = (v, cls) => `<td${cls ? ` class="${cls}"` : ""}>${v === null ? "" : num(v)}</td>`;
    let rows = `<tr><td class="rf-a"></td>${coefs.map((v) => cell(v)).join("")}</tr>`;
    let cur = coefs.slice();
    raices.forEach((a) => {
      const res = [cur[0]];
      const prod = [null];
      for (let i = 1; i < cur.length; i++) {
        const p = a * res[i - 1];
        prod.push(p);
        res.push(cur[i] + p);
      }
      const pad = "<td></td>".repeat(n - cur.length);
      rows += `<tr><td class="rf-a">${num(a)}</td>${prod.map((v) => cell(v)).join("")}${pad}</tr>`;
      rows += `<tr class="rf-res"><td class="rf-a"></td>${res
        .map((v, i) => cell(v, i === res.length - 1 ? "rf-resto" : ""))
        .join("")}${pad}</tr>`;
      cur = res.slice(0, -1);
    });
    return `<div class="tabla"><table class="ruffini" aria-label="Regla de Ruffini">${rows}</table></div>`;
  }

  // Sistema de ecuaciones con llave: sis("x + y = 3", "x − y = 1").
  const sis = (...eqs) =>
    `<span class="sis" style="--n:${eqs.length}"><span class="sis-ll" aria-hidden="true">{</span><span class="sis-eq">${eqs
      .map((e) => `<span>${e}</span>`)
      .join("")}</span></span>`;

  // Matriz ampliada: mat([[1, 2, 3], [4, 5, 6]]). La última columna va separada por una raya.
  // Con barra = false es una matriz normal.
  const mat = (filas, barra = true) =>
    `<span class="mat"><table>${filas
      .map(
        (f) =>
          `<tr>${f
            .map((v, i) => `<td${barra && i === f.length - 1 ? ' class="mt-b"' : ""}>${typeof v === "number" ? num(v) : v}</td>`)
            .join("")}</tr>`
      )
      .join("")}</table></span>`;

  // Flecha con lo que se hace escrito encima: fl("E<sub>2</sub> = …") o fl(["…", "…"]).
  const fl = (t) =>
    `<span class="fl"><span class="fl-t">${[].concat(t || []).map((x) => `<small>${x}</small>`).join("")}</span><span class="fl-a"></span></span>`;

  // Suma (o resta) de dos ecuaciones colocadas una encima de otra.
  const suma = (a, b, r, op = "+") =>
    `<span class="suma"><span>${a}</span><span><i>${op}</i>${b}</span><span>${r}</span></span>`;

  // Plano cartesiano con rectas, regiones y puntos.
  //   x, y: [mín, máx]; u: píxeles por unidad; et: cada cuánto se numeran los ejes.
  //   rectas: [{ a, b, c, k, d, t }] → recta a·x + b·y = c, color k (1, 2 o 3), d = discontinua, t = leyenda.
  //   zonas: [{ des: [[a, b, c, "<=" | ">="], …], k }] → región que cumple todas las desigualdades.
  //   puntos: [{ x, y, t, o }] → o = punto hueco (valor que no se alcanza).
  //   curvas: [{ f, k, d, t, dom: [a, b] }] → gráfica de y = f(x); se corta donde f no existe o se dispara.
  //   segs: [{ p: [x, y], q: [x, y], k, d, f }] → segmentos; f = con punta de flecha en q (vectores).
  //   circs: [{ cx, cy, r, k, d }] → circunferencias.
  //   textos: [{ x, y, t }] → etiquetas en coordenadas del plano.
  //   sinEjes: true → sin cuadrícula ni ejes (para figuras geométricas).
  function plano(o) {
    const [x0, x1] = o.x;
    const [y0, y1] = o.y;
    const u = o.u || 24;
    const et = o.et || 1;
    const W = (x1 - x0) * u;
    const H = (y1 - y0) * u;
    const X = (v) => +((v - x0) * u).toFixed(1);
    const Y = (v) => +((y1 - v) * u).toFixed(1);
    const EPS = 1e-9;

    const corta = (poli, [a, b, c, op]) => {
      const f = ([x, y]) => (op === "<=" ? a * x + b * y - c : c - a * x - b * y);
      const out = [];
      poli.forEach((P, i) => {
        const Q = poli[(i + 1) % poli.length];
        const fp = f(P);
        const fq = f(Q);
        if (fp <= EPS) out.push(P);
        if ((fp < -EPS && fq > EPS) || (fp > EPS && fq < -EPS)) {
          const t = fp / (fp - fq);
          out.push([P[0] + t * (Q[0] - P[0]), P[1] + t * (Q[1] - P[1])]);
        }
      });
      return out;
    };

    let s = `<svg viewBox="-6 -6 ${W + 12} ${H + 12}" role="img" aria-label="${o.label || "Plano cartesiano"}">`;
    if (!o.sinEjes) {
      for (let v = Math.ceil(x0); v <= x1; v++) s += `<line class="gr" x1="${X(v)}" y1="0" x2="${X(v)}" y2="${H}"/>`;
      for (let v = Math.ceil(y0); v <= y1; v++) s += `<line class="gr" x1="0" y1="${Y(v)}" x2="${W}" y2="${Y(v)}"/>`;
    }

    (o.zonas || []).forEach((z) => {
      let poli = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
      z.des.forEach((d) => (poli = corta(poli, d)));
      if (poli.length > 2) s += `<polygon class="z${z.k || 1}" points="${poli.map(([x, y]) => `${X(x)},${Y(y)}`).join(" ")}"/>`;
    });

    if (!o.sinEjes && y0 <= 0 && y1 >= 0) s += `<line class="ax" x1="0" y1="${Y(0)}" x2="${W}" y2="${Y(0)}"/><text class="eje" x="${W - 4}" y="${Y(0) - 6}">X</text>`;
    if (!o.sinEjes && x0 <= 0 && x1 >= 0) s += `<line class="ax" x1="${X(0)}" y1="0" x2="${X(0)}" y2="${H}"/><text class="eje" x="${X(0) + 10}" y="10">Y</text>`;
    if (!o.sinEjes) for (let v = Math.ceil(x0 / et) * et; v < x1; v += et)
      if (v !== 0 && v > x0) s += `<text x="${X(v)}" y="${Y(0) + 13}">${num(v)}</text>`;
    if (!o.sinEjes) for (let v = Math.ceil(y0 / et) * et; v < y1; v += et)
      if (v !== 0 && v > y0) s += `<text x="${X(0) - 8}" y="${Y(v) + 4}">${num(v)}</text>`;

    (o.rectas || []).forEach((r) => {
      const pts = [];
      const dentro = ([x, y]) => x >= x0 - EPS && x <= x1 + EPS && y >= y0 - EPS && y <= y1 + EPS;
      if (r.b !== 0) [x0, x1].forEach((x) => pts.push([x, (r.c - r.a * x) / r.b]));
      if (r.a !== 0) [y0, y1].forEach((y) => pts.push([(r.c - r.b * y) / r.a, y]));
      const ok = pts.filter(dentro).sort((p, q) => p[0] - q[0] || p[1] - q[1]);
      if (ok.length < 2) return;
      const [p, q] = [ok[0], ok[ok.length - 1]];
      s += `<line class="k${r.k || 1}${r.d ? " dash" : ""}" x1="${X(p[0])}" y1="${Y(p[1])}" x2="${X(q[0])}" y2="${Y(q[1])}"/>`;
    });

    (o.curvas || []).forEach((cv) => {
      const [a, b] = cv.dom || [x0, x1];
      const n = cv.n || 240;
      const tramos = [];
      let cur = [];
      for (let i = 0; i <= n; i++) {
        const x = a + ((b - a) * i) / n;
        const y = cv.f(x);
        if (!isFinite(y) || y < y0 - (y1 - y0) || y > y1 + (y1 - y0)) {
          if (cur.length > 1) tramos.push(cur);
          cur = [];
          continue;
        }
        cur.push(`${X(x)},${Y(Math.max(y0 - 1, Math.min(y1 + 1, y)))}`);
      }
      if (cur.length > 1) tramos.push(cur);
      tramos.forEach((t) => (s += `<polyline class="cv k${cv.k || 1}${cv.d ? " dash" : ""}" points="${t.join(" ")}"/>`));
    });
    (o.circs || []).forEach((ci) => {
      s += `<circle class="circ k${ci.k || 1}${ci.d ? " dash" : ""}" cx="${X(ci.cx)}" cy="${Y(ci.cy)}" r="${+(ci.r * u).toFixed(1)}"/>`;
    });
    (o.segs || []).forEach((sg) => {
      s += `<line class="k${sg.k || 1}${sg.d ? " dash" : ""}" x1="${X(sg.p[0])}" y1="${Y(sg.p[1])}" x2="${X(sg.q[0])}" y2="${Y(sg.q[1])}"/>`;
      if (sg.f) {
        const [qx, qy] = [X(sg.q[0]), Y(sg.q[1])];
        const ang = Math.atan2(qy - Y(sg.p[1]), qx - X(sg.p[0]));
        const pt = (a, r) => `${+(qx - r * Math.cos(a)).toFixed(1)},${+(qy - r * Math.sin(a)).toFixed(1)}`;
        s += `<polygon class="ah k${sg.k || 1}" points="${qx},${qy} ${pt(ang - 0.4, 11)} ${pt(ang + 0.4, 11)}"/>`;
      }
    });
    (o.textos || []).forEach((t) => {
      s += `<text class="pt-t tx" x="${X(t.x)}" y="${Y(t.y)}">${t.t}</text>`;
    });

    (o.puntos || []).forEach((p) => {
      s += `<circle class="pt${p.o ? " o" : ""}" cx="${X(p.x)}" cy="${Y(p.y)}" r="${p.r || 4}"/>`;
      if (p.t) s += `<text class="pt-t" x="${X(p.x) + 6}" y="${Y(p.y) - 7}">${p.t}</text>`;
    });
    s += "</svg>";

    const ley = (o.rectas || [])
      .concat(o.curvas || [])
      .filter((r) => r.t)
      .map((r) => `<span class="ley k${r.k || 1}${r.d ? " dash" : ""}">${r.t}</span>`)
      .join("");
    return `<figure class="figura plano"${o.ancho ? ` style="--w:${o.ancho}px"` : ""}>${s}${ley || o.pie ? `<figcaption>${ley}${o.pie ? `<span>${o.pie}</span>` : ""}</figcaption>` : ""}</figure>`;
  }

  return { num, fr, rt, per, sol, c, resuelto, recta, ruffini, sis, mat, fl, suma, plano };
})();
