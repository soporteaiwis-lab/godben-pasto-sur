# 14 · Taller del Sueño + Informe del Terreno (producto estrella)

**Idea (pedido del usuario, 2026-12-17):** que el cliente, desde su teléfono, tome un terreno vacío y construya su sueño —casa, estacionamiento, piscina, casa del árbol, cerca, quincho, jardín—, la pinte, le agregue un segundo piso, la vea de día, de noche, con lluvia, en distintas ubicaciones y con los años; que vea el interior y el exterior desde las ventanas; que reciba sugerencias de qué construir y cómo darle vida con naturaleza; y que además entienda el terreno: clima, riesgo de inundación, mejor zona para cada uso, seguridad, accesos, distancias a servicios y vecindario.

## 1. Cuestionamiento AIWIS (pasos 01–02)
| Idea | Problema real | Veredicto |
|---|---|---|
| Constructor 3D en el teléfono | El cliente no «ve» la vida en una parcela vacía → decide tarde | **Construir** (núcleo, costo $0 en el cliente) |
| Imágenes «fotorrealistas» con IA | Compartir y emocionar | **Construir como capa opcional** sobre la captura 3D (costo por imagen; cuota y clave root) |
| Realidad aumentada | Verlo en el terreno real | **Construir en 2 etapas**: modelo-viewer (AR en Android/iOS con GLB/USDZ) antes de WebXR propio |
| Interior y decoración | Emoción y venta | Etapa posterior: vistas interiores por plantillas, no un CAD |
| Envejecimiento a N años | Visualizar crecimiento de árboles/obra | **Simple**: deslizador de años que escala vegetación y patina materiales |
| Clima / inundación / aptitud | Decidir con información | **Informe del Terreno** con datos abiertos; *siempre rotulado referencial* |
| Seguridad, vecinos, «incluso pueden tener vecinos» | Confianza | Solo con datos reales (OSM, catastro, visita); si no, PENDIENTE |
| Edición CAD completa / BIM / cotización de obra | Fuera de alcance | **No construir** (la cotización se deriva a un profesional) |

## 2. Módulos
| ID | Módulo | Qué hace | Datos / tecnología | Costo |
|---|---|---|---|---|
| T1 | **Constructor 3D** | Parcela sobre terreno real, objetos (casa 1–2 pisos, piscina, estacionamiento, quincho, casa del árbol, cerca, árboles, huerta), mover/girar/escalar con el dedo, pintura y materiales, día/atardecer/noche, lluvia, años | R3F, instancing, estado en URL/`localStorage`, exportar PNG | $0 |
| T2 | **Vistas** | Cámara orbital, vista aérea, a pie (altura de ojos) y «desde la ventana» | cámara + volumen interior simple | $0 |
| T3 | **IA de imagen** | «Hacerlo fotorrealista»: envía la captura 3D + estilo a un modelo de imagen y devuelve variantes | Apps Script → API de imagen; clave write-only (ADR-008); cuota por visitante | por imagen |
| T4 | **AR en teléfono** | Ver la casa a escala en el terreno real | `<model-viewer>`: exporta GLB (Android Scene Viewer / iOS Quick Look USDZ); WebXR directo solo Android | $0 |
| T5 | **Recorridos 360** | Panoramas equirrectangulares por proyecto/sector, puntos de acceso entre panoramas y hotspots | visor three (esfera invertida) con giroscopio; fotos 360 aportadas por el cliente | $0 + material |
| T6 | **Informe del Terreno** | Ficha inteligente por coordenada | ver §3 | $0 (APIs abiertas) |
| T7 | **Asesor de diseño** (TARS-GB) | Sugiere proyecto según terreno, presupuesto y familia; ideas de jardín, naturaleza, remodelación | LLM con datos del informe; sin precios inventados | por consulta |
| T8 | **Guardar y compartir** | Diseño en el portal del cliente; enlace/QR; consulta a Godben con el diseño adjunto | Leads + Drive | $0 |

## 3. Informe del Terreno — fuentes y honestidad
Requiere **coordenadas reales** de cada propiedad (hoy `null`, PENDIENTE).
| Dato | Fuente abierta propuesta | Fiabilidad / nota |
|---|---|---|
| Clima histórico y pronóstico, lluvia, viento, heladas | Open-Meteo (Archive + Forecast, CORS) | Alta (modelo); no es estación local |
| Elevación y pendiente | Open-Meteo Elevation / SRTM | Media (30 m); la parcela puede variar |
| Distancia y **tiempo** a ciudades, colegios, supermercados, salud, bomberos | OpenStreetMap Overpass + OSRM/Valhalla | Depende de la cobertura de OSM en zona rural; declarar |
| Cursos de agua cercanos + elevación relativa → **indicador de riesgo de anegamiento** | OSM waterways + DEM | **Heurístico, no oficial.** Mostrar siempre: «consulte mapas de SENAPRED/DGA y un profesional» |
| Suelo (textura, pH) | SoilGrids (ISRIC) | Media; orienta jardín/huerta |
| Vegetación y árboles | Sentinel/Copernicus (NDVI) / observación en terreno | Media |
| Uso de suelo, roles, vecinos, servidumbres | Catastro / CBR / plan regulador | **No automatizable**: se carga a mano en Sheets (`estado_dato`) |
| Seguridad (cercos, accesos, ruta, cámaras) | Datos del loteo + recomendaciones genéricas | Recomendaciones, no estadística delictual |
| Vehículos recomendados (camino ripio vs pavimento, invierno) | Reglas simples: tipo de ruta + pendiente + lluvia | Orientativo |
| Conectividad (fibra/4G/5G) y transporte | Mapas públicos de cobertura / declaración del cliente | Marcar PENDIENTE |

**Zonificación de la parcela (T6):** sobre el DEM se calcula pendiente y posición relativa → sugerencias «mejor zona para casa / estacionamiento / quincho / huerta / piscina / acceso» con la regla: casa en pendiente suave y alejada de cauces; piscina y quincho cerca de la casa y orientados al norte (hemisferio sur: el sol está al norte); acceso por el borde del camino; huerta en suelo plano y soleado. Todo se presenta como **sugerencia visual**, no como diseño profesional.

## 4. Datos y hojas nuevas (`docs/04`)
`Catalogo_Objetos3D` (id, categoría, glb/params, precio referencial opcional), `Disenos` (cliente, parcela, JSON del diseño, miniatura), `Panoramas360` (proyecto, sector, imagen, yaw inicial, hotspots), `Informe_Terreno` (propiedad, lat/lng, métricas, fuente, fecha, `estado_dato`), `Cuotas_IA` (visitante/cliente, usos).

## 5. Fases
| Fase | Entregable |
|---|---|
| F1.6 | **MVP Constructor 3D** (T1+T2 parcial) en `/taller`, sin IA ni datos externos |
| F3 | T5 Recorridos 360 (con material real), T8 guardar en portal, T6 clima + distancias básicas |
| F4 | T3 IA de imagen + T7 Asesor TARS-GB |
| F5 | T4 AR con GLB/USDZ, interior y decoración, envejecimiento, informe completo |

## 6. Riesgos y reglas
- Sin coordenadas reales no hay informe: mostrar «Pendiente de ubicación exacta», nunca una cifra inventada.
- Riesgo de inundación: **siempre** advertencia y enlace a fuentes oficiales; no es un peritaje.
- Imágenes IA: marcar «Imagen ilustrativa generada por IA»; no usarlas como foto real de una propiedad.
- Rendimiento móvil: ≤ 150 draw calls, instancing, DPR ≤ 1.5, pausa fuera de pantalla.
- Privacidad: los diseños del cliente son datos personales (portal); sin cuenta se guardan solo en el dispositivo.
