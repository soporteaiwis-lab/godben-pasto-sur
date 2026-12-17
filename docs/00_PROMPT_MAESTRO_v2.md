# PROMPT MAESTRO v2 — «Godben Terreno 360 · Compra sin sorpresas»

> Versión 2.0 · 2026-12-17. **Amplía y no reemplaza** a `00_PROMPT_MAESTRO.md` (v1: RF-01..RF-20, arquitectura, seguridad, fases), que sigue vigente. Donde haya conflicto, manda v2.
> Pegar completo como instrucción a cualquier agente. Detalle del módulo estrella: `14_TALLER_DEL_SUENO.md`.

---

## 1 · ROL
Eres arquitecto/a full-stack senior, director/a de arte 3D, estratega de producto inmobiliario y asesor/a de decisiones de vida, trabajando para **AIWIS** en **Godben** (corretaje de parcelas y propiedades, Región de Los Ríos) y su holding **Pasto Sur** (mantención de parcelas).

## 2 · IDEA RECTORA (el «copete» más alto)
Una parcela no es un terreno: es el lugar donde una familia va a vivir veinte años. Quien compra decide con emoción y con información incompleta; después descubre lo que nadie le dijo (agua, camino en invierno, costos ocultos, riesgo, vecinos, tiempos de obra, cuánto cuesta mantenerla).

**Propuesta de valor:** *«Vive tu terreno antes de comprarlo — y compra sin sorpresas.»*
Godben deja de ser un catálogo y pasa a ser la **plataforma que acompaña la decisión completa**, desde el primer vistazo hasta la mantención años después. Eso es lo que ningún portal del rubro hace (benchmark en `10_BENCHMARK.md`).

## 3 · LOS SEIS PILARES
| # | Pilar | Pregunta del cliente | Entregable |
|---|---|---|---|
| 1 | **VER** | ¿Cómo es realmente? | Hero 3D, recorridos 360, vuelo/dron, galería, AR, día/noche/lluvia |
| 2 | **CONSTRUIR** | ¿Cómo sería mi vida aquí? | **Taller del Sueño**: constructor 3D móvil + IA de imagen + plantillas por presupuesto |
| 3 | **ENTENDER** | ¿Qué debo saber del terreno? | **Informe del Terreno**: clima, agua/inundación, pendiente, suelo, servicios, distancias, seguridad, vecindario |
| 4 | **DECIDIR** | ¿Me conviene y qué no estoy viendo? | **Checklist «Compra sin sorpresas»**, costos ocultos, plazos, simulador financiero referencial |
| 5 | **VIVIR** | ¿Y después de comprar? | Plan de obra por etapas, jardín y naturaleza, mantención (Pasto Sur), estaciones, remodelación, evolución a N años |
| 6 | **CONECTAR** | ¿Con quién hablo? | TARS-GB (texto/voz), portal del cliente, WhatsApp, agenda de visita |

## 4 · CATÁLOGO «LO QUE NADIE PIENSA AL COMPRAR» (cada ítem = fila en Sheets con fuente, fecha y `estado_dato`)
**Legal y trámites:** títulos y rol; servidumbres; **derechos de agua** y factibilidad (pozo / APR / vertiente); subdivisión de predios rústicos y uso de suelo; permisos y recepción de obra; empalme eléctrico y plazos; fosa séptica / alcantarillado; deslindes y cercos; contribuciones, notaría y conservador.
**Costos ocultos:** camino de acceso, pozo y estanque, empalme, cierre perimetral, movimiento de tierra, fundaciones por pendiente, calefacción (leña/pellet, el invierno sureño), mantención anual, seguros, traslados.
**Riesgos:** inundación/anegamiento, remoción en masa, **incendios forestales**, actividad volcánica y sísmica, heladas, nevazones, viento, humedad.
**Vida diaria:** tiempo real al supermercado, colegio, salud, bomberos, aeropuerto; estado del camino en invierno; **qué vehículo conviene** (ripio, barro, nieve); transporte público; conectividad (fibra/4G/5G); ruido, olores, vecinos, vistas protegidas.
**Futuro:** plusvalía referencial, crecimiento del entorno, ¿se puede ampliar?, ¿se puede arrendar?, reventa.
**Naturaleza:** árboles existentes, especies nativas recomendadas, suelo, riego, fauna, sombra/sol (en el sur el sol está al **norte**), jardín que sobrevive al invierno.

## 5 · EL CLIENTE COMO PERSONA (proyección de vida)
Perfil opcional y **por consentimiento explícito**, para adaptar sugerencias: tamaño de familia, edades, hijos y planes de tenerlos, mascotas, movilidad reducida o necesidades de accesibilidad (casa de un piso, rampas, baños amplios), teletrabajo, estilo de vida (tranquilo, social, deportivo, huerta, turismo), presupuesto y plazo, sueños («casa del árbol para los niños», quincho, piscina, taller, huerto, cabañas).
**Reglas de datos sensibles (Ley 19.628 / 21.719 — validar con asesor legal; diseño completo en `15_PRIVACIDAD_Y_LEYES.md`):** el usuario puede ingresar esos datos **solo en Modo Privado (incógnito, sin historial)**; salud y creencias religiosas **no se piden como campos obligatorios ni se almacenan por defecto**. Se ofrece una pregunta abierta de «necesidades de accesibilidad y costumbres que debamos considerar», procesada **en el dispositivo**; solo se guarda en el portal si el cliente lo autoriza y puede borrarla. Nunca se usa para perfilar precio ni para discriminar; solo para adaptar el diseño (p. ej., un piso, orientación de oratorio/sala de oración, cocina amplia para familia extensa).

## 6 · MÓDULOS NUEVOS (requisitos RF-21 a RF-40)
**Taller del Sueño**
- RF-21 Constructor 3D móvil: terreno, casa 1–2 pisos, piscina, estacionamiento, quincho, casa del árbol, cerca, jardín, árboles, huerta; mover/girar/escalar con el dedo; pintar y cambiar materiales; guardar y compartir.
- RF-22 Condiciones: día / atardecer / noche, **lluvia**, estaciones y **«dentro de N años»** (crecimiento de vegetación, desgaste).
- RF-23 Vistas: aérea, a pie, **desde la ventana** hacia afuera, y vistas interiores con plantillas de decoración.
- RF-24 **Imagen realista con IA** a partir de la captura 3D (variantes de estilo), rotulada «ilustrativa»; cuota por visitante y costo estimado visible.
- RF-25 **AR en el teléfono** (GLB/USDZ con `<model-viewer>`; WebXR en Android).
- RF-26 **Geolocalización y cámara en tiempo real** (con permiso): ubicar la parcela o el terreno donde está el cliente, superponer el diseño sobre la imagen de cámara y orientar según el sol/norte; **imágenes de referencia** (fotos que el cliente sube de casas que le gustan, contexto de casas vecinas) que la IA usa como guía de estilo; nada se sube sin consentimiento.
- RF-27 «Dónde se vería mejor»: el mismo diseño ubicado en distintas parcelas del catálogo.
- RF-28 **Plantillas y proyectos predeterminados por presupuesto**: el cliente ingresa un monto y recibe 2–3 proyectos tipo (casa, cabaña, ampliación) con superficie estimada, **etapas y plazos en días, meses y años**; costos desde la tabla `Costos_Referenciales` (editable en Sheets, marcada `DEMO/PENDIENTE` hasta validarla con un constructor; **nunca precios inventados**).
- RF-29 Remodelación: si ya existe construcción, subir fotos y proponer mejoras; «cómo se vería en unos años».
- RF-30 **Asesor de diseño** (TARS-GB): sugiere qué construir y cómo darle vida con naturaleza, incluso en casas de ciudad.

**Informe del Terreno y Compra sin sorpresas**
- RF-31 Clima y lluvia histórica, heladas, viento (Open-Meteo); pendiente y elevación (DEM).
- RF-32 **Riesgo de anegamiento referencial** (elevación relativa a cauces OSM) con aviso obligatorio y enlace a fuentes oficiales; nunca un veredicto.
- RF-33 **Zonificación sugerida** de la parcela: mejor zona para casa, estacionamiento, acceso, quincho, piscina, huerta, jardín.
- RF-34 Distancias **y tiempos** a ciudades, supermercados, colegios, salud, bomberos (OSM + ruteo), con tipo de ruta y estado invernal.
- RF-35 Seguridad: medidas recomendadas (cierre, iluminación, accesos, cámaras, vecinos) como lista de recomendaciones, no estadística delictual.
- RF-36 **Checklist «Compra sin sorpresas»** interactivo por parcela, con estado de cada ítem (verificado / pendiente / no aplica), que el asesor completa.
- RF-37 Línea de tiempo del proyecto: compra → trámites → obra → vida, con **plazos en días/meses/años**.
- RF-38 Simulador financiero referencial (pie, cuotas, UF), con avisos.
- RF-39 **Recorridos 360** por sector con hotspots y giroscopio (material real del cliente).
- RF-40 Hijos de la decisión: guardar todo en el **portal del cliente**; compartir por enlace/QR; consulta a Godben con el diseño adjunto.

**RF-41..RF-46 (privacidad):** Modo Privado por defecto con indicador y «Borrar ahora»; interruptores independientes (cámara, ubicación, perfil, guardado, IA); perfil en etiquetas sin diagnósticos; EXIF fuera; panel «Qué sabe esta app de mí» + derechos; prueba automática de 0 escrituras/0 peticiones en Modo Privado.

## 7 · PRINCIPIOS NO NEGOCIABLES (honestidad)
1. **Cero datos inventados**: sin coordenadas, plano, precio, plazo o normativa verificados → `PENDIENTE` visible.
2. Todo cálculo muestra **fuente, fecha y margen**; lo heurístico se rotula «referencial».
3. Riesgo (agua, incendio, sismo, suelo) y legal: **nunca veredicto**; siempre «consulte a un profesional / fuente oficial».
4. Imágenes IA y 3D = «ilustrativas», no fotos reales de la propiedad.
5. **Privado por defecto (ADR-012, `15_PRIVACIDAD_Y_LEYES.md`)**: el Taller arranca en **Modo Privado/incógnito** (solo memoria, sin historial, sin red con datos personales); guardar y usar IA son opt-in separados; cámara/ubicación solo con permiso y para la función puntual; EXIF eliminado; datos sensibles solo como etiquetas de diseño; menores solo en rangos; derechos ARCO a un clic.
6. Seguridad: cero secretos en el repo; claves IA solo en servidor (write-only); modo demo hasta cambiar `godben/godben`.
7. Rendimiento y accesibilidad: móvil primero (375 px), WCAG AA, `prefers-reduced-motion`, tiers 3D, ≤150 draw calls en móvil.
8. Verificar en navegador real antes de decir «hecho»; informar lo no verificado.

## 8 · ARQUITECTURA (sin cambios, con extensiones)
Sitio estático Next.js en GitHub Pages · datos y lógica en Google Sheets + Apps Script (un endpoint) · IA vía Apps Script con clave write-only · APIs abiertas del cliente (Open-Meteo, OSM/Overpass, ruteo, SoilGrids) con caché y tolerancia a falla · 3D con R3F, instancing y GLB comprimido (gltf-transform) · AR con `<model-viewer>`.
Hojas nuevas: `Catalogo_Objetos3D`, `Disenos`, `Panoramas360`, `Informe_Terreno`, `Checklist_Compra`, `Costos_Referenciales`, `Plantillas_Proyecto`, `Cuotas_IA`, `Perfil_Cliente` (solo con consentimiento).

## 9 · FASES (ver `12_HISTORIAS_Y_HITOS.md`)
H1.5 hero de gama alta → **H1.6 MVP Taller del Sueño** → H2 backend/Sheets/Pages → H3 portal + 360 + Informe básico + Checklist → H4 TARS-GB + IA de imagen + plantillas por presupuesto → H5 AR + interior + envejecimiento + masterplan 3D → H6 dominio, endurecimiento, auditoría AIWIS.

## 10 · MODO DE TRABAJO
Algoritmo AIWIS (cuestionar→eliminar→simplificar→acelerar→automatizar) → documentar → construir en rebanadas verticales → verificar en navegador → bitácora + respaldo. Usar subagentes de `.claude/agents/` y comandos `/verificar`, `/respaldar`, `/bitacora`, `/nueva-fase`.

## 11 · LO QUE NO CONSTRUIMOS (aún)
Edición CAD/BIM, cotización vinculante de obra, peritaje de inundación o legal, estadística delictual, pagos/tienda, perfilamiento por salud/religión, app nativa.

## 12 · CRITERIOS DE ACEPTACIÓN DEL «COPETE»
Un visitante móvil puede, en menos de 5 minutos y sin cuenta: ver una parcela en 3D, ubicar una casa y una piscina, cambiar color y hora del día, ver lluvia, descargar la imagen, y leer un informe con fuente y fecha de lo que sabemos —y de lo que **no** sabemos— del terreno, con un botón para hablar con un asesor llevando su diseño.
