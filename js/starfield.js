// Fondo de estrellas estático. Se redibuja solo al cambiar el tamaño de la ventana.
(function () {
  const canvas = document.getElementById("stars");
  const ctx = canvas.getContext("2d");

  // Generador pseudoaleatorio con semilla: el cielo es siempre el mismo.
  function rng(seed) {
    return function () {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
  }

  function draw() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = w + "px";
    canvas.style.height = h + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const rand = rng(42);
    const count = Math.round((w * h) / 2600);
    for (let i = 0; i < count; i++) {
      const x = rand() * w;
      const y = rand() * h;
      const big = rand() > 0.97;
      const r = big ? 1.1 + rand() * 0.8 : 0.3 + rand() * 0.7;
      const a = big ? 0.9 : 0.25 + rand() * 0.5;
      const warm = rand() > 0.85;
      ctx.fillStyle = warm ? `rgba(233, 205, 150, ${a})` : `rgba(242, 238, 227, ${a})`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      if (big) {
        ctx.strokeStyle = `rgba(242, 238, 227, 0.25)`;
        ctx.lineWidth = 0.6;
        ctx.beginPath();
        ctx.moveTo(x - r * 4, y); ctx.lineTo(x + r * 4, y);
        ctx.moveTo(x, y - r * 4); ctx.lineTo(x, y + r * 4);
        ctx.stroke();
      }
    }
  }

  let t;
  window.addEventListener("resize", () => {
    clearTimeout(t);
    t = setTimeout(draw, 120);
  });
  draw();
})();
