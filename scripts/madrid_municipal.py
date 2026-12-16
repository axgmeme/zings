#!/usr/bin/env python3
"""Descarga la agenda de actividades y eventos del Ayuntamiento de Madrid (datos abiertos),
se queda con los proximos 30 dias y escribe madrid_municipal.json con el formato de zings.
Solo candidatos: no toca events.json, extra.json ni manual.json."""
import csv, io, json, re, sys, unicodedata, urllib.request
from datetime import date, datetime, timedelta
from zoneinfo import ZoneInfo

URL = ("https://datos.madrid.es/en/dataset/300107-0-agenda-actividades-eventos/resource/"
       "300107-2-agenda-actividades-eventos-csv/download/300107-2-agenda-actividades-eventos-csv.csv")
OUT = sys.argv[2] if len(sys.argv) > 2 else "madrid_municipal.json"
SRC = (sys.argv[1] or None) if len(sys.argv) > 1 else None   # fichero local para pruebas
HORIZON_DAYS = 30

def norm(s):
    s = unicodedata.normalize("NFD", (s or "").lower())
    return "".join(c for c in s if unicodedata.category(c) != "Mn")

def load():
    raw = open(SRC, "rb").read() if SRC else urllib.request.urlopen(
        urllib.request.Request(URL, headers={"User-Agent": "zings-agenda/1.0"}), timeout=120).read()
    for enc in ("utf-8-sig", "latin-1"):
        try:
            txt = raw.decode(enc); break
        except UnicodeDecodeError:
            continue
    delim = ";" if txt[:2000].count(";") >= txt[:2000].count(",") else ","
    return list(csv.DictReader(io.StringIO(txt), delimiter=delim))

def g(r, k):
    return (r.get(k) or "").strip()

def day(s):
    m = re.match(r"(\d{4}-\d{2}-\d{2})", s or "")
    return m.group(1) if m else ""

def hora(s):
    m = re.search(r"(\d{1,2}):(\d{2})", s or "")
    return f"{int(m.group(1)):02d}:{m.group(2)}" if m else ""

EXCL_AUD = ("nino", "infan", "famil", "bebe", "peque", "juvenil", "adolescente")
EXCL_TIT = ("cuentacuentos", "cuenta cuentos", "bebecuentos", "campamento", "yoga", "pilates", "zumba", "gimnasia",
            "torneo", "deporte", "natacion", "aquagym", "para ninos", "infantil", "familiar", "taller de memoria",
            "clases de", "curso de", "club de lectura", "tertulia", "atencion", "asesoria", "ajedrez")
def sector(tit, tipo, desc, lugar):
    t = norm(tit + " " + tipo)
    d = norm(desc)[:300]
    if re.search(r"opera|zarzuela|orquesta|sinfonic|coros?\b|coral|corales|escolania|cuarteto|camara|organo|barroc|banda de musica|conservatorio|recital lirico|lied", t):
        return "clasico", "Clásica"
    if re.search(r"\brock|metal\b|punk|hardcore|garage|grunge", t): return "rock", "Rock"
    if "flamenc" in t or "copla" in t: return "flamenco", "Flamenco" if "flamenc" in t else "Copla"
    if re.search(r"\bjazz|blues|swing|gospel|soul\b", t): return "jazz", "Jazz"
    if re.search(r"exposicion|muestra", t) and "cine" not in t: return "museos exposiciones", "Exposición"
    if re.search(r"cine|pelicula|proyeccion|cortometraje|documental|filmoteca", t): return "cine", ""
    if re.search(r"teatro|actuacion teatral|obra de|danza|baile|monologo|impro|circo|titere|performance", t): return "teatro", "Danza" if re.search("danza|baile", t) else ""
    if re.search(r"concierto|musica|recital|cantautor|actuacion musical|pop\b|hip hop|rap\b|electronic|dj\b", t):
        return "independiente", "Música"
    if re.search(r"conferencia|charla|presentacion|mesa redonda|coloquio|debate|encuentro|lectura|poesia|visita guiada", t):
        return "independiente", "Conferencia" if re.search("conferencia|charla|mesa redonda|coloquio|debate", t) else "Presentación" if "presentacion" in t else "Visita" if "visita" in t else "Literatura"
    if re.search(r"taller|workshop", t): return "independiente", "Taller"
    return None, ""

def price(r):
    if norm(g(r, "GRATUITO")) in ("1", "si", "true", "s"): return "Gratis"
    p = g(r, "PRECIO")
    if not p: return "Consultar"
    m = re.search(r"(\d+(?:[.,]\d{1,2})?)\s*(?:€|euros?)?", p)
    return (m.group(1).replace(".", ",") + " €") if m and m.group(1) not in ("0", "0,00") else ("Gratis" if m else "Consultar")

def main():
    rows = load()
    if len(rows) < 50:
        sys.exit(f"Demasiadas pocas filas ({len(rows)}): no se escribe nada")
    today = datetime.now(ZoneInfo("Europe/Madrid")).date()
    lim = today + timedelta(days=HORIZON_DAYS)
    out, seen = [], set()
    for r in rows:
        tit = g(r, "TITULO"); d = day(g(r, "FECHA")); to = day(g(r, "FECHA-FIN"))
        url = g(r, "CONTENT-URL") or g(r, "URL-ACTIVIDAD")
        if not (tit and d and url.startswith("http")): continue
        end = to or d
        if end < today.isoformat() or d > lim.isoformat(): continue
        aud = norm(g(r, "AUDIENCIA")); nt = norm(tit)
        if any(a in aud for a in EXCL_AUD) or any(a in nt for a in EXCL_TIT): continue
        s, x = sector(tit, g(r, "TIPO"), g(r, "DESCRIPCION"), g(r, "NOMBRE-INSTALACION"))
        if not s: continue
        inst = g(r, "NOMBRE-INSTALACION"); dist = g(r, "DISTRITO-INSTALACION")
        centro = norm(dist) == "centro"
        v = inst if (centro or not dist) else f"{inst} · {dist}"
        if not v: continue
        long = bool(to) and to != d and (datetime.fromisoformat(to) - datetime.fromisoformat(d)).days >= 7
        if long and s not in ("museos exposiciones", "teatro", "cine"): continue
        ev = {"s": s + (" centro" if centro else ""), "d": max(d, today.isoformat()) if long else d, "n": tit, "v": v,
              "u": url.replace("http://", "https://", 1), "p": price(r)}
        if to and to != d: ev["to"] = to
        h = hora(g(r, "HORA"))
        if h and not long: ev["t"] = h
        if x: ev["x"] = x
        k = (norm(tit), norm(inst), ev["d"])
        if k in seen: continue
        seen.add(k); out.append(ev)
    out.sort(key=lambda e: (e["d"], e.get("t", ""), e["n"]))
    with open(OUT, "w", encoding="utf-8") as f:
        f.write('{"source":"datos.madrid.es agenda de actividades y eventos","note":"candidatos oficiales, sin revisar","events":[\n')
        f.write(",\n".join(json.dumps(e, ensure_ascii=False, separators=(",", ":")) for e in out))
        f.write("\n]}\n")
    print(f"{len(rows)} filas leidas, {len(out)} candidatos escritos en {OUT}")

main()
