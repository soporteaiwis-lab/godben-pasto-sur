"""Hook PreToolUse(Bash): antes de `git push`, corre el escaneo de secretos; bloquea si hay hallazgos graves."""
import json, subprocess, sys
try:
    cmd = json.load(sys.stdin).get("tool_input", {}).get("command", "")
except Exception:
    sys.exit(0)
if "git push" in cmd:
    r = subprocess.run([sys.executable, "tools/secret_scan.py"], capture_output=True, text=True)
    if r.returncode != 0:
        sys.stderr.write("BLOQUEADO: secret_scan encontró hallazgos graves.\n" + r.stdout[-1500:])
        sys.exit(2)
sys.exit(0)
