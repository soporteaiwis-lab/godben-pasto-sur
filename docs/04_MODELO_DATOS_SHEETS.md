# Modelo de datos — Google Sheets (BD)

**Principios**: una hoja de cálculo privada «GODBEN_HUB_DB» · una pestaña por tabla · fila 1 = cabeceras
(nombres técnicos en `snake_case`) · fila 2 = tipos/ayuda (la ignora el código) · `id` estable (`P-0001`) ·
`empresa_id` en toda tabla de negocio (multi-marca) · fechas ISO · montos numéricos + `moneda` (`CLP`|`UF`).
El esquema vive **solo** en `backend/apps-script/Schema.gs`; `setup()` crea/actualiza pestañas, validaciones,
formatos y protección de cabeceras. Esta página es su documentación.

Marca de calidad por fila: `estado_dato` = `REAL` | `DEMO` | `PENDIENTE` (para completar). El servidor
**no entrega** filas `REAL` con PII mientras el root esté en credencial por defecto (modo demo).

## A. Sistema y configuración
| Tabla | Columnas clave | Uso |
|---|---|---|
| `Empresas` | id, nombre, slug, dominio, email_contacto, telefono, whatsapp, color_primario, color_acento, logo_url, modulos_activos, activo | Multi-marca: `godben`, `pastosur` (más a futuro) |
| `Config` | empresa_id, clave, valor, grupo, tipo, publico(0/1), descripcion, estado_dato | Datos de contacto, horarios, SEO, textos globales, flags, URLs. `publico=1` se expone al front |
| `Contenido` | clave, es, en, pagina, tipo(texto/html/lista), nota | **Todos los labels/títulos/botones** (`home.hero.titulo`). El front pide por clave |
| `Menu` | orden, empresa_id, etiqueta, ruta, grupo(primario/secundario/pie), rol_min, visible, icono | Navegación editable |
| `Medios` | id, url, alt, tipo, etiqueta, ancho, alto | Imágenes/vídeos referenciados por id |
| `Agentes` | id, nombre, rol, descripcion, prompt_sistema, proveedor, modelo, temperatura, publico, voz, herramientas, activo | Definición de TARS-GB y sus especialistas |
| `Integraciones` | id, empresa_id, plataforma, cuenta, estado, alcance, ultima_sync, nota | Estado (nunca tokens) de Gmail, Drive, Calendar, Trello, IG, FB, TikTok, LinkedIn |
| `Plantillas_Email` | id, clave, asunto, cuerpo_html, empresa_id | Correos transaccionales |
| `Auditoria` | ts, usuario, rol, accion, entidad, entidad_id, detalle, ok, origen | Escritura solo desde el servidor |
| `Logs` | ts, nivel, modulo, mensaje, stack | Errores del backend |

## B. Seguridad
| Tabla | Columnas | Notas |
|---|---|---|
| `Usuarios` | id, usuario, rol(root/admin/staff/cliente), cliente_id, empresa_id, nombre, email, hash, sal, debe_cambiar, activo, intentos, bloqueado_hasta, ultimo_login, creado | Hash+sal (nunca la clave). Semilla: `godben` (root, `debe_cambiar=1`, modo demo) |
| `Roles_Permisos` | rol, recurso, accion(r/w/d), alcance(propio/empresa/todo) | Matriz editable → el servidor la lee |

## C. Contenido público de Godben
| Tabla | Columnas |
|---|---|
| `Proyectos` | id, slug, nombre, comuna, descripcion, imagen, empresa_id (ej. «Flor del Lago») |
| `Propiedades` | id, slug, titulo, tipo(parcela/casa/terreno/comercial/inversion), operacion(venta/arriendo), estado(disponible/reservada/vendida), publicada, destacada, orden, comuna, sector, direccion, lat, lng, sup_terreno_m2, sup_construida_m2, dormitorios, banos, precio, moneda, permuta, resumen, descripcion, caracteristicas(`;`), imagenes(ids de Medios), proyecto_id, ficha_url, meta_titulo, meta_desc, creado, actualizado, estado_dato |
| `Servicios` | id, slug, titulo, resumen, cuerpo, beneficios(`;`), consejos, imagen, orden, empresa_id |
| `Testimonios` | id, nombre, lugar, titulo, texto, foto, empresa_id, verificado, publicado |
| `Noticias` | id, slug, titulo, fecha, autor, resumen, cuerpo, imagen, fuente, categoria, publicada |
| `FAQ` | id, pregunta, respuesta, pagina, orden, empresa_id |
| `Equipo` | id, nombre, cargo, bio, foto, email, publicado, empresa_id |
| `Zonas` | id, slug, nombre, comuna, descripcion, lat, lng (Panguipulli, Lanco, Malalhue, Melefquén, Purulón, Huellahue, Los Tallos) |

## D. CRM y operación (confidencial)
| Tabla | Columnas |
|---|---|
| `Clientes` | id, empresa_id, nombre, email, telefono, rut, tipo(comprador/vendedor/arrendatario/inversionista), origen, estado, notas_privadas, drive_carpeta_id, consentimiento_ts, creado |
| `Leads` | id, ts, empresa_id, nombre, email, telefono, mensaje, propiedad_id, origen, etapa(Prospecto→Vendido), asignado_a, cliente_id, utm |
| `Consultas` | id, cliente_id, empresa_id, asunto, estado(abierta/respondida/cerrada), privada, creado |
| `Mensajes` | id, consulta_id, autor_usuario, rol, texto, adjuntos, ts, leido |
| `Operaciones` | id, empresa_id, cliente_id, propiedad_id, tipo(**venta/compra/arriendo/asesoria**), estado, fecha, monto, moneda, comision, corredor, notas_privadas |
| `Documentos` | id, cliente_id, operacion_id, nombre, drive_id, url, tipo, visible_cliente, ts |
| `Finanzas` | id, fecha, empresa_id, tipo(ingreso/egreso), concepto, monto, moneda, operacion_id |

## E. Redes, mercado e IA
| Tabla | Columnas |
|---|---|
| `Redes` | id, empresa_id, plataforma, handle, url, estado_dato, nota (precargada: Facebook `godbenasesorias`, Instagram `godbenasesorias`; resto `PENDIENTE`) |
| `Metricas_Redes` | fecha, empresa_id, plataforma, seguidores, alcance, interacciones, posts, fuente(manual/api) |
| `Mercado` | fecha, indicador(UF/USD/IPC/TPM), valor, fuente |
| `Contenido_IA` | id, ts, empresa_id, tipo(reel/carrusel/historia/folleto/post/analisis), brief, resultado, estado(borrador/aprobado/publicado), drive_url, creado_por |
| `Conversaciones_IA` | id, ts, sesion, agente_id, usuario, rol, entrada, salida, tokens, publico |

## F. Pasto Sur
| Tabla | Columnas |
|---|---|
| `Pasto_Servicios` | id, slug, titulo, resumen, precio_desde, unidad, imagen, orden |
| `Pasto_Mantenciones` | id, cliente_id, ubicacion, servicio, fecha_programada, estado(Pendiente/En Progreso/Completado), notas, maquinaria_id, horas, monto |
| `Pasto_Maquinaria` | id, nombre, modelo, horas_uso, proximo_servicio, estado |

## G. Datos que ya tenemos para precargar (desde la extracción del sitio)
`Config` (teléfono +56 9 7525 9505, contacto@godben.cl, horarios, zona, RRSS, créditos), `Zonas` (7),
`Servicios` (3), `Propiedades` (9 con precios/características), `Testimonios` (4, con nota de revisión),
`Noticias` (3), `FAQ` (4 de la landing), `Menu`, `Contenido` (≈150 claves de textos), `Redes` (2 reales + 3 pendientes),
`Empresas` (Godben, Pasto Sur). **Pendientes** (marcados `PENDIENTE`): TikTok, LinkedIn, Trello (tablero),
correo y teléfono de Pasto Sur, dirección física, RUT/razón social, coordenadas exactas, fotos finales,
equipo real, correo remitente definitivo. Lista viva en `docs/09_PENDIENTES.md`.


## Addendum v0.5.0 — tablas implementadas del módulo Clientes (privadas)
| Tabla | Columnas |
|---|---|
| `Clientes` | id, usuario, nombre, email, telefono, estado, notas (internas), lead, creado |
| `Consultas` | id, cliente, ts, asunto, mensaje, propiedad, estado (abierta/respondida), respuesta, ts_resp |
| `Ventas` | id, cliente, propiedad, etapa, monto_clp, notas (visibles al cliente), historial (JSON), ts, actualizado |
`Usuarios.rol` admite `root` y `cliente`. Etapas/estados/tope diario: `Config.clientes`. Esto sustituye, por ahora, la versión extendida de `Clientes` de la tabla de arriba (RUT, Drive, etc. quedan fuera hasta validar la parte legal).
