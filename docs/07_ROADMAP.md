# Roadmap por fases

Estado: ☐ pendiente · ◐ en curso · ☑ hecho. Cada fase termina con **respaldo + bitácora + demo verificable**.

## F0 — Fundaciones ◐ (2026-12-17)
☑ Extracción completa de godben.cl (30 URLs) · ☑ respaldo previo del repo · ☑ sistema de diseño base ·
☑ prompt maestro, AIWIS, arquitectura, árbol, modelo de datos, seguridad, metodología ·
☐ tools (backup, secret_scan, new_log) · ☐ seed JSON del contenido · ☐ repo GitHub + Pages (vacío)
**Salida:** repo ordenado y documentado; `npm run build` verde.

## F1 — Sitio público (el «wow» + paridad de contenido)
☐ Tokens de diseño + tipografías autoalojadas + logo SVG · ☐ Header/MobileDock/Footer ·
☐ Home con hero 3D «Hora Azul» (tiers + póster) · ☐ Propiedades (filtros, tarjetas, ficha, UF→CLP) ·
☐ Servicios · Nuestra empresa · Noticias · Contacto · FAQ/zonas SEO · ☐ PWA · ☐ SEO técnico ·
☐ Deploy a GitHub Pages · ☐ pruebas 375/768/1024/1440
**Salida:** sitio público en `*.github.io` con los 30 contenidos migrados. Lighthouse móvil ≥90.

## F2 — Backend Sheets + Auth + Formularios
☐ `Schema.gs`/`setup()` crea la hoja con todas las tablas · ☐ `Seed.gs` precarga contenido ·
☐ Router + `public.*` · ☐ `Auth.gs` + modo demo · ☐ `public.lead` → Leads + Gmail + Auditoría ·
☐ Front lee contenido desde Sheets (seed como respaldo) · ☐ Action de rebuild
**Salida:** caso práctico pasos 1, 2, 5 del documento AIWIS.

## F3 — Portal cliente + Admin root + Dashboard
☐ Login/portal (operaciones, consultas con hilo, documentos) · ☐ Admin: usuarios, tablas CRUD, contenido,
config · ☐ Campo de claves API (root, escritura-sólo) · ☐ Dashboard y gráficas (embudo, ventas, propiedades) ·
☐ Pruebas negativas de permisos
**Salida:** caso práctico completo (pasos 1–5).

## F4 — TARS-GB + Pasto Sur
☐ Orbe 3D + chat + voz (STT/TTS) · ☐ Agentes desde `Agentes` · ☐ Agente público (límites) y privados ·
☐ Módulo Pasto Sur (servicios, agenda, maquinaria) con datos de Sheets · ☐ Enlaces cruzados del holding
**Salida:** TARS-GB responde por texto y voz; Pasto Sur operativo.

## F5 — Conectores, Estudio IA y Mercado
☐ Mercado: UF/USD/IPC/TPM + RSS · ☐ Trello (API key) · ☐ Meta/LinkedIn/TikTok (según aprobación de apps) ·
☐ `Metricas_Redes` · ☐ Estudio IA: briefs/guiones/carruseles/folletos → Drive · ☐ Triggers de auditoría
**Salida:** panel con métricas reales y sugerencias del agente Mercado.

## F6 — Pulido y salida a producción
☐ Modelo(s) GLB con Blender (≤2 MB) · ☐ Video promo con HyperFrames · ☐ Auditoría Lighthouse/a11y ·
☐ Dominio `godben.cl` (corte DNS decidido por el dueño) · ☐ Cambio de clave root + modo real · ☐ Revisión legal de privacidad

## Dependencias externas (no las controlo yo)
- Aprobación de apps de Meta/TikTok/LinkedIn (semanas).
- Alias «enviar como» `contacto@godben.cl` en Gmail o ejecutar el script desde la cuenta Workspace.
- DNS de `godben.cl` (corte a Pages).
- Contenido/fotos finales y datos faltantes (ver `09_PENDIENTES.md`).
