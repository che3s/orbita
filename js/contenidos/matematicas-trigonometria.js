/*
 * Matemáticas, 1º de Bachillerato, tema 4: Trigonometría.
 * Las ayudas para escribir fórmulas están en js/contenidos/ayudas.js.
 */
(function () {
  const materia = window.PORTAL.materias.find((m) => m.id === "matematicas");
  const tema = materia && materia.temas.find((t) => t.id === "trigonometria");
  if (!tema) return;

  const { fr, rt, sol, c, resuelto, plano } = window.Ayudas;
  const E = "&emsp;&emsp;";
  const PI = Math.PI;
  const rad = (g) => (g * PI) / 180;

  // Triángulo rectángulo de catetos 4 y 3 (ángulo α en A).
  const triRect = plano({
    x: [-0.6, 5.2], y: [-0.7, 3.6], u: 46, ancho: 300, sinEjes: true,
    label: "Triángulo rectángulo con el ángulo α en el vértice A, cateto contiguo b, cateto opuesto a e hipotenusa c",
    segs: [{ p: [0, 0], q: [4, 0], k: 2 }, { p: [4, 0], q: [4, 3], k: 3 }, { p: [0, 0], q: [4, 3], k: 1 }, { p: [3.7, 0], q: [3.7, 0.3], k: 4 }, { p: [3.7, 0.3], q: [4, 0.3], k: 4 }],
    textos: [{ x: -0.45, y: -0.35, t: "A" }, { x: 4.1, y: -0.35, t: "C" }, { x: 4.1, y: 3.15, t: "B" }, { x: 0.75, y: 0.18, t: "α" }, { x: 1.6, y: -0.45, t: "b (contiguo)" }, { x: 4.15, y: 1.5, t: "a (opuesto)" }, { x: 0.9, y: 1.85, t: "c (hipotenusa)" }],
    pie: "El cateto opuesto está enfrente de α; el contiguo forma parte de α.",
  });

  // Circunferencia goniométrica con un ángulo de 40°.
  const a40 = rad(40);
  const [cx, sy] = [Math.cos(a40), Math.sin(a40)];
  const circulo = plano({
    x: [-1.35, 1.45], y: [-1.25, 1.3], u: 110, ancho: 300, et: 1,
    label: "Circunferencia de radio 1 con un ángulo α: el coseno es la coordenada x del punto P y el seno la coordenada y",
    circs: [{ cx: 0, cy: 0, r: 1, k: 4 }],
    segs: [{ p: [0, 0], q: [cx, sy], k: 1 }, { p: [cx, 0], q: [cx, sy], k: 3 }, { p: [0, 0], q: [cx, 0], k: 2 }],
    puntos: [{ x: cx, y: sy, t: "P(cos α, sen α)" }],
    textos: [{ x: 0.2, y: 0.07, t: "α" }, { x: cx + 0.05, y: sy / 2, t: "sen α" }, { x: 0.2, y: -0.13, t: "cos α" }],
    pie: "Radio 1: el punto P tiene coordenadas (cos α, sen α).",
  });

  // Gráficas de seno y coseno en [0, 2π].
  const graficas = plano({
    x: [-0.4, 6.8], y: [-1.4, 1.5], u: 44, ancho: 420, et: 10,
    label: "Gráficas de y = sen x y de y = cos x entre 0 y 2π",
    curvas: [{ f: Math.sin, k: 1, t: "y = sen x", dom: [0, 2 * PI] }, { f: Math.cos, k: 3, t: "y = cos x", dom: [0, 2 * PI] }],
    textos: [
      { x: PI / 2 - 0.15, y: -0.3, t: "π/2" }, { x: PI - 0.08, y: -0.3, t: "π" }, { x: (3 * PI) / 2 - 0.2, y: -0.3, t: "3π/2" }, { x: 2 * PI - 0.1, y: -0.3, t: "2π" },
      { x: -0.35, y: 1.05, t: "1" }, { x: -0.45, y: -0.95, t: "−1" },
    ],
  });

  // Triángulo cualquiera con la notación habitual.
  const triGen = plano({
    x: [-0.6, 6.4], y: [-0.7, 3.8], u: 44, ancho: 320, sinEjes: true,
    label: "Triángulo ABC: el lado a está enfrente del ángulo A, el b enfrente de B y el c enfrente de C",
    segs: [{ p: [0, 0], q: [6, 0], k: 2 }, { p: [6, 0], q: [2, 3.2], k: 2 }, { p: [2, 3.2], q: [0, 0], k: 2 }, { p: [2, 3.2], q: [2, 0], k: 4, d: true }],
    textos: [{ x: -0.45, y: -0.35, t: "A" }, { x: 6.1, y: -0.35, t: "B" }, { x: 1.9, y: 3.4, t: "C" }, { x: 2.9, y: -0.5, t: "c" }, { x: 4.2, y: 1.8, t: "a" }, { x: 0.6, y: 1.7, t: "b" }, { x: 2.1, y: 1, t: "h" }],
    pie: "Cada lado se nombra con la minúscula del vértice que tiene enfrente.",
  });

  tema.contenido = `
<p>La trigonometría nació para medir lo que no se puede medir con una cinta: la altura de una montaña, la anchura de un río o la distancia a un barco. La idea es sencilla: en un triángulo, los ángulos y los lados están relacionados, así que conociendo algunos datos se pueden calcular los demás. En este tema definimos las razones trigonométricas, las extendemos a cualquier ángulo, aprendemos sus fórmulas y terminamos resolviendo triángulos de cualquier tipo.</p>

<h2>Medida de ángulos</h2>
<p>Hay dos unidades que se usan a diario:</p>
<ul>
  <li>El <strong>grado sexagesimal</strong> (°): la circunferencia completa mide 360°. Cada grado tiene 60 minutos (′) y cada minuto, 60 segundos (″).</li>
  <li>El <strong>radián</strong> (rad): es el ángulo que abarca un arco de longitud igual al radio. Como la circunferencia mide 2πr, una vuelta completa mide 2π rad.</li>
</ul>
<div class="formula">360° = 2π rad${E}180° = π rad</div>
<p>Para pasar de una unidad a otra basta una regla de tres con esa igualdad.</p>
<div class="tabla"><table>
  <tr><th>Grados</th><td>0°</td><td>30°</td><td>45°</td><td>60°</td><td>90°</td><td>180°</td><td>270°</td><td>360°</td></tr>
  <tr><th>Radianes</th><td>0</td><td>${fr("π", "6")}</td><td>${fr("π", "4")}</td><td>${fr("π", "3")}</td><td>${fr("π", "2")}</td><td>π</td><td>${fr("3π", "2")}</td><td>2π</td></tr>
</table></div>
<div class="ejemplo">
  <p class="ej-t">Ejemplo</p>
  <p>150° → 150 · ${fr("π", "180")} = ${fr("5π", "6")} rad.</p>
  <p>2 rad → 2 · ${fr("180°", "π")} ≈ 114,59° = 114° 35′ 30″ (0,59° · 60 ≈ 35,5′ y 0,5′ · 60 = 30″).</p>
</div>
<aside class="nota">La calculadora tiene que estar en el modo correcto: DEG para grados y RAD para radianes. Es el error más frecuente en los exámenes de trigonometría.</aside>
<ol>
  <li>Pasa a radianes 210° y 315°, y a grados ${fr("7π", "4")} rad y 1 rad.
    ${sol(`210° = ${fr("7π", "6")} rad; 315° = ${fr("7π", "4")} rad; ${fr("7π", "4")} rad = 315°; 1 rad ≈ 57,30° = 57° 17′ 45″.`)}</li>
</ol>

<h2>Razones trigonométricas de un ángulo agudo</h2>
<p>En un triángulo rectángulo, los cocientes entre sus lados solo dependen de los ángulos, no del tamaño del triángulo: dos triángulos rectángulos con el mismo ángulo agudo son semejantes. Por eso esos cocientes reciben nombre propio.</p>
${triRect}
<div class="formula">sen α = ${fr("cateto opuesto", "hipotenusa")}${E}cos α = ${fr("cateto contiguo", "hipotenusa")}</div>
<div class="formula">tg α = ${fr("cateto opuesto", "cateto contiguo")}</div>
<p>Sus inversas también tienen nombre: la <strong>cosecante</strong> (cosec α = 1/sen α), la <strong>secante</strong> (sec α = 1/cos α) y la <strong>cotangente</strong> (cotg α = 1/tg α).</p>
<div class="ejemplo">
  <p class="ej-t">Ejemplo</p>
  <p>En el triángulo de la figura los catetos miden 3 y 4, así que la hipotenusa mide ${rt("9 + 16")} = 5.</p>
  <p>sen α = ${fr("3", "5")} = 0,6${E}cos α = ${fr("4", "5")} = 0,8${E}tg α = ${fr("3", "4")} = 0,75</p>
  <p>Con la calculadora (tecla sin⁻¹): α = arcsen 0,6 ≈ 36,87°.</p>
</div>
<p>Como la hipotenusa es el lado más largo, en un ángulo agudo el seno y el coseno están siempre entre 0 y 1. La tangente puede ser cualquier número positivo.</p>

<h3>Relaciones fundamentales</h3>
<p>Aplicando el teorema de Pitágoras (a² + b² = c²) y dividiendo entre c² sale la relación más importante de la trigonometría. Las otras dos se deducen de ella.</p>
<div class="formula">sen² α + cos² α = 1${E}tg α = ${fr("sen α", "cos α")}${E}1 + tg² α = ${fr("1", "cos² α")}</div>
<p>Con ellas, conociendo una sola razón se calculan todas las demás.</p>
${resuelto(`Sabiendo que α es agudo y cos α = ${fr("5", "13")}, calcula sen α y tg α.`, [
  `Se despeja el seno de sen² α + cos² α = 1.
   ${c(`sen² α = 1 − ${fr("25", "169")} = ${fr("144", "169")} → sen α = ${fr("12", "13")}`)}
   Se toma la raíz positiva porque en un ángulo agudo el seno es positivo.`,
  `Se divide para obtener la tangente.
   ${c(`tg α = ${fr("12/13", "5/13")} = ${fr("12", "5")}`)}`,
])}

<h3>Ángulos de 30°, 45° y 60°</h3>
<p>Estos tres ángulos aparecen tanto que conviene saber sus razones de memoria. Salen de la mitad de un cuadrado (45°) y de la mitad de un triángulo equilátero (30° y 60°).</p>
<div class="tabla"><table>
  <tr><th></th><th>30° = ${fr("π", "6")}</th><th>45° = ${fr("π", "4")}</th><th>60° = ${fr("π", "3")}</th></tr>
  <tr><th>sen</th><td>${fr("1", "2")}</td><td>${fr(rt("2"), "2")}</td><td>${fr(rt("3"), "2")}</td></tr>
  <tr><th>cos</th><td>${fr(rt("3"), "2")}</td><td>${fr(rt("2"), "2")}</td><td>${fr("1", "2")}</td></tr>
  <tr><th>tg</th><td>${fr(rt("3"), "3")}</td><td>1</td><td>${rt("3")}</td></tr>
</table></div>
<aside class="nota">Truco para recordarlo: los senos de 30°, 45° y 60° son ${fr(rt("1"), "2")}, ${fr(rt("2"), "2")} y ${fr(rt("3"), "2")}. Los cosenos son los mismos en orden inverso.</aside>
<ol start="2">
  <li>En un triángulo rectángulo la hipotenusa mide 10 cm y un cateto 6 cm. Calcula las tres razones del ángulo opuesto a ese cateto.
    ${sol(`El otro cateto mide ${rt("100 − 36")} = 8. sen α = ${fr("6", "10")} = 0,6; cos α = ${fr("8", "10")} = 0,8; tg α = ${fr("6", "8")} = 0,75.`)}</li>
  <li>Si α es agudo y tg α = 2, calcula sen α y cos α.
    ${sol(`1 + 4 = ${fr("1", "cos² α")} → cos² α = ${fr("1", "5")} → cos α = ${fr("1", rt("5"))} = ${fr(rt("5"), "5")}. sen α = tg α · cos α = ${fr(`2${rt("5")}`, "5")}.`)}</li>
</ol>

<h2>Razones de cualquier ángulo</h2>
<p>Los triángulos rectángulos solo sirven para ángulos entre 0° y 90°. Para ir más allá se usa la <strong>circunferencia goniométrica</strong>: una circunferencia de radio 1 con centro en el origen. Los ángulos se miden desde el semieje X positivo, en sentido contrario a las agujas del reloj (si se miden en el sentido de las agujas, son negativos).</p>
${circulo}
<p>Si el lado final del ángulo α corta a la circunferencia en el punto P = (x, y), se define:</p>
<div class="formula">cos α = x${E}sen α = y${E}tg α = ${fr("y", "x")}</div>
<p>Para un ángulo agudo coincide con lo anterior, porque la hipotenusa mide 1. La ventaja es que ahora vale para cualquier ángulo, y los signos dependen del cuadrante en el que está P.</p>
<div class="tabla"><table>
  <tr><th></th><th>1.<sup>er</sup> cuadrante<br>(0°, 90°)</th><th>2.º cuadrante<br>(90°, 180°)</th><th>3.<sup>er</sup> cuadrante<br>(180°, 270°)</th><th>4.º cuadrante<br>(270°, 360°)</th></tr>
  <tr><th>sen</th><td>+</td><td>+</td><td>−</td><td>−</td></tr>
  <tr><th>cos</th><td>+</td><td>−</td><td>−</td><td>+</td></tr>
  <tr><th>tg</th><td>+</td><td>−</td><td>+</td><td>−</td></tr>
</table></div>
<p>Además, como P está en una circunferencia de radio 1, <strong>−1 ≤ sen α ≤ 1</strong> y <strong>−1 ≤ cos α ≤ 1</strong> para cualquier ángulo. Las relaciones fundamentales se siguen cumpliendo.</p>
<div class="ejemplo">
  <p class="ej-t">Ángulos de los ejes</p>
  <p>0°: P = (1, 0) → cos = 1, sen = 0, tg = 0.${E}90°: P = (0, 1) → cos = 0, sen = 1, la tangente no existe.</p>
  <p>180°: P = (−1, 0) → cos = −1, sen = 0, tg = 0.${E}270°: P = (0, −1) → cos = 0, sen = −1, la tangente no existe.</p>
</div>
${resuelto(`Sabiendo que sen α = ${fr("3", "5")} y que α está en el segundo cuadrante, calcula cos α y tg α.`, [
  `Se usa la relación fundamental.
   ${c(`cos² α = 1 − ${fr("9", "25")} = ${fr("16", "25")} → cos α = ±${fr("4", "5")}`)}`,
  `Se elige el signo según el cuadrante: en el segundo, el coseno es negativo.
   ${c(`cos α = −${fr("4", "5")}`)}`,
  `Se calcula la tangente.
   ${c(`tg α = ${fr("3/5", "−4/5")} = −${fr("3", "4")}`)}`,
])}
<ol start="4">
  <li>Sabiendo que tg α = 2 y que α está en el tercer cuadrante, calcula sen α y cos α.
    ${sol(`cos² α = ${fr("1", "1 + 4")} = ${fr("1", "5")}. En el tercer cuadrante el coseno es negativo: cos α = −${fr(rt("5"), "5")}. sen α = tg α · cos α = −${fr(`2${rt("5")}`, "5")} (también negativo, como debe ser).`)}</li>
  <li>¿Puede existir un ángulo con sen α = 0,8 y cos α = 0,5?
    ${sol(`No: 0,8² + 0,5² = 0,64 + 0,25 = 0,89 ≠ 1.`)}</li>
</ol>

<h3>Reducción al primer cuadrante</h3>
<p>Las razones de cualquier ángulo se pueden expresar con las de un ángulo agudo. Basta mirar la circunferencia: los puntos de ángulos relacionados son simétricos y tienen las mismas coordenadas salvo el signo.</p>
<div class="tabla"><table>
  <tr><th>Relación</th><th>Ángulos</th><th>Seno</th><th>Coseno</th><th>Tangente</th></tr>
  <tr><td>Suplementarios</td><td>180° − α</td><td>sen α</td><td>−cos α</td><td>−tg α</td></tr>
  <tr><td>Difieren en 180°</td><td>180° + α</td><td>−sen α</td><td>−cos α</td><td>tg α</td></tr>
  <tr><td>Opuestos</td><td>−α (o 360° − α)</td><td>−sen α</td><td>cos α</td><td>−tg α</td></tr>
  <tr><td>Complementarios</td><td>90° − α</td><td>cos α</td><td>sen α</td><td>${fr("1", "tg α")}</td></tr>
</table></div>
<p>Y si un ángulo supera los 360°, se le quitan vueltas completas: sen 750° = sen (750° − 2 · 360°) = sen 30°.</p>
<div class="ejemplo">
  <p class="ej-t">Ejemplo</p>
  <p>sen 150° = sen (180° − 30°) = sen 30° = ${fr("1", "2")}${E}cos 150° = −cos 30° = −${fr(rt("3"), "2")}</p>
  <p>cos 240° = cos (180° + 60°) = −cos 60° = −${fr("1", "2")}${E}tg 315° = tg (360° − 45°) = −tg 45° = −1</p>
</div>
<aside class="nota">Para no aprenderse la tabla: dibuja el ángulo en la circunferencia, busca el ángulo agudo que forma con el eje X y pon el signo que toca según el cuadrante.</aside>
<ol start="6">
  <li>Calcula sin calculadora: a) sen 225°${E}b) cos 330°${E}c) tg 120°${E}d) sen (−60°)${E}e) cos 1110°
    ${sol(`a) −${fr(rt("2"), "2")}${E}b) ${fr(rt("3"), "2")}${E}c) −${rt("3")}${E}d) −${fr(rt("3"), "2")}${E}e) 1110° − 3 · 360° = 30° → ${fr(rt("3"), "2")}`)}</li>
</ol>

<h3>Las funciones seno y coseno</h3>
<p>Si x es un ángulo en radianes, y = sen x e y = cos x son funciones definidas para todos los números reales. Sus gráficas se repiten cada 2π (son <strong>periódicas</strong>), y sus valores están entre −1 y 1.</p>
${graficas}
<p>La gráfica ayuda a ver que una ecuación como sen x = ${fr("1", "2")} tiene <strong>dos</strong> soluciones en cada vuelta y, por tanto, infinitas en total.</p>

<h2>Fórmulas trigonométricas</h2>
<p>Las razones no se suman como los ángulos: sen (30° + 60°) = sen 90° = 1, pero sen 30° + sen 60° ≈ 1,37. Para calcular razones de sumas, dobles o mitades hacen falta fórmulas.</p>

<h3>Suma y diferencia de ángulos</h3>
<div class="formula">sen (α ± β) = sen α cos β ± cos α sen β</div>
<div class="formula">cos (α ± β) = cos α cos β ∓ sen α sen β</div>
<div class="formula">tg (α ± β) = ${fr("tg α ± tg β", "1 ∓ tg α tg β")}</div>
<aside class="nota">Fíjate en el signo del coseno: en el de la suma aparece un menos, y en el de la diferencia, un más.</aside>
${resuelto(`Calcula el valor exacto de sen 75° y de cos 15°.`, [
  `Se escribe cada ángulo como suma o diferencia de ángulos conocidos.
   ${c(`75° = 45° + 30°${E}15° = 45° − 30°`)}`,
  `Se aplica la fórmula del seno de una suma.
   ${c(`sen 75° = ${fr(rt("2"), "2")} · ${fr(rt("3"), "2")} + ${fr(rt("2"), "2")} · ${fr("1", "2")} = ${fr(`${rt("6")} + ${rt("2")}`, "4")}`)}`,
  `Se aplica la del coseno de una diferencia.
   ${c(`cos 15° = ${fr(rt("2"), "2")} · ${fr(rt("3"), "2")} + ${fr(rt("2"), "2")} · ${fr("1", "2")} = ${fr(`${rt("6")} + ${rt("2")}`, "4")}`)}
   Salen iguales, y es lógico: 75° y 15° son complementarios.`,
])}

<h3>Ángulo doble</h3>
<p>Basta tomar β = α en las fórmulas de la suma.</p>
<div class="formula">sen 2α = 2 sen α cos α${E}cos 2α = cos² α − sen² α${E}tg 2α = ${fr("2 tg α", "1 − tg² α")}</div>
<p>Usando sen² α + cos² α = 1, el coseno del ángulo doble también se escribe cos 2α = 2 cos² α − 1 = 1 − 2 sen² α. Estas dos formas son muy útiles para resolver ecuaciones.</p>

<h3>Ángulo mitad</h3>
<p>Despejando de las dos últimas expresiones (cambiando α por α/2) salen las fórmulas del ángulo mitad. El signo de la raíz depende del cuadrante en el que esté α/2.</p>
<div class="formula">sen ${fr("α", "2")} = ±${rt(fr("1 − cos α", "2"))}${E}cos ${fr("α", "2")} = ±${rt(fr("1 + cos α", "2"))}${E}tg ${fr("α", "2")} = ±${rt(fr("1 − cos α", "1 + cos α"))}</div>
${resuelto(`Sabiendo que α es agudo y sen α = ${fr("3", "5")}, calcula sen 2α, cos 2α y cos ${fr("α", "2")}.`, [
  `Primero, el coseno de α (positivo, porque α es agudo).
   ${c(`cos α = ${rt(`1 − ${fr("9", "25")}`)} = ${fr("4", "5")}`)}`,
  `Las fórmulas del ángulo doble.
   ${c(`sen 2α = 2 · ${fr("3", "5")} · ${fr("4", "5")} = ${fr("24", "25")}${E}cos 2α = ${fr("16", "25")} − ${fr("9", "25")} = ${fr("7", "25")}`)}`,
  `La del ángulo mitad. Si α es agudo, α/2 también lo es, así que su coseno es positivo.
   ${c(`cos ${fr("α", "2")} = ${rt(fr("1 + 4/5", "2"))} = ${rt(fr("9", "10"))} = ${fr("3", rt("10"))} = ${fr(`3${rt("10")}`, "10")}`)}`,
])}

<h3>Transformar sumas en productos</h3>
<p>Para factorizar expresiones (y resolver ecuaciones) a veces conviene convertir una suma de senos o cosenos en un producto:</p>
<div class="formula">sen A + sen B = 2 sen ${fr("A + B", "2")} cos ${fr("A − B", "2")}${E}sen A − sen B = 2 cos ${fr("A + B", "2")} sen ${fr("A − B", "2")}</div>
<div class="formula">cos A + cos B = 2 cos ${fr("A + B", "2")} cos ${fr("A − B", "2")}${E}cos A − cos B = −2 sen ${fr("A + B", "2")} sen ${fr("A − B", "2")}</div>
<ol start="7">
  <li>Calcula el valor exacto de cos 105° y de tg 15°.
    ${sol(`cos 105° = cos (60° + 45°) = ${fr("1", "2")} · ${fr(rt("2"), "2")} − ${fr(rt("3"), "2")} · ${fr(rt("2"), "2")} = ${fr(`${rt("2")} − ${rt("6")}`, "4")}.<br>tg 15° = tg (45° − 30°) = ${fr(`1 − ${rt("3")}/3`, `1 + ${rt("3")}/3`)} = ${fr(`3 − ${rt("3")}`, `3 + ${rt("3")}`)} = 2 − ${rt("3")} (multiplicando arriba y abajo por 3 − ${rt("3")}).`)}</li>
  <li>Si cos α = −${fr("1", "3")} y α está en el segundo cuadrante, calcula sen 2α y cos 2α.
    ${sol(`sen α = ${rt(`1 − ${fr("1", "9")}`)} = ${fr(`2${rt("2")}`, "3")} (positivo en el segundo cuadrante). sen 2α = 2 · ${fr(`2${rt("2")}`, "3")} · (−${fr("1", "3")}) = −${fr(`4${rt("2")}`, "9")}. cos 2α = 2 · ${fr("1", "9")} − 1 = −${fr("7", "9")}.`)}</li>
  <li>Demuestra que ${fr("sen 2α", "1 + cos 2α")} = tg α.
    ${sol(`Con cos 2α = 2 cos² α − 1, el denominador es 2 cos² α. Queda ${fr("2 sen α cos α", "2 cos² α")} = ${fr("sen α", "cos α")} = tg α.`)}</li>
</ol>

<h2>Ecuaciones trigonométricas</h2>
<p>En una ecuación trigonométrica la incógnita aparece dentro de una razón. El método general es:</p>
<ol>
  <li>usar las fórmulas para que quede <strong>una sola razón de un solo ángulo</strong>;</li>
  <li>despejar esa razón (a veces resolviendo una ecuación de segundo grado o factorizando);</li>
  <li>buscar todos los ángulos que tienen ese valor y añadir las vueltas completas: <strong>+ 360° · k</strong>, con k entero (o + 180° · k en la tangente, que se repite cada media vuelta).</li>
</ol>
<div class="ejemplo">
  <p class="ej-t">Ejemplo</p>
  <p class="ej-q">Resuelve 2 sen x = 1.</p>
  <p>sen x = ${fr("1", "2")}. En la primera vuelta hay dos ángulos con ese seno: 30° y su suplementario, 150°.</p>
  <p>Soluciones: x = 30° + 360° · k y x = 150° + 360° · k, con k ∈ ℤ.</p>
</div>
${resuelto(`Resuelve 2 cos² x + 3 sen x = 3.`, [
  `Se deja todo en función del seno con cos² x = 1 − sen² x.
   ${c(`2(1 − sen² x) + 3 sen x = 3 → 2 sen² x − 3 sen x + 1 = 0`)}`,
  `Es una ecuación de segundo grado en sen x.
   ${c(`sen x = ${fr("3 ± 1", "4")} → sen x = 1 o sen x = ${fr("1", "2")}`)}`,
  `Se buscan los ángulos.
   ${c(`sen x = 1 → x = 90° + 360° · k`)}
   ${c(`sen x = ${fr("1", "2")} → x = 30° + 360° · k, x = 150° + 360° · k`)}`,
])}
${resuelto(`Resuelve sen 2x = cos x en [0°, 360°).`, [
  `Se pasa todo al ángulo x con la fórmula del ángulo doble.
   ${c(`2 sen x cos x = cos x → 2 sen x cos x − cos x = 0`)}`,
  `Se saca factor común. ¡No se divide entre cos x, porque se perderían soluciones!
   ${c(`cos x (2 sen x − 1) = 0`)}`,
  `Cada factor igual a cero.
   ${c(`cos x = 0 → x = 90°, x = 270°`)}
   ${c(`sen x = ${fr("1", "2")} → x = 30°, x = 150°`)}
   Soluciones: 30°, 90°, 150° y 270°.`,
])}
<ol start="10">
  <li>Resuelve: a) tg x = ${rt("3")}${E}b) 2 cos x + ${rt("2")} = 0${E}c) sen² x = ${fr("1", "4")}
    ${sol(`a) x = 60° + 180° · k.<br>b) cos x = −${fr(rt("2"), "2")} → x = 135° + 360° · k, x = 225° + 360° · k.<br>c) sen x = ±${fr("1", "2")} → x = 30°, 150°, 210°, 330° (+ 360° · k); dicho de otra forma, x = 30° + 180° · k y x = 150° + 180° · k.`)}</li>
  <li>Resuelve cos 2x = cos x en [0°, 360°).
    ${sol(`2 cos² x − 1 = cos x → 2 cos² x − cos x − 1 = 0 → cos x = 1 o cos x = −${fr("1", "2")}. Soluciones: 0°, 120° y 240°.`)}</li>
</ol>

<h2>Resolución de triángulos rectángulos</h2>
<p><strong>Resolver un triángulo</strong> es calcular sus tres lados y sus tres ángulos. En uno rectángulo ya se conoce un ángulo (90°), y basta con otros dos datos, siempre que uno sea un lado. Se usan tres herramientas:</p>
<ul>
  <li>los ángulos agudos suman 90°;</li>
  <li>el teorema de Pitágoras;</li>
  <li>las razones trigonométricas.</li>
</ul>
${resuelto(`En un triángulo rectángulo en A, la hipotenusa mide a = 10 cm y el ángulo B = 35°. Resuélvelo.`, [
  `El otro ángulo agudo.
   ${c(`C = 90° − 35° = 55°`)}`,
  `El cateto b está enfrente de B: es su cateto opuesto.
   ${c(`sen 35° = ${fr("b", "10")} → b = 10 · sen 35° ≈ 5,74 cm`)}`,
  `El cateto c es contiguo a B.
   ${c(`cos 35° = ${fr("c", "10")} → c = 10 · cos 35° ≈ 8,19 cm`)}
   Comprobación: 5,74² + 8,19² ≈ 100 ✓.`,
])}

<h3>Problemas de alturas y distancias</h3>
<p>El <strong>ángulo de elevación</strong> es el que forma la visual hacia un objeto alto con la horizontal; el de <strong>depresión</strong>, el que forma la visual hacia abajo. Muchos problemas se resuelven dibujando el triángulo rectángulo que forman el observador, el pie del objeto y su punto más alto.</p>
${resuelto(`Desde un punto del suelo se ve la parte alta de una torre con un ángulo de 45°. Alejándonos 20 m en línea recta, el ángulo es de 30°. ¿Cuánto mide la torre?`, [
  `Se llaman h a la altura y x a la distancia desde el primer punto al pie de la torre. Hay dos triángulos rectángulos con el mismo cateto h.
   ${c(`tg 45° = ${fr("h", "x")} → h = x${E}tg 30° = ${fr("h", "x + 20")} → h = ${fr(rt("3"), "3")}(x + 20)`)}`,
  `Se igualan las dos expresiones de h (es un sistema).
   ${c(`x = ${fr(rt("3"), "3")}(x + 20) → 3x = ${rt("3")}x + 20${rt("3")} → x = ${fr(`20${rt("3")}`, `3 − ${rt("3")}`)} ≈ 27,32 m`)}`,
  `Como h = x, la torre mide unos <strong>27,32 m</strong>.`,
])}
<ol start="12">
  <li>Una escalera de 5 m está apoyada en una pared y forma con el suelo un ángulo de 70°. ¿A qué altura llega? ¿A qué distancia de la pared está su pie?
    ${sol(`Altura = 5 · sen 70° ≈ 4,70 m. Distancia = 5 · cos 70° ≈ 1,71 m.`)}</li>
  <li>Desde lo alto de un faro de 40 m se ve un barco con un ángulo de depresión de 12°. ¿A qué distancia del faro está el barco?
    ${sol(`El ángulo de depresión es igual al de elevación desde el barco. tg 12° = ${fr("40", "d")} → d = ${fr("40", "tg 12°")} ≈ 188,2 m.`)}</li>
</ol>

<h2>Resolución de triángulos cualesquiera</h2>
${triGen}
<p>Si el triángulo no es rectángulo, se usan dos teoremas que relacionan lados y ángulos. Recuerda además que los tres ángulos suman <strong>180°</strong>.</p>

<h3>Teorema del seno</h3>
<p>Los lados son proporcionales a los senos de los ángulos opuestos:</p>
<div class="formula">${fr("a", "sen A")} = ${fr("b", "sen B")} = ${fr("c", "sen C")}</div>
<p>Se demuestra trazando la altura h desde C: h = b · sen A y también h = a · sen B, así que b sen A = a sen B. Se usa cuando se conocen <strong>dos ángulos y un lado</strong>, o <strong>dos lados y el ángulo opuesto a uno de ellos</strong>.</p>
${resuelto(`Resuelve el triángulo con A = 40°, B = 60° y a = 10 cm.`, [
  `El tercer ángulo.
   ${c(`C = 180° − 40° − 60° = 80°`)}`,
  `Teorema del seno con la pareja conocida (a, A).
   ${c(`${fr("10", "sen 40°")} = ${fr("b", "sen 60°")} → b = ${fr("10 · sen 60°", "sen 40°")} ≈ 13,47 cm`)}`,
  `Igual con c.
   ${c(`c = ${fr("10 · sen 80°", "sen 40°")} ≈ 15,32 cm`)}`,
])}

<h3>Teorema del coseno</h3>
<p>Es una generalización del teorema de Pitágoras: añade un término de corrección que depende del ángulo.</p>
<div class="formula">a² = b² + c² − 2bc · cos A</div>
<p>Y de forma análoga, b² = a² + c² − 2ac · cos B y c² = a² + b² − 2ab · cos C. Si A = 90°, cos A = 0 y queda Pitágoras. Se usa cuando se conocen <strong>dos lados y el ángulo que forman</strong>, o <strong>los tres lados</strong>.</p>
${resuelto(`Resuelve el triángulo con b = 5 cm, c = 7 cm y A = 60°.`, [
  `El lado a con el teorema del coseno.
   ${c(`a² = 25 + 49 − 2 · 5 · 7 · ${fr("1", "2")} = 39 → a = ${rt("39")} ≈ 6,24 cm`)}`,
  `Otro ángulo, también con el teorema del coseno (así no hay dudas con el seno).
   ${c(`cos B = ${fr("a² + c² − b²", "2ac")} = ${fr("39 + 49 − 25", `2 · ${rt("39")} · 7`)} ≈ 0,7206 → B ≈ 43,9°`)}`,
  `El tercero, restando.
   ${c(`C ≈ 180° − 60° − 43,9° = 76,1°`)}`,
])}

<h3>El caso dudoso</h3>
<p>Cuando se conocen dos lados y el ángulo opuesto a uno de ellos, el teorema del seno da el seno de otro ángulo. Pero hay dos ángulos entre 0° y 180° con el mismo seno (α y 180° − α), así que puede haber <strong>dos triángulos</strong>, uno o ninguno. Hay que comprobar cada posibilidad.</p>
${resuelto(`Resuelve el triángulo con a = 6, b = 8 y A = 30°.`, [
  `Teorema del seno para B.
   ${c(`sen B = ${fr("8 · sen 30°", "6")} = ${fr("2", "3")} → B ≈ 41,81° o B ≈ 138,19°`)}`,
  `Se comprueba que cada opción deja sitio para el tercer ángulo.
   ${c(`30° + 41,81° &lt; 180° ✓${E}30° + 138,19° = 168,19° &lt; 180° ✓`)}
   Las dos valen: hay <strong>dos triángulos</strong>.`,
  `Se termina cada uno.
   ${c(`B ≈ 41,81°: C ≈ 108,19°, c = ${fr("6 · sen C", "sen 30°")} ≈ 11,40`)}
   ${c(`B ≈ 138,19°: C ≈ 11,81°, c ≈ 2,46`)}`,
])}

<h3>Área de un triángulo</h3>
<p>Como la altura es h = b · sen A, el área (base por altura entre dos) se puede calcular con dos lados y el ángulo que forman. Si se conocen los tres lados, la <strong>fórmula de Herón</strong> da el área directamente (s es el semiperímetro).</p>
<div class="formula">Área = ${fr("1", "2")} · b · c · sen A${E}Área = ${rt("s(s − a)(s − b)(s − c)")}, con s = ${fr("a + b + c", "2")}</div>
<div class="ejemplo">
  <p class="ej-t">Ejemplo</p>
  <p>Un triángulo de lados 5, 6 y 7: s = 9 y área = ${rt("9 · 4 · 3 · 2")} = ${rt("216")} = 6${rt("6")} ≈ 14,70 u².</p>
</div>
<ol start="14">
  <li>Resuelve el triángulo de lados a = 5, b = 6 y c = 7.
    ${sol(`cos A = ${fr("36 + 49 − 25", "84")} = ${fr("5", "7")} → A ≈ 44,42°. cos B = ${fr("25 + 49 − 36", "70")} = ${fr("19", "35")} → B ≈ 57,12°. C ≈ 180° − 44,42° − 57,12° = 78,46° (comprobación: cos C = ${fr("12", "60")} = 0,2 ✓).`)}</li>
  <li>Dos barcos salen del mismo puerto a la vez. Uno navega en línea recta y recorre 12 km; el otro, también en línea recta, 9 km. Las dos rutas forman un ángulo de 75°. ¿A qué distancia están los barcos?
    ${sol(`d² = 12² + 9² − 2 · 12 · 9 · cos 75° = 225 − 216 · 0,2588 ≈ 169,1 → d ≈ 13,0 km.`)}</li>
  <li>Para medir la distancia entre dos puntos A y B separados por un lago, se elige un punto C desde el que se ven los dos. Se mide CA = 150 m, CB = 200 m y el ángulo ACB = 50°. Calcula AB y el área del triángulo.
    ${sol(`AB² = 150² + 200² − 2 · 150 · 200 · cos 50° = 62 500 − 60 000 · 0,6428 ≈ 23 932 → AB ≈ 154,7 m. Área = ${fr("1", "2")} · 150 · 200 · sen 50° ≈ 11 491 m².`)}</li>
  <li>¿Cuántos triángulos hay con a = 3, b = 8 y A = 40°?
    ${sol(`sen B = ${fr("8 · sen 40°", "3")} ≈ 1,71 &gt; 1. Ningún ángulo tiene ese seno: <strong>no existe</strong> ningún triángulo con esos datos.`)}</li>
</ol>

<h2>Resumen</h2>
<div class="tabla"><table>
  <tr><th>Datos conocidos</th><th>Qué usar</th></tr>
  <tr><td>Triángulo rectángulo</td><td>Razones trigonométricas, Pitágoras y que los agudos suman 90°</td></tr>
  <tr><td>Dos ángulos y un lado</td><td>Tercer ángulo restando y teorema del seno</td></tr>
  <tr><td>Dos lados y el ángulo que forman</td><td>Teorema del coseno para el tercer lado</td></tr>
  <tr><td>Tres lados</td><td>Teorema del coseno para los ángulos</td></tr>
  <tr><td>Dos lados y un ángulo opuesto</td><td>Teorema del seno, con cuidado: puede haber 0, 1 o 2 soluciones</td></tr>
</table></div>
`;
})();
