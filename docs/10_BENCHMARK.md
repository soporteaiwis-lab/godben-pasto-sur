# 10 · Benchmark del rubro (2026-12-17)

Fuentes leídas (texto, sin visuales): `puertorioblanco.cl` (loteo en Puerto Varas), `urbania3d.app/chile` (showroom virtual para desarrolladores) y el artículo de Teamhost «Los 10 mejores portales inmobiliarios internacionales» (2023, fuente secundaria de marketing). Las inferencias están marcadas.

## Lo que hacen bien (observado)
| Referente | Patrón observado | Lección para Godben |
|---|---|---|
| Puerto Río Blanco | Precio «desde X UF» en el título SEO; masterplan por sector; recorrido 360 por sector; tabla de disponibilidad; WhatsApp flotante; horario de visitas con confirmación; crédito directo «sujeto a evaluación» | Mostrar «desde UF» + disponibilidad en **datos** (no imagen) + visita agendada. Su tabla y masterplan son **imágenes**: ahí hay ventaja (HTML/3D real, indexable y accesible). |
| Urbania 3D | Showroom por proyecto: lotes por estado, filtros (superficie, frente, orientación, precio), ficha PDF con QR, consulta ligada al lote, calculadora de financiamiento, chatbot, métricas por lote, modo día/noche | Modelo de datos por lote con estado; ficha PDF; consulta con contexto; métricas. |
| Rightmove / Zoopla / Idealista / Zillow / Realtor | Filtros ricos, vista **mapa + lista**, mapa con contexto (transporte, colegios), alertas por correo, app móvil, chat | Mapa + lista con capas (ruta, lago, servicios), alertas (F4), chat TARS-GB. |
| Sotheby's / Christie's / Forbes GP / Luxury Estate | Marca editorial, fotografía de alto nivel, buscador de lujo, consejos para extranjeros | Dirección de arte sobria; contenido editorial (zona, estilo de vida). |

**Brecha del mercado local (inferencia):** los loteos del sur publican planos como imagen y tablas estáticas. Un **masterplan 3D interactivo, indexable y con estado en vivo desde Sheets** es el diferenciador defendible.

## Ideas de gama alta — evaluadas con Algoritmo AIWIS
| # | Idea | Valor | Costo | Decisión |
|---|---|---|---|---|
| G1 | Hero 3D cinematográfico «Hora Azul del Sur»: terreno suavizado, bosque instanciado, volcán con brasas, sol físico, nubes, lago con reflejo, bloom | Alto (marca) | Medio | **Ahora** |
| G2 | Cursor/scroll con cámara en trayecto (dolly) y amanecer | Alto | Bajo | **Ahora** (ya, se refina) |
| G3 | Masterplan 3D de lotes clicables con estado (libre/reservado/vendido) desde Sheets | Muy alto | Alto | F4; **requiere plano real** |
| G4 | Mapa + lista con capas (MapLibre + tiles abiertos) | Alto | Medio | F3 |
| G5 | Ficha PDF + QR; calculadora de pie/cuotas referencial | Medio | Medio | F3 |
| G6 | Tour 360 / vuelo dron del terreno | Muy alto | Medio (material) | F5; **requiere material real** |
| G7 | «Gemelo» GLB de parcela tipo (Blender MCP → glTF Draco) | Alto | Medio | F5 |
| G8 | Scroll-video de cinemática (HyperFrames) para redes y hero alterno | Medio | Medio | F5 |
| G9 | Alertas por correo según filtros guardados | Medio | Medio | F4 (Apps Script + Gmail) |
| G10 | Buscador por voz / TARS-GB orbe 3D | Alto | Medio | F4 |
| G11 | **Taller del Sueño**: constructor 3D + IA + AR + informe del terreno | Diferenciador | Alto (por módulos) | **MVP ahora** → `14_TALLER_DEL_SUENO.md` |
| — | Multi-idioma, trading | Bajo ahora | Alto | **Descartado** |

## Principio rector
Nada de datos inventados: planos, coordenadas, estados de lote y fotos 360 salen del cliente. Mientras tanto la maqueta 3D es **ambiental** (ilustrativa, no a escala) y se rotula así.
