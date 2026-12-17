# Sugerencias y mejoras sobre lo pedido

Ordenadas por impacto/costo. «Ya incluido» = está en el roadmap; «Proponer» = requiere tu OK.

## Alto impacto, bajo costo
1. **UF → CLP en cada ficha** (indicador diario de mindicador.cl). Seis de las nueve fichas están en UF; el comprador piensa en pesos. *Incluido F1/F5.*
2. **Mapa interactivo** (MapLibre + OpenStreetMap, gratis) con pines por propiedad y zona; hoy las fichas no muestran mapa. *Proponer F1.*
3. **Botón fijo WhatsApp + «Agendar visita»** (Google Calendar desde Apps Script). *Proponer F2.*
4. **Landings SEO por zona** (Panguipulli, Lanco, Malalhue…) con FAQ y schema `RealEstateListing`. *Incluido F1.*
5. **Favoritos/comparador** de propiedades (localStorage, sin login). *Proponer F1.*
6. **Calculadoras**: rentabilidad de «propiedad con 3 arriendos», crédito hipotecario simple. *Proponer F3.*
7. **Respaldo semanal automático** de la hoja a Drive. *Incluido F2.*

## Contenido y confianza (corregir antes de publicar)
- Los **testimonios de «Pasto Sur»** son de jardinería: pertenecen al módulo Pasto Sur. Los 4 testimonios de Godben tienen redacción distinta en la home y en las fichas individuales → decidir cuál es la versión real y **confirmar que son clientes reales** (publicar testimonios inventados es riesgo legal/reputacional).
- **Equipo**: sección con datos de plantilla. Falta el equipo real (al menos Fernando Godoy Benavente, fundador).
- **Cifras de «Nuestra empresa»** (635 casos, 2010 clientes, equipo de 3): inconsistentes entre sí → validar o quitar.
- «Los Ríos y Araucanía» vs. solo Los Ríos: definir cobertura real.
- **Noticias**: 2 de 3 son de otras regiones y citan personas/cifras sin fuente. Sugerencia: reemplazar por contenido propio (guías de compra: derechos de agua, subdivisión, roles, APR, accesos) — mejor SEO y confianza.
- Erratas: «Vivda», «priopiedad», «nuestro parcela», «18PM».
- Precios en CLP y UF mezclados: mostrar siempre ambos (moneda base + conversión).

## Producto
- **Embudo visible**: Prospecto → Contactado → Visita → Negociación → Reservado → Vendido (ya existe en el mock; pasa a datos reales).
- **Carpeta Drive automática por cliente** con subcarpetas (Legal, Planos, Contratos) y permiso de lectura solo para él. *F3.*
- **Notificaciones**: correo al cliente cuando cambia el estado de su operación o hay respuesta en su consulta. *F3.*
- **2FA para root** por código al correo antes de operar con datos reales. *Proponer F3.*
- **Multi-idioma ES/EN** (compradores extranjeros/Santiago). Tabla `Contenido` ya tiene columna `en`. *Proponer F6.*
- **Tour 360° / dron / video**: pieza diferenciadora para compra a distancia. Producir con HyperFrames + material propio. *F6.*
- **Perfil de Google Business** y reseñas verificadas enlazadas. *Fuera del sitio, recomendable.*

## TARS-GB (IA)
- Un agente público **estrecho y seguro** (propiedades, zonas, agendar) vale más que uno que «sabe todo».
- Memoria por cliente solo en portal privado y con consentimiento.
- Modo «reunión»: el agente de Ventas resume la conversación y crea el lead + tarea en Trello.
- Voz: comenzar con «push-to-talk»; el modo manos libres (Gemini Live/WebRTC) después.
- Control de gasto: tope diario/por sesión visible en el panel root.

## Mercado y redes
- Para «mundo bursátil»: lo que mueve la venta de parcelas en Chile es **UF, tasa hipotecaria (TPM), dólar y noticias de Los Ríos/Panguipulli**; empezar por ahí. Bolsa en vivo no aporta al corretaje.
- Instagram/Facebook: la API de Meta exige cuenta Business + app aprobada; mientras tanto, importación manual/CSV de métricas a `Metricas_Redes` para que el dashboard ya funcione.
- Estudio IA: el valor está en **calendario de contenido + guiones + prompts de imagen** con el tono de marca, aprobados por una persona antes de publicar.

## Riesgos que conviene conocer
- Apps Script: ~6 min por ejecución y cuotas diarias; suficiente para esta escala, no para miles de usuarios simultáneos.
- Sheets como BD: sin transacciones reales; se mitiga con `LockService`.
- Cuenta de pruebas: todo corre bajo `soporte.aiwis@gmail.com`; el traspaso a `contacto@godben.cl` implica **redesplegar** el script desde esa cuenta o compartir la hoja (documentado, un día de trabajo).
- GitHub Pages gratuito exige repo **público**: el código será visible (no los datos). Alternativa: plan de pago para Pages privado.

---

## Referencia aportada por el usuario: urbania3d.app/chile (2026-12-17)

Lectura de texto (sin CSS ni visuales; el visor demo es un iframe no leído). Es una landing que vende un
"Showroom Virtual" para desarrolladores (torres y loteos en preventa). **No trata del sur de Chile.** Sirve como
inspiración de funciones, no de diseño. Ideas aplicables a Godben, ordenadas por valor/costo (algoritmo AIWIS):

| # | Idea observada | Aplicación en Godben | Fase | Costo |
|---|---|---|---|---|
| 1 | Estado por lote (libre / reservado / vendido) editable desde el panel | Columna `estado` en `Propiedades`/`Proyectos` (Flor del Lago), editable en Sheets | F2 | Bajo |
| 2 | Filtros por superficie, frente, orientación, precio | Ampliar `PropertyExplorer` (superficie y precio ya; orientación pendiente de datos reales) | F1.5 | Bajo |
| 3 | Ficha descargable en PDF con QR | Botón "Descargar ficha" (print CSS + QR estático) | F3 | Medio |
| 4 | Consulta que viaja con el lote visto | Ya existe `?propiedad=` en contacto; guardar en `Leads.propiedad_id` | F2 | Bajo |
| 5 | Calculadora de financiamiento (pie, cuotas) | Simulador simple en la ficha; solo referencial, con aviso | F3 | Medio |
| 6 | Masterplan del loteo sobre el entorno | Plano SVG/3D de Flor del Lago con lotes clicables (requiere plano real del cliente) | F4 | Alto |
| 7 | Vuelo aéreo / tour 360° | Video dron o tour real aportado por el cliente; no se inventa | F5 | Alto |
| 8 | Chatbot entrenado con datos del proyecto que deriva a un asesor | TARS-GB con contexto desde Sheets | F4 | Medio |
| 9 | Panel de métricas: lotes más vistos, tiempo en pantalla | Eventos agregados en `Metricas` (sin cookies de terceros) | F3 | Medio |
| 10 | Modo día / atardecer / noche | Ya implementado como "amanecer con el scroll" en el hero | F1 ✔ | — |

**Descartado a propósito:** multi-idioma (mercado local), integraciones Zapier/HubSpot/Pipedrive (antes de F5),
"informe de inversión verificado" (riesgo legal sin respaldo), monitoreo de obra en vivo (no aplica a parcelas).
Dependencia real: la mayoría de lo valioso (planos, lotes, coordenadas, dron) requiere **material del cliente**; anotado en `09_PENDIENTES.md`.
