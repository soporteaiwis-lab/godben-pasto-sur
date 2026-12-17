"""Post-build: Next 16 (export) escribe los segmentos RSC en carpetas
(`__next.X/ruta/__PAGE__.txt`) pero el cliente los pide planos
(`__next.X.ruta.__PAGE__.txt`). Se crean copias planas para que la
navegación cliente (prefetch) funcione en hosting estático (GitHub Pages)."""
import os, shutil, sys
OUT = sys.argv[1] if len(sys.argv) > 1 else "out"
n = 0
for root, dirs, files in os.walk(OUT):
    for d in list(dirs):
        if not d.startswith("__next."):
            continue
        base = os.path.join(root, d)
        for r2, _, fs in os.walk(base):
            for f in fs:
                rel = os.path.relpath(os.path.join(r2, f), base).replace(os.sep, "/")
                flat = d + "." + rel.replace("/", ".")
                dst = os.path.join(root, flat)
                if not os.path.exists(dst):
                    shutil.copyfile(os.path.join(r2, f), dst); n += 1
print(f"postbuild: {n} archivos de segmento RSC aplanados")
