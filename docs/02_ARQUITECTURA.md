# Arquitectura

## 1. Vista general

```
┌────────────────────────── GitHub Pages (estático, público) ───────────────────────────┐
│ Next.js 16 `output: "export"` · React 19 · Tailwind 4 · GSAP · three/R3F (lazy)        │
│ Rutas públicas SSG  ·  /portal (cliente)  ·  /admin (root/admin)  ·  /pasto-sur         │
│ content/seed/*.json  (respaldo y SEO)   ←── generado desde Sheets en cada build         │
└───────────────┬───────────────────────────────────────────────────────────────────────┘
                │ fetch POST (Content-Type: text/plain → sin preflight CORS)
                ▼
┌──────────────── Google Apps Script — Web App (ejecuta como el dueño) ─────────────────┐
│ Code.gs  router: doPost/doGet → acción → autorización → handler                        │
│ Auth.gs  login, sesión (CacheService), roles, bloqueo, cambio de clave                  │
│ Db.gs    capa de acceso a hojas (CRUD tipado, filtros, paginación, bloqueo LockService)│
│ Schema.gs  definición única de tablas + setup() que crea/actualiza la hoja             │
│ Content/Crm/Ai/Mail/Drive/Market/Social/Triggers .gs                                   │
└──────┬───────────────┬───────────────┬───────────────┬───────────────┬───────────────┘
       ▼               ▼               ▼               ▼               ▼
  Google Sheets     Drive           Gmail/Calendar   LLM (Gemini*)   mindicador.cl / RSS /
  (BD privada)   (carpeta/cliente)   (envío+audit)   *configurable   Trello·Meta·LinkedIn·TikTok (F5)
```

## 2. Decisiones (ADR resumidos)

| ADR | Decisión | Alternativas descartadas | Motivo |
|---|---|---|---|
| ADR-001 | **Next.js export estático** sobre el repo existente | Reescribir en Vite/HTML plano; WordPress | Reutiliza `GODBEN_PASTO_SUR`; SSG da SEO; ecosistema R3F/shadcn |
| ADR-002 | **Apps Script como único backend** | Firebase, Supabase, Node en VPS | Lo pidió el dueño; $0; integra Gmail/Drive/Sheets nativo; Workspace existente |
| ADR-003 | **Google Sheets como BD** (+ `empresa_id`) | SQL | Editable sin código; suficiente hasta ~100–300 k filas; migrable |
| ADR-004 | **Auth solo en servidor**, token de sesión en `CacheService` (≤6 h) + refresco | JWT en el front, auth de Google por cliente | Clientes sin cuenta Google; el front es público |
| ADR-005 | **Contenido con `seed` local + hidratación desde Sheets** | Solo fetch en runtime | SEO, resiliencia si Apps Script cae |
| ADR-006 | **Rebuild periódico** (cron 6 h + `workflow_dispatch`) y página de ficha con *fallback* cliente | ISR (no existe en Pages) | Fichas indexables sin servidor |
| ADR-007 | **3D procedural** con tiers de rendimiento y póster estático | GLB pesados desde el inicio | Presupuesto móvil; GLB de Blender solo opcional ≤2 MB (F6) |
| ADR-008 | **Claves API solo en `PropertiesService`**; `.env` solo dev local | Claves en el front o en la hoja | La hoja se comparte; el front es público |
| ADR-009 | **Un LLM por defecto (Gemini) con proveedor configurable** en `Agentes`/`Config` | Casarse con un proveedor | Ya existe una clave Gemini del proyecto; evita lock-in |
| ADR-010 | **Voz con Web Speech API** (STT/TTS del navegador) | Servicios de voz de pago | $0; degradación a texto donde no exista (Safari iOS parcial) |
| ADR-011 | **Modo demo obligatorio** mientras `godben/godben` siga vigente | Entregar datos reales con clave débil | Evita fuga de datos confidenciales por una clave pública |

## 3. Contrato de la API (un endpoint)

Petición: `POST {WEBAPP_URL}` · `Content-Type: text/plain;charset=utf-8` · cuerpo JSON:
```json
{ "a": "auth.login", "t": "<token|null>", "p": { "...": "..." }, "v": 1 }
```
Respuesta (siempre 200 por limitación de Apps Script; el estado va en el cuerpo):
```json
{ "ok": true, "d": { }, "e": null, "ts": 1765950000 }
{ "ok": false, "e": { "c": "FORBIDDEN", "m": "Sin permiso" } }
```
Códigos: `BAD_REQUEST`, `UNAUTHENTICATED`, `FORBIDDEN`, `NOT_FOUND`, `RATE_LIMIT`, `LOCKED`, `DEMO_MODE`, `SERVER`.

Acciones por rol (matriz completa en `docs/05_SEGURIDAD.md`):
- `public.content`, `public.properties`, `public.market`, `public.lead`, `public.chat` — sin sesión.
- `auth.login`, `auth.logout`, `auth.me`, `auth.changePassword`.
- `client.operations`, `client.consults`, `client.message`, `client.documents` — rol `cliente`+.
- `admin.table.list|get|upsert|delete`, `admin.users.*`, `admin.integrations.*`, `admin.audit` — `admin`/`root` según tabla.
- `root.secret.set|status`, `root.config.*`, `root.agents.*` — solo `root`.
- `ai.chat`, `ai.studio.*` — según agente y rol.

## 4. Rendimiento y degradación del 3D

Tiers (detección en cliente): `high` (GPU potente, ≥4 GB, sin ahorro de datos) → escena completa;
`mid` → sin reflejos ni partículas pesadas, `dpr ≤1.5`; `low` / `prefers-reduced-motion` / `saveData` → **póster SVG+CSS estático** con parallax mínimo.
El canvas se monta solo cuando la sección es visible (`IntersectionObserver`) y se pausa fuera de pantalla (`frameloop="demand"` / `invalidate`).

## 5. Entornos
- Local: `npm run dev` (basePath vacío) + `.env.local` (no versionado).
- Producción: GitHub Pages `https://<usuario>.github.io/<repo>/` (basePath = nombre del repo) → luego dominio `godben.cl` (basePath vacío) cuando el dueño decida el corte DNS.
- Backend: despliegue de Apps Script con `clasp` (versionado), URL del Web App en `NEXT_PUBLIC_API_URL` (pública por diseño; no es secreto).
