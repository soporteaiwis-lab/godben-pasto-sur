"""Sirve out/ en local (multihilo, estable). Uso: python tools/serve_local.py [puerto]  (por defecto 3210).
Compilar antes SIN subruta:  npm run build   (no definir NEXT_PUBLIC_BASE_PATH)."""
import os, sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 3210
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "out")
class H(SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
    def send_error(self, code, message=None, explain=None):
        if code == 404 and os.path.exists(os.path.join(ROOT, "404.html")):
            body = open(os.path.join(ROOT, "404.html"), "rb").read()
            self.send_response(404); self.send_header("Content-Type", "text/html; charset=utf-8"); self.send_header("Content-Length", str(len(body))); self.end_headers(); self.wfile.write(body)
        else: super().send_error(code, message, explain)
class S(ThreadingHTTPServer): address_family = __import__("socket").AF_INET6; daemon_threads = True
def make():
    s = S(("::", PORT), partial(H, directory=ROOT), bind_and_activate=False)
    s.socket.setsockopt(__import__("socket").IPPROTO_IPV6, __import__("socket").IPV6_V6ONLY, 0)  # IPv4 + IPv6
    s.server_bind(); s.server_activate(); return s
print(f"Godben local en http://localhost:{PORT}/", flush=True); make().serve_forever()
