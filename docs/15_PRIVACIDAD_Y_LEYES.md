# 15 · Privacidad, datos personales y marco legal (diseño «privado por defecto»)

> **Aviso:** este documento es un marco de diseño técnico, **no asesoría legal**. Las normas y su vigencia deben validarse con un abogado antes de producción (en particular la entrada en vigor de la Ley 21.719, que ocurre a fines de 2026).

## 1. Normativa a considerar (Chile)
| Norma | Por qué importa aquí |
|---|---|
| **Ley 19.628** sobre protección de la vida privada | Base histórica del tratamiento de datos personales; define datos sensibles (salud, creencias, vida sexual, origen, etc.) |
| **Ley 21.719** (nueva ley de protección de datos personales y Agencia de Protección de Datos) | Principios (licitud, finalidad, proporcionalidad, calidad, seguridad, transparencia, responsabilidad), consentimiento, **derechos ARCO + portabilidad + bloqueo**, datos sensibles, **datos de niños, niñas y adolescentes**, brechas, transferencias internacionales, evaluación de impacto, sanciones |
| **Ley 19.496** (consumidor) | Información veraz de precios, publicidad y condiciones; cláusulas; rotular lo referencial |
| **Ley 20.584** (derechos y deberes de pacientes) | Referencia cultural: la información de salud es especialmente protegida; reforzar que no se pide ni se guarda |
| **Ley 21.663** (marco de ciberseguridad) y **Ley 21.459** (delitos informáticos) | Seguridad y manejo de incidentes; no acceder/alterar sistemas sin autorización |
| **Ley 19.799** (documentos y firma electrónica) | Si en el futuro hay contratos/reservas firmadas en línea |
| Normas de corretaje, subdivisión de predios rústicos (DL 3.516), SAG, DGA, SII, DOM/OGUC | No son de datos, pero el contenido del Informe del Terreno y del Checklist debe citarlas con cuidado y derivar a profesionales |

## 2. Principios de diseño
1. **Minimización:** no se pide lo que no se necesita. Ningún campo sensible es obligatorio.
2. **Finalidad clara:** cada dato se pide con su para qué, en lenguaje simple.
3. **Privado por defecto:** el Taller del Sueño arranca en **Modo Privado**.
4. **Consentimiento granular y reversible:** cámara, ubicación, perfil, guardado y envío a IA son interruptores separados, todos apagados por defecto.
5. **Transparencia:** panel «Qué sabe esta app de mí» siempre visible.
6. **Derechos a un clic:** ver, corregir, descargar, borrar, retirar consentimiento.
7. **Seguridad y retención mínima:** lo que se guarda tiene plazo y dueño.

## 3. Tres modos de uso (el usuario elige; el predeterminado es el 1)
| Modo | Qué ocurre con los datos | Cuándo |
|---|---|---|
| **1 · Privado / incógnito** (default) | Todo en **memoria (RAM)** de la pestaña. Sin `localStorage`, `IndexedDB`, cookies ni analítica. Cámara y ubicación se procesan **solo en el dispositivo**. **Nada se envía** a Godben ni a la IA. Al cerrar o pulsar «Borrar ahora», todo desaparece. | Explorar con libertad, incluso con datos sensibles |
| **2 · Guardado en mi dispositivo** | Se guarda localmente **cifrado** (WebCrypto, clave derivada de una frase del usuario). No sale del equipo. | Retomar después sin crear cuenta |
| **3 · Guardado en mi cuenta (portal)** | Se almacena en la hoja del cliente con su consentimiento, finalidad y plazo; derechos ARCO desde el portal. Los datos sensibles **no** se guardan salvo autorización expresa y separada. | Trabajar con un asesor de Godben |

**Indicador visible** «Modo privado activo · nada se guarda ni se envía» con candado, y botón **Borrar todo ahora**.

## 4. Datos sensibles y de menores — tratamiento
- **Salud, discapacidad, religión, creencias, estilo de vida íntimo:** se capturan como **etiquetas de preferencia de diseño** («casa de un piso», «rampas», «espacio de oración», «cocina amplia»), no como diagnósticos. Procesamiento local. Sin campo libre que invite a escribir diagnósticos; si el usuario lo escribe, se procesa en memoria y no se guarda.
- **Menores:** nunca se piden nombres, fotos ni datos identificables; solo **rangos de edad** agregados (p. ej. «2 niños de 0–5 años»), y por un adulto responsable.
- **Fotos subidas (referencias, remodelación, cámara):** se **eliminan metadatos EXIF** (incluida GPS) en el navegador antes de cualquier uso; difuminado opcional de rostros/patentes; no se envían a terceros sin interruptor de IA activado.
- **Ubicación:** solo con permiso del navegador y para la función puntual; precisión reducida si es posible; no se guarda en Modo 1.
- **IA externa:** el usuario debe **activar «Usar IA»** sabiendo qué sale: se envía solo el diseño/prompt anonimizado, sin nombre, sin contacto, sin etiquetas sensibles; se informa que el proveedor está en el extranjero (transferencia internacional) y se elige proveedor con política de no entrenar con los datos.

## 5. Obligaciones organizacionales (checklist para Godben)
- [ ] Política de privacidad definitiva (hoy es borrador) y aviso de cookies/analítica agregada sin identificadores.
- [ ] Registro de actividades de tratamiento y responsable/encargado designado.
- [ ] **Evaluación de impacto** previa de los módulos que usan cámara, ubicación, perfil o IA.
- [ ] Procedimiento de **derechos ARCO + portabilidad** con plazos y responsable; formulario y correo.
- [ ] Procedimiento de **brechas de seguridad** (detección, aviso, bitácora).
- [ ] Contratos con encargados/subencargados (Google Workspace/Apps Script, proveedor de IA); evaluar transferencia internacional.
- [ ] Plazos de retención por tabla (`Leads`, `Disenos`, `Perfil_Cliente`) y borrado automático.
- [ ] Capacitación mínima del equipo; acceso por rol y auditoría (`Auditoria`).

## 6. Controles técnicos (cómo se cumple)
| Control | Implementación |
|---|---|
| Sin rastreadores | Sin Google Analytics/Meta Pixel; métricas propias agregadas, sin IDs ni cookies |
| Modo Privado | Estado en `useRef`/memoria; guardias que bloquean `localStorage`/`IndexedDB`/red; prueba automática que verifica 0 escrituras |
| CSP y cabeceras | `<meta http-equiv="Content-Security-Policy">` restrictiva + `Referrer-Policy: no-referrer` (GitHub Pages no permite cabeceras propias) |
| Fuentes y scripts | Autoalojados (next/font); sin CDN de terceros |
| Cifrado local | WebCrypto AES-GCM con clave PBKDF2 de la frase del usuario (Modo 2) |
| Servidor | Datos de clientes solo en Sheets privadas; claves en `PropertiesService`; modo demo hasta cambiar clave; `Auditoria` |
| EXIF | Reescritura de la imagen en `canvas` (descarta metadatos) antes de usarla |
| Derechos | Endpoint `auth.misDatos` / `auth.borrarMisDatos` + hoja `Solicitudes_Derechos` |

## 7. Requisitos nuevos
- **RF-41** Modo Privado por defecto en el Taller, con indicador y «Borrar ahora».
- **RF-42** Interruptores independientes (cámara, ubicación, perfil, guardado, IA), todos apagados.
- **RF-43** Perfil de vida en etiquetas de diseño, sin diagnósticos; menores solo en rangos.
- **RF-44** Eliminación de EXIF y difuminado opcional en toda foto subida.
- **RF-45** Panel «Qué sabe esta app de mí» y derechos ARCO/portabilidad desde el portal.
- **RF-46** Prueba automatizada: en Modo Privado hay 0 escrituras en almacenamiento y 0 peticiones con datos personales.

## 8. Historias
- **HU-23** Como persona con una necesidad de salud o creencia quiero usar el diseñador en modo privado, para que nada quede guardado ni salga de mi teléfono.
- **HU-24** Como cliente quiero ver y borrar lo que Godben guarda de mí en un clic.
- **HU-25** Como padre/madre quiero indicar mi familia sin entregar datos de mis hijos.
