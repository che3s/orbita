/*
 * Matemáticas, 1º de Bachillerato, tema 5: Geometría analítica en el plano.
 * Las ayudas para escribir fórmulas están en js/contenidos/ayudas.js.
 */
(function () {
  const materia = window.PORTAL.materias.find((m) => m.id === "matematicas");
  const tema = materia && materia.temas.find((t) => t.id === "geometria-plana");
  if (!tema) return;

  const { fr, rt, sol, c, resuelto, sis, plano } = window.Ayudas;
  const E = "&emsp;&emsp;";
  const v = (x) => `<span style="text-decoration:overline">${x}</span>`;
  const mod = (x) => `|${x}|`;

  const figVector = plano({
    x: [-1, 6], y: [-1, 7], u: 32, ancho: 240,
    label: "Vector de A(1, 2) a B(4, 6): avanza 3 en horizontal y 4 en vertical",
    segs: [{ p: [1, 2], q: [4, 2], k: 3, d: true }, { p: [4, 2], q: [4, 6], k: 3, d: true }, { p: [1, 2], q: [4, 6], k: 1, f: true }],
    puntos: [{ x: 1, y: 2, t: "A" }, { x: 4, y: 6, t: "B" }],
    textos: [{ x: 2.2, y: 1.45, t: "3" }, { x: 4.2, y: 3.9, t: "4" }],
    pie: `Componentes de ${v("AB")}: (3, 4). Módulo: 5.`,
  });

  const figSuma = plano({
    x: [-1, 6], y: [-1, 5], u: 32, ancho: 240,
    label: "Suma de vectores por la regla del paralelogramo: u = (4, 1), v = (1, 3), u + v = (5, 4)",
    segs: [
      { p: [0, 0], q: [4, 1], k: 1, f: true }, { p: [0, 0], q: [1, 3], k: 2, f: true },
      { p: [4, 1], q: [5, 4], k: 4, d: true }, { p: [1, 3], q: [5, 4], k: 4, d: true }, { p: [0, 0], q: [5, 4], k: 3, f: true },
    ],
    textos: [{ x: 2.3, y: 0.15, t: "u" }, { x: 0.05, y: 1.9, t: "v" }, { x: 2.9, y: 2.75, t: "u + v" }],
  });

  const figRecta = plano({
    x: [-2, 8], y: [-1, 5], u: 28, ancho: 300,
    label: "Recta x + 3y − 7 = 0 que pasa por A(1, 2) con vector director (3, −1) y vector normal (1, 3)",
    rectas: [{ a: 1, b: 3, c: 7, k: 2, t: "x + 3y − 7 = 0" }],
    segs: [{ p: [1, 2], q: [4, 1], k: 1, f: true }, { p: [1, 2], q: [2, 5], k: 3, f: true }],
    puntos: [{ x: 1, y: 2, t: "A" }],
    textos: [{ x: 3.1, y: 1.85, t: "d = (3, −1)" }, { x: 2.15, y: 4.4, t: "n = (1, 3)" }],
  });

  const figDist = plano({
    x: [-2, 5], y: [-3, 3], u: 30, ancho: 260,
    label: "Distancia del punto P(3, 1) a la recta 3x + 4y − 3 = 0: el segmento perpendicular mide 2",
    rectas: [{ a: 3, b: 4, c: 3, k: 2, t: "3x + 4y − 3 = 0" }],
    segs: [{ p: [3, 1], q: [1.8, -0.6], k: 1, d: true }],
    puntos: [{ x: 3, y: 1, t: "P" }, { x: 1.8, y: -0.6, t: "Q" }],
    textos: [{ x: 2.6, y: -0.2, t: "d = 2" }],
  });

  const conica = (titulo, o) => plano(Object.assign({ u: 18, ancho: 200, pie: titulo }, o));
  const cir = conica("Circunferencia: (x − 2)² + (y + 1)² = 9", {
    x: [-3, 7], y: [-5.5, 3.5], et: 2, label: "Circunferencia de centro (2, −1) y radio 3",
    circs: [{ cx: 2, cy: -1, r: 3, k: 1 }], puntos: [{ x: 2, y: -1, t: "C" }], segs: [{ p: [2, -1], q: [5, -1], k: 4 }],
  });
  const eli = conica(`Elipse: ${fr("x²", "25")} + ${fr("y²", "9")} = 1`, {
    x: [-6.5, 6.5], y: [-4.5, 4.5], et: 2, label: "Elipse de semiejes 5 y 3 con focos en (−4, 0) y (4, 0)",
    curvas: [{ f: (x) => 3 * Math.sqrt(Math.max(0, 1 - (x * x) / 25)), dom: [-5, 5], k: 1 }, { f: (x) => -3 * Math.sqrt(Math.max(0, 1 - (x * x) / 25)), dom: [-5, 5], k: 1 }],
    puntos: [{ x: -4, y: 0, t: "F′" }, { x: 4, y: 0, t: "F" }],
  });
  const h = (s) => (x) => (s * 3 * Math.sqrt(x * x - 16)) / 4;
  const hip = conica(`Hipérbola: ${fr("x²", "16")} − ${fr("y²", "9")} = 1`, {
    x: [-8, 8], y: [-5, 5], et: 2, label: "Hipérbola de semiejes 4 y 3 con focos en (−5, 0) y (5, 0) y asíntotas y = ±3x/4",
    curvas: [{ f: h(1), dom: [4, 8], k: 1 }, { f: h(-1), dom: [4, 8], k: 1 }, { f: h(1), dom: [-8, -4], k: 1 }, { f: h(-1), dom: [-8, -4], k: 1 }],
    rectas: [{ a: 3, b: -4, c: 0, k: 4, d: true }, { a: 3, b: 4, c: 0, k: 4, d: true }],
    puntos: [{ x: -5, y: 0, t: "F′" }, { x: 5, y: 0, t: "F" }],
  });
  const par = conica("Parábola: y² = 8x", {
    x: [-3, 6], y: [-4.5, 4.5], et: 2, label: "Parábola y² = 8x con foco (2, 0) y directriz x = −2",
    curvas: [{ f: (x) => Math.sqrt(8 * Math.max(0, x)), dom: [0, 6], k: 1 }, { f: (x) => -Math.sqrt(8 * Math.max(0, x)), dom: [0, 6], k: 1 }],
    rectas: [{ a: 1, b: 0, c: -2, k: 3, d: true }],
    puntos: [{ x: 2, y: 0, t: "F" }],
  });

  tema.contenido = `
<p>La geometría analítica traduce la geometría al álgebra: los puntos se convierten en pares de números, las rectas en ecuaciones y las preguntas geométricas («¿son paralelas?», «¿a qué distancia está?») en cuentas. En este tema trabajamos con vectores, escribimos la recta de todas las formas posibles, calculamos ángulos y distancias y terminamos con las cónicas: circunferencia, elipse, hipérbola y parábola.</p>

<h2>Vectores en el plano</h2>
<p>Un <strong>vector fijo</strong> ${v("AB")} es un segmento orientado: tiene un <strong>origen</strong> A y un <strong>extremo</strong> B. Se caracteriza por tres cosas:</p>
<ul>
  <li>su <strong>módulo</strong>, que es su longitud;</li>
  <li>su <strong>dirección</strong>, que es la de la recta que lo contiene;</li>
  <li>su <strong>sentido</strong>, de A hacia B.</li>
</ul>
<p>Dos vectores con el mismo módulo, dirección y sentido representan el mismo desplazamiento aunque estén en sitios distintos: se dice que son <strong>equipolentes</strong> y se tratan como un único <strong>vector libre</strong>, que se escribe con una letra: u, v, w…</p>
${figVector}
<p>Las <strong>componentes</strong> de un vector son lo que avanza en horizontal y en vertical. Se calculan restando las coordenadas del extremo menos las del origen, y el módulo sale del teorema de Pitágoras:</p>
<div class="formula">A(a<sub>1</sub>, a<sub>2</sub>), B(b<sub>1</sub>, b<sub>2</sub>) → ${v("AB")} = (b<sub>1</sub> − a<sub>1</sub>, b<sub>2</sub> − a<sub>2</sub>)${E}${mod("u")} = ${rt("u<sub>1</sub>² + u<sub>2</sub>²")}</div>
<div class="ejemplo">
  <p class="ej-t">Ejemplo</p>
  <p>Con A(1, 2) y B(4, 6): ${v("AB")} = (4 − 1, 6 − 2) = (3, 4) y ${mod(v("AB"))} = ${rt("9 + 16")} = 5.</p>
</div>

<h3>Operaciones con vectores</h3>
<p>Con componentes, las operaciones se hacen coordenada a coordenada:</p>
<div class="formula">u + v = (u<sub>1</sub> + v<sub>1</sub>, u<sub>2</sub> + v<sub>2</sub>)${E}k · u = (k u<sub>1</sub>, k u<sub>2</sub>)</div>
${figSuma}
<ul>
  <li>Gráficamente, la suma se obtiene poniendo un vector a continuación del otro, o con la <strong>regla del paralelogramo</strong>.</li>
  <li>Multiplicar por un número k cambia el módulo (lo multiplica por |k|) y, si k es negativo, también el sentido. La dirección no cambia.</li>
  <li>Dos vectores son <strong>paralelos</strong> (tienen la misma dirección) cuando uno es múltiplo del otro, es decir, cuando sus componentes son proporcionales: ${fr("u<sub>1</sub>", "v<sub>1</sub>")} = ${fr("u<sub>2</sub>", "v<sub>2</sub>")}.</li>
  <li>Un vector de módulo 1 se llama <strong>unitario</strong>. Para obtener uno con la dirección de u, se divide u entre su módulo.</li>
</ul>
<p>Si dos vectores u y v no son paralelos, cualquier otro vector del plano se puede escribir como <strong>combinación lineal</strong> de ellos: w = a · u + b · v. Por eso se dice que forman una <strong>base</strong>. La base más usada es la canónica, i = (1, 0) y j = (0, 1): el vector (3, 4) es 3i + 4j.</p>
${resuelto(`Escribe w = (7, 0) como combinación lineal de u = (1, 2) y v = (3, −1).`, [
  `Se plantea w = a · u + b · v componente a componente.
   ${c(`(7, 0) = a(1, 2) + b(3, −1) → ${sis("a + 3b = 7", "2a − b = 0")}`)}`,
  `Se resuelve el sistema: de la segunda, b = 2a.
   ${c(`a + 6a = 7 → a = 1, b = 2`)}
   Así, w = u + 2v. Comprobación: (1, 2) + (6, −2) = (7, 0) ✓.`,
])}

<h3>Producto escalar</h3>
<p>El <strong>producto escalar</strong> de dos vectores es un número. Tiene dos expresiones equivalentes: una geométrica, con el ángulo θ que forman, y otra con las componentes.</p>
<div class="formula">u · v = ${mod("u")} · ${mod("v")} · cos θ${E}u · v = u<sub>1</sub>v<sub>1</sub> + u<sub>2</sub>v<sub>2</sub></div>
<p>Igualando las dos se despeja el ángulo, y se ve enseguida cuándo dos vectores son perpendiculares (cos 90° = 0):</p>
<div class="formula">cos θ = ${fr("u<sub>1</sub>v<sub>1</sub> + u<sub>2</sub>v<sub>2</sub>", `${mod("u")} · ${mod("v")}`)}${E}u ⊥ v ⟺ u · v = 0</div>
<div class="ejemplo">
  <p class="ej-t">Ejemplo</p>
  <p>u = (2, 1) y v = (1, 3): u · v = 2 + 3 = 5; ${mod("u")} = ${rt("5")}, ${mod("v")} = ${rt("10")}.</p>
  <p>cos θ = ${fr("5", rt("50"))} = ${fr(rt("2"), "2")} → θ = 45°.</p>
</div>
<aside class="nota">Para encontrar un vector perpendicular a (a, b) basta intercambiar las componentes y cambiar un signo: (−b, a) o (b, −a). Su producto escalar es −ab + ba = 0.</aside>
<p>Además, u · u = ${mod("u")}², y el signo del producto escalar dice cómo es el ángulo: positivo si es agudo, negativo si es obtuso y cero si es recto.</p>
<ol>
  <li>Dados A(−1, 3), B(2, −1) y u = (2, −3), calcula ${v("AB")}, su módulo, ${v("AB")} + 2u y el ángulo entre ${v("AB")} y u.
    ${sol(`${v("AB")} = (3, −4), módulo 5. ${v("AB")} + 2u = (7, −10). ${v("AB")} · u = 6 + 12 = 18; cos θ = ${fr("18", `5${rt("13")}`)} ≈ 0,9985 → θ ≈ 3,2°.`)}</li>
  <li>Halla m para que u = (m, 4) y v = (3, −2) sean perpendiculares. ¿Y para que sean paralelos?
    ${sol(`Perpendiculares: 3m − 8 = 0 → m = ${fr("8", "3")}. Paralelos: ${fr("m", "3")} = ${fr("4", "−2")} → m = −6.`)}</li>
  <li>Halla un vector unitario con la misma dirección y sentido que (5, −12).
    ${sol(`Su módulo es ${rt("25 + 144")} = 13. Unitario: (${fr("5", "13")}, −${fr("12", "13")}).`)}</li>
</ol>

<h2>Puntos y vectores</h2>
<p>Con vectores se resuelven muchos problemas con puntos.</p>
<ul>
  <li><strong>Punto medio</strong> del segmento AB: la media de las coordenadas.</li>
  <li><strong>Simétrico</strong> de P respecto de M: el punto P′ que hace que M sea el punto medio de PP′, es decir, P′ = 2M − P.</li>
  <li>Tres puntos A, B y C están <strong>alineados</strong> si ${v("AB")} y ${v("AC")} son paralelos.</li>
</ul>
<div class="formula">M = (${fr("a<sub>1</sub> + b<sub>1</sub>", "2")}, ${fr("a<sub>2</sub> + b<sub>2</sub>", "2")})${E}d(A, B) = ${mod(v("AB"))} = ${rt("(b<sub>1</sub> − a<sub>1</sub>)² + (b<sub>2</sub> − a<sub>2</sub>)²")}</div>
<div class="ejemplo">
  <p class="ej-t">Ejemplo</p>
  <p>Punto medio de A(1, 2) y B(5, −4): M = (3, −1). Simétrico de P(2, 3) respecto de M(4, 1): P′ = (8 − 2, 2 − 3) = (6, −1).</p>
  <p>¿Están alineados A(1, 1), B(3, 4) y C(7, 10)? ${v("AB")} = (2, 3) y ${v("AC")} = (6, 9) = 3 · (2, 3): sí.</p>
</div>
<p>Los vectores también describen <strong>movimientos</strong>: un objeto que sale de P y se desplaza cada segundo según el vector v está, en el instante t, en el punto P + t · v. Esta idea es la base de las ecuaciones de la recta.</p>
<ol start="4">
  <li>Divide el segmento de extremos A(−2, 1) y B(7, 4) en tres partes iguales.
    ${sol(`${v("AB")} = (9, 3); un tercio es (3, 1). Los puntos son A + (3, 1) = (1, 2) y A + 2 · (3, 1) = (4, 3).`)}</li>
  <li>Tres vértices consecutivos de un paralelogramo son A(1, 1), B(4, 2) y C(5, 5). Halla el cuarto vértice D.
    ${sol(`En un paralelogramo ABCD, ${v("AD")} = ${v("BC")} = (1, 3). D = A + (1, 3) = (2, 4).`)}</li>
</ol>

<h2>Ecuaciones de la recta</h2>
<p>Una recta queda determinada por un <strong>punto</strong> A(a<sub>1</sub>, a<sub>2</sub>) y un <strong>vector director</strong> d = (d<sub>1</sub>, d<sub>2</sub>), que marca su dirección. Un punto P(x, y) está en la recta si se llega a él desde A avanzando un múltiplo de d. A partir de esa idea salen todas las formas de escribir la ecuación.</p>
${figRecta}
<div class="tabla"><table>
  <tr><th>Ecuación</th><th>Forma</th><th>Para qué sirve</th></tr>
  <tr><td>Vectorial</td><td>(x, y) = (a<sub>1</sub>, a<sub>2</sub>) + t(d<sub>1</sub>, d<sub>2</sub>)</td><td>Es la idea de partida</td></tr>
  <tr><td>Paramétricas</td><td>${sis("x = a<sub>1</sub> + t d<sub>1</sub>", "y = a<sub>2</sub> + t d<sub>2</sub>")}</td><td>Dar puntos de la recta (cada t es un punto)</td></tr>
  <tr><td>Continua</td><td>${fr("x − a<sub>1</sub>", "d<sub>1</sub>")} = ${fr("y − a<sub>2</sub>", "d<sub>2</sub>")}</td><td>Paso intermedio para llegar a la general</td></tr>
  <tr><td>General o implícita</td><td>Ax + By + C = 0</td><td>Distancias, posiciones relativas. Vector normal (A, B), director (−B, A)</td></tr>
  <tr><td>Explícita</td><td>y = mx + n</td><td>Representar. m es la pendiente y n la ordenada en el origen</td></tr>
  <tr><td>Punto-pendiente</td><td>y − a<sub>2</sub> = m(x − a<sub>1</sub>)</td><td>Escribir la recta conociendo un punto y la pendiente</td></tr>
</table></div>
<p>La <strong>pendiente</strong> mide cuánto sube la recta por cada unidad que avanza: m = ${fr("d<sub>2</sub>", "d<sub>1</sub>")} = −${fr("A", "B")}. También es la tangente del ángulo que forma la recta con el eje X. Las rectas verticales (x = k) no tienen pendiente.</p>
${resuelto(`Escribe todas las ecuaciones de la recta que pasa por A(1, 2) con vector director d = (3, −1).`, [
  `Vectorial y paramétricas, sustituyendo directamente.
   ${c(`(x, y) = (1, 2) + t(3, −1)${E}${sis("x = 1 + 3t", "y = 2 − t")}`)}`,
  `Continua, despejando t en las dos paramétricas e igualando.
   ${c(`${fr("x − 1", "3")} = ${fr("y − 2", "−1")}`)}`,
  `General, quitando denominadores (se multiplica en cruz).
   ${c(`−(x − 1) = 3(y − 2) → −x + 1 = 3y − 6 → x + 3y − 7 = 0`)}`,
  `Explícita y punto-pendiente, despejando y.
   ${c(`y = −${fr("1", "3")}x + ${fr("7", "3")}${E}y − 2 = −${fr("1", "3")}(x − 1)`)}
   La pendiente es m = −${fr("1", "3")}, que coincide con ${fr("d<sub>2</sub>", "d<sub>1</sub>")} = ${fr("−1", "3")}.`,
])}
<div class="ejemplo">
  <p class="ej-t">Recta que pasa por dos puntos</p>
  <p class="ej-q">Recta que pasa por A(1, 2) y B(3, 6).</p>
  <p>Vector director: ${v("AB")} = (2, 4). Pendiente: m = ${fr("4", "2")} = 2. Punto-pendiente: y − 2 = 2(x − 1) → <strong>y = 2x</strong>.</p>
</div>
<ol start="6">
  <li>Halla la ecuación general de la recta que pasa por A(−2, 5) y B(4, 1) y di su pendiente.
    ${sol(`${v("AB")} = (6, −4), o (3, −2). ${fr("x + 2", "3")} = ${fr("y − 5", "−2")} → −2x − 4 = 3y − 15 → 2x + 3y − 11 = 0. Pendiente m = −${fr("2", "3")}.`)}</li>
  <li>Da un punto, un vector director, un vector normal y la pendiente de la recta 4x − 2y + 6 = 0.
    ${sol(`Con x = 0: y = 3, punto (0, 3). Normal (4, −2); director (2, 4) o (1, 2). Pendiente m = ${fr("4", "2")} = 2.`)}</li>
  <li>Escribe las paramétricas de la recta 3x + y − 5 = 0.
    ${sol(`Punto (0, 5), director (−1, 3): x = −t, y = 5 + 3t. (Hay infinitas formas correctas, según el punto y el director que se elijan.)`)}</li>
</ol>

<h2>Posiciones relativas de dos rectas</h2>
<p>Dos rectas del plano pueden cortarse en un punto (<strong>secantes</strong>), no cortarse nunca (<strong>paralelas</strong>) o ser la misma (<strong>coincidentes</strong>). Con las ecuaciones generales r: Ax + By + C = 0 y s: A′x + B′y + C′ = 0, basta comparar los coeficientes:</p>
<div class="tabla"><table>
  <tr><th>Comparación</th><th>Posición</th><th>Sistema</th></tr>
  <tr><td>${fr("A", "A′")} ≠ ${fr("B", "B′")}</td><td>Secantes</td><td>Compatible determinado: un punto común</td></tr>
  <tr><td>${fr("A", "A′")} = ${fr("B", "B′")} ≠ ${fr("C", "C′")}</td><td>Paralelas</td><td>Incompatible: ningún punto común</td></tr>
  <tr><td>${fr("A", "A′")} = ${fr("B", "B′")} = ${fr("C", "C′")}</td><td>Coincidentes</td><td>Compatible indeterminado: infinitos puntos</td></tr>
</table></div>
<p>Con la forma explícita es aún más rápido: dos rectas son paralelas si tienen la <strong>misma pendiente</strong>, y perpendiculares si el producto de sus pendientes es −1 (m · m′ = −1).</p>
<div class="ejemplo">
  <p class="ej-t">Ejemplo</p>
  <p>r: 2x − y + 1 = 0 y s: 4x − 2y + 5 = 0. ${fr("2", "4")} = ${fr("−1", "−2")} ≠ ${fr("1", "5")}: son <strong>paralelas</strong>.</p>
  <p>r y t: x + y − 2 = 0. ${fr("2", "1")} ≠ ${fr("−1", "1")}: son <strong>secantes</strong>. Resolviendo el sistema, se cortan en (${fr("1", "3")}, ${fr("5", "3")}).</p>
</div>
${resuelto(`Halla la recta paralela y la perpendicular a r: 3x − 2y + 4 = 0 que pasan por P(1, −2).`, [
  `La paralela tiene los mismos A y B; solo cambia C, que se ajusta para que pase por P.
   ${c(`3x − 2y + C = 0 → 3 + 4 + C = 0 → C = −7 → 3x − 2y − 7 = 0`)}`,
  `La perpendicular tiene como vector normal el director de r, que es (2, 3). Se intercambian A y B y se cambia un signo.
   ${c(`2x + 3y + C = 0 → 2 − 6 + C = 0 → C = 4 → 2x + 3y + 4 = 0`)}`,
])}

<h3>Ángulo entre dos rectas</h3>
<p>El ángulo entre dos rectas es el ángulo <strong>agudo</strong> que forman sus vectores directores (o sus normales). Por eso se pone valor absoluto:</p>
<div class="formula">cos α = ${fr("|d · d′|", `${mod("d")} · ${mod("d′")}`)}</div>
<div class="ejemplo">
  <p class="ej-t">Ejemplo</p>
  <p>r: y = 2x + 1, con director (1, 2), y s: y = −3x + 4, con director (1, −3).</p>
  <p>cos α = ${fr("|1 − 6|", `${rt("5")} · ${rt("10")}`)} = ${fr("5", rt("50"))} = ${fr(rt("2"), "2")} → α = 45°.</p>
</div>
<ol start="9">
  <li>Estudia la posición de r: x − 3y + 2 = 0 y s: −2x + 6y − 4 = 0, y de r y t: 3x + y − 4 = 0.
    ${sol(`r y s: ${fr("1", "−2")} = ${fr("−3", "6")} = ${fr("2", "−4")} → coincidentes (s es r multiplicada por −2).<br>r y t: ${fr("1", "3")} ≠ ${fr("−3", "1")} → secantes. Además, sus normales (1, −3) y (3, 1) tienen producto escalar 0: son perpendiculares. Se cortan en (1, 1).`)}</li>
  <li>Calcula el ángulo que forman r: 2x + y − 3 = 0 y s: x − 3y + 1 = 0.
    ${sol(`Normales (2, 1) y (1, −3): cos α = ${fr("|2 − 3|", `${rt("5")} · ${rt("10")}`)} = ${fr("1", rt("50"))} ≈ 0,1414 → α ≈ 81,87°.`)}</li>
</ol>

<h2>Distancias</h2>
<p>La distancia de un punto a una recta es la longitud del segmento <strong>perpendicular</strong> que va del punto a la recta: es el camino más corto.</p>
${figDist}
<div class="formula">d(P, r) = ${fr("|Ap<sub>1</sub> + Bp<sub>2</sub> + C|", rt("A² + B²"))}</div>
<p>Se sustituyen las coordenadas de P en la ecuación general, se toma el valor absoluto y se divide entre el módulo del vector normal.</p>
<div class="ejemplo">
  <p class="ej-t">Ejemplo</p>
  <p>Distancia de P(3, 1) a r: 3x + 4y − 3 = 0: d = ${fr("|9 + 4 − 3|", rt("9 + 16"))} = ${fr("10", "5")} = 2.</p>
</div>
<p>Para la <strong>distancia entre dos rectas paralelas</strong> se toma un punto cualquiera de una y se calcula su distancia a la otra. Si están escritas con los mismos A y B, también vale d = ${fr("|C − C′|", rt("A² + B²"))}.</p>
<ol start="11">
  <li>Calcula la distancia entre las rectas r: 3x + 4y − 3 = 0 y s: 6x + 8y + 14 = 0.
    ${sol(`s es 3x + 4y + 7 = 0 (dividiendo entre 2): son paralelas. d = ${fr("|7 − (−3)|", "5")} = 2.`)}</li>
  <li>Halla el área del triángulo de vértices A(0, 0), B(6, 2) y C(1, 4).
    ${sol(`Base ${mod(v("AB"))} = ${rt("40")}. Recta AB: x − 3y = 0. Altura = d(C, AB) = ${fr("|1 − 12|", rt("10"))} = ${fr("11", rt("10"))}. Área = ${fr("1", "2")} · ${rt("40")} · ${fr("11", rt("10"))} = ${fr("1", "2")} · 2 · 11 = 11 u².`)}</li>
</ol>

<h2>Lugares geométricos</h2>
<p>Un <strong>lugar geométrico</strong> es el conjunto de puntos que cumplen una condición. Para hallar su ecuación se toma un punto genérico P(x, y), se escribe la condición con fórmulas y se simplifica.</p>
<ul>
  <li>La <strong>mediatriz</strong> de un segmento AB es el lugar de los puntos que están a la misma distancia de A y de B. Es la recta perpendicular a AB por su punto medio.</li>
  <li>Las <strong>bisectrices</strong> de dos rectas son el lugar de los puntos que están a la misma distancia de las dos. Dividen por la mitad los ángulos que forman.</li>
</ul>
${resuelto(`Halla la mediatriz del segmento de extremos A(1, 1) y B(5, 3).`, [
  `Se escribe la condición d(P, A) = d(P, B) y se elevan al cuadrado los dos miembros.
   ${c(`(x − 1)² + (y − 1)² = (x − 5)² + (y − 3)²`)}`,
  `Se desarrolla. Los términos x² e y² se van.
   ${c(`−2x + 1 − 2y + 1 = −10x + 25 − 6y + 9 → 8x + 4y − 32 = 0 → 2x + y − 8 = 0`)}
   Comprobación: pasa por el punto medio (3, 2) y su normal (2, 1) es paralela a ${v("AB")} = (4, 2) ✓.`,
])}
<ol start="13">
  <li>Halla las bisectrices de r: 3x + 4y − 3 = 0 y s: 4x − 3y + 1 = 0.
    ${sol(`d(P, r) = d(P, s) → ${fr("|3x + 4y − 3|", "5")} = ${fr("|4x − 3y + 1|", "5")} → 3x + 4y − 3 = ±(4x − 3y + 1). Bisectrices: x − 7y + 4 = 0 y 7x + y − 2 = 0 (que son perpendiculares entre sí).`)}</li>
</ol>

<h2>Cónicas</h2>
<p>Las <strong>cónicas</strong> son las curvas que se obtienen al cortar un cono con un plano. Todas se pueden definir como lugares geométricos, y en todas la ecuación es de segundo grado.</p>
<div class="planos">${cir}${eli}${hip}${par}</div>

<h3>Circunferencia</h3>
<p>Es el lugar de los puntos que están a la misma distancia (el <strong>radio</strong> r) de un punto fijo (el <strong>centro</strong> C(a, b)).</p>
<div class="formula">(x − a)² + (y − b)² = r²</div>
<p>Al desarrollar queda x² + y² + Dx + Ey + F = 0, con D = −2a, E = −2b y F = a² + b² − r². Para volver atrás se completan cuadrados, o se usan esas igualdades: a = −${fr("D", "2")}, b = −${fr("E", "2")} y r² = a² + b² − F (si sale negativo, no es una circunferencia).</p>
<div class="ejemplo">
  <p class="ej-t">Ejemplo</p>
  <p>Centro (2, −3) y radio 4: (x − 2)² + (y + 3)² = 16, es decir, x² + y² − 4x + 6y − 3 = 0.</p>
  <p>x² + y² − 6x + 2y + 1 = 0: centro (3, −1) y r² = 9 + 1 − 1 = 9 → radio 3.</p>
</div>
<p>Para saber si una recta corta a una circunferencia se compara la distancia d del centro a la recta con el radio: si d &lt; r es <strong>secante</strong> (dos puntos), si d = r es <strong>tangente</strong> (uno) y si d &gt; r es <strong>exterior</strong> (ninguno).</p>

<h3>Elipse</h3>
<p>Es el lugar de los puntos cuya <strong>suma</strong> de distancias a dos puntos fijos, los <strong>focos</strong> F y F′, es constante e igual a 2a. Con centro en el origen y focos en el eje X:</p>
<div class="formula">${fr("x²", "a²")} + ${fr("y²", "b²")} = 1${E}a² = b² + c²</div>
<p>a es el semieje mayor, b el semieje menor y c la semidistancia focal (los focos están en (±c, 0)). La <strong>excentricidad</strong> e = ${fr("c", "a")}, entre 0 y 1, mide lo achatada que está: cuanto más cerca de 0, más se parece a una circunferencia.</p>
<div class="ejemplo">
  <p class="ej-t">Ejemplo</p>
  <p>${fr("x²", "25")} + ${fr("y²", "9")} = 1: a = 5, b = 3, c = ${rt("25 − 9")} = 4. Focos (±4, 0), vértices (±5, 0) y (0, ±3), excentricidad ${fr("4", "5")}.</p>
</div>

<h3>Hipérbola</h3>
<p>Es el lugar de los puntos cuya <strong>diferencia</strong> de distancias a los dos focos es constante (en valor absoluto) e igual a 2a.</p>
<div class="formula">${fr("x²", "a²")} − ${fr("y²", "b²")} = 1${E}c² = a² + b²</div>
<p>Tiene dos ramas que se acercan cada vez más a dos rectas, las <strong>asíntotas</strong> y = ±${fr("b", "a")}x. Su excentricidad e = ${fr("c", "a")} es mayor que 1.</p>
<div class="ejemplo">
  <p class="ej-t">Ejemplo</p>
  <p>${fr("x²", "16")} − ${fr("y²", "9")} = 1: a = 4, b = 3, c = ${rt("16 + 9")} = 5. Focos (±5, 0), vértices (±4, 0), asíntotas y = ±${fr("3", "4")}x, excentricidad ${fr("5", "4")}.</p>
</div>

<h3>Parábola</h3>
<p>Es el lugar de los puntos que están a la misma distancia de un punto fijo, el <strong>foco</strong>, y de una recta fija, la <strong>directriz</strong>. Con vértice en el origen y eje horizontal:</p>
<div class="formula">y² = 2px${E}foco (${fr("p", "2")}, 0)${E}directriz x = −${fr("p", "2")}</div>
<p>Si el eje es vertical, la ecuación es x² = 2py, con foco (0, ${fr("p", "2")}) y directriz y = −${fr("p", "2")}. Es la forma de las antenas parabólicas y de los faros: todo lo que llega paralelo al eje se refleja hacia el foco.</p>
<div class="ejemplo">
  <p class="ej-t">Ejemplo</p>
  <p>y² = 8x: 2p = 8 → p = 4. Foco (2, 0) y directriz x = −2.</p>
</div>
<aside class="nota">Para reconocer una cónica por su ecuación reducida: si x² e y² tienen el mismo coeficiente, es una circunferencia; si los dos son positivos pero distintos, una elipse; si tienen signos distintos, una hipérbola; y si solo una de las dos variables está al cuadrado, una parábola.</aside>
<ol start="14">
  <li>Halla el centro y el radio de x² + y² + 4x − 10y + 13 = 0. ¿Es tangente a la recta y = 1?
    ${sol(`Centro (−2, 5), r² = 4 + 25 − 13 = 16 → r = 4. La distancia del centro a y = 1 es |5 − 1| = 4 = r: sí, es tangente.`)}</li>
  <li>Escribe la ecuación de la circunferencia de diámetro AB, con A(−1, 2) y B(5, 10).
    ${sol(`Centro = punto medio (2, 6). Radio = ${fr("1", "2")} · ${rt("36 + 64")} = 5. (x − 2)² + (y − 6)² = 25.`)}</li>
  <li>Halla la ecuación de la elipse con focos (±3, 0) y semieje mayor 5. ¿Cuál es su excentricidad?
    ${sol(`a = 5, c = 3 → b² = 25 − 9 = 16. ${fr("x²", "25")} + ${fr("y²", "16")} = 1. Excentricidad ${fr("3", "5")}.`)}</li>
  <li>Halla los elementos de la hipérbola 9x² − 16y² = 144.
    ${sol(`Dividiendo entre 144: ${fr("x²", "16")} − ${fr("y²", "9")} = 1. a = 4, b = 3, c = 5. Focos (±5, 0), asíntotas y = ±${fr("3", "4")}x, e = ${fr("5", "4")}.`)}</li>
  <li>Escribe la ecuación de la parábola con foco (0, 3) y directriz y = −3.
    ${sol(`Eje vertical, ${fr("p", "2")} = 3 → p = 6. x² = 12y.`)}</li>
</ol>
`;
})();
