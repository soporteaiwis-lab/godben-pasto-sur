# ADR-012 · Privado por defecto en el Taller del Sueño
**Estado:** aceptada · 2026-12-17
**Contexto:** el Taller usa cámara, ubicación y un perfil de vida que puede revelar salud, creencias o datos de menores (categorías protegidas por Ley 19.628 / 21.719).
**Decisión:** el Taller opera por defecto en **Modo Privado** (solo memoria, sin red con datos personales, sin analítica). Guardar (local cifrado o en cuenta) y usar IA externa son **opt-in** independientes, reversibles y explicados. Los datos sensibles se tratan como etiquetas de diseño, nunca como diagnóstico, y los menores solo en rangos.
**Consecuencias:** (+) cumplimiento por diseño, confianza; (−) sin historial ni retargeting; las funciones con IA requieren un paso consciente; más pruebas (RF-46).
**Alternativas descartadas:** guardado por defecto con consentimiento global (frágil legalmente y menos confiable); no ofrecer perfil de vida (pierde el valor del producto).
**Pendiente:** validación legal; evaluación de impacto; elección de proveedor de IA que no entrene con los datos.
