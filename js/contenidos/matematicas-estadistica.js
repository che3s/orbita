/*
 * Matemáticas, 1º de Bachillerato, tema 7: Estadística bidimensional.
 * Las ayudas para escribir fórmulas están en js/contenidos/ayudas.js.
 */
(function () {
  const materia = window.PORTAL.materias.find((m) => m.id === "matematicas");
  const tema = materia && materia.temas.find((t) => t.id === "estadistica");
  if (!tema) return;

  const { fr, rt, sol, c, resuelto, plano } = window.Ayudas;
  const E = "&emsp;&emsp;";
  const xm = `<span style="text-decoration:overline">x</span>`;
  const ym = `<span style="text-decoration:overline">y</span>`;
  const sxy = "s<sub>xy</sub>";
  const sx = "s<sub>x</sub>";
  const sy = "s<sub>y</sub>";

  // Nubes de puntos de ejemplo (datos inventados para ilustrar).
  const nube = (pie, pts, extra) =>
    plano(Object.assign({ x: [0, 10], y: [0, 10], u: 16, ancho: 170, et: 20, pie, label: pie, puntos: pts.map(([x, y]) => ({ x, y, r: 3 })) }, extra || {}));
  const nubes = `<div class="planos">
    ${nube("Correlación positiva fuerte", [[1, 1.5], [2, 2.2], [2.8, 3.4], [3.5, 3.1], [4.2, 4.6], [5, 5.3], [5.8, 5.6], [6.5, 7.1], [7.4, 7.2], [8.2, 8.6], [9, 8.8]])}
    ${nube("Correlación negativa débil", [[1, 7], [1.8, 8.6], [2.5, 5.5], [3.2, 7.8], [4, 4.6], [4.6, 7.2], [5.5, 6.2], [6.3, 3.4], [7, 5.9], [7.8, 2.8], [8.8, 4.4]])}
    ${nube("Sin correlación", [[1, 4], [1.6, 8], [2.4, 2], [3.2, 6], [4, 9], [4.8, 3.2], [5.6, 6.6], [6.4, 1.6], [7.2, 8.2], [8, 4.8], [8.8, 7]])}
    ${nube("Relación no lineal", [[1, 8.6], [2, 5.8], [3, 3.6], [4, 2.2], [5, 1.6], [6, 2], [7, 3.4], [8, 5.6], [9, 8.4]])}
  </div>`;

  const xs = [1, 2, 3, 4, 5, 6];
  const ys = [2, 4, 5, 5, 7, 7];
  const figRegresion = plano({
    x: [-0.5, 7.5], y: [-0.5, 9.5], u: 28, ancho: 260, et: 1,
    label: "Nube de puntos de horas de estudio y nota, con la recta de regresión y = 0,97x + 1,6 que pasa por el punto medio (3,5; 5)",
    puntos: xs.map((x, i) => ({ x, y: ys[i] })).concat([{ x: 3.5, y: 5, o: true, t: "(x̄, ȳ)" }]),
    rectas: [{ a: -34, b: 35, c: 56, k: 1, t: "recta de regresión de y sobre x" }],
    pie: "Horizontal: horas de estudio. Vertical: nota.",
  });

  const fila = (cs) => `<tr>${cs.map((v) => `<td>${v}</td>`).join("")}</tr>`;
  const tablaCalculo = `<div class="tabla"><table>
    <tr><th>x<sub>i</sub></th><th>y<sub>i</sub></th><th>x<sub>i</sub>²</th><th>y<sub>i</sub>²</th><th>x<sub>i</sub> · y<sub>i</sub></th></tr>
    ${xs.map((x, i) => fila([x, ys[i], x * x, ys[i] * ys[i], x * ys[i]])).join("")}
    <tr><th>Σ = 21</th><th>Σ = 30</th><th>Σ = 91</th><th>Σ = 168</th><th>Σ = 122</th></tr>
  </table></div>`;

  tema.contenido = `
<p>¿Sacan mejor nota quienes estudian más horas? ¿Gasta más gasolina un coche cuanto más pesa? Cuando de cada individuo medimos <strong>dos</strong> características a la vez, podemos estudiar si están relacionadas, cuánto, y usar esa relación para hacer predicciones. De eso trata la estadística bidimensional.</p>

<h2>Variables bidimensionales</h2>
<p>Una <strong>variable estadística bidimensional</strong> (X, Y) recoge dos características de cada individuo de una población o muestra. Sus datos son parejas (x<sub>i</sub>, y<sub>i</sub>).</p>
<p>Si hay pocos datos se escriben en dos filas o dos columnas. Si hay muchos y se repiten, se organizan en una <strong>tabla de doble entrada</strong>: cada casilla dice cuántos individuos tienen a la vez un valor de X y uno de Y (la <strong>frecuencia conjunta</strong>).</p>
<div class="ejemplo">
  <p class="ej-t">Ejemplo</p>
  <p class="ej-q">En una encuesta a 40 familias se anotan X = número de hijos e Y = número de coches.</p>
  <div class="tabla"><table>
    <tr><th>X \\ Y</th><th>0 coches</th><th>1 coche</th><th>2 coches</th><th>Total</th></tr>
    <tr><th>0 hijos</th><td>4</td><td>6</td><td>2</td><td><strong>12</strong></td></tr>
    <tr><th>1 hijo</th><td>3</td><td>10</td><td>5</td><td><strong>18</strong></td></tr>
    <tr><th>2 hijos</th><td>1</td><td>5</td><td>4</td><td><strong>10</strong></td></tr>
    <tr><th>Total</th><td><strong>8</strong></td><td><strong>21</strong></td><td><strong>11</strong></td><td><strong>40</strong></td></tr>
  </table></div>
  <p>Hay 10 familias con 1 hijo y 1 coche: esa es una frecuencia conjunta.</p>
</div>
<ul>
  <li>Las <strong>distribuciones marginales</strong> estudian cada variable por separado: son los totales de las filas (X) y de las columnas (Y). En el ejemplo, la marginal de X es 12, 18 y 10 familias. Con ella se calcula, por ejemplo, la media de hijos: ${fr("0 · 12 + 1 · 18 + 2 · 10", "40")} = 0,95.</li>
  <li>Una <strong>distribución condicionada</strong> estudia una variable solo entre los individuos que tienen un valor fijo de la otra. Por ejemplo, Y condicionada a X = 1: de las 18 familias con un hijo, 3 no tienen coche, 10 tienen uno y 5 tienen dos (en porcentaje, ${fr("3", "18")} ≈ 17 %, ${fr("10", "18")} ≈ 56 % y ${fr("5", "18")} ≈ 28 %).</li>
</ul>
<aside class="nota">Si las distribuciones condicionadas de Y son iguales para todos los valores de X, las variables no están relacionadas: se dice que son <strong>independientes</strong>.</aside>
<ol>
  <li>Con la tabla del ejemplo: ¿qué porcentaje de familias tiene dos coches? ¿Y entre las familias sin hijos? ¿Cuál es el número medio de coches?
    ${sol(`${fr("11", "40")} = 27,5 %. Entre las familias sin hijos: ${fr("2", "12")} ≈ 16,7 %. Media de coches: ${fr("0 · 8 + 1 · 21 + 2 · 11", "40")} = ${fr("43", "40")} ≈ 1,08.`)}</li>
</ol>

<h2>Nube de puntos y correlación</h2>
<p>Si cada pareja (x<sub>i</sub>, y<sub>i</sub>) se dibuja como un punto en unos ejes, se obtiene la <strong>nube de puntos</strong> o <strong>diagrama de dispersión</strong>. Su forma ya dice mucho sobre la relación entre las variables, que se llama <strong>correlación</strong>.</p>
${nubes}
<ul>
  <li>Si al aumentar x tiende a aumentar y, la correlación es <strong>positiva</strong> (o directa); si y tiende a disminuir, es <strong>negativa</strong> (o inversa).</li>
  <li>Cuanto más se agrupan los puntos alrededor de una recta, más <strong>fuerte</strong> es la correlación. Si están muy dispersos, es <strong>débil</strong>; y si no se ve ninguna tendencia, no hay correlación.</li>
  <li>Puede haber una relación clara que no sea una recta (la última nube). Entonces la correlación <strong>lineal</strong> es pobre aunque las variables sí estén relacionadas.</li>
</ul>

<h2>Medidas: covarianza y correlación</h2>
<p>Para medir la relación con un número partimos de las medias y las desviaciones típicas de cada variable, que ya conoces:</p>
<div class="formula">${xm} = ${fr("Σ x<sub>i</sub>", "n")}${E}${sx} = ${rt(`${fr("Σ x<sub>i</sub>²", "n")} − ${xm}²`)}${E}(y lo mismo para y)</div>
<p>El punto (${xm}, ${ym}) es el <strong>centro de gravedad</strong> de la nube.</p>

<h3>Covarianza</h3>
<p>La <strong>covarianza</strong> mide si los puntos tienden a estar a la vez por encima (o a la vez por debajo) de las dos medias:</p>
<div class="formula">${sxy} = ${fr("Σ (x<sub>i</sub> − " + xm + ")(y<sub>i</sub> − " + ym + ")", "n")} = ${fr("Σ x<sub>i</sub> y<sub>i</sub>", "n")} − ${xm} · ${ym}</div>
<p>Si es positiva, la correlación es positiva; si es negativa, negativa; y si es cercana a 0, apenas hay relación lineal. Su problema es que depende de las unidades: no es lo mismo medir en metros que en centímetros.</p>

<h3>Coeficiente de correlación lineal</h3>
<p>Para tener una medida sin unidades se divide la covarianza entre el producto de las desviaciones típicas. Es el <strong>coeficiente de correlación de Pearson</strong>:</p>
<div class="formula">r = ${fr(sxy, `${sx} · ${sy}`)}${E}−1 ≤ r ≤ 1</div>
<div class="tabla"><table>
  <tr><th>Valor de r</th><th>Interpretación</th></tr>
  <tr><td>r = 1 o r = −1</td><td>Correlación perfecta: todos los puntos están en una recta</td></tr>
  <tr><td>Cerca de 1 (o de −1)</td><td>Correlación fuerte, positiva (o negativa)</td></tr>
  <tr><td>Cerca de ±0,5</td><td>Correlación débil</td></tr>
  <tr><td>Cerca de 0</td><td>No hay correlación lineal</td></tr>
</table></div>
<p>Las fronteras entre «fuerte» y «débil» no son exactas: dependen del contexto y del número de datos. Como orientación, a partir de |r| ≈ 0,8 se suele hablar de correlación fuerte.</p>
${resuelto(`Se pregunta a seis estudiantes cuántas horas estudiaron (x) para un examen y qué nota sacaron (y): (1, 2), (2, 4), (3, 5), (4, 5), (5, 7), (6, 7). Calcula el coeficiente de correlación.`, [
  `Se organiza el cálculo en una tabla con las columnas que necesitan las fórmulas.
   ${tablaCalculo}`,
  `Medias y desviaciones típicas.
   ${c(`${xm} = ${fr("21", "6")} = 3,5${E}${ym} = ${fr("30", "6")} = 5`)}
   ${c(`${sx}² = ${fr("91", "6")} − 3,5² ≈ 2,917 → ${sx} ≈ 1,708${E}${sy}² = ${fr("168", "6")} − 5² = 3 → ${sy} ≈ 1,732`)}`,
  `Covarianza.
   ${c(`${sxy} = ${fr("122", "6")} − 3,5 · 5 ≈ 20,333 − 17,5 = 2,833`)}`,
  `Coeficiente de correlación.
   ${c(`r = ${fr("2,833", "1,708 · 1,732")} ≈ 0,96`)}
   Correlación positiva y muy fuerte: quienes estudian más tienden a sacar más nota.`,
])}
<aside class="nota">La calculadora científica hace todo esto en el modo de estadística de dos variables (REG o STAT): se introducen las parejas y da ${xm}, ${ym}, ${sx}, ${sy} y r. En el examen conviene escribir también las sumas, para que se vea el planteamiento.</aside>

<h2>Regresión lineal</h2>
<p>Si la correlación es fuerte, tiene sentido buscar la recta que mejor se ajusta a la nube para hacer predicciones. Es la <strong>recta de regresión de y sobre x</strong>: la que hace mínima la suma de los cuadrados de las distancias verticales de los puntos a la recta (por eso se dice que se obtiene por <strong>mínimos cuadrados</strong>).</p>
<div class="formula">y − ${ym} = ${fr(sxy, `${sx}²`)} (x − ${xm})</div>
<p>Pasa siempre por el centro de gravedad (${xm}, ${ym}), y su pendiente, ${fr(sxy, `${sx}²`)}, se llama <strong>coeficiente de regresión</strong>. Tiene el mismo signo que r.</p>
${figRegresion}
${resuelto(`Con los datos de las horas de estudio, halla la recta de regresión de y sobre x y estima la nota de alguien que estudia 4,5 horas.`, [
  `Pendiente de la recta.
   ${c(`${fr(sxy, `${sx}²`)} = ${fr("2,833", "2,917")} ≈ 0,971`)}`,
  `Ecuación, pasando por (3,5; 5).
   ${c(`y − 5 = 0,971(x − 3,5) → y = 0,971x + 1,6`)}`,
  `Estimación para x = 4,5.
   ${c(`y = 0,971 · 4,5 + 1,6 ≈ 5,97`)}
   Se espera una nota de casi un 6. Como r ≈ 0,96, la estimación es bastante fiable.`,
])}

<h3>Fiabilidad de las predicciones</h3>
<p>Una predicción con la recta de regresión es más fiable cuanto:</p>
<ul>
  <li>más cerca de 1 esté |r|;</li>
  <li>más datos haya;</li>
  <li>más cerca esté el valor de x de los datos de partida. Usar la recta muy lejos de ellos (<strong>extrapolar</strong>) es peligroso: con 15 horas de estudio la recta daría una nota de 16,2, que no tiene sentido.</li>
</ul>
<p>El <strong>coeficiente de determinación</strong> r² indica qué proporción de la variación de y explica la recta. En el ejemplo, r² ≈ 0,92: la recta explica alrededor del 92 % de las diferencias de nota; el 8 % restante se debe a otros factores.</p>

<h3>Recta de regresión de x sobre y</h3>
<p>Si lo que se quiere es estimar x a partir de y, se usa la otra recta, que minimiza las distancias horizontales:</p>
<div class="formula">x − ${xm} = ${fr(sxy, `${sy}²`)} (y − ${ym})</div>
<p>Las dos rectas se cortan en (${xm}, ${ym}). Si r = ±1 coinciden, y cuanto más débil es la correlación, más ángulo forman entre ellas.</p>
<div class="ejemplo">
  <p class="ej-t">Ejemplo</p>
  <p>Con los mismos datos: x − 3,5 = ${fr("2,833", "3")}(y − 5) → x ≈ 0,944y − 1,22. Para sacar un 8 haría falta estudiar unas 0,944 · 8 − 1,22 ≈ 6,3 horas.</p>
</div>

<h3>Otros ajustes</h3>
<p>Si la nube tiene forma de curva, una recta no es buen modelo. Con una hoja de cálculo o un programa de estadística se puede ajustar una <strong>parábola</strong> (regresión cuadrática, y = ax² + bx + c) u otras curvas, y comparar su coeficiente de determinación R² con el de la recta para ver qué modelo describe mejor los datos.</p>

<h2>Correlación no es causalidad</h2>
<p>Que dos variables estén muy correlacionadas no quiere decir que una cause la otra. A veces las dos dependen de una tercera variable que no se ha medido.</p>
<div class="ejemplo">
  <p class="ej-t">Ejemplo</p>
  <p>En una playa, las ventas de helados y el número de rescates en el agua tienen una correlación positiva fuerte. Los helados no provocan rescates: las dos cosas aumentan con el calor, porque va más gente a la playa.</p>
</div>
<p>Para afirmar que hay una relación de causa y efecto hacen falta otros argumentos, como un experimento controlado o un mecanismo que lo explique.</p>

<h2>Ejercicios</h2>
<ol start="2">
  <li>Indica qué tipo de correlación describen estos coeficientes: a) r = 0,95${E}b) r = −0,2${E}c) r = −0,88${E}d) r = 0,45
    ${sol(`a) Positiva y fuerte. b) Prácticamente no hay correlación lineal. c) Negativa y fuerte. d) Positiva y débil.`)}</li>
  <li>Una heladería anota la temperatura máxima (x, en °C) y los litros de helado vendidos (y) durante cinco días: (18, 10), (20, 14), (24, 20), (26, 22), (30, 30). Calcula r, la recta de regresión de y sobre x y una estimación de las ventas un día a 28 °C.
    ${sol(`Σx = 118, Σy = 96, Σx² = 2876, Σy² = 2080, Σxy = 2412.<br>${xm} = 23,6; ${ym} = 19,2; ${sx}² = 18,24; ${sy}² = 47,36; ${sxy} = ${fr("2412", "5")} − 23,6 · 19,2 = 29,28.<br>r = ${fr("29,28", `${rt("18,24")} · ${rt("47,36")}`)} ≈ 0,996: correlación positiva casi perfecta.<br>Recta: y − 19,2 = ${fr("29,28", "18,24")}(x − 23,6) → y ≈ 1,605x − 18,68.<br>Para x = 28: y ≈ 26,3 litros (estimación fiable: r muy alto y 28 °C está dentro del rango de los datos).`)}</li>
  <li>De una variable bidimensional se sabe que ${xm} = 5, ${ym} = 12, ${sx} = 2, ${sy} = 3 y r = −0,8. Halla la recta de regresión de y sobre x y estima y cuando x = 6. ¿Qué porcentaje de la variación de y explica la recta?
    ${sol(`${sxy} = r · ${sx} · ${sy} = −0,8 · 2 · 3 = −4,8. Pendiente: ${fr("−4,8", "4")} = −1,2. y − 12 = −1,2(x − 5) → y = −1,2x + 18. Para x = 6: y = 10,8. r² = 0,64: explica el 64 %.`)}</li>
  <li>Se estudia el precio (y, en cientos de euros) de coches de segunda mano del mismo modelo según su antigüedad (x, en años): (2, 95), (3, 88), (5, 80), (6, 72), (8, 60), (10, 52). Calcula r y estima el precio de un coche de 7 años.
    ${sol(`${xm} ≈ 5,67; ${ym} = 74,5; ${sx}² ≈ 7,556; ${sy}² ≈ 225,92; ${sxy} ≈ ${fr("2286", "6")} − 5,67 · 74,5 ≈ −41,17.<br>r ≈ ${fr("−41,17", "2,749 · 15,03")} ≈ −0,996: correlación negativa casi perfecta (cuanto más viejo, más barato).<br>Recta: y ≈ −5,45x + 105,4. Para x = 7: y ≈ 67,2, unos 6720 €.`)}</li>
  <li>En un estudio, la recta de regresión de y sobre x es y = 2x + 3 y la de x sobre y es x = 0,4y − 0,6. Halla las medias de x y de y.
    ${sol(`Las dos rectas pasan por (${xm}, ${ym}). Sustituyendo la primera en la segunda: x = 0,4(2x + 3) − 0,6 = 0,8x + 0,6 → 0,2x = 0,6 → x = 3, y = 9. ${xm} = 3 e ${ym} = 9.`)}</li>
</ol>
`;
})();
