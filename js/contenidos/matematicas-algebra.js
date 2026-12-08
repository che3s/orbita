/*
 * Matemáticas, 1º de Bachillerato, tema 2: Polinomios, ecuaciones e inecuaciones.
 * Las ayudas para escribir fórmulas están en js/contenidos/ayudas.js.
 */
(function () {
  const materia = window.PORTAL.materias.find((m) => m.id === "matematicas");
  const tema = materia && materia.temas.find((t) => t.id === "algebra");
  if (!tema) return;

  const { fr, rt, sol, c, resuelto, recta, ruffini } = window.Ayudas;
  const INF = Infinity;
  const E = "&emsp;&emsp;";

  tema.contenido = `
<p>El álgebra es el idioma con el que se escribe casi todo lo que viene después: funciones, derivadas, geometría… En este tema aprendemos a manejar polinomios con soltura, a descomponerlos en factores y a resolver ecuaciones e inecuaciones de muchos tipos.</p>

<h2>Polinomios</h2>
<p>Un <strong>monomio</strong> es un número (el <strong>coeficiente</strong>) multiplicado por una o varias letras con exponente natural (la <strong>parte literal</strong>). Su grado es la suma de los exponentes: −5x<sup>2</sup>y tiene grado 3. Dos monomios son <strong>semejantes</strong> si tienen la misma parte literal.</p>
<p>Un <strong>polinomio</strong> P(x) es una suma de monomios, que se llaman sus <strong>términos</strong>. Cuando ya se han agrupado los semejantes se dice que está <strong>reducido</strong>, y entonces:</p>
<ul>
  <li>su <strong>grado</strong> es el mayor de los grados de sus términos;</li>
  <li>su <strong>término independiente</strong> es el que no lleva x.</li>
</ul>
<div class="ejemplo">
  <p class="ej-t">Ejemplo</p>
  <p>P(x) = 4x<sup>3</sup> − x + 2x<sup>3</sup> + 7 − 5x<sup>2</sup> se reduce a 6x<sup>3</sup> − 5x<sup>2</sup> − x + 7. Tiene grado 3 y término independiente 7.</p>
</div>
<p>El <strong>valor numérico</strong> de P(x) en x = a, que se escribe P(a), es lo que sale al sustituir x por a. Si P(x) = 3x<sup>3</sup> − 2x + 5, entonces P(−1) = 3 · (−1)<sup>3</sup> − 2 · (−1) + 5 = −3 + 2 + 5 = 4.</p>

<h3>Suma, resta y producto</h3>
<ul>
  <li>Para <strong>sumar o restar</strong> se agrupan los monomios semejantes. Al restar, el signo menos afecta a todos los términos del segundo polinomio.</li>
  <li>Para <strong>multiplicar</strong> se multiplica cada término del primero por cada término del segundo y después se agrupan los semejantes.</li>
</ul>
<div class="ejemplo">
  <p class="ej-t">Ejemplo</p>
  <p>P(x) = 3x<sup>3</sup> − 2x + 5 y Q(x) = x<sup>2</sup> − 4x + 1.</p>
  <p>P(x) + Q(x) = 3x<sup>3</sup> + x<sup>2</sup> − 6x + 6</p>
  <p>P(x) − Q(x) = 3x<sup>3</sup> − x<sup>2</sup> + 2x + 4</p>
  <p>P(x) · Q(x) = 3x<sup>5</sup> − 12x<sup>4</sup> + 3x<sup>3</sup> − 2x<sup>3</sup> + 8x<sup>2</sup> − 2x + 5x<sup>2</sup> − 20x + 5 = 3x<sup>5</sup> − 12x<sup>4</sup> + x<sup>3</sup> + 13x<sup>2</sup> − 22x + 5</p>
</div>
<aside class="nota">El grado de un producto es la suma de los grados: aquí 3 + 2 = 5. En cambio, al sumar o restar el grado puede bajar si se anulan los términos de mayor grado.</aside>

<h2>División de polinomios y regla de Ruffini</h2>
<p>Dividir P(x) entre Q(x) es encontrar un <strong>cociente</strong> C(x) y un <strong>resto</strong> R(x) tales que</p>
<div class="formula">P(x) = Q(x) · C(x) + R(x)</div>
<p>con el grado del resto menor que el del divisor. El grado del cociente es el del dividendo menos el del divisor.</p>
<div class="ejemplo">
  <p class="ej-t">Ejemplo de división larga</p>
  <p>(2x<sup>3</sup> + 3x<sup>2</sup> − 5x + 4) : (x<sup>2</sup> + x − 1)</p>
  <ol class="pasos">
    <li><strong>1.</strong> Se divide el primer término del dividendo entre el primero del divisor: 2x<sup>3</sup> : x<sup>2</sup> = 2x. Es el primer término del cociente.</li>
    <li><strong>2.</strong> Se multiplica 2x por el divisor y se resta: (2x<sup>3</sup> + 3x<sup>2</sup> − 5x + 4) − (2x<sup>3</sup> + 2x<sup>2</sup> − 2x) = x<sup>2</sup> − 3x + 4.</li>
    <li><strong>3.</strong> Se repite con lo que queda: x<sup>2</sup> : x<sup>2</sup> = 1. Restamos (x<sup>2</sup> + x − 1) y queda −4x + 5.</li>
    <li><strong>4.</strong> −4x + 5 tiene grado menor que el divisor, así que paramos. C(x) = 2x + 1 y R(x) = −4x + 5.</li>
  </ol>
  <p>Comprobación: (x<sup>2</sup> + x − 1)(2x + 1) + (−4x + 5) = 2x<sup>3</sup> + 3x<sup>2</sup> − 5x + 4.</p>
</div>

<h3>Regla de Ruffini</h3>
<p>Cuando el divisor es de la forma <strong>x − a</strong>, la división se hace mucho más rápido solo con los coeficientes:</p>
<ol>
  <li>Se escriben los coeficientes del dividendo ordenados, <strong>poniendo 0 en los grados que falten</strong>, y a la izquierda el número a. Ojo: si el divisor es x + 3, entonces a = −3.</li>
  <li>Se baja el primer coeficiente. Se multiplica por a, se escribe debajo del siguiente coeficiente y se suma. Se repite hasta el final.</li>
  <li>Los números de la última fila son los coeficientes del cociente (de un grado menos), y el último es el resto.</li>
</ol>
<div class="ejemplo">
  <p class="ej-t">Ejemplo</p>
  <p>(x<sup>4</sup> − 3x<sup>2</sup> + 2x − 5) : (x − 2). Falta el término en x<sup>3</sup>, así que ponemos un 0.</p>
  ${ruffini([1, 0, -3, 2, -5], [2])}
  <p>Cociente: x<sup>3</sup> + 2x<sup>2</sup> + x + 4.${E}Resto: 3.</p>
</div>

<h3>Teorema del resto</h3>
<p>El resto de dividir P(x) entre x − a es igual a <strong>P(a)</strong>. En el ejemplo anterior, P(2) = 16 − 12 + 4 − 5 = 3, el mismo resto. Así se puede saber el resto sin hacer la división.</p>
<p>Cuando el resto es 0 la división es <strong>exacta</strong>, y entonces P(x) = (x − a) · C(x).</p>

<h2>Raíces de un polinomio</h2>
<p>Un número a es <strong>raíz</strong> de P(x) si P(a) = 0. Buscar las raíces de P(x) es lo mismo que resolver la ecuación P(x) = 0.</p>
<ul>
  <li>Si P(x) tiene coeficientes enteros, sus <strong>raíces enteras</strong> están entre los <strong>divisores del término independiente</strong>. Son los únicos candidatos que hay que probar.</li>
  <li>Un polinomio de grado n tiene <strong>como mucho n raíces</strong>.</li>
  <li>Si P(x) no tiene término independiente, se puede sacar factor común una potencia de x, y 0 es raíz.</li>
  <li>Si los coeficientes suman 0, entonces 1 es raíz, porque P(1) es esa suma.</li>
</ul>
<div class="ejemplo">
  <p class="ej-t">Ejemplo</p>
  <p>Raíces de P(x) = x<sup>4</sup> − x<sup>3</sup> − 7x<sup>2</sup> + x + 6.</p>
  <p>Candidatos: divisores de 6, es decir ±1, ±2, ±3, ±6. Probamos con Ruffini y, cada vez que el resto sale 0, seguimos dividiendo el cociente:</p>
  ${ruffini([1, -1, -7, 1, 6], [1, -1, 3, -2])}
  <p>Las raíces son 1, −1, 3 y −2. Como el grado es 4, no puede haber más.</p>
</div>

<h2>Factorización de polinomios</h2>
<p><strong>Factorizar</strong> es escribir un polinomio como producto de polinomios del menor grado posible. Las herramientas, por este orden:</p>
<ol>
  <li><strong>Sacar factor común</strong> lo que se repita en todos los términos.</li>
  <li>Reconocer <strong>identidades notables</strong>:
    <ul>
      <li>(a + b)<sup>2</sup> = a<sup>2</sup> + 2ab + b<sup>2</sup></li>
      <li>(a − b)<sup>2</sup> = a<sup>2</sup> − 2ab + b<sup>2</sup></li>
      <li>(a + b)(a − b) = a<sup>2</sup> − b<sup>2</sup></li>
    </ul>
  </li>
  <li>Buscar raíces con <strong>Ruffini</strong>: cada raíz a da un factor (x − a).</li>
  <li>Para lo que quede de grado 2, usar la <strong>fórmula de la ecuación de segundo grado</strong>: si ax<sup>2</sup> + bx + c tiene raíces x<sub>1</sub> y x<sub>2</sub>, entonces ax<sup>2</sup> + bx + c = a(x − x<sub>1</sub>)(x − x<sub>2</sub>).</li>
</ol>
<div class="ejemplo">
  <p class="ej-t">Ejemplos</p>
  <p>2x<sup>5</sup> − 8x<sup>3</sup> = 2x<sup>3</sup>(x<sup>2</sup> − 4) = 2x<sup>3</sup>(x − 2)(x + 2)</p>
  <p>x<sup>3</sup> − 3x<sup>2</sup> + 4: probando divisores de 4, x = −1 da 0.</p>
  ${ruffini([1, -3, 0, 4], [-1])}
  <p>Queda x<sup>2</sup> − 4x + 4 = (x − 2)<sup>2</sup>, así que x<sup>3</sup> − 3x<sup>2</sup> + 4 = (x + 1)(x − 2)<sup>2</sup>. La raíz 2 es <strong>doble</strong>.</p>
  <p>2x<sup>2</sup> − x − 1 tiene raíces 1 y −${fr("1", "2")}, así que 2x<sup>2</sup> − x − 1 = 2(x − 1)(x + ${fr("1", "2")}) = (x − 1)(2x + 1).</p>
</div>
<aside class="nota">Hay polinomios sin raíces reales, como x<sup>2</sup> + 1 (nunca vale 0). No se pueden descomponer más y se llaman <strong>irreducibles</strong>. Por ejemplo x<sup>3</sup> + x<sup>2</sup> + x + 1 = (x + 1)(x<sup>2</sup> + 1) ya está factorizado del todo.</aside>

<h2>Fracciones algebraicas</h2>
<p>Una <strong>fracción algebraica</strong> es un cociente de polinomios ${fr("P(x)", "Q(x)")} en el que el denominador no es un número. Se trabaja con ellas igual que con las fracciones numéricas, pero factorizando en lugar de descomponer en primos.</p>

<h3>Simplificar</h3>
<p>Se factorizan numerador y denominador y se tachan los <strong>factores</strong> comunes.</p>
<div class="formula">${fr("x<sup>2</sup> − 9", "x<sup>2</sup> + 6x + 9")} = ${fr("(x − 3)(x + 3)", "(x + 3)<sup>2</sup>")} = ${fr("x − 3", "x + 3")}</div>
<aside class="nota"><strong>Error frecuente:</strong> solo se tachan factores que multiplican a todo. En ${fr("x + 3", "x")} no se puede tachar la x: no es un factor del numerador.</aside>

<h3>Reducir a común denominador</h3>
<p>Se factorizan los denominadores y se toma su <strong>mínimo común múltiplo</strong>: los factores comunes y no comunes con el mayor exponente. Después, cada numerador se multiplica por lo que le falta a su denominador.</p>
<div class="ejemplo">
  <p class="ej-t">Ejemplo</p>
  <p>${fr("2", "x<sup>2</sup> − 1")} y ${fr("x", "x<sup>2</sup> + 2x + 1")}: los denominadores son (x − 1)(x + 1) y (x + 1)<sup>2</sup>, así que el m.c.m. es (x − 1)(x + 1)<sup>2</sup>.</p>
  <p>${fr("2", "x<sup>2</sup> − 1")} = ${fr("2(x + 1)", "(x − 1)(x + 1)<sup>2</sup>")}${E}${fr("x", "x<sup>2</sup> + 2x + 1")} = ${fr("x(x − 1)", "(x − 1)(x + 1)<sup>2</sup>")}</p>
</div>

<h2>Operaciones con fracciones algebraicas</h2>
<ul>
  <li><strong>Sumar y restar</strong>: se reducen a común denominador, se operan los numeradores y se simplifica si se puede.</li>
  <li><strong>Multiplicar</strong>: numerador por numerador y denominador por denominador. Conviene factorizar antes de multiplicar para poder simplificar.</li>
  <li><strong>Dividir</strong>: se multiplica la primera por la inversa de la segunda.</li>
</ul>
<div class="ejemplo">
  <p class="ej-t">Ejemplos</p>
  <p>${fr("1", "x − 2")} + ${fr("3", "x")} − ${fr("6", "x<sup>2</sup> − 2x")} = ${fr("x + 3(x − 2) − 6", "x(x − 2)")} = ${fr("4x − 12", "x(x − 2)")} = ${fr("4(x − 3)", "x(x − 2)")}</p>
  <p>${fr("x<sup>2</sup> − 4", "3x")} · ${fr("6x<sup>2</sup>", "x + 2")} = ${fr("(x − 2)(x + 2) · 6x<sup>2</sup>", "3x(x + 2)")} = 2x(x − 2)</p>
  <p>${fr("x + 1", "x<sup>2</sup> − x")} : ${fr("x<sup>2</sup> − 1", "x")} = ${fr("(x + 1) · x", "x(x − 1) · (x − 1)(x + 1)")} = ${fr("1", "(x − 1)<sup>2</sup>")}</p>
</div>

<h2>Ecuaciones de segundo grado</h2>
<p>Son las que se pueden escribir como <strong>ax<sup>2</sup> + bx + c = 0</strong> con a ≠ 0. Si b y c no son 0 es <strong>completa</strong>; si alguno es 0, <strong>incompleta</strong>.</p>
<div class="tabla"><table>
  <thead><tr><th>Tipo</th><th>Cómo se resuelve</th></tr></thead>
  <tbody>
    <tr><td>Completa: ax<sup>2</sup> + bx + c = 0</td><td>x = ${fr("−b ± " + rt("b<sup>2</sup> − 4ac"), "2a")}</td></tr>
    <tr><td>b = 0: ax<sup>2</sup> + c = 0</td><td>x = ±${rt("−c/a")} (si −c/a ≥ 0)</td></tr>
    <tr><td>c = 0: ax<sup>2</sup> + bx = 0</td><td>x(ax + b) = 0 → x = 0, x = −b/a</td></tr>
    <tr><td>b = c = 0: ax<sup>2</sup> = 0</td><td>x = 0</td></tr>
  </tbody>
</table></div>
<div class="ejemplo">
  <p class="ej-t">Ejemplos</p>
  <p>2x<sup>2</sup> − 7x + 3 = 0 → x = ${fr("7 ± " + rt("49 − 24"), "4")} = ${fr("7 ± 5", "4")} → x<sub>1</sub> = 3, x<sub>2</sub> = ${fr("1", "2")}</p>
  <p>5x<sup>2</sup> − 20 = 0 → x<sup>2</sup> = 4 → x = ±2</p>
  <p>3x<sup>2</sup> + 12x = 0 → 3x(x + 4) = 0 → x = 0, x = −4</p>
</div>
<aside class="nota">En las incompletas no hace falta la fórmula: es más rápido despejar o sacar factor común. Y nunca dividas entre x para «simplificar» 3x<sup>2</sup> = −12x: perderías la solución x = 0.</aside>

<h3>Número de soluciones: el discriminante</h3>
<p>El <strong>discriminante</strong> es lo de dentro de la raíz, Δ = b<sup>2</sup> − 4ac:</p>
<ul>
  <li>Δ &gt; 0 → dos soluciones distintas.</li>
  <li>Δ = 0 → una solución (doble).</li>
  <li>Δ &lt; 0 → ninguna solución real.</li>
</ul>
<p>Por ejemplo, x<sup>2</sup> + 6x + 9 = 0 tiene Δ = 36 − 36 = 0 (una solución, x = −3) y x<sup>2</sup> + x + 5 = 0 tiene Δ = 1 − 20 &lt; 0 (ninguna).</p>

<h3>Suma y producto de las soluciones</h3>
<div class="formula">x<sub>1</sub> + x<sub>2</sub> = ${fr("−b", "a")}${E}x<sub>1</sub> · x<sub>2</sub> = ${fr("c", "a")}</div>
<p>En 2x<sup>2</sup> − 7x + 3 = 0: 3 + ${fr("1", "2")} = ${fr("7", "2")} = ${fr("−(−7)", "2")} y 3 · ${fr("1", "2")} = ${fr("3", "2")}. Sirve para comprobar resultados o para escribir una ecuación conociendo sus soluciones: x<sup>2</sup> − (x<sub>1</sub> + x<sub>2</sub>)x + x<sub>1</sub>x<sub>2</sub> = 0.</p>

<h3>Ecuaciones bicuadradas</h3>
<p>Son de la forma <strong>ax<sup>4</sup> + bx<sup>2</sup> + c = 0</strong>. Con el cambio <strong>z = x<sup>2</sup></strong> se convierten en una de segundo grado. Al final se deshace el cambio: cada z positiva da dos soluciones ±${rt("z")}, z = 0 da x = 0 y una z negativa no da ninguna.</p>
<div class="ejemplo">
  <p class="ej-t">Ejemplos</p>
  <p>x<sup>4</sup> − 13x<sup>2</sup> + 36 = 0 → z<sup>2</sup> − 13z + 36 = 0 → z = 9, z = 4 → x = ±3, x = ±2. Cuatro soluciones.</p>
  <p>x<sup>4</sup> + 3x<sup>2</sup> − 4 = 0 → z = 1, z = −4 → solo x = ±1, porque x<sup>2</sup> = −4 no tiene solución.</p>
</div>
<p>La misma idea sirve para ax<sup>2n</sup> + bx<sup>n</sup> + c = 0 con el cambio z = x<sup>n</sup>. Por ejemplo, x<sup>6</sup> − 9x<sup>3</sup> + 8 = 0 con z = x<sup>3</sup> da z = 8 y z = 1, es decir, x = 2 y x = 1.</p>

<h2>Otros tipos de ecuaciones</h2>

<h3>Con fracciones algebraicas</h3>
<p>Se multiplica toda la ecuación por el m.c.m. de los denominadores para quitarlos y se resuelve lo que queda. Al final hay que <strong>descartar las soluciones que anulen algún denominador</strong>.</p>
<div class="ejemplo">
  <p class="ej-t">Ejemplo</p>
  <p>${fr("1", "x")} + ${fr("1", "x + 2")} = ${fr("3", "4")}. Multiplicamos por 4x(x + 2):</p>
  <p>4(x + 2) + 4x = 3x(x + 2) → 3x<sup>2</sup> − 2x − 8 = 0 → x = ${fr("2 ± 10", "6")} → x = 2, x = −${fr("4", "3")}</p>
  <p>Ninguna anula los denominadores, así que las dos valen.</p>
</div>
<aside class="nota">${fr("x", "x − 2")} − 1 = ${fr("8", "x<sup>2</sup> − 4")} lleva a x = 2, que anula el denominador. Esa ecuación <strong>no tiene solución</strong>.</aside>

<h3>Con radicales</h3>
<p>Se <strong>aísla la raíz</strong> en un miembro y se elevan los dos miembros al índice. Si hay dos raíces, se repite. Elevar al cuadrado puede crear soluciones falsas, así que <strong>siempre hay que comprobar</strong> en la ecuación original.</p>
<div class="ejemplo">
  <p class="ej-t">Ejemplo</p>
  <p>x − ${rt("x + 10")} = 2 → ${rt("x + 10")} = x − 2 → x + 10 = x<sup>2</sup> − 4x + 4 → x<sup>2</sup> − 5x − 6 = 0 → x = 6, x = −1</p>
  <p>Comprobamos: con x = 6, 6 − 4 = 2 ✓. Con x = −1, −1 − 3 = −4 ≠ 2 ✗. La única solución es x = 6.</p>
</div>

<h3>Ecuaciones factorizadas</h3>
<p>Si un producto vale 0, alguno de los factores vale 0. Así que una ecuación escrita como producto igualado a 0 se resuelve igualando a 0 cada factor.</p>
<div class="ejemplo">
  <p class="ej-t">Ejemplos</p>
  <p>3x(x + 2)(x<sup>2</sup> − 5) = 0 → x = 0, x = −2, x = ±${rt("5")}</p>
  <p>x<sup>3</sup> − 2x<sup>2</sup> − 5x + 6 = 0: con Ruffini se factoriza como (x − 1)(x − 3)(x + 2) = 0, así que x = 1, x = 3, x = −2.</p>
</div>
<aside class="nota">Esto solo funciona con <strong>0</strong> en el otro miembro. Si (x − 1)(x + 2) = 4, no se puede decir que x − 1 = 4: primero hay que operar y pasarlo todo a un lado.</aside>

<h2>Ecuaciones logarítmicas y exponenciales</h2>

<h3>Logarítmicas</h3>
<p>La incógnita está dentro de un logaritmo o en su base. Hay dos estrategias:</p>
<ul>
  <li>Si es de la forma log<sub>a</sub> (algo) = número, se aplica la definición: log<sub>3</sub> (x + 2) = 2 → x + 2 = 3<sup>2</sup> → x = 7. Y log<sub>x</sub> 81 = 4 → x<sup>4</sup> = 81 → x = 3 (la base tiene que ser positiva y distinta de 1).</li>
  <li>Si no, se usan las propiedades de los logaritmos hasta tener <strong>log A = log B</strong>, y entonces A = B. Los números sueltos se escriben como logaritmos: 1 = log 10, 2 = log 100…</li>
</ul>
<div class="ejemplo">
  <p class="ej-t">Ejemplos</p>
  <p>1 + log x = log (x + 18) → log (10x) = log (x + 18) → 10x = x + 18 → x = 2</p>
  <p>log x + log (x − 3) = 1 → log [x(x − 3)] = log 10 → x<sup>2</sup> − 3x − 10 = 0 → x = 5, x = −2</p>
  <p>x = −2 no vale porque log (−2) no existe. La solución es x = 5.</p>
</div>
<aside class="nota">Comprueba siempre: <strong>ningún logaritmo puede quedar de un número negativo o de cero</strong>.</aside>

<h3>Exponenciales</h3>
<p>La incógnita está en un exponente.</p>
<ul>
  <li>Si los dos miembros se pueden escribir como potencias de la misma base, se igualan los exponentes: 2<sup>x − 3</sup> = 32 = 2<sup>5</sup> → x − 3 = 5 → x = 8.</li>
  <li>Si no, se toman logaritmos: 3<sup>x</sup> = 20 → x log 3 = log 20 → x = ${fr("log 20", "log 3")} ≈ 2,727.</li>
  <li>Si aparecen varias potencias de la misma base, se hace un <strong>cambio de variable</strong> t = a<sup>x</sup>.</li>
</ul>
<div class="ejemplo">
  <p class="ej-t">Ejemplos</p>
  <p>4<sup>x</sup> − 6 · 2<sup>x</sup> + 8 = 0. Como 4<sup>x</sup> = (2<sup>x</sup>)<sup>2</sup>, con t = 2<sup>x</sup>: t<sup>2</sup> − 6t + 8 = 0 → t = 4, t = 2 → x = 2, x = 1.</p>
  <p>2<sup>x + 1</sup> + 2<sup>x</sup> + 2<sup>x − 1</sup> = 28. Con t = 2<sup>x</sup>: 2t + t + ${fr("t", "2")} = 28 → ${fr("7t", "2")} = 28 → t = 8 → x = 3.</p>
</div>

<h2>Inecuaciones</h2>
<p>Una <strong>inecuación</strong> es una desigualdad (&lt;, &gt;, ≤, ≥) con incógnitas. Su solución suele ser un <strong>intervalo</strong> o una unión de intervalos.</p>

<h3>De primer grado</h3>
<p>Se resuelven como una ecuación, con una regla extra: <strong>si se multiplica o divide por un número negativo, la desigualdad cambia de sentido</strong>.</p>
<div class="ejemplo">
  <p class="ej-t">Ejemplo</p>
  <p>3(x − 1) − 5 ≥ 5x + 2 → 3x − 8 ≥ 5x + 2 → −2x ≥ 10 → x ≤ −5</p>
  ${recta({ min: -8, max: 0, segs: [[-INF, -5, false, true]], label: "Semirrecta de menos infinito a menos 5, cerrada" })}
  <p>Solución: (−∞, −5].</p>
</div>

<h3>De segundo grado y de grado mayor</h3>
<ol>
  <li>Se pasa todo a un miembro, dejando 0 en el otro.</li>
  <li>Se buscan las raíces del polinomio (las soluciones de la ecuación igualada a 0).</li>
  <li>Las raíces parten la recta en trozos. En cada trozo el polinomio tiene siempre el mismo signo, así que basta <strong>probar un punto</strong> de cada uno.</li>
  <li>Se decide si las raíces entran: sí con ≤ o ≥, no con &lt; o &gt;.</li>
</ol>
<div class="ejemplo">
  <p class="ej-t">Ejemplo</p>
  <p>x<sup>2</sup> − x − 6 &lt; 0. Raíces: x = −2 y x = 3.</p>
  <div class="tabla"><table>
    <thead><tr><th>Trozo</th><th>Punto</th><th>Valor</th><th>¿&lt; 0?</th></tr></thead>
    <tbody>
      <tr><td>(−∞, −2)</td><td>−3</td><td>9 + 3 − 6 = 6</td><td>No</td></tr>
      <tr><td>(−2, 3)</td><td>0</td><td>−6</td><td>Sí</td></tr>
      <tr><td>(3, +∞)</td><td>4</td><td>16 − 4 − 6 = 6</td><td>No</td></tr>
    </tbody>
  </table></div>
  ${recta({ min: -4, max: 5, segs: [[-2, 3, false, false]], label: "Intervalo abierto de menos 2 a 3" })}
  <p>Solución: (−2, 3). Las raíces no entran porque la desigualdad es estricta.</p>
</div>
<aside class="nota">Si el polinomio no tiene raíces, tiene siempre el mismo signo: x<sup>2</sup> + 1 &gt; 0 se cumple para todo x, y x<sup>2</sup> + 1 &lt; 0 no tiene solución.</aside>

<h2>Actividades</h2>
<p>Intenta cada ejercicio antes de abrir la solución.</p>

<h3>Polinomios</h3>
<ol>
  <li>Si P(x) = 2x<sup>3</sup> − x<sup>2</sup> + 4, calcula P(2) y P(−1).
    ${sol(`P(2) = 16 − 4 + 4 = 16${E}P(−1) = −2 − 1 + 4 = 1`)}</li>
  <li>Calcula (x<sup>2</sup> − 3x + 2)(2x − 1) e indica su grado.
    ${sol(`2x<sup>3</sup> − x<sup>2</sup> − 6x<sup>2</sup> + 3x + 4x − 2 = 2x<sup>3</sup> − 7x<sup>2</sup> + 7x − 2. Grado 3.`)}</li>
  <li>Divide (x<sup>4</sup> − 2x<sup>2</sup> + 3x − 1) : (x<sup>2</sup> + 1).
    ${sol(`x<sup>4</sup> : x<sup>2</sup> = x<sup>2</sup>; al restar x<sup>4</sup> + x<sup>2</sup> queda −3x<sup>2</sup> + 3x − 1. Después −3x<sup>2</sup> : x<sup>2</sup> = −3; al restar −3x<sup>2</sup> − 3 queda 3x + 2.<br>C(x) = x<sup>2</sup> − 3${E}R(x) = 3x + 2`)}</li>
  <li>Divide con Ruffini (2x<sup>4</sup> − 5x<sup>3</sup> + 3x − 7) : (x + 1).
    ${sol(`${ruffini([2, -5, 0, 3, -7], [-1])}C(x) = 2x<sup>3</sup> − 7x<sup>2</sup> + 7x − 4${E}R = −3`)}</li>
  <li>Sin dividir, halla el resto de (x<sup>100</sup> − 1) : (x + 1).
    ${sol(`Por el teorema del resto es P(−1) = (−1)<sup>100</sup> − 1 = 1 − 1 = 0. La división es exacta.`)}</li>
</ol>

<h3>Raíces y factorización</h3>
<ol start="6">
  <li>Halla las raíces enteras y factoriza x<sup>3</sup> + 2x<sup>2</sup> − 5x − 6.
    ${sol(`${ruffini([1, 2, -5, -6], [-1, 2, -3])}Raíces −1, 2 y −3. x<sup>3</sup> + 2x<sup>2</sup> − 5x − 6 = (x + 1)(x − 2)(x + 3)`)}</li>
  <li>Factoriza 3x<sup>4</sup> − 12x<sup>2</sup> y x<sup>3</sup> − 6x<sup>2</sup> + 9x.
    ${sol(`3x<sup>2</sup>(x<sup>2</sup> − 4) = 3x<sup>2</sup>(x − 2)(x + 2)<br>x(x<sup>2</sup> − 6x + 9) = x(x − 3)<sup>2</sup>`)}</li>
  <li>Escribe un polinomio de grado 3 que tenga por raíces 0, 2 y −5.
    ${sol(`x(x − 2)(x + 5) = x<sup>3</sup> + 3x<sup>2</sup> − 10x. Cualquier múltiplo, como 2x(x − 2)(x + 5), también vale.`)}</li>
</ol>

<h3>Fracciones algebraicas</h3>
<ol start="9">
  <li>Simplifica ${fr("x<sup>2</sup> − 5x + 6", "x<sup>2</sup> − 4")}.
    ${sol(`${fr("(x − 2)(x − 3)", "(x − 2)(x + 2)")} = ${fr("x − 3", "x + 2")}`)}</li>
  <li>Calcula ${fr("2", "x + 1")} − ${fr("1", "x − 1")}.
    ${sol(`${fr("2(x − 1) − (x + 1)", "(x + 1)(x − 1)")} = ${fr("x − 3", "x<sup>2</sup> − 1")}`)}</li>
  <li>Calcula ${fr("x<sup>2</sup> − 1", "x<sup>2</sup> + 2x")} · ${fr("x", "x − 1")}.
    ${sol(`${fr("(x + 1)(x − 1) · x", "x(x + 2)(x − 1)")} = ${fr("x + 1", "x + 2")}`)}</li>
</ol>

<h3>Ecuaciones</h3>
<ol start="12">
  <li>Resuelve 3x<sup>2</sup> − 5x − 2 = 0, 4x<sup>2</sup> − 25 = 0 y x<sup>2</sup> + 4x + 7 = 0.
    ${sol(`x = ${fr("5 ± 7", "6")} → x = 2, x = −${fr("1", "3")}<br>x<sup>2</sup> = ${fr("25", "4")} → x = ±${fr("5", "2")}<br>Δ = 16 − 28 &lt; 0 → no tiene solución real`)}</li>
  <li>Sin resolverlas, di cuántas soluciones tienen 4x<sup>2</sup> − 12x + 9 = 0 y −x<sup>2</sup> + 3x + 5 = 0.
    ${sol(`Δ = 144 − 144 = 0 → una solución.<br>Δ = 9 + 20 = 29 &gt; 0 → dos soluciones.`)}</li>
  <li>Resuelve x<sup>4</sup> − 5x<sup>2</sup> + 4 = 0 y x<sup>4</sup> − 2x<sup>2</sup> − 8 = 0.
    ${sol(`z<sup>2</sup> − 5z + 4 = 0 → z = 4, z = 1 → x = ±2, x = ±1<br>z<sup>2</sup> − 2z − 8 = 0 → z = 4, z = −2 → x = ±2`)}</li>
  <li>Resuelve ${rt("x + 7")} + 5 = x.
    ${sol(`${rt("x + 7")} = x − 5 → x + 7 = x<sup>2</sup> − 10x + 25 → x<sup>2</sup> − 11x + 18 = 0 → x = 9, x = 2.<br>Comprobación: x = 9 da 4 + 5 = 9 ✓; x = 2 da 3 + 5 = 8 ≠ 2 ✗. Solución: x = 9.`)}</li>
  <li>Resuelve ${fr("x", "x + 1")} + 2 = ${fr("5", "x + 1")}.
    ${sol(`Multiplicando por x + 1: x + 2(x + 1) = 5 → 3x = 3 → x = 1, que no anula el denominador.`)}</li>
  <li>Resuelve x(x − 4)<sup>2</sup>(x<sup>2</sup> + 9) = 0.
    ${sol(`x = 0 y x = 4. El factor x<sup>2</sup> + 9 nunca vale 0.`)}</li>
  <li>Resuelve log<sub>2</sub> (3x − 1) = 3 y log (x + 1) + log (x − 1) = log 8.
    ${sol(`3x − 1 = 8 → x = 3<br>x<sup>2</sup> − 1 = 8 → x = ±3; x = −3 no vale (log de negativo). Solución: x = 3.`)}</li>
  <li>Resuelve 5<sup>2x − 1</sup> = 125 y 9<sup>x</sup> − 10 · 3<sup>x</sup> + 9 = 0.
    ${sol(`2x − 1 = 3 → x = 2<br>t = 3<sup>x</sup>: t<sup>2</sup> − 10t + 9 = 0 → t = 9, t = 1 → x = 2, x = 0`)}</li>
</ol>

<h3>Inecuaciones</h3>
<ol start="20">
  <li>Resuelve 2(x + 3) − 4 &gt; 5x − 7.
    ${sol(`2x + 2 &gt; 5x − 7 → −3x &gt; −9 → x &lt; 3 (cambia el sentido al dividir entre −3). Solución: (−∞, 3).`)}</li>
  <li>Resuelve x<sup>2</sup> − 4x ≤ 0 y x<sup>2</sup> + 2x + 5 &lt; 0.
    ${sol(`x(x − 4) ≤ 0 → raíces 0 y 4; probando x = 2 sale negativo. Solución: [0, 4].<br>Δ = 4 − 20 &lt; 0 y el polinomio es siempre positivo: no tiene solución.`)}</li>
  <li>Resuelve (x + 1)(x − 2)(x − 4) &gt; 0.
    ${sol(`Raíces −1, 2 y 4. Probando x = −2, 0, 3 y 5 salen los signos −, +, −, +.<br>Solución: (−1, 2) ∪ (4, +∞).${recta({ min: -2, max: 6, segs: [[-1, 2, false, false], [4, INF, false]], label: "Unión de menos 1 a 2 abierto y de 4 a infinito" })}`)}</li>
</ol>

<h2>Actividades resueltas</h2>
<p>Problemas tipo resueltos paso a paso, con ejercicios parecidos para practicar.</p>

<h3>Raíces de un polinomio con un parámetro</h3>
${resuelto(`Halla m para que 3 sea raíz de P(x) = x<sup>3</sup> + mx<sup>2</sup> − 4x + 12 y calcula las otras raíces.`, [
  `Si 3 es raíz, P(3) = 0. Se sustituye y se despeja m.
   ${c(`27 + 9m − 12 + 12 = 0 → 9m = −27 → m = −3`)}`,
  `Se divide P(x) = x<sup>3</sup> − 3x<sup>2</sup> − 4x + 12 entre x − 3.
   ${ruffini([1, -3, -4, 12], [3])}`,
  `Se factoriza el cociente: x<sup>2</sup> − 4 = (x − 2)(x + 2). Así P(x) = (x − 3)(x − 2)(x + 2) y las raíces son 3, 2 y −2.`,
])}
<ol start="23">
  <li>Halla m sabiendo que 2 es raíz de P(x) = 2x<sup>3</sup> + mx<sup>2</sup> − 7x − 6, y calcula las demás raíces.
    ${sol(`P(2) = 16 + 4m − 14 − 6 = 0 → m = 1.${ruffini([2, 1, -7, -6], [2])}2x<sup>2</sup> + 5x + 3 = 0 → x = −1, x = −${fr("3", "2")}. Raíces: 2, −1 y −${fr("3", "2")}.`)}</li>
</ol>

<h3>Descomponer una fracción en suma de fracciones simples</h3>
${resuelto(`Escribe ${fr("3x + 1", "x<sup>2</sup> − 1")} como suma de dos fracciones.`, [
  `Se factoriza el denominador y cada factor será el denominador de una fracción.
   ${c(`${fr("3x + 1", "(x − 1)(x + 1)")} = ${fr("A", "x − 1")} + ${fr("B", "x + 1")}`)}`,
  `Se suman las de la derecha y se igualan los numeradores.
   ${c(`3x + 1 = A(x + 1) + B(x − 1)`)}`,
  `Se dan a x los valores que anulan cada paréntesis (o se igualan coeficientes).
   ${c(`x = 1: 4 = 2A → A = 2${E}x = −1: −2 = −2B → B = 1`)}
   Resultado: ${fr("3x + 1", "x<sup>2</sup> − 1")} = ${fr("2", "x − 1")} + ${fr("1", "x + 1")}.`,
])}
<ol start="24">
  <li>Descompón ${fr("5x + 1", "x<sup>2</sup> + x − 2")} en suma de dos fracciones.
    ${sol(`x<sup>2</sup> + x − 2 = (x − 1)(x + 2). 5x + 1 = A(x + 2) + B(x − 1).<br>x = 1: 6 = 3A → A = 2. x = −2: −9 = −3B → B = 3.<br>${fr("5x + 1", "x<sup>2</sup> + x − 2")} = ${fr("2", "x − 1")} + ${fr("3", "x + 2")}`)}</li>
</ol>

<h3>Un coeficiente según el número de soluciones</h3>
${resuelto(`¿Para qué valores de k la ecuación x<sup>2</sup> + kx + 4 = 0 tiene dos soluciones?`, [
  `Se escribe la condición sobre el discriminante: dos soluciones si Δ &gt; 0.
   ${c(`Δ = k<sup>2</sup> − 4 · 1 · 4 = k<sup>2</sup> − 16 &gt; 0`)}`,
  `Se resuelve la inecuación. Las raíces de k<sup>2</sup> − 16 son ±4, y probando k = −5, 0 y 5 salen los signos +, −, +.
   ${recta({ min: -6, max: 6, segs: [[-INF, -4, false, false], [4, INF, false]], label: "Unión de menos infinito a menos 4 y de 4 a infinito, abiertos" })}`,
  `Tiene dos soluciones si k ∈ (−∞, −4) ∪ (4, +∞). Con k = ±4 tiene una y entre −4 y 4, ninguna.`,
])}
<ol start="25">
  <li>Estudia, según el valor de k, cuántas soluciones tiene 2x<sup>2</sup> − 4x + k = 0.
    ${sol(`Δ = 16 − 8k. Dos soluciones si k &lt; 2, una si k = 2 y ninguna si k &gt; 2.`)}</li>
</ol>

<h3>Ecuaciones del tipo ax<sup>2n</sup> + bx<sup>n</sup> + c = 0</h3>
${resuelto(`Resuelve x<sup>6</sup> + 7x<sup>3</sup> − 8 = 0.`, [
  `Como x<sup>6</sup> = (x<sup>3</sup>)<sup>2</sup>, se hace el cambio z = x<sup>3</sup>.
   ${c(`z<sup>2</sup> + 7z − 8 = 0`)}`,
  `Se resuelve la ecuación de segundo grado.
   ${c(`z = ${fr("−7 ± " + rt("49 + 32"), "2")} = ${fr("−7 ± 9", "2")} → z = 1, z = −8`)}`,
  `Se deshace el cambio. Con índice impar la raíz cúbica de un negativo existe.
   ${c(`x<sup>3</sup> = 1 → x = 1${E}x<sup>3</sup> = −8 → x = −2`)}`,
])}
<ol start="26">
  <li>Resuelve x<sup>6</sup> + 9x<sup>3</sup> + 8 = 0 y x<sup>8</sup> − 17x<sup>4</sup> + 16 = 0.
    ${sol(`z = x<sup>3</sup>: z<sup>2</sup> + 9z + 8 = 0 → z = −1, z = −8 → x = −1, x = −2<br>z = x<sup>4</sup>: z<sup>2</sup> − 17z + 16 = 0 → z = 16, z = 1 → x = ±2, x = ±1`)}</li>
</ol>

<h3>Ecuaciones del tipo ${fr("P(x)", "Q(x)")} = R(x)</h3>
${resuelto(`Resuelve ${fr("x<sup>3</sup> + x<sup>2</sup> − 10x − 6", "x<sup>2</sup> − 9")} = x.`, [
  `Se multiplican los dos miembros por el denominador.
   ${c(`x<sup>3</sup> + x<sup>2</sup> − 10x − 6 = x(x<sup>2</sup> − 9) = x<sup>3</sup> − 9x`)}`,
  `Se simplifica y se resuelve.
   ${c(`x<sup>2</sup> − x − 6 = 0 → x = 3, x = −2`)}`,
  `Se comprueba que ninguna anula el denominador. x = 3 lo anula (9 − 9 = 0), así que se descarta. Con x = −2: ${fr("−8 + 4 + 20 − 6", "4 − 9")} = ${fr("10", "−5")} = −2 ✓. La solución es x = −2.`,
])}
<ol start="27">
  <li>Resuelve ${fr("x<sup>3</sup> − 2x<sup>2</sup> + 3x + 4", "x<sup>2</sup> − 1")} = x − 2.
    ${sol(`x<sup>3</sup> − 2x<sup>2</sup> + 3x + 4 = (x − 2)(x<sup>2</sup> − 1) = x<sup>3</sup> − 2x<sup>2</sup> − x + 2 → 4x = −2 → x = −${fr("1", "2")}, que no anula el denominador.`)}</li>
</ol>

<h3>Ecuaciones del tipo ${fr("P(x)", "Q(x)")} = ${fr("R(x)", "S(x)")}</h3>
${resuelto(`Resuelve ${fr("x + 1", "x − 3")} = ${fr("x − 2", "x + 2")}.`, [
  `Con una fracción en cada miembro se puede multiplicar en cruz: numerador de una por denominador de la otra.
   ${c(`(x + 1)(x + 2) = (x − 2)(x − 3)`)}`,
  `Se opera y se resuelve. Aquí los x<sup>2</sup> se cancelan y queda una de primer grado.
   ${c(`x<sup>2</sup> + 3x + 2 = x<sup>2</sup> − 5x + 6 → 8x = 4 → x = ${fr("1", "2")}`)}`,
  `Se comprueba que no anula ningún denominador: ${fr("1", "2")} − 3 ≠ 0 y ${fr("1", "2")} + 2 ≠ 0. Además, los dos miembros valen −${fr("3", "5")}. La solución es x = ${fr("1", "2")}.`,
])}
<ol start="28">
  <li>Resuelve ${fr("x", "x + 3")} = ${fr("x − 2", "x − 1")}.
    ${sol(`x(x − 1) = (x − 2)(x + 3) → x<sup>2</sup> − x = x<sup>2</sup> + x − 6 → x = 3. Comprobación: ${fr("3", "6")} = ${fr("1", "2")} ✓`)}</li>
  <li>Resuelve ${fr("x − 1", "2")} = ${fr("3", "x")}.
    ${sol(`x(x − 1) = 6 → x<sup>2</sup> − x − 6 = 0 → x = 3, x = −2. Ninguna anula el denominador: las dos valen.`)}</li>
</ol>

<h3>Ecuaciones del tipo ${rt("P(x)")} = Q(x)</h3>
${resuelto(`Resuelve ${rt("3x + 4")} = x.`, [
  `La raíz ya está sola en un miembro. Se elevan los dos al cuadrado.
   ${c(`3x + 4 = x<sup>2</sup> → x<sup>2</sup> − 3x − 4 = 0`)}`,
  `Se resuelve la ecuación de segundo grado.
   ${c(`x = ${fr("3 ± " + rt("9 + 16"), "2")} = ${fr("3 ± 5", "2")} → x = 4, x = −1`)}`,
  `Se comprueba en la ecuación original. Con x = 4: ${rt("16")} = 4 ✓. Con x = −1: ${rt("1")} = 1 ≠ −1 ✗, porque la raíz cuadrada se toma positiva. Solo vale x = 4.`,
])}
<ol start="30">
  <li>Resuelve ${rt("x<sup>2</sup> + 9")} = 5 y x + 1 = ${rt("2x + 10")}.
    ${sol(`x<sup>2</sup> + 9 = 25 → x = ±4, y las dos valen.<br>x<sup>2</sup> + 2x + 1 = 2x + 10 → x = ±3. Con x = 3: 4 = ${rt("16")} ✓. Con x = −3: −2 ≠ ${rt("4")} ✗. Solución: x = 3.`)}</li>
</ol>

<h3>Ecuaciones con dos radicales</h3>
${resuelto(`Resuelve ${rt("x + 5")} + ${rt("x")} = 5.`, [
  `Se deja una raíz sola en un miembro.
   ${c(`${rt("x + 5")} = 5 − ${rt("x")}`)}`,
  `Se elevan los dos miembros al cuadrado. A la derecha hay un binomio: (a − b)<sup>2</sup> = a<sup>2</sup> − 2ab + b<sup>2</sup>.
   ${c(`x + 5 = 25 − 10${rt("x")} + x`)}`,
  `Se aísla la raíz que queda y se vuelve a elevar al cuadrado.
   ${c(`10${rt("x")} = 20 → ${rt("x")} = 2 → x = 4`)}`,
  `Se comprueba: ${rt("9")} + ${rt("4")} = 3 + 2 = 5 ✓. La solución es x = 4.`,
])}
<ol start="31">
  <li>Resuelve ${rt("x + 7")} − ${rt("x − 1")} = 2.
    ${sol(`${rt("x + 7")} = 2 + ${rt("x − 1")} → x + 7 = 4 + 4${rt("x − 1")} + x − 1 → 4 = 4${rt("x − 1")} → x − 1 = 1 → x = 2.<br>Comprobación: ${rt("9")} − ${rt("1")} = 2 ✓`)}</li>
  <li>Resuelve ${rt("2x + 1")} − ${rt("x")} = 1.
    ${sol(`${rt("2x + 1")} = 1 + ${rt("x")} → 2x + 1 = 1 + 2${rt("x")} + x → x = 2${rt("x")} → x<sup>2</sup> = 4x → x = 0, x = 4.<br>Comprobación: con 0, 1 − 0 = 1 ✓; con 4, 3 − 2 = 1 ✓. Las dos valen.`)}</li>
</ol>

<h3>Ecuaciones de grado superior por factorización</h3>
${resuelto(`Resuelve 2x<sup>4</sup> − 2x<sup>3</sup> − 8x<sup>2</sup> + 8x = 0.`, [
  `Se saca factor común. Como no hay término independiente, sale una x.
   ${c(`2x(x<sup>3</sup> − x<sup>2</sup> − 4x + 4) = 0`)}`,
  `Se factoriza el paréntesis con Ruffini. Los coeficientes suman 0, así que 1 es raíz.
   ${ruffini([1, -1, -4, 4], [1])}
   ${c(`x<sup>2</sup> − 4 = (x − 2)(x + 2) → 2x(x − 1)(x − 2)(x + 2) = 0`)}`,
  `Se iguala a cero cada factor: x = 0, x = 1, x = 2 y x = −2.`,
])}
<ol start="33">
  <li>Resuelve x<sup>5</sup> − 5x<sup>3</sup> + 4x = 0 y x<sup>4</sup> − 16 = 0.
    ${sol(`x(x<sup>4</sup> − 5x<sup>2</sup> + 4) = x(x<sup>2</sup> − 1)(x<sup>2</sup> − 4) = 0 → x = 0, ±1, ±2<br>(x<sup>2</sup> − 4)(x<sup>2</sup> + 4) = 0 → x = ±2 (x<sup>2</sup> + 4 no se anula)`)}</li>
</ol>

<h3>Inecuaciones con fracciones algebraicas</h3>
${resuelto(`Resuelve ${fr("x<sup>2</sup> − 2x − 3", "x − 1")} ≥ x.`, [
  `Se pasa todo a un miembro y se opera hasta tener una sola fracción comparada con 0. <strong>No se multiplica por el denominador</strong>, porque no sabemos si es positivo o negativo.
   ${c(`${fr("x<sup>2</sup> − 2x − 3", "x − 1")} − x ≥ 0 → ${fr("x<sup>2</sup> − 2x − 3 − x<sup>2</sup> + x", "x − 1")} ≥ 0 → ${fr("−x − 3", "x − 1")} ≥ 0`)}`,
  `Se buscan los valores que anulan el numerador y el denominador.
   ${c(`−x − 3 = 0 → x = −3${E}x − 1 = 0 → x = 1`)}`,
  `Esos valores parten la recta. Se prueba un punto de cada trozo.
   ${c(`x = −4: ${fr("1", "−5")} &lt; 0 ✗${E}x = 0: ${fr("−3", "−1")} = 3 ≥ 0 ✓${E}x = 2: ${fr("−5", "1")} &lt; 0 ✗`)}`,
  `Se estudian los extremos. x = −3 anula el numerador y la fracción vale 0, que cumple ≥ 0: entra. x = 1 anula el denominador: nunca entra.
   ${recta({ min: -5, max: 3, segs: [[-3, 1, true, false]], label: "Intervalo de menos 3 cerrado a 1 abierto" })}
   Solución: [−3, 1).`,
])}
<aside class="nota">Los valores que anulan el <strong>denominador</strong> se excluyen siempre, aunque la desigualdad sea ≤ o ≥.</aside>
<ol start="34">
  <li>Resuelve ${fr("x + 2", "x − 3")} &lt; 0.
    ${sol(`Se anulan en −2 y 3. Probando −3, 0 y 4 salen +, −, +. Solución: (−2, 3).`)}</li>
  <li>Resuelve ${fr("2x − 1", "x + 1")} ≤ 1.
    ${sol(`${fr("2x − 1 − (x + 1)", "x + 1")} ≤ 0 → ${fr("x − 2", "x + 1")} ≤ 0. Se anulan en 2 y −1. Probando −2, 0 y 3 salen +, −, +. x = 2 entra (vale 0) y x = −1 no. Solución: (−1, 2].`)}</li>
</ol>
`;
})();
