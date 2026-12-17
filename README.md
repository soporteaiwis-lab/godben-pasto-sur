# Godben Hub — Godben · Pasto Sur · TARS-GB

Plataforma web del holding **Godben | Vida en el Sur** (corretaje inmobiliario, Región de Los Ríos) y **Pasto Sur**
(mantención integral de parcelas): sitio público 3D, portal privado de clientes, panel root y agente de IA multi-rol,
con **Google Sheets + Apps Script** como base de datos y **GitHub Pages** como hosting.

> Empieza por [`docs/00_PROMPT_MAESTRO.md`](docs/00_PROMPT_MAESTRO.md). Índice completo en `docs/`.

| Documento | Contenido |
|---|---|
| 00 Prompt maestro | Qué se construye y cómo, requisitos, criterios de aceptación |
| 01 Algoritmo AIWIS | Qué se eliminó y qué **no** se construye |
| 02 Arquitectura | Capas, ADR, contrato de API |
| 03 Estructura | Árbol de carpetas |
| 04 Modelo de datos | Tablas de Google Sheets |
| 05 Seguridad | Amenazas, auth, modo demo, privacidad |
| 06 Metodología | Ciclo de trabajo, bitácora, respaldos |
| 07 Roadmap | Fases F0–F6 |
| 08 Sugerencias · 09 Pendientes | Mejoras propuestas · datos y decisiones abiertas |

## Desarrollo
```bash
npm install
cp .env.example .env.local   # solo local, nunca se versiona
npm run dev                  # http://localhost:3000
npm run build                # export estático en /out
python tools/backup.py       # respaldo (zip + bundle)
python tools/secret_scan.py  # antes de cada push
```
