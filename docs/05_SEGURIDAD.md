# Seguridad y privacidad

## 1. Realidad que condiciona todo
GitHub Pages sirve archivos **públicos**. Lo que está en el navegador o en el repo lo ve cualquiera.
Por eso: **datos confidenciales y secretos viven solo en Apps Script/Sheets**, y el sitio es una «cáscara» que pide datos con un token.

## 2. Modelo de amenazas (resumen)
| Amenaza | Mitigación |
|---|---|
| Fuga de claves API en el repo/front | `.env*` ignorado; `tools/secret_scan.py` previo a push; claves en `PropertiesService`; el root las escribe, nunca las lee |
| Cliente intenta ver datos de otro / vistas admin | Autorización por acción **y** por fila (`cliente_id` de la sesión), pruebas negativas obligatorias |
| Fuerza bruta de login | Bloqueo tras 5 intentos (15 min), retraso incremental, auditoría; mensajes genéricos |
| Contraseña débil/por defecto | `godben/godben` solo **modo demo** (no entrega datos reales); cambio obligatorio; política mínima 10 caracteres en reales |
| Robo de sesión | Token aleatorio de 256 bits, expira (6 h inactividad), se invalida al cambiar clave/cerrar sesión; sin cookies (token en `sessionStorage`) |
| Inyección en hojas (fórmulas `=…`) | Se antepone `'` a valores que empiezan con `= + - @`; validación de tipos por esquema |
| Abuso del chat público / costo de LLM | Límite por sesión y global (CacheService), tope diario configurable en `Config`, agente público sin acceso a datos privados |
| XSS en contenido de Sheets | El front **no** inserta HTML crudo: texto plano o Markdown saneado (allow-list) |
| Spam en formularios | Honeypot + tiempo mínimo + límite por email/teléfono; reCAPTCHA solo si hace falta |
| Pérdida de datos | Respaldo semanal de la hoja a Drive (trigger) + historial de versiones de Sheets + `Auditoria` |
| Apps Script «anónimo» expone endpoint | Es inevitable para clientes sin cuenta Google; por eso todo el control está dentro del router |

## 3. Autenticación
- Hash: `SHA-256(sal ‖ clave)` con `Utilities.computeDigest`, sal aleatoria por usuario, 5 000 iteraciones encadenadas.
  **Limitación honesta:** Apps Script no ofrece bcrypt/argon2; el hash es más débil que lo ideal. Compensa con bloqueo, claves largas asignadas y cambio obligatorio. Si el volumen de clientes crece, migrar la autenticación a un IdP (p. ej. Firebase Auth).
- Sesión: `CacheService.getScriptCache()` → `{usuario, rol, cliente_id, empresa_id, exp}`.
- Acceso root inicial: usuario `godben` / clave `godben`, `debe_cambiar=1`, **modo demo** (ADR-011).

### Modo demo (cómo se comporta)
Mientras exista un `root` con `debe_cambiar=1` y hash de la clave por defecto:
1. Las tablas D (CRM) y `Documentos` devuelven **solo filas `estado_dato=DEMO`**.
2. Los endpoints de envío (correos masivos, publicación social) están en «simulación».
3. El panel muestra una banda roja: «Credencial de prueba activa — cambia la clave para activar datos reales».
4. Al cambiar la clave root → se activa el modo real (acción auditada).

## 4. Matriz de permisos (resumen; editable en `Roles_Permisos`)
| Recurso | público | cliente | staff | admin | root |
|---|---|---|---|---|---|
| Contenido público, propiedades, mercado | R | R | R | RW | RW |
| Lead (crear) | W | W | RW | RW | RW |
| Sus operaciones/consultas/documentos | – | R (propio) | RW (empresa) | RW | RW |
| Clientes, Leads, Finanzas | – | – | R/W limitado | RW | RW |
| Usuarios | – | – (solo su perfil) | – | RW (≠root) | RW |
| Config, Agentes, Integraciones | – | – | – | R | RW |
| **Secretos/API keys** | – | – | – | – | **W (sin lectura)** |
| Auditoría | – | – | – | R | R |
| Chat TARS-GB público | RW (limitado) | RW | RW | RW | RW |
| Estudio IA / agentes privados | – | – | opcional | RW | RW |

## 5. Privacidad (Chile)
- Ley 19.628 vigente y Ley 21.719 (nueva ley de protección de datos personales; su vigencia es por etapas a partir de dic-2026). **Revisar con asesor legal.**
- Formularios: texto de privacidad + casilla de consentimiento (se guarda `consentimiento_ts`).
- Minimización: pedir solo nombre, contacto y mensaje; RUT solo cuando haya operación.
- Derechos: procedimiento para acceso/rectificación/eliminación (acción `admin` + registro).
- Confidencial ≠ cifrado: Sheets cifra en reposo, pero cualquier editor con acceso ve todo → principio de mínimo privilegio sobre la hoja y sobre el proyecto de Apps Script.

## 6. Higiene del repo
- `tools/secret_scan.py` busca: claves de Google/OpenAI/Anthropic/GitHub, `AIza…`, tokens, `.env`, IDs de Sheets/Script (advertencia), correos y teléfonos de clientes.
- Nada de datos reales de clientes en `content/seed` (solo datos públicos del sitio y ejemplos marcados `DEMO`).
- Dependencias: `npm audit` antes de cada release; versiones fijadas.
