/*
 * Planeta grande renderizado con WebGL: una esfera iluminada desde arriba a la
 * izquierda, con atmósfera en el borde, que gira lentamente sobre su eje.
 * La textura viene de PlanetTex, la misma que usan los planetas pequeños.
 *
 * Si el navegador no tiene WebGL, devuelve null y la vista usa un planeta CSS.
 */
window.PlanetGL = (function () {
  const VERT = `
    attribute vec2 a;
    varying vec2 p;
    void main() { p = a; gl_Position = vec4(a, 0.0, 1.0); }`;

  const FRAG = `
    precision highp float;
    varying vec2 p;
    uniform sampler2D tex;
    uniform float rot;
    uniform float tilt;
    uniform float px;
    uniform vec3 atmo;
    uniform float emissive;
    void main() {
      vec2 q = vec2(p.x, p.y);
      float r = length(q);
      float edge = 1.0 - smoothstep(1.0 - px * 1.6, 1.0, r);
      if (edge <= 0.0) { gl_FragColor = vec4(0.0); return; }
      float z = sqrt(max(0.0, 1.0 - r * r));
      vec3 n = vec3(q, z);
      float c = cos(tilt), s = sin(tilt);
      vec3 b = vec3(c * n.x - s * n.y, s * n.x + c * n.y, n.z);
      float lon = atan(b.x, b.z) + rot;
      float lat = asin(clamp(b.y, -1.0, 1.0));
      vec2 uv = vec2(fract(lon / 6.2831853 + 0.5), 0.5 - lat / 3.14159265);
      vec3 col = texture2D(tex, uv).rgb;
      if (emissive > 0.5) {
        // Estrella: brilla por sí misma, con el borde algo más oscuro y rojizo.
        col *= 0.62 + 0.5 * pow(z, 0.45);
        col += vec3(1.0, 0.55, 0.2) * pow(1.0 - z, 3.0) * 0.35;
        gl_FragColor = vec4(col * edge, edge);
        return;
      }
      // Luz suave que envuelve la esfera: la cara oscura no llega a negro.
      vec3 L = normalize(vec3(-0.55, 0.45, 0.70));
      float lam = dot(n, L);
      float d = clamp((lam + 0.3) / 1.3, 0.0, 1.0);
      col *= 0.13 + 1.0 * pow(d, 1.15);
      // Borde luminoso (atmósfera), más vivo en el lado iluminado.
      float fres = pow(1.0 - z, 2.6);
      col += atmo * fres * (0.3 + 1.25 * d);
      // Brillo especular amplio y discreto.
      vec3 h = normalize(L + vec3(0.0, 0.0, 1.0));
      col += vec3(1.0) * pow(max(dot(n, h), 0.0), 36.0) * 0.18;
      // Curva de tono suave: luminoso sin quemar los colores.
      col = vec3(1.0) - exp(-col * 1.35);
      // Un poco más de saturación: la curva de tono la apaga.
      col = mix(vec3(dot(col, vec3(0.299, 0.587, 0.114))), col, 1.28);
      gl_FragColor = vec4(col * edge, edge);
    }`;

  function compile(gl, type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh));
    return sh;
  }

  function hexToVec(hex) {
    const n = parseInt(hex.replace("#", ""), 16);
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  }

  /**
   * @param canvas   lienzo donde dibujar
   * @param texCanvas textura equirectangular
   * @param opts     { color, tilt, period (s), reduceMotion, emissive, rot0 }
   */
  function create(canvas, texCanvas, opts) {
    let gl;
    try {
      gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
    } catch (e) {
      gl = null;
    }
    if (!gl) return null;

    let prog;
    try {
      prog = gl.createProgram();
      gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
      gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error("link");
    } catch (e) {
      return null;
    }
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, texCanvas);

    const u = {
      rot: gl.getUniformLocation(prog, "rot"),
      tilt: gl.getUniformLocation(prog, "tilt"),
      px: gl.getUniformLocation(prog, "px"),
      atmo: gl.getUniformLocation(prog, "atmo"),
      emissive: gl.getUniformLocation(prog, "emissive"),
    };
    gl.uniform1f(u.emissive, opts.emissive ? 1 : 0);
    const base = hexToVec(opts.color);
    gl.uniform3fv(u.atmo, [base[0] * 0.7 + 0.3, base[1] * 0.7 + 0.3, base[2] * 0.7 + 0.3]);
    gl.uniform1f(u.tilt, opts.tilt);

    let rot = opts.rot0 || 0;
    let speed = 0;
    let target = 0;
    const cruise = (Math.PI * 2) / (opts.period || 80);
    let raf = 0;
    let last = 0;
    let dirty = true;

    function resize(cssSize) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const s = Math.max(2, Math.round(cssSize * dpr));
      if (canvas.width !== s) {
        canvas.width = s;
        canvas.height = s;
      }
      canvas.style.width = cssSize + "px";
      canvas.style.height = cssSize + "px";
      gl.viewport(0, 0, s, s);
      gl.uniform1f(u.px, 2 / s);
      dirty = true;
      draw();
    }

    function draw() {
      gl.uniform1f(u.rot, rot);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      dirty = false;
    }

    function frame(now) {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      // La velocidad se acerca a su objetivo con suavidad: arranca y frena sin tirones.
      speed += (target - speed) * Math.min(1, dt * 0.7);
      if (Math.abs(speed) > 1e-5) {
        rot += speed * dt;
        dirty = true;
      }
      if (dirty) draw();
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);

    return {
      resize,
      spin(on) {
        target = on && !opts.reduceMotion ? cruise : 0;
      },
      // Ángulo de giro actual: permite pasar el planeta de una vista a otra sin saltos.
      angle() {
        return rot;
      },
      destroy() {
        cancelAnimationFrame(raf);
        const ext = gl.getExtension("WEBGL_lose_context");
        if (ext) ext.loseContext();
      },
    };
  }

  return { create };
})();
