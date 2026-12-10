"""
Extrae del Real Decreto 243/2022 (Anexo II) las competencias específicas,
los criterios de evaluación y los saberes básicos de cada materia de
Bachillerato, y los guarda en js/curriculo.js para la web.

Uso:
    python tools/curriculo-boe.py                 # descarga el texto del BOE
    python tools/curriculo-boe.py ruta/rd243.html # usa una copia ya descargada

Fuente: https://www.boe.es/diario_boe/txt.php?id=BOE-A-2022-5521
Los textos legales no están sujetos a derechos de autor (art. 13 LPI), así
que se reproducen tal cual, solo reorganizados.
"""
import html
import json
import re
import sys
import urllib.request
from pathlib import Path

URL = "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2022-5521"
ROOT = Path(__file__).resolve().parent.parent

# Nombre de cada materia tal y como aparece como título en el Anexo II.
MATERIAS = [
    "Análisis Musical", "Artes Escénicas", "Biología", "Biología, Geología y Ciencias Ambientales",
    "Ciencias Generales", "Coro y Técnica Vocal", "Cultura Audiovisual", "Dibujo Artístico",
    "Dibujo Técnico", "Dibujo Técnico Aplicado a las Artes Plásticas y al Diseño", "Diseño", "Economía",
    "Economía, Emprendimiento y Actividad Empresarial", "Educación Física",
    "Empresa y Diseño de Modelos de Negocio", "Filosofía", "Física", "Física y Química",
    "Fundamentos Artísticos", "Geografía", "Geología y Ciencias Ambientales", "Griego",
    "Historia de España", "Historia de la Filosofía", "Historia de la Música y de la Danza",
    "Historia del Arte", "Historia del Mundo Contemporáneo", "Latín", "Lengua Castellana y Literatura",
    "Lengua Extranjera", "Lenguaje y Práctica Musical", "Literatura Dramática", "Literatura Universal",
    "Matemáticas", "Matemáticas Aplicadas a las Ciencias Sociales", "Matemáticas Generales",
    "Movimientos Culturales y Artísticos", "Proyectos Artísticos", "Química",
    "Técnicas de Expresión Gráfico-plástica", "Tecnología e Ingeniería", "Volumen",
]


def texto(fuente):
    if fuente:
        raw = Path(fuente).read_text(encoding="utf-8", errors="replace")
    else:
        req = urllib.request.Request(URL, headers={"User-Agent": "Mozilla/5.0 (curriculo-boe)"})
        raw = urllib.request.urlopen(req, timeout=60).read().decode("utf-8", errors="replace")
    t = re.sub(r"<[^>]+>", "\n", raw)
    t = html.unescape(t).replace(" ", " ")
    return [re.sub(r"\s+", " ", l).strip() for l in t.split("\n") if l.strip()]


def es_nivel(linea, nombre):
    """'Matemáticas I', 'Matemáticas aplicadas a las Ciencias Sociales II'..."""
    m = re.fullmatch(r"(.+?) (I|II)\.?", linea)
    return m and m.group(1).lower() == nombre.lower() and m.group(2)


def es_comp(linea):
    return linea.rstrip(".").lower() == "competencias específicas"


def secciones(lines):
    """Posición de inicio de cada materia: su título seguido, más adelante, de sus competencias."""
    inicio = next(i for i, l in enumerate(lines) if l.startswith("ANEXO II"))
    pos = []
    for i in range(inicio, len(lines)):
        if lines[i] in MATERIAS and any(es_comp(lines[j]) for j in range(i, min(i + 60, len(lines)))):
            if not pos or pos[-1][0] != lines[i]:
                pos.append((lines[i], i))
    fin = next((i for i, l in enumerate(lines) if l.startswith("ANEXO III")), len(lines))
    out = []
    for k, (nombre, i) in enumerate(pos):
        out.append((nombre, i, pos[k + 1][1] if k + 1 < len(pos) else fin))
    return out


def parse_materia(nombre, lines):
    comp = []
    niveles = {}  # "I" / "II" / "" -> {criterios, saberes}
    nivel = ""
    modo = None
    bloque = None
    crit = None
    for l in lines:
        n = es_nivel(l, nombre)
        if n:
            nivel = n
            niveles.setdefault(nivel, {"criterios": [], "saberes": []})
            modo = None
            continue
        if es_comp(l):
            modo = "comp"
            continue
        if l.rstrip(".") == "Criterios de evaluación":
            modo = "crit"
            niveles.setdefault(nivel, {"criterios": [], "saberes": []})
            continue
        if l.rstrip(".") == "Saberes básicos":
            modo = "sab"
            niveles.setdefault(nivel, {"criterios": [], "saberes": []})
            bloque = None
            continue
        if modo == "comp":
            m = re.match(r"^(\d+)\.\s+(.+)", l)
            if m and int(m.group(1)) == len(comp) + 1:
                comp.append(m.group(2))
        elif modo == "crit":
            m = re.match(r"^Competencia específica (\d+)\.?$", l)
            if m:
                crit = {"c": int(m.group(1)), "items": []}
                niveles[nivel]["criterios"].append(crit)
                continue
            m = re.match(r"^(\d+\.\d+)\.?\s+(.+)", l)
            if m and crit is not None:
                crit["items"].append([m.group(1), m.group(2)])
            elif crit is not None and crit["items"] and not re.match(r"^\d", l):
                crit["items"][-1][1] += " " + l
        elif modo == "sab":
            sab = niveles[nivel]["saberes"]
            # Bloques: "A. Título." o, en Latín y Griego, "I. Título." con subbloques "A."/"B."
            m = re.match(r"^(I{1,3}|IV|V)\.\s+(.+)", l)
            if m and nombre in ("Latín", "Griego"):
                bloque = {"id": m.group(1), "t": m.group(2).rstrip("."), "items": []}
                sab.append(bloque)
                continue
            m = re.match(r"^([A-H])\.\s+(.+)", l)
            if m and not (nombre in ("Latín", "Griego") and bloque is not None):
                bloque = {"id": m.group(1), "t": m.group(2).rstrip("."), "items": []}
                sab.append(bloque)
                continue
            if bloque is None:
                continue
            if m:  # subbloque A./B. dentro de un bloque romano
                bloque["items"].append({"h": 1, "t": f"{m.group(1)}. {m.group(2).rstrip('.')}"})
                continue
            m = re.match(r"^(\d+(?:\.\d+)*)\.?\s+(.+)", l)
            if m:
                bloque["items"].append({"h": 1, "t": f"{m.group(1)}. {m.group(2)}".rstrip()})
                continue
            if l[:1] in "−–-":
                bloque["items"].append({"t": l[1:].strip()})
                continue
            # Continuación de la línea anterior (cursivas partidas, puntos sueltos...)
            if bloque["items"]:
                prev = bloque["items"][-1]
                sep = "" if l[:1] in ".,;:)" else " "
                prev["t"] = (prev["t"] + sep + l).strip()
            else:  # frase que introduce el bloque, antes de su lista
                bloque["intro"] = (bloque.get("intro", "") + " " + l).strip()
    return comp, niveles


def main():
    lines = texto(sys.argv[1] if len(sys.argv) > 1 else None)
    data = {}
    for nombre, a, b in secciones(lines):
        comp, niveles = parse_materia(nombre, lines[a + 1 : b])
        for nivel, d in niveles.items():
            if not d["saberes"] and not d["criterios"]:
                continue
            clave = f"{nombre} {nivel}".strip()
            data[clave] = {"materia": nombre, "nivel": nivel, "competencias": comp, **d}
    out = ROOT / "js" / "curriculo.js"
    cuerpo = json.dumps(data, ensure_ascii=False, separators=(",", ":"))
    out.write_text(
        "// Generado por tools/curriculo-boe.py a partir del Real Decreto 243/2022, Anexo II.\n"
        "// No edites este archivo a mano: vuelve a ejecutar el script.\n"
        f"window.CURRICULO = {{fuente: {json.dumps(URL)}, materias: {cuerpo}}};\n",
        encoding="utf-8",
    )
    print(f"{len(data)} materias/niveles -> {out} ({out.stat().st_size // 1024} KB)")
    for k, v in data.items():
        print(f"  {k}: {len(v['competencias'])} competencias, {len(v['saberes'])} bloques, "
              f"{sum(len(c['items']) for c in v['criterios'])} criterios")


if __name__ == "__main__":
    main()
