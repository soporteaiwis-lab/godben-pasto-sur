# Instrucciones para agentes — Godben Hub

## Lectura obligatoria (en este orden)
1. `docs/00_PROMPT_MAESTRO_v2.md` (idea rectora, prevalece) + `docs/00_PROMPT_MAESTRO.md` (v1, base RF-01..20) → `docs/11_PRD.md` → `docs/MEMORIA.md`.
2. `docs/06_METODOLOGIA.md` + `docs/12_HISTORIAS_Y_HITOS.md` (marco de pasos, DoR/DoD).
3. Última entrada de `docs/bitacora/` y `docs/09_PENDIENTES.md`.
4. Prompt de tu especialidad en `prompts/` y mapa de agentes en `docs/13_ENTORNO_CLAUDE.md`.

## Reglas
1. Aplica el Algoritmo AIWIS antes de agregar nada (`docs/01_ALGORITMO_AIWIS.md`).
2. Diseño: `design-system/godben-hub/MASTER.md` (override de marca al inicio). UI: skill `ui-ux-pro-max`.
3. **Nunca** secretos, claves ni datos reales de clientes en el repo (público en Pages). El hook bloquea `git push` si `tools/secret_scan.py` falla.
4. Respalda antes de cambios mayores: `python tools/backup.py <etiqueta>`.
5. Todo texto visible sale de `content/seed/*.json` o de Sheets; no hardcodear copy en componentes.
6. No inventes datos: usa `PENDIENTE`/`DEMO` y regístralo en `09_PENDIENTES.md`.
7. Verifica en navegador real (375/768/1024/1440) antes de decir «hecho»; informa lo no probado.
8. Windows: detén el servidor 4173 (por PID) antes de `npm run build`.
9. Cierra cada sesión: bitácora + pendientes + `docs/MEMORIA.md` + respaldo.

## Comandos útiles
`npm run build` (incluye postbuild) · `/verificar` · `/respaldar <etiqueta>` · `/bitacora` · `/nueva-fase <F>`.

## Agentes (`.claude/agents/`)
front-3d · backend-apps-script · contenido-sheets · qa-navegador · seguridad · documentalista.
