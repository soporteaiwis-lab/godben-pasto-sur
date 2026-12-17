# Prompt maestro · Backend Apps Script + Sheets
Un endpoint, un router, acciones nombradas (`public.*`, `auth.*`, `admin.*`, `ia.*`). Respuesta `{ok,d,e,ts}`.
Esquema desde `docs/04_MODELO_DATOS_SHEETS.md` con `setup()` idempotente y semilla desde `content/seed`.
Seguridad: hash con sal, bloqueo por intentos, sesión en CacheService, modo demo mientras `godben/godben` siga activa, claves en PropertiesService (write-only), `Auditoria` en todo lo sensible, LockService en escrituras, validación y saneo.
Entrega: `.gs` pequeños por dominio (Auth, Db, Content, Crm, Mail, DriveSvc, Ai, Market, Social, Triggers), pruebas manuales documentadas, versión desplegada anotada en bitácora.
