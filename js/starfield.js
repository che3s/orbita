/*
 * Fondo de estrellas en 3D.
 *
 * Cada estrella tiene una posición (x, y, z) delante de la cámara y se proyecta
 * en perspectiva: las cercanas se ven más grandes, más brillantes y se mueven
 * más que las lejanas. La cámara avanza muy despacio, sigue un poco al ratón o
 * al dedo (y a la inclinación del móvil si el navegador la da), y al entrar en
 * un planeta da un acelerón hacia delante: las estrellas pasan a tu lado.
 *
 * API: Starfield.dolly(nivel, ms). nivel 1 es el sistema solar; un nivel mayor
 * acerca la cámara y uno menor la aleja.
 */
window.Starfield = (function () {
  const canvas = document.getElementById("stars");
  const ctx = canvas.getContext("2d");
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  const NEAR = 0.06;
  const DRIFT = 0.0045; // avance de crucero (unidades de profundidad por segundo)
  const COLORS = ["#e6ecff", "#e6ecff", "#e6ecff", "#c9d8ff", "#ffe6bf", "#b6c9ff"];

  let W = 0;
  let H = 0;
  let dpr = 1;
  let F = 1;
  let stars = [];
  let raf = 0;
  let last = 0;
  let time = 0;

  // Cámara: desplazamiento lateral que sigue al puntero, con suavidad.
  const cam = { x: 0, y: 0, tx: 0, ty: 0 };
  // Viaje en profundidad pendiente de las transiciones.
  let level = 1;
  let trip = null; // { from, D, t0, ms, done }
  let speed = 0; // velocidad instantánea en z, para las estelas

  function rand(a, b) {
    return a + Math.random() * (b - a);
  }

  // Medio ancho y medio alto de la vista a profundidad 1, con un margen para el paralaje.
  const bx = () => (W / 2 + 50) / F;
  const by = () => (H / 2 + 50) / F;

  function spawn(s, z, fresh) {
    // Dentro del cono de visión: así todas las estrellas caen en pantalla.
    s.x = rand(-bx(), bx()) * z;
    s.y = rand(-by(), by()) * z;
    s.z = z;
    s.age = fresh ? 0 : 10;
    s.px = null;
    return s;
  }

  function build() {
    const n = Math.round(Math.max(450, Math.min(1500, (W * H) / 1000)));
    stars = [];
    for (let i = 0; i < n; i++) {
      const s = spawn({}, rand(NEAR, 1), false);
      const r = Math.random();
      s.mag = r > 0.982 ? 2.4 : r > 0.92 ? 1.5 : rand(0.6, 1); // unas pocas estrellas muy brillantes
      s.col = COLORS[(Math.random() * COLORS.length) | 0];
      s.tw = Math.random() < 0.35 ? rand(0.6, 2.2) : 0; // centelleo
      s.ph = rand(0, Math.PI * 2);
      stars.push(s);
    }
  }

  // Halo suave para las estrellas brillantes, dibujado una vez.
  const glow = document.createElement("canvas");
  (function () {
    const g = glow.getContext("2d");
    glow.width = glow.height = 64;
    const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grd.addColorStop(0, "rgba(235,242,255,0.9)");
    grd.addColorStop(0.12, "rgba(210,225,255,0.45)");
    grd.addColorStop(0.4, "rgba(160,185,255,0.1)");
    grd.addColorStop(1, "rgba(160,185,255,0)");
    g.fillStyle = grd;
    g.fillRect(0, 0, 64, 64);
  })();

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    canvas.style.width = W + "px";
    canvas.style.height = H + "px";
    F = Math.max(W, H) * 0.42;
    build();
    draw();
  }

  function draw() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const cx = W / 2;
    const cy = H / 2;
    const streak = Math.abs(speed) > 0.02;
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      const z = s.z;
      // Las cercanas se desplazan más con la cámara: eso es el paralaje.
      const sx = cx + ((s.x - cam.x) / z) * F;
      const sy = cy + ((s.y - cam.y) / z) * F;
      if (sx < -40 || sx > W + 40 || sy < -40 || sy > H + 40) {
        s.px = null;
        continue;
      }
      const near = Math.min(1, NEAR * 3.2 / z); // 0 lejos, 1 muy cerca
      let a = (0.34 + 0.66 * Math.pow(1 - z, 1.2)) * Math.min(1, s.mag);
      if (s.tw) a *= 0.72 + 0.28 * Math.sin(time * s.tw + s.ph);
      a *= Math.min(1, s.age / 0.8); // aparecen sin saltos
      const r = Math.max(0.6, (0.7 + near * 1.5) * s.mag * 0.8);

      ctx.globalAlpha = Math.min(1, a);
      if (streak && s.px !== null) {
        ctx.strokeStyle = s.col;
        ctx.lineWidth = r * 1.2;
        ctx.beginPath();
        ctx.moveTo(s.px, s.py);
        ctx.lineTo(sx, sy);
        ctx.stroke();
      } else {
        ctx.fillStyle = s.col;
        ctx.fillRect(sx - r / 2, sy - r / 2, r, r);
      }
      if (s.mag > 1.2) {
        const g = r * (s.mag > 2 ? 14 : 9);
        ctx.globalAlpha = Math.min(1, a) * 0.85;
        ctx.drawImage(glow, sx - g / 2, sy - g / 2, g, g);
      }
      s.px = sx;
      s.py = sy;
    }
    ctx.globalAlpha = 1;
  }

  function step(dt, now) {
    // Viaje de las transiciones: avance con aceleración y frenada suaves.
    let dz = DRIFT * dt;
    if (trip) {
      const t = Math.min(1, (now - trip.t0) / trip.ms);
      const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      const target = trip.D * e;
      dz += target - trip.done;
      trip.done = target;
      if (t >= 1) trip = null;
    }
    speed = dt > 0 ? dz / dt : 0;

    cam.x += (cam.tx - cam.x) * Math.min(1, dt * 1.6);
    cam.y += (cam.ty - cam.y) * Math.min(1, dt * 1.6);

    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      s.z -= dz;
      s.age += dt;
      // Al pasar junto a la cámara vuelven al fondo, y al revés.
      if (s.z < NEAR) spawn(s, s.z + (1 - NEAR), true);
      else if (s.z > 1) spawn(s, s.z - (1 - NEAR), true);
      else if (Math.abs(s.x) > bx() * 1.25 * s.z || Math.abs(s.y) > by() * 1.25 * s.z) spawn(s, rand(0.75, 1), true);
    }
  }

  function frame(now) {
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
    last = now;
    time += dt;
    step(dt, now);
    draw();
    raf = requestAnimationFrame(frame);
  }

  function start() {
    cancelAnimationFrame(raf);
    last = 0;
    if (motionQuery.matches) {
      raf = 0;
      draw();
      return;
    }
    raf = requestAnimationFrame(frame);
  }

  // ---------- Paralaje con el puntero y la inclinación ----------
  function aim(nx, ny) {
    cam.tx = nx * 0.07;
    cam.ty = ny * 0.05;
  }
  window.addEventListener(
    "pointermove",
    (e) => aim((e.clientX / W) * 2 - 1, (e.clientY / H) * 2 - 1),
    { passive: true }
  );
  window.addEventListener(
    "deviceorientation",
    (e) => {
      if (e.gamma == null || e.beta == null) return;
      aim(Math.max(-1, Math.min(1, e.gamma / 30)), Math.max(-1, Math.min(1, (e.beta - 45) / 30)));
    },
    { passive: true }
  );

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) cancelAnimationFrame(raf);
    else start();
  });
  motionQuery.addEventListener("change", start);

  let t;
  window.addEventListener("resize", () => {
    clearTimeout(t);
    t = setTimeout(resize, 120);
  });
  resize();
  start();

  return {
    dolly(s, ms) {
      if (s === level) return;
      const D = (s - level) * 0.9;
      level = s;
      if (motionQuery.matches) return;
      trip = { D: D + (trip ? trip.D - trip.done : 0), t0: performance.now(), ms: Math.max(300, ms), done: 0 };
    },
  };
})();
