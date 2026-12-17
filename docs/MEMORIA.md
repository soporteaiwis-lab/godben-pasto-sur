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
