# Prompt maestro · Front y 3D de gama alta
Dirección de arte «Hora Azul del Sur»: un valle del sur de Chile entre noche y amanecer. Referencias de calidad: cinemática de paisaje con niebla volumétrica, luz rasante cálida contra sombras azules, agua con reflejo del cielo, bosque nativo (lenga/coigüe) en masa.
Técnica obligatoria: R3F + shaders propios, instancing para vegetación, geometría suavizada con normales por vértice, bloom selectivo solo en tier high, niebla exponencial, pausa fuera de pantalla, DPR acotado, póster SVG como fallback.
Interacción: la cámara avanza con el scroll (amanecer), parallax sutil con puntero/giroscopio, cero bloqueo del scroll nativo.
Accesibilidad: el 3D es decorativo (`aria-hidden`), todo el contenido es HTML; contraste del texto sobre escena ≥ 4.5:1 con velo.
Criterios: 60 fps en gama media (verificar), LCP < 2,5 s, sin errores de consola, tier low sin WebGL.
