/*
 * Texturas procedurales de los planetas.
 *
 * Cada asignatura genera una textura equirectangular (2:1) que se repite sin
 * costura en horizontal, así el planeta puede girar sin cortes. La misma
 * textura se usa en los planetas pequeños (CSS) y en el planeta grande (WebGL),
 * para que el paso de uno a otro durante el acercamiento no se note.
 *
 * Las texturas grandes se calculan en un Web Worker para no interrumpir las
 * animaciones. Si el navegador no permite el worker, se calculan aquí mismo.
 *
 * Estilos de superficie (campo `superficie` en data.js):
 *   "bandas"      gigante gaseoso con franjas
 *   "rocosa"      superficie mineral moteada
 *   "continentes" océanos, tierra y casquetes polares
 *   "sol"         granulación incandescente (la usa el Sol)
 */
window.PlanetTex = (function () {
  // Autocontenida: se copia tal cual dentro del worker.
  function computePixels(id, color, style, W) {
    const H = W / 2;
    const INK = [15, 20, 51];

    function hashStr(s) {
      let h = 2166136261;
      for (let i = 0; i < s.length; i++) {
        h ^= s.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
      return h >>> 0;
    }
    function mulberry32(a) {
      return function () {
        a |= 0;
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }
    function hexToRgb(hex) {
      const n = parseInt(hex.replace("#", ""), 16);
      return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    }
    const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
    const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
    const smooth = (t) => t * t * (3 - 2 * t);

    // Ruido de valor periódico en x (gw celdas) para que la textura cierre sin costura.
    function makeOctave(rand, gw, gh) {
      const g = new Float32Array(gw * (gh + 1));
      for (let i = 0; i < g.length; i++) g[i] = rand();
      return function (u, v) {
        const x = u * gw;
        const y = v * gh;
        const x0 = Math.floor(x);
        const y0 = Math.min(Math.floor(y), gh - 1);
        const sx = smooth(x - x0);
        const sy = smooth(y - y0);
        const xa = ((x0 % gw) + gw) % gw;
        const xb = (xa + 1) % gw;
        const r0 = y0 * gw;
        const r1 = (y0 + 1) * gw;
        const a = g[r0 + xa] + (g[r0 + xb] - g[r0 + xa]) * sx;
        const b = g[r1 + xa] + (g[r1 + xb] - g[r1 + xa]) * sx;
        return a + (b - a) * sy;
      };
    }
    function makeFbm(rand, base, octaves) {
      const oct = [];
      for (let o = 0; o < octaves; o++) {
        const f = Math.pow(2, o);
        oct.push(makeOctave(rand, base * 2 * f, base * f));
      }
      return function (u, v) {
        let sum = 0;
        let amp = 0.5;
        let norm = 0;
        for (let o = 0; o < oct.length; o++) {
          sum += oct[o](u, v) * amp;
          norm += amp;
          amp *= 0.5;
        }
        return sum / norm;
      };
    }
    function ramp(dark, mid, light, t) {
      t = clamp01(t);
      return t < 0.5 ? mix(dark, mid, t * 2) : mix(mid, light, (t - 0.5) * 2);
    }

    const px = new Uint8ClampedArray(W * H * 4);
    const rand = mulberry32(hashStr(id));
    const base = hexToRgb(color);
    const dark = mix(base, INK, 0.62);
    const light = mix(base, [255, 255, 255], 0.42);

    const fbm = makeFbm(rand, 3, 5);
    const fine = makeFbm(rand, 12, 3);
    const bandFreq = 5 + Math.floor(rand() * 5);
    const warp = 1.4 + rand() * 1.6;
    const phase = rand() * Math.PI * 2;
    const ocean = mix(hexToRgb("#1f4fa8"), INK, 0.35);
    const oceanLight = hexToRgb("#3a7bd5");

    for (let y = 0; y < H; y++) {
      const v = y / H;
      const lat = Math.abs(v - 0.5) * 2; // 0 ecuador, 1 polos
      for (let x = 0; x < W; x++) {
        const u = x / W;
        const n = fbm(u, v);
        const f = fine(u, v);
        let c;

        if (style === "continentes") {
          const land = n + (f - 0.5) * 0.18;
          if (land > 0.52) c = ramp(dark, base, light, (land - 0.52) * 3.2 + 0.25);
          else c = mix(ocean, oceanLight, clamp01((land - 0.3) * 2.6));
          if (lat > 0.82 + (n - 0.5) * 0.12) c = mix(c, [240, 244, 250], 0.85);
        } else if (style === "sol") {
          // Granulación solar: celdas brillantes separadas por bordes más oscuros.
          const cells = Math.abs(Math.sin((f * 7 + n * 3) * Math.PI));
          c = ramp([168, 52, 14], [246, 152, 48], [255, 238, 178], n * 0.55 + f * 0.45 + cells * 0.16 - 0.08);
        } else if (style === "rocosa") {
          c = ramp(dark, base, light, n * 0.75 + f * 0.45 - 0.1);
          const vein = Math.abs(Math.sin((n * 9 + f * 2) * Math.PI));
          if (vein < 0.08) c = mix(c, light, 0.35);
        } else {
          const turb = (n - 0.5) * warp;
          const band = 0.5 + 0.5 * Math.sin((v * bandFreq + turb) * Math.PI * 2 + phase);
          c = ramp(dark, base, light, band * 0.62 + n * 0.3 + (f - 0.5) * 0.22 + 0.04);
        }

        const i = (y * W + x) * 4;
        px[i] = c[0];
        px[i + 1] = c[1];
        px[i + 2] = c[2];
        px[i + 3] = 255;
      }
    }
    return px;
  }

  const cache = new Map(); // clave -> { canvas, url }
  const pending = new Map(); // clave -> Promise

  function toCanvas(px, W) {
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = W / 2;
    canvas.getContext("2d").putImageData(new ImageData(px, W, W / 2), 0, 0);
    return canvas;
  }

  // Versión síncrona: se usa para las texturas pequeñas y como último recurso.
  function generate(m, W) {
    const key = m.id + ":" + W;
    if (!cache.has(key)) {
      cache.set(key, { canvas: toCanvas(computePixels(m.id, m.color, m.superficie || "bandas", W), W), url: null });
    }
    return cache.get(key);
  }

  function smallUrl(m) {
    const e = generate(m, 256);
    if (!e.url) e.url = e.canvas.toDataURL("image/jpeg", 0.9);
    return e.url;
  }

  // ---------- Worker ----------
  let worker = null;
  const waiting = new Map();
  try {
    const src = `const computePixels = ${computePixels.toString()};
      onmessage = (e) => {
        const d = e.data;
        const px = computePixels(d.id, d.color, d.style, d.W);
        postMessage({ key: d.key, W: d.W, buf: px.buffer }, [px.buffer]);
      };`;
    worker = new Worker(URL.createObjectURL(new Blob([src], { type: "text/javascript" })));
    worker.onmessage = (e) => {
      const { key, W, buf } = e.data;
      if (!cache.has(key)) cache.set(key, { canvas: toCanvas(new Uint8ClampedArray(buf), W), url: null });
      const resolve = waiting.get(key);
      waiting.delete(key);
      if (resolve) resolve(cache.get(key));
    };
    worker.onerror = () => {
      worker = null;
      waiting.forEach((resolve, key) => {
        const [id, W] = key.split(":");
        const m = window.PORTAL.materias.find((x) => x.id === id);
        resolve(generate(m, Number(W)));
      });
      waiting.clear();
    };
  } catch (e) {
    worker = null;
  }

  // Versión asíncrona: calcula la textura en segundo plano.
  function request(m, W) {
    const key = m.id + ":" + W;
    if (cache.has(key)) return Promise.resolve(cache.get(key));
    if (pending.has(key)) return pending.get(key);
    const p = new Promise((resolve) => {
      if (!worker) {
        setTimeout(() => resolve(generate(m, W)), 0);
        return;
      }
      waiting.set(key, resolve);
      worker.postMessage({ key, id: m.id, color: m.color, style: m.superficie || "bandas", W });
    });
    pending.set(key, p);
    return p;
  }

  // Precarga de las texturas grandes, una detrás de otra.
  function warm(materias, W) {
    if (!worker) return; // sin worker no merece la pena bloquear el hilo principal
    materias.reduce((chain, m) => chain.then(() => request(m, W)), Promise.resolve());
  }

  function has(m, W) {
    return cache.has(m.id + ":" + W);
  }

  return { generate, request, smallUrl, warm, has };
})();
