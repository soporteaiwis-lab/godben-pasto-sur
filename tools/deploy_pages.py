"""Despliega el sitio a GitHub Pages SIN GitHub Actions: construye con la subruta del repo y publica `out/` en la rama gh-pages.
Uso: python tools/deploy_pages.py   (detén antes cualquier servidor que use out/)
Requiere el remoto `origin` y `gh`/git autenticados. No incluye secretos: pasa por secret_scan antes."""
import os, shutil, subprocess, sys, tempfile
sys.stdout.reconfigure(encoding="utf-8")
REPO = "godben-pasto-sur"; OWNER = "soporteaiwis-lab"
env = dict(os.environ, NEXT_PUBLIC_BASE_PATH=f"/{REPO}", NEXT_PUBLIC_SITE_URL=f"https://{OWNER}.github.io")
def run(*a, cwd=None, **k): return subprocess.run(a, cwd=cwd, check=True, text=True, **k)
run(sys.executable, "tools/secret_scan.py")
run("npm", "run", "build", env=env, shell=(os.name == "nt"))
open("out/.nojekyll", "w").close()
url = subprocess.check_output(["git", "remote", "get-url", "origin"], text=True).strip()
tmp = tempfile.mkdtemp(prefix="pages_")
try:
    shutil.copytree("out", os.path.join(tmp, "site"))
    s = os.path.join(tmp, "site")
    run("git", "init", "-q", "-b", "gh-pages", cwd=s)
    run("git", "add", "-A", cwd=s)
    run("git", "-c", "user.name=soporteaiwis-lab", "-c", "user.email=soporte.aiwis@gmail.com", "commit", "-q", "-m", "Deploy a GitHub Pages", cwd=s)
    run("git", "push", "-q", "-f", url, "gh-pages:gh-pages", cwd=s)
    print("Publicado en rama gh-pages →", f"https://{OWNER}.github.io/{REPO}/")
finally:
    shutil.rmtree(tmp, ignore_errors=True)
