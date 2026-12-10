/*
 * Matemáticas, 1º de Bachillerato, tema 6: Funciones, límites y derivadas.
 * Las ayudas para escribir fórmulas están en js/contenidos/ayudas.js.
 */
(function () {
  const materia = window.PORTAL.materias.find((m) => m.id === "matematicas");
  const tema = materia && materia.temas.find((t) => t.id === "funciones");
  if (!tema) return;

  const { fr, rt, sol, c, resuelto, sis, plano } = window.Ayudas;
  const E = "&emsp;&emsp;";
  const lim = (a) => `lim<sub>x→${a}</sub>`;
  const limh = `lim<sub>h→0</sub>`;
  const INF = "∞";

  const mini = (pie, o) => plano(Object.assign({ x: [-4, 4], y: [-3, 4], u: 22, ancho: 190, et: 2, pie }, o));
  const galeria = `<div class="planos">
    ${mini("Lineal: y = 2x − 1", { label: "Recta y = 2x − 1", curvas: [{ f: (x) => 2 * x - 1, k: 1 }] })}
    ${mini("Cuadrática: y = x² − 2", { label: "Parábola y = x² − 2 con vértice en (0, −2)", curvas: [{ f: (x) => x * x - 2, k: 1 }] })}
    ${mini("Proporcionalidad inversa: y = 1/x", { label: "Hipérbola y = 1/x", curvas: [{ f: (x) => 1 / x, dom: [-4, -0.05], k: 1 }, { f: (x) => 1 / x, dom: [0.05, 4], k: 1 }] })}
    ${mini("Radical: y = √x", { label: "Función raíz cuadrada", curvas: [{ f: Math.sqrt, dom: [0, 4], k: 1 }] })}
    ${mini("Exponencial y logaritmo en base 2", { label: "y = 2 elevado a x y su inversa y = logaritmo en base 2 de x, simétricas respecto de y = x", curvas: [{ f: (x) => 2 ** x, k: 1 }, { f: (x) => Math.log2(x), dom: [0.02, 4], k: 3 }, { f: (x) => x, k: 4, d: true }] })}
    ${mini("Valor absoluto: y = |x|", { label: "Función valor absoluto, en forma de V", curvas: [{ f: Math.abs, k: 1 }] })}
  </div>`;

  const figAsint = plano({
    x: [-5, 7], y: [-5, 9], u: 20, ancho: 260, et: 2,
    label: "Gráfica de y = (2x + 1)/(x − 1) con asíntota vertical x = 1 y asíntota horizontal y = 2",
    curvas: [{ f: (x) => (2 * x + 1) / (x - 1), dom: [-5, 0.98], k: 1 }, { f: (x) => (2 * x + 1) / (x - 1), dom: [1.02, 7], k: 1 }],
    rectas: [{ a: 1, b: 0, c: 1, k: 3, d: true, t: "x = 1" }, { a: 0, b: 1, c: 2, k: 2, d: true, t: "y = 2" }],
  });

  const disc = (pie, o) => plano(Object.assign({ x: [-1, 4], y: [-1, 4], u: 30, ancho: 150, et: 1, pie }, o));
  const discontinuidades = `<div class="planos">
    ${disc("Evitable: falta un punto", { label: "Recta con un hueco en x = 2", curvas: [{ f: (x) => x / 2 + 1, k: 1 }], puntos: [{ x: 2, y: 2, o: true }] })}
    ${disc("Salto finito", { label: "Dos tramos que no se juntan en x = 2", curvas: [{ f: () => 1, dom: [-1, 2], k: 1 }, { f: () => 3, dom: [2, 4], k: 1 }], puntos: [{ x: 2, y: 1, o: true }, { x: 2, y: 3 }] })}
    ${disc("Salto infinito", { label: "Función que se dispara a infinito al acercarse a x = 2", curvas: [{ f: (x) => 0.5 / Math.abs(x - 2) + 0.3, dom: [-1, 1.92], k: 1 }, { f: (x) => 0.5 / Math.abs(x - 2) + 0.3, dom: [2.08, 4], k: 1 }], rectas: [{ a: 1, b: 0, c: 2, k: 4, d: true }] })}
  </div>`;

  const figTangente = plano({
    x: [-2, 5], y: [-4, 4], u: 30, ancho: 260, et: 1,
    label: "Parábola y = x² − 3x y su recta tangente y = −x − 1 en el punto (1, −2), junto a una recta secante",
    curvas: [{ f: (x) => x * x - 3 * x, k: 1, t: "y = x² − 3x" }],
    rectas: [{ a: 1, b: 1, c: -1, k: 3, t: "tangente en x = 1" }, { a: -1, b: 1, c: -3, k: 4, d: true, t: "secante por x = 1 y x = 3" }],
    puntos: [{ x: 1, y: -2, t: "P" }, { x: 3, y: 0, t: "Q" }],
    pie: "Al acercar Q a P, la secante se convierte en la tangente.",
  });

  const figMono = plano({
    x: [-3, 3], y: [-3.5, 3.5], u: 34, ancho: 240, et: 1,
    label: "Gráfica de y = x³ − 3x con un máximo relativo en (−1, 2) y un mínimo relativo en (1, −2)",
    curvas: [{ f: (x) => x ** 3 - 3 * x, k: 1 }],
    puntos: [{ x: -1, y: 2, t: "máx (−1, 2)" }, { x: 1, y: -2, t: "mín (1, −2)" }],
  });

  tema.contenido = `
<p>Una función describe cómo cambia una cantidad cuando cambia otra: la temperatura a lo largo del día, el precio de un viaje según los kilómetros o la posición de un coche según el tiempo. En este tema repasamos las funciones que más se usan, aprendemos a estudiar qué hacen «cerca» de un punto o «muy lejos» (límites), cuándo se pueden dibujar sin levantar el lápiz (continuidad) y cómo medir lo rápido que cambian (derivadas).</p>

<h2>Funciones</h2>
<p>Una <strong>función</strong> f asigna a cada número x de un conjunto, como mucho, un único número y = f(x). x es la <strong>variable independiente</strong> e y la <strong>dependiente</strong>.</p>
<ul>
  <li>El <strong>dominio</strong>, Dom f, es el conjunto de valores de x para los que se puede calcular f(x).</li>
  <li>El <strong>recorrido</strong> o imagen, Im f, es el conjunto de valores que toma y.</li>
</ul>
<p>Para calcular el dominio hay que fijarse en las operaciones que no siempre se pueden hacer:</p>
<div class="tabla"><table>
  <tr><th>La función tiene…</th><th>Hay que quitar…</th></tr>
  <tr><td>Solo polinomios</td><td>Nada: el dominio es ℝ</td></tr>
  <tr><td>Un cociente</td><td>Los valores que anulan el denominador</td></tr>
  <tr><td>Una raíz de índice par</td><td>Los valores que hacen negativo el radicando</td></tr>
  <tr><td>Un logaritmo</td><td>Los valores que hacen el argumento negativo o cero</td></tr>
</table></div>
<div class="ejemplo">
  <p class="ej-t">Ejemplo</p>
  <p>f(x) = ${fr("x + 1", "x² − 4")}: x² − 4 = 0 en x = ±2. Dom f = ℝ − {−2, 2}.</p>
  <p>g(x) = ${rt("6 − 2x")}: 6 − 2x ≥ 0 → x ≤ 3. Dom g = (−∞, 3].</p>
  <p>h(x) = ln (x² − 1): x² − 1 &gt; 0 → Dom h = (−∞, −1) ∪ (1, +∞).</p>
</div>

<h3>Funciones elementales</h3>
<p>Casi todas las funciones que vas a estudiar se construyen a partir de unas pocas familias. Conviene reconocer su gráfica de un vistazo.</p>
${galeria}
<ul>
  <li><strong>Lineales</strong> y = mx + n: rectas de pendiente m.</li>
  <li><strong>Cuadráticas</strong> y = ax² + bx + c: parábolas con el vértice en x = −${fr("b", "2a")}; abren hacia arriba si a &gt; 0.</li>
  <li><strong>De proporcionalidad inversa</strong> y = ${fr("k", "x")} y, en general, <strong>racionales</strong> (cociente de polinomios): hipérbolas y curvas con asíntotas.</li>
  <li><strong>Radicales</strong> como y = ${rt("x")}: solo existen donde el radicando es positivo o cero.</li>
  <li><strong>Exponenciales</strong> y = a<sup>x</sup> (a &gt; 0, a ≠ 1): siempre positivas, pasan por (0, 1). Crecen si a &gt; 1 y decrecen si 0 &lt; a &lt; 1.</li>
  <li><strong>Logarítmicas</strong> y = log<sub>a</sub> x: son las inversas de las exponenciales; solo existen para x &gt; 0 y pasan por (1, 0).</li>
  <li><strong>Trigonométricas</strong> y = sen x, y = cos x, y = tg x: periódicas (las viste en el tema de trigonometría).</li>
  <li><strong>Definidas a trozos</strong>: usan una expresión distinta en cada intervalo. La función <strong>valor absoluto</strong> es una de ellas: |x| = x si x ≥ 0 y |x| = −x si x &lt; 0.</li>
</ul>
<div class="ejemplo">
  <p class="ej-t">Ejemplo: parábola</p>
  <p class="ej-q">Representa y = x² − 4x + 3.</p>
  <p>Vértice: x = ${fr("4", "2")} = 2, y = 4 − 8 + 3 = −1 → V(2, −1). Cortes con el eje X: x² − 4x + 3 = 0 → x = 1 y x = 3. Corte con el eje Y: (0, 3). Como a = 1 &gt; 0, abre hacia arriba.</p>
</div>

<h3>Composición y función inversa</h3>
<p>La <strong>composición</strong> g ∘ f aplica primero f y luego g: (g ∘ f)(x) = g(f(x)). El orden importa.</p>
<div class="ejemplo">
  <p class="ej-t">Ejemplo</p>
  <p>f(x) = x² y g(x) = x + 3: (g ∘ f)(x) = x² + 3, pero (f ∘ g)(x) = (x + 3)².</p>
</div>
<p>La <strong>inversa</strong> f<sup>−1</sup> deshace lo que hace f: si f(a) = b, entonces f<sup>−1</sup>(b) = a. Para calcularla se escribe y = f(x), se despeja x y se intercambian los nombres de las letras. Las gráficas de f y f<sup>−1</sup> son simétricas respecto de la recta y = x.</p>
${resuelto(`Calcula la inversa de f(x) = ${fr("2x − 1", "3")}.`, [
  `Se despeja x en y = ${fr("2x − 1", "3")}.
   ${c(`3y = 2x − 1 → x = ${fr("3y + 1", "2")}`)}`,
  `Se intercambian x e y.
   ${c(`f<sup>−1</sup>(x) = ${fr("3x + 1", "2")}`)}
   Comprobación: f(f<sup>−1</sup>(x)) = ${fr("(3x + 1) − 1", "3")} = x ✓.`,
])}
<ol>
  <li>Calcula el dominio de: a) f(x) = ${fr("3x", "x² − 5x + 6")}${E}b) g(x) = ${rt("x² − 9")}${E}c) h(x) = log (2x − 8)
    ${sol(`a) x² − 5x + 6 = 0 en x = 2 y x = 3: ℝ − {2, 3}.<br>b) x² − 9 ≥ 0: (−∞, −3] ∪ [3, +∞).<br>c) 2x − 8 &gt; 0: (4, +∞).`)}</li>
  <li>Con f(x) = ${rt("x")} y g(x) = 2x − 1, calcula (f ∘ g)(5) y (g ∘ f)(x).
    ${sol(`(f ∘ g)(5) = f(9) = 3. (g ∘ f)(x) = 2${rt("x")} − 1.`)}</li>
  <li>Halla la inversa de f(x) = 2<sup>x − 1</sup>.
    ${sol(`y = 2<sup>x − 1</sup> → x − 1 = log<sub>2</sub> y → x = 1 + log<sub>2</sub> y. f<sup>−1</sup>(x) = 1 + log<sub>2</sub> x.`)}</li>
</ol>

<h2>Límites</h2>
<p>El <strong>límite</strong> de f(x) cuando x tiende a a es el valor al que se acerca f(x) cuando x se acerca a a (sin llegar a valer a). Se escribe ${lim("a")} f(x) = L.</p>
<p>Lo importante es que el límite no depende de lo que pasa justo en a: la función puede no estar definida ahí, o valer otra cosa.</p>
<div class="ejemplo">
  <p class="ej-t">Ejemplo</p>
  <p>f(x) = ${fr("x² − 4", "x − 2")} no existe en x = 2, pero si damos valores cercanos: f(1,9) = 3,9; f(1,99) = 3,99; f(2,01) = 4,01. Se acerca a 4.</p>
  <p>Simplificando se ve por qué: ${fr("(x − 2)(x + 2)", "x − 2")} = x + 2 si x ≠ 2. Así que ${lim("2")} f(x) = 4.</p>
</div>

<h3>Límites laterales</h3>
<p>Se puede llegar a a por la izquierda (valores menores, x → a<sup>−</sup>) o por la derecha (mayores, x → a<sup>+</sup>). El límite existe solo si los dos <strong>límites laterales</strong> existen y coinciden.</p>
<div class="ejemplo">
  <p class="ej-t">Ejemplo</p>
  <p>f(x) = ${sis("x + 1 si x &lt; 2", "5 − x si x ≥ 2")}: por la izquierda, ${lim("2<sup>−</sup>")} (x + 1) = 3; por la derecha, ${lim("2<sup>+</sup>")} (5 − x) = 3. Coinciden: ${lim("2")} f(x) = 3.</p>
</div>

<h3>Límites infinitos y en el infinito</h3>
<p>Un límite puede valer ±${INF} (la función crece o decrece sin parar) y también se puede estudiar qué pasa cuando x → +${INF} o x → −${INF}.</p>
<ul>
  <li>${fr("k", "0")}, con k ≠ 0, da ±${INF}. El signo se decide con los límites laterales.</li>
  <li>${fr("k", INF)} = 0.</li>
  <li>Un polinomio en el infinito se comporta como su término de mayor grado.</li>
</ul>
<div class="ejemplo">
  <p class="ej-t">Ejemplo</p>
  <p>${lim("1<sup>−</sup>")} ${fr("1", "x − 1")} = −${INF} y ${lim("1<sup>+</sup>")} ${fr("1", "x − 1")} = +${INF}: el límite en 1 no existe.</p>
  <p>${lim("1")} ${fr("1", "(x − 1)²")} = +${INF}, porque el denominador es positivo a los dos lados.</p>
</div>

<h3>Indeterminaciones</h3>
<p>A veces, al sustituir, aparece una expresión que no tiene un valor fijo: ${fr("0", "0")}, ${fr(INF, INF)}, ${INF} − ${INF}, 0 · ${INF}… Son <strong>indeterminaciones</strong>: el límite existe o no según la función, y hay que transformarla para averiguarlo.</p>
<div class="tabla"><table>
  <tr><th>Indeterminación</th><th>Qué hacer</th></tr>
  <tr><td>${fr("0", "0")} con polinomios</td><td>Factorizar numerador y denominador y simplificar</td></tr>
  <tr><td>${fr("0", "0")} con raíces</td><td>Multiplicar y dividir por el conjugado</td></tr>
  <tr><td>${fr(INF, INF)} con polinomios</td><td>Comparar grados (o dividir entre la mayor potencia de x)</td></tr>
  <tr><td>${INF} − ${INF} con raíces</td><td>Multiplicar y dividir por el conjugado</td></tr>
  <tr><td>${INF} − ${INF} con fracciones</td><td>Restar las fracciones</td></tr>
</table></div>
<p>En el caso ${fr(INF, INF)} con polinomios, el resultado depende de los grados: si el del numerador es <strong>mayor</strong>, el límite es ±${INF}; si es <strong>menor</strong>, 0; si son <strong>iguales</strong>, el cociente de los coeficientes principales.</p>
${resuelto(`Calcula ${lim("3")} ${fr("x² − 9", "x² − 5x + 6")}.`, [
  `Al sustituir sale ${fr("0", "0")}. Se factoriza: x = 3 es raíz de los dos polinomios.
   ${c(`${fr("(x − 3)(x + 3)", "(x − 3)(x − 2)")} = ${fr("x + 3", "x − 2")}`)}`,
  `Se calcula el límite de la expresión simplificada.
   ${c(`${lim("3")} ${fr("x + 3", "x − 2")} = ${fr("6", "1")} = 6`)}`,
])}
${resuelto(`Calcula ${lim("0")} ${fr(`${rt("x + 9")} − 3`, "x")}.`, [
  `Sale ${fr("0", "0")}. Se multiplica arriba y abajo por el conjugado, ${rt("x + 9")} + 3.
   ${c(`${fr("(x + 9) − 9", `x(${rt("x + 9")} + 3)`)} = ${fr("1", `${rt("x + 9")} + 3`)}`)}`,
  `Ya se puede sustituir.
   ${c(`${lim("0")} ${fr("1", `${rt("x + 9")} + 3`)} = ${fr("1", "6")}`)}`,
])}
${resuelto(`Calcula ${lim(`+${INF}`)} (${rt("x² + 4x")} − x).`, [
  `Sale ${INF} − ${INF}. Se multiplica y divide por el conjugado.
   ${c(`${fr("(x² + 4x) − x²", `${rt("x² + 4x")} + x`)} = ${fr("4x", `${rt("x² + 4x")} + x`)}`)}`,
  `Ahora es ${fr(INF, INF)} y los dos términos se comportan como x (${rt("x²")} = x). Se divide entre x.
   ${c(`${fr("4", `${rt("1 + 4/x")} + 1`)} → ${fr("4", "1 + 1")} = 2`)}`,
])}
<aside class="nota">Un límite famoso: cuando x → +${INF}, (1 + ${fr("1", "x")})<sup>x</sup> se acerca a 2,71828…, el <strong>número e</strong>, la base de los logaritmos neperianos.</aside>

<h3>Asíntotas</h3>
<p>Una <strong>asíntota</strong> es una recta a la que la gráfica se acerca cada vez más. Se buscan con límites:</p>
<ul>
  <li><strong>Vertical</strong> x = a, si ${lim("a")} f(x) = ±${INF} (por un lado o por los dos). En las racionales, se buscan donde se anula el denominador.</li>
  <li><strong>Horizontal</strong> y = L, si ${lim(`±${INF}`)} f(x) = L.</li>
  <li><strong>Oblicua</strong> y = mx + n (con m ≠ 0), si la función se acerca a esa recta en el infinito. En las racionales aparece cuando el grado del numerador es uno más que el del denominador, y la recta es el cociente de la división.</li>
</ul>
${figAsint}
<div class="ejemplo">
  <p class="ej-t">Ejemplo</p>
  <p>f(x) = ${fr("2x + 1", "x − 1")}: el denominador se anula en x = 1 y ${lim("1<sup>±</sup>")} f(x) = ${fr("3", "0<sup>±</sup>")} = ±${INF} → asíntota vertical <strong>x = 1</strong>. Como ${lim(`±${INF}`)} f(x) = ${fr("2", "1")} = 2 → asíntota horizontal <strong>y = 2</strong>.</p>
  <p>g(x) = ${fr("x² + 1", "x − 1")}: dividiendo, x² + 1 = (x − 1)(x + 1) + 2. Asíntota vertical x = 1 y oblicua <strong>y = x + 1</strong>.</p>
</div>
<ol start="4">
  <li>Calcula: a) ${lim("−1")} ${fr("x² + 3x + 2", "x² − 1")}${E}b) ${lim(`+${INF}`)} ${fr("3x² − x", "x² + 5")}${E}c) ${lim(`+${INF}`)} ${fr("2x", "x² + 1")}${E}d) ${lim("4")} ${fr(`${rt("x")} − 2`, "x − 4")}
    ${sol(`a) ${fr("(x + 1)(x + 2)", "(x + 1)(x − 1)")} → ${fr("1", "−2")} = −${fr("1", "2")}.<br>b) Mismo grado: ${fr("3", "1")} = 3.<br>c) Grado del denominador mayor: 0.<br>d) Conjugado: ${fr("x − 4", `(x − 4)(${rt("x")} + 2)`)} → ${fr("1", "4")}.`)}</li>
  <li>Halla las asíntotas de f(x) = ${fr("3x", "x + 2")} y de g(x) = ${fr("x²", "x − 3")}.
    ${sol(`f: vertical x = −2, horizontal y = 3.<br>g: vertical x = 3; x² = (x − 3)(x + 3) + 9, así que la oblicua es y = x + 3. No tiene horizontal.`)}</li>
</ol>

<h2>Continuidad</h2>
<p>Intuitivamente, una función es continua si su gráfica se puede dibujar sin levantar el lápiz. Con precisión: f es <strong>continua en x = a</strong> si se cumplen las tres condiciones:</p>
<div class="formula">f(a) existe${E}${lim("a")} f(x) existe${E}${lim("a")} f(x) = f(a)</div>
<p>Si alguna falla, la función es <strong>discontinua</strong> en a. Según cómo falle, la discontinuidad es de un tipo u otro:</p>
${discontinuidades}
<ul>
  <li><strong>Evitable</strong>: el límite existe, pero f(a) no existe o es distinto. Se «arreglaría» redefiniendo un solo punto.</li>
  <li><strong>De salto finito</strong>: los límites laterales existen pero son distintos.</li>
  <li><strong>De salto infinito</strong>: algún límite lateral es infinito (hay una asíntota vertical).</li>
</ul>
<p>Las funciones elementales son continuas en todo su dominio. Por eso, en una función a trozos solo hay que estudiar los puntos donde cambia la fórmula (y los que no estén en el dominio de algún trozo).</p>
${resuelto(`Halla a para que f(x) = ${sis("x² + a si x &lt; 2", "3x − 1 si x ≥ 2")} sea continua en ℝ.`, [
  `Cada trozo es un polinomio, continuo. Solo hay que estudiar x = 2.
   ${c(`f(2) = 3 · 2 − 1 = 5`)}`,
  `Límites laterales.
   ${c(`${lim("2<sup>−</sup>")} (x² + a) = 4 + a${E}${lim("2<sup>+</sup>")} (3x − 1) = 5`)}`,
  `Deben coincidir con f(2).
   ${c(`4 + a = 5 → a = 1`)}`,
])}
<ol start="6">
  <li>Estudia la continuidad de f(x) = ${fr("x² − 1", "x − 1")} y de g(x) = ${fr("1", "x² − 4")}.
    ${sol(`f no existe en x = 1, pero ${lim("1")} f(x) = ${lim("1")} (x + 1) = 2: discontinuidad evitable.<br>g no existe en x = ±2 y allí el límite es infinito: dos discontinuidades de salto infinito.`)}</li>
  <li>Estudia la continuidad de f(x) = ${sis("2x + 1 si x ≤ 1", "x² si x &gt; 1")}.
    ${sol(`f(1) = 3; ${lim("1<sup>−</sup>")} f(x) = 3 y ${lim("1<sup>+</sup>")} f(x) = 1. Los laterales son distintos: discontinuidad de salto finito en x = 1. En el resto de ℝ es continua.`)}</li>
</ol>

<h2>La derivada</h2>
<h3>Tasa de variación media</h3>
<p>La <strong>tasa de variación media</strong> de f en el intervalo [a, b] mide cuánto cambia f, en promedio, por cada unidad que cambia x. Es la pendiente de la recta <strong>secante</strong> que une los puntos de la gráfica de abscisas a y b.</p>
<div class="formula">TVM[a, b] = ${fr("f(b) − f(a)", "b − a")}</div>
<div class="ejemplo">
  <p class="ej-t">Ejemplo</p>
  <p>Un coche recorre e(t) = t² metros en t segundos. Entre t = 1 y t = 3: TVM = ${fr("9 − 1", "3 − 1")} = 4 m/s. Es su <strong>velocidad media</strong> en ese intervalo.</p>
</div>

<h3>Derivada en un punto</h3>
<p>Si el intervalo se hace cada vez más pequeño, la velocidad media se convierte en la velocidad en un instante. Eso es la <strong>derivada</strong>: la tasa de variación instantánea.</p>
<div class="formula">f′(a) = ${limh} ${fr("f(a + h) − f(a)", "h")}</div>
<p>Geométricamente, f′(a) es la <strong>pendiente de la recta tangente</strong> a la gráfica en el punto (a, f(a)).</p>
${figTangente}
${resuelto(`Calcula, con la definición, la derivada de f(x) = x² en x = 3.`, [
  `Se escribe el cociente.
   ${c(`${fr("f(3 + h) − f(3)", "h")} = ${fr("9 + 6h + h² − 9", "h")} = ${fr("6h + h²", "h")} = 6 + h`)}`,
  `Se calcula el límite.
   ${c(`f′(3) = ${limh} (6 + h) = 6`)}
   La velocidad del coche del ejemplo en t = 3 es de 6 m/s.`,
])}
${resuelto(`Calcula, con la definición, f′(2) para f(x) = ${fr("1", "x")}.`, [
  `Se escribe el cociente y se restan las fracciones.
   ${c(`${fr(`${fr("1", "2 + h")} − ${fr("1", "2")}`, "h")} = ${fr("2 − (2 + h)", "2(2 + h) · h")} = ${fr("−1", "2(2 + h)")}`)}`,
  `Se calcula el límite.
   ${c(`f′(2) = ${limh} ${fr("−1", "2(2 + h)")} = −${fr("1", "4")}`)}`,
])}

<h3>Función derivada y reglas de derivación</h3>
<p>Si en lugar de un punto concreto se hace el cálculo para un x cualquiera se obtiene la <strong>función derivada</strong> f′(x). No hace falta usar la definición cada vez: basta con una tabla y unas reglas.</p>
<div class="tabla"><table>
  <tr><th>Función</th><th>Derivada</th><th>Función</th><th>Derivada</th></tr>
  <tr><td>k (constante)</td><td>0</td><td>e<sup>x</sup></td><td>e<sup>x</sup></td></tr>
  <tr><td>x<sup>n</sup></td><td>n · x<sup>n − 1</sup></td><td>a<sup>x</sup></td><td>a<sup>x</sup> · ln a</td></tr>
  <tr><td>${rt("x")}</td><td>${fr("1", `2${rt("x")}`)}</td><td>ln x</td><td>${fr("1", "x")}</td></tr>
  <tr><td>${fr("1", "x")}</td><td>−${fr("1", "x²")}</td><td>log<sub>a</sub> x</td><td>${fr("1", "x · ln a")}</td></tr>
  <tr><td>sen x</td><td>cos x</td><td>cos x</td><td>−sen x</td></tr>
  <tr><td>tg x</td><td>1 + tg² x = ${fr("1", "cos² x")}</td><td></td><td></td></tr>
</table></div>
<div class="tabla"><table>
  <tr><th>Regla</th><th>Fórmula</th></tr>
  <tr><td>Suma y resta</td><td>(f ± g)′ = f′ ± g′</td></tr>
  <tr><td>Número por función</td><td>(k · f)′ = k · f′</td></tr>
  <tr><td>Producto</td><td>(f · g)′ = f′ · g + f · g′</td></tr>
  <tr><td>Cociente</td><td>(${fr("f", "g")})′ = ${fr("f′ · g − f · g′", "g²")}</td></tr>
  <tr><td>Regla de la cadena</td><td>(g(f(x)))′ = g′(f(x)) · f′(x)</td></tr>
</table></div>
<p>La <strong>regla de la cadena</strong> sirve para derivar funciones compuestas: se deriva la función de fuera dejando dentro lo mismo, y se multiplica por la derivada de lo de dentro.</p>
<div class="ejemplo">
  <p class="ej-t">Ejemplos</p>
  <p>f(x) = 3x⁴ − 5x² + 2x − 7 → f′(x) = 12x³ − 10x + 2</p>
  <p>f(x) = x² e<sup>x</sup> → f′(x) = 2x e<sup>x</sup> + x² e<sup>x</sup> = e<sup>x</sup>(x² + 2x)</p>
  <p>f(x) = ${fr("x + 1", "x − 1")} → f′(x) = ${fr("1 · (x − 1) − (x + 1) · 1", "(x − 1)²")} = ${fr("−2", "(x − 1)²")}</p>
  <p>f(x) = (x² + 1)<sup>5</sup> → f′(x) = 5(x² + 1)<sup>4</sup> · 2x = 10x(x² + 1)<sup>4</sup></p>
  <p>f(x) = ln (x² + 3) → f′(x) = ${fr("2x", "x² + 3")}${E}f(x) = sen 3x → f′(x) = 3 cos 3x${E}f(x) = ${rt("4x + 1")} → f′(x) = ${fr("4", `2${rt("4x + 1")}`)} = ${fr("2", rt("4x + 1"))}</p>
</div>

<h3>Recta tangente</h3>
<p>Como f′(a) es la pendiente de la tangente en (a, f(a)), su ecuación punto-pendiente es:</p>
<div class="formula">y − f(a) = f′(a) · (x − a)</div>
${resuelto(`Halla la recta tangente a f(x) = x² − 3x en x = 1.`, [
  `El punto de tangencia.
   ${c(`f(1) = 1 − 3 = −2 → P(1, −2)`)}`,
  `La pendiente.
   ${c(`f′(x) = 2x − 3 → f′(1) = −1`)}`,
  `La ecuación.
   ${c(`y + 2 = −(x − 1) → y = −x − 1`)}
   Es la recta verde de la figura de arriba.`,
])}

<h3>Crecimiento y extremos</h3>
<p>El signo de la derivada dice si la función sube o baja: si f′(x) &gt; 0 en un intervalo, f es <strong>creciente</strong> en él; si f′(x) &lt; 0, <strong>decreciente</strong>. En un máximo o un mínimo relativo de una función derivable, la tangente es horizontal: <strong>f′(a) = 0</strong>.</p>
${figMono}
${resuelto(`Estudia el crecimiento y los extremos de f(x) = x³ − 3x.`, [
  `Se deriva y se buscan los puntos donde la derivada vale 0.
   ${c(`f′(x) = 3x² − 3 = 3(x − 1)(x + 1) = 0 → x = −1, x = 1`)}`,
  `Se estudia el signo de f′ en cada intervalo (por ejemplo, dando un valor de cada uno).
   ${c(`(−∞, −1): f′(−2) = 9 &gt; 0, crece${E}(−1, 1): f′(0) = −3 &lt; 0, decrece${E}(1, +∞): f′(2) = 9 &gt; 0, crece`)}`,
  `Donde pasa de crecer a decrecer hay un máximo, y al revés, un mínimo.
   ${c(`Máximo relativo en (−1, f(−1)) = (−1, 2)${E}Mínimo relativo en (1, f(1)) = (1, −2)`)}`,
])}
<ol start="8">
  <li>Calcula la TVM de f(x) = x³ en [0, 2] y la derivada de f en x = 2, con la definición.
    ${sol(`TVM = ${fr("8 − 0", "2")} = 4. ${fr("(2 + h)³ − 8", "h")} = ${fr("12h + 6h² + h³", "h")} = 12 + 6h + h² → f′(2) = 12.`)}</li>
  <li>Deriva: a) f(x) = 2x³ − ${fr("4", "x")} + ${rt("x")}${E}b) g(x) = x · ln x${E}c) h(x) = ${fr("x²", "x + 1")}${E}d) k(x) = e<sup>2x − 1</sup>${E}e) m(x) = cos² x
    ${sol(`a) 6x² + ${fr("4", "x²")} + ${fr("1", `2${rt("x")}`)}<br>b) ln x + x · ${fr("1", "x")} = ln x + 1<br>c) ${fr("2x(x + 1) − x²", "(x + 1)²")} = ${fr("x² + 2x", "(x + 1)²")}<br>d) 2e<sup>2x − 1</sup><br>e) 2 cos x · (−sen x) = −2 sen x cos x = −sen 2x`)}</li>
  <li>Halla la tangente a f(x) = ${fr("4", "x")} en x = 2.
    ${sol(`f(2) = 2; f′(x) = −${fr("4", "x²")} → f′(2) = −1. y − 2 = −(x − 2) → y = −x + 4.`)}</li>
  <li>¿En qué punto de y = x² − 6x + 5 la tangente es horizontal? ¿Es un máximo o un mínimo?
    ${sol(`y′ = 2x − 6 = 0 → x = 3; y(3) = −4. A la izquierda la derivada es negativa y a la derecha positiva: es un mínimo, (3, −4). (Es el vértice de la parábola.)`)}</li>
  <li>El beneficio de una tienda, en miles de euros, al vender x cientos de unidades es B(x) = −x² + 10x − 16. ¿Cuántas unidades le conviene vender? ¿Qué beneficio obtiene?
    ${sol(`B′(x) = −2x + 10 = 0 → x = 5. B′ es positiva antes y negativa después: es un máximo. Le conviene vender 500 unidades y gana B(5) = −25 + 50 − 16 = 9, es decir, 9000 €.`)}</li>
</ol>
`;
})();
