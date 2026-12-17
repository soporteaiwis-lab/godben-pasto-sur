# 11 · PRD — Godben Hub (Documento de requisitos de producto)

**Versión** 1.0 · 2026-12-17 · Dueño: Armin Salazar (AIWIS) · Estado: aprobado para F1–F2.

## 1. Problema y objetivo
Godben vende parcelas y propiedades en la Región de Los Ríos con un sitio WordPress anticuado, sin datos estructurados, sin CRM y sin canal privado de clientes.
**Objetivo (una frase):** convertir godben.cl en una plataforma pública moderna que genere consultas calificadas, administrada desde Google Sheets sin tocar código, con portal privado y agentes de IA.

## 2. Usuarios
| Persona | Necesidad | Canal clave |
|---|---|---|
| Comprador/a de parcela (Santiago, extranjero, local) | Ver ubicación, superficie, precio, confianza | Móvil, WhatsApp |
| Inversionista | Comparar, UF→CLP, rentabilidad referencial | Escritorio |
| Cliente existente | Historial, documentos, consultas privadas | Portal |
| Operador Godben (root/admin) | Editar contenido, ver leads, ventas, métricas, generar piezas con IA | Panel admin |
| Pasto Sur (holding) | Cotizar mantención de parcelas | Landing + formulario |

## 2b. Propuesta de valor ampliada
«Vive tu terreno antes de comprarlo — y compra sin sorpresas». Seis pilares (ver, construir, entender, decidir, vivir, conectar) en `00_PROMPT_MAESTRO_v2.md`; RF-21..RF-40.

## 3. Alcance por versión
- **v1 (F1–F2):** sitio público completo, contenido desde Sheets, formulario → Leads + Gmail, auditoría.
- **v2 (F3):** portal de clientes, admin root, dashboard.
- **v3 (F4):** TARS-GB (chat, voz, agentes), estudio IA, mercado/noticias.
- **v4 (F5–F6):** conectores sociales, masterplan 3D, tour/dron, dominio propio.
Requisitos detallados: RF-01..RF-20 en `00_PROMPT_MAESTRO.md`.

## 4. Métricas de éxito
| Métrica | Línea base | Meta | Instrumento |
|---|---|---|---|
| Consultas/mes (formulario + WhatsApp) | por medir (sitio actual) | +50% a 90 días | `Leads` + clic WhatsApp |
| LCP móvil | por medir | < 2,5 s | Lighthouse |
| Accesibilidad | por medir | ≥ 95 | Lighthouse/axe |
| Tiempo de publicar un cambio de contenido | desarrollador | < 5 min (editar Sheet) | cronómetro |
| Índice AIWIS | 78 (plan) | ≥ 85 | auditoría Modo B |

## 5. Restricciones
GitHub Pages público (sin secretos, ADR-011 modo demo); presupuesto $0 en infra; Ley 19.628/21.719; mantenible por una persona.

## 6. Riesgos
| Riesgo | Prob. | Impacto | Mitigación |
|---|---|---|---|
| Datos del cliente no llegan (planos, coordenadas) | Alta | Alto | Placeholders `PENDIENTE` visibles; G3/G6 condicionados |
| Cuotas Apps Script / latencia | Media | Medio | Caché + build programado cada 6 h con seed fallback |
| WebGL ausente en gama baja | Media | Medio | Tiers + póster SVG |
| Credenciales por defecto expuestas | Alta | Crítico | Modo demo hasta cambiar `godben/godben` |
| Testimonios/noticias sin verificar | Alta | Medio | Marcados `verificado:false`; no se publican como reales |

## 7. Fuera de alcance
Tienda/pagos, facturación de membresías, render de video en el sitio, trading, app nativa, servidor SQL.
