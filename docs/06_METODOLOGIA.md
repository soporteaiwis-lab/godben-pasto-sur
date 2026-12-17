# Metodología de trabajo, bitácora y respaldos

## Ciclo de cada tarea (obligatorio)
1. **Leer**: `00_PROMPT_MAESTRO.md` → última entrada de `bitacora/` → `09_PENDIENTES.md`.
2. **Filtrar con Algoritmo AIWIS** (≤10 líneas): ¿hace falta? ¿qué se puede borrar? ¿cuál es la versión más simple?
3. **Respaldar** si el cambio es mayor (esquema, auth, build, borrado): `python tools/backup.py`.
4. **Rama** corta `feat/…`, `fix/…`, `docs/…` · commits convencionales (`feat:`, `fix:`, `docs:`, `chore:`).
5. **Construir** respetando `design-system/godben-hub/MASTER.md` (+ override de página si existe).
6. **Verificar** (no se declara «hecho» sin evidencia):
   - `npm run build` sin errores; `npm run lint`.
   - Navegador real (Playwright o agent-browser) a **375 / 768 / 1024 / 1440 px** + landscape móvil.
   - Con `prefers-reduced-motion` y sin WebGL.
   - Backend: pruebas negativas de permisos (cliente→admin = `FORBIDDEN`).
7. **Escanear** secretos antes de push: `python tools/secret_scan.py`.
8. **Documentar**: entrada en bitácora + ADR si hubo decisión + actualizar `09_PENDIENTES`.
9. **Respaldar el hito** (etiqueta git `vX.Y` + zip + bundle).

## Bitácora (`docs/bitacora/YYYY-MM-DD.md`)
Plantilla (crear con `python tools/new_log.py`):
```
# Bitácora YYYY-MM-DD
## Objetivo del día
## Hecho (con evidencia: comandos, capturas, URLs)
## Decisiones (→ ADR-NNN)
## Problemas / riesgos
## Respaldos realizados (ruta + hora)
## Pendiente / siguiente paso
## Estado de fases (F0…F6)
```
Regla: **nada se hace sin quedar escrito el mismo día**. Si una sesión se corta, la bitácora permite retomar en frío.

## Respaldos
| Qué | Cómo | Cuándo | Dónde |
|---|---|---|---|
| Código + docs (sin secretos) | `tools/backup.py` (zip + `git bundle`) | antes de cambios mayores y en cada hito | `C:\Users\USER\GODBEN_BACKUPS\` |
| Código | `git push` a GitHub | cada sesión | `soporteaiwis-lab/godben-pasto-sur` |
| Hoja de datos | trigger semanal «copiar a Drive» + versiones de Sheets | semanal | Drive (carpeta `Respaldos_DB`) |
| Backend | `clasp push` + versiones de despliegue de Apps Script | cada despliegue | Apps Script (versiones) |
| Secretos | **no se respaldan en archivos**; se re-ingresan desde el gestor del dueño | — | — |
Retención local: conservar los 10 últimos + todos los de hito (`v*`).

## Definición de «hecho»
Compila · probado en móvil y escritorio · a11y básica (foco, contraste, teclado) · sin secretos ·
contenido desde Sheets/seed (nada hardcodeado) · bitácora y ADR escritos · respaldo del hito.

## Roles de agentes y herramientas disponibles en este equipo
- **Verificación visual:** MCP `playwright`, `agent-browser`, `chrome-devtools` (Lighthouse, rendimiento, emulación móvil).
- **3D / modelado:** MCP `blender` (modelos GLB opcionales, F6); R3F para escenas procedurales.
- **Video/animación de marca:** skills `hyperframes*` (promos, reels de apoyo), `gsap-skills`.
- **Diseño:** `ui-ux-pro-max`, `impeccable` (crítica/pulido), `design-system`, `brand`, `banner-design`.
- **Backend:** `clasp` (ya autenticado como soporte.aiwis@gmail.com), `gh` (autenticado como `soporteaiwis-lab`).
- **Generación de imagen/video con créditos** (Higgsfield, etc.): solo con aprobación explícita del dueño por costo.
