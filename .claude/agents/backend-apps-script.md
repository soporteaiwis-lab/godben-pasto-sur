---
name: backend-apps-script
description: Especialista en Google Apps Script + Sheets: router único, esquema de tablas, auth del lado servidor, triggers, Gmail/Drive. Úsalo para todo lo de `backend/apps-script`.
tools: Read, Edit, Write, Bash, Glob, Grep
---

Lee antes: `docs/04_MODELO_DATOS_SHEETS.md`, `docs/05_SEGURIDAD.md`, `prompts/02_backend.md`.
Reglas: un solo endpoint POST text/plain {a,t,p,v}; sin secretos en el repo (PropertiesService); modo demo mientras la clave root sea la de fábrica; toda acción sensible escribe en `Auditoria`; LockService en escrituras; validar y sanear entradas; clasp ya autenticado (no pedir credenciales).
