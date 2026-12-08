#!/usr/bin/env node
/*
 * Genera los PDF descargables de los temas publicados.
 *
 *   node tools/generar-pdfs.js            todas las asignaturas
 *   node tools/generar-pdfs.js matematicas solo una
 *
 * Para cada tema con contenido crea pdf/<materia>/<tema>.pdf y, si un curso
 * tiene dos o más temas publicados, un PDF con todos ellos:
 * pdf/<materia>/<materia>-<curso>.pdf. Después escribe js/pdfs.js, que la web
 * usa para mostrar los enlaces de descarga en la vista de cada planeta.
 *
 * Usa Microsoft Edge o Google Chrome sin ventana (--headless) para imprimir
 * imprimir.html. Si el navegador está en otro sitio, indícalo con la variable
 * de entorno NAVEGADOR.
 */
const fs = require("fs");
const os = require("os");
const path = require("path");
const vm = require("vm");
const { execFileSync } = require("child_process");
const { pathToFileURL } = require("url");

const RAIZ = path.resolve(__dirname, "..");
const SALIDA = path.join(RAIZ, "pdf");
const solo = process.argv[2];

// ---------- 1. imprimir.html carga los mismos contenidos que index.html ----------
const index = fs.readFileSync(path.join(RAIZ, "index.html"), "utf8");
const contenidos = [...index.matchAll(/<script src="(js\/contenidos\/[^"?]+)(?:\?[^"]*)?"><\/script>/g)].map((x) => x[1]);
const impPath = path.join(RAIZ, "imprimir.html");
const imp = fs.readFileSync(impPath, "utf8");
const bloque = /(<!-- contenidos[^>]*-->\n)[\s\S]*?(\s*<!-- \/contenidos -->)/;
if (!bloque.test(imp)) throw new Error("imprimir.html no tiene las marcas <!-- contenidos --> y <!-- /contenidos -->.");
const nuevoImp = imp.replace(bloque, (_, a, b) => a + contenidos.map((s) => `  <script src="${s}"></script>`).join("\n") + b);
if (nuevoImp !== imp) {
  fs.writeFileSync(impPath, nuevoImp);
  console.log("imprimir.html: lista de contenidos actualizada.");
}

// ---------- 2. Datos del portal, cargados igual que en el navegador ----------
const ctx = { window: {}, console };
vm.createContext(ctx);
["js/data.js", ...contenidos].forEach((f) => vm.runInContext(fs.readFileSync(path.join(RAIZ, f), "utf8"), ctx, { filename: f }));
const DATA = ctx.window.PORTAL;

// ---------- 3. Navegador ----------
function buscarNavegador() {
  const candidatos = [
    process.env.NAVEGADOR,
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/usr/bin/microsoft-edge",
  ].filter(Boolean);
  const n = candidatos.find((p) => fs.existsSync(p));
  if (!n) throw new Error("No encuentro Edge ni Chrome. Indica la ruta con la variable NAVEGADOR.");
  return n;
}
const NAV = buscarNavegador();
const perfil = fs.mkdtempSync(path.join(os.tmpdir(), "orbita-pdf-"));

function imprimir(query, destino) {
  const url = pathToFileURL(impPath).href + "?" + query;
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  if (fs.existsSync(destino)) fs.unlinkSync(destino);
  execFileSync(
    NAV,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-first-run",
      "--no-default-browser-check",
      "--disable-extensions",
      `--user-data-dir=${perfil}`,
      "--no-pdf-header-footer",
      "--run-all-compositor-stages-before-draw",
      "--virtual-time-budget=15000",
      `--print-to-pdf=${destino}`,
      url,
    ],
    { stdio: "ignore", timeout: 120000 }
  );
  if (!fs.existsSync(destino)) throw new Error(`No se ha creado ${destino}`);
  const bytes = fs.readFileSync(destino);
  const paginas = (bytes.toString("latin1").match(/\/Type\s*\/Page(?![s\w])/g) || []).length;
  return { kb: Math.round(bytes.length / 1024), paginas };
}

// ---------- 4. Generar ----------
const rel = (p) => path.relative(RAIZ, p).split(path.sep).join("/");
const manifiestoPath = path.join(RAIZ, "js", "pdfs.js");
let previo = {};
if (fs.existsSync(manifiestoPath)) {
  const c = { window: {} };
  vm.createContext(c);
  vm.runInContext(fs.readFileSync(manifiestoPath, "utf8"), c);
  previo = (c.window.PDFS && c.window.PDFS.materias) || {};
}

const materias = {};
const generados = new Set();
for (const m of DATA.materias) {
  const listos = m.temas.filter((t) => t.contenido);
  if (solo && m.id !== solo) {
    if (previo[m.id]) materias[m.id] = previo[m.id];
    continue;
  }
  if (!listos.length) continue;
  const entrada = { temas: {}, cursos: {} };
  for (const t of listos) {
    const destino = path.join(SALIDA, m.id, `${t.id}.pdf`);
    process.stdout.write(`${m.id}/${t.id}.pdf … `);
    const info = imprimir(`m=${encodeURIComponent(m.id)}&t=${encodeURIComponent(t.id)}`, destino);
    console.log(`${info.paginas} págs., ${info.kb} KB`);
    entrada.temas[t.id] = Object.assign({ url: rel(destino) }, info);
    generados.add(destino);
  }
  for (const c of [1, 2]) {
    const n = listos.filter((t) => t.curso === c).length;
    if (n < 2) continue;
    const destino = path.join(SALIDA, m.id, `${m.id}-${c}.pdf`);
    process.stdout.write(`${m.id}/${m.id}-${c}.pdf … `);
    const info = imprimir(`m=${encodeURIComponent(m.id)}&c=${c}`, destino);
    console.log(`${info.paginas} págs., ${info.kb} KB`);
    entrada.cursos[c] = Object.assign({ url: rel(destino), temas: n }, info);
    generados.add(destino);
  }
  materias[m.id] = entrada;
}

// PDF antiguos de temas que ya no existen.
if (fs.existsSync(SALIDA)) {
  for (const dir of fs.readdirSync(SALIDA)) {
    if (solo && dir !== solo) continue;
    const d = path.join(SALIDA, dir);
    if (!fs.statSync(d).isDirectory()) continue;
    for (const f of fs.readdirSync(d)) {
      const p = path.join(d, f);
      if (f.endsWith(".pdf") && !generados.has(p)) {
        fs.unlinkSync(p);
        console.log(`borrado ${rel(p)} (ya no corresponde a ningún tema)`);
      }
    }
    if (!fs.readdirSync(d).length) fs.rmdirSync(d);
  }
}

const hoy = new Date();
const manifiesto = { generado: `${hoy.getFullYear()}-${String(hoy.getMonth() + 1).padStart(2, "0")}-${String(hoy.getDate()).padStart(2, "0")}`, materias };
fs.writeFileSync(
  manifiestoPath,
  `/* Generado por tools/generar-pdfs.js. No lo edites a mano: vuelve a ejecutar el script. */\nwindow.PDFS = ${JSON.stringify(manifiesto, null, 2)};\n`
);
fs.rmSync(perfil, { recursive: true, force: true });
console.log(`js/pdfs.js actualizado (${Object.keys(materias).length} asignaturas con PDF).`);
