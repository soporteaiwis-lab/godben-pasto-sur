# ADR-013 — Módulo Clientes: mínimo útil y privado

- **Estado:** vigente (2026-12-19). **Dueña de la decisión:** operación Godben (supuesto, a confirmar).
- **Problema real:** el cliente quiere saber en qué paso va su compra y preguntar sin exponerse; el asesor quiere responder sin perder el hilo en WhatsApp.
- **Decisión:** rol `cliente` con 3 vistas (proceso, consultas, datos). El servidor identifica al cliente por su sesión; ninguna acción recibe un id de cliente desde el navegador. Cuenta creada por el root con clave temporal de un solo uso y cambio obligatorio.
- **Demo (ADR-011):** con la clave de fábrica el root no crea/edita clientes y ve datos enmascarados.
- **Privacidad (ADR-012):** el correo de aviso no lleva el contenido; la sesión vive solo en memoria; sin documentos subidos.
- **Lo que NO se construyó (a propósito):** subida de documentos (riesgo legal y de custodia), chat en tiempo real, pagos, favoritos, autoregistro público, edición de datos por el cliente (se pide por consulta). Se reevalúa cuando haya uso real.
- **Pendiente legal:** retención y derechos ARCO de estos datos (ver `15_PRIVACIDAD_Y_LEYES.md`; NO verificado por abogado).
