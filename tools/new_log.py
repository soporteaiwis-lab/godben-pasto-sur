"""Crea la entrada de bitácora del día si no existe.  Uso: python tools/new_log.py"""
import os, datetime
d = datetime.date.today().isoformat()
p = os.path.join(os.path.dirname(__file__), "..", "docs", "bitacora", f"{d}.md")
if os.path.exists(p):
    print("ya existe:", os.path.normpath(p))
else:
    open(p, "w", encoding="utf-8").write(f"""# Bitácora {d}

## Objetivo del día

## Hecho (con evidencia)

## Decisiones (→ ADR-NNN)

## Problemas / riesgos

## Respaldos realizados

## Pendiente / siguiente paso

## Estado de fases
F0 ☐  F1 ☐  F2 ☐  F3 ☐  F4 ☐  F5 ☐  F6 ☐
""")
    print("creada:", os.path.normpath(p))
