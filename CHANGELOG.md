# Changelog

Formato: [versión] — fecha — qué cambió. Versionado semántico (0.x = pre-lanzamiento).

## [0.5.0] — 2026-12-19
**Módulo Clientes (portal privado).**
- Rol `cliente`: cada cliente entra con su usuario y ve **solo lo suyo** (el servidor filtra por usuario): «Mi proceso» (línea de pasos de la compra), «Mis consultas» (privadas, con respuesta del asesor) y «Mis datos y clave».
- Clave temporal: el cliente **debe cambiarla** al primer ingreso (`FORCE_PASS` bloquea todo lo demás hasta entonces). El root la ve una sola vez; nunca se audita ni se guarda en claro.
- Root: pestaña «Clientes» (crear cliente desde cero o convirtiendo un lead, estado, notas internas, nueva clave temporal, registrar avance de compra, bandeja de consultas con respuesta). **En modo demo no se puede crear ni modificar nada y todo sale enmascarado.**
- Hojas privadas nuevas: `Clientes`, `Consultas`, `Ventas`. Etapas, estados y tope diario de consultas editables en `Config.clientes`; 56 etiquetas nuevas en `Contenido` (`cl.*`, `adm.cl.*`).
- Aviso por correo al asesor por cada consulta **sin incluir el contenido** (queda solo en el portal).
- Backend v0.5.0 (@5), `SETUP_VERSION` 4. Pruebas: simulador local `tools/test/gas_sim.js` (46 verificaciones: aislamiento entre clientes, clave temporal, demo, límites) + recorrido de interfaz en móvil.
- Corregido: el portal prometía «documentos»; se retiró esa promesa hasta que exista.

## [0.4.0] — 2026-12-17
**Realismo, paleta cálida editable y Pizarra.**
- Portada con **fotos reales** (3 diapositivas, crédito «Foto real · lugar»); se retira el 3D de la portada (el Taller 3D se mantiene).
- Honestidad de imágenes: las propiedades P-006…P-009 (ilustraciones) muestran la insignia «Imagen referencial»; servicios con fotos reales.
- **Paleta «Sur cálido»** (terracota, bosque, miel, niebla) con modo claro/oscuro; **todos los colores y textos viven en la hoja** (`Tema`, `Contenido`, `Hero`, `Redes_Destacados`, `Config`) y se aplican en vivo sin recompilar.
- **Taller → «Mi foto (pizarra)»**: cámara del móvil o subir foto (Drive/OneDrive/iCloud desde el selector del sistema), fotos reales de cada propiedad, calibrar escala, medir, colocar casa/piscina/quincho… a escala real, dibujar, deshacer, exportar PNG con marca «Ilustrativo», geolocalización puntual y altitud (con consentimiento).
- **IA sobre tu foto** (Gemini, vía backend; la clave nunca sale del servidor): requiere sesión, consentimiento, cuota diaria, comparador antes/después. *Inactiva hasta guardar la clave y autorizar el permiso externo (ver 09_PENDIENTES).*
- Redes: bloque «Síguenos» con Facebook/Instagram incrustables **solo al tocar** (nada de terceros carga antes).
- Backend v0.4.0 (@4): `setup` ahora **fusiona** (añade claves/filas/columnas nuevas sin pisar ediciones del cliente); rutas `public.tema` e `ia.imagen`.
- Investigación de portales (docs/16_IDEAS_SUR.md); marcos legales marcados **no verificados** hasta validar con abogado.

## [0.3.0] — 2026-12-17
- Sitio público completo (13 rutas) con contenido hidratado desde Google Sheets (semilla + Apps Script).
- Taller del Sueño (constructor 3D en modo privado) y guía «Compra sin sorpresas».
- TARS-GB: asistente local con intenciones editables en la hoja.
- Portal / panel root con modo demo; backend Apps Script v0.3.0 verificado de punta a punta.
- Publicación en GitHub Pages (rama gh-pages) con `tools/deploy_pages.py`.

## [0.1.0] — 2026-12-17
- Estructura del proyecto, documentación maestra, front público inicial.
