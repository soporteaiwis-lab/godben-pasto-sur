"""Convierte imágenes originales a WebP responsivo + manifiesto (ancho/alto) para evitar CLS.
Uso: python tools/optimize_images.py <carpeta_origen> <carpeta_destino> [clave_portada ...]
Las claves indicadas (portadas) también generan el tamaño original completo (hasta 1920 px)."""
import os, sys, json
from PIL import Image, ImageOps
src, dst = sys.argv[1], sys.argv[2]
FULL = {k.lower() for k in sys.argv[3:]}
WIDTHS = [480, 960, 1600]
os.makedirs(dst, exist_ok=True)
manifest = {}
for f in sorted(os.listdir(src)):
    if not f.lower().endswith((".jpg", ".jpeg", ".png", ".webp")): continue
    im = ImageOps.exif_transpose(Image.open(os.path.join(src, f))).convert("RGB")
    key = os.path.splitext(f)[0].lower().replace("_", "-")
    w0, h0 = im.size
    made = []
    for w in WIDTHS:
        if w > w0 and made: continue
        tw = min(w, w0); th = round(h0 * tw / w0)
        im.resize((tw, th), Image.LANCZOS).save(os.path.join(dst, f"{key}-{w}.webp"), "WEBP", quality=74, method=6)
        made.append(tw)
    if key in FULL and max(made) < w0 <= 1920:
        im.save(os.path.join(dst, f"{key}-{w0}.webp"), "WEBP", quality=78, method=6); made.append(w0)
    manifest[key] = {"w": w0, "h": h0, "widths": made}
json.dump(manifest, open(os.path.join(dst, "manifest.json"), "w"), indent=1)
tot = sum(os.path.getsize(os.path.join(dst, x)) for x in os.listdir(dst))
print(f"{len(manifest)} imagenes -> {tot//1024} KB en total")
