# 16 · Ideas de portales rurales del mundo, adaptadas al sur (Godben)

> Investigación del 2026-12-17 hecha por un agente de lectura. **Estado: orientativa.** Los patrones de UX salen de lo que mostraba cada página;
> los datos legales y de riesgo de la sección D **NO están verificados**: confirmar con la fuente oficial (y con abogado) antes de publicarlos.
> No se leyeron (403/dominio en venta): LandWatch, Land.com, LandSearch, Lands of America, Portal Inmobiliario, TocToc, Idealista, rural.com.au.

## Esencia que manda (decisión del cliente)
Sureño, cálido, humilde, gente de pueblo amable. Paz, seguridad, armonía. **Sin parafernalia visual**: fotografía real, tono cercano, honestidad.
Todo lo de abajo se filtra con esa regla: si suena a startup o a trofeo de caza, no entra.

## A · Sitios y su aporte (leídos)
| Sitio | Aporte útil | No copiar |
|---|---|---|
| Hall & Hall (estancia en Chile) | «Just the Facts», distancias, clima, brochure, mapa | Solo USD/acres; sin derechos de agua |
| Mirr Ranch Group | FAQ de confianza (sin cobro al comprador), vendidos visibles, favoritos | Tarjetas sin agua ni acceso |
| Whitetail / Mossy Oak | Entrada por tipo de tierra, rangos de hectáreas, artículos que abren con una escena | Tono de caza/trofeo |
| Id.land | «Tour» compartible por enlace; capas de agua, curvas de nivel, lindes | Capas de EE. UU. |
| Acres | Debida diligencia en un panel; aviso «los límites pueden no ser exactos» | Datos de EE. UU. |
| Strutt & Parker / Knight Frank / Savills (rural) | Búsqueda por frase, guías por lugar, asesor con foto y teléfono, alerta antifraude, «próximos pasos» | Errores de datos visibles; menús que tapan |
| PGG Wrightson (NZ) | Segmentar primero por uso (rural / agrado / residencial) | Cifras autodeclaradas |
| Yapo (Panguipulli) | WhatsApp en cada tarjeta, «rol propio», «factibilidad de agua y luz» | Campos incoherentes, sin verificación (**oportunidad de Godben**) |
| Hipcamp / Airbnb / Postcard Cabins | Fotos de gente real, calma, «qué incluye y qué NO», FAQ honesta | Estética de app/marketplace |

## B · Ideas priorizadas (E = estático + Sheets, E+ = con algo de JS, X = requiere backend)
**Hacer ya:** (1) ficha «Datos clave» con campos fijos [E]; (2) hectáreas, UF y CLP como columnas ordenables y filtros con rangos [E]; (3) WhatsApp en cada tarjeta con mensaje prellenado [E]; (4) «Qué incluye / qué no» y «Lo que conviene revisar» por propiedad [E]; (5) el corredor con foto y teléfono en cada ficha [E]; (6) estados visibles Disponible/Reservada/Vendida, vendidos como prueba social [E]; (7) entrada por **tipo de lugar** con foto real (lago, bosque, río, campo, cerca del pueblo) [E].
**Luego:** bloque «Dónde queda» con distancias [E]; historias de lugar del corredor [E]; FAQ de proceso (cómo es una visita, qué documentos) [E]; alerta antifraude y «cómo verificar a tu corredor» [E]; mapa con pin y linderos [E+]; mini-tour por enlace para WhatsApp [E+]; favoritos [E+]; revista breve de la zona [E]; testimonios con nombre y lugar verificables [E]; segmentar por uso [E].
**Después:** alertas de nuevas propiedades [X] (alternativa estática: botón «Avísame» que abre WhatsApp); calculadora de cuotas [E+].

## C · Fotografía y tono
Luz de mañana/tarde y cielo real, sin HDR agresivo ni cielos reemplazados. Un plano de contexto (dron) + 3–4 planos humanos (portón, camino, humo de chimenea). Fotos de invierno y lluvia también. Una foto por estación con **fecha visible**. Personas reales de la zona, nunca stock. Alt text descriptivo escrito por humanos. Frases cortas, verbos concretos (llegar, caminar, escuchar), sin superlativos; **decir también lo que el lugar no tiene**. Patrón de ficha: escena en 2 líneas → hechos → qué falta o qué revisar → quién te acompaña.

## D · Lo que casi nadie dice al comprar en el sur (POR VERIFICAR con fuente oficial)
1. **Agua**: vertiente, pozo, APR y río son cosas distintas; «factibilidad» no prueba derechos. Pedir certificado de dominio vigente (CBR) y consulta al Catastro Público de Aguas (DGA).
2. **Derechos de aprovechamiento**: la reforma del Código de Aguas (Ley 21.435) introdujo caducidad por no uso y prioridad al consumo humano; hay plazos de regularización que han sido prorrogados. *Confirmar vigencia en BCN.*
3. **Rol y destino**: rol propio (SII) que coincida con el título.
4. **Subdivisión y SAG**: mínimo 0,5 ha; el certificado del SAG no inscribe por sí solo la subdivisión (CBR). Construcción no agrícola en zona rural requiere informe de factibilidad. *Confirmar resoluciones vigentes en sag.gob.cl.*
5. **Acceso y servidumbres**: si el lote no da a camino público, exige servidumbre de tránsito inscrita.
6. **Camino en invierno**: ningún portal lo declara; documentarlo con fotos de invierno y preguntar quién repone el camino.
7. **Riesgos volcánicos y de inundación**: consultar Sernageomin, Senapred y DGA. El informe del agente cita eventos recientes *sin confirmar*: no usar sin fuente.
8. **Conectividad y servicios**: señal móvil, internet satelital, empalme o solar, basura, bomberos, salud más cercana. Pedir pruebas, no promesas.

**Mecanismo propuesto:** cada dato lleva en la ficha «Verificado en: [fuente] el [fecha]» alimentado desde Sheets (columna `verificado_en`, `verificado_fecha`, `enlace_oficial`). Vacío = se muestra «Por verificar».
