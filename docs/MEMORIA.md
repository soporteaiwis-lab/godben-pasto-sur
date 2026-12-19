# MEMORIA.md — memoria del proyecto (versionada, sin secretos)

> Complementa la memoria personal de Claude (fuera del repo). Aquí solo hechos duraderos y decisiones. Actualizar al cerrar cada bloque.

## Identidad
- Proyecto: **Godben Hub** (Godben Soluciones Inmobiliarias + holding Pasto Sur). Repo público `soporteaiwis-lab/godben-pasto-sur`.
- Dueño/operador: AIWIS (Armin Salazar). Idioma de trabajo: español de Chile, informal.
- Sitio actual en producción: `www.godben.cl` (WordPress). **No se toca el DNS** hasta H6.

## Decisiones vigentes
- **Prompt Maestro v2** (2026-12-17): idea «Compra sin sorpresas» + Taller del Sueño + Informe del Terreno. Datos sensibles (salud, religión) solo opcionales, locales y con consentimiento.
- Stack: Next.js 16 export estático + R3F + GSAP; backend Apps Script/Sheets (ADR-001..011 en `02_ARQUITECTURA.md`).
- Marca «Hora Azul del Sur»: Lago #0B2A3A, Bosque #0F3D33, Nieve #EAF2F0, Ámbar-alba #F2A65A, Lenga #B5532E, Niebla #9FB6BD. Fraunces / Manrope / JetBrains Mono.
- Modo demo (ADR-011): mientras `godben/godben` sea la clave root, el servidor solo entrega datos DEMO.
- Entorno de pruebas indexado **desactivado** (`robots` disallow cuando hay BASE_PATH).

- **ADR-012:** Taller en Modo Privado por defecto; datos sensibles solo como etiquetas de diseño y en memoria; guardado/IA opt-in. Marco legal en `15_PRIVACIDAD_Y_LEYES.md` (validar con abogado).

## Hechos a recordar
- Testimonios y 2 noticias del sitio original no están verificados (`verificado:false`).
- Coordenadas de propiedades: `null` (PENDIENTE). No inventar.
- mindicador.cl es lento: timeout 6 s + caché 6 h.
- Next 16 export con route groups: requiere `tools/postbuild.py` (aplana segmentos RSC).
- Windows: detener el servidor 4173 por PID antes de `npm run build` (EBUSY).
- Token `gh` sin scope `workflow` → no puede subir `.github/workflows/*` hasta `gh auth refresh -s workflow`.

## Backend (2026-12-17)
- Hoja «Godben Hub · Base de datos» en Drive de soporte.aiwis (IDs de hoja y script: solo en la memoria privada de Claude y en `backend/apps-script/.clasp.json`, ignorado por git).
- `clasp create` sobrescribe `appsscript.json`: restaurar scopes y zona `America/Santiago` antes de `clasp push`.
- Taller y checklist ya están en el sitio; Taller verificado con 0 escrituras en almacenamiento.

## Material pendiente del cliente
Plano/masterplan de Flor del Lago, coordenadas, dron/360, RRSS faltantes (TikTok, LinkedIn, Trello), dirección y RUT, equipo real, datos de Pasto Sur.

## Referencias externas analizadas
`puertorioblanco.cl`, `urbania3d.app/chile`, Teamhost top-10 portales → `docs/10_BENCHMARK.md`.

## Estado v0.4.0 (cierre 2026-12-17)
- **Publicado**: https://soporteaiwis-lab.github.io/godben-pasto-sur/ (rama gh-pages vía `python tools/deploy_pages.py`). Etiqueta git `v0.4.0`. Backend Apps Script @4 (misma URL).
- **Diseño**: paleta «Sur cálido» (terracota/bosque/miel/niebla); fotos reales en portada; ilustraciones de IA marcadas «Imagen referencial» (P-006…P-009). Todo texto y color vive en la hoja (`Contenido`, `Tema`, `Hero`, `Redes_Destacados`, `Config`).
- **Taller**: pestañas «Mi foto (pizarra)» (por defecto) y «Maqueta 3D». Cambiar de pestaña reinicia la pizarra (pendiente: conservar estado).
- **IA de imagen**: código listo (`Ia.gs`, ruta `ia.imagen`) pero **inactiva**. Activarla = scope `script.external_request` + re-autorizar (antes rompe todo el backend) + cambiar clave root + guardar clave Gemini. Ver `09_PENDIENTES.md`.
- **Pruebas**: scroll suave y barra inferior móvil capturan clics en Playwright → usar scroll instantáneo y centrar el elemento.
- **Migración de hojas**: `setup` fusiona (no pisa ediciones); `SETUP_VERSION` 3. Para añadir claves nuevas basta subir semilla + `clasp push` + redeploy y esperar ~1 min el primer llamado.
- **Deuda técnica**: ~40 errores de `npm run lint` (reglas react-hooks estrictas); build OK.
- **Local**: `NEXT_PUBLIC_BASE_PATH= npm run build` y `PYTHONIOENCODING=utf-8 python tools/serve_local.py 3210` (puerto 3210; 3000/3100/3102 son de otras apps).

## Estado v0.5.0 (2026-12-19) — Clientes
- Backend @5 (`Clientes.gs`), rol `cliente`, hojas `Clientes/Consultas/Ventas`, `SETUP_VERSION` 4. Decisión y alcance en `adr/ADR-013-modulo-clientes.md`.
- Pruebas del backend sin tocar la hoja real: `node tools/test/gas_sim.js` (simulador de Apps Script, 46 verificaciones). Modo servidor: `node tools/test/gas_sim.js --serve 8787` y enrutar `script.google.com` hacia él desde Playwright.
- El root real sigue en **modo demo** hasta que cambie la clave → no puede crear clientes en producción.

## Próxima sesión (orden sugerido)
1. Activar IA (pasos en 09_PENDIENTES) y probar con foto real + costo/cuota.
2. ~~Módulo Clientes~~ → hecho en v0.5.0; falta uso real (cambiar clave root, crear primer cliente) y validación legal.
3. Fotos reales de P-006…P-009; confirmar `slider_g_*`; retrato de la propietaria solo con permiso.
4. Coordenadas reales → informe del terreno y mapa; vistas desde dentro de la casa (Taller 3D).
5. Ideas de `16_IDEAS_SUR.md` (ficha «Datos clave», WhatsApp prellenado, estados Disponible/Reservada/Vendida); validar marcos legales con abogado.
6. Cuenta/acciones del usuario: cambiar clave root, borrar 2 filas de prueba en `Leads`, revisar correo de aviso y primera fila de auditoría en `Logs` (06:00).
