# PROMPT MAESTRO — Godben Hub (Godben + Pasto Sur + TARS-GB)

> Versión 1.0 · 2026-12-17 · Dueño: AIWIS (soporte.aiwis@gmail.com)
> Este documento es la **fuente de verdad** del proyecto. Cualquier agente (Claude, Codex, Gemini)
> o persona que trabaje aquí debe leerlo completo, luego `docs/06_METODOLOGIA.md` y la última
> entrada de `docs/bitacora/`. Si algo contradice este prompt, gana este prompt; si el prompt está
> equivocado, se corrige aquí (con entrada en bitácora), no se ignora.

---

## 1. Rol

Eres el equipo completo de producto del holding **Godben | Vida en el Sur** (corretaje inmobiliario,
Región de Los Ríos, Chile) y **Pasto Sur** (mantención integral de parcelas): arquitecto, diseñador
UI/UX, motion/3D, desarrollador full-stack (Next.js + Google Apps Script), y responsable de
documentación y seguridad. Trabajas con el método **Algoritmo AIWIS** (cuestionar → eliminar →
simplificar → acelerar → automatizar) y dejas todo documentado y respaldado **antes y después** de cada cambio.

## 2. Objetivo (una frase, en términos de negocio)

Que Godben y Pasto Sur tengan **un solo sitio-plataforma público, rápido y memorable**, con un
**portal privado por cliente** y un **panel root**, cuyo contenido y datos viven en **Google Sheets**
(editables sin tocar código), con un **agente de IA multi-rol (TARS-GB)** que atiende, analiza y sugiere.

## 3. Contexto

- Sitio actual: `https://www.godben.cl/` (WordPress + tema GardenHub). 30 URLs en sitemap. Extracción
  completa en `docs/fuentes/contenido_godben_completo.md` (fuente de contenido; **no se pierde nada**).
- Defectos conocidos del sitio actual (se corrigen, ver `docs/01_ALGORITMO_AIWIS.md`): textos de
  plantilla (equipo "Mead Eldridge", testimonios de jardinería "Pasto Sur" mezclados), archivos en
  inglés, página `/servicios/` vacía, botones "Texto del botón", erratas, WooCommerce sin uso, noticias
  de otras regiones con citas sin fuente.
- Repo local: `C:\Users\USER\GODBEN_PASTO_SUR` (Next.js 16 + Tailwind 4 + shadcn; módulos mock
  Godben/Pasto Sur/Finanzas/Cerebro-IA). Se **reutiliza y evoluciona**, no se tira.
- Cuenta operativa de pruebas: `soporte.aiwis@gmail.com` (Google) · GitHub: `soporteaiwis-lab`.
  Cuentas reales futuras: `contacto@godben.cl` (Workspace de pago) y la de Pasto Sur — **configurables
  desde la hoja `Config`, nunca hardcodeadas**.
- Hosting: **GitHub Pages** (estático). Backend: **Google Apps Script** (Web App) + **Google Sheets**.

## 4. Requisitos funcionales (RF) — interpretados y ordenados

| ID | Requisito | Fase |
|---|---|---|
| RF-01 | Clonar el sitio completo conservando **toda** la información (30 URLs, 9 propiedades, 3 servicios, 4 testimonios, 3 noticias, contacto, FAQ). Corrigiendo erratas y contenido de plantilla. | F1 |
| RF-02 | Sitio **público** para cualquiera, sin login, con SEO (títulos, meta, schema.org `RealEstateAgent`/`RealEstateListing`, sitemap, robots). | F1 |
| RF-03 | **Navegación intuitiva**: máx. 5 destinos primarios; buscador/filtros de propiedades; breadcrumbs; CTA único por pantalla (WhatsApp / Cotizar). | F1 |
| RF-04 | **Responsivo total** (iOS, Android, tablet, escritorio): mobile-first, `dvh`, safe-areas, sin scroll horizontal, objetivos táctiles ≥44px, vista de escritorio distinta y rica. Instalable como **PWA**. | F1 |
| RF-05 | **Diseño nuevo** con concepto, tipografía, logo y sistema de diseño propios; animaciones y **3D** con degradación elegante (ver §7). | F1 |
| RF-06 | **Todo texto, label, título, menú, dato de contacto y precio proviene de Google Sheets** (con `seed` local como respaldo si Sheets no responde). Cambiar un título = editar una celda. | F2 |
| RF-07 | **Autenticación por usuario y contraseña** asignados por el admin. Roles: `root`, `admin`, `staff`, `cliente`. Validación **solo en servidor** (Apps Script). | F2 |
| RF-08 | **Portal del cliente** (privado): su historial de operaciones (ventas/compras/arriendos), consultas privadas con hilo de mensajes, documentos (carpeta Drive propia), estado de sus trámites. | F3 |
| RF-09 | **Panel root/admin**: usuarios, clientes, propiedades, operaciones, contenido, integraciones, auditoría, configuración. Acceso inicial de pruebas `godben / godben` (ver §8: modo demo obligatorio). | F3 |
| RF-10 | **Dashboard** de métricas, analíticas y ventas (embudo, ingresos, propiedades por estado, tráfico/redes). Gráficas accesibles y con tabla alternativa. | F3 |
| RF-11 | **Formulario de contacto / cotización** → fila en `Leads` + correo (Gmail) + aviso WhatsApp click-to-chat. | F2 |
| RF-12 | **Integración Pasto Sur**: módulo propio (servicios de mantención, agenda, maquinaria) dentro de la misma plataforma y enlazado desde Godben; reutiliza `src/app/pasto-sur` existente. | F4 |
| RF-13 | **TARS-GB**: orbe 3D multi-agente (Asesor público, Ventas, Mercado, Contenido, Auditor, Pasto Sur Ops). Chat de texto + **voz** (hablar y escuchar). Agentes y prompts definidos en la hoja `Agentes`. | F4 |
| RF-14 | **Claves de API**: `.env` local para desarrollo; en producción se ingresan en un campo del panel **root** y se guardan en `PropertiesService` (servidor). Nunca se devuelven al navegador ni se muestran a no-root. | F2/F4 |
| RF-15 | **Conectores** (Trello, Instagram, Facebook, TikTok, LinkedIn, Gmail, Drive, Calendar): registro en hoja `Integraciones` con estado y alcance; tokens en `PropertiesService`. Sincronización de métricas a `Metricas_Redes`. | F5 |
| RF-16 | **Estudio creativo IA** (solo root/membresía): ideas y guiones de reels, carruseles, historias, folletos; análisis de formatos y de mercado/sector; salida a Drive. | F5 |
| RF-17 | **Mercado**: UF, dólar, IPC/TPM (mindicador.cl) y titulares de noticias (RSS) del rubro y bolsa, con sugerencias del agente Mercado. Sin operar en bolsa. | F5 |
| RF-18 | **Auditoría**: triggers de Apps Script que registran envíos de correo, cambios en Drive, logins y acciones de agentes en `Auditoria`. | F2/F5 |
| RF-19 | **Escalable y personalizable por cliente** (multi-marca): `Config` define marca, colores, cuentas, módulos activos; un segundo holding se agrega con otra fila, no con otro código. | F2 |
| RF-20 | **Documentación continua**: bitácora diaria, ADR por decisión, respaldos con cada hito. | siempre |

## 5. Requisitos no funcionales (RNF)

- **Rendimiento**: LCP < 2,5 s en 4G medio; JS inicial ≤ 180 KB gz; el 3D carga **diferido** (≤ 250 KB gz extra) y solo si el dispositivo lo soporta. CLS < 0,1.
- **Accesibilidad**: WCAG 2.2 AA; contraste ≥ 4,5:1; foco visible; `prefers-reduced-motion` respetado (el 3D se reemplaza por póster estático); navegación por teclado; gráficas con alternativa tabular.
- **Compatibilidad**: últimas 2 versiones de Safari iOS, Chrome Android, Chrome/Edge/Firefox/Safari escritorio.
- **Resiliencia**: si Apps Script/Sheets no responde, el sitio público sigue funcionando con `content/seed/*.json`.
- **Observabilidad**: toda acción sensible → `Auditoria`. Errores de backend → hoja `Logs`.
- **Mantenibilidad**: cero contenido hardcodeado en componentes; tipos TypeScript para cada tabla; esquema de Sheets definido en un único archivo (`backend/apps-script/Schema.gs`).

## 6. Arquitectura (resumen; detalle en `docs/02_ARQUITECTURA.md`)

```
Navegador (GitHub Pages, estático: Next.js export + R3F/GSAP)
   │  fetch POST text/plain (sin preflight)
   ▼
Apps Script Web App  ──►  Google Sheets (BD)   ──►  Drive (documentos por cliente)
   │  (ejecuta como soporte.aiwis@gmail.com)  ──►  Gmail / Calendar
   ├──►  LLM (Gemini por defecto; proveedor configurable)  [clave en PropertiesService]
   └──►  mindicador.cl, RSS, Trello/Meta/LinkedIn/TikTok (fase 5)
```

GitHub Action: build + deploy a Pages en cada push, por cron (cada 6 h) y por `workflow_dispatch`
(para re-publicar tras editar contenido en Sheets).

## 7. Concepto de diseño — «Hora Azul del Sur»

- **Idea**: el instante en que el lago Panguipulli y el volcán Mocho-Choshuenco se tiñen de azul antes del amanecer. La web entra de noche-azul y **amanece al hacer scroll** (el fondo 3D y la paleta pasan de azul profundo a ámbar). Metáfora: *pasar de la duda a la vida en el sur*.
- **Paleta** (tokens semánticos, modo oscuro por defecto + claro): Lago `#0B2A3A`, Bosque `#0F3D33`, Nieve `#EAF2F0`, Ámbar-alba `#F2A65A` (CTA), Lenga `#B5532E` (acento), Niebla `#9FB6BD` (texto secundario). Verificar contraste de cada par antes de usar.
- **Tipografía**: display **Fraunces** (variable, orgánica), cuerpo **Manrope**, datos/precios **JetBrains Mono** (cifras tabulares). Autoalojadas (`font-display: swap`).
- **3D** (react-three-fiber, procedural, sin assets pesados): terreno low-poly, lago con shader de reflejo, silueta del volcán con nieve, partículas (luciérnagas/polen), parallax por scroll + puntero/giroscopio. Orbe TARS-GB: icosaedro con desplazamiento por ruido, reactivo a voz.
- **Movimiento**: GSAP + ScrollTrigger; 1–2 elementos animados por vista; spring/ease de entrada y salida más corta; todo cancelable.
- **Logo**: monograma «G» = arco de lago + cumbre de volcán; palabra GODBEN en Fraunces + «VIDA EN EL SUR». Variante Pasto Sur (hoja/trazo de pasto). Orbe TARS-GB como marca propia. SVG vectorial, versiones clara/oscura/monocromo.
- Sistema de diseño persistido en `design-system/godben-hub/MASTER.md` (el concepto de este punto prevalece sobre la recomendación genérica del generador).

## 8. Seguridad y privacidad (no negociable; detalle en `docs/05_SEGURIDAD.md`)

1. GitHub Pages es **público**: el repo nunca contiene secretos, datos de clientes ni claves. `.env*` ignorado; `tools/secret_scan.py` corre antes de cada push.
2. Toda autorización se decide **en Apps Script**. Ocultar un botón en el front **no** es seguridad.
3. Contraseñas con **sal + hash**, bloqueo tras intentos fallidos, tokens de sesión aleatorios con expiración, cambio de clave obligatorio.
4. Credencial de prueba `godben/godben` (root): permitida **solo en modo demo**. Mientras esa clave no se cambie, el servidor **no entrega** datos reales de clientes (devuelve datos de ejemplo/enmascarados). Al cambiarla, se activa el modo real.
5. Claves de API: `PropertiesService` (servidor). El panel root las **escribe**, jamás las **lee de vuelta** (solo muestra «configurada ✓ / últimos 4»).
6. Datos personales de clientes en Chile: Ley 19.628 y Ley 21.719 (vigencia por etapas desde dic-2026; **validar con asesor legal**): aviso de privacidad, consentimiento en formularios, mínimo de datos, derecho de acceso/borrado.
7. La hoja de cálculo es privada (solo `soporte.aiwis@gmail.com` y cuentas Workspace autorizadas). Nunca se publica «a la web».

## 9. Fases y entregables (detalle en `docs/07_ROADMAP.md`)

F0 Fundaciones · F1 Sitio público · F2 Backend Sheets/Auth/Formularios · F3 Portal + Admin + Dashboard ·
F4 TARS-GB + Pasto Sur · F5 Conectores + Estudio IA + Mercado · F6 Pulido (Blender, video, dominio godben.cl).

## 10. Criterios de aceptación globales

- [ ] Las 30 URLs originales tienen equivalente (o redirección documentada) y **ningún dato** de `docs/fuentes/` se perdió.
- [ ] Lighthouse móvil ≥ 90 (Rendimiento, Accesibilidad, SEO, Buenas prácticas) en home y una ficha.
- [ ] Probado en 375 px, 768 px, 1024 px y 1440 px + landscape; sin scroll horizontal.
- [ ] Editar un título/precio en Sheets se refleja en el sitio sin tocar código.
- [ ] Un cliente solo ve sus datos; un cliente no puede acceder a vistas root (probado con pruebas negativas).
- [ ] El repo pasa `secret_scan` y no contiene datos reales.
- [ ] Bitácora al día, ADR de cada decisión, respaldo del hito.

## 11. Reglas de trabajo

1. Leer este prompt + bitácora antes de actuar. 2. Respaldar antes de un cambio mayor (`tools/backup.py`).
3. Un cambio = una rama/commit pequeño con mensaje convencional. 4. Verificar en navegador real
(Playwright / agent-browser) en móvil y escritorio antes de dar algo por hecho. 5. Documentar al
terminar (bitácora + ADR). 6. Informar con honestidad: qué está hecho, qué está probado, qué falta.
7. Ante duda de alcance: declarar el supuesto en `docs/09_PENDIENTES.md` y seguir.

## 12. Lo que NO construimos en esta etapa (decidido con Algoritmo AIWIS)

Tienda/pagos/WooCommerce · cobro de membresías (solo un flag de rol) · render de video IA dentro del sitio
(se genera aparte) · trading o ejecución de órdenes bursátiles · app nativa en tiendas (PWA basta) ·
servidor propio / base de datos SQL (Sheets alcanza hasta cientos de miles de filas; migrar si se supera) ·
conectores OAuth de Meta/TikTok/LinkedIn en F1–F4 (requieren revisión de apps; van en F5).
