/*
 * Contador pomodoro.
 *
 * Bloques de concentración (25 min por defecto) separados por descansos cortos
 * (5 min) y, cada 4 bloques, uno largo (15 min). Vive en la barra superior, así
 * que sigue contando aunque se cambie de asignatura o de tema. El estado se
 * guarda en el navegador: si se recarga la página, el contador sigue donde iba.
 */
window.Pomodoro = (function () {
  const KEY = "orbita-pomodoro";
  const FASES = {
    foco: { nombre: "Concentración", corto: "Estudio" },
    corto: { nombre: "Descanso corto", corto: "Pausa" },
    largo: { nombre: "Descanso largo", corto: "Pausa larga" },
  };
  const AJUSTES = { foco: 25, corto: 5, largo: 15, cada: 4, auto: false, sonido: true, aviso: false };

  const hoy = () => {
    const d = new Date();
    return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  };

  // ---------- Estado ----------
  let s;
  try {
    s = JSON.parse(localStorage.getItem(KEY)) || {};
  } catch (e) {
    s = {};
  }
  s.ajustes = Object.assign({}, AJUSTES, s.ajustes);
  if (!FASES[s.fase]) s.fase = "foco";
  if (typeof s.ciclo !== "number") s.ciclo = 0;
  if (!s.dia || s.dia.fecha !== hoy()) s.dia = { fecha: hoy(), n: 0, min: 0 };
  if (typeof s.tarea !== "string") s.tarea = "";
  const dur = (f) => Math.round(Math.max(1, Number(s.ajustes[f]) || AJUSTES[f]) * 60000);
  if (typeof s.resta !== "number" || s.resta <= 0) s.resta = dur(s.fase);

  const guardar = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify(s));
    } catch (e) {}
  };
  const quedan = () => (s.corre ? Math.max(0, s.fin - Date.now()) : s.resta);
  const mmss = (ms) => {
    const t = Math.ceil(ms / 1000);
    return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
  };

  // ---------- Sonido: una campana suave de dos notas ----------
  let audio = null;
  function prepararAudio() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!audio) audio = new AC();
    if (audio.state === "suspended") audio.resume();
  }
  function campana() {
    if (!s.ajustes.sonido || !audio) return;
    const t0 = audio.currentTime + 0.05;
    [[880, 0], [1318.5, 0.32], [1760, 0.64]].forEach(([f, d]) => {
      const o = audio.createOscillator();
      const g = audio.createGain();
      o.type = "sine";
      o.frequency.value = f;
      g.gain.setValueAtTime(0, t0 + d);
      g.gain.linearRampToValueAtTime(0.22, t0 + d + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + d + 2.2);
      o.connect(g).connect(audio.destination);
      o.start(t0 + d);
      o.stop(t0 + d + 2.3);
    });
  }

  // ---------- Interfaz ----------
  const R = 54;
  const C = 2 * Math.PI * R;
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "toggle pomo-btn";
  btn.id = "pomo-toggle";
  btn.setAttribute("aria-expanded", "false");
  btn.setAttribute("aria-controls", "pomo-panel");
  btn.innerHTML = `
    <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8"/><circle class="pomo-pg" cx="12" cy="13" r="8" pathLength="100" transform="rotate(-90 12 13)"/><path d="M12 13V9.2M9.5 2.8h5M12 2.8V5"/></svg>
    <span class="toggle-label">Pomodoro</span>`;
  const acciones = document.querySelector(".top-actions");
  acciones.insertBefore(btn, acciones.querySelector(".course-filter"));

  const panel = document.createElement("section");
  panel.className = "pomo-panel";
  panel.id = "pomo-panel";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-labelledby", "pomo-title");
  panel.hidden = true;
  panel.innerHTML = `
    <div class="pomo-head">
      <h2 id="pomo-title">Pomodoro</h2>
      <button type="button" class="pomo-x" aria-label="Cerrar el pomodoro">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
      </button>
    </div>
    <div class="pomo-fases" role="group" aria-label="Fase">
      ${Object.keys(FASES).map((f) => `<button type="button" data-fase="${f}">${FASES[f].corto}</button>`).join("")}
    </div>
    <div class="pomo-dial">
      <svg viewBox="0 0 128 128" aria-hidden="true">
        <circle class="pomo-track" cx="64" cy="64" r="${R}"/>
        <circle class="pomo-arc" cx="64" cy="64" r="${R}" stroke-dasharray="${C.toFixed(2)}" transform="rotate(-90 64 64)"/>
      </svg>
      <div class="pomo-read">
        <span class="pomo-time" role="timer" aria-label="Tiempo restante">25:00</span>
        <span class="pomo-fase">Concentración</span>
      </div>
    </div>
    <div class="pomo-ctrl">
      <button type="button" class="pomo-go">Empezar</button>
      <button type="button" class="pomo-sec" data-act="reiniciar">Reiniciar</button>
      <button type="button" class="pomo-sec" data-act="saltar">Saltar</button>
    </div>
    <div class="pomo-stats">
      <span class="pomo-ciclo" aria-hidden="true"></span>
      <span class="pomo-hoy"></span>
    </div>
    <label class="pomo-tarea">
      <span>¿En qué vas a trabajar?</span>
      <input type="text" maxlength="80" placeholder="Por ejemplo: ejercicios del tema 3" autocomplete="off">
    </label>
    <details class="pomo-ajustes">
      <summary>Ajustes</summary>
      <div class="pomo-nums">
        <label>Concentración <span><input type="number" min="1" max="90" data-aj="foco"> min</span></label>
        <label>Descanso corto <span><input type="number" min="1" max="30" data-aj="corto"> min</span></label>
        <label>Descanso largo <span><input type="number" min="1" max="60" data-aj="largo"> min</span></label>
        <label>Descanso largo cada <span><input type="number" min="2" max="8" data-aj="cada"> bloques</span></label>
      </div>
      <label class="pomo-check"><input type="checkbox" data-aj="auto"> Empezar la siguiente fase sola</label>
      <label class="pomo-check"><input type="checkbox" data-aj="sonido"> Sonar una campana al terminar</label>
      <label class="pomo-check pomo-aviso"><input type="checkbox" data-aj="aviso"> Avisar con una notificación</label>
      <p class="pomo-msg" hidden></p>
    </details>
    <a class="pomo-link" href="#/estudiar">Consejos para estudiar mejor</a>
    <p class="pomo-live" aria-live="polite"></p>`;
  document.body.appendChild(panel);

  const $ = (q) => panel.querySelector(q);
  const el = {
    time: $(".pomo-time"),
    fase: $(".pomo-fase"),
    arc: $(".pomo-arc"),
    go: $(".pomo-go"),
    ciclo: $(".pomo-ciclo"),
    hoy: $(".pomo-hoy"),
    tarea: $(".pomo-tarea input"),
    live: $(".pomo-live"),
    msg: $(".pomo-msg"),
    label: btn.querySelector(".toggle-label"),
    pg: btn.querySelector(".pomo-pg"),
  };
  const fasesBtns = [...panel.querySelectorAll(".pomo-fases button")];

  // Título de la pestaña: el tiempo delante mientras hay un bloque en marcha.
  const PREF = /^\d+:\d\d · /;
  function titulo() {
    const base = document.title.replace(PREF, "");
    const t = s.corre ? `${mmss(quedan())} · ${base}` : base;
    if (document.title !== t) document.title = t;
  }

  function pintar() {
    const q = quedan();
    const total = dur(s.fase);
    const hecho = Math.min(1, Math.max(0, 1 - q / total));
    el.time.textContent = mmss(q);
    el.fase.textContent = FASES[s.fase].nombre;
    el.arc.style.strokeDashoffset = (C * hecho).toFixed(2);
    el.go.textContent = s.corre ? "Pausar" : q < total ? "Seguir" : "Empezar";
    panel.dataset.fase = s.fase === "foco" ? "foco" : "descanso";
    btn.dataset.fase = panel.dataset.fase;
    fasesBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.fase === s.fase)));

    const cada = Math.round(s.ajustes.cada);
    const enCiclo = s.ciclo % cada;
    el.ciclo.innerHTML = Array.from({ length: cada }, (_, i) => `<i class="${i < enCiclo ? "on" : ""}"></i>`).join("");
    el.hoy.textContent =
      s.dia.n === 0
        ? "Hoy aún no has terminado ningún bloque"
        : `Hoy: ${s.dia.n} ${s.dia.n === 1 ? "bloque" : "bloques"}, ${s.dia.min} min de concentración`;

    const activo = s.corre || q < total;
    btn.classList.toggle("is-active", activo);
    btn.classList.toggle("is-running", !!s.corre);
    el.label.textContent = activo ? mmss(q) : "Pomodoro";
    btn.title = activo ? `Pomodoro: ${FASES[s.fase].nombre.toLowerCase()}, quedan ${mmss(q)}` : "Pomodoro";
    el.pg.style.strokeDasharray = activo ? `${(hecho * 100).toFixed(1)} 100` : "0 100";
    titulo();
  }

  // ---------- Acciones ----------
  let reloj = null;
  function arrancarReloj() {
    clearInterval(reloj);
    reloj = s.corre ? setInterval(tic, 500) : null;
  }
  function tic() {
    if (s.corre && Date.now() >= s.fin) terminar(true);
    else pintar();
  }

  function empezar() {
    prepararAudio();
    s.fin = Date.now() + s.resta;
    s.corre = true;
    guardar();
    arrancarReloj();
    pintar();
  }
  function pausar() {
    s.resta = quedan();
    s.corre = false;
    guardar();
    arrancarReloj();
    pintar();
  }
  function ponerFase(f) {
    s.fase = f;
    s.corre = false;
    s.resta = dur(f);
    guardar();
    arrancarReloj();
    pintar();
  }
  function avisar(texto) {
    el.live.textContent = texto;
    if (s.ajustes.aviso && "Notification" in window && Notification.permission === "granted" && document.hidden) {
      try {
        new Notification("Órbita · Pomodoro", { body: texto, tag: "orbita-pomodoro" });
      } catch (e) {}
    }
  }

  // `natural`: el tiempo se ha acabado (cuenta el bloque); si no, se ha saltado.
  function terminar(natural) {
    const era = s.fase;
    if (era === "foco" && natural) {
      s.ciclo += 1;
      if (s.dia.fecha !== hoy()) s.dia = { fecha: hoy(), n: 0, min: 0 };
      s.dia.n += 1;
      s.dia.min += Math.round(dur("foco") / 60000);
    }
    const sig = era === "foco" ? (natural && s.ciclo % Math.round(s.ajustes.cada) === 0 ? "largo" : "corto") : "foco";
    ponerFase(sig);
    if (natural) {
      campana();
      avisar(
        era === "foco"
          ? `Bloque terminado. Toca ${sig === "largo" ? "un descanso largo" : "descansar"}: ${Math.round(dur(sig) / 60000)} minutos.`
          : "Se acabó el descanso. A por el siguiente bloque."
      );
      if (s.ajustes.auto) empezar();
    }
  }

  el.go.addEventListener("click", () => (s.corre ? pausar() : empezar()));
  panel.querySelector('[data-act="reiniciar"]').addEventListener("click", () => ponerFase(s.fase));
  panel.querySelector('[data-act="saltar"]').addEventListener("click", () => terminar(false));
  fasesBtns.forEach((b) => b.addEventListener("click", () => ponerFase(b.dataset.fase)));

  el.tarea.value = s.tarea;
  el.tarea.addEventListener("input", () => {
    s.tarea = el.tarea.value;
    guardar();
  });

  // Ajustes.
  panel.querySelectorAll("[data-aj]").forEach((inp) => {
    const k = inp.dataset.aj;
    if (inp.type === "checkbox") inp.checked = !!s.ajustes[k];
    else inp.value = s.ajustes[k];
    inp.addEventListener("change", async () => {
      if (inp.type === "checkbox") {
        s.ajustes[k] = inp.checked;
        if (k === "aviso" && inp.checked) {
          const p = await Notification.requestPermission();
          if (p !== "granted") {
            inp.checked = s.ajustes.aviso = false;
            el.msg.textContent = "El navegador no ha dado permiso para mostrar notificaciones.";
            el.msg.hidden = false;
          } else el.msg.hidden = true;
        }
      } else {
        const v = Math.min(Number(inp.max), Math.max(Number(inp.min), Math.round(Number(inp.value)) || AJUSTES[k]));
        inp.value = v;
        // Si la fase actual está sin empezar, se ajusta a la nueva duración.
        const intacta = !s.corre && s.resta === dur(s.fase);
        s.ajustes[k] = v;
        if (intacta) s.resta = dur(s.fase);
      }
      guardar();
      pintar();
    });
  });
  if (!("Notification" in window)) panel.querySelector(".pomo-aviso").hidden = true;

  // Abrir y cerrar.
  function abrir() {
    panel.hidden = false;
    btn.setAttribute("aria-expanded", "true");
    el.go.focus();
  }
  function cerrar(devolverFoco) {
    if (panel.hidden) return;
    panel.hidden = true;
    btn.setAttribute("aria-expanded", "false");
    if (devolverFoco) btn.focus();
  }
  btn.addEventListener("click", () => (panel.hidden ? abrir() : cerrar(false)));
  $(".pomo-x").addEventListener("click", () => cerrar(true));
  $(".pomo-link").addEventListener("click", () => cerrar(false));
  panel.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      cerrar(true);
    }
  });
  document.addEventListener("pointerdown", (e) => {
    if (!panel.hidden && !panel.contains(e.target) && !btn.contains(e.target)) cerrar(false);
  });

  // Las vistas cambian el título de la pestaña: se vuelve a poner el tiempo delante.
  new MutationObserver(titulo).observe(document.querySelector("title"), { childList: true });
  // Al volver a la pestaña, se pone al día en el momento.
  document.addEventListener("visibilitychange", tic);

  // Si el bloque acabó con la página cerrada, se pasa a la fase siguiente sin campana.
  if (s.corre && Date.now() >= s.fin) {
    const era = s.fase;
    if (era === "foco") {
      s.ciclo += 1;
      s.dia.n += 1;
      s.dia.min += Math.round(dur("foco") / 60000);
    }
    s.fase = era === "foco" ? (s.ciclo % Math.round(s.ajustes.cada) === 0 ? "largo" : "corto") : "foco";
    s.corre = false;
    s.resta = dur(s.fase);
    guardar();
  }
  arrancarReloj();
  pintar();

  return { abrir, cerrar };
})();
