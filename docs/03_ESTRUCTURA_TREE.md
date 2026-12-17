# Estructura del proyecto (árbol objetivo)

`C:\Users\USER\GODBEN_PASTO_SUR` → repo GitHub `soporteaiwis-lab/godben-pasto-sur`.
Leyenda: ✅ existe · 🆕 se crea · ♻️ se reutiliza/refactoriza · 🔒 no se versiona

```
GODBEN_PASTO_SUR/
├─ README.md                      🆕 portada del proyecto (reemplaza la de create-next-app)
├─ CLAUDE.md                      🆕 instrucciones para agentes (apunta a docs/00_PROMPT_MAESTRO.md)
├─ package.json · next.config.ts  ♻️ output:"export", basePath por env, images.unoptimized
├─ .env.example                   ♻️ solo nombres de variables · .env.local 🔒
├─ .github/workflows/
│   └─ deploy.yml                 🆕 build + deploy a Pages (push, cron 6h, workflow_dispatch)
│
├─ docs/                          🆕 ── documentación viva ──
│   ├─ 00_PROMPT_MAESTRO.md
│   ├─ 01_ALGORITMO_AIWIS.md
│   ├─ 02_ARQUITECTURA.md
│   ├─ 03_ESTRUCTURA_TREE.md      (este archivo)
│   ├─ 04_MODELO_DATOS_SHEETS.md
│   ├─ 05_SEGURIDAD.md
│   ├─ 06_METODOLOGIA.md
│   ├─ 07_ROADMAP.md
│   ├─ 08_SUGERENCIAS.md
│   ├─ 09_PENDIENTES.md           datos que faltan (RRSS, correos, fonos…) y decisiones abiertas
│   ├─ bitacora/                  una entrada por día: YYYY-MM-DD.md
│   ├─ adr/                       decisiones: ADR-NNN-titulo.md
│   └─ fuentes/                   contenido original extraído de godben.cl (solo lectura)
│
├─ design-system/godben-hub/      ✅ MASTER.md + pages/ (tokens, tipografía, motion)
│
├─ content/seed/                  🆕 JSON del sitio actual (respaldo + SEO), generado/validado
│   ├─ config.json · menu.json · servicios.json · propiedades.json
│   ├─ testimonios.json · noticias.json · faq.json · paginas.json
│   └─ README.md                  cómo se regenera desde Sheets (`npm run content:pull`)
│
├─ backend/apps-script/           🆕 ── backend ── (se despliega con clasp)
│   ├─ appsscript.json            scopes, webapp {executeAs: USER_DEPLOYING, access: ANYONE_ANONYMOUS}
│   ├─ Code.gs                    router doPost/doGet, respuestas, rate-limit
│   ├─ Schema.gs                  definición de TODAS las tablas + setup()/migrate()
│   ├─ Db.gs                      CRUD tipado, filtros, LockService
│   ├─ Auth.gs                    login, hash+sal, sesiones, roles, bloqueo, modo demo
│   ├─ Content.gs                 public.content / properties
│   ├─ Crm.gs                     leads, clientes, operaciones, consultas, documentos
│   ├─ Mail.gs                    plantillas + envío + auditoría
│   ├─ DriveSvc.gs                carpeta por cliente, permisos, auditoría
│   ├─ Ai.gs                      proxy LLM, agentes, voz (texto), estudio creativo
│   ├─ Market.gs                  mindicador.cl + RSS
│   ├─ Social.gs                  conectores (F5) · Trello primero
│   ├─ Triggers.gs                instala/gestiona activadores (auditoría, respaldo, métricas)
│   ├─ Seed.gs                    carga inicial desde content/seed (datos de ejemplo marcados)
│   └─ .clasp.json 🔒             scriptId (no secreto, pero local)
│
├─ src/
│   ├─ app/
│   │   ├─ layout.tsx · globals.css · manifest.ts · sitemap.ts · robots.ts
│   │   ├─ (publico)/
│   │   │   ├─ page.tsx                       Inicio (hero 3D «Hora Azul»)
│   │   │   ├─ propiedades/page.tsx           listado + filtros + mapa
│   │   │   ├─ propiedades/[slug]/page.tsx    ficha (SSG + fallback)
│   │   │   ├─ servicios/page.tsx · servicios/[slug]/page.tsx
│   │   │   ├─ zonas/[zona]/page.tsx          landings SEO (Panguipulli, Lanco, Malalhue…)
│   │   │   ├─ nuestra-empresa/page.tsx
│   │   │   ├─ noticias/page.tsx · noticias/[slug]/page.tsx
│   │   │   ├─ contacto/page.tsx
│   │   │   └─ privacidad/page.tsx
│   │   ├─ portal/                            privado cliente (login, resumen, operaciones, consultas, documentos, perfil)
│   │   ├─ admin/                             root/admin (dashboard, tablas, usuarios, integraciones, ia, secretos, auditoría)
│   │   ├─ pasto-sur/                         ♻️ módulo existente, ahora con datos de Sheets
│   │   └─ (legado a retirar: finanzas, cerebro-ia, api/chat → migran a admin/ y TARS-GB)
│   ├─ components/
│   │   ├─ ui/                  ✅ shadcn existentes
│   │   ├─ brand/               🆕 Logo, Wordmark, Orbe (SVG)
│   │   ├─ three/               🆕 Hero3D, Orbe3D, tiers de rendimiento, póster estático
│   │   ├─ motion/              🆕 Reveal, ScrollScene, StaggerGrid (GSAP, respeta reduced-motion)
│   │   ├─ site/                🆕 Header, MobileDock, Footer, PropertyCard, Filters, Map, Faq…
│   │   ├─ charts/              🆕 gráficas accesibles (con tabla alternativa)
│   │   ├─ tars/                🆕 OrbeTARS, ChatPanel, VoiceButton
│   │   └─ layout/              ♻️ sidebar/header del admin
│   └─ lib/
│       ├─ api/                 🆕 cliente del endpoint (tipado), manejo de sesión
│       ├─ content/             🆕 loader: seed → hidratación Sheets, tipos por tabla
│       ├─ auth/ · voice/ · perf/ (detección de tier) · format/ (CLP, UF, fechas es-CL)
│       └─ data/                ♻️ *-mock.ts → se eliminan al conectar Sheets
│
├─ public/
│   ├─ brand/ (logos SVG)  · fonts/ (autoalojadas)  · img/ (WebP/AVIF optimizadas)
│   ├─ icons/ (PWA)  · sw.js (cache offline)
│   └─ 3d/ (opcional, F6: GLB de Blender ≤2 MB)
│
├─ tools/                          🆕 utilidades
│   ├─ backup.py                   respaldo zip (sin secretos) + git bundle → C:\Users\USER\GODBEN_BACKUPS
│   ├─ secret_scan.py              escanea el repo antes de cada push
│   ├─ content_from_sheets.mjs     regenera content/seed desde Sheets
│   └─ new_log.py                  crea la entrada de bitácora del día
│
└─ tests/                          🆕 e2e (Playwright): móvil/escritorio, auth negativa, a11y
```

Respaldos fuera del repo: `C:\Users\USER\GODBEN_BACKUPS\` (zip + `.bundle`).
Insumos originales fuera del repo: `C:\AIWIS\AIWIS CHILE\AIWIS_360\GODBEN_CL\` (extracción del sitio).

---

## Actualización 2026-12-17 · Árbol de proyecto con capa Claude

```
GODBEN_PASTO_SUR/
├─ CLAUDE.md                      ← reglas + orden de lectura para agentes
├─ .claude/
│  ├─ settings.json               ← permisos + hook anti-secretos
│  ├─ agents/                     ← front-3d, backend-apps-script, contenido-sheets, qa-navegador, seguridad, documentalista
│  └─ commands/                   ← /verificar /respaldar /bitacora /nueva-fase
├─ prompts/                       ← 00 maestro · 01 front-3d · 02 backend · 03 contenido · 04 TARS-GB · 05 QA
├─ docs/
│  ├─ 00_PROMPT_MAESTRO … 09_PENDIENTES
│  ├─ 10_BENCHMARK.md · 11_PRD.md · 12_HISTORIAS_Y_HITOS.md · 13_ENTORNO_CLAUDE.md · MEMORIA.md
│  ├─ adr/  bitacora/  fuentes/
├─ design-system/godben-hub/MASTER.md
├─ content/seed/*.json            ← semilla (espejo de las hojas)
├─ backend/apps-script/           ← (H2) Code.gs, Auth.gs, Db.gs, …
├─ src/{app,components,lib}       ← Next.js (export estático)
├─ public/{img,brand}
├─ tools/                         ← backup, secret_scan, build_seed, optimize_images, postbuild, hook_pre_push, new_log
├─ legacy/gp-hub-mock/            ← módulos archivados
└─ .github/workflows/deploy.yml   ← Pages (build + deploy + cron 6 h)
```
