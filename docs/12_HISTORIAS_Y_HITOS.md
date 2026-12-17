# 12 · Marco de pasos, historias de usuario e hitos

## Marco de trabajo (cada fase, siempre en este orden)
`1 Cuestionar (AIWIS) → 2 Definir (historia + criterios) → 3 Diseñar (DESIGN/ADR) → 4 Construir (rama corta) → 5 Verificar (navegador real + scan) → 6 Publicar (CI) → 7 Medir y registrar (bitácora + backup)`

**Definition of Ready:** historia con dueño, criterio medible, dato de entrada disponible o marcado PENDIENTE.
**Definition of Done:** compila; `secret_scan` 0 graves; probada en 375/768/1024/1440; sin errores de consola; bitácora y pendientes actualizados; respaldo hecho; sin datos inventados.

## Historias de usuario (formato: Como… quiero… para… · Criterio de aceptación)
| ID | Historia | Criterio de aceptación | Hito |
|---|---|---|---|
| HU-01 | Como visitante móvil quiero ver parcelas con precio y ubicación para decidir si consulto | Lista filtrable; precio en UF y CLP referencial; sin desborde a 375 px | H1 ✔ |
| HU-02 | Como visitante quiero una ficha completa con galería y contacto directo | Ficha con JSON-LD, galería, botón WhatsApp con la propiedad pre-escrita | H1 ✔ |
| HU-03 | Como visitante quiero dejar mis datos y recibir respuesta | Formulario valida; con backend crea Lead y envía correo; sin backend no simula envío | H1 ✔ / H2 |
| HU-04 | Como operador quiero editar textos y propiedades en Sheets sin tocar código | Cambio en Sheet visible en el sitio ≤ 6 h (o botón «reconstruir») | H2 |
| HU-05 | Como operador quiero ver leads y su origen | Tabla `Leads` con propiedad, fecha, estado; notificación Gmail | H2 |
| HU-06 | Como cliente quiero entrar con usuario y clave para ver mi historial | Login servidor; sesión con expiración; solo mis datos | H3 |
| HU-07 | Como root quiero un panel con métricas y ventas | Gráficos de ventas, leads, redes; datos DEMO rotulados hasta ser reales | H3 |
| HU-08 | Como root quiero guardar la API key sin que otros la vean | Campo write-only; nunca se devuelve al navegador | H3 |
| HU-09 | Como visitante quiero preguntar a TARS-GB por voz o texto | Responde con datos del Sheet; deriva a asesor si hay intención de compra | H4 |
| HU-10 | Como root quiero que la IA genere reels/carruseles/folletos | Plantillas + salida descargable; costo estimado antes de ejecutar | H4 |
| HU-11 | Como comprador quiero ver los lotes de un proyecto en 3D con su estado | Masterplan con lotes clicables y estado desde Sheets | H5 (requiere plano) |
| HU-12 | Como cliente de Pasto Sur quiero cotizar mantención | Formulario por servicio; registro en `Pasto_Servicios` | H4 |
| HU-13 | Como root quiero auditoría de Drive, correos y agentes | Triggers escriben en `Auditoria`; alertas por correo | H3 |
| HU-15 | Como comprador quiero colocar una casa, piscina, estacionamiento y cerca en un terreno vacío desde mi teléfono | Constructor 3D: agregar/mover/girar/borrar objetos con el dedo, sin errores a 375 px | H1.6 |
| HU-16 | Como comprador quiero cambiar color, pisos y momento del día/lluvia | Controles visibles; captura PNG descargable | H1.6 |
| HU-17 | Como comprador quiero generar una imagen realista de mi diseño | Botón IA con estimación de costo/cuota y rótulo «ilustrativa» | H4 |
| HU-18 | Como comprador quiero verlo en mi terreno con AR | Exporta GLB/USDZ y abre AR en Android/iOS | H5 |
| HU-19 | Como comprador quiero recorrer el terreno en 360 | Visor con giroscopio y puntos de acceso; material real del cliente | H3 |
| HU-20 | Como comprador quiero un informe del terreno (clima, agua, distancias, aptitud) | Datos con fuente y fecha; sin coordenadas → «pendiente»; aviso en riesgo de agua | H3 |
| HU-21 | Como comprador quiero sugerencias de proyecto y de jardín según el terreno | TARS-GB responde con datos del informe, sin precios inventados | H4 |
| HU-22 | Como comprador quiero guardar y compartir mi diseño | Guardado en portal / enlace con QR; consulta a Godben con el diseño | H3 |
| HU-23 | Como persona con una necesidad de salud o creencia quiero usar el diseñador en modo privado | Modo Privado por defecto; 0 escrituras en almacenamiento y 0 peticiones con datos personales (prueba automática) | H1.6 |
| HU-24 | Como cliente quiero ver y borrar lo que Godben guarda de mí | Panel de derechos ARCO desde el portal | H3 |
| HU-25 | Como padre/madre quiero indicar mi familia sin dar datos de mis hijos | Solo rangos de edad, sin nombres ni fotos | H1.6 |
| HU-14 | Como visitante con discapacidad quiero navegar con teclado y lector | WCAG AA; foco visible; reduced-motion | H1 ✔ (verificar H6) |

## Hitos
| Hito | Entregable | Estado |
|---|---|---|
| H0 | Documentación maestra, datos semilla, respaldos | ✔ 2026-12-17 |
| H1 | Sitio público estático con hero 3D | ✔ (afinando gráficos) |
| H1.5 | Gráficos de gama alta (bosque, nubes, bloom, sol) + estructura de proyecto | en curso |
| H1.6 | MVP **Taller del Sueño** (constructor 3D) en `/taller` + guía `/compra-sin-sorpresas` | ✔ 2026-12-17 |
| H2 | Backend Apps Script + Sheets + leads + contenido hidratado + Pages en vivo | código listo y desplegado; **falta autorización de la propietaria** y scope `workflow` |
| H3 | Portal, admin root, dashboard, triggers | — |
| H4 | TARS-GB, voz, estudio IA, Pasto Sur módulo, mercado | — |
| H5 | Conectores sociales, masterplan 3D, tour/dron | — |
| H6 | Dominio propio, endurecimiento, cambio de clave root, auditoría AIWIS final | — |
