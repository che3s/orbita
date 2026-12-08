/*
 * Matemáticas, 1º de Bachillerato, tema 1: Números reales.
 * Las ayudas para escribir fórmulas están en js/contenidos/ayudas.js.
 */
(function () {
  const materia = window.PORTAL.materias.find((m) => m.id === "matematicas");
  const tema = materia && materia.temas.find((t) => t.id === "numeros");
  if (!tema) return;

  const { fr, rt, per, sol, c, resuelto, recta } = window.Ayudas;

  const ab = [{ v: 3, t: "a" }, { v: 7, t: "b" }];
  const tipo = (segs, label) => recta({ min: 0, max: 10, ticks: ab, segs, label });
  const INF = Infinity;

  // Construcción de √5 con un triángulo rectángulo de catetos 2 y 1 (80 px por unidad).
  const raiz5 = `
    <figure class="figura">
      <svg viewBox="0 0 300 150" role="img" aria-label="Construcción de raíz de 5: triángulo rectángulo de catetos 2 y 1 y arco con centro en 0">
        <line class="ax" x1="10" y1="120" x2="290" y2="120"/>
        ${[0, 1, 2, 3].map((k) => `<line class="tk" x1="${30 + 80 * k}" y1="115" x2="${30 + 80 * k}" y2="125"/><text x="${30 + 80 * k}" y="142">${k}</text>`).join("")}
        <line class="leg" x1="30" y1="120" x2="190" y2="120"/>
        <line class="leg" x1="190" y1="120" x2="190" y2="40"/>
        <line class="hyp" x1="30" y1="120" x2="190" y2="40"/>
        <path class="arc" d="M190 40 A178.9 178.9 0 0 1 208.9 120"/>
        <circle class="on" cx="208.9" cy="120" r="4.5"/>
        <text x="110" y="110">2</text>
        <text x="178" y="84">1</text>
        <text x="96" y="70">√5</text>
        <text class="hi" x="222" y="142">√5</text>
      </svg>
      <figcaption>El arco con centro en 0 lleva la hipotenusa, de longitud ${rt("5")}, hasta la recta.</figcaption>
    </figure>`;

  tema.contenido = `
<p>En este tema repasamos los conjuntos de números que ya conoces, los reunimos en la recta real y aprendemos a trabajar con ellos con soltura: intervalos, notación científica, errores, radicales y logaritmos.</p>

<h2>Números racionales</h2>
<p>Un número es <strong>racional</strong> si se puede escribir como una fracción ${fr("a", "b")} con <em>a</em> y <em>b</em> enteros y <em>b</em> ≠ 0. El conjunto de los racionales se escribe <strong>ℚ</strong>.</p>
<p>Al dividir el numerador entre el denominador siempre sale uno de estos tres casos:</p>
<ul>
  <li>un <strong>número entero</strong>: ${fr("12", "4")} = 3;</li>
  <li>un <strong>decimal exacto</strong>: ${fr("7", "8")} = 0,875;</li>
  <li>un <strong>decimal periódico</strong>, puro como ${fr("5", "11")} = 0,${per("45")} o mixto como ${fr("1", "6")} = 0,1${per("6")}.</li>
</ul>
<p>Y al revés: cualquier entero, decimal exacto o decimal periódico se puede escribir como fracción, así que es racional.</p>

<h3>Fracciones equivalentes y representante canónico</h3>
<p>Dos fracciones ${fr("a", "b")} y ${fr("c", "d")} son <strong>equivalentes</strong> si valen lo mismo, es decir, si <em>a · d = b · c</em>. Todas las fracciones equivalentes entre sí representan el mismo número racional.</p>
<p>De todas ellas, la que es <strong>irreducible y tiene el denominador positivo</strong> se llama <strong>representante canónico</strong>.</p>
<div class="ejemplo">
  <p class="ej-t">Ejemplo</p>
  <p>${fr("30", "−45")}, ${fr("−4", "6")} y ${fr("10", "−15")} son el mismo número. Dividimos entre el máximo común divisor y dejamos el signo arriba: el representante canónico es ${fr("−2", "3")}.</p>
</div>

<h3>Fracción generatriz de un decimal</h3>
<p>Es la fracción de la que procede un decimal. Las reglas prácticas son:</p>
<ul>
  <li><strong>Exacto</strong>: el número sin coma entre la unidad seguida de tantos ceros como decimales. 2,35 = ${fr("235", "100")} = ${fr("47", "20")}.</li>
  <li><strong>Periódico puro</strong>: el número sin coma menos la parte entera, entre tantos nueves como cifras tiene el periodo. 0,${per("36")} = ${fr("36", "99")} = ${fr("4", "11")}.</li>
  <li><strong>Periódico mixto</strong>: el número sin coma menos la parte que no se repite, entre tantos nueves como cifras del periodo seguidos de tantos ceros como cifras del anteperiodo. 1,2${per("3")} = ${fr("123 − 12", "90")} = ${fr("111", "90")} = ${fr("37", "30")}.</li>
</ul>
<aside class="nota"><strong>Truco:</strong> para sumar o multiplicar decimales periódicos, pásalos primero a fracción. Así 0,${per("3")} + 0,${per("6")} = ${fr("3", "9")} + ${fr("6", "9")} = 1.</aside>

<h2>Números irracionales</h2>
<p>Un número es <strong>irracional</strong> si no se puede escribir como fracción. Su expresión decimal tiene infinitas cifras que <strong>no se repiten</strong> de forma periódica. El conjunto se escribe <strong>𝕀</strong>.</p>
<ul>
  <li>Las raíces no exactas: si <em>n</em> es un natural que no es cuadrado perfecto, ${rt("<em>n</em>")} es irracional. Por ejemplo ${rt("2")}, ${rt("3")}, ${rt("10")}.</li>
  <li>Números famosos: π = 3,14159…, el número <em>e</em> = 2,71828… y el número de oro Φ = ${fr("1 + " + rt("5"), "2")} = 1,61803…</li>
  <li>Decimales construidos con una regla que nunca se repite, como 0,101001000100001… (cada vez un cero más).</li>
</ul>

<h3>Por qué ${rt("2")} no es racional</h3>
<p>Supongamos que sí lo fuera: ${rt("2")} = ${fr("a", "b")} con la fracción ya simplificada. Elevando al cuadrado, <em>a</em>² = 2<em>b</em>², así que <em>a</em>² es par y por tanto <em>a</em> es par: <em>a</em> = 2<em>k</em>. Sustituyendo, 4<em>k</em>² = 2<em>b</em>², o sea <em>b</em>² = 2<em>k</em>², y <em>b</em> también es par. Pero entonces la fracción se podía simplificar entre 2, en contra de lo que habíamos supuesto. La suposición era falsa: ${rt("2")} es irracional.</p>

<aside class="nota"><strong>Para fabricar irracionales:</strong> si <em>q</em> es racional e <em>i</em> irracional, <em>q</em> + <em>i</em> es irracional, y <em>q</em> · <em>i</em> también lo es siempre que <em>q</em> ≠ 0. Por eso 3 + ${rt("2")}, 5${rt("3")} o ${fr("π", "4")} son irracionales.</aside>

<h2>Números reales y recta real</h2>
<p>Los <strong>números reales</strong>, <strong>ℝ</strong>, son todos los racionales y todos los irracionales juntos. Cada conjunto contiene al anterior:</p>
<div class="formula">ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ  y  𝕀 ⊂ ℝ</div>
<p>Los reales <strong>llenan por completo la recta</strong>: a cada punto le corresponde un número real y a cada número real, un punto. Por eso se llama <strong>recta real</strong>.</p>

<h3>Representar raíces cuadradas con el teorema de Pitágoras</h3>
<p>Para colocar ${rt("<em>n</em>")} con regla y compás escribimos <em>n</em> como suma de dos cuadrados, dibujamos un triángulo rectángulo con esos catetos y llevamos la hipotenusa a la recta con un arco centrado en 0. Para ${rt("5")}: 5 = 2² + 1².</p>
${raiz5}
<p>Si <em>n</em> no es suma de dos cuadrados (por ejemplo 7 = 2² + 1² + 1² + 1²), se encadenan triángulos: la hipotenusa de uno es el cateto del siguiente.</p>

<h3>Propiedades de las operaciones</h3>
<div class="tabla"><table>
  <thead><tr><th>Propiedad</th><th>Suma</th><th>Producto</th></tr></thead>
  <tbody>
    <tr><td>Asociativa</td><td>(a + b) + c = a + (b + c)</td><td>(a · b) · c = a · (b · c)</td></tr>
    <tr><td>Conmutativa</td><td>a + b = b + a</td><td>a · b = b · a</td></tr>
    <tr><td>Elemento neutro</td><td>a + 0 = a</td><td>a · 1 = a</td></tr>
    <tr><td>Opuesto e inverso</td><td>a + (−a) = 0</td><td>a · ${fr("1", "a")} = 1, si a ≠ 0</td></tr>
    <tr><td>Distributiva</td><td colspan="2">a · (b + c) = a · b + a · c</td></tr>
  </tbody>
</table></div>
<aside class="nota"><strong>¿Por qué no se divide entre 0?</strong> Dividir <em>a</em> entre 0 sería buscar un <em>c</em> con 0 · <em>c</em> = <em>a</em>. Si <em>a</em> ≠ 0 no existe ninguno, y si <em>a</em> = 0 sirve cualquiera. En ningún caso hay un único resultado.</aside>

<h3>Relación de orden</h3>
<p>Decimos que <em>a</em> &lt; <em>b</em> cuando <em>b</em> − <em>a</em> es positivo. El orden de los reales cumple:</p>
<ul>
  <li><strong>Transitiva</strong>: si a ≤ b y b ≤ c, entonces a ≤ c.</li>
  <li><strong>Orden total</strong>: dados dos reales, siempre se cumple a &lt; b, a = b o a &gt; b.</li>
  <li><strong>Con la suma</strong>: si a ≤ b, entonces a + c ≤ b + c para cualquier c.</li>
  <li><strong>Con el producto</strong>: si a ≤ b y c &gt; 0, entonces a · c ≤ b · c; pero si c &lt; 0, <strong>la desigualdad cambia de sentido</strong>: a · c ≥ b · c.</li>
</ul>
<div class="ejemplo">
  <p class="ej-t">Ejemplo</p>
  <p>2 &lt; 5. Multiplicando por −3: −6 &gt; −15. El sentido se invierte.</p>
</div>

<h2>Intervalos y valor absoluto</h2>
<p>Un <strong>intervalo</strong> es el conjunto de reales que ocupan un segmento o una semirrecta de la recta real. Un extremo está <strong>incluido</strong> si se marca con corchete y punto relleno, y <strong>excluido</strong> si se marca con paréntesis y punto hueco.</p>
<div class="tabla"><table class="intervalos">
  <thead><tr><th>Nombre</th><th>Notación</th><th>Conjunto</th><th>En la recta</th></tr></thead>
  <tbody>
    <tr><td>Abierto</td><td>(a, b)</td><td>{x : a &lt; x &lt; b}</td><td>${tipo([[3, 7, false, false]], "Intervalo abierto")}</td></tr>
    <tr><td>Cerrado</td><td>[a, b]</td><td>{x : a ≤ x ≤ b}</td><td>${tipo([[3, 7, true, true]], "Intervalo cerrado")}</td></tr>
    <tr><td>Semiabierto</td><td>(a, b]</td><td>{x : a &lt; x ≤ b}</td><td>${tipo([[3, 7, false, true]], "Semiabierto por la izquierda")}</td></tr>
    <tr><td>Semiabierto</td><td>[a, b)</td><td>{x : a ≤ x &lt; b}</td><td>${tipo([[3, 7, true, false]], "Semiabierto por la derecha")}</td></tr>
    <tr><td>Semirrecta</td><td>(a, +∞)</td><td>{x : x &gt; a}</td><td>${tipo([[3, INF, false]], "Semirrecta abierta hacia la derecha")}</td></tr>
    <tr><td>Semirrecta</td><td>[a, +∞)</td><td>{x : x ≥ a}</td><td>${tipo([[3, INF, true]], "Semirrecta cerrada hacia la derecha")}</td></tr>
    <tr><td>Semirrecta</td><td>(−∞, b)</td><td>{x : x &lt; b}</td><td>${tipo([[-INF, 7, false, false]], "Semirrecta abierta hacia la izquierda")}</td></tr>
    <tr><td>Semirrecta</td><td>(−∞, b]</td><td>{x : x ≤ b}</td><td>${tipo([[-INF, 7, false, true]], "Semirrecta cerrada hacia la izquierda")}</td></tr>
  </tbody>
</table></div>
<aside class="nota">El infinito nunca es un número, así que junto a ±∞ siempre va paréntesis.</aside>

<h3>Valor absoluto</h3>
<p>El valor absoluto de un número es su distancia al 0: |a| = a si a ≥ 0, y |a| = −a si a &lt; 0. Así |5| = 5 y |−5| = 5.</p>
<p>Por eso |x − a| es la distancia entre <em>x</em> y <em>a</em>, y las desigualdades con valor absoluto se convierten en intervalos:</p>
<ul>
  <li>|x| ≤ 3 → los puntos a distancia de 0 menor o igual que 3 → [−3, 3]</li>
  <li>|x − 2| &lt; 1 → a menos de 1 unidad del 2 → (1, 3)</li>
  <li>|x| &gt; 2 → a más de 2 unidades del 0 → (−∞, −2) ∪ (2, +∞)</li>
</ul>
${recta({ min: -4, max: 4, segs: [[-INF, -2, false, false], [2, INF, false]], label: "Unión de menos infinito a menos 2 abierto y de 2 a infinito abierto" })}

<h3>Unión e intersección</h3>
<p>La <strong>unión</strong> A ∪ B reúne los puntos que están en A <em>o</em> en B. La <strong>intersección</strong> A ∩ B se queda con los que están en A <em>y</em> en B a la vez. Lo más seguro es dibujar los dos intervalos en la misma recta y leer el resultado.</p>
<div class="ejemplo">
  <p class="ej-t">Ejemplo</p>
  <p>A = [−2, 3] y B = (1, 6).</p>
  ${recta({ min: -3, max: 7, segs: [[-2, 3, true, true]], label: "Intervalo de menos 2 a 3 cerrado" })}
  ${recta({ min: -3, max: 7, segs: [[1, 6, false, false]], label: "Intervalo de 1 a 6 abierto" })}
  <p>A ∪ B = [−2, 6): empieza en el −2 de A (incluido) y acaba en el 6 de B (excluido).</p>
  <p>A ∩ B = (1, 3]: la parte común empieza en el 1 de B (excluido) y acaba en el 3 de A (incluido).</p>
  ${recta({ min: -3, max: 7, segs: [[1, 3, false, true]], label: "Intersección: de 1 abierto a 3 cerrado" })}
  <p>Si no hay parte común, la intersección es vacía: [0, 2] ∩ [4, 5] = ∅. Y la unión [0, 2] ∪ [4, 5] se deja indicada, porque no es un único intervalo.</p>
</div>

<h2>Notación científica</h2>
<p>Un número está en <strong>notación científica</strong> si se escribe como <em>a</em> · 10<sup><em>n</em></sup>, con 1 ≤ |a| &lt; 10 y <em>n</em> entero. <em>a</em> es la <strong>mantisa</strong> y <em>n</em> el <strong>orden de magnitud</strong>. Sirve para escribir cantidades muy grandes o muy pequeñas.</p>
<ul>
  <li>Se mueve la coma hasta dejar una sola cifra entera distinta de 0.</li>
  <li>El exponente es el número de lugares que se ha movido: positivo si el número era grande (≥ 10) y negativo si era menor que 1.</li>
</ul>
<div class="ejemplo">
  <p class="ej-t">Ejemplo</p>
  <p>47 300 000 = 4,73 · 10<sup>7</sup>&emsp;&emsp;0,000 062 = 6,2 · 10<sup>−5</sup></p>
</div>

<h3>Operaciones</h3>
<ul>
  <li><strong>Producto y cociente</strong>: se operan las mantisas por un lado y las potencias de 10 por otro.<br>(3 · 10<sup>5</sup>) · (4 · 10<sup>−2</sup>) = 12 · 10<sup>3</sup> = 1,2 · 10<sup>4</sup><br>(6 · 10<sup>8</sup>) : (1,5 · 10<sup>3</sup>) = 4 · 10<sup>5</sup></li>
  <li><strong>Suma y resta</strong>: primero se pasan al mismo orden de magnitud.<br>3,2 · 10<sup>5</sup> + 4,1 · 10<sup>4</sup> = 3,2 · 10<sup>5</sup> + 0,41 · 10<sup>5</sup> = 3,61 · 10<sup>5</sup></li>
</ul>
<aside class="nota">Si la mantisa del resultado se sale de [1, 10), como el 12 de arriba, hay que reajustarla: 12 · 10<sup>3</sup> = 1,2 · 10<sup>4</sup>.</aside>

<h2>Aproximaciones y errores</h2>
<p>Muchas veces trabajamos con un valor cercano al real porque el real tiene infinitas cifras o porque viene de una medida. Para aproximar a un orden (décimas, centésimas…):</p>
<ul>
  <li><strong>Truncamiento</strong> (por defecto): se eliminan las cifras a partir de ese orden.</li>
  <li><strong>Por exceso</strong>: se eliminan y se suma una unidad a la última cifra que queda.</li>
  <li><strong>Redondeo</strong>: se elige la más cercana de las dos. Si la primera cifra que se quita es 5 o más, se redondea hacia arriba.</li>
</ul>
<div class="tabla"><table>
  <thead><tr><th>Número</th><th>Truncamiento</th><th>Por exceso</th><th>Redondeo</th></tr></thead>
  <tbody>
    <tr><td>7,4651 a las centésimas</td><td>7,46</td><td>7,47</td><td>7,47</td></tr>
    <tr><td>5,3846 a las centésimas</td><td>5,38</td><td>5,39</td><td>5,38</td></tr>
  </tbody>
</table></div>
<p>Las <strong>cifras significativas</strong> son las que hay desde la primera distinta de cero hasta la última que se escribe: 0,0305 tiene 3 y 12,40 tiene 4.</p>

<h3>Error absoluto y relativo</h3>
<div class="formula">E<sub>a</sub> = |V<sub>real</sub> − V<sub>aprox</sub>|&emsp;&emsp;E<sub>r</sub> = ${fr("E<sub>a</sub>", "|V<sub>real</sub>|")}</div>
<p>El error absoluto tiene las mismas unidades que la medida. El relativo no tiene unidades y dice cuánto se falla por cada unidad medida; multiplicado por 100 da el porcentaje de error. Es el que permite comparar la calidad de dos aproximaciones.</p>
<div class="ejemplo">
  <p class="ej-t">Ejemplo</p>
  <p>Al redondear 7,4651 a 7,47: E<sub>a</sub> = |7,4651 − 7,47| = 0,0049 y E<sub>r</sub> = 0,0049 / 7,4651 ≈ 0,00066, es decir, un 0,066 %.</p>
  <p>Fallar 1 cm al medir una mesa de 2 m (0,5 %) es mucho mejor que fallar 1 cm al medir un lápiz de 15 cm (6,7 %), aunque el error absoluto sea el mismo.</p>
</div>

<h3>Cotas de error</h3>
<p>Cuando no conocemos el valor real no podemos calcular el error exacto, pero sí acotarlo.</p>
<ul>
  <li>Al <strong>redondear</strong> a un orden, el error absoluto no supera media unidad de ese orden: a las décimas, E<sub>a</sub> ≤ 0,05; a las centésimas, E<sub>a</sub> ≤ 0,005. En general, E<sub>a</sub> ≤ ${fr("1", "2 · 10<sup>n</sup>")} al redondear a <em>n</em> decimales.</li>
  <li>Al <strong>truncar</strong>, el error es menor que una unidad de ese orden.</li>
  <li>Si ε es una cota del error absoluto, una cota del relativo es E<sub>r</sub> &lt; ${fr("ε", "V<sub>aprox</sub> − ε")}.</li>
</ul>
<div class="ejemplo">
  <p class="ej-t">Ejemplo</p>
  <p>${rt("3")} ≈ 1,73 redondeando a las centésimas. Cota del error absoluto: ε = 0,005. Cota del relativo: ${fr("0,005", "1,73 − 0,005")} ≈ 0,0029, menos de un 0,29 %.</p>
</div>

<h2>Radicales</h2>
<p>La <strong>raíz n-ésima</strong> de un número <em>a</em> es un número <em>b</em> que cumple <em>b</em><sup><em>n</em></sup> = <em>a</em>. Se escribe ${rt("<em>a</em>", "n")} = <em>b</em>; <em>n</em> es el <strong>índice</strong> y <em>a</em> el <strong>radicando</strong>. La radicación deshace la potenciación.</p>
<div class="tabla"><table>
  <thead><tr><th>Radicando</th><th>Índice impar</th><th>Índice par</th></tr></thead>
  <tbody>
    <tr><td>a &gt; 0</td><td>una raíz, positiva</td><td>dos raíces, opuestas</td></tr>
    <tr><td>a = 0</td><td colspan="2">una raíz: 0</td></tr>
    <tr><td>a &lt; 0</td><td>una raíz, negativa</td><td>ninguna raíz real</td></tr>
  </tbody>
</table></div>
<div class="ejemplo">
  <p class="ej-t">Ejemplo</p>
  <p>49 tiene dos raíces cuadradas, 7 y −7, porque las dos al cuadrado dan 49. Cuando se escribe ${rt("49")} sin más se entiende la positiva, 7, que es la que da la calculadora.</p>
  <p>${rt("−27", "3")} = −3, porque (−3)³ = −27. En cambio ${rt("−16", "4")} no existe en ℝ: ninguna cuarta potencia es negativa.</p>
</div>

<h3>Potencias de exponente fraccionario</h3>
<div class="formula"><em>a</em><sup>m/n</sup> = ${rt("<em>a</em><sup>m</sup>", "n")}</div>
<p>Así 5<sup>2/3</sup> = ${rt("25", "3")} y ${rt("3<sup>5</sup>", "4")} = 3<sup>5/4</sup>. Escribir los radicales como potencias permite usar las reglas de siempre: multiplicar potencias de igual base es sumar exponentes, etc.</p>
<p>Dos radicales son <strong>equivalentes</strong> si, escritos como potencias de la misma base, sus exponentes son fracciones equivalentes: ${rt("2<sup>4</sup>", "6")} = 2<sup>4/6</sup> = 2<sup>2/3</sup> = ${rt("4", "3")}.</p>
<aside class="nota"><strong>Cuidado con las bases negativas:</strong> ${rt("−1", "3")} y ${rt("(−1)<sup>2</sup>", "6")} tienen exponentes equivalentes, pero el primero vale −1 y el segundo es ${rt("1", "6")} = 1. Al simplificar con bases negativas hay que comprobar el resultado.</aside>

<h3>Simplificar y extraer factores</h3>
<p>Simplificar un radical es dejarlo con el menor índice posible y sacar fuera todos los factores que se pueda.</p>
<ul>
  <li>Reducir el índice: ${rt("27", "6")} = ${rt("3<sup>3</sup>", "6")} = 3<sup>3/6</sup> = 3<sup>1/2</sup> = ${rt("3")}.</li>
  <li>Extraer factores: se descompone el radicando y cada grupo de tantos factores iguales como indica el índice sale fuera.<br>${rt("72")} = ${rt("2<sup>3</sup> · 3<sup>2</sup>")} = 2 · 3 · ${rt("2")} = 6${rt("2")}&emsp;&emsp;${rt("250", "3")} = ${rt("2 · 5<sup>3</sup>", "3")} = 5${rt("2", "3")}&emsp;&emsp;${rt("32", "4")} = ${rt("2<sup>5</sup>", "4")} = 2${rt("2", "4")}</li>
</ul>

<h3>Reducir a índice común</h3>
<p>Se buscan radicales equivalentes con el mismo índice, que es el mínimo común múltiplo de los índices. Para ${rt("3")} y ${rt("2", "3")}, m.c.m.(2, 3) = 6:</p>
<div class="formula">${rt("3")} = 3<sup>3/6</sup> = ${rt("27", "6")}&emsp;&emsp;${rt("2", "3")} = 2<sup>2/6</sup> = ${rt("4", "6")}</div>
<p>Esto sirve para comparar radicales: como 27 &gt; 4, ${rt("3")} &gt; ${rt("2", "3")}.</p>

<h2>Operaciones con radicales</h2>
<ul>
  <li><strong>Sumar y restar</strong>: solo se pueden agrupar radicales <strong>semejantes</strong>, con igual índice e igual radicando. Muchas veces hay que extraer factores antes para que lo sean.<br>${rt("12")} + ${rt("75")} − ${rt("27")} = 2${rt("3")} + 5${rt("3")} − 3${rt("3")} = 4${rt("3")}</li>
  <li><strong>Multiplicar y dividir</strong> con el mismo índice: ${rt("a", "n")} · ${rt("b", "n")} = ${rt("a · b", "n")} y ${rt("a", "n")} : ${rt("b", "n")} = ${rt("a : b", "n")}.<br>${rt("6")} · ${rt("15")} = ${rt("90")} = 3${rt("10")}&emsp;&emsp;${rt("54", "3")} : ${rt("2", "3")} = ${rt("27", "3")} = 3</li>
  <li>Con <strong>índices distintos</strong>, se reduce a índice común o se pasa a potencias: ${rt("2")} · ${rt("2", "3")} = 2<sup>1/2 + 1/3</sup> = 2<sup>5/6</sup> = ${rt("32", "6")}.</li>
  <li><strong>Potencia de un radical</strong>: (${rt("a", "n")})<sup>m</sup> = ${rt("a<sup>m</sup>", "n")}. Por ejemplo (${rt("4", "3")})² = ${rt("16", "3")} = 2${rt("2", "3")}.</li>
  <li><strong>Raíz de una raíz</strong>: se multiplican los índices. ${rt(rt("5", "3"))} = ${rt("5", "6")}.</li>
</ul>
<aside class="nota"><strong>Error frecuente:</strong> ${rt("a + b")} no es ${rt("a")} + ${rt("b")}. Compruébalo: ${rt("9 + 16")} = ${rt("25")} = 5, pero ${rt("9")} + ${rt("16")} = 7.</aside>

<h2>Racionalización</h2>
<p><strong>Racionalizar</strong> es transformar una fracción con raíces en el denominador en otra equivalente sin ellas. Se multiplica arriba y abajo por la expresión adecuada.</p>

<h3>Una sola raíz en el denominador</h3>
<p>Para ${fr("a", rt("b<sup>m</sup>", "n"))} se multiplica por ${rt("b<sup>n−m</sup>", "n")}, porque así abajo queda ${rt("b<sup>n</sup>", "n")} = b.</p>
<div class="ejemplo">
  <p class="ej-t">Ejemplos</p>
  <p>${fr("5", rt("3"))} = ${fr("5" + rt("3"), rt("3") + " · " + rt("3"))} = ${fr("5" + rt("3"), "3")}</p>
  <p>${fr("6", rt("2", "3"))} = ${fr("6" + rt("2<sup>2</sup>", "3"), rt("2", "3") + " · " + rt("2<sup>2</sup>", "3"))} = ${fr("6" + rt("4", "3"), "2")} = 3${rt("4", "3")}</p>
  <p>${fr("2", rt("3<sup>2</sup>", "5"))} = ${fr("2" + rt("3<sup>3</sup>", "5"), rt("3<sup>5</sup>", "5"))} = ${fr("2" + rt("27", "5"), "3")}</p>
</div>

<h3>Binomios con raíces cuadradas</h3>
<p>Si el denominador es de la forma b ± ${rt("c")} o ${rt("b")} ± ${rt("c")}, se multiplica por su <strong>conjugado</strong> (el mismo binomio con el signo central cambiado). Al usar (x + y)(x − y) = x² − y², las raíces desaparecen.</p>
<div class="ejemplo">
  <p class="ej-t">Ejemplos</p>
  <p>${fr("3", "2 + " + rt("3"))} = ${fr("3(2 − " + rt("3") + ")", "(2 + " + rt("3") + ")(2 − " + rt("3") + ")")} = ${fr("3(2 − " + rt("3") + ")", "4 − 3")} = 6 − 3${rt("3")}</p>
  <p>${fr(rt("2"), rt("5") + " − " + rt("3"))} = ${fr(rt("2") + "(" + rt("5") + " + " + rt("3") + ")", "5 − 3")} = ${fr(rt("10") + " + " + rt("6"), "2")}</p>
</div>

<h2>Logaritmos</h2>
<p>Dados dos reales positivos <em>a</em> y <em>b</em>, con <em>a</em> ≠ 1, el <strong>logaritmo en base <em>a</em> de <em>b</em></strong> es el exponente al que hay que elevar <em>a</em> para obtener <em>b</em>:</p>
<div class="formula">log<sub>a</sub> b = c  ⟺  a<sup>c</sup> = b</div>
<ul>
  <li>Los <strong>logaritmos decimales</strong> tienen base 10 y se escriben sin base: log 1000 = 3, log 0,01 = −2.</li>
  <li>Los <strong>logaritmos neperianos</strong> tienen base <em>e</em> y se escriben ln: ln <em>e</em><sup>4</sup> = 4.</li>
</ul>
<div class="ejemplo">
  <p class="ej-t">Ejemplos</p>
  <p>log<sub>3</sub> 81 = 4, porque 3<sup>4</sup> = 81.</p>
  <p>log<sub>2</sub> ${fr("1", "8")} = −3, porque 2<sup>−3</sup> = ${fr("1", "8")}.</p>
  <p>ln ${rt("<em>e</em>")} = ${fr("1", "2")}, porque ${rt("<em>e</em>")} = <em>e</em><sup>1/2</sup>.</p>
  <p>log<sub>4</sub> 8: buscamos 4<sup>x</sup> = 8, es decir 2<sup>2x</sup> = 2<sup>3</sup>, así que x = ${fr("3", "2")}.</p>
</div>
<aside class="nota">No existen el logaritmo de 0 ni el de un número negativo: ninguna potencia de base positiva da 0 ni un resultado negativo.</aside>

<h3>Propiedades</h3>
<div class="tabla"><table>
  <tbody>
    <tr><td>Logaritmo de 1 y de la base</td><td>log<sub>a</sub> 1 = 0&emsp;&emsp;log<sub>a</sub> a = 1</td></tr>
    <tr><td>Producto</td><td>log<sub>a</sub> (b · c) = log<sub>a</sub> b + log<sub>a</sub> c</td></tr>
    <tr><td>Cociente</td><td>log<sub>a</sub> ${fr("b", "c")} = log<sub>a</sub> b − log<sub>a</sub> c</td></tr>
    <tr><td>Potencia</td><td>log<sub>a</sub> b<sup>n</sup> = n · log<sub>a</sub> b</td></tr>
    <tr><td>Cambio de base</td><td>log<sub>a</sub> b = ${fr("log<sub>c</sub> b", "log<sub>c</sub> a")}</td></tr>
  </tbody>
</table></div>
<div class="ejemplo">
  <p class="ej-t">Ejemplos</p>
  <p>log<sub>6</sub> 4 + log<sub>6</sub> 9 = log<sub>6</sub> 36 = 2</p>
  <p>log<sub>2</sub> 80 − log<sub>2</sub> 5 = log<sub>2</sub> 16 = 4</p>
  <p>log<sub>5</sub> ${rt("125")} = ${fr("1", "2")} · log<sub>5</sub> 5<sup>3</sup> = ${fr("3", "2")}</p>
  <p>Con la calculadora: log<sub>2</sub> 7 = ${fr("log 7", "log 2")} ≈ ${fr("0,8451", "0,3010")} ≈ 2,807</p>
  <p>Sabiendo que log 2 ≈ 0,3010: log 5 = log ${fr("10", "2")} = 1 − 0,3010 = 0,6990.</p>
</div>

<h2>Actividades</h2>
<p>Intenta cada ejercicio antes de abrir la solución.</p>

<h3>Racionales e irracionales</h3>
<ol>
  <li>Halla el representante canónico de ${fr("−24", "36")} y de ${fr("45", "−60")}.
    ${sol(`${fr("−24", "36")} = ${fr("−2", "3")} (dividiendo entre 12) y ${fr("45", "−60")} = ${fr("−3", "4")} (dividiendo entre 15 y pasando el signo al numerador).`)}</li>
  <li>Escribe la fracción generatriz de 0,${per("4")}, de 2,1${per("6")} y de 3,${per("27")}.
    ${sol(`0,${per("4")} = ${fr("4", "9")}<br>2,1${per("6")} = ${fr("216 − 21", "90")} = ${fr("195", "90")} = ${fr("13", "6")}<br>3,${per("27")} = ${fr("327 − 3", "99")} = ${fr("324", "99")} = ${fr("36", "11")}`)}</li>
  <li>Di el conjunto más pequeño al que pertenece cada número: 0,121121112…, ${fr("22", "7")}, ${rt("49")}, ${fr("π", "2")}, −${rt("16")}, 1,0${per("3")}.
    ${sol(`0,121121112… es irracional (no hay periodo). ${fr("22", "7")} es racional. ${rt("49")} = 7 es natural. ${fr("π", "2")} es irracional. −${rt("16")} = −4 es entero. 1,0${per("3")} es racional (periódico mixto).`)}</li>
  <li>Calcula 1,${per("3")} + 0,${per("6")} pasando antes a fracción.
    ${sol(`${fr("12", "9")} + ${fr("6", "9")} = ${fr("18", "9")} = 2`)}</li>
</ol>

<h3>Recta real e intervalos</h3>
<ol start="5">
  <li>Explica cómo representar ${rt("10")} en la recta real.
    ${sol(`10 = 3² + 1². Se dibuja un triángulo rectángulo con un cateto de 0 a 3 sobre la recta y otro de longitud 1 perpendicular en el 3. La hipotenusa mide ${rt("10")}; con centro en 0 se lleva a la recta con un arco.`)}</li>
  <li>Escribe como intervalo {x : |x + 1| ≤ 2}.
    ${sol(`|x + 1| = |x − (−1)| es la distancia a −1. Los puntos a distancia menor o igual que 2 de −1 forman [−3, 1].${recta({ min: -4, max: 2, segs: [[-3, 1, true, true]], label: "Intervalo de menos 3 a 1 cerrado" })}`)}</li>
  <li>Calcula (−∞, 4] ∩ (1, 7) y [−5, 0) ∪ [−2, 3].
    ${sol(`(−∞, 4] ∩ (1, 7) = (1, 4]<br>[−5, 0) ∪ [−2, 3] = [−5, 3]`)}</li>
  <li>Ordena de menor a mayor: ${rt("2")}, 1,4${per("1")}, ${fr("17", "12")} y 1,41.
    ${sol(`1,41 &lt; 1,4${per("1")} = 1,4111… &lt; ${fr("17", "12")} = 1,41666… Como ${rt("2")} = 1,41421…, el orden es 1,41 &lt; 1,4${per("1")} &lt; ${rt("2")} &lt; ${fr("17", "12")}.`)}</li>
</ol>

<h3>Notación científica y errores</h3>
<ol start="9">
  <li>Escribe en notación científica 0,000 000 81 y 93 000 000 000.
    ${sol(`8,1 · 10<sup>−7</sup> y 9,3 · 10<sup>10</sup>`)}</li>
  <li>Calcula (2,5 · 10<sup>6</sup>) · (4 · 10<sup>−9</sup>) y 9 · 10<sup>4</sup> + 3 · 10<sup>3</sup>.
    ${sol(`10 · 10<sup>−3</sup> = 1 · 10<sup>−2</sup><br>9 · 10<sup>4</sup> + 0,3 · 10<sup>4</sup> = 9,3 · 10<sup>4</sup>`)}</li>
  <li>Redondea ${fr("2", "3")} a las centésimas y calcula los errores absoluto y relativo.
    ${sol(`${fr("2", "3")} = 0,666… ≈ 0,67. E<sub>a</sub> = |0,666… − 0,67| = 0,00333… = ${fr("1", "300")}. E<sub>r</sub> = ${fr("1/300", "2/3")} = ${fr("1", "200")} = 0,005, un 0,5 %.`)}</li>
  <li>La población de una ciudad, redondeada a los millares, es de 48 000 habitantes. Da una cota del error absoluto y otra del relativo.
    ${sol(`Al redondear a los millares el error no supera media unidad de ese orden: E<sub>a</sub> ≤ 500 habitantes. E<sub>r</sub> &lt; ${fr("500", "48 000 − 500")} ≈ 0,0105, alrededor de un 1,05 %.`)}</li>
</ol>

<h3>Radicales y racionalización</h3>
<ol start="13">
  <li>Simplifica ${rt("50")} + ${rt("18")} − ${rt("8")}.
    ${sol(`5${rt("2")} + 3${rt("2")} − 2${rt("2")} = 6${rt("2")}`)}</li>
  <li>Opera ${rt("16", "3")} · ${rt("4", "3")} y ${rt("3")} · ${rt("3", "4")}.
    ${sol(`${rt("64", "3")} = 4<br>3<sup>1/2</sup> · 3<sup>1/4</sup> = 3<sup>3/4</sup> = ${rt("27", "4")}`)}</li>
  <li>¿Son equivalentes ${rt("9", "4")} y ${rt("3")}? ¿Y ${rt("8", "6")} y ${rt("2", "3")}?
    ${sol(`${rt("9", "4")} = 3<sup>2/4</sup> = 3<sup>1/2</sup> = ${rt("3")}: sí.<br>${rt("8", "6")} = 2<sup>3/6</sup> = 2<sup>1/2</sup> = ${rt("2")}, que no es ${rt("2", "3")} = 2<sup>1/3</sup>: no.`)}</li>
  <li>Racionaliza ${fr("4", rt("2"))}, ${fr("10", rt("5<sup>3</sup>", "4"))} y ${fr("1", rt("3") + " − 1")}.
    ${sol(`${fr("4" + rt("2"), "2")} = 2${rt("2")}<br>${fr("10" + rt("5", "4"), "5")} = 2${rt("5", "4")}<br>${fr(rt("3") + " + 1", "3 − 1")} = ${fr(rt("3") + " + 1", "2")}`)}</li>
</ol>

<h3>Logaritmos</h3>
<ol start="17">
  <li>Calcula aplicando la definición: log<sub>2</sub> 64, log<sub>3</sub> ${fr("1", "9")}, log<sub>5</sub> 0,04 y ln <em>e</em><sup>5</sup>.
    ${sol(`6, −2, −2 (porque 0,04 = ${fr("1", "25")} = 5<sup>−2</sup>) y 5.`)}</li>
  <li>Halla <em>x</em>: log<sub>x</sub> 49 = 2 y log<sub>2</sub> x = −3.
    ${sol(`x² = 49 y la base ha de ser positiva, así que x = 7.<br>x = 2<sup>−3</sup> = ${fr("1", "8")}.`)}</li>
  <li>Sabiendo que log 2 ≈ 0,3010 y log 3 ≈ 0,4771, calcula log 12, log 1,5 y log 0,6.
    ${sol(`log 12 = 2 log 2 + log 3 ≈ 1,0791<br>log 1,5 = log 3 − log 2 ≈ 0,1761<br>log 0,6 = log 6 − log 10 = log 2 + log 3 − 1 ≈ −0,2219`)}</li>
  <li>Demuestra que log<sub>a</sub> b · log<sub>b</sub> a = 1.
    ${sol(`Con el cambio de base a logaritmos decimales: ${fr("log b", "log a")} · ${fr("log a", "log b")} = 1.`)}</li>
</ol>

<h2>Actividades resueltas</h2>
<p>Problemas tipo resueltos paso a paso. Después de cada uno tienes ejercicios parecidos para practicar.</p>

<h3>Sumar y restar en notación científica</h3>
${resuelto(`Calcula 5,2 · 10<sup>4</sup> − 3,8 · 10<sup>3</sup> + 7,5 · 10<sup>1</sup>.`, [
  `Se pasan todos los sumandos al mayor orden de magnitud, aquí 10<sup>4</sup>, moviendo la coma de las mantisas.
   ${c(`3,8 · 10<sup>3</sup> = 0,38 · 10<sup>4</sup>&emsp;&emsp;7,5 · 10<sup>1</sup> = 0,0075 · 10<sup>4</sup>`)}`,
  `Se operan las mantisas y se conserva la potencia común.
   ${c(`(5,2 − 0,38 + 0,0075) · 10<sup>4</sup> = 4,8275 · 10<sup>4</sup>`)}`,
  `Se comprueba que la mantisa está entre 1 y 10. Lo está, así que el resultado es 4,8275 · 10<sup>4</sup>.`,
])}
<ol start="21">
  <li>Calcula 3,6 · 10<sup>−5</sup> + 2,1 · 10<sup>−3</sup> − 4 · 10<sup>−4</sup>.
    ${sol(`Todo a 10<sup>−3</sup>: (0,036 + 2,1 − 0,4) · 10<sup>−3</sup> = 1,736 · 10<sup>−3</sup>`)}</li>
  <li>Calcula 8,4 · 10<sup>7</sup> − 9,1 · 10<sup>6</sup>.
    ${sol(`(8,4 − 0,91) · 10<sup>7</sup> = 7,49 · 10<sup>7</sup>`)}</li>
</ol>

<h3>Multiplicar y dividir en notación científica</h3>
${resuelto(`Calcula (4,5 · 10<sup>−3</sup> · 6 · 10<sup>7</sup>) : (1,5 · 10<sup>2</sup>).`, [
  `Se agrupan las mantisas por un lado y las potencias de 10 por otro.
   ${c(`(4,5 · 6 : 1,5) · (10<sup>−3</sup> · 10<sup>7</sup> : 10<sup>2</sup>)`)}`,
  `Se opera cada grupo. En las potencias se suman y restan los exponentes.
   ${c(`18 · 10<sup>−3 + 7 − 2</sup> = 18 · 10<sup>2</sup>`)}`,
  `Se ajusta la mantisa, que se ha pasado de 10: 18 · 10<sup>2</sup> = 1,8 · 10<sup>3</sup>.`,
])}
<ol start="23">
  <li>Calcula (2,4 · 10<sup>8</sup> : 3 · 10<sup>−2</sup>) · 5 · 10<sup>−4</sup>.
    ${sol(`(2,4 : 3 · 5) · 10<sup>8 + 2 − 4</sup> = 4 · 10<sup>6</sup>`)}</li>
  <li>Calcula (9 · 10<sup>5</sup> · 2 · 10<sup>−8</sup>) : (6 · 10<sup>3</sup> · 1,5 · 10<sup>−4</sup>).
    ${sol(`Numerador: 18 · 10<sup>−3</sup>. Denominador: 9 · 10<sup>−1</sup>. Cociente: 2 · 10<sup>−2</sup>.`)}</li>
</ol>

<h3>Escribir una expresión como un solo radical</h3>
${resuelto(`Escribe como un solo radical: a) 3<sup>−3/4</sup>&emsp;&emsp;b) ${rt(rt("5", "4"))}&emsp;&emsp;c) ${rt("3" + rt("3", "3"))}`, [
  `Se escribe cada expresión como una potencia de exponente fraccionario positivo.
   ${c(`a) 3<sup>−3/4</sup> = ${fr("1", "3<sup>3/4</sup>")}&emsp;&emsp;b) ${rt(rt("5", "4"))} = (5<sup>1/4</sup>)<sup>1/2</sup> = 5<sup>1/8</sup>&emsp;&emsp;c) ${rt("3" + rt("3", "3"))} = (3<sup>1 + 1/3</sup>)<sup>1/2</sup> = 3<sup>2/3</sup>`)}`,
  `Se vuelve a escribir como radical y, si queda una raíz en el denominador, se racionaliza.
   ${c(`a) ${fr("1", rt("27", "4"))} = ${fr(rt("3", "4"), rt("27", "4") + " · " + rt("3", "4"))} = ${fr(rt("3", "4"), rt("81", "4"))} = ${fr(rt("3", "4"), "3")}`)}
   ${c(`b) ${rt("5", "8")}&emsp;&emsp;c) ${rt("3<sup>2</sup>", "3")} = ${rt("9", "3")}`)}`,
])}
<ol start="25">
  <li>Escribe como un solo radical: 2<sup>−2/3</sup>, ${rt(rt(rt("2", "3")), "3")} y ${rt("2" + rt("2", "4"))}.
    ${sol(`2<sup>−2/3</sup> = ${fr("1", rt("4", "3"))} = ${fr(rt("2", "3"), "2")}<br>${rt(rt(rt("2", "3")), "3")} = 2<sup>1/18</sup> = ${rt("2", "18")}<br>${rt("2" + rt("2", "4"))} = (2<sup>5/4</sup>)<sup>1/2</sup> = 2<sup>5/8</sup> = ${rt("32", "8")}`)}</li>
  <li>¿Es lo mismo −7<sup>1/2</sup> que (−7)<sup>1/2</sup>?
    ${sol(`No. −7<sup>1/2</sup> = −${rt("7")}, porque el exponente solo afecta al 7. En cambio (−7)<sup>1/2</sup> = ${rt("−7")}, que no existe en ℝ.`)}</li>
</ol>

<h3>Introducir factores en un radical</h3>
${resuelto(`Introduce los factores dentro del radical: a) 2x${rt("3x")}&emsp;&emsp;b) 3a<sup>2</sup>${rt("2b", "3")}&emsp;&emsp;c) 2b${rt("ab", "4")}`, [
  `Cada factor de fuera entra elevado al índice de la raíz.
   ${c(`a) ${rt("2<sup>2</sup> · x<sup>2</sup> · 3x")}&emsp;&emsp;b) ${rt("3<sup>3</sup> · a<sup>6</sup> · 2b", "3")}&emsp;&emsp;c) ${rt("2<sup>4</sup> · b<sup>4</sup> · ab", "4")}`)}`,
  `Se multiplica lo que ha quedado dentro.
   ${c(`a) ${rt("12x<sup>3</sup>")}&emsp;&emsp;b) ${rt("54a<sup>6</sup>b", "3")}&emsp;&emsp;c) ${rt("16ab<sup>5</sup>", "4")}`)}`,
])}
<aside class="nota"><strong>Ojo con los signos:</strong> en raíces de índice par solo se pueden meter factores positivos. −2${rt("3")} = −${rt("12")}: el signo se queda fuera.</aside>
<ol start="27">
  <li>Introduce los factores: 5y${rt("2y")}, 2a${rt("3a<sup>3</sup>", "4")} y ab<sup>2</sup>${rt("ab", "3")}.
    ${sol(`${rt("50y<sup>3</sup>")}<br>${rt("16a<sup>4</sup> · 3a<sup>3</sup>", "4")} = ${rt("48a<sup>7</sup>", "4")}<br>${rt("a<sup>3</sup>b<sup>6</sup> · ab", "3")} = ${rt("a<sup>4</sup>b<sup>7</sup>", "3")}`)}</li>
  <li>Introduce el factor en (x + 1)${rt("2")}, con x ≥ −1.
    ${sol(`${rt("2(x + 1)<sup>2</sup>")} = ${rt("2x<sup>2</sup> + 4x + 2")}. Hace falta x + 1 ≥ 0 porque el índice es par.`)}</li>
</ol>

<h3>Racionalizar un producto de radicales en el denominador</h3>
${resuelto(`Racionaliza ${fr("4", rt("2") + " · (3 − " + rt("5") + ")")}.`, [
  `Se multiplica arriba y abajo por lo que elimina cada factor con raíces: ${rt("2")} para el primero y el conjugado 3 + ${rt("5")} para el segundo.
   ${c(`${fr("4" + rt("2") + "(3 + " + rt("5") + ")", rt("2") + " · " + rt("2") + " · (3 − " + rt("5") + ")(3 + " + rt("5") + ")")} = ${fr("4" + rt("2") + "(3 + " + rt("5") + ")", "2 · (9 − 5)")}`)}`,
  `Se simplifica y se reparte.
   ${c(`${fr("4" + rt("2") + "(3 + " + rt("5") + ")", "8")} = ${fr(rt("2") + "(3 + " + rt("5") + ")", "2")} = ${fr("3" + rt("2") + " + " + rt("10"), "2")}`)}`,
])}
<ol start="29">
  <li>Racionaliza ${fr("5", rt("5") + " · " + rt("5", "4"))}.
    ${sol(`${rt("5")} · ${rt("5", "4")} = 5<sup>3/4</sup>, así que ${fr("5", "5<sup>3/4</sup>")} = 5<sup>1/4</sup> = ${rt("5", "4")}.`)}</li>
  <li>Racionaliza ${fr("2", rt("2", "3") + " · (" + rt("3") + " + 1)")}.
    ${sol(`Se multiplica por ${rt("4", "3")} · (${rt("3")} − 1): ${fr("2" + rt("4", "3") + "(" + rt("3") + " − 1)", "2 · (3 − 1)")} = ${fr(rt("4", "3") + "(" + rt("3") + " − 1)", "2")}`)}</li>
  <li>Racionaliza ${fr("1", "(" + rt("2") + " + 1)(" + rt("3") + " − " + rt("2") + ")")}.
    ${sol(`Se multiplica por los dos conjugados: el denominador queda (2 − 1)(3 − 2) = 1, y el resultado es (${rt("2")} − 1)(${rt("3")} + ${rt("2")}) = ${rt("6")} + 2 − ${rt("3")} − ${rt("2")}.`)}</li>
</ol>

<h3>Operar fracciones con radicales</h3>
${resuelto(`Calcula ${fr("3", rt("7") + " − 2")} − ${fr("2", rt("7") + " + " + rt("5"))}.`, [
  `Se racionaliza cada fracción por separado.
   ${c(`${fr("3(" + rt("7") + " + 2)", "7 − 4")} = ${rt("7")} + 2&emsp;&emsp;${fr("2(" + rt("7") + " − " + rt("5") + ")", "7 − 5")} = ${rt("7")} − ${rt("5")}`)}`,
  `Se opera con los resultados, con cuidado de cambiar el signo de todo el segundo término.
   ${c(`(${rt("7")} + 2) − (${rt("7")} − ${rt("5")}) = 2 + ${rt("5")}`)}`,
])}
<ol start="32">
  <li>Calcula ${fr("4", rt("3") + " + 1")} + ${fr("1", "2 − " + rt("3"))}.
    ${sol(`${fr("4(" + rt("3") + " − 1)", "2")} + ${fr("2 + " + rt("3"), "1")} = 2${rt("3")} − 2 + 2 + ${rt("3")} = 3${rt("3")}`)}</li>
  <li>Calcula ${fr(rt("2"), rt("2") + " − 1")} − ${fr(rt("2"), rt("2") + " + 1")}.
    ${sol(`Los denominadores racionalizados valen 1: (2 + ${rt("2")}) − (2 − ${rt("2")}) = 2${rt("2")}`)}</li>
</ol>

<h3>Calcular logaritmos a partir de otros</h3>
${resuelto(`Sabiendo que log 2 ≈ 0,3010 y log 3 ≈ 0,4771, calcula log ${fr("24", rt("0,3", "4"))}.`, [
  `Se escriben los números como productos y cocientes de 2, 3 y 10.
   ${c(`24 = 2<sup>3</sup> · 3&emsp;&emsp;0,3 = ${fr("3", "10")}`)}`,
  `Se aplican las propiedades: cociente, producto y potencia.
   ${c(`log ${fr("24", rt("0,3", "4"))} = 3 log 2 + log 3 − ${fr("1", "4")}(log 3 − log 10)`)}`,
  `Se sustituyen los valores.
   ${c(`0,9030 + 0,4771 − ${fr("1", "4")}(0,4771 − 1) ≈ 1,5108`)}`,
])}
<ol start="34">
  <li>Con los mismos datos, calcula log 7,2 y log ${rt("0,012")}.
    ${sol(`log 7,2 = log ${fr("2<sup>3</sup> · 3<sup>2</sup>", "10")} = 0,9030 + 0,9542 − 1 = 0,8572<br>log ${rt("0,012")} = ${fr("1", "2")}(2 log 2 + log 3 − 3) = ${fr("1", "2")}(−1,9209) ≈ −0,9605`)}</li>
  <li>Sabiendo que log<sub>2</sub> 3 ≈ 1,5850 y log<sub>2</sub> 5 ≈ 2,3219, calcula log<sub>2</sub> ${fr("12" + rt("3"), rt("4", "3"))} y log<sub>2</sub> (5${rt("10")}).
    ${sol(`log<sub>2</sub> ${fr("2<sup>2</sup> · 3 · 3<sup>1/2</sup>", "2<sup>2/3</sup>")} = 2 + ${fr("3", "2")} · 1,5850 − ${fr("2", "3")} ≈ 3,7108<br>log<sub>2</sub> (5 · (2 · 5)<sup>1/2</sup>) = ${fr("3", "2")} · 2,3219 + ${fr("1", "2")} ≈ 3,9829`)}</li>
</ol>
`;
})();
