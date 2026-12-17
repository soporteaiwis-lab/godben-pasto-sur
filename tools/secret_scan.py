"""Escanea el repo (archivos versionables) buscando secretos y datos sensibles ANTES de un push.
Uso: python tools/secret_scan.py      -> código de salida 1 si encuentra algo grave.
"""
import os, re, subprocess, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
PATTERNS = {
    "Google API key": r"AIza[0-9A-Za-z_\-]{35}",
    "OpenAI/Anthropic key": r"\bsk-(?:ant-|proj-)?[A-Za-z0-9_\-]{20,}",
    "GitHub token": r"\bgh[pousr]_[A-Za-z0-9]{30,}",
    "Google OAuth secret": r"GOCSPX-[A-Za-z0-9_\-]{20,}",
    "Refresh token Google": r"\b1//[0-9A-Za-z_\-]{40,}",
    "Clave privada": r"-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----",
    "Asignación de secreto": r"(?i)\b(api[_-]?key|secret|token|password|passwd)\b\s*[:=]\s*['\"][^'\"\s]{12,}['\"]",
}
WARN = {
    "ID de hoja/Script de Google": r"\b1[A-Za-z0-9_\-]{43}\b",
    "RUT chileno": r"\b\d{1,2}\.\d{3}\.\d{3}-[\dkK]\b",
}
TEXT_EXT = {".ts", ".tsx", ".js", ".mjs", ".json", ".md", ".gs", ".html", ".css", ".yml", ".yaml", ".py", ".txt", ".env", ".example"}

def files():
    try:
        out = subprocess.run(["git", "-C", ROOT, "ls-files", "-co", "--exclude-standard"],
                             capture_output=True, text=True, check=True).stdout.split("\n")
        return [f for f in out if f]
    except Exception:
        return [os.path.relpath(os.path.join(r, f), ROOT) for r, _, fs in os.walk(ROOT) for f in fs if "node_modules" not in r and ".git" not in r]

bad, warn = [], []
for rel in files():
    p = os.path.join(ROOT, rel)
    ext = os.path.splitext(rel)[1].lower()
    name = os.path.basename(rel)
    if name.startswith(".env") and name != ".env.example":
        bad.append((rel, 0, "Archivo .env versionable (debe estar en .gitignore)")); continue
    if ext not in TEXT_EXT or not os.path.isfile(p) or os.path.getsize(p) > 2_000_000:
        continue
    try:
        lines = open(p, encoding="utf-8", errors="ignore").read().split("\n")
    except Exception:
        continue
    for i, line in enumerate(lines, 1):
        if rel.replace("\\", "/").startswith("tools/secret_scan.py"):
            continue
        for k, rx in PATTERNS.items():
            if re.search(rx, line):
                bad.append((rel, i, k))
        for k, rx in WARN.items():
            if re.search(rx, line) and not rel.replace("\\", "/").startswith("docs/fuentes") and name != "package-lock.json":
                warn.append((rel, i, k))

for r, i, k in bad:  print(f"[GRAVE] {r}:{i}  {k}")
for r, i, k in warn[:25]: print(f"[aviso] {r}:{i}  {k}")
print(f"\nResultado: {len(bad)} graves, {len(warn)} avisos")
sys.exit(1 if bad else 0)
