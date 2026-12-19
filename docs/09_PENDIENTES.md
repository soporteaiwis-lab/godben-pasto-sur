# Pendientes y decisiones abiertas

Actualizar en cada sesión. `[S]` = supuesto que adopté para avanzar (cámbialo si no te sirve).

## Datos que faltan (se cargan en Google Sheets, no en el código)
| Dato | Tabla | Estado |
|---|---|---|
| Facebook / Instagram `godbenasesorias` | Redes | ✔ tomado del sitio actual (verificar que siguen activos) |
| TikTok, LinkedIn, YouTube, Trello (tablero) | Redes / Integraciones | ✖ PENDIENTE |
| Correo y teléfono de **Pasto Sur** | Empresas | ✖ PENDIENTE |
| Dirección física, RUT y razón social de Godben | Config | ✖ PENDIENTE |
| Correo remitente definitivo (`contacto@godben.cl`) y alias «enviar como» | Config / Integraciones | ✖ PENDIENTE [S: pruebas con soporte.aiwis@gmail.com] |
| Fotos finales de propiedades (hoy hay miniaturas de WordPress) | Medios | ✖ PENDIENTE [S: se reutilizan las del sitio actual] |
| Equipo real (nombres, cargos, fotos) | Equipo | ✖ PENDIENTE |
| Coordenadas de cada propiedad | Propiedades.lat/lng | ✖ PENDIENTE [S: centro de la zona] |
| Logos originales / manual de marca (si existen) | Medios | ✖ PENDIENTE [S: logo nuevo diseñado en F1] |
| URL/dominio público de Pasto Sur (si existe) | Empresas | ✖ PENDIENTE |
| Clientes, ventas e historial **reales** | Clientes/Operaciones | ✖ se cargan **después** de cambiar la clave root |

## Decisiones tuyas
1. **Repo público**: GitHub Pages gratis lo exige. ¿OK público (código visible, datos no)? [S: sí]
2. **Nombre del repo**: `godben-pasto-sur` → URL `soporteaiwis-lab.github.io/godben-pasto-sur`. [S: sí]
3. **Noticias de otras regiones**: ¿retirar, reemplazar por contenido propio o dejar como «lectura de mercado»? [S: mover a Mercado, marcadas como externas]
4. **Testimonios**: ¿son reales? ¿cuál redacción? Los de «Pasto Sur» → módulo Pasto Sur. [S: se migran con marca `verificado=0`]
5. **Credencial `godben/godben`**: aceptada como DEMO con bloqueo de datos reales. ¿OK? [S: sí]
6. **Proveedor de IA**: Gemini por defecto (ya hay una clave local). ¿Otro? [S: Gemini, configurable]
7. **Corte de godben.cl** a GitHub Pages: ¿cuándo? Hasta entonces el WordPress sigue vivo. [S: no se toca el dominio]
8. **Quién es root real** cuando cambiemos la clave (correo para recuperación). [S: soporte.aiwis@gmail.com]

## Acciones que requieren tu intervención
- Habilitar la API de Apps Script en https://script.google.com/home/usersettings (si no está) — `clasp` ya está autenticado.
- Pegar la API key de IA en el panel root cuando esté listo (o dejarme usar la de `.env.local` solo en local).
- Aprobar conectores sociales (OAuth) en F5.

## Material del cliente necesario para funciones inspiradas en Urbania 3D
- Plano/masterplan de Flor del Lago con lotes numerados, superficies y estado (libre/reservado/vendido).
- Coordenadas (lat/lng) de cada propiedad; orientación y frente de los lotes.
- Video dron / fotos 360° reales de los proyectos, si existen.

## Para el Taller del Sueño (ver `14_TALLER_DEL_SUENO.md`)
- Coordenadas reales (lat/lng) de cada propiedad/parcela — **bloquea** el Informe del Terreno.
- Fotos 360 equirrectangulares (o dron) por proyecto/sector para los Recorridos 360.
- Decidir proveedor y tope de gasto para imágenes IA (Gemini/otro) y cuota por visitante.
- Catastro/uso de suelo/servidumbres por parcela (carga manual en Sheets).
- Biblioteca de objetos 3D: ¿modelos propios (Blender/GLB) o procedurales? (MVP: procedurales).

## Legal y privacidad (ver `15_PRIVACIDAD_Y_LEYES.md`)
- Validar con abogado: vigencia de Ley 21.719, política de privacidad definitiva, transferencia internacional (Google/IA), evaluación de impacto.
- Elegir proveedor de IA que no entrene con datos del usuario; definir plazos de retención por tabla.

## Bloqueos que requieren a la propietaria de la cuenta (2026-12-17)
1. ✔ (HECHO 2026-12-17) **Autorizar el backend** (una sola vez): abrir la hoja «Godben Hub · Base de datos» (Drive de `soporte.aiwis@gmail.com`) → Extensiones → Apps Script, ejecutar `setup` y aceptar permisos (hojas, enviar correo, activadores). Luego ejecutar `instalarTriggers`.
2. URL del web app: `https://script.google.com/macros/s/AKfycbyGVyv_uQG6ncUMzZvgzKXqrYYeBQvQFMcUyXOCjXs3FGQNCu3sibfwyPVWenoOTd4/exec` (si Google exige reimplementar tras autorizar, volver a correr `clasp create-deployment`).
3. (Ya no bloquea la publicación: se despliega con `python tools/deploy_pages.py`.) Opcional, para CI automático: **token de GitHub con scope `workflow`**: `gh auth refresh -h github.com -s workflow`; luego mover `tools/ci/deploy.yml` a `.github/workflows/`, crear la variable de Actions `APPS_SCRIPT_URL` y activar Pages (fuente: GitHub Actions).
4. Cambiar la clave root `godben/godben` en cuanto exista el backend (hasta entonces todo es modo demo).

## Para activar la IA de la Pizarra (v0.4.0)
1. En el editor de Apps Script, añadir al manifiesto el permiso `https://www.googleapis.com/auth/script.external_request`, subir, y **ejecutar una función a mano para volver a autorizar** (si no, el backend entero deja de responder hasta autorizar).
2. Cambiar la clave root (`godben/godben` bloquea la IA) y guardar la clave de Gemini desde el panel root (caja de claves, solo escritura).
3. Probar con una foto real y revisar la cuota (`config.ia.max_diarias_por_usuario`) y el costo antes de abrirla a clientes.
- Pendiente de producto: fotos reales de P-006…P-009; confirmar qué `slider_g_*` son reales; vistas desde dentro de la casa (Taller 3D); informe del terreno (requiere lat/lng); módulo Clientes.
- Deuda técnica: `npm run lint` marca ~40 errores de reglas react-hooks estrictas (setState en efectos, refs al renderizar) en TarsOrb, HeroPhoto, PizarraApp y escenas 3D. El build y las pruebas pasan; refactorizar en un hito aparte.


## Módulo Clientes (v0.5.0) — pendientes
- [ ] **Tú:** cambiar la clave root (sin eso no se pueden crear clientes: modo demo). Luego Portal → Clientes → «Nuevo cliente».
- [ ] **Tú (opcional):** en la hoja `Contenido` editar a mano `portal.sub` y `portal.cliente.texto` (el `setup` no pisa celdas editadas; los textos nuevos están en la semilla).
- [ ] Definir con la operación las **6 etapas** reales de la compra (hoja `Config` → `clientes`); las actuales son [S].
- [ ] Validar con abogado: retención de datos, derechos ARCO y qué se puede mostrar al cliente sobre pasos legales.
- [ ] Si se quiere subir documentos: decidir custodia (Drive con permisos) antes de construir.
