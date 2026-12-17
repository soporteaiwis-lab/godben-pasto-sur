## Algoritmo AIWIS — Godben Hub · Modo Diseño

**Objetivo real:** que Godben y Pasto Sur capten y gestionen clientes desde un solo sitio-plataforma,
con contenido editable en una hoja de cálculo, sin depender de un programador para cambiar un título.

### 01 Cuestionar
Dueño de todos los requisitos: Armin Salazar (AIWIS), mensaje del 2026-12-17.

| Requisito pedido | Problema real detrás | Origen | Métrica | Veredicto |
|---|---|---|---|---|
| Clonar el sitio completo | No perder contenido ni SEO al migrar | Negocio | 30/30 URLs con equivalente | **Conservar** |
| 3D, gráficas modernas, animaciones | Diferenciarse; recordación de marca | Negocio | Tiempo en sitio, CTR a contacto | **Conservar, con presupuesto de rendimiento** |
| Responsivo iOS/Android/escritorio | El tráfico de parcelas es mayoritariamente móvil | Negocio | Lighthouse móvil ≥90 | **Conservar** |
| Google Sheets + Apps Script como BD | Editar sin código; costo cero; cuenta Workspace existente | Negocio | Cambio de título sin deploy | **Conservar** |
| Usuarios/clave por cliente, historial privado | Confidencialidad y fidelización | Negocio + normativo | Cliente ve solo lo suyo | **Conservar (auth en servidor)** |
| Root `godben/godben` | Pruebas rápidas | Preferencia | — | **Conservar solo como credencial de DEMO** (ver §Seguridad) |
| Enlazar Pasto Sur | Holding: derivar clientes entre empresas | Negocio | Leads cruzados | **Conservar** |
| Orbe TARS-GB multi-agente + voz | Atención 24/7 y asistente interno | Negocio | Consultas resueltas / leads | **Conservar** |
| Claves API en `.env` **y** en campo root | Doble canal por comodidad | Preferencia | — | **Simplificar**: `.env` solo local; producción = campo root → servidor |
| Dashboard y métricas | Decidir con datos | Negocio | Panel usado semanalmente | **Conservar (mínimo viable)** |
| Sincronizar IG, FB, TikTok, Trello, LinkedIn | Ver todo en un lugar | Preferencia | — | **Diferir a F5** (OAuth + revisión de apps); F2 deja la tabla lista |
| Crear reels/videos/imágenes con IA + membresía | Producir contenido sin agencia | Idea de producto | Piezas publicadas/mes | **Reducir**: guiones, textos, prompts y briefs; sin render ni cobro de membresía |
| Mundo bursátil y noticias | Contexto de mercado (UF, tasas) | Idea | — | **Reducir** a indicadores de Chile + RSS; sin bolsa en vivo |
| Auditar Drive/correos/agentes con triggers | Trazabilidad | Negocio + control | Eventos en `Auditoria` | **Conservar** |
| Todo escalable, modificable, por cliente | Reusar para otros clientes AIWIS | Estrategia AIWIS | 2.º cliente en <1 día | **Conservar** (`empresa_id` + `Config`) |

### 02 Eliminar
Pasos/artefactos: **~38 → ~14 (−63 %)**

Eliminados (y por qué):
- WooCommerce, PayPal, «Mi Cuenta» de tienda: no hay tienda.
- Archivos en inglés (`/service/`, `/testimonial/`, `/project/`): duplican las páginas reales.
- Página `/servicios/` vacía: su contenido es la sección Servicios.
- Equipo ficticio «Mead Eldridge – Landscaper» y latín de plantilla.
- Testimonios de «Pasto Sur» mezclados con los de Godben → se **reubican** en el módulo Pasto Sur.
- 2 noticias de otras regiones con citas/cifras sin fuente → se mueven a «Mercado» como lectura externa **o** se retiran (decide el dueño; ver `09_PENDIENTES`).
- `/api/chat` de Next y servicios mock (`trelloService`, `gmailService`…): no hay servidor en Pages; se reemplazan por Apps Script.
- Páginas mock `finanzas`, `cerebro-ia` con datos inventados: se rehacen sobre datos reales.
- 3 plantillas de servicio con el mismo texto → 1 componente + filas en `Servicios`.
- Tablas separadas «Ventas», «Compras», «Consultas de compra» → **una** tabla `Operaciones` con `tipo`.
- Membresías con cobro, render de video en el sitio, app nativa, SQL propio (ver «No construimos»).

Reversión esperada (~10 %): Pasto Sur podría necesitar tabla de clientes propia; el dueño podría querer la sección «Equipo» real; `Testimonios` con fotos reales.

### 03 Simplificar
Diseño mínimo: sitio estático (Next export) + **un solo endpoint** de Apps Script con acciones
(`public.*`, `auth.*`, `client.*`, `admin.*`, `ai.*`) + **una hoja** con tablas por dominio.

Caso práctico a validar de punta a punta (F2/F3):
1. Visitante abre una ficha en el móvil → ve precio en CLP **y** UF convertida.
2. Envía formulario → fila en `Leads`, correo a `contacto@…`, registro en `Auditoria`.
3. Admin convierte el lead en `Clientes`, crea `Usuarios` (usuario+clave temporal, `debe_cambiar=1`).
4. Cliente inicia sesión → ve **solo** su `Operaciones`, `Consultas` y `Documentos`; intenta `admin.*` → 403.
5. Admin cambia el título de la ficha en la hoja → el sitio lo muestra sin deploy.

### 04 Acelerar
Tiempo de ciclo objetivo: **cambiar un texto publicado: ≈1 día (WordPress+programador) → <2 min (celda en Sheets)**;
**lead → primera respuesta: horas/días → <5 min (TARS-GB + aviso)**.
Instrumento: columna `ts` de `Leads` vs. primer `Mensajes` de respuesta; entrada de `Auditoria` en cambios de `Contenido`.
Mayor espera detectada: dependencia de un tercero (agencia/programador) para cada cambio de contenido.

### 05 Automatizar
Se automatiza en v1: lectura de contenido desde Sheets, alta de leads + correo, auditoría por triggers,
indicadores UF/dólar diarios, respaldo semanal de la hoja a Drive.
Queda manual a propósito: creación de usuarios clientes (el admin los asigna), publicación de propiedades,
aprobación de contenido generado por IA, cambio de contraseña root.
Checklist previo: estable [x] (contenido existente) · determinista [x] · medible [x] · observable [x] (`Auditoria`/`Logs`) · reversible [x] (seed local + respaldos)

### Lo que NO vamos a construir
- Tienda, pagos online, cobro de membresías.
- Render de video/imagen IA dentro del sitio; solo briefs, guiones y prompts (video se produce con HyperFrames/otras herramientas aparte).
- Trading u órdenes bursátiles.
- Conectores Meta/TikTok/LinkedIn antes de F5.
- Base SQL/servidor propio.
- App nativa de tienda (PWA instalable).
- Datos de clientes reales en el repo o en el front.

**Índice AIWIS (diseño, estimado previo a construir): 78/100 — sano con grasa.** Subirá a ≥80 al cerrar
F2 con el caso práctico recorrido y medido.
