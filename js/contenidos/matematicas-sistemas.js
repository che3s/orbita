/*
 * Matemáticas, 1º de Bachillerato, tema 3: Sistemas de ecuaciones e inecuaciones.
 * Las ayudas para escribir fórmulas están en js/contenidos/ayudas.js.
 */
(function () {
  const materia = window.PORTAL.materias.find((m) => m.id === "matematicas");
  const tema = materia && materia.temas.find((t) => t.id === "sistemas-ecuaciones");
  if (!tema) return;

  const { fr, rt, sol, c, resuelto, recta, sis, mat, fl, suma, plano } = window.Ayudas;
  const INF = Infinity;
  const E = "&emsp;&emsp;";
  const e = (n) => `E<sub>${n}</sub>`;
  const op = (a, b) => `${e(a)} = ${b}`;
  const lam = "λ";
  const mu = "μ";

  tema.contenido = `
<p>Muchos problemas tienen más de una cantidad desconocida y varias condiciones que las relacionan. Escribir esas condiciones como ecuaciones a la vez es plantear un <strong>sistema</strong>. En este tema resolvemos sistemas de dos y tres incógnitas, aprendemos a saber cuántas soluciones tienen sin resolverlos del todo y terminamos con los sistemas de inecuaciones, cuya solución es un trozo de recta o una región del plano.</p>

<h2>Ecuaciones lineales</h2>
<p>Una <strong>ecuación lineal</strong> es una ecuación de primer grado, con una o varias incógnitas. Todas tienen esta forma:</p>
<div class="formula">a<sub>1</sub>x<sub>1</sub> + a<sub>2</sub>x<sub>2</sub> + … + a<sub>n</sub>x<sub>n</sub> = b</div>
<ul>
  <li>x<sub>1</sub>, x<sub>2</sub>, …, x<sub>n</sub> son las <strong>incógnitas</strong>;</li>
  <li>a<sub>1</sub>, a<sub>2</sub>, …, a<sub>n</sub>, los números que las multiplican, son los <strong>coeficientes</strong>;</li>
  <li>b, el número que va solo, es el <strong>término independiente</strong>.</li>
</ul>
<p>Una <strong>solución</strong> es un conjunto de valores, uno para cada incógnita, que al sustituirlos hacen cierta la igualdad. Una ecuación lineal con dos o más incógnitas tiene infinitas soluciones: se elige libremente el valor de todas menos una y se despeja la que queda.</p>
<div class="ejemplo">
  <p class="ej-t">Ejemplo</p>
  <p>En 2x − 5y + z = 4 las incógnitas son x, y, z; los coeficientes, 2, −5 y 1; el término independiente, 4.</p>
  <p>x = 2, y = 0, z = 0 es una solución, porque 2 · 2 − 5 · 0 + 0 = 4. También lo es x = 1, y = 1, z = 7: 2 − 5 + 7 = 4.</p>
</div>
<aside class="nota">Con dos incógnitas se suelen usar las letras x e y; con tres, x, y, z. Si hay más, se numeran: x<sub>1</sub>, x<sub>2</sub>, x<sub>3</sub>…</aside>

<h2>Sistemas de ecuaciones lineales</h2>
<p>Un <strong>sistema de ecuaciones lineales</strong> es un grupo de dos o más ecuaciones lineales que deben cumplirse a la vez. Una <strong>solución del sistema</strong> es un conjunto de valores de las incógnitas que cumple <strong>todas</strong> las ecuaciones.</p>
<div class="ejemplo">
  <p class="ej-t">Ejemplo</p>
  <p class="ej-q">¿Son solución del sistema ${sis("x + 2y = 5", "2x − y = 5")} los valores x = 3, y = 1? ¿Y x = 1, y = 2?</p>
  <p>Con x = 3, y = 1: 3 + 2 · 1 = 5 ✓ y 2 · 3 − 1 = 5 ✓. Cumple las dos ecuaciones: <strong>es solución</strong>.</p>
  <p>Con x = 1, y = 2: 1 + 2 · 2 = 5 ✓, pero 2 · 1 − 2 = 0 ≠ 5 ✗. Cumple solo la primera: <strong>no es solución</strong>.</p>
</div>

<h2>Sistemas con dos incógnitas</h2>
<p>Un sistema de dos ecuaciones lineales con dos incógnitas se escribe así, donde a<sub>1</sub>, b<sub>1</sub>, c<sub>1</sub>, a<sub>2</sub>, b<sub>2</sub> y c<sub>2</sub> son números reales:</p>
<div class="formula">${sis("a<sub>1</sub>x + b<sub>1</sub>y = c<sub>1</sub>", "a<sub>2</sub>x + b<sub>2</sub>y = c<sub>2</sub>")}</div>
<p>Hay cuatro métodos para resolverlo. Los vamos a aplicar todos al mismo sistema para ver que llegan al mismo resultado.</p>

<h3>Método de sustitución</h3>
<p>Se despeja una incógnita en una de las ecuaciones y se <strong>sustituye</strong> lo que vale en la otra.</p>
${resuelto(`Resuelve por sustitución ${sis("2x + y = 7", "x − 3y = −7")}`, [
  `Se despeja una incógnita en una ecuación. Lo más cómodo es la y de la primera, porque su coeficiente es 1.
   ${c(`2x + y = 7 → y = 7 − 2x`)}`,
  `Se sustituye en la otra ecuación y se resuelve la ecuación de una incógnita que sale.
   ${c(`x − 3(7 − 2x) = −7 → x − 21 + 6x = −7 → 7x = 14 → x = 2`)}`,
  `Se calcula la otra incógnita con la expresión despejada.
   ${c(`y = 7 − 2 · 2 = 3`)}
   La solución es x = 2, y = 3.`,
])}

<h3>Método de igualación</h3>
<p>Se despeja <strong>la misma</strong> incógnita en las dos ecuaciones y se igualan las dos expresiones.</p>
${resuelto(`Resuelve por igualación ${sis("2x + y = 7", "x − 3y = −7")}`, [
  `Se despeja la misma incógnita en las dos. Aquí, la x.
   ${c(`2x + y = 7 → x = ${fr("7 − y", "2")}${E}x − 3y = −7 → x = 3y − 7`)}`,
  `Se igualan y se resuelve.
   ${c(`${fr("7 − y", "2")} = 3y − 7 → 7 − y = 6y − 14 → 21 = 7y → y = 3`)}`,
  `Se sustituye en cualquiera de las dos expresiones.
   ${c(`x = 3 · 3 − 7 = 2`)}
   La solución es x = 2, y = 3.`,
])}

<h3>Método de reducción</h3>
<p>Se multiplican las ecuaciones por los números adecuados para que una incógnita tenga coeficientes <strong>opuestos</strong> (o iguales). Al sumarlas (o restarlas) esa incógnita desaparece.</p>
${resuelto(`Resuelve por reducción ${sis("2x + y = 7", "x − 3y = −7")}`, [
  `Se igualan los coeficientes de una incógnita. Si la primera ecuación se multiplica por 3, la y queda con 3 y −3.
   ${c(`${sis("2x + y = 7", "x − 3y = −7")} ${fl("E<sub>1</sub> · 3")} ${sis("6x + 3y = 21", "x − 3y = −7")}`)}`,
  `Se suman las ecuaciones y se resuelve la que queda.
   ${c(`${suma("6x + 3y = 21", "x − 3y = −7", "7x &emsp;&emsp; = 14")} → x = 2`)}`,
  `Se sustituye en una de las ecuaciones de partida.
   ${c(`2 · 2 + y = 7 → y = 3`)}
   La solución es x = 2, y = 3.`,
])}
<aside class="nota">La reducción es la más rápida cuando los coeficientes de una incógnita ya son <strong>iguales, opuestos o uno múltiplo del otro</strong>. La sustitución va bien cuando alguna incógnita tiene coeficiente 1 o −1.</aside>

<h3>Método gráfico</h3>
<p>Las soluciones de una ecuación lineal con dos incógnitas son los puntos de una <strong>recta</strong>: x = 2, y = 3 es el punto (2, 3). Por eso resolver el sistema es buscar el punto en el que se <strong>cortan</strong> las dos rectas.</p>
${resuelto(`Resuelve gráficamente ${sis("2x + y = 7", "x − 3y = −7")}`, [
  `Se despeja y en cada ecuación y se dan dos valores a x para tener dos puntos de cada recta.
   <div class="tabla"><table>
     <tr><th>Recta</th><th>Despejada</th><th>Puntos</th></tr>
     <tr><td>2x + y = 7</td><td>y = 7 − 2x</td><td>(0, 7) y (2, 3)</td></tr>
     <tr><td>x − 3y = −7</td><td>y = ${fr("x + 7", "3")}</td><td>(−1, 2) y (2, 3)</td></tr>
   </table></div>`,
  `Se dibujan las dos rectas en los mismos ejes.
   ${plano({
     x: [-2, 6], y: [-1, 8], u: 26, label: "Las rectas 2x + y = 7 y x − 3y = −7 se cortan en el punto (2, 3)",
     rectas: [{ a: 2, b: 1, c: 7, k: 1, t: "2x + y = 7" }, { a: 1, b: -3, c: -7, k: 2, t: "x − 3y = −7" }],
     puntos: [{ x: 2, y: 3, t: "(2, 3)" }],
   })}`,
  `El punto de corte es la solución: x = 2, y = 3. Conviene comprobarla en las ecuaciones, porque leer un dibujo siempre tiene algo de imprecisión.`,
])}

<h2>Discusión de un sistema</h2>
<p><strong>Discutir</strong> un sistema es decir cuántas soluciones tiene, sin necesidad de calcularlas. Según eso puede ser:</p>
<ul>
  <li><strong>Compatible</strong>, si tiene solución. Es <strong>determinado</strong> (SCD) si la solución es única e <strong>indeterminado</strong> (SCI) si tiene infinitas.</li>
  <li><strong>Incompatible</strong> (SI), si no tiene ninguna.</li>
</ul>
<p>Con dos incógnitas se ve muy bien en el dibujo: dos rectas en el plano solo pueden cortarse en un punto, ser la misma recta o ser paralelas.</p>
<div class="ejemplo">
  <p class="ej-t">Ejemplo</p>
  <p class="ej-q">Clasifica ${sis("x − y = 1", "x + y = 3")}, ${sis("x − y = 1", "3x − 3y = 3")} y ${sis("x − y = 1", "x − y = −2")}.</p>
  <div class="planos">
    ${plano({ x: [-3, 4], y: [-3, 4], u: 22, ancho: 200, label: "Dos rectas que se cortan en (2, 1)",
      rectas: [{ a: 1, b: -1, c: 1, k: 1 }, { a: 1, b: 1, c: 3, k: 2 }], puntos: [{ x: 2, y: 1 }],
      pie: "a) Se cortan en (2, 1): <strong>compatible determinado</strong>." })}
    ${plano({ x: [-3, 4], y: [-3, 4], u: 22, ancho: 200, label: "Dos rectas coincidentes",
      rectas: [{ a: 1, b: -1, c: 1, k: 1 }, { a: 3, b: -3, c: 3, k: 2, d: true }],
      pie: "b) La segunda es la primera multiplicada por 3: es la misma recta. <strong>Compatible indeterminado</strong>." })}
    ${plano({ x: [-3, 4], y: [-3, 4], u: 22, ancho: 200, label: "Dos rectas paralelas",
      rectas: [{ a: 1, b: -1, c: 1, k: 1 }, { a: 1, b: -1, c: -2, k: 2 }],
      pie: "c) x − y no puede valer 1 y −2 a la vez: rectas paralelas. <strong>Incompatible</strong>." })}
  </div>
</div>
<p>Sin dibujar nada, basta con comparar los cocientes de los coeficientes de ${sis("a<sub>1</sub>x + b<sub>1</sub>y = c<sub>1</sub>", "a<sub>2</sub>x + b<sub>2</sub>y = c<sub>2</sub>")}:</p>
<div class="tabla"><table>
  <tr><th>Condición</th><th>Tipo de sistema</th><th>Rectas</th></tr>
  <tr><td>${fr("a<sub>1</sub>", "a<sub>2</sub>")} ≠ ${fr("b<sub>1</sub>", "b<sub>2</sub>")}</td><td>Compatible determinado</td><td>Se cortan</td></tr>
  <tr><td>${fr("a<sub>1</sub>", "a<sub>2</sub>")} = ${fr("b<sub>1</sub>", "b<sub>2</sub>")} = ${fr("c<sub>1</sub>", "c<sub>2</sub>")}</td><td>Compatible indeterminado</td><td>Coinciden</td></tr>
  <tr><td>${fr("a<sub>1</sub>", "a<sub>2</sub>")} = ${fr("b<sub>1</sub>", "b<sub>2</sub>")} ≠ ${fr("c<sub>1</sub>", "c<sub>2</sub>")}</td><td>Incompatible</td><td>Son paralelas</td></tr>
</table></div>

<h2>Sistemas con tres incógnitas</h2>
<p>Un sistema de tres ecuaciones lineales con tres incógnitas tiene esta forma:</p>
<div class="formula">${sis("a<sub>1</sub>x + b<sub>1</sub>y + c<sub>1</sub>z = d<sub>1</sub>", "a<sub>2</sub>x + b<sub>2</sub>y + c<sub>2</sub>z = d<sub>2</sub>", "a<sub>3</sub>x + b<sub>3</sub>y + c<sub>3</sub>z = d<sub>3</sub>")}</div>
<p>Se puede resolver con la misma idea que la sustitución: se despeja una incógnita en una ecuación y se lleva a las otras dos. Así queda un sistema de dos ecuaciones con dos incógnitas, que ya sabemos resolver.</p>
${resuelto(`Resuelve ${sis("x + y + z = 6", "2x − y + z = 3", "x + 2y − z = 2")}`, [
  `Se despeja una incógnita en una ecuación. La x de la primera tiene coeficiente 1.
   ${c(`x = 6 − y − z`)}`,
  `Se sustituye en las otras dos ecuaciones y se simplifican.
   ${c(`2(6 − y − z) − y + z = 3 → 12 − 3y − z = 3 → 3y + z = 9`)}
   ${c(`(6 − y − z) + 2y − z = 2 → 6 + y − 2z = 2 → y − 2z = −4`)}`,
  `Se resuelve el sistema de dos incógnitas que ha salido, por ejemplo por sustitución.
   ${c(`${sis("3y + z = 9", "y − 2z = −4")} → y = 2z − 4 → 3(2z − 4) + z = 9 → 7z = 21 → z = 3`)}
   ${c(`y = 2 · 3 − 4 = 2`)}`,
  `Se vuelve a la x despejada al principio.
   ${c(`x = 6 − 2 − 3 = 1`)}
   La solución es x = 1, y = 2, z = 3.`,
])}

<h2>Método de Gauss</h2>
<p>Con tres incógnitas, sustituir a mano se vuelve pesado. El <strong>método de Gauss</strong> ordena el trabajo: consiste en transformar el sistema en otro <strong>equivalente</strong> (con las mismas soluciones) que sea <strong>escalonado</strong>, es decir, en el que cada ecuación tenga una incógnita menos que la anterior:</p>
<div class="formula">${sis("ax + by + cz = d", "&emsp;&emsp;b′y + c′z = d′", "&emsp;&emsp;&emsp;&emsp;c″z = d″")}</div>
<p>Un sistema escalonado se resuelve de abajo arriba: la última ecuación da z, la de en medio da y, y la primera da x. Para escalonar se pueden hacer tres transformaciones sin cambiar las soluciones:</p>
<ul>
  <li>Cambiar el orden de dos ecuaciones. Se escribe ${e(1)} ↔ ${e(2)}.</li>
  <li>Multiplicar o dividir una ecuación por un número distinto de 0.</li>
  <li>Sustituir una ecuación por ella más otra multiplicada por un número. Por ejemplo, ${op(3, `${e(3)} − 4${e(1)}`)} significa «la nueva tercera ecuación es la tercera menos cuatro veces la primera».</li>
</ul>
${resuelto(`Resuelve por el método de Gauss ${sis("3x + y − z = 4", "x − y + 2z = 5", "2x + 3y + z = 2")}`, [
  `Se pone arriba una ecuación en la que la x tenga coeficiente 1 o −1. Así no aparecen fracciones al eliminar.
   ${c(`${fl(`${e(1)} ↔ ${e(2)}`)} ${sis("x − y + 2z = 5", "3x + y − z = 4", "2x + 3y + z = 2")}`)}`,
  `Se elimina la x de la segunda y la tercera ecuación restándoles la primera multiplicada por el número adecuado.
   ${c(`${fl([op(2, `${e(2)} − 3${e(1)}`), op(3, `${e(3)} − 2${e(1)}`)])} ${sis("x − y + 2z = 5", "4y − 7z = −11", "5y − 3z = −8")}`)}`,
  `Se elimina la y de la tercera usando la segunda. Como los coeficientes son 4 y 5, se multiplica la tercera por 4 y se le resta la segunda por 5.
   ${c(`${fl(op(3, `4${e(3)} − 5${e(2)}`))} ${sis("x − y + 2z = 5", "4y − 7z = −11", "23z = 23")}`)}`,
  `Se resuelve de abajo arriba.
   ${c(`23z = 23 → z = 1`)}
   ${c(`4y − 7 · 1 = −11 → 4y = −4 → y = −1`)}
   ${c(`x − (−1) + 2 · 1 = 5 → x = 2`)}
   La solución es x = 2, y = −1, z = 1.`,
])}

<h2>Expresión matricial y discusión por Gauss</h2>
<p>Al aplicar Gauss las letras no cambian nunca: solo se transforman los números. Por eso se trabaja más rápido escribiendo solo los coeficientes y los términos independientes en una tabla llamada <strong>matriz ampliada</strong> del sistema. Cada fila es una ecuación y cada columna, una incógnita; la raya separa los términos independientes.</p>
<div class="formula">${sis("a<sub>1</sub>x + b<sub>1</sub>y + c<sub>1</sub>z = d<sub>1</sub>", "a<sub>2</sub>x + b<sub>2</sub>y + c<sub>2</sub>z = d<sub>2</sub>", "a<sub>3</sub>x + b<sub>3</sub>y + c<sub>3</sub>z = d<sub>3</sub>")} → ${mat([
  ["a<sub>1</sub>", "b<sub>1</sub>", "c<sub>1</sub>", "d<sub>1</sub>"],
  ["a<sub>2</sub>", "b<sub>2</sub>", "c<sub>2</sub>", "d<sub>2</sub>"],
  ["a<sub>3</sub>", "b<sub>3</sub>", "c<sub>3</sub>", "d<sub>3</sub>"],
])}</div>
<p>Con las filas se hacen las mismas transformaciones que con las ecuaciones: cambiarlas de orden, multiplicarlas por un número distinto de 0 y sumarles otra fila multiplicada por un número.</p>
${resuelto(`Escribe en forma matricial y resuelve ${sis("x + 2y + z = 3", "2x + 3y − z = 0", "3x − y + 2z = 7")}`, [
  `Se escribe la matriz ampliada.
   ${c(mat([[1, 2, 1, 3], [2, 3, -1, 0], [3, -1, 2, 7]]))}`,
  `La primera fila ya empieza por 1. Se hacen ceros debajo de él.
   ${c(`${fl([op(2, `${e(2)} − 2${e(1)}`), op(3, `${e(3)} − 3${e(1)}`)])} ${mat([[1, 2, 1, 3], [0, -1, -3, -6], [0, -7, -1, -2]])}`)}`,
  `Con la segunda fila se hace cero el segundo número de la tercera.
   ${c(`${fl(op(3, `${e(3)} − 7${e(2)}`))} ${mat([[1, 2, 1, 3], [0, -1, -3, -6], [0, 0, 20, 40]])}`)}`,
  `Se vuelve a escribir como sistema y se resuelve de abajo arriba.
   ${c(`20z = 40 → z = 2${E}−y − 6 = −6 → y = 0${E}x + 0 + 2 = 3 → x = 1`)}
   La solución es x = 1, y = 0, z = 2.`,
])}

<h3>Cómo saber cuántas soluciones tiene</h3>
<p>Cuando la matriz ya está escalonada, la <strong>última fila</strong> dice de qué tipo es el sistema:</p>
<div class="tabla"><table>
  <tr><th>Última fila</th><th>Qué significa</th><th>Tipo</th></tr>
  <tr><td>${mat([[0, 0, "k", "m"]])} con k ≠ 0</td><td>Da el valor de z, y de ahí las demás</td><td>Compatible determinado</td></tr>
  <tr><td>${mat([[0, 0, 0, 0]])}</td><td>Es 0 = 0: la ecuación sobraba</td><td>Compatible indeterminado</td></tr>
  <tr><td>${mat([[0, 0, 0, "m"]])} con m ≠ 0</td><td>Dice 0 = m, que es imposible</td><td>Incompatible</td></tr>
</table></div>
<div class="ejemplo">
  <p class="ej-t">Ejemplo</p>
  <p class="ej-q">Clasifica ${sis("x + y − z = 1", "2x − y + z = 5", "4x + y − z = 9")}.</p>
  ${c(`${mat([[1, 1, -1, 1], [2, -1, 1, 5], [4, 1, -1, 9]])} ${fl([op(2, `${e(2)} − 2${e(1)}`), op(3, `${e(3)} − 4${e(1)}`)])} ${mat([[1, 1, -1, 1], [0, -3, 3, 3], [0, -3, 3, 5]])} ${fl(op(3, `${e(3)} − ${e(2)}`))} ${mat([[1, 1, -1, 1], [0, -3, 3, 3], [0, 0, 0, 2]])}`)}
  <p>La última fila dice 0 = 2. El sistema es <strong>incompatible</strong>: no tiene solución.</p>
</div>

<h2>Sistemas de ecuaciones no lineales</h2>
<p>Un sistema es <strong>no lineal</strong> si alguna de sus ecuaciones no es de primer grado: aparecen cuadrados, productos de incógnitas, fracciones algebraicas, raíces, logaritmos…</p>
<p>No hay un método general. Lo más habitual es <strong>despejar una incógnita en la ecuación más sencilla y sustituir</strong> en la otra. Como al operar se pueden colar soluciones falsas, <strong>siempre se comprueban</strong> en el sistema de partida.</p>
${resuelto(`Resuelve ${sis("2x − y = 1", "x<sup>2</sup> + y<sup>2</sup> = 13")}`, [
  `Se despeja una incógnita en la ecuación lineal.
   ${c(`y = 2x − 1`)}`,
  `Se sustituye en la otra. Sale una ecuación de segundo grado.
   ${c(`x<sup>2</sup> + (2x − 1)<sup>2</sup> = 13 → 5x<sup>2</sup> − 4x − 12 = 0 → x = ${fr("4 ± " + rt("16 + 240"), "10")} = ${fr("4 ± 16", "10")}`)}
   ${c(`x = 2${E}x = −${fr("6", "5")}`)}`,
  `Se calcula la y de cada una.
   ${c(`x = 2 → y = 3${E}x = −${fr("6", "5")} → y = −${fr("12", "5")} − 1 = −${fr("17", "5")}`)}`,
  `Se comprueban. Con (2, 3): 4 + 9 = 13 ✓. Con (−${fr("6", "5")}, −${fr("17", "5")}): ${fr("36", "25")} + ${fr("289", "25")} = ${fr("325", "25")} = 13 ✓. Las dos son válidas.`,
])}
<div class="ejemplo">
  <p class="ej-t">Ejemplo</p>
  <p class="ej-q">Un rectángulo tiene 28 cm de perímetro y 48 cm<sup>2</sup> de área. ¿Cuánto miden sus lados?</p>
  <p>Llamamos x a la base e y a la altura. El perímetro da 2x + 2y = 28, es decir, x + y = 14; el área da xy = 48.</p>
  ${c(`y = 14 − x → x(14 − x) = 48 → x<sup>2</sup> − 14x + 48 = 0 → x = 6 o x = 8`)}
  <p>Si x = 6, y = 8; si x = 8, y = 6. Las dos soluciones son el mismo rectángulo, girado: sus lados miden <strong>6 cm y 8 cm</strong>.</p>
</div>

<h2>Sistemas de inecuaciones con una incógnita</h2>
<p>Un <strong>sistema de inecuaciones</strong> es un grupo de inecuaciones que deben cumplirse a la vez. Con una sola incógnita, se resuelve <strong>cada inecuación por separado</strong> y la solución del sistema es la <strong>parte común</strong> (la intersección) de las soluciones.</p>
${resuelto(`Resuelve ${sis("2x − 1 > 3", "x + 4 ≤ 9")}`, [
  `Se resuelve cada inecuación.
   ${c(`2x − 1 > 3 → 2x > 4 → x > 2 → (2, +∞)`)}
   ${c(`x + 4 ≤ 9 → x ≤ 5 → (−∞, 5]`)}`,
  `Se dibujan las dos soluciones y se toma lo que tienen en común.
   ${recta({ min: -1, max: 7, segs: [[2, INF, false, false]], label: "x mayor que 2" })}
   ${recta({ min: -1, max: 7, segs: [[-INF, 5, false, true]], label: "x menor o igual que 5" })}
   ${recta({ min: -1, max: 7, segs: [[2, 5, false, true]], label: "Intersección: de 2 abierto a 5 cerrado" })}
   La solución es (2, 5].`,
])}
${resuelto(`Resuelve ${sis("x<sup>2</sup> − x − 6 &lt; 0", "x − 1 ≥ 0")}`, [
  `La primera es de segundo grado. Se buscan las raíces y se prueba un punto de cada trozo.
   ${c(`x<sup>2</sup> − x − 6 = 0 → x = 3, x = −2`)}
   ${c(`x = −3: 6 > 0 ✗${E}x = 0: −6 &lt; 0 ✓${E}x = 4: 6 > 0 ✗ → (−2, 3)`)}`,
  `La segunda es inmediata.
   ${c(`x ≥ 1 → [1, +∞)`)}`,
  `Se toma la parte común.
   ${recta({ min: -3, max: 5, segs: [[1, 3, true, false]], label: "Intersección: de 1 cerrado a 3 abierto" })}
   La solución es [1, 3).`,
])}

<h2>Inecuaciones con dos incógnitas</h2>
<p>Una inecuación lineal con dos incógnitas, como x + 2y ≥ 4, tiene como solución una región del plano. La recta x + 2y = 4 parte el plano en dos <strong>semiplanos</strong>; en uno se cumple la desigualdad y en el otro no.</p>
${resuelto(`Resuelve x + 2y ≥ 4.`, [
  `Se dibuja la recta que sale al cambiar la desigualdad por un igual. Basta con dos puntos.
   ${c(`x = 0 → y = 2 → (0, 2)${E}y = 0 → x = 4 → (4, 0)`)}`,
  `Se prueba un punto que no esté en la recta. El (0, 0) es el más cómodo.
   ${c(`0 + 2 · 0 ≥ 4 → 0 ≥ 4 ✗`)}
   El origen no cumple la inecuación, así que la solución es el semiplano en el que <strong>no</strong> está el origen.`,
  `Como la desigualdad es ≥, los puntos de la recta también son solución: se dibuja continua.
   ${plano({
     x: [-2, 6], y: [-2, 5], u: 26, label: "Semiplano por encima de la recta x + 2y = 4, recta incluida",
     zonas: [{ des: [[1, 2, 4, ">="]], k: 1 }],
     rectas: [{ a: 1, b: 2, c: 4, k: 1, t: "x + 2y = 4" }],
     puntos: [{ x: 0, y: 0, t: "(0, 0) ✗" }],
   })}`,
])}
<aside class="nota">Si la desigualdad es <strong>&lt; o &gt;</strong>, la recta no forma parte de la solución y se dibuja <strong>discontinua</strong>. Si es ≤ o ≥, se dibuja continua.</aside>

<h3>Sistemas de inecuaciones con dos incógnitas</h3>
<p>Se resuelve cada inecuación y se dibujan sus semiplanos en los mismos ejes. La solución del sistema es la región en la que se <strong>solapan</strong> todos.</p>
${resuelto(`Resuelve ${sis("x + y ≤ 5", "x − 2y ≤ 2")}`, [
  `Se resuelve cada inecuación por separado.
   ${c(`x + y = 5 pasa por (0, 5) y (5, 0). El (0, 0) cumple 0 ≤ 5 ✓: semiplano del origen.`)}
   ${c(`x − 2y = 2 pasa por (0, −1) y (2, 0). El (0, 0) cumple 0 ≤ 2 ✓: semiplano del origen.`)}`,
  `Se dibujan los dos semiplanos juntos.
   ${plano({
     x: [-2, 7], y: [-3, 6], u: 24, label: "Los dos semiplanos superpuestos",
     zonas: [{ des: [[1, 1, 5, "<="]], k: 1 }, { des: [[1, -2, 2, "<="]], k: 2 }],
     rectas: [{ a: 1, b: 1, c: 5, k: 1, t: "x + y = 5" }, { a: 1, b: -2, c: 2, k: 2, t: "x − 2y = 2" }],
   })}`,
  `La solución es la zona común, con los bordes incluidos porque las dos desigualdades llevan igual. Las rectas se cortan en (4, 1).
   ${plano({
     x: [-2, 7], y: [-3, 6], u: 24, label: "Región solución: por debajo de x + y = 5 y por encima de x − 2y = 2",
     zonas: [{ des: [[1, 1, 5, "<="], [1, -2, 2, "<="]], k: 3 }],
     rectas: [{ a: 1, b: 1, c: 5, k: 1 }, { a: 1, b: -2, c: 2, k: 2 }],
     puntos: [{ x: 4, y: 1, t: "(4, 1)" }],
   })}`,
])}

<h2>Actividades</h2>
<ol>
  <li>Di cuáles son las incógnitas, los coeficientes y el término independiente de 4x − y + 3z = 10, y da una solución.
    ${sol(`Incógnitas x, y, z; coeficientes 4, −1 y 3; término independiente 10. Una solución: x = 1, y = 0, z = 2, porque 4 + 0 + 6 = 10. Hay infinitas más.`)}</li>
  <li>¿Cuáles de estos pares son solución de ${sis("2x + y = 4", "x − y = 5")}?<br>a) x = 3, y = −2${E}b) x = 1, y = 2${E}c) x = 2, y = 0
    ${sol(`a) 6 − 2 = 4 ✓ y 3 + 2 = 5 ✓: sí.<br>b) 2 + 2 = 4 ✓ pero 1 − 2 = −1 ≠ 5: no.<br>c) 4 = 4 ✓ pero 2 ≠ 5: no.`)}</li>
  <li>Resuelve por sustitución y por igualación.<br>a) ${sis("x + 2y = 8", "3x − y = 3")}${E}b) ${sis("2x − 3y = 1", "x + y = 3")}
    ${sol(`a) x = 8 − 2y → 3(8 − 2y) − y = 3 → y = 3, x = 2.<br>b) x = 3 − y → 2(3 − y) − 3y = 1 → y = 1, x = 2.<br>Por igualación sale lo mismo.`)}</li>
  <li>Resuelve por reducción.<br>a) ${sis("3x + 2y = 7", "5x − 2y = 9")}${E}b) ${sis("4x + 3y = 5", "6x + 5y = 7")}
    ${sol(`a) Sumando: 8x = 16 → x = 2; 6 + 2y = 7 → y = ${fr("1", "2")}.<br>b) 3${e(1)} y 2${e(2)}: 12x + 9y = 15 y 12x + 10y = 14. Restando: y = −1; 4x − 3 = 5 → x = 2.`)}</li>
  <li>Simplifica las ecuaciones y resuelve ${sis("2(x − 1) + 3y = 10", "x − (y − 4) = 5")}.
    ${sol(`Queda ${sis("2x + 3y = 12", "x − y = 1")}. x = y + 1 → 2y + 2 + 3y = 12 → y = 2, x = 3.`)}</li>
  <li>Resuelve gráficamente.<br>a) ${sis("x + y = 4", "x − y = 2")}${E}b) ${sis("2x − y = 1", "x + y = 5")}
    ${sol(`a) Rectas por (0, 4) y (4, 0), y por (0, −2) y (2, 0). Se cortan en (3, 1).<br>b) Rectas por (0, −1) y (1, 1), y por (0, 5) y (5, 0). Se cortan en (2, 3).`)}</li>
  <li>Clasifica estos sistemas y resuelve los que sean compatibles determinados.<br>a) ${sis("2x − 4y = 6", "−x + 2y = −3")}${E}b) ${sis("3x + y = 2", "6x + 2y = 1")}${E}c) ${sis("x + 4y = 9", "2x − y = 0")}
    ${sol(`a) ${fr("2", "−1")} = ${fr("−4", "2")} = ${fr("6", "−3")} = −2: compatible indeterminado (la misma recta).<br>b) ${fr("3", "6")} = ${fr("1", "2")} ≠ ${fr("2", "1")}: incompatible (paralelas).<br>c) ${fr("1", "2")} ≠ ${fr("4", "−1")}: compatible determinado. y = 2x → 9x = 9 → x = 1, y = 2.`)}</li>
  <li>¿Para qué valor de m no tiene solución ${sis("2x + 3y = 5", "4x + my = 1")}?
    ${sol(`Hace falta ${fr("2", "4")} = ${fr("3", "m")} → m = 6. Con m = 6, ${fr("5", "1")} ≠ ${fr("1", "2")}, así que es incompatible. Para cualquier otro m es compatible determinado.`)}</li>
  <li>Resuelve por sustitución ${sis("x + y + z = 2", "2x − y = 3", "y + 3z = 5")}.
    ${sol(`De la segunda, y = 2x − 3. En la tercera: 2x − 3 + 3z = 5 → z = ${fr("8 − 2x", "3")}. En la primera, multiplicando por 3: 3x + 6x − 9 + 8 − 2x = 6 → 7x = 7 → x = 1. Entonces y = −1, z = 2.`)}</li>
  <li>Resuelve por el método de Gauss.<br>a) ${sis("x + y − z = 0", "2x − y + z = 3", "x + 3y + 2z = 8")}${E}b) ${sis("2x + y + z = 1", "x − y + 2z = 5", "3x + 2y − z = −4")}
    ${sol(`a) ${op(2, `${e(2)} − 2${e(1)}`)}: −3y + 3z = 3; ${op(3, `${e(3)} − ${e(1)}`)}: 2y + 3z = 8; ${op(3, `3${e(3)} + 2${e(2)}`)}: 15z = 30. z = 2, y = 1, x = 1.<br>b) ${e(1)} ↔ ${e(2)}; ${op(2, `${e(2)} − 2${e(1)}`)}: 3y − 3z = −9, que dividida entre 3 es y − z = −3; ${op(3, `${e(3)} − 3${e(1)}`)}: 5y − 7z = −19; ${op(3, `${e(3)} − 5${e(2)}`)}: −2z = −4. z = 2, y = −1, x = 0.`)}</li>
  <li>Escribe la matriz ampliada, discute y resuelve.<br>a) ${sis("x + 2y − z = 1", "2x + 5y + z = 4", "x + 3y + 2z = 3")}${E}b) ${sis("x + 2y − z = 1", "2x + 5y + z = 4", "x + 3y + 2z = 5")}
    ${sol(`a) ${mat([[1, 2, -1, 1], [2, 5, 1, 4], [1, 3, 2, 3]])} → ${mat([[1, 2, -1, 1], [0, 1, 3, 2], [0, 0, 0, 0]])}<br>Compatible indeterminado. Con z = ${lam}: y = 2 − 3${lam}, x = −3 + 7${lam}.<br>b) La última fila queda ${mat([[0, 0, 0, 2]])}: incompatible.`)}</li>
  <li>Discute por Gauss ${sis("x − y + z = 2", "2x + y − z = 1", "x + 2y + z = 5")} y resuélvelo.
    ${sol(`${mat([[1, -1, 1, 2], [2, 1, -1, 1], [1, 2, 1, 5]])} → ${mat([[1, -1, 1, 2], [0, 3, -3, -3], [0, 3, 0, 3]])} → ${mat([[1, -1, 1, 2], [0, 3, -3, -3], [0, 0, 3, 6]])}<br>Compatible determinado: z = 2, y = 1, x = 1.`)}</li>
  <li>Resuelve.<br>a) ${sis("x − y = 1", "xy = 6")}${E}b) ${sis("x<sup>2</sup> + y<sup>2</sup> = 10", "x + y = 4")}
    ${sol(`a) x = y + 1 → y<sup>2</sup> + y − 6 = 0 → y = 2 o y = −3. Soluciones (3, 2) y (−2, −3).<br>b) y = 4 − x → 2x<sup>2</sup> − 8x + 6 = 0 → x = 1 o x = 3. Soluciones (1, 3) y (3, 1).`)}</li>
  <li>Los catetos de un triángulo rectángulo suman 14 cm y la hipotenusa mide 10 cm. ¿Cuánto miden los catetos?
    ${sol(`${sis("x + y = 14", "x<sup>2</sup> + y<sup>2</sup> = 100")} → x<sup>2</sup> + (14 − x)<sup>2</sup> = 100 → x<sup>2</sup> − 14x + 48 = 0 → x = 6 o x = 8. Los catetos miden 6 cm y 8 cm.`)}</li>
  <li>Resuelve estos sistemas de inecuaciones.<br>a) ${sis("3x − 2 > 4", "x − 7 &lt; 0")}${E}b) ${sis("5 − x ≥ 1", "2x + 3 > −1")}${E}c) ${sis("x<sup>2</sup> − 9 ≤ 0", "x + 1 > 0")}
    ${sol(`a) x > 2 y x &lt; 7 → (2, 7).<br>b) x ≤ 4 y x > −2 → (−2, 4].<br>c) [−3, 3] y (−1, +∞) → (−1, 3].`)}</li>
  <li>Dibuja la región solución de cada inecuación.<br>a) x + y > 3${E}b) 2x − y ≤ 2${E}c) y ≥ 1${E}d) x > 0 (los puntos con abscisa positiva)
    ${sol(`<div class="planos">
      ${plano({ x: [-3, 5], y: [-3, 5], u: 20, ancho: 180, label: "Semiplano por encima de x + y = 3, sin la recta", zonas: [{ des: [[1, 1, 3, ">="]], k: 1 }], rectas: [{ a: 1, b: 1, c: 3, k: 1, d: true }], pie: "a) Recta discontinua; el (0, 0) no cumple." })}
      ${plano({ x: [-3, 5], y: [-3, 5], u: 20, ancho: 180, label: "Semiplano por encima de 2x − y = 2, con la recta", zonas: [{ des: [[2, -1, 2, "<="]], k: 1 }], rectas: [{ a: 2, b: -1, c: 2, k: 1 }], pie: "b) Recta continua; el (0, 0) cumple." })}
      ${plano({ x: [-3, 5], y: [-3, 5], u: 20, ancho: 180, label: "Semiplano por encima de y = 1, con la recta", zonas: [{ des: [[0, 1, 1, ">="]], k: 1 }], rectas: [{ a: 0, b: 1, c: 1, k: 1 }], pie: "c) Todo lo que queda en y = 1 o por encima." })}
      ${plano({ x: [-3, 5], y: [-3, 5], u: 20, ancho: 180, label: "Semiplano a la derecha del eje Y, sin el eje", zonas: [{ des: [[1, 0, 0, ">="]], k: 1 }], rectas: [{ a: 1, b: 0, c: 0, k: 1, d: true }], pie: "d) A la derecha del eje Y, sin el eje." })}
    </div>`)}</li>
  <li>Dibuja la región solución.<br>a) ${sis("x ≥ 0", "y ≥ 0", "x + y ≤ 4")}${E}b) ${sis("y ≥ x", "x + y ≤ 2")}
    ${sol(`<div class="planos">
      ${plano({ x: [-1, 5], y: [-1, 5], u: 24, ancho: 200, label: "Triángulo de vértices (0, 0), (4, 0) y (0, 4)", zonas: [{ des: [[1, 0, 0, ">="], [0, 1, 0, ">="], [1, 1, 4, "<="]], k: 3 }], rectas: [{ a: 1, b: 1, c: 4, k: 1 }], pie: "a) El triángulo de vértices (0, 0), (4, 0) y (0, 4)." })}
      ${plano({ x: [-3, 4], y: [-3, 4], u: 22, ancho: 200, label: "Región por encima de y = x y por debajo de x + y = 2", zonas: [{ des: [[-1, 1, 0, ">="], [1, 1, 2, "<="]], k: 3 }], rectas: [{ a: -1, b: 1, c: 0, k: 1 }, { a: 1, b: 1, c: 2, k: 2 }], puntos: [{ x: 1, y: 1, t: "(1, 1)" }], pie: "b) La cuña que queda a la izquierda de (1, 1)." })}
    </div>`)}</li>
</ol>

<h2>Actividades resueltas</h2>

<h3>Número de soluciones de un sistema de dos incógnitas</h3>
${resuelto(`Discute ${sis("x + 3y = 5", "2x − y = 3")}, ${sis("2x − 6y = 4", "−x + 3y = −2")} y ${sis("2x − 6y = 4", "−x + 3y = 1")}.`, [
  `Se elimina una incógnita por reducción y se mira qué queda.
   ${c(`a) ${op(2, `${e(2)} − 2${e(1)}`)} → −7y = −7`)}
   ${c(`b) ${e(1)} + 2${e(2)} → 0 = 0`)}
   ${c(`c) ${e(1)} + 2${e(2)} → 0 = 6`)}`,
  `Se interpreta el resultado.
   <ul>
     <li>Si queda una ecuación con incógnita (a), el sistema es <strong>compatible determinado</strong>: aquí y = 1, x = 2.</li>
     <li>Si queda una igualdad siempre cierta, como 0 = 0 (b), es <strong>compatible indeterminado</strong>.</li>
     <li>Si queda una igualdad falsa, como 0 = 6 (c), es <strong>incompatible</strong>.</li>
   </ul>`,
])}
<ol start="18">
  <li>Determina el número de soluciones.<br>a) ${sis("4x − 2y = 6", "−2x + y = −3")}${E}b) ${sis("x + y = 3", "x − y = 1")}${E}c) ${sis("6x − 9y = 3", "−2x + 3y = 4")}${E}d) ${sis("x − 2y = 0", "3x − 6y = 1")}
    ${sol(`a) ${e(1)} + 2${e(2)} → 0 = 0: infinitas.<br>b) Sumando, 2x = 4: una sola (x = 2, y = 1).<br>c) ${e(1)} + 3${e(2)} → 0 = 15: ninguna.<br>d) ${e(2)} − 3${e(1)} → 0 = 1: ninguna.`)}</li>
</ol>

<h3>Sistemas con un parámetro</h3>
${resuelto(`Resuelve en función de a el sistema ${sis("x + ay = 3", "2x + 4y = 2")}.`, [
  `Se resuelve como si a fuera un número. Por reducción:
   ${c(`${op(2, `${e(2)} − 2${e(1)}`)} → (4 − 2a)y = −4 → y = ${fr("−4", "4 − 2a")} = ${fr("2", "a − 2")}`)}
   ${c(`x = 3 − a · ${fr("2", "a − 2")} = ${fr("3a − 6 − 2a", "a − 2")} = ${fr("a − 6", "a − 2")}`)}`,
  `Se estudia para qué valores de a tiene sentido. El parámetro está en un denominador, que no puede valer 0.
   <ul>
     <li>Si a ≠ 2, la solución es única: x = ${fr("a − 6", "a − 2")}, y = ${fr("2", "a − 2")}. Compatible determinado.</li>
     <li>Si a = 2, la ecuación era 0 · y = −4, imposible. Incompatible.</li>
   </ul>`,
])}
<ol start="19">
  <li>Resuelve en función del parámetro a.<br>a) ${sis("x + y = 4", "3x + ay = 6")}${E}b) ${sis("ax + y = 1", "x + y = 2")}
    ${sol(`a) ${op(2, `${e(2)} − 3${e(1)}`)}: (a − 3)y = −6. Si a ≠ 3: y = ${fr("6", "3 − a")}, x = ${fr("6 − 4a", "3 − a")}. Si a = 3, incompatible.<br>b) ${e(1)} − ${e(2)}: (a − 1)x = −1. Si a ≠ 1: x = ${fr("1", "1 − a")}, y = ${fr("1 − 2a", "1 − a")}. Si a = 1, incompatible.`)}</li>
</ol>

<h3>Problemas con un sistema de dos ecuaciones</h3>
${resuelto(`En un aparcamiento hay 40 vehículos entre coches y motos, y se cuentan 130 ruedas. ¿Cuántos hay de cada tipo?`, [
  `Se eligen las incógnitas y se traduce cada dato a una ecuación.
   ${c(`x: coches${E}y: motos`)}
   ${c(sis("x + y = 40", "4x + 2y = 130"))}`,
  `Se resuelve. Por reducción, restando a la segunda el doble de la primera:
   ${c(`2x = 50 → x = 25 → y = 15`)}`,
  `Se comprueba que la solución tiene sentido: son números naturales y 4 · 25 + 2 · 15 = 130 ✓. Hay <strong>25 coches y 15 motos</strong>.`,
])}
<ol start="20">
  <li>Las dos cifras de un número suman 9. Si se cambian de orden, el número aumenta en 27. ¿Cuál es?
    ${sol(`Si las cifras son a (decenas) y b (unidades), el número es 10a + b.<br>${sis("a + b = 9", "(10b + a) − (10a + b) = 27")} → ${sis("a + b = 9", "b − a = 3")} → b = 6, a = 3. El número es 36 (63 − 36 = 27 ✓).`)}</li>
</ol>

<h3>Sistemas compatibles indeterminados con tres incógnitas</h3>
${resuelto(`Resuelve ${sis("x + y + z = 4", "2x − y + z = 2", "x − 2y = −2")} y ${sis("x + y − 2z = 3", "2x + 2y − 4z = 6", "−x − y + 2z = −3")}.`, [
  `Se aplica Gauss a los dos.
   ${c(`a) ${mat([[1, 1, 1, 4], [2, -1, 1, 2], [1, -2, 0, -2]])} → ${mat([[1, 1, 1, 4], [0, -3, -1, -6], [0, -3, -1, -6]])} → ${mat([[1, 1, 1, 4], [0, -3, -1, -6], [0, 0, 0, 0]])}`)}
   ${c(`b) ${mat([[1, 1, -2, 3], [2, 2, -4, 6], [-1, -1, 2, -3]])} → ${mat([[1, 1, -2, 3], [0, 0, 0, 0], [0, 0, 0, 0]])}`)}`,
  `Se cuentan los <strong>parámetros</strong> que hacen falta: número de incógnitas menos número de ecuaciones que no se han anulado.
   ${c(`a) 3 − 2 = 1 parámetro${E}b) 3 − 1 = 2 parámetros`)}`,
  `Se da a una incógnita (o a dos) un valor libre y se despejan las demás. Conviene elegir la que evita fracciones.
   ${c(`a) y = ${lam} → −3${lam} − z = −6 → z = 6 − 3${lam} → x = 4 − ${lam} − (6 − 3${lam}) = −2 + 2${lam}`)}
   Solución: x = −2 + 2${lam}, y = ${lam}, z = 6 − 3${lam}, con ${lam} ∈ ℝ. Cada valor de ${lam} da una solución distinta.
   ${c(`b) y = ${lam}, z = ${mu} → x = 3 − ${lam} + 2${mu}`)}
   Solución: x = 3 − ${lam} + 2${mu}, y = ${lam}, z = ${mu}, con ${lam}, ${mu} ∈ ℝ.`,
])}
<ol start="21">
  <li>Resuelve.<br>a) ${sis("x − y + 2z = 1", "2x + y + z = 5", "3x + 3z = 6")}${E}b) ${sis("2x − y + z = 3", "−4x + 2y − 2z = −6", "6x − 3y + 3z = 9")}
    ${sol(`a) La tercera es la suma de las otras dos, así que sobra. ${op(2, `${e(2)} − 2${e(1)}`)}: 3y − 3z = 3 → y = 1 + z. Con z = ${lam}: x = 2 − ${lam}, y = 1 + ${lam}, z = ${lam}.<br>b) Las tres son la misma ecuación. Con x = ${lam}, z = ${mu}: y = 2${lam} + ${mu} − 3.`)}</li>
</ol>

<h3>Discusión de un sistema de tres incógnitas con un parámetro</h3>
${resuelto(`Discute y resuelve según los valores de a ${sis("x + y + z = 1", "x + 2y + 3z = 2", "x + 3y + az = 4")}.`, [
  `Se escribe la matriz ampliada y se escalona. El parámetro va como un número más.
   ${c(`${mat([[1, 1, 1, 1], [1, 2, 3, 2], [1, 3, "a", 4]])} ${fl([op(2, `${e(2)} − ${e(1)}`), op(3, `${e(3)} − ${e(1)}`)])} ${mat([[1, 1, 1, 1], [0, 1, 2, 1], [0, 2, "a − 1", 3]])} ${fl(op(3, `${e(3)} − 2${e(2)}`))} ${mat([[1, 1, 1, 1], [0, 1, 2, 1], [0, 0, "a − 5", 1]])}`)}`,
  `Se discute mirando la última fila, (0 &nbsp;0 &nbsp;a − 5 | 1).
   <ul>
     <li>Si a = 5, queda (0 &nbsp;0 &nbsp;0 | 1), es decir, 0 = 1: <strong>incompatible</strong>.</li>
     <li>Si a ≠ 5, se puede despejar z: <strong>compatible determinado</strong>.</li>
   </ul>`,
  `Se resuelve el caso compatible de abajo arriba.
   ${c(`z = ${fr("1", "a − 5")}${E}y = 1 − 2z = ${fr("a − 7", "a − 5")}${E}x = 1 − y − z = ${fr("1", "a − 5")}`)}`,
])}
<ol start="22">
  <li>Discute y resuelve según los valores de a ${sis("x + y − z = 1", "2x + 3y + z = 4", "x + 2y + az = 3")}.
    ${sol(`Escalonando queda la última fila (0 &nbsp;0 &nbsp;a − 2 | 0).<br>Si a ≠ 2: compatible determinado, (a − 2)z = 0 → z = 0, y = 2, x = −1.<br>Si a = 2: compatible indeterminado. Con z = ${lam}: y = 2 − 3${lam}, x = −1 + 4${lam}.<br>Nunca es incompatible.`)}</li>
</ol>

<h3>Problemas con un sistema de tres ecuaciones</h3>
${resuelto(`Un teatro cobra 30 € por butaca de patio, 20 € por anfiteatro y 50 € por palco. Una noche vende 200 entradas y recauda 5 800 €. Las de patio son el triple que las de palco. ¿Cuántas vende de cada tipo?`, [
  `Se ordenan los datos.
   <div class="tabla"><table>
     <tr><th>Datos conocidos</th><th>Incógnitas</th></tr>
     <tr><td>Se venden 200 entradas</td><td>x: entradas de patio</td></tr>
     <tr><td>Se recaudan 5 800 €</td><td>y: entradas de anfiteatro</td></tr>
     <tr><td>Patio es el triple que palco</td><td>z: entradas de palco</td></tr>
   </table></div>`,
  `Cada dato es una ecuación. La segunda se puede dividir entre 10.
   ${c(`${sis("x + y + z = 200", "30x + 20y + 50z = 5 800", "x = 3z")} → ${sis("x + y + z = 200", "3x + 2y + 5z = 580", "x − 3z = 0")}`)}`,
  `Se resuelve por Gauss.
   ${c(`${mat([[1, 1, 1, 200], [3, 2, 5, 580], [1, 0, -3, 0]])} ${fl([op(2, `${e(2)} − 3${e(1)}`), op(3, `${e(3)} − ${e(1)}`)])} ${mat([[1, 1, 1, 200], [0, -1, 2, -20], [0, -1, -4, -200]])} ${fl(op(3, `${e(3)} − ${e(2)}`))} ${mat([[1, 1, 1, 200], [0, -1, 2, -20], [0, 0, -6, -180]])}`)}
   ${c(`z = 30${E}−y + 60 = −20 → y = 80${E}x = 200 − 80 − 30 = 90`)}`,
  `Se vendieron <strong>90 de patio, 80 de anfiteatro y 30 de palco</strong>. Comprobación: 2 700 + 1 600 + 1 500 = 5 800 € ✓.`,
])}
<ol start="23">
  <li>Ana, Berta y Carlos juntan 120 € para un regalo. Ana pone el doble que Berta y Carlos pone 20 € más que Berta. ¿Cuánto pone cada uno?
    ${sol(`${sis("a + b + c = 120", "a = 2b", "c = b + 20")} → 2b + b + b + 20 = 120 → b = 25. Ana pone 50 €, Berta 25 € y Carlos 45 €.`)}</li>
</ol>

<h3>Sistemas no lineales con radicales</h3>
${resuelto(`Resuelve ${sis(`${rt("2x + y")} = x − 1`, "y = x + 1")}`, [
  `Se sustituye la ecuación sencilla en la que tiene la raíz, para quedarse con una sola incógnita.
   ${c(`${rt("2x + x + 1")} = x − 1 → ${rt("3x + 1")} = x − 1`)}`,
  `Con la raíz sola en un miembro, se eleva al cuadrado.
   ${c(`3x + 1 = x<sup>2</sup> − 2x + 1 → x<sup>2</sup> − 5x = 0 → x(x − 5) = 0 → x = 0, x = 5`)}`,
  `Se calcula la y y se comprueba en el sistema de partida.
   ${c(`x = 5, y = 6: ${rt("16")} = 4 = 5 − 1 ✓`)}
   ${c(`x = 0, y = 1: ${rt("1")} = 1 ≠ 0 − 1 ✗`)}
   La única solución es x = 5, y = 6. La otra apareció al elevar al cuadrado.`,
])}
<ol start="24">
  <li>Resuelve.<br>a) ${sis(`${rt("x + y")} = 5`, "x − y = 1")}${E}b) ${sis(`${rt("x − 1")} = y`, "x + y = 7")}
    ${sol(`a) x + y = 25 y x − y = 1 → x = 13, y = 12. Comprobación: ${rt("25")} = 5 ✓.<br>b) x = 7 − y → ${rt("6 − y")} = y → 6 − y = y<sup>2</sup> → y = 2 o y = −3. Con y = −3 la raíz daría un número negativo ✗. Solución: x = 5, y = 2.`)}</li>
</ol>

<h3>Sistemas no lineales con fracciones algebraicas</h3>
${resuelto(`Resuelve ${sis(`${fr("1", "x")} + ${fr("1", "y")} = ${fr("5", "6")}`, "x + y = 5")}`, [
  `Se reduce a común denominador la ecuación con fracciones.
   ${c(`${fr("y + x", "xy")} = ${fr("5", "6")} → 6(x + y) = 5xy`)}`,
  `Se usa la otra ecuación. Como x + y = 5:
   ${c(`30 = 5xy → xy = 6`)}
   ${c(`y = 5 − x → x(5 − x) = 6 → x<sup>2</sup> − 5x + 6 = 0 → x = 2, x = 3`)}`,
  `Se calculan las y y se comprueba que ninguna solución anula un denominador.
   ${c(`x = 2, y = 3: ${fr("1", "2")} + ${fr("1", "3")} = ${fr("5", "6")} ✓${E}x = 3, y = 2: también ✓`)}
   Las dos soluciones son válidas.`,
])}
<ol start="25">
  <li>Resuelve.<br>a) ${sis(`${fr("1", "x")} − ${fr("1", "y")} = ${fr("1", "6")}`, "y = x + 1")}${E}b) ${sis(`${fr("x", "y + 1")} = 2`, "xy = 4")}
    ${sol(`a) ${fr("y − x", "xy")} = ${fr("1", "6")} y y − x = 1 → xy = 6 → x(x + 1) = 6 → x = 2 o x = −3. Soluciones (2, 3) y (−3, −2).<br>b) x = 2y + 2 → (2y + 2)y = 4 → y<sup>2</sup> + y − 2 = 0 → y = 1 o y = −2. Soluciones (4, 1) y (−2, −2). Ninguna anula y + 1.`)}</li>
</ol>

<h3>Problemas con un sistema de inecuaciones</h3>
${resuelto(`Una pastelería hace tartas y bandejas de pastas. Cada tarta lleva 1 kg de harina y cada bandeja 2 kg, y solo quedan 12 kg. Quiere preparar, en total, al menos 4 cosas. ¿Qué combinaciones puede hacer? ¿Le vale hacer 5 tartas y 3 bandejas? ¿Y 2 tartas y 6 bandejas?`, [
  `Se eligen las incógnitas.
   ${c(`x: tartas${E}y: bandejas`)}`,
  `Se escribe cada condición. Además, no se pueden hacer cantidades negativas.
   ${c(sis("x + 2y ≤ 12", "x + y ≥ 4", "x ≥ 0, y ≥ 0"))}`,
  `Se dibuja cada semiplano y se toma la parte común. x + 2y = 12 pasa por (0, 6) y (12, 0); x + y = 4, por (0, 4) y (4, 0).
   ${plano({
     x: [-1, 13], y: [-1, 7], u: 22, ancho: 360, et: 2, label: "Región solución: cuadrilátero de vértices (4, 0), (12, 0), (0, 6) y (0, 4)",
     zonas: [{ des: [[1, 2, 12, "<="], [1, 1, 4, ">="], [1, 0, 0, ">="], [0, 1, 0, ">="]], k: 3 }],
     rectas: [{ a: 1, b: 2, c: 12, k: 1, t: "x + 2y = 12" }, { a: 1, b: 1, c: 4, k: 2, t: "x + y = 4" }],
     puntos: [{ x: 5, y: 3, t: "(5, 3)" }, { x: 2, y: 6, t: "(2, 6)" }],
   })}
   Vale cualquier punto de la región con coordenadas naturales.`,
  `Se comprueban los dos casos. Con 5 tartas y 3 bandejas: 5 + 6 = 11 ≤ 12 ✓ y 8 ≥ 4 ✓, <strong>sí</strong>. Con 2 y 6: 2 + 12 = 14 &gt; 12 ✗, <strong>no</strong>: le faltaría harina.`,
])}
<ol start="26">
  <li>Una estudiante reparte su tarde entre matemáticas (x horas) y física (y horas). Quiere estudiar más de 3 horas y como mucho 6 en total, y dedicar más tiempo a matemáticas que a física. Dibuja las posibilidades. ¿Le vale 4 h de matemáticas y 1 de física? ¿Y 2 y 3?
    ${sol(`${sis("x + y > 3", "x + y ≤ 6", "x > y", "y ≥ 0")}
    ${plano({ x: [-1, 7], y: [-1, 7], u: 24, ancho: 220, label: "Región entre las rectas x + y = 3 y x + y = 6, por debajo de y = x y por encima del eje X", zonas: [{ des: [[1, 1, 3, ">="], [1, 1, 6, "<="], [1, -1, 0, ">="], [0, 1, 0, ">="]], k: 3 }], rectas: [{ a: 1, b: 1, c: 3, k: 1, d: true, t: "x + y = 3" }, { a: 1, b: 1, c: 6, k: 1, t: "x + y = 6" }, { a: 1, b: -1, c: 0, k: 2, d: true, t: "y = x" }], puntos: [{ x: 4, y: 1, t: "(4, 1)" }, { x: 2, y: 3, t: "(2, 3)" }] })}
    (4, 1): 5 horas y 4 &gt; 1 ✓, sí. (2, 3): estudia menos matemáticas que física ✗, no.`)}</li>
</ol>
`;
})();
