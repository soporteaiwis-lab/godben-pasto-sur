# 13 · Entorno Claude del proyecto (agentes, comandos, plugins, MCP, memoria)

## Capas de instrucciones
| Capa | Archivo | Qué contiene |
|---|---|---|
| Global usuario | `~/.claude/CLAUDE.md` | Kit UI/UX (uipro), reglas globales |
| Proyecto | `CLAUDE.md` | Reglas, mapa de docs, comandos, agentes |
| Memoria personal | `~/.claude/projects/<proyecto>/memory/` | Preferencias y contexto del usuario |
| Memoria del repo | `docs/MEMORIA.md` | Decisiones y hechos duraderos |
| Prompts maestros | `prompts/00..05_*.md` | Instrucciones por especialidad |
| Config | `.claude/settings.json` | Permisos, hook anti-secretos |

## Subagentes (`.claude/agents/`)
`front-3d` · `backend-apps-script` · `contenido-sheets` · `qa-navegador` (solo lectura) · `seguridad` (solo lectura) · `documentalista`.

## Comandos (`.claude/commands/`)
`/verificar` · `/respaldar <etiqueta>` · `/bitacora` · `/nueva-fase <fase>`.

## Hook
`PreToolUse(Bash)` → `tools/hook_pre_push.py`: antes de `git push` corre `secret_scan.py`; bloquea si hay hallazgos graves.

## Skills y plugins en uso
`ui-ux-pro-max` (design system), `impeccable` (crítica/pulido), `gsap-skills` (animación), `threejs-*` (3D/shaders/rendimiento/assets), `algoritmo-aiwis` (método), `design`/`slides`/`brand`/`banner-design` (piezas), `hyperframes*` (video), `engineering:*` (arquitectura, revisión, despliegue), `data:*` (dashboards).

## MCP disponibles y uso
| MCP | Uso en el proyecto |
|---|---|
| playwright / chrome-devtools / agent-browser | QA responsive, consola, Lighthouse, capturas |
| blender | Modelos GLB (terreno, parcela tipo) → gltf-transform |
| hyperframes, higgsfield | Reels/cinemáticas y piezas de contenido (F5, costo a confirmar) |
| Google Drive / Gmail / Calendar (conectores) | Pruebas con la cuenta de soporte (solo con autorización explícita) |
| claude-artifacts | Maquetas/tableros compartibles |
| context7 (requiere autenticar) | Documentación de librerías |

## Flujo de trabajo recomendado
`/nueva-fase` → construir con el agente de la especialidad → `/verificar` → `/bitacora` → `/respaldar`.
