"""Respaldo del proyecto: zip (sin secretos ni node_modules) + git bundle.
Uso:  python tools/backup.py [etiqueta]
Destino: C:\\Users\\USER\\GODBEN_BACKUPS  (variable GODBEN_BACKUP_DIR para cambiarlo)
"""
import os, sys, zipfile, datetime, subprocess

SRC = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
DST = os.environ.get("GODBEN_BACKUP_DIR", r"C:\Users\USER\GODBEN_BACKUPS")
label = sys.argv[1] if len(sys.argv) > 1 else "manual"
SKIP_DIRS = {"node_modules", ".next", ".git", "out", ".vercel", "__pycache__", ".clasp"}
os.makedirs(DST, exist_ok=True)
stamp = datetime.datetime.now().strftime("%Y-%m-%d_%H%M")
base = os.path.basename(SRC)
zp = os.path.join(DST, f"{base}_{label}_{stamp}.zip")
n = 0
with zipfile.ZipFile(zp, "w", zipfile.ZIP_DEFLATED) as z:
    for root, dirs, files in os.walk(SRC):
        dirs[:] = [d for d in dirs if d not in SKIP_DIRS]
        for f in files:
            if f.startswith(".env") and f != ".env.example":
                continue  # secretos: nunca en respaldos
            if f in {".clasprc.json"}:
                continue
            p = os.path.join(root, f)
            z.write(p, os.path.relpath(p, SRC)); n += 1
print(f"ZIP    {zp}  ({n} archivos, {os.path.getsize(zp)//1024} KB)")
if os.path.isdir(os.path.join(SRC, ".git")):
    bp = os.path.join(DST, f"{base}_git_{stamp}.bundle")
    r = subprocess.run(["git", "-C", SRC, "bundle", "create", bp, "--all"], capture_output=True, text=True)
    print("BUNDLE", bp if r.returncode == 0 else "fallo: " + r.stderr.strip())
# retención: conservar los 10 zips más recientes con etiqueta 'auto'
autos = sorted(f for f in os.listdir(DST) if f.startswith(base) and "_auto_" in f and f.endswith(".zip"))
for old in autos[:-10]:
    os.remove(os.path.join(DST, old)); print("purgado", old)
