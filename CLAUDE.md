# Instrucciones para agentes — Godben Hub

1. Lee `docs/00_PROMPT_MAESTRO.md` (fuente de verdad), luego `docs/06_METODOLOGIA.md` y la **última** entrada de `docs/bitacora/`.
2. Aplica el Algoritmo AIWIS antes de agregar nada (`docs/01_ALGORITMO_AIWIS.md`).
3. Diseño: `design-system/godben-hub/MASTER.md` (override de marca al inicio). UI: skill `ui-ux-pro-max`.
4. **Nunca** pongas secretos, claves ni datos reales de clientes en el repo (es público en Pages). Corre `python tools/secret_scan.py` antes de cada push.
5. Respalda antes de cambios mayores: `python tools/backup.py <etiqueta>`.
6. Todo texto visible viene de `content/seed/*.json` o de Google Sheets; no hardcodear copy en componentes.
7. Verifica en navegador real (375/768/1024/1440) antes de decir «hecho». Informa con honestidad lo que no pudiste probar.
8. Termina cada sesión actualizando `docs/bitacora/YYYY-MM-DD.md` y `docs/09_PENDIENTES.md`.
