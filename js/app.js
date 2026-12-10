(function () {
  const DATA = window.PORTAL;
  const main = document.getElementById("main");
  const planetLayer = document.getElementById("planet-layer");
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const RM = () => motionQuery.matches;

  // Curvas y tiempos: todo el movimiento es lento y sin tirones.
  const EASE = "cubic-bezier(0.65, 0, 0.35, 1)";
  const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)";
  const ZOOM_MS = 2600;
  const TILT = -0.28; // inclinación del eje (radianes); la usan el WebGL y el CSS
  document.documentElement.style.setProperty("--tilt", (TILT * 180) / Math.PI + "deg");

  // El Sol se comporta como un astro más: se puede pulsar y acercar. Lleva a los exámenes PAU.
  const SUN = {
    id: "pau",
    nombre: DATA.pau.nombre,
    color: "#F4B54E",
    superficie: "sol",
    anillo: false,
    emisivo: true,
  };

  // ---------- Utilidades ----------
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const courseName = (c) => (c === 1 ? "1º Bachillerato" : "2º Bachillerato");
  const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
  // En móvil el botón se acorta a «Volver»; el texto completo sigue para lectores de pantalla.
  const BACK_HOME = `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 6l-6 6 6 6"/></svg><span>Volver<span class="lg"> al sistema solar</span></span>`;

  // Transiciones activadas o no (botón de la barra superior).
  let fxOn = localStorage.getItem("orbita-transiciones") !== "0";

  function anim(el, frames, opts) {
    const o = Object.assign({ fill: "both", easing: EASE }, opts);
    if (!fxOn) {
      o.duration = 0;
      o.delay = 0;
    } else if (RM()) {
      o.duration = Math.min(o.duration, 200);
      o.delay = 0;
    }
    return el.animate(frames, o);
  }
  const done = (a) => a.finished.catch(() => {});

  function getCourse() {
    const v = Number(localStorage.getItem("orbita-curso"));
    return v === 1 || v === 2 ? v : 0;
  }
  function topicsFor(m, course) {
    return course ? m.temas.filter((t) => t.curso === course) : m.temas;
  }

  // ---------- Filtro de curso ----------
  const courseButtons = document.querySelectorAll(".course-filter button");
  function syncCourseButtons() {
    const c = getCourse();
    courseButtons.forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.course) === c)));
  }
  courseButtons.forEach((b) =>
    b.addEventListener("click", () => {
      localStorage.setItem("orbita-curso", b.dataset.course);
      syncCourseButtons();
      route({ soft: true });
    })
  );
  syncCourseButtons();
  document.getElementById("brand-name").textContent = DATA.nombre;

  // ---------- Interruptor de transiciones ----------
  const fxToggle = document.getElementById("fx-toggle");
  function syncFx() {
    fxToggle.setAttribute("aria-pressed", String(fxOn));
    fxToggle.title = fxOn ? "Desactivar transiciones" : "Activar transiciones";
  }
  fxToggle.addEventListener("click", () => {
    fxOn = !fxOn;
    localStorage.setItem("orbita-transiciones", fxOn ? "1" : "0");
    syncFx();
    // Al desactivarlas, lo que estuviera animándose llega a su final al instante.
    if (!fxOn) {
      document.getAnimations().forEach((a) => {
        if (a instanceof CSSAnimation) return;
        try {
          a.finish();
        } catch (e) {}
      });
    }
  });
  syncFx();

  // ---------- Música ----------
  const musicToggle = document.getElementById("music-toggle");
  let musicOn = localStorage.getItem("orbita-musica") !== "0";
  function syncMusic() {
    musicToggle.setAttribute("aria-pressed", String(musicOn));
    musicToggle.title = musicOn ? "Desactivar música" : "Activar música";
  }
  if (!window.Ambient || !Ambient.supported) {
    musicToggle.hidden = true;
  } else {
    musicToggle.addEventListener("click", () => {
      // Si estaba activada pero el navegador aún no la dejaba sonar, este clic la arranca.
      if (musicOn && !Ambient.playing) {
        Ambient.start();
        return;
      }
      musicOn = !musicOn;
      localStorage.setItem("orbita-musica", musicOn ? "1" : "0");
      syncMusic();
      if (musicOn) Ambient.start();
      else Ambient.stop();
    });
    // Los navegadores solo permiten sonido tras una interacción: arranca con la primera.
    const unlock = (e) => {
      if (musicToggle.contains(e.target)) return;
      window.removeEventListener("pointerdown", unlock, true);
      window.removeEventListener("keydown", unlock, true);
      if (musicOn) Ambient.start();
    };
    window.addEventListener("pointerdown", unlock, true);
    window.addEventListener("keydown", unlock, true);
  }
  syncMusic();

  // ---------- Fondo: la cámara se acerca un poco a las estrellas ----------
  // (js/starfield.js mueve la cámara en profundidad: las estrellas pasan a tu lado)
  function starsTo(s, ms) {
    if (window.Starfield) window.Starfield.dolly(s, ms);
  }

  // ---------- Planeta pequeño (CSS) ----------
  function planetCSS(m, cls = "") {
    const ring = (side) => (m.anillo ? `<span class="ring ${side}"></span>` : "");
    return `<span class="planet ${cls}" style="--c:${m.color};--tex:url(${PlanetTex.smallUrl(m)})" aria-hidden="true">${ring(
      "back"
    )}<span class="surface"></span>${ring("front")}</span>`;
  }

  // ---------- Planeta grande (WebGL), vive fuera de <main> ----------
  let big = null;

  function subjectGeometry(m) {
    const W = window.innerWidth;
    const H = window.innerHeight;
    const narrow = W < 700;
    const ext = m.anillo ? 1.65 : 1; // los anillos ocupan más que el disco
    if (narrow) {
      // En móvil el planeta asoma por el borde izquierdo y los temas lo rodean en arco,
      // por debajo del bloque con el título (se mide si ya está en pantalla).
      const key = main.querySelector(".subject-key");
      const top = key ? Math.round(key.getBoundingClientRect().bottom + 14) : 214;
      const bottom = 24;
      const R = Math.round(Math.min(W * 0.3, 130) / (m.anillo ? 1.3 : 1));
      const cy = (top + H - bottom) / 2;
      return { narrow, W, H, top, cx: R * 0.15, cy, R, ext, ry: (H - top - bottom) / 2 - 6, rx: R * ext + 30, labelW: 260 };
    }
    const top = 84;
    const bottom = 150;
    const labelW = Math.min(250, W * 0.19);
    let R = Math.min(H * 0.25, (W / 2 - labelW - 110) / ext, 250);
    R = Math.round(Math.max(R, 56));
    const cy = (top + H - bottom) / 2;
    const ry = (H - top - bottom) / 2 - 16;
    return { narrow, W, H, cx: W / 2, cy, R, ext, ry, rx: R * ext + 48, labelW };
  }

  function createBig(m, G) {
    const el = document.createElement("div");
    el.className = "big-planet" + (m.emisivo ? " is-sun" : "");
    el.style.setProperty("--c", m.color);
    const ring = (side) => (m.anillo ? `<span class="ring ${side}"></span>` : "");
    el.innerHTML = `${ring("back")}<canvas class="surface-gl"></canvas>${ring("front")}`;
    planetLayer.appendChild(el);

    const canvas = el.querySelector("canvas");
    const tex = PlanetTex.generate(m, 1024).canvas;
    const gl = window.PlanetGL.create(canvas, tex, {
      color: m.color,
      tilt: m.emisivo ? 0 : TILT,
      period: m.emisivo ? 160 : 95,
      emissive: !!m.emisivo,
      reduceMotion: RM(),
    });
    if (!gl) {
      // Sin WebGL: planeta CSS estático.
      const s = document.createElement("span");
      s.className = "surface";
      s.style.setProperty("--tex", `url(${PlanetTex.smallUrl(m)})`);
      canvas.replaceWith(s);
    }
    big = { id: m.id, m, el, gl, G };
    placeBig(G);
    return big;
  }

  function placeBig(G) {
    if (!big) return;
    big.G = G;
    const d = 2 * G.R;
    Object.assign(big.el.style, { left: G.cx - G.R + "px", top: G.cy - G.R + "px", width: d + "px", height: d + "px" });
    big.el.style.setProperty("--size", d + "px");
    if (big.gl) big.gl.resize(d);
  }

  function destroyBig(b) {
    if (!b) return;
    if (b.gl) b.gl.destroy();
    b.el.remove();
  }

  async function fadeOutBig(ms) {
    const b = big;
    big = null;
    if (!b) return;
    if (b.gl) b.gl.spin(false);
    await done(anim(b.el, [{ opacity: 1 }, { opacity: 0 }], { duration: ms, easing: "ease" }));
    destroyBig(b);
  }

  // ---------- Vista: sistema solar ----------
  let orbitTime = 0;

  function startOrrery(scene, planets) {
    const svg = scene.querySelector(".orbits");
    const bodies = [...scene.querySelectorAll(".body")];
    const sunEl = scene.querySelector(".sun");
    const toggle = document.querySelector(".motion-toggle");
    const n = planets.length;
    const phase = planets.map((_, i) => i * 2.39996 + 0.6);

    let paused = RM() || localStorage.getItem("orbita-pausa") === "1";
    let hover = false;
    let frozen = false;
    let geo = null;
    let raf = 0;
    let last = performance.now();
    let speedK = paused ? 0 : 1; // el sistema acelera y frena con suavidad
    let drag = null; // arrastre en curso: { x, t, moved }
    let fling = 0; // velocidad de inercia tras soltar
    let suppressClick = false;

    function layout() {
      const W = window.innerWidth;
      const H = window.innerHeight;
      const narrow = W < 640;
      const labelRoom = narrow ? 30 : 100;
      const vRoom = narrow ? 190 : 120;
      // En móvil la vista es más cenital para aprovechar la altura de la pantalla.
      const tilt = narrow ? Math.max(0.74, Math.min(1.05, (H / 2 - vRoom) / (W / 2 - labelRoom))) : 0.42;
      const rxMax = Math.max(80, Math.min(W / 2 - labelRoom, (H / 2 - vRoom) / tilt));
      const scale = Math.max(narrow ? 0.42 : 0.6, Math.min(1, rxMax / 460));
      const cy = narrow ? H / 2 + 24 : H / 2;
      const orbits = planets.map((m, i) => {
        const rx = rxMax * (0.27 + 0.73 * (n > 1 ? i / (n - 1) : 0.5));
        return {
          rx,
          ry: rx * tilt,
          size: Math.round((16 + Math.min(m.tamano || m.temas.length, 12) * 2.4) * scale),
          speed: 0.085 * Math.pow((rxMax * 0.27) / rx, 1.5),
        };
      });
      geo = { W, H, cx: W / 2, cy, orbits, scale, sun: Math.round(46 * scale) };
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      // Cada órbita es tenue por detrás del Sol y luminosa por delante.
      svg.innerHTML =
        `<defs><linearGradient id="orbit-depth" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#9fb4ff" stop-opacity="0.05"/>
          <stop offset="0.5" stop-color="#c9d5ff" stop-opacity="0.16"/>
          <stop offset="1" stop-color="#f3e2b8" stop-opacity="0.5"/>
        </linearGradient></defs>` +
        orbits
          .map((o, i) => `<ellipse class="orbit" data-i="${i}" cx="${geo.cx}" cy="${cy}" rx="${o.rx}" ry="${o.ry}"/>`)
          .join("");
      scene.style.setProperty("--sun", `${geo.sun}px`);
      scene.style.setProperty("--sun-y", `${cy}px`);
      bodies.forEach((b, i) => b.style.setProperty("--size", orbits[i].size + "px"));
      place();
    }

    function posOf(i) {
      const o = geo.orbits[i];
      const a = phase[i] + orbitTime * o.speed;
      const s = Math.sin(a);
      // Perspectiva: lo que pasa por delante del Sol se ve más grande y más luminoso.
      const near = (s + 1) / 2;
      const depth = 0.6 + 0.52 * near;
      return { x: geo.cx + o.rx * Math.cos(a), y: geo.cy + o.ry * s, d: o.size * depth, depth, near, front: s > 0 };
    }

    function place() {
      bodies.forEach((b, i) => {
        const p = posOf(i);
        b.style.transform = `translate(${p.x}px, ${p.y}px) scale(${p.depth})`;
        b.style.setProperty("--near", p.near.toFixed(3));
        b.style.zIndex = p.front ? 30 + i : 10 - i;
      });
    }

    function frame(now) {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const target = paused || hover || frozen || drag ? 0 : 1;
      speedK += (target - speedK) * Math.min(1, dt * (target ? 0.9 : 3));
      // Al soltar un arrastre, el sistema sigue girando un poco por inercia.
      if (!drag && Math.abs(fling) > 0.01 && !frozen) {
        orbitTime += fling * dt;
        fling *= Math.exp(-dt * 2.2);
        place();
      }
      if (speedK > 0.001 && !frozen) {
        orbitTime += dt * speedK;
        place();
      }
      raf = requestAnimationFrame(frame);
    }

    function syncToggle() {
      toggle.textContent = paused ? "Reanudar órbitas" : "Pausar órbitas";
      toggle.setAttribute("aria-pressed", String(paused));
    }
    toggle.addEventListener("click", () => {
      paused = !paused;
      localStorage.setItem("orbita-pausa", paused ? "1" : "0");
      syncToggle();
    });
    syncToggle();

    function highlight(i, on) {
      hover = on;
      bodies[i].classList.toggle("is-hot", on);
      const orbit = svg.querySelector(`[data-i="${i}"]`);
      if (orbit) orbit.classList.toggle("is-hot", on);
    }
    function hotSun(on) {
      hover = on;
      sunEl.classList.toggle("is-hot", on);
    }
    sunEl.addEventListener("mouseenter", () => hotSun(true));
    sunEl.addEventListener("mouseleave", () => hotSun(false));
    sunEl.addEventListener("focus", () => hotSun(true));
    sunEl.addEventListener("blur", () => hotSun(false));
    bodies.forEach((b, i) => {
      b.addEventListener("mouseenter", () => highlight(i, true));
      b.addEventListener("mouseleave", () => highlight(i, false));
      b.addEventListener("focus", () => highlight(i, true));
      b.addEventListener("blur", () => highlight(i, false));
    });

    // Arrastrar en horizontal hace girar el sistema (con el dedo o el ratón).
    function dragK() {
      return 7 / Math.max(240, geo.W);
    }
    scene.addEventListener("pointerdown", (e) => {
      if (frozen || (e.pointerType === "mouse" && e.button !== 0)) return;
      drag = { x: e.clientX, y: e.clientY, t: performance.now(), moved: false, id: e.pointerId };
      fling = 0;
      suppressClick = false;
    });
    window.addEventListener("pointermove", onDragMove);
    window.addEventListener("pointerup", onDragEnd);
    window.addEventListener("pointercancel", onDragEnd);
    function onDragMove(e) {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x;
      if (!drag.moved && Math.abs(dx) < 8) return;
      if (!drag.moved) {
        drag.moved = true;
        scene.classList.add("is-dragging");
      }
      const now = performance.now();
      const dt = Math.max(0.008, (now - drag.t) / 1000);
      const dTime = dx * dragK();
      orbitTime += dTime;
      fling = fling * 0.5 + (dTime / dt) * 0.5;
      drag.x = e.clientX;
      drag.t = now;
      place();
    }
    function onDragEnd(e) {
      if (!drag || e.pointerId !== drag.id) return;
      if (drag.moved) {
        suppressClick = true;
        if (performance.now() - drag.t > 120) fling = 0;
        fling = Math.max(-6, Math.min(6, fling));
      }
      scene.classList.remove("is-dragging");
      drag = null;
    }

    window.addEventListener("resize", layout);
    layout();
    raf = requestAnimationFrame(frame);

    return {
      bodies,
      sunEl,
      posOf,
      sunPos: () => ({ x: geo.cx, y: geo.cy, d: geo.sun }),
      freeze() {
        frozen = true;
      },
      unfreeze() {
        frozen = false;
      },
      dragged() {
        const d = suppressClick;
        suppressClick = false;
        return d;
      },
      stop() {
        cancelAnimationFrame(raf);
        window.removeEventListener("resize", layout);
        window.removeEventListener("pointermove", onDragMove);
        window.removeEventListener("pointerup", onDragEnd);
        window.removeEventListener("pointercancel", onDragEnd);
      },
    };
  }

  function viewHome(ctx) {
    const course = getCourse();
    document.title = `${DATA.nombre} | Bachillerato`;
    const planets = window.CATALOGO ? planetasSistema(course) : DATA.materias;
    const propio = window.CATALOGO && !!sistemaGuardado();
    const etiqueta = (m) => {
      if (!m.generado) return plural(topicsFor(m, course).length, "tema", "temas");
      const cu = curr(m.asig);
      return cu ? plural(cu.saberes.length, "bloque", "bloques") : `${m.asig.curso}.º`;
    };

    main.innerHTML = `
      <section class="stage home-stage">
        <div class="scene">
          <svg class="orbits" aria-hidden="true"></svg>
          <a class="sun" href="#/pau" aria-label="${esc(DATA.pau.nombre)}: exámenes de prueba">
            <span class="sun-label" aria-hidden="true">${esc(DATA.pau.nombre)}<small>Exámenes de prueba</small></span>
          </a>
          ${planets
            .map((m) => {
              const empty = !m.generado && !topicsFor(m, course).length;
              return `<a class="body ${empty ? "is-empty" : ""} ${m.generado ? "is-new" : ""}" href="#/${m.id}" data-id="${m.id}">
                ${planetCSS(m)}
                <span class="body-label"><span class="name-full">${esc(m.nombre)}</span><span class="name-short">${esc(m.corto || m.nombre)}</span><small>${etiqueta(m)}</small></span>
              </a>`;
            })
            .join("")}
        </div>
        <div class="stage-key home-key">
          <p class="home-links"><a class="back" href="#/asignaturas">Asignaturas y temario</a><a class="back" href="#/estudiar">Estudiar mejor</a></p>
          <h1 class="home-title" tabindex="-1">${esc(DATA.nombre)}</h1>
          <p class="lema">${esc(DATA.lema)}</p>
          ${
            !planets.length
              ? `<p class="sys-note">${course ? `No hay asignaturas de ${course}.º en tu sistema solar.` : "Tu sistema solar está vacío."} <a href="#/asignaturas">Elige tus asignaturas</a></p>`
              : propio
              ? `<p class="sys-note">Tu sistema solar: ${plural(planets.length, "planeta", "planetas")}. <a href="#/asignaturas">Cambiar asignaturas</a></p>`
              : ""
          }
        </div>
        <p class="stage-hint">Pulsa un planeta para ver sus temas. Arrastra para girar el sistema.</p>
        <button type="button" class="motion-toggle"></button>
      </section>`;

    const scene = main.querySelector(".scene");
    const overlays = [...main.querySelectorAll(".stage-key, .stage-hint, .motion-toggle")];
    const orr = startOrrery(scene, planets);
    let leaving = false;
    // Los planetas nuevos muestran cuántos bloques tienen cuando llega el currículo.
    if (planets.some((m) => m.generado)) {
      PlanetTex.warm(planets.filter((m) => m.generado), 1024);
      if (!window.CURRICULO)
        cargarCurriculo().then(() =>
          planets.forEach((m, j) => {
            if (m.generado) orr.bodies[j].querySelector(".body-label small").textContent = etiqueta(m);
          })
        );
    }

    // Llegada.
    const fromI = planets.findIndex((m) => m.id === ctx.fromId);
    if ((ctx.from === "subject" || ctx.from === "pau") && big && big.id === ctx.fromId && (ctx.fromId === SUN.id || fromI >= 0)) {
      // Alejamiento: el astro grande vuelve a su sitio mientras el sistema reaparece.
      const isSun = ctx.fromId === SUN.id;
      const i = fromI;
      const b = big;
      big = null;
      const G = b.G;
      const p = isSun ? orr.sunPos() : orr.posOf(i);
      const body = isSun ? orr.sunEl : orr.bodies[i];
      orr.freeze();
      body.style.visibility = "hidden";
      if (b.gl) b.gl.spin(false);
      scene.style.transformOrigin = `${p.x}px ${p.y}px`;
      anim(
        scene,
        [
          { transform: `translate(${G.cx - p.x}px, ${G.cy - p.y}px) scale(3)`, opacity: 0 },
          { transform: "translate(0px, 0px) scale(1)", opacity: 1 },
        ],
        { duration: ZOOM_MS }
      );
      const k = p.d / (2 * G.R);
      const a = anim(
        b.el,
        [{ transform: "translate(0px, 0px) scale(1)" }, { transform: `translate(${p.x - G.cx}px, ${p.y - G.cy}px) scale(${k})` }],
        { duration: ZOOM_MS }
      );
      overlays.forEach((o) => anim(o, [{ opacity: 0 }, { opacity: 1 }], { duration: 1200, delay: ZOOM_MS * 0.65, easing: "ease" }));
      starsTo(1, ZOOM_MS);
      done(a).then(async () => {
        body.style.visibility = "";
        orr.unfreeze();
        await done(anim(b.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 350, easing: "ease" }));
        destroyBig(b);
      });
    } else {
      if (big) fadeOutBig(600);
      starsTo(1, 1200);
      if (!ctx.soft) {
        anim(scene, [{ opacity: 0, transform: "scale(0.96)" }, { opacity: 1, transform: "scale(1)" }], {
          duration: 2000,
          easing: EASE_OUT,
        });
        overlays.forEach((o, j) =>
          anim(o, [{ opacity: 0 }, { opacity: 1 }], { duration: 1200, delay: 500 + j * 150, easing: "ease" })
        );
      }
    }

    // Acercamiento al pulsar un planeta.
    // `i` es el índice del planeta, o -1 para el Sol.
    async function zoomTo(i) {
      if (leaving) return;
      leaving = true;
      const isSun = i < 0;
      const m = isSun ? SUN : planets[i];
      orr.freeze();
      const p = isSun ? orr.sunPos() : orr.posOf(i);
      const G = subjectGeometry(m);
      if (big) {
        destroyBig(big);
        big = null;
      }
      const b = createBig(m, G);
      (isSun ? orr.sunEl : orr.bodies[i]).style.visibility = "hidden";
      const k = p.d / (2 * G.R);
      const a = anim(
        b.el,
        [{ transform: `translate(${p.x - G.cx}px, ${p.y - G.cy}px) scale(${k})` }, { transform: "translate(0px, 0px) scale(1)" }],
        { duration: ZOOM_MS }
      );
      scene.style.transformOrigin = `${p.x}px ${p.y}px`;
      anim(
        scene,
        [
          { transform: "translate(0px, 0px) scale(1)", opacity: 1 },
          { transform: `translate(${G.cx - p.x}px, ${G.cy - p.y}px) scale(3)`, opacity: 0 },
        ],
        { duration: ZOOM_MS }
      );
      overlays.forEach((o) => anim(o, [{ opacity: 1 }, { opacity: 0 }], { duration: 700, easing: "ease" }));
      starsTo(1.15, ZOOM_MS);
      // El planeta empieza a girar cuando la cámara ya casi ha llegado.
      setTimeout(() => b.gl && b.gl.spin(true), ZOOM_MS * 0.7);
      await done(a);
      location.hash = `#/${m.id}`;
    }

    scene.addEventListener("click", (e) => {
      const a = e.target.closest(".body, .sun");
      if (orr.dragged()) {
        e.preventDefault();
        return;
      }
      if (!a || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      zoomTo(a === orr.sunEl ? -1 : orr.bodies.indexOf(a));
    });

    return {
      view: "home",
      async leave() {
        if (leaving) return; // el acercamiento ya hizo la transición
        leaving = true;
        await done(anim(main.firstElementChild, [{ opacity: 1 }, { opacity: 0 }], { duration: 450, easing: "ease" }));
      },
      destroy() {
        orr.stop();
      },
    };
  }

  // ---------- Vista en órbita: un astro grande con enlaces a su alrededor ----------
  // La usan los planetas (rodeados de sus temas) y el Sol (rodeado de las asignaturas con examen PAU).
  function orbitView(cfg) {
    const m = cfg.body;
    document.title = cfg.docTitle;
    const arrived = big && big.id === m.id;
    if (big && !arrived) {
      destroyBig(big);
      big = null;
    }

    main.innerHTML = `
      <section class="stage subject-stage" style="--c:${m.color}">
        <svg class="moon-orbit" aria-hidden="true"><ellipse/></svg>
        <nav class="moons" aria-label="${esc(cfg.navLabel)}"></nav>
        <div class="stage-key subject-key">${cfg.keyHtml}</div>
        <div class="caption" aria-hidden="true"></div>
      </section>`;

    const stage = main.querySelector(".subject-stage");
    const moons = stage.querySelector(".moons");
    const orbitSvg = stage.querySelector(".moon-orbit");
    const ellipse = orbitSvg.querySelector("ellipse");
    const caption = stage.querySelector(".caption");
    const key = stage.querySelector(".subject-key");
    let G = subjectGeometry(m);

    if (arrived) {
      // Si el sitio final difiere del calculado durante el viaje, el planeta se desliza hasta él.
      const old = big.G;
      placeBig(G);
      if (old && (Math.abs(old.cy - G.cy) > 2 || Math.abs(old.R - G.R) > 2)) {
        anim(
          big.el,
          [
            { transform: `translate(${old.cx - G.cx}px, ${old.cy - G.cy}px) scale(${old.R / G.R})` },
            { transform: "translate(0px, 0px) scale(1)" },
          ],
          { duration: 700, easing: EASE_OUT }
        );
      }
      if (big.gl) big.gl.spin(true);
    } else {
      createBig(m, G);
      anim(big.el, [{ opacity: 0, transform: "scale(0.9)" }, { opacity: 1, transform: "scale(1)" }], {
        duration: 2200,
        easing: EASE_OUT,
      });
      if (big.gl) big.gl.spin(true);
      starsTo(1.15, 2200);
    }
    const introDelay = arrived ? 100 : 700;
    anim(key, [{ opacity: 0 }, { opacity: 1 }], { duration: 1200, delay: introDelay, easing: "ease" });
    anim(caption, [{ opacity: 0 }, { opacity: 1 }], { duration: 1200, delay: introDelay + 600, easing: "ease" });

    function showCaption(e) {
      if (!e) {
        caption.innerHTML = `<p class="cap-desc">${esc(cfg.description)}</p>`;
      } else {
        caption.innerHTML = `
          <p class="cap-meta">${esc(e.cap.meta)}</p>
          <p class="cap-title">${esc(e.cap.title)}</p>
          <p class="cap-sum">${esc(e.cap.sum)}</p>`;
      }
    }
    showCaption(null);

    function layoutMoons(animate, delay) {
      const groups = cfg.groups(getCourse()).filter((g) => g.entries.length);
      let left;
      let right;
      let headings = false;
      if (groups.length >= 2) {
        left = groups[0];
        right = groups[1];
        headings = !!(left.head || right.head);
      } else {
        const list = groups.length ? groups[0].entries : [];
        const half = Math.ceil(list.length / 2);
        left = { head: null, entries: list.slice(0, half) };
        right = { head: null, entries: list.slice(half) };
      }

      const { cx, cy, rx, ry } = G;
      orbitSvg.setAttribute("viewBox", `0 0 ${G.W} ${G.H}`);
      ellipse.setAttribute("cx", cx);
      ellipse.setAttribute("cy", cy);
      ellipse.setAttribute("rx", rx);
      ellipse.setAttribute("ry", ry);

      const step = G.narrow ? 84 : 76;
      let scroll = false;
      let scrollHeight = 0;
      const items = [];
      const heads = [];
      function side(group, dir) {
        const list = group.entries;
        const n = list.length;
        if (!n) return;
        const maxSpan = ry * 0.88 - (headings ? 30 : 0);
        const span = Math.min(maxSpan, ((n - 1) * step) / 2);
        const dense = n > 1 && (2 * span) / (n - 1) < 54; // columna apretada: letra más compacta
        list.forEach((e, j) => {
          const f = n === 1 ? 0 : (j / (n - 1)) * 2 - 1;
          const y = f * span;
          const x = rx * Math.sqrt(Math.max(0, 1 - (y / ry) ** 2));
          const px = cx + dir * x;
          const room = dir > 0 ? G.W - px - 18 : px - 18;
          items.push({ e, dir, dense, x: px, y: cy + y, w: Math.min(G.labelW, room - 30) });
        });
        if (headings && group.head) {
          const first = items[items.length - n];
          heads.push({ dir, x: first.x, y: first.y - 46, text: group.head });
        }
      }
      if (G.narrow) {
        // Una sola columna en arco: encabezado y enlaces, uno tras otro.
        const slots = [];
        groups.forEach((g) => {
          if (g.head && groups.length > 1) slots.push({ head: g.head, h: 34 });
          g.entries.forEach((e) => slots.push({ e, h: 60 }));
        });
        const total = slots.reduce((a, b) => a + b.h, 0);
        // Si no caben en el arco, la columna se puede desplazar junto al astro.
        scroll = (ry * 1.9) / total < 0.78;
        // Con desplazamiento no hace falta apretar: cada tema conserva su alto completo.
        const k = scroll ? 1 : Math.min(1, (ry * 1.9) / total);
        let y = scroll ? 18 : cy - (total * k) / 2;
        slots.forEach((sl) => {
          const yc = y + (sl.h * k) / 2;
          y += sl.h * k;
          const dy = Math.max(-ry, Math.min(ry, yc - cy));
          const x = scroll ? cx + rx : cx + rx * Math.sqrt(Math.max(0, 1 - (dy / ry) ** 2));
          if (sl.head) heads.push({ dir: 1, x, y: yc, text: sl.head });
          else items.push({ e: sl.e, dir: 1, x, y: yc, w: Math.min(G.labelW, G.W - x - 48), dense: scroll });
        });
        scrollHeight = y + 40;
      } else {
        side(left, -1);
        side(right, 1);
      }

      moons.classList.toggle("is-scroll", scroll);
      moons.style.top = scroll ? G.top + "px" : "";
      moons.scrollTop = 0;
      orbitSvg.style.display = scroll ? "none" : "";

      moons.innerHTML =
        (scroll ? `<div class="moons-spacer" style="height:${scrollHeight}px"></div>` : "") +
        heads
          .map(
            (h) =>
              `<p class="moon-head ${h.dir < 0 ? "is-left" : ""}" style="left:${h.x}px;top:${h.y}px" aria-hidden="true">${h.text}</p>`
          )
          .join("") +
        items
          .map(
            (it, k) => `<a class="moon-link ${it.dir < 0 ? "is-left" : ""} ${it.e.ready ? "is-ready" : ""} ${it.dense ? "is-dense" : ""}"
              href="${it.e.href}" data-k="${k}" style="left:${it.x}px;top:${it.y}px;--w:${it.w}px">
              <span class="mi">${it.e.icon || '<span class="moon"></span>'}<span class="moon-text">${
                it.e.num ? `<span class="moon-n">${it.e.num}</span>` : ""
              }${esc(it.e.title)}${it.e.sub ? `<small class="moon-sub">${esc(it.e.sub)}</small>` : ""}</span></span>
            </a>`
          )
          .join("");

      moons.querySelectorAll(".moon-link").forEach((a) => {
        const it = items[Number(a.dataset.k)];
        const on = () => showCaption(it.e);
        const off = () => showCaption(null);
        a.addEventListener("mouseenter", on);
        a.addEventListener("focus", on);
        a.addEventListener("mouseleave", off);
        a.addEventListener("blur", off);
        if (animate) {
          anim(
            a.querySelector(".mi"),
            [
              { opacity: 0, transform: `translateX(${-it.dir * 22}px)` },
              { opacity: 1, transform: "translateX(0px)" },
            ],
            { duration: 1300, delay: delay + Number(a.dataset.k) * 85, easing: EASE_OUT }
          );
        }
      });
      if (animate) {
        anim(orbitSvg, [{ opacity: 0 }, { opacity: 1 }], { duration: 1600, delay, easing: "ease" });
        moons.querySelectorAll(".moon-head").forEach((h) =>
          anim(h, [{ opacity: 0 }, { opacity: 1 }], { duration: 1200, delay: delay + 200, easing: "ease" })
        );
      }
    }
    layoutMoons(true, introDelay + 200);

    function onResize() {
      G = subjectGeometry(m);
      placeBig(G);
      layoutMoons(false);
    }
    function onKey(e) {
      if (e.key === "Escape") location.hash = "#/";
    }
    window.addEventListener("resize", onResize);
    document.addEventListener("keydown", onKey);

    return {
      view: cfg.view,
      id: m.id,
      async update() {
        await done(anim(moons, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, easing: "ease" }));
        moons.getAnimations().forEach((a) => a.cancel());
        showCaption(null);
        layoutMoons(true, 0);
      },
      async leave(to) {
        const fade = anim(stage, [{ opacity: 1 }, { opacity: 0 }], { duration: to === "home" ? 450 : 600, easing: "ease" });
        // Al abrir un tema el planeta no se apaga: viaja hasta la cabecera del tema.
        if (to !== "home" && to !== "topic") fadeOutBig(700);
        await done(fade);
      },
      destroy() {
        window.removeEventListener("resize", onResize);
        document.removeEventListener("keydown", onKey);
      },
    };
  }

  // ---------- PDF descargables (js/pdfs.js, generado por tools/generar-pdfs.js) ----------
  const PDFS = (window.PDFS && window.PDFS.materias) || {};
  const peso = (kb) => (kb < 1000 ? `${kb} KB` : `${(kb / 1024).toFixed(1).replace(".", ",")} MB`);
  const pdfName = (...parts) => `Órbita - ${parts.join(" - ")}.pdf`.replace(/[\/:*?"<>|]/g, "");
  // El menú de PDF se cierra al pulsar fuera de él.
  document.addEventListener("pointerdown", (e) => {
    const open = document.querySelector(".pdf-menu[open]");
    if (open && !open.contains(e.target)) open.open = false;
  });
  function topicPdf(m, t) {
    return (PDFS[m.id] && PDFS[m.id].temas[t.id]) || null;
  }
  function pdfMenu(m) {
    const p = PDFS[m.id];
    if (!p) return "";
    const groups = [1, 2]
      .map((c) => {
        const temas = m.temas.filter((t) => t.curso === c);
        const links = temas
          .map((t, j) => ({ t, n: j + 1, f: p.temas[t.id] }))
          .filter((x) => x.f)
          .map(
            (x) => `<li><a href="${esc(x.f.url)}" download="${esc(pdfName(m.nombre, `${c}º`, `Tema ${x.n} ${x.t.titulo}`))}">
              <span>Tema ${x.n}. ${esc(x.t.titulo)}</span><small>${plural(x.f.paginas, "página", "páginas")}, ${peso(x.f.kb)}</small></a></li>`
          );
        if (!links.length) return "";
        const all = p.cursos && p.cursos[c];
        const allLink = all
          ? `<li class="pdf-all"><a href="${esc(all.url)}" download="${esc(pdfName(m.nombre, courseName(c)))}">
              <span>Todos los temas de ${c}º en un PDF</span><small>${plural(all.temas, "tema", "temas")}, ${plural(all.paginas, "página", "páginas")}, ${peso(all.kb)}</small></a></li>`
          : "";
        return `<p class="pdf-head">${courseName(c)}</p><ul>${allLink}${links.join("")}</ul>`;
      })
      .join("");
    return `<details class="pdf-menu">
        <summary class="back"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10.5l5 5 5-5M5 19.5h14"/></svg><span><span class="lg">Apuntes en </span>PDF</span></summary>
        <div class="pdf-list">${groups}<p class="pdf-note">Con las soluciones de los ejercicios al final de cada tema.</p></div>
      </details>`;
  }

  // ---------- Vista: planeta con sus temas en órbita ----------
  function viewSubject(m) {
    if (m.generado) return viewGenerado(m);
    const ready = m.temas.filter((t) => t.contenido).length;
    const entry = (t, num) => ({
      href: `#/${m.id}/${t.id}`,
      title: t.titulo,
      ready: !!t.contenido,
      num,
      cap: {
        meta: `Tema ${num} de ${courseName(t.curso)}, ${t.contenido ? "disponible" : "pendiente"}`,
        title: t.titulo,
        sum: t.resumen,
      },
    });
    return orbitView({
      body: m,
      view: "subject",
      docTitle: `${m.nombre} | ${DATA.nombre}`,
      navLabel: `Temas de ${m.nombre}`,
      description: m.descripcion,
      keyHtml: `
        <div class="key-actions">
          <a class="back" href="#/">${BACK_HOME}</a>
          <a class="back" href="#/pau/${m.id}">Exámenes PAU</a>
          ${pdfMenu(m)}
        </div>
        <h1 tabindex="-1">${esc(m.nombre)}</h1>
        <p class="subject-stats">${plural(m.temas.length, "tema", "temas")}, ${plural(ready, "disponible", "disponibles")}</p>
        <p class="moon-legend"><span class="dot is-ready"></span>Disponible<span class="dot"></span>Pendiente</p>`,
      groups(course) {
        if (course) return [{ head: null, entries: topicsFor(m, course).map((t, j) => entry(t, j + 1)) }];
        return [1, 2].map((c) => ({
          head: courseName(c),
          entries: m.temas.filter((t) => t.curso === c).map((t, j) => entry(t, j + 1)),
        }));
      },
    });
  }

  // ---------- Vista: el Sol, con los exámenes PAU de cada asignatura ----------
  function examsFor(m) {
    const files = (DATA.pau.examenes || {})[m.id] || {};
    return DATA.pau.convocatorias.map((c) => Object.assign({}, c, files[c.id] || {}));
  }

  function viewPau() {
    const all = DATA.materias.map((m) => examsFor(m));
    const ready = all.reduce((n, ex) => n + ex.filter((e) => e.enunciado).length, 0);
    return orbitView({
      body: SUN,
      view: "pau",
      docTitle: `Exámenes de la PAU | ${DATA.nombre}`,
      navLabel: "Exámenes de la PAU por asignatura",
      description: DATA.pau.descripcion,
      keyHtml: `
        <div class="key-actions"><a class="back" href="#/">${BACK_HOME}</a></div>
        <h1 tabindex="-1">${esc(DATA.pau.nombre)}</h1>
        <p class="subject-stats">Exámenes de prueba de ${DATA.materias.length} asignaturas, ${plural(ready, "disponible", "disponibles")}</p>`,
      groups() {
        return [
          {
            head: null,
            entries: DATA.materias.map((m, i) => {
              const ex = all[i];
              const k = ex.filter((e) => e.enunciado).length;
              return {
                href: `#/pau/${m.id}`,
                title: m.nombre,
                ready: k > 0,
                icon: planetCSS(m, "tiny"),
                sub: `${k} de ${ex.length} disponibles`,
                cap: {
                  meta: `${plural(ex.length, "examen", "exámenes")}, ${plural(k, "disponible", "disponibles")}`,
                  title: m.nombre,
                  sum: ex.map((e) => e.titulo).join(", "),
                },
              };
            }),
          },
        ];
      },
    });
  }

  // ---------- Vista: exámenes PAU de una asignatura ----------
  function viewExams(m) {
    document.title = `PAU de ${m.nombre} | ${DATA.nombre}`;
    if (big) fadeOutBig(500);
    starsTo(1, 1200);
    const ex = examsFor(m);
    const file = (url, label) =>
      url
        ? `<a class="exam-file" href="${esc(url)}" target="_blank" rel="noopener">Ver ${label.toLowerCase()}</a>`
        : `<span class="exam-file is-pending">${label} pendiente</span>`;

    main.innerHTML = `
      <article class="topic exams" style="--c:${m.color}">
        <nav class="crumbs" aria-label="Ruta">
          <a href="#/">${esc(DATA.nombre)}</a><span aria-hidden="true">/</span>
          <a href="#/pau">${esc(DATA.pau.nombre)}</a><span aria-hidden="true">/</span>
          <span aria-current="page">${esc(m.nombre)}</span>
        </nav>
        <header class="topic-head">
          ${planetCSS(m, "medium")}
          <div>
            <p class="topic-meta">Exámenes de prueba de la PAU</p>
            <h1 tabindex="-1">${esc(m.nombre)}</h1>
            <p class="topic-lead">Practica con exámenes de convocatorias anteriores y modelos. Cada uno tiene su enunciado y sus soluciones.</p>
          </div>
        </header>
        <ul class="exam-list">
          ${ex
            .map(
              (e) => `<li class="exam ${e.enunciado ? "is-ready" : ""}">
                <div class="exam-info">
                  <h2>${esc(e.titulo)}</h2>
                  <p>${esc(e.detalle || "")}</p>
                </div>
                <div class="exam-files">${file(e.enunciado, "Enunciado")}${file(e.soluciones, "Soluciones")}</div>
              </li>`
            )
            .join("")}
        </ul>
        <nav class="pager" aria-label="Más">
          <a class="prev" href="#/pau"><span>Volver al Sol</span>Todas las asignaturas</a>
          <a class="next" href="#/${m.id}"><span>Repasar</span>Temas de ${esc(m.nombre)}</a>
        </nav>
      </article>`;

    const article = main.querySelector(".exams");
    anim(article, [{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "translateY(0px)" }], {
      duration: 900,
      easing: EASE_OUT,
    });
    return {
      view: "exams",
      async leave() {
        await done(anim(article, [{ opacity: 1 }, { opacity: 0 }], { duration: 400, easing: "ease" }));
      },
      destroy() {},
    };
  }

  // ---------- Vista: tema ----------
  const SECTIONS = [
    { id: "teoria", title: "Teoría", note: "Explicación del tema con definiciones, fórmulas y esquemas." },
    { id: "ejemplos", title: "Ejemplos resueltos", note: "Problemas tipo resueltos paso a paso." },
    { id: "ejercicios", title: "Ejercicios", note: "Ejercicios para practicar, con soluciones." },
    { id: "recursos", title: "Recursos", note: "Simulaciones, vídeos y enlaces recomendados." },
  ];

  function placeholderBody() {
    return SECTIONS.map(
      (s) => `<h2 id="${s.id}">${s.title}</h2>
        <div class="pending">
          <p><strong>En preparación.</strong> ${s.note}</p>
          <span class="ghost" style="width:92%"></span>
          <span class="ghost" style="width:78%"></span>
          <span class="ghost" style="width:85%"></span>
        </div>`
    ).join("");
  }

  // Índice lateral a partir de los <h2> del texto.
  // Índice lateral con seguimiento de la lectura: marca el apartado en pantalla,
  // los ya leídos y el avance total. Lo usan los temas y la página de estudio.
  // Devuelve una función para desmontarlo.
  function buildToc() {
    const toc = document.getElementById("toc");
    const nav = toc.closest(".toc");
    const heads = [...document.querySelectorAll("#prose h2")];
    // Texto del título sin el número decorativo del apartado.
    const title = (h) =>
      [...h.childNodes]
        .filter((n) => !(n.classList && n.classList.contains("sec-n")))
        .map((n) => n.textContent)
        .join("")
        .trim();
    toc.innerHTML = heads
      .map(
        (h, i) =>
          `<li><button type="button" data-i="${i}"><span class="toc-dot" aria-hidden="true"></span><span class="toc-t">${esc(
            title(h)
          )}</span></button></li>`
      )
      .join("");
    const buttons = [...toc.querySelectorAll("button")];
    const fab = nav.querySelector(".toc-fab");
    const fabLabel = fab && fab.querySelector(".toc-fab-t");
    const fabDefault = fabLabel ? fabLabel.textContent : "";
    const bar = document.querySelector(".read-progress span");

    function go(i) {
      const h = heads[i];
      h.setAttribute("tabindex", "-1");
      h.scrollIntoView({ behavior: RM() ? "auto" : "smooth", block: "start" });
      h.focus({ preventScroll: true });
      nav.classList.remove("is-open");
      if (fab) fab.setAttribute("aria-expanded", "false");
    }
    toc.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (b) go(Number(b.dataset.i));
    });
    if (fab) {
      fab.addEventListener("click", () => {
        const open = !nav.classList.contains("is-open");
        nav.classList.toggle("is-open", open);
        fab.setAttribute("aria-expanded", String(open));
      });
    }

    let active = -1;
    let ticking = false;
    function update() {
      ticking = false;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, window.scrollY / max));
      if (bar) bar.style.transform = `scaleX(${p})`;
      nav.style.setProperty("--read", p.toFixed(4));
      // Apartado activo: el último cuyo título ya pasó del primer tercio de la pantalla.
      const line = window.innerHeight * 0.32;
      let i = -1;
      heads.forEach((h, k) => {
        if (h.getBoundingClientRect().top < line) i = k;
      });
      if (p > 0.995) i = heads.length - 1;
      // El botón flotante del índice (móvil) aparece al llegar al contenido, no sobre la cabecera.
      const layout = nav.parentElement;
      nav.classList.toggle("is-past", layout.getBoundingClientRect().top < window.innerHeight * 0.55);
      if (i === active) return;
      active = i;
      buttons.forEach((b, k) => {
        b.classList.toggle("is-active", k === i);
        b.classList.toggle("is-read", k < i);
        if (k === i) b.setAttribute("aria-current", "true");
        else b.removeAttribute("aria-current");
      });
      if (fabLabel) fabLabel.textContent = i >= 0 ? title(heads[i]) : fabDefault;
      // El índice lateral acompaña al apartado activo si no cabe entero.
      const b = buttons[i];
      if (b && toc.scrollHeight > toc.clientHeight) {
        const r = b.offsetTop - toc.clientHeight / 2;
        toc.scrollTo({ top: r, behavior: RM() ? "auto" : "smooth" });
      }
    }
    function onScroll() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }
    // La hoja del índice (móvil) se cierra al tocar fuera o con Escape.
    function close() {
      nav.classList.remove("is-open");
      if (fab) fab.setAttribute("aria-expanded", "false");
    }
    function onDown(e) {
      if (nav.classList.contains("is-open") && !nav.contains(e.target)) close();
    }
    function onKey(e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        close();
        if (fab) fab.focus();
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }

  // Las soluciones se despliegan con un movimiento suave en lugar de aparecer de golpe.
  function smoothDetails(root) {
    root.querySelectorAll("details.sol").forEach((d) => {
      const summary = d.querySelector("summary");
      const body = d.querySelector(":scope > div");
      if (!summary || !body) return;
      summary.addEventListener("click", (e) => {
        if (!fxOn || RM()) return;
        e.preventDefault();
        if (d.open) {
          const a = body.animate(
            [
              { opacity: 1, transform: "translateY(0)" },
              { opacity: 0, transform: "translateY(-6px)" },
            ],
            { duration: 220, easing: "ease" }
          );
          a.onfinish = () => (d.open = false);
        } else {
          d.open = true;
          body.animate(
            [
              { opacity: 0, transform: "translateY(-8px)", filter: "blur(3px)" },
              { opacity: 1, transform: "translateY(0)", filter: "blur(0)" },
            ],
            { duration: 420, easing: EASE_OUT }
          );
        }
      });
    });
  }

  // Planeta de la cabecera del tema: el mismo planeta luminoso en WebGL, más pequeño.
  function heroPlanet(m, holder, rot0) {
    const ring = (side) => (m.anillo ? `<span class="ring ${side}"></span>` : "");
    holder.innerHTML = `<div class="big-planet" style="--c:${m.color}">${ring("back")}<canvas class="surface-gl"></canvas>${ring(
      "front"
    )}</div>`;
    const el = holder.firstElementChild;
    const canvas = el.querySelector("canvas");
    const tex = PlanetTex.has(m, 1024) ? PlanetTex.generate(m, 1024).canvas : PlanetTex.generate(m, 512).canvas;
    const gl = window.PlanetGL.create(canvas, tex, { color: m.color, tilt: TILT, period: 70, reduceMotion: RM(), rot0 });
    if (!gl) {
      const s = document.createElement("span");
      s.className = "surface";
      s.style.setProperty("--tex", `url(${PlanetTex.smallUrl(m)})`);
      canvas.replaceWith(s);
    }
    function size() {
      const d = holder.clientWidth;
      el.style.width = el.style.height = d + "px";
      el.style.setProperty("--size", d + "px");
      if (gl) gl.resize(d);
    }
    size();
    if (gl) gl.spin(true);
    window.addEventListener("resize", size);
    return {
      el,
      destroy() {
        window.removeEventListener("resize", size);
        if (gl) gl.destroy();
      },
    };
  }

  function viewTopic(m, t) {
    document.title = `${t.titulo} | ${m.nombre} | ${DATA.nombre}`;
    starsTo(1, 1200);
    const sameCourse = m.temas.filter((x) => x.curso === t.curso);
    const idx = sameCourse.indexOf(t);
    const prev = sameCourse[idx - 1];
    const next = sameCourse[idx + 1];
    const pdf = topicPdf(m, t);

    main.innerHTML = `
      <div class="read-progress" style="--c:${m.color}" aria-hidden="true"><span></span></div>
      <article class="topic topic-page" style="--c:${m.color}">
        <nav class="crumbs" aria-label="Ruta">
          <a href="#/">${esc(DATA.nombre)}</a><span aria-hidden="true">/</span>
          <a href="#/${m.id}">${esc(m.nombre)}</a><span aria-hidden="true">/</span>
          <span aria-current="page">${esc(t.titulo)}</span>
        </nav>
        <header class="topic-hero">
          <div class="hero-orb ${m.anillo ? "is-ringed" : ""}" aria-hidden="true">
            <span class="orb-track"><span class="orb-moon"></span></span>
            <div class="hero-planet"></div>
          </div>
          <div class="hero-text">
            <p class="topic-meta"><a href="#/${m.id}">${esc(m.nombre)}</a>, ${courseName(t.curso)}</p>
            <h1 tabindex="-1"><span class="hero-num">Tema ${idx + 1}</span>${esc(t.titulo)}</h1>
            <p class="topic-lead">${esc(t.resumen)}</p>
            <ul class="hero-facts"></ul>
            ${
              pdf
                ? `<p class="topic-pdf"><a class="back" href="${esc(pdf.url)}" download="${esc(
                    pdfName(m.nombre, `${t.curso}º`, `Tema ${idx + 1} ${t.titulo}`)
                  )}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10.5l5 5 5-5M5 19.5h14"/></svg>Descargar en PDF <small>${plural(
                    pdf.paginas,
                    "página",
                    "páginas"
                  )}, ${peso(pdf.kb)}</small></a></p>`
                : ""
            }
          </div>
        </header>
        <div class="topic-layout">
          <nav class="toc" aria-label="En este tema">
            <button type="button" class="toc-fab" aria-expanded="false" aria-controls="toc">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M5 12h14M5 17h9"/></svg>
              <span class="toc-fab-t">Índice del tema</span>
            </button>
            <div class="toc-panel">
              <h2>En este tema</h2>
              <ul id="toc"></ul>
            </div>
          </nav>
          <div class="prose" id="prose">${t.contenido || placeholderBody()}</div>
        </div>
        <nav class="pager" aria-label="Temas del curso">
          ${
            prev
              ? `<a class="prev" href="#/${m.id}/${prev.id}"><span>Tema anterior</span>${esc(prev.titulo)}</a>`
              : `<a class="prev" href="#/${m.id}"><span>Volver al planeta</span>${esc(m.nombre)}</a>`
          }
          ${
            next
              ? `<a class="next" href="#/${m.id}/${next.id}"><span>Tema siguiente</span>${esc(next.titulo)}</a>`
              : `<a class="next" href="#/${m.id}"><span>Fin de ${courseName(t.curso)}</span>Volver a ${esc(m.nombre)}</a>`
          }
        </nav>
      </article>`;

    const article = main.querySelector(".topic");
    const prose = article.querySelector("#prose");

    // Datos rápidos del tema, sacados del propio contenido.
    const nSec = prose.querySelectorAll("h2").length;
    const nSol = prose.querySelectorAll("details.sol").length;
    const words = (prose.textContent || "").trim().split(/\s+/).length;
    let mins = Math.max(1, Math.round(words / 180));
    if (mins > 10) mins = Math.round(mins / 5) * 5;
    const facts = [];
    if (t.contenido) {
      if (nSec) facts.push(`<li><b>${nSec}</b> ${nSec === 1 ? "apartado" : "apartados"}</li>`);
      if (nSol) facts.push(`<li><b>${nSol}</b> ${nSol === 1 ? "ejercicio" : "ejercicios"} con solución</li>`);
      facts.push(`<li>Unos <b>${mins}</b> min de lectura</li>`);
    }
    article.querySelector(".hero-facts").innerHTML = facts.join("");

    // Cada apartado lleva su número, para situarse de un vistazo.
    prose.querySelectorAll("h2").forEach((h, i) => {
      h.insertAdjacentHTML("afterbegin", `<span class="sec-n" aria-hidden="true">${i + 1}</span>`);
    });
    smoothDetails(prose);

    // Planeta de la cabecera. Si venimos del planeta grande, viaja hasta aquí.
    const holder = article.querySelector(".hero-planet");
    let hero = null;
    const b = big && big.id === m.id ? big : null;
    if (big && !b) fadeOutBig(500);
    const rot0 = b && b.gl ? b.gl.angle() : 0;
    hero = heroPlanet(m, holder, rot0);

    const unToc = buildToc();

    const textParts = [...article.querySelectorAll(".crumbs, .hero-text > *, .hero-orb .orb-track, .topic-layout, .pager")];
    if (b) {
      big = null;
      const r = holder.getBoundingClientRect();
      const G = b.G;
      const k = r.width / (2 * G.R);
      hero.el.style.opacity = "0";
      const fly = anim(
        b.el,
        [
          { transform: "translate(0px, 0px) scale(1)" },
          { transform: `translate(${r.left + r.width / 2 - G.cx}px, ${r.top + r.height / 2 - G.cy}px) scale(${k})` },
        ],
        { duration: 1300 }
      );
      done(fly).then(() => {
        hero.el.style.opacity = "";
        destroyBig(b);
      });
      textParts.forEach((el, j) =>
        anim(el, [{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "translateY(0px)" }], {
          duration: 900,
          delay: 700 + Math.min(j, 6) * 70,
          easing: EASE_OUT,
          fill: "backwards", // sin transform residual: el índice flotante necesita position: fixed real
        })
      );
    } else {
      anim(hero.el, [{ opacity: 0, transform: "scale(0.6)" }, { opacity: 1, transform: "scale(1)" }], {
        duration: 1400,
        easing: EASE_OUT,
      });
      textParts.forEach((el, j) =>
        anim(el, [{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "translateY(0px)" }], {
          duration: 900,
          delay: 150 + Math.min(j, 6) * 70,
          easing: EASE_OUT,
          fill: "backwards",
        })
      );
    }

    return {
      view: "topic",
      id: m.id,
      async leave() {
        await done(anim(article, [{ opacity: 1 }, { opacity: 0 }], { duration: 400, easing: "ease" }));
      },
      destroy() {
        unToc();
        if (hero) hero.destroy();
      },
    };
  }

  // ---------- Vista: estudiar mejor (técnicas, pomodoro y recursos) ----------
  function viewStudy() {
    const E = window.Estudiar;
    document.title = `${E.titulo} | ${DATA.nombre}`;
    if (big) fadeOutBig(500);
    starsTo(1, 1200);
    const byId = (id) => DATA.materias.find((m) => m.id === id);
    const icon = (id) => (byId(id) ? `<span class="rec-planet">${planetCSS(byId(id))}</span>` : "");
    const name = (id) => esc(byId(id) ? byId(id).nombre : id);

    main.innerHTML = `
      <div class="read-progress" style="--c:var(--line)" aria-hidden="true"><span></span></div>
      <article class="topic study" style="--c:var(--line)">
        <nav class="crumbs" aria-label="Ruta">
          <a href="#/">${esc(DATA.nombre)}</a><span aria-hidden="true">/</span>
          <span aria-current="page">${esc(E.titulo)}</span>
        </nav>
        <header class="topic-head">
          <span class="study-icon" aria-hidden="true">
            <svg viewBox="0 0 48 48"><circle cx="24" cy="26" r="15"/><circle cx="24" cy="26" r="15" class="arc" pathLength="100" transform="rotate(-90 24 26)"/><path d="M24 26V17M19 6h10M24 6v5"/></svg>
          </span>
          <div>
            <p class="topic-meta">Recursos para estudiar</p>
            <h1 tabindex="-1">${esc(E.titulo)}</h1>
            <p class="topic-lead">${esc(E.resumen)}</p>
          </div>
        </header>
        <div class="topic-layout">
          <nav class="toc" aria-label="En esta página">
            <button type="button" class="toc-fab" aria-expanded="false" aria-controls="toc">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M5 12h14M5 17h9"/></svg>
              <span class="toc-fab-t">Índice</span>
            </button>
            <div class="toc-panel">
              <h2>En esta página</h2>
              <ul id="toc"></ul>
            </div>
          </nav>
          <div class="prose" id="prose">${E.contenido(icon, name)}</div>
        </div>
        <nav class="pager" aria-label="Más">
          <a class="prev" href="#/"><span>Volver</span>Al sistema solar</a>
          <a class="next" href="#/pau"><span>Practicar</span>Exámenes de la PAU</a>
        </nav>
      </article>`;

    const article = main.querySelector(".study");
    anim(article, [{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "translateY(0px)" }], {
      duration: 900,
      easing: EASE_OUT,
      fill: "backwards",
    });
    const unToc = buildToc();
    E.init(document.getElementById("prose"));
    return {
      view: "study",
      async leave() {
        await done(anim(article, [{ opacity: 1 }, { opacity: 0 }], { duration: 400, easing: "ease" }));
      },
      destroy() {
        unToc();
      },
    };
  }

  // ---------- Catálogo LOMLOE: asignaturas por curso y modalidad ----------
  const CAT = window.CATALOGO;
  const CCAA = window.CCAA || [];
  const RES = window.RESUMENES || {};
  const RD_URL = "https://www.boe.es/eli/es/rd/2022/04/05/243";
  const MEFP_URL =
    "https://educagob.educacionfpydeportes.gob.es/curriculo/curriculo-lomloe/menu-curriculos-basicos/bachillerato/materias/desarrollo-materias.html";
  const modById = (id) => CAT.MODALIDADES.find((x) => x.id === id);
  const ccaaActual = () => CCAA.find((c) => c.id === localStorage.getItem("orbita-ccaa")) || null;
  const TIPO = { comun: "Común", modalidad: "De modalidad", optativa: "Optativa" };
  const cursoLargo = (c) => (c === 1 ? "1.º de Bachillerato" : "2.º de Bachillerato");

  // El currículo oficial pesa medio mega: se carga solo al entrar en el catálogo.
  let curriculoP = null;
  function cargarCurriculo() {
    if (window.CURRICULO) return Promise.resolve(window.CURRICULO);
    if (!curriculoP) {
      curriculoP = new Promise((resolve) => {
        const s = document.createElement("script");
        s.src = "js/curriculo.js?v=" + (document.querySelector('script[src*="app.js"]').src.split("v=")[1] || "1");
        s.onload = () => resolve(window.CURRICULO);
        s.onerror = () => resolve(null);
        document.head.appendChild(s);
      });
    }
    return curriculoP;
  }
  const curr = (a) => (a.boe && window.CURRICULO && window.CURRICULO.materias[a.boe]) || null;

  // Optativas añadidas por el propio estudiante (las de su centro), guardadas en este navegador.
  const misOptativas = () => {
    try {
      return JSON.parse(localStorage.getItem("orbita-optativas") || "[]");
    } catch (e) {
      return [];
    }
  };
  function todasLasAsignaturas() {
    const c = ccaaActual();
    const extra = [];
    if (c) {
      c.optativas.forEach((o, i) =>
        extra.push({ id: `ccaa-${c.id}-${i}`, nombre: o.nombre, curso: o.curso, tipo: "optativa", mods: ["optativas"], boe: null, nota: o.nota || `Optativa de ${c.nombre}.`, origen: "ccaa" })
      );
    }
    misOptativas().forEach((o) =>
      extra.push({ id: o.id, nombre: o.nombre, curso: o.curso, tipo: "optativa", mods: ["optativas"], boe: null, nota: "Añadida por ti: la oferta de tu centro.", origen: "propia" })
    );
    return CAT.ASIGNATURAS.concat(extra);
  }
  const planetasDe = (a) => [].concat(a.planeta || []);
  function apuntesDe(a) {
    return planetasDe(a).flatMap((p) => {
      const m = DATA.materias.find((x) => x.id === p.id);
      return m ? m.temas.filter((t) => t.curso === p.curso).map((t) => ({ m, t })) : [];
    });
  }
  const sinTildes = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

  // ---------- Tu sistema solar: qué asignaturas aparecen como planetas en la portada ----------
  // Se elige en la página de asignaturas y se guarda en este navegador. Sin elegir nada,
  // la portada muestra los planetas de siempre (las asignaturas que ya tienen apuntes en Órbita).
  const SIS_KEY = "orbita-sistema";
  function sistemaGuardado() {
    try {
      const v = JSON.parse(localStorage.getItem(SIS_KEY));
      return Array.isArray(v) ? v : null;
    } catch (e) {
      return null;
    }
  }
  function sistemaIds() {
    return sistemaGuardado() || CAT.ASIGNATURAS.filter((a) => a.planeta).map((a) => a.id);
  }
  function guardarSistema(ids) {
    localStorage.setItem(SIS_KEY, JSON.stringify([...new Set(ids)]));
  }

  // Planetas nuevos para las asignaturas que aún no tienen uno: color de su modalidad con un
  // matiz propio, y superficie y anillos decididos por su nombre (siempre los mismos).
  function hashStr(s) {
    let h = 2166136261;
    for (const ch of s) h = Math.imul(h ^ ch.codePointAt(0), 16777619);
    return h >>> 0;
  }
  function matiz(hex, dh, dl) {
    const n = parseInt(hex.slice(1), 16);
    let [r, g, b] = [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
    let h = 0;
    const s = d ? d / (1 - Math.abs(2 * l - 1)) : 0;
    if (d) h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h = (h * 60 + dh + 360) % 360;
    const L = Math.max(0.35, Math.min(0.8, l + dl / 100));
    const c = (1 - Math.abs(2 * L - 1)) * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m0 = L - c / 2;
    const [r1, g1, b1] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
    return "#" + [r1, g1, b1].map((v) => Math.round((v + m0) * 255).toString(16).padStart(2, "0")).join("").toUpperCase();
  }
  const generados = new Map();
  function planetaDe(a) {
    if (generados.has(a.id)) return generados.get(a.id);
    const h = hashStr(a.id);
    const mod = modById(a.mods[0]);
    const m = {
      id: a.id,
      nombre: a.nombre,
      corto: a.corto,
      color: matiz(mod.color, (h % 61) - 30, ((h >>> 8) % 17) - 8),
      superficie: ["bandas", "rocosa", "continentes"][(h >>> 4) % 3],
      anillo: (h >>> 12) % 5 === 0,
      descripcion: `${TIPO[a.tipo]} de ${cursoLargo(a.curso)}. ${a.nota || mod.desc}`,
      temas: [],
      tamano: 8,
      generado: true,
      asig: a,
    };
    generados.set(a.id, m);
    return m;
  }
  // Las lunas de un planeta nuevo son los bloques de saberes básicos de su asignatura.
  function prepararGenerado(m) {
    const cu = curr(m.asig);
    const r = RES[m.asig.id] || {};
    m.temas = cu
      ? cu.saberes.map((b) => ({
          id: b.id,
          curso: m.asig.curso,
          titulo: b.t,
          resumen: r[b.id] ? r[b.id].resumen : `${plural(b.items.filter((i) => !i.h).length, "saber básico", "saberes básicos")} del currículo estatal.`,
          contenido: r[b.id] ? true : null,
          href: `#/asignatura/${m.asig.id}/${b.id}`,
        }))
      : [];
  }
  // Planetas de la portada, en orden: los de Órbita primero y después los nuevos.
  function planetasSistema(course) {
    const v = sistemaGuardado();
    if (!v) return DATA.materias.slice();
    const sel = todasLasAsignaturas().filter((a) => v.includes(a.id) && (!course || a.curso === course));
    const ids = new Set(sel.flatMap((a) => planetasDe(a).map((p) => p.id)));
    const out = DATA.materias.filter((m) => ids.has(m.id));
    sel.filter((a) => !planetasDe(a).length && !out.some((m) => m.id === a.id)).forEach((a) => out.push(planetaDe(a)));
    return out;
  }
  function viewGenerado(m) {
    prepararGenerado(m);
    const a = m.asig;
    const conRes = m.temas.filter((t) => t.contenido).length;
    return orbitView({
      body: m,
      view: "subject",
      docTitle: `${a.nombre} | ${DATA.nombre}`,
      navLabel: `Bloques de ${a.nombre}`,
      description: m.descripcion,
      keyHtml: `
        <div class="key-actions">
          <a class="back" href="#/">${BACK_HOME}</a>
          <a class="back" href="#/asignatura/${a.id}"><span>Ficha<span class="lg"> de la asignatura</span></span></a>
        </div>
        <h1 tabindex="-1">${esc(a.nombre)}</h1>
        <p class="subject-stats">${
          m.temas.length
            ? `${cursoLargo(a.curso)}: ${plural(m.temas.length, "bloque", "bloques")}, ${conRes} con resumen`
            : `${cursoLargo(a.curso)}. Su temario lo fija tu comunidad o tu centro.`
        }</p>
        ${m.temas.length ? `<p class="moon-legend"><span class="dot is-ready"></span>Con resumen<span class="dot"></span>Solo currículo oficial</p>` : ""}`,
      groups() {
        return [
          {
            head: null,
            entries: m.temas.map((t) => ({
              href: t.href,
              title: t.titulo,
              ready: !!t.contenido,
              num: t.id,
              cap: { meta: `Bloque ${t.id}, ${t.contenido ? "con resumen de Órbita" : "currículo oficial"}`, title: t.titulo, sum: t.resumen },
            })),
          },
        ];
      },
    });
  }

  function ccaaSelect(id) {
    const c = ccaaActual();
    return `<label class="field ccaa-field" for="${id}">
        <span>Comunidad autónoma</span>
        <select id="${id}" class="ccaa-select">
          <option value="">Sin elegir: currículo estatal</option>
          ${CCAA.map((x) => `<option value="${x.id}" ${c && c.id === x.id ? "selected" : ""}>${esc(x.nombre)}</option>`).join("")}
        </select>
      </label>`;
  }
  function onCcaa(root, rerender) {
    root.querySelectorAll(".ccaa-select").forEach((s) =>
      s.addEventListener("change", () => {
        if (s.value) localStorage.setItem("orbita-ccaa", s.value);
        else localStorage.removeItem("orbita-ccaa");
        rerender();
      })
    );
  }

  // Estado de los filtros durante la visita.
  const filtro = { curso: 0, mod: "", q: "" };

  function viewCatalog() {
    document.title = `Asignaturas | ${DATA.nombre}`;
    if (big) fadeOutBig(500);
    starsTo(1, 1200);

    main.innerHTML = `
      <article class="catalog">
        <nav class="crumbs" aria-label="Ruta">
          <a href="#/">${esc(DATA.nombre)}</a><span aria-hidden="true">/</span>
          <span aria-current="page">Asignaturas</span>
        </nav>
        <header class="cat-head">
          <h1 tabindex="-1">Asignaturas de Bachillerato</h1>
          <p class="topic-lead">Todas las materias de 1.º y 2.º según la ordenación estatal (LOMLOE), por curso y modalidad. Cada una tiene sus bloques de contenido, resúmenes para estudiar y el currículo oficial.</p>
        </header>
        <div class="cat-tools" role="search">
          <label class="field search-field" for="cat-q">
            <span>Buscar</span>
            <span class="search-box">
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>
              <input id="cat-q" type="search" autocomplete="off" placeholder="Asignatura o contenido: «derivadas», «Latín»…" value="${esc(filtro.q)}">
            </span>
          </label>
          <div class="field">
            <span id="cat-curso-l">Curso</span>
            <div class="seg" role="group" aria-labelledby="cat-curso-l">
              ${[0, 1, 2].map((c) => `<button type="button" data-curso="${c}" aria-pressed="${filtro.curso === c}">${c ? `${c}.º` : "Los dos"}</button>`).join("")}
            </div>
          </div>
          <label class="field" for="cat-mod">
            <span>Modalidad</span>
            <select id="cat-mod">
              <option value="">Todas</option>
              ${CAT.MODALIDADES.map((x) => `<option value="${x.id}" ${filtro.mod === x.id ? "selected" : ""}>${esc(x.nombre)}</option>`).join("")}
            </select>
          </label>
          ${ccaaSelect("cat-ccaa")}
        </div>
        <div class="sys-bar" aria-live="polite"></div>
        <p class="cat-note"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg><span></span></p>
        <p class="cat-count" aria-live="polite"></p>
        <div class="cat-results"></div>
      </article>`;

    const root = main.querySelector(".catalog");
    const results = root.querySelector(".cat-results");
    const count = root.querySelector(".cat-count");
    const note = root.querySelector(".cat-note span");
    const input = root.querySelector("#cat-q");
    const bar = root.querySelector(".sys-bar");
    bar.addEventListener("click", (e) => {
      const b = e.target.closest("[data-sys]");
      if (!b) return;
      const k = b.dataset.sys;
      if (k === "add") guardarSistema(sistemaIds().concat(visibles));
      else if (k === "clear") guardarSistema([]);
      else localStorage.removeItem(SIS_KEY);
      render();
    });

    function card(a, match) {
      const mod = modById(a.mods[0]);
      const cu = curr(a);
      const ap = apuntesDe(a);
      const listos = ap.filter((x) => x.t.contenido).length;
      const meta = cu
        ? `${plural(cu.saberes.length, "bloque", "bloques")}, ${plural(cu.competencias.length, "competencia", "competencias")}`
        : a.origen === "propia"
        ? "Optativa de tu centro"
        : "Currículo autonómico";
      const resumen = RES[a.id] ? `<span class="tag is-res">Resúmenes</span>` : "";
      const apuntes = listos ? `<span class="tag is-live">${plural(listos, "tema", "temas")} con apuntes</span>` : "";
      const on = sis.has(a.id);
      return `<li class="${on ? "is-in" : ""}"><a class="sub-card" href="#/asignatura/${a.id}" style="--c:${mod.color}">
          <span class="sc-top"><span class="sc-orbit" aria-hidden="true"></span><span class="sc-type">${TIPO[a.tipo]}${
        a.mods.length > 1 ? `, ${a.mods.map((m) => modById(m).corto).join(" y ")}` : ""
      }</span></span>
          <span class="sc-name">${esc(a.nombre)}</span>
          <span class="sc-meta">${meta}</span>
          ${match ? `<span class="sc-match">Contiene: ${esc(match)}</span>` : ""}
          ${resumen || apuntes ? `<span class="sc-tags">${apuntes}${resumen}</span>` : ""}
        </a>${
        a.origen === "propia"
          ? `<button type="button" class="sc-remove" data-del="${a.id}" aria-label="Borrar ${esc(a.nombre)} de la lista">Borrar</button>`
          : ""
      }<button type="button" class="sc-pin" data-pin="${a.id}" aria-pressed="${on}" aria-label="${esc(a.nombre)} en tu sistema solar" style="--c:${mod.color}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(-18 12 12)"/></svg><span>${on ? "En tu sistema" : "Añadir"}</span></button></li>`;
    }

    function matchOf(a, q) {
      if (!q) return { ok: true };
      if (sinTildes(a.nombre).includes(q)) return { ok: true };
      const cu = curr(a);
      if (cu) {
        for (const b of cu.saberes) {
          if (sinTildes(b.t).includes(q)) return { ok: true, match: `${b.id}. ${b.t}` };
          const it = b.items.find((i) => sinTildes(i.t).includes(q));
          if (it) return { ok: true, match: it.t.length > 90 ? it.t.slice(0, 88) + "…" : it.t };
        }
      }
      const r = RES[a.id];
      if (r) for (const k in r) if (sinTildes([r[k].resumen, ...(r[k].clave || [])].join(" ")).includes(q)) return { ok: true, match: (r[k].clave || [])[0] || "" };
      return { ok: false };
    }

    let sis = new Set();
    let visibles = [];
    function renderBar() {
      const ids = sistemaIds();
      const valid = new Set(todasLasAsignaturas().map((a) => a.id));
      const n = ids.filter((id) => valid.has(id)).length;
      const nuevos = visibles.filter((id) => !sis.has(id)).length;
      const p = planetasSistema(0).length;
      bar.innerHTML = `
        <p><strong>Tu sistema solar</strong> ${
          sistemaGuardado()
            ? `${plural(n, "asignatura", "asignaturas")}, ${plural(p, "planeta", "planetas")}.`
            : "Ahora muestra las asignaturas con apuntes en Órbita. Marca las tuyas con «Añadir»."
        }</p>
        <span class="sys-actions">
          <button type="button" class="back" data-sys="add" ${nuevos ? "" : "disabled"}>Añadir las que ves${nuevos ? ` (${nuevos})` : ""}</button>
          <button type="button" class="back" data-sys="clear" ${n ? "" : "disabled"}>Vaciar</button>
          ${sistemaGuardado() ? `<button type="button" class="back" data-sys="reset">Restablecer</button>` : ""}
          <a class="back is-go" href="#/">Ver el sistema solar</a>
        </span>`;
    }
    function render() {
      sis = new Set(sistemaIds());
      const c = ccaaActual();
      note.textContent = c
        ? `Comunidad elegida: ${c.nombre}. Su concreción del currículo todavía no está cargada en Órbita, así que ves el currículo estatal. La oferta real de optativas y materias de modalidad depende de tu centro.`
        : "Sin comunidad elegida: ves los saberes básicos estatales. Tu comunidad puede ampliar o concretar el temario, y la oferta de optativas y materias de modalidad varía según la comunidad y el centro.";
      const q = sinTildes(filtro.q.trim());
      const lista = todasLasAsignaturas().filter((a) => {
        if (filtro.curso && a.curso !== filtro.curso) return false;
        if (filtro.mod && !a.mods.includes(filtro.mod)) return false;
        if (a.cooficial && c && !c.cooficial) return false;
        return true;
      });
      const vistos = new Set();
      const html = [1, 2]
        .filter((cu) => !filtro.curso || filtro.curso === cu)
        .map((cu) => {
          const grupos = CAT.MODALIDADES.map((mod) => {
            const items = lista
              .filter((a) => a.curso === cu && a.mods.includes(mod.id))
              .map((a) => ({ a, m: matchOf(a, q) }))
              .filter((x) => x.m.ok);
            items.forEach((x) => vistos.add(x.a.id));
            const showAdd = mod.id === "optativas" && !q;
            if (!items.length && !showAdd) return "";
            const nota = CAT.NOTAS_MODALIDAD[mod.id];
            return `<section class="mod-group" style="--c:${mod.color}">
                <header class="mod-head">
                  <h3>${esc(mod.nombre)}</h3>
                  <p>${esc(mod.desc)}${nota ? ` ${esc(nota)}` : ""}</p>
                </header>
                <ul class="card-grid">${items.map((x) => card(x.a, x.m.match)).join("")}${
              showAdd
                ? `<li><form class="sub-card add-card" data-curso="${cu}">
                    <label for="opt-${cu}">Añadir una optativa de tu centro</label>
                    <span class="add-row"><input id="opt-${cu}" name="nombre" required maxlength="80" placeholder="Por ejemplo, Psicología"><button type="submit" class="back">Añadir</button></span>
                    <small>Se guarda solo en este navegador.</small>
                  </form></li>`
                : ""
            }</ul>
              </section>`;
          }).join("");
          return grupos ? `<section class="curso-group"><h2>${cursoLargo(cu)}</h2>${grupos}</section>` : "";
        })
        .join("");
      results.innerHTML =
        html && vistos.size
          ? html
          : `<div class="cat-empty"><p>Ninguna asignatura coincide${q ? ` con «${esc(filtro.q.trim())}»` : ""}.</p><p>Prueba con otra palabra o quita los filtros.</p><button type="button" class="back" data-clear>Quitar filtros</button></div>`;
      count.textContent = plural(vistos.size, "asignatura", "asignaturas");
      visibles = [...vistos];
      renderBar();
    }

    root.querySelectorAll(".seg button").forEach((b) =>
      b.addEventListener("click", () => {
        filtro.curso = Number(b.dataset.curso);
        root.querySelectorAll(".seg button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        render();
      })
    );
    root.querySelector("#cat-mod").addEventListener("change", (e) => {
      filtro.mod = e.target.value;
      render();
    });
    let tq;
    input.addEventListener("input", () => {
      clearTimeout(tq);
      tq = setTimeout(() => {
        filtro.q = input.value;
        render();
      }, 120);
    });
    onCcaa(root, render);
    results.addEventListener("click", (e) => {
      const pin = e.target.closest("[data-pin]");
      if (pin) {
        const id = pin.dataset.pin;
        const ids = sistemaIds();
        guardarSistema(ids.includes(id) ? ids.filter((x) => x !== id) : ids.concat(id));
        render();
        const again = results.querySelector(`[data-pin="${id}"]`);
        if (again) again.focus();
      }
      const del = e.target.closest("[data-del]");
      if (del) {
        localStorage.setItem("orbita-optativas", JSON.stringify(misOptativas().filter((o) => o.id !== del.dataset.del)));
        if (sistemaGuardado()) guardarSistema(sistemaIds().filter((x) => x !== del.dataset.del));
        render();
      }
      if (e.target.closest("[data-clear]")) {
        Object.assign(filtro, { curso: 0, mod: "", q: "" });
        input.value = "";
        root.querySelector("#cat-mod").value = "";
        root.querySelectorAll(".seg button").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.curso === "0")));
        render();
      }
    });
    results.addEventListener("submit", (e) => {
      const f = e.target.closest(".add-card");
      if (!f) return;
      e.preventDefault();
      const nombre = f.nombre.value.trim();
      if (!nombre) return;
      const o = { id: "propia-" + Date.now().toString(36), nombre, curso: Number(f.dataset.curso) };
      localStorage.setItem("orbita-optativas", JSON.stringify(misOptativas().concat(o)));
      guardarSistema(sistemaIds().concat(o.id)); // si la cursas, es uno de tus planetas
      render();
    });

    render();
    cargarCurriculo().then(() => {
      if (main.contains(results)) render();
    });
    anim(root, [{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "translateY(0px)" }], {
      duration: 800,
      easing: EASE_OUT,
      fill: "backwards",
    });

    return {
      view: "catalog",
      async leave() {
        await done(anim(root, [{ opacity: 1 }, { opacity: 0 }], { duration: 350, easing: "ease" }));
      },
      destroy() {},
    };
  }

  // ---------- Ficha de una asignatura: bloques, resúmenes, currículo y comunidad ----------
  function viewFicha(id, bloque) {
    const a = todasLasAsignaturas().find((x) => x.id === id);
    if (big) fadeOutBig(500);
    starsTo(1, 1200);
    if (!a) return viewNotFound();
    document.title = `${a.nombre} | ${DATA.nombre}`;
    const mod = modById(a.mods[0]);

    main.innerHTML = `
      <div class="read-progress" style="--c:${mod.color}" aria-hidden="true"><span></span></div>
      <article class="topic topic-page ficha" style="--c:${mod.color}">
        <nav class="crumbs" aria-label="Ruta">
          <a href="#/">${esc(DATA.nombre)}</a><span aria-hidden="true">/</span>
          <a href="#/asignaturas">Asignaturas</a><span aria-hidden="true">/</span>
          <span aria-current="page">${esc(a.nombre)}</span>
        </nav>
        <header class="ficha-head">
          <p class="topic-meta">${cursoLargo(a.curso)}, ${a.mods.map((m) => esc(modById(m).nombre)).join(" y ")}</p>
          <h1 tabindex="-1">${esc(a.nombre)}</h1>
          <p class="ficha-tipo"><span class="tag">${TIPO[a.tipo]}</span>${a.nota ? `<span>${esc(a.nota)}</span>` : ""}</p>
          <ul class="hero-facts"></ul>
          <p class="ficha-actions"><button type="button" class="back sys-toggle"></button></p>
          <div class="ccaa-card"></div>
        </header>
        <div class="topic-layout">
          <nav class="toc" aria-label="En esta asignatura">
            <button type="button" class="toc-fab" aria-expanded="false" aria-controls="toc">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M5 12h14M5 17h9"/></svg>
              <span class="toc-fab-t">Índice</span>
            </button>
            <div class="toc-panel">
              <h2>En esta asignatura</h2>
              <ul id="toc"></ul>
            </div>
          </nav>
          <div class="prose" id="prose"><p class="loading">Cargando el currículo…</p></div>
        </div>
        <nav class="pager" aria-label="Más">
          <a class="prev" href="#/asignaturas"><span>Volver</span>Todas las asignaturas</a>
          ${
            planetasDe(a).length
              ? `<a class="next" href="#/${planetasDe(a)[0].id}"><span>Explorar</span>El planeta de ${esc(DATA.materias.find((m) => m.id === planetasDe(a)[0].id).nombre)}</a>`
              : `<a class="next" href="#/${a.id}"><span>Explorar</span>Su planeta y sus bloques</a>`
          }
        </nav>
      </article>`;

    const article = main.querySelector(".ficha");
    const prose = article.querySelector("#prose");
    const facts = article.querySelector(".hero-facts");
    const ccaaCard = article.querySelector(".ccaa-card");
    const sysBtn = article.querySelector(".sys-toggle");
    let unToc = () => {};
    function renderSys() {
      const on = sistemaIds().includes(a.id);
      sysBtn.setAttribute("aria-pressed", String(on));
      sysBtn.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(-18 12 12)"/></svg><span>${on ? "En tu sistema solar" : "Añadir a tu sistema solar"}</span>`;
    }
    sysBtn.addEventListener("click", () => {
      const ids = sistemaIds();
      guardarSistema(ids.includes(a.id) ? ids.filter((x) => x !== a.id) : ids.concat(a.id));
      renderSys();
    });
    renderSys();
    // Si se llega desde una luna del planeta, se baja hasta ese bloque.
    function irABloque() {
      if (!bloque) return;
      const h = prose.querySelector(`#b-${CSS.escape(bloque)}`);
      bloque = null;
      if (h) requestAnimationFrame(() => h.scrollIntoView({ block: "start" }));
    }

    function renderCcaa() {
      const c = ccaaActual();
      let txt;
      if (a.cooficial) {
        txt = c
          ? c.cooficial
            ? `En ${c.nombre} esta materia es la de ${c.cooficial}. Su currículo lo fija la comunidad y todavía no está cargado en Órbita.`
            : `${c.nombre} no tiene lengua cooficial: esta materia no se cursa allí.`
          : "Elige tu comunidad: esta materia solo existe donde hay lengua cooficial, y su currículo lo fija cada comunidad.";
      } else if (!a.boe) {
        txt = c
          ? `El currículo de esta materia lo concreta ${c.nombre}${c.ministerio ? " (gestionada por el Ministerio)" : ""}. Todavía no está cargado en Órbita.`
          : "El currículo de esta materia lo concreta cada administración educativa. Elige tu comunidad para adaptarlo cuando esté disponible.";
      } else {
        txt = c
          ? `Ves los saberes básicos estatales. ${c.nombre}${c.ministerio ? ", cuyo currículo establece el Ministerio," : ""} puede ampliarlos o concretarlos: ${
              Object.keys(c.ampliaciones).length ? "abajo verás sus ampliaciones marcadas aparte." : "su concreción todavía no está cargada en Órbita, así que revisa el temario de tu centro."
            }`
          : "Ves los saberes básicos estatales del Real Decreto 243/2022. Elige tu comunidad: su temario puede ampliarlos o concretarlos.";
      }
      ccaaCard.innerHTML = `<div class="ccaa-row">${ccaaSelect("ficha-ccaa")}<p>${txt}</p></div>`;
      onCcaa(ccaaCard, () => {
        renderCcaa();
        renderBody();
      });
    }

    function bloqueHtml(b, r, amp) {
      const items = b.items
        .map((i) => (i.h ? `<li class="sb-h">${esc(i.t)}</li>` : `<li>${esc(i.t)}</li>`))
        .join("");
      const n = b.items.filter((i) => !i.h).length;
      const temas = r && r.temas ? apuntesDe(a).filter((x) => r.temas.includes(x.t.id)) : [];
      return `<h2 id="b-${b.id}"><span class="sec-n" aria-hidden="true">${b.id}</span>${esc(b.t)}</h2>
        ${
          r
            ? `<div class="study-card">
                <p class="sc-label">Resumen para estudiar</p>
                <p>${esc(r.resumen)}</p>
                ${r.clave ? `<ul class="chips" aria-label="Conceptos clave">${r.clave.map((k) => `<li>${esc(k)}</li>`).join("")}</ul>` : ""}
                ${r.formulas ? `<div class="formulas">${r.formulas.map((f) => `<p class="formula">${esc(f)}</p>`).join("")}</div>` : ""}
                ${r.ejemplo ? `<p class="ej-line"><strong>Ejemplo.</strong> ${esc(r.ejemplo)}</p>` : ""}
                ${r.ejercicio ? `<p class="ej-line"><strong>Practica.</strong> ${esc(r.ejercicio)}</p>` : ""}
                ${
                  temas.length
                    ? `<p class="ej-line"><strong>Apuntes en Órbita:</strong> ${temas
                        .map((x) => `<a href="#/${x.m.id}/${x.t.id}">${esc(x.t.titulo)}</a>${x.t.contenido ? "" : " (pendiente)"}`)
                        .join(", ")}</p>`
                    : ""
                }
              </div>`
            : `<p class="no-res">Todavía no hay resumen de Órbita para este bloque. Abajo tienes lo que fija el currículo estatal.</p>`
        }
        ${b.intro ? `<p class="sb-intro">${esc(b.intro)}</p>` : ""}
        <details class="saberes" ${r ? "" : "open"}>
          <summary>Saberes básicos estatales <small>${plural(n, "saber", "saberes")}, RD 243/2022</small></summary>
          <ul class="sb-list">${items}</ul>
        </details>
        ${amp}`;
    }

    function renderBody() {
      unToc();
      const cu = curr(a);
      const c = ccaaActual();
      const r = RES[a.id] || {};
      const ap = apuntesDe(a);
      const f = [];
      if (cu) {
        f.push(`<li><b>${cu.saberes.length}</b> ${cu.saberes.length === 1 ? "bloque" : "bloques"}</li>`);
        f.push(`<li><b>${cu.competencias.length}</b> competencias específicas</li>`);
        f.push(`<li><b>${cu.criterios.reduce((n, x) => n + x.items.length, 0)}</b> criterios de evaluación</li>`);
      }
      if (ap.length) f.push(`<li><b>${ap.filter((x) => x.t.contenido).length}</b> de ${ap.length} temas con apuntes</li>`);
      facts.innerHTML = f.join("");

      let html = "";
      if (ap.length) {
        html += `<h2 id="apuntes">Apuntes en Órbita</h2>
          <p>Los temas de Órbita que trabajan esta materia. Los marcados como pendientes se irán publicando.</p>
          <ul class="apuntes-list">${ap
            .map(
              (x) => `<li class="${x.t.contenido ? "is-ready" : ""}"><a href="#/${x.m.id}/${x.t.id}" style="--c:${x.m.color}">
                <span class="moon" aria-hidden="true"></span><span><strong>${esc(x.t.titulo)}</strong><small>${esc(x.m.nombre)}, ${
                x.t.contenido ? "disponible" : "pendiente"
              }</small></span></a></li>`
            )
            .join("")}</ul>`;
      }
      if (cu) {
        html += cu.saberes
          .map((b) => {
            const ampl = c && c.ampliaciones[a.id] ? c.ampliaciones[a.id].filter((x) => x.bloque === b.id) : [];
            const amp = ampl.length
              ? `<div class="amp-card"><p class="sc-label">Ampliación de ${esc(c.nombre)}</p><ul>${ampl.map((x) => `<li>${esc(x.texto)}</li>`).join("")}</ul></div>`
              : c
              ? `<p class="amp-empty">Ampliación de ${esc(c.nombre)}: pendiente de añadir.</p>`
              : "";
            return bloqueHtml(b, r[b.id], amp);
          })
          .join("");
        html += `<h2 id="competencias">Competencias y criterios de evaluación</h2>
          <p>Lo que se espera que sepas hacer al terminar el curso. Cada competencia se evalúa con sus criterios.</p>
          <ol class="comp-list">${cu.competencias
            .map((txt, i) => {
              const cr = cu.criterios.find((x) => x.c === i + 1);
              return `<li><p>${esc(txt)}</p>${
                cr && cr.items.length
                  ? `<details class="saberes"><summary>Criterios de evaluación <small>${cr.items.length}</small></summary><ul class="sb-list">${cr.items
                      .map(([n, t]) => `<li><span class="cr-n">${n}</span> ${esc(t)}</li>`)
                      .join("")}</ul></details>`
                  : ""
              }</li>`;
            })
            .join("")}</ol>`;
      } else if (window.CURRICULO || !a.boe) {
        html += `<h2 id="curriculo">Currículo</h2>
          <div class="pending"><p><strong>Esta materia no tiene saberes básicos estatales.</strong></p>
          <p>${a.cooficial ? "Las lenguas cooficiales tienen currículo propio en cada comunidad." : "Su currículo lo concreta cada comunidad autónoma o el centro."} Cuando esté disponible en Órbita, aparecerá aquí organizado en bloques.</p></div>`;
      }
      html += `<h2 id="fuentes">Fuentes y adaptación</h2>
        <p>${
          cu
            ? `Los bloques, saberes, competencias y criterios proceden del Anexo II del <a href="${RD_URL}" rel="noopener" target="_blank">Real Decreto 243/2022</a>; puedes consultarlos también en la <a href="${MEFP_URL}" rel="noopener" target="_blank">web del Ministerio</a>. Los resúmenes, ejemplos y ejercicios son de Órbita.`
            : `La ordenación estatal del Bachillerato está en el <a href="${RD_URL}" rel="noopener" target="_blank">Real Decreto 243/2022</a> y en la <a href="${MEFP_URL}" rel="noopener" target="_blank">web del Ministerio</a>. El currículo de esta materia lo publica tu comunidad en su boletín oficial.`
        }</p>
        <p>Los temarios, ponderaciones y exámenes de la PAU los decide cada comunidad y los publica su universidad o consejería: consúltalos allí.</p>`;

      prose.innerHTML = html;
      unToc = buildToc();
      irABloque();
    }

    renderCcaa();
    if (window.CURRICULO || !a.boe) renderBody();
    else
      cargarCurriculo().then(() => {
        if (main.contains(prose)) renderBody();
      });

    anim(article, [{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "translateY(0px)" }], {
      duration: 800,
      easing: EASE_OUT,
      fill: "backwards",
    });
    return {
      view: "ficha",
      async leave() {
        await done(anim(article, [{ opacity: 1 }, { opacity: 0 }], { duration: 350, easing: "ease" }));
      },
      destroy() {
        unToc();
      },
    };
  }

  // ---------- Vista: no encontrado ----------
  function viewNotFound() {
    document.title = `Página no encontrada | ${DATA.nombre}`;
    if (big) fadeOutBig(400);
    starsTo(1, 1200);
    main.innerHTML = `
      <section class="lost">
        <h1 tabindex="-1">Esta página está fuera de órbita</h1>
        <p>La dirección no corresponde a ninguna asignatura ni tema. Puede que el enlace esté mal escrito o que el tema haya cambiado de nombre.</p>
        <p><a class="button" href="#/">Volver al sistema solar</a></p>
      </section>`;
    return { view: "lost", destroy() {} };
  }

  // ---------- Enrutador ----------
  function parse() {
    const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    if (!parts.length) return { view: "home" };
    if (parts[0] === "estudiar") return parts.length === 1 && window.Estudiar ? { view: "study" } : { view: "lost" };
    if (parts[0] === "asignaturas" && parts.length === 1 && window.CATALOGO) return { view: "catalog" };
    if (parts[0] === "asignatura" && (parts.length === 2 || parts.length === 3) && window.CATALOGO)
      return { view: "ficha", id: parts[1], bloque: parts[2] || null };
    if (parts[0] === SUN.id) {
      if (parts.length === 1) return { view: "pau" };
      const pm = DATA.materias.find((x) => x.id === parts[1]);
      return pm && parts.length === 2 ? { view: "exams", m: pm } : { view: "lost" };
    }
    const m = DATA.materias.find((x) => x.id === parts[0]);
    if (m && parts.length === 1) return { view: "subject", m };
    if (!m && parts.length === 1 && window.CATALOGO) {
      const a = todasLasAsignaturas().find((x) => x.id === parts[0] && !planetasDe(x).length);
      if (a) return { view: "subject", m: planetaDe(a) };
    }
    const t = m && parts.length === 2 ? m.temas.find((x) => x.id === parts[1]) : null;
    if (t) return { view: "topic", m, t };
    return { view: "lost" };
  }

  let current = null;
  let token = 0;

  async function route(opts) {
    const soft = opts && opts.soft;
    const my = ++token;
    const target = parse();
    const prev = current;

    if (soft && prev && prev.view === target.view) {
      if (prev.update) return prev.update();
      if (target.view === "home") {
        prev.destroy();
        current = viewHome({ soft: true });
      }
      return;
    }

    // Los planetas nuevos necesitan el currículo para saber cuáles son sus bloques.
    if (target.view === "subject" && target.m.generado && !window.CURRICULO) {
      await cargarCurriculo();
      if (my !== token) return;
    }
    if (prev && prev.leave) {
      await prev.leave(target.view);
      if (my !== token) return;
    }
    if (prev) prev.destroy();

    const ctx = { from: prev ? prev.view : null, fromId: prev ? prev.id : null };
    document.body.dataset.view = target.view;
    window.scrollTo(0, 0);

    if (target.view === "home") current = viewHome(ctx);
    else if (target.view === "subject") current = viewSubject(target.m);
    else if (target.view === "topic") current = viewTopic(target.m, target.t);
    else if (target.view === "pau") current = viewPau();
    else if (target.view === "exams") current = viewExams(target.m);
    else if (target.view === "study") current = viewStudy();
    else if (target.view === "catalog") current = viewCatalog();
    else if (target.view === "ficha") current = viewFicha(target.id, target.bloque);
    else current = viewNotFound();

    if (prev) {
      const h1 = main.querySelector("h1");
      if (h1) h1.focus({ preventScroll: true });
    }
  }

  // El enlace "Saltar al contenido" no debe cambiar la ruta.
  document.querySelector(".skip").addEventListener("click", (e) => {
    e.preventDefault();
    (main.querySelector("h1") || main).focus();
  });

  window.addEventListener("hashchange", () => route());
  route();

  // Prepara las texturas grandes mientras el navegador está libre.
  PlanetTex.warm(DATA.materias, 1024);
})();
