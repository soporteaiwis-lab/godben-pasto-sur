"""Trae el contenido desde Google Sheets (Apps Script `public.content`) y reescribe content/seed/*.json.
Uso: APPS_SCRIPT_URL=https://script.google.com/macros/s/.../exec python tools/fetch_content.py
Si la API falla o responde algo inválido, NO toca el seed (el sitio se construye con el último contenido bueno)."""
import json, os, sys, urllib.request
sys.stdout.reconfigure(encoding="utf-8")
url = os.environ.get("APPS_SCRIPT_URL", "").strip()
if not url:
    print("fetch_content: sin APPS_SCRIPT_URL, se usa el seed del repositorio."); sys.exit(0)
try:
    req = urllib.request.Request(url, data=json.dumps({"a": "public.content", "p": {}, "v": 1}).encode(), headers={"Content-Type": "text/plain;charset=utf-8"})
    res = json.load(urllib.request.urlopen(req, timeout=60))
    ds = res["d"]["datasets"]; assert res["ok"] and isinstance(ds, dict) and ds.get("contenido") and ds.get("propiedades")
except Exception as e:
    print("fetch_content: falló (", type(e).__name__, ") — se conserva el seed."); sys.exit(0)
n = 0
for name, data in ds.items():
    if not data: continue
    with open(f"content/seed/{name}.json", "w", encoding="utf-8") as f: json.dump(data, f, ensure_ascii=False, indent=1)
    n += 1
print(f"fetch_content: {n} datasets actualizados desde Sheets (versión {res['d'].get('version')}).")
