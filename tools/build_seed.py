"""Genera content/seed/*.json a partir del contenido extraído de https://www.godben.cl/ (2026-12-17).
Fuente humana: docs/fuentes/contenido_godben_completo.md.  Re-ejecutable (idempotente).
Reglas: no inventar datos; lo dudoso se marca (estado_dato / nota_revision); erratas corregidas se listan en `correcciones`.
Uso: python tools/build_seed.py
"""
import json, os, sys
sys.stdout.reconfigure(encoding="utf-8")
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
OUT = os.path.join(ROOT, "content", "seed")
IMG = os.path.join(ROOT, "public", "img", "s", "manifest.json")
os.makedirs(OUT, exist_ok=True)
manifest = json.load(open(IMG, encoding="utf-8")) if os.path.exists(IMG) else {}

def imgs(*keys):
    out, miss = [], []
    for k in keys:
        if k in manifest: out.append({"id": k, **{x: manifest[k][x] for x in ("w", "h", "widths")}})
        else: miss.append(k)
    if miss: print("  ! imagen sin optimizar:", miss)
    return out

def save(name, data):
    with open(os.path.join(OUT, name), "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    print("OK", name)

# ───────────── Empresas / Config ─────────────
empresas = [
    {"id": "godben", "nombre": "Godben Soluciones Inmobiliarias", "marca": "Godben | Vida en el Sur", "slug": "godben",
     "dominio": "www.godben.cl", "email_contacto": "contacto@godben.cl", "telefono": "+56 9 7525 9505",
     "whatsapp": "56975259505", "activo": True, "estado_dato": "REAL"},
    {"id": "pastosur", "nombre": "Pasto Sur", "marca": "Pasto Sur · Mantención integral de parcelas", "slug": "pasto-sur",
     "dominio": None, "email_contacto": None, "telefono": None, "whatsapp": None, "activo": True, "estado_dato": "PENDIENTE",
     "nota": "Faltan correo, teléfono y dominio públicos de Pasto Sur (ver docs/09_PENDIENTES.md)."},
]
config = {
    "marca": {"nombre": "Godben Soluciones Inmobiliarias", "corto": "Godben", "lema": "Conectamos personas con la vida en el sur",
              "subtitulo": "Vida en el Sur", "fundador": "Fernando Godoy Benavente", "anios_experiencia": "20+"},
    "contacto": {"telefono": "+56 9 7525 9505", "telefono_corto": "+56 975259505", "whatsapp": "56975259505",
                 "whatsapp_url": "https://wa.me/56975259505", "email": "contacto@godben.cl",
                 "zona": "Región de Los Ríos – Panguipulli, Lanco, Malalhue y alrededores",
                 "direccion": None, "direccion_estado": "PENDIENTE"},
    "horarios": [
        {"dias": "Lunes a Viernes", "horas": "9:00 – 18:00"},
        {"dias": "Sábado", "horas": "9:00 – 13:00"},
        {"dias": "Domingo", "horas": "Cerrado"},
    ],
    "redes": [
        {"plataforma": "Facebook", "handle": "godbenasesorias", "url": "https://www.facebook.com/godbenasesorias/", "estado_dato": "REAL"},
        {"plataforma": "Instagram", "handle": "@godbenasesorias", "url": "https://www.instagram.com/godbenasesorias/", "estado_dato": "REAL"},
        {"plataforma": "TikTok", "handle": None, "url": None, "estado_dato": "PENDIENTE"},
        {"plataforma": "LinkedIn", "handle": None, "url": None, "estado_dato": "PENDIENTE"},
        {"plataforma": "Trello", "handle": None, "url": None, "estado_dato": "PENDIENTE"},
    ],
    "zonas_cobertura": ["Panguipulli", "Lanco", "Malalhue", "Melefquén", "Purulón", "Huellahue", "Los Tallos"],
    "seo": {
        "titulo": "Parcelas y propiedades en Panguipulli y Lanco | Godben",
        "descripcion": "Compra, venta y asesoría de parcelas y propiedades en Panguipulli, Lanco, Malalhue, Melefquén, Purulón, Huellahue y Los Tallos.",
        "idioma": "es-CL",
    },
    "ia": {"modelo_imagen": "gemini-2.5-flash-image", "max_diarias_por_usuario": 10, "max_px": 1280, "requiere_sesion": True,
           "nota": "El modelo es editable aquí; la clave de API vive solo en el servidor (panel root). Sin clave: la pizarra funciona sin IA."},
    "creditos": "Sitio original © 2026 Godben · Ingeniería & Creatividad EpaWeb (https://www.epaweb.cl/)",
    "nota_cobertura": "El sitio actual dice «Los Ríos y Araucanía» en Nuestra Empresa y solo «Los Ríos» en el resto: definir cobertura real.",
}
config["pizarra"] = {
    "escala_defecto_ancho_m": 60,
    "objetos": [
        {"k": "casa", "label": "Casa 8×10 m", "w": 8, "h": 10, "color": "#c2410c"},
        {"k": "casa_grande", "label": "Casa grande 10×14 m", "w": 10, "h": 14, "color": "#9a3412"},
        {"k": "piscina", "label": "Piscina 4×8 m", "w": 4, "h": 8, "color": "#0284c7"},
        {"k": "quincho", "label": "Quincho 4×5 m", "w": 4, "h": 5, "color": "#a16207"},
        {"k": "estacionamiento", "label": "Estacionamiento 3×5 m", "w": 3, "h": 5, "color": "#475569"},
        {"k": "casa_arbol", "label": "Casa del árbol 3×3 m", "w": 3, "h": 3, "color": "#15803d"},
        {"k": "huerta", "label": "Huerta 3×6 m", "w": 3, "h": 6, "color": "#4d7c0f"},
        {"k": "bodega", "label": "Bodega 3×4 m", "w": 3, "h": 4, "color": "#7c3aed"},
    ],
    "ideas": [
        "Ver cómo se vería al atardecer",
        "Ver en invierno, con lluvia y neblina",
        "Ver dentro de 10 años, con los árboles crecidos",
        "Ver desde dentro de la casa, mirando por la ventana hacia el terreno",
        "Agregar un jardín con plantas nativas y un camino de piedra",
        "Casa de madera de dos pisos, techo de zinc y corredor techado",
        "Agregar piscina y quincho",
        "Agregar cerco de madera y portón de entrada",
    ],
}
config["clientes"] = {
    "max_consultas_dia": 10,
    "estados": ["activo", "en_pausa", "inactivo"],
    "etapas": [
        {"id": "contacto", "nombre": "Primer contacto", "texto": "Conversamos sobre lo que buscas: zona, presupuesto y plazos."},
        {"id": "visita", "nombre": "Visita al terreno", "texto": "Conocemos la propiedad juntos, con calma y sin presiones."},
        {"id": "antecedentes", "nombre": "Revisión de antecedentes", "texto": "Revisamos papeles, deslindes, agua y acceso antes de decidir."},
        {"id": "oferta", "nombre": "Oferta y promesa", "texto": "Acordamos condiciones por escrito, con todo claro."},
        {"id": "escritura", "nombre": "Escritura y pago", "texto": "Firma ante notario e inscripción, con acompañamiento."},
        {"id": "entrega", "nombre": "Entrega y acompañamiento", "texto": "Recibes tu parcela y seguimos contigo en lo que necesites."},
    ],
    "nota": "Etapas y estados editables desde la hoja Config. Guía de proceso: no reemplaza la asesoría legal.",
}
save("empresas.json", empresas)
save("config.json", config)

# ───────────── Portadas (fotos reales) · editable en Sheets: hoja Hero ─────────────
hero = [
    {"id": "H-1", "orden": 1, "activo": True, "imagen": imgs("2026-10-1001048024")[0], "alt": "Vista aérea de Panguipulli y su lago, tomada con dron", "lugar": "Panguipulli", "foco": "50% 62%", "estado_dato": "REAL"},
    {"id": "H-2", "orden": 2, "activo": True, "imagen": imgs("2026-09-parcela-borde-ruta-ch203-malalhue")[0], "alt": "Parcela junto a la Ruta CH-203 con la cordillera al fondo", "lugar": "Malalhue · Ruta CH-203", "foco": "50% 58%", "estado_dato": "REAL"},
    {"id": "H-3", "orden": 3, "activo": True, "imagen": imgs("2026-09-09-1000363370")[0], "alt": "Ruta rodeada de campos y arboledas camino a Malalhue, vista aérea", "lugar": "Camino a Malalhue", "foco": "50% 50%", "estado_dato": "REAL"},
]
save("hero.json", hero)

# ───────────── Tema (paleta cálida «Sur») · cada color editable en Sheets: hoja Tema ─────────────
def T(token, claro, oscuro, grupo, desc): return {"token": token, "claro": claro, "oscuro": oscuro, "grupo": grupo, "descripcion": desc}
tema = [
    T("background", "#F6F1E7", "#151F19", "base", "Fondo general de las páginas"),
    T("foreground", "#1F2D24", "#F1EBDD", "base", "Color del texto principal"),
    T("card", "#FFFDF8", "#1E2B23", "base", "Fondo de tarjetas y paneles"),
    T("card-foreground", "#1F2D24", "#F1EBDD", "base", "Texto dentro de tarjetas"),
    T("popover", "#FFFDF8", "#1E2B23", "base", "Fondo de menús flotantes"),
    T("popover-foreground", "#1F2D24", "#F1EBDD", "base", "Texto de menús flotantes"),
    T("primary", "#A94A27", "#E3AE57", "acento", "Color de botones y enlaces destacados (terracota / miel)"),
    T("primary-foreground", "#FFFFFF", "#1F2D24", "acento", "Texto sobre botones destacados"),
    T("secondary", "#E9E1CF", "#26372D", "base", "Fondos secundarios"),
    T("secondary-foreground", "#1F2D24", "#F1EBDD", "base", "Texto sobre fondos secundarios"),
    T("muted", "#EFE8D8", "#1C2820", "base", "Fondos suaves"),
    T("muted-foreground", "#5B5E4C", "#B9B49F", "base", "Texto secundario"),
    T("accent", "#E4DBC3", "#2C4034", "base", "Fondo al pasar el cursor"),
    T("accent-foreground", "#1F2D24", "#F1EBDD", "base", "Texto al pasar el cursor"),
    T("destructive", "#B42318", "#FF9B8A", "estado", "Errores y avisos graves"),
    T("border", "rgb(31 45 36 / 16%)", "rgb(241 235 221 / 14%)", "base", "Bordes"),
    T("input", "rgb(31 45 36 / 28%)", "rgb(241 235 221 / 20%)", "base", "Borde de campos de formulario"),
    T("ring", "#A94A27", "#E3AE57", "acento", "Anillo de foco (accesibilidad)"),
    T("godben", "#2F5D3A", "#E3AE57", "marca", "Color de marca Godben"),
    T("godben-foreground", "#F6F1E7", "#1F2D24", "marca", "Texto sobre el color Godben"),
    T("pastosur", "#5B7F2E", "#9CC46A", "marca", "Color de marca Pasto Sur"),
    T("pastosur-foreground", "#FFFFFF", "#1B2410", "marca", "Texto sobre el color Pasto Sur"),
    T("glass", "rgb(255 253 248 / 82%)", "rgb(30 43 35 / 78%)", "base", "Fondo de paneles translúcidos"),
    T("glass-border", "rgb(31 45 36 / 14%)", "rgb(241 235 221 / 14%)", "base", "Borde de paneles translúcidos"),
    T("hero-night", "#14231A", "#0F1812", "base", "Color bajo la portada mientras carga la foto"),
    T("c-lago", "#1F3A2D", "#1F3A2D", "paleta", "Verde profundo (secciones oscuras)"),
    T("c-bosque", "#2F5D3A", "#2F5D3A", "paleta", "Verde bosque"),
    T("c-nieve", "#F6F1E7", "#F6F1E7", "paleta", "Crema (texto sobre secciones oscuras)"),
    T("c-alba", "#E3AE57", "#E3AE57", "paleta", "Miel (acento sobre secciones oscuras)"),
    T("c-lenga", "#A94A27", "#A94A27", "paleta", "Terracota de lenga"),
    T("c-niebla", "#CDC7B1", "#CDC7B1", "paleta", "Beige niebla (texto suave sobre oscuro)"),
    T("radius", "0.75rem", "0.75rem", "forma", "Redondeo base de tarjetas y botones"),
]
for _t in tema: _t["id"] = _t["token"]
save("tema.json", tema)

# ───────────── Redes destacadas (embebidas con consentimiento) · hoja Redes_Destacados ─────────────
redes_destacadas = [
    {"id": "RD-1", "orden": 1, "red": "Facebook", "modo": "pagina", "url": "https://www.facebook.com/godbenasesorias/", "titulo": "Godben en Facebook", "activo": True, "estado_dato": "REAL"},
    {"id": "RD-2", "orden": 2, "red": "Instagram", "modo": "enlace", "url": "https://www.instagram.com/godbenasesorias/", "titulo": "@godbenasesorias en Instagram", "activo": True, "estado_dato": "REAL"},
    {"id": "RD-3", "orden": 3, "red": "Instagram", "modo": "publicacion", "url": "", "titulo": "PENDIENTE: pega aquí el enlace de una publicación destacada (https://www.instagram.com/p/XXXX/)", "activo": False, "estado_dato": "PENDIENTE"},
    {"id": "RD-4", "orden": 4, "red": "Instagram", "modo": "publicacion", "url": "", "titulo": "PENDIENTE: segunda publicación destacada", "activo": False, "estado_dato": "PENDIENTE"},
    {"id": "RD-5", "orden": 5, "red": "TikTok", "modo": "enlace", "url": "", "titulo": "PENDIENTE: cuenta de TikTok", "activo": False, "estado_dato": "PENDIENTE"},
]
save("redes_destacadas.json", redes_destacadas)

# ───────────── Menú ─────────────
menu = [
    {"orden": 1, "etiqueta": "Propiedades", "ruta": "/propiedades/", "grupo": "primario", "icono": "map-pinned"},
    {"orden": 2, "etiqueta": "Servicios", "ruta": "/servicios/", "grupo": "primario", "icono": "handshake"},
    {"orden": 3, "etiqueta": "Taller del Sueño", "ruta": "/taller/", "grupo": "primario", "icono": "hammer"},
    {"orden": 4, "etiqueta": "Pasto Sur", "ruta": "/pasto-sur/", "grupo": "primario", "icono": "trees"},
    {"orden": 5, "etiqueta": "Contacto", "ruta": "/contacto/", "grupo": "primario", "icono": "message-circle"},
    {"orden": 6, "etiqueta": "Compra sin sorpresas", "ruta": "/compra-sin-sorpresas/", "grupo": "secundario", "icono": "shield-check"},
    {"orden": 7, "etiqueta": "Nosotros", "ruta": "/nuestra-empresa/", "grupo": "secundario", "icono": "users"},
    {"orden": 8, "etiqueta": "Noticias", "ruta": "/noticias/", "grupo": "secundario", "icono": "newspaper"},
    {"orden": 9, "etiqueta": "Zonas", "ruta": "/zonas/", "grupo": "secundario", "icono": "mountain"},
    {"orden": 10, "etiqueta": "Ingresar", "ruta": "/portal/", "grupo": "acceso", "icono": "log-in"},
]
save("menu.json", menu)

# ───────────── Servicios ─────────────
beneficios = ["Asesoría personalizada", "Conocimiento del mercado", "Gestión transparente", "Acompañamiento integral", "Confianza y compromiso"]
consejos = [
    {"titulo": "Consejos para la compra", "texto": "Comprar una parcela es una decisión importante. Define tus necesidades, revisa la ubicación, el acceso, la documentación y el potencial del terreno. En Godben te asesoramos para que realices una inversión segura y con total confianza."},
    {"titulo": "Consejos para la venta", "texto": "Una buena presentación y una tasación adecuada son clave para vender con éxito. Contar con toda la documentación al día y una estrategia de comercialización profesional aumentará las posibilidades de concretar una venta rápida y al mejor precio."},
    {"titulo": "Consejos para arrendar", "texto": "Antes de arrendar una propiedad, verifica las condiciones del contrato, define claramente los derechos y obligaciones de ambas partes y asegúrate de contar con respaldo profesional. Una buena gestión brinda seguridad tanto al propietario como al arrendatario."},
]
servicios = [
    {"id": "S-001", "slug": "asesoria-de-corretaje", "url_original": "/servicio/asesoria-de-corretaje/", "orden": 1, "icono": "compass",
     "titulo": "Asesoría de Corretaje",
     "resumen": "Conocemos el valor de invertir en el sur de Chile y ponemos nuestra experiencia al servicio de cada cliente. Te guiamos durante todo el proceso para que inviertas con seguridad y confianza.",
     "cuerpo": "En Godben brindamos un servicio de corretaje inmobiliario basado en la confianza, la transparencia y el conocimiento del mercado local. Asesoramos a nuestros clientes en la compra, venta y gestión de propiedades y parcelas en la Región de Los Ríos, incluyendo Panguipulli, Lanco, Malalhue y alrededores, acompañándolos en cada etapa para que tomen decisiones seguras e informadas.",
     "intro_beneficios": "Nuestro compromiso es entregar una atención cercana y personalizada, comprendiendo las necesidades de cada cliente para ofrecer soluciones inmobiliarias a su medida. Trabajamos con profesionalismo y dedicación para que cada operación se desarrolle de manera segura, transparente y con total confianza.",
     "beneficios": beneficios, "consejos": consejos, "imagen": imgs("2026-10-1001048021"), "alt": "Vista aérea de la ruta y las casas de un sector de Panguipulli"},
    {"id": "S-002", "slug": "compra-y-venta-de-propiedades", "url_original": "/servicio/compra-y-venta-de-propiedades/", "orden": 2, "icono": "home",
     "titulo": "Compra y Venta de Propiedades",
     "resumen": "Ponemos a tu disposición nuestra experiencia y conocimiento del mercado inmobiliario para ayudarte a concretar la compra o venta de tu propiedad con total tranquilidad.",
     "cuerpo": "En Godben somos especialistas en la compra y venta de propiedades. Te acompañamos con una asesoría personalizada y profesional para que encuentres el hogar ideal o vendas tu propiedad de forma segura y al mejor precio.",
     "intro_beneficios": "Te ayudamos a comprar o vender tu casa con confianza. En Godben te asesoramos en cada etapa para lograr una operación segura, rápida y exitosa.",
     "beneficios": beneficios, "consejos": consejos, "imagen": imgs("2026-10-1001048019"), "alt": "Casa con jardín y cierre de madera en Panguipulli"},
    {"id": "S-003", "slug": "compra-y-venta-de-parcelas", "url_original": "/servicio/compra-y-venta-de-parcelas/", "orden": 3, "icono": "trees",
     "titulo": "Compra y Venta de Parcelas",
     "resumen": "Ofrecemos asesoría especializada en compra y venta de propiedades, entregando un servicio confiable, transparente y personalizado de principio a fin.",
     "cuerpo": "En Godben somos especialistas en la compra y venta de parcelas. Te acompañamos en cada etapa del proceso con una asesoría cercana, transparente y personalizada, ayudándote a encontrar la mejor alternativa para vivir, invertir o desarrollar tu proyecto en la Región de Los Ríos.",
     "intro_beneficios": "En Godben trabajamos para que la compra o venta de tu parcela sea un proceso seguro, transparente y sin complicaciones. Te acompañamos en cada etapa con asesoría personalizada, conocimiento del mercado local y un compromiso permanente con tus objetivos.",
     "beneficios": beneficios, "consejos": consejos, "imagen": imgs("2026-09-parcela-borde-ruta-ch203-malalhue"), "alt": "Parcela junto a la Ruta CH-203 con la cordillera al fondo, Malalhue"},
]
save("servicios.json", servicios)

# ───────────── Propiedades ─────────────
CTA_A = "Escríbenos para coordinar una visita o recibir más información. En Godben te asesoramos durante todo el proceso de compra para que inviertas con seguridad y confianza."
CTA_B = "En Godben te asesoramos durante todo el proceso de compra para que inviertas con seguridad y confianza. Contáctanos y agenda una visita."
def P(**k):
    k.setdefault("operacion", "venta"); k.setdefault("estado", "disponible"); k.setdefault("publicada", True)
    k.setdefault("destacada", False); k.setdefault("lat", None); k.setdefault("lng", None); k.setdefault("coordenadas_estado", "PENDIENTE")
    k.setdefault("estado_dato", "REAL"); k.setdefault("cta", CTA_A); k.setdefault("permuta", False)
    return k

propiedades = [
    P(id="P-001", slug="propiedad-urbana-amplio-terreno-panguipulli-ramon-freire", url_original="/proyecto/propiedad-urbana-amplio-terreno-panguipulli-ramon-freire/",
      titulo="Propiedad urbana con amplio terreno en Panguipulli | Ramón Freire", tipo="urbana", comuna="Panguipulli", sector="Ramón Freire 476, Panguipulli",
      sup_terreno_m2=4130, sup_construida_m2=160, precio=21679, moneda="UF", destacada=True, orden=1,
      resumen="Propiedad urbana en calle Ramón Freire, Panguipulli: 4.130 m² de terreno y construcción de madera de 160 m² en dos niveles.",
      descripcion=["Godben | Vida en el Sur presenta esta propiedad urbana ubicada en calle Ramón Freire, en la ciudad de Panguipulli, Región de Los Ríos.",
                   "La propiedad cuenta con una superficie de terreno de 4.130 m² y una construcción de madera de 160 m², distribuida en dos niveles.",
                   "Dispone de una vivienda, amplias áreas exteriores y abundante vegetación.",
                   "Por su ubicación urbana, amplitud y conectividad, constituye una alternativa especialmente atractiva para inversionistas que buscan desarrollar cabañas, un proyecto inmobiliario u otra iniciativa comercial dentro de Panguipulli.",
                   "Valor de venta: UF 21.679. Comercializa Godben | Vida en el Sur."],
      caracteristicas=["Propiedad urbana en venta.", "Ubicación: Ramón Freire 476, Panguipulli.", "Superficie de terreno: 4.130 m².", "Superficie construida: 160 m².",
                       "Construcción de madera distribuida en dos niveles.", "Sin gastos comunes.", "Amplias áreas exteriores y abundante vegetación.",
                       "Potencial para inversión, cabañas o proyecto inmobiliario dentro de Panguipulli."],
      ficha=[["Ubicación", "Panguipulli, Región de Los Ríos"], ["Terreno", "4.130 m²"], ["Construcción", "160 m²"], ["Tipo", "Propiedad urbana"], ["Estructura", "Madera | 2 niveles"]],
      meta_desc="Propiedad urbana en venta en Ramón Freire, Panguipulli, con 4.130 m² de terreno, construcción de madera de 160 m² y atractivo potencial de inversión.",
      cta="Escríbenos para solicitar más información. En Godben te asesoramos durante todo el proceso de compra con atención cercana y profesional.",
      imagenes=["2026-10-1001048019", "2026-10-1001048021", "2026-10-1001048023", "2026-10-1001048024", "2026-10-1001048026", "2026-10-1001048028", "2026-10-1001048032", "2026-10-1001048034", "2026-10-1001048035", "2026-10-1001048037"]),
    P(id="P-002", slug="parcela-borde-ruta-ch-203-malalhue", url_original="/proyecto/parcela-borde-ruta-ch-203-malalhue/",
      titulo="Parcela borde Ruta CH-203 – Malalhue", tipo="parcela", comuna="Lanco", sector="Malalhue",
      sup_terreno_m2=5400, precio=60000000, moneda="CLP", destacada=True, orden=2,
      resumen="Parcela de 5.400 m² a la salida de Malalhue hacia Panguipulli, con acceso inmediato a la Ruta CH-203 y ~50 m de borde de río.",
      descripcion=["EN VENTA hermosa parcela de 5.400 m² ubicada a la salida de Malalhue en dirección a Panguipulli, con excelente conectividad y acceso inmediato a la Ruta CH-203.",
                   "La propiedad combina terreno principalmente plano, vegetación y bosque nativo en su parte posterior, donde además cuenta con aproximadamente 50 metros de borde de río.",
                   "Por su ubicación estratégica, características naturales y acceso expedito, representa una atractiva alternativa para vivienda, inversión turística o desarrollo comercial."],
      caracteristicas=["Superficie total de 5.400 m².", "Aproximadamente 50 metros de borde de río en el fondo.", "Terreno principalmente plano.", "Sector de bosque y vegetación nativa.",
                       "Propiedad completamente cercada.", "Electricidad instalada con medidor.", "Pequeña caseta o leñera.", "Excelente acceso desde Ruta CH-203.",
                       "A pocos minutos de Malalhue.", "Aproximadamente a 15 minutos de Panguipulli y sectores de playa.", "Atractiva para vivienda, inversión turística o desarrollo comercial."],
      ficha=[["Ubicación", "Malalhue, comuna de Lanco, Región de Los Ríos"], ["Superficie", "5.400 m²"], ["Borde de río", "Aproximadamente 50 metros"], ["Entorno", "Terreno plano, bosque y vegetación nativa"], ["Acceso", "Borde Ruta CH-203"]],
      ubicacion_texto="Salida de Malalhue en dirección a Panguipulli, con acceso inmediato a la Ruta CH-203 y excelente conectividad hacia Panguipulli y sectores de playa.",
      meta_desc="Parcela en venta junto a Ruta CH-203 en Malalhue. Revisa ubicación, superficie, precio y antecedentes publicados, y consulta disponibilidad con Godben.",
      imagenes=["2026-09-parcela-borde-ruta-ch203-malalhue", "2026-09-01-1000363364", "2026-09-02-1000363361", "2026-09-03-1000363359", "2026-09-04-1000363357", "2026-09-05-1000363354", "2026-09-06-1000363376", "2026-09-07-1000363375", "2026-09-08-1000363373", "2026-09-09-1000363370", "2026-09-10-1000363367"]),
    P(id="P-003", slug="parcela-con-casa-rustica-en-malalhue-5000-m2", url_original="/proyecto/parcela-con-casa-rustica-en-malalhue-5-000-m%c2%b2/",
      titulo="Parcela con casa rústica en Malalhue | 5.000 m²", tipo="parcela_casa", comuna="Lanco", sector="Malalhue",
      sup_terreno_m2=5000, sup_construida_m2=82, dormitorios=4, banos=1, precio=4160, moneda="UF", destacada=True, orden=3,
      resumen="Parcela de 5.000 m² con casa de ~82 m² en pino Oregón con vigas a la vista, en un sector tranquilo de Malalhue.",
      descripcion=["Parcela de 5.000 m² con casa de aproximadamente 82 m², ubicada en un sector tranquilo de Malalhue, Región de Los Ríos.",
                   "La vivienda fue construida en pino Oregón, tanto en su interior como en el exterior, y cuenta con vigas a la vista que le entregan un estilo rústico y acogedor. Dispone de espacios funcionales para la vida familiar y un terreno con infraestructura para desarrollar una quinta, invernadero o actividades de campo.",
                   "Una excelente alternativa para quienes buscan vivir rodeados de tranquilidad, naturaleza y espacio en el sur de Chile."],
      caracteristicas=["Terreno de 5.000 m².", "Casa de aproximadamente 82 m².", "Construcción en pino Oregón con vigas a la vista.", "Cuatro dormitorios y un baño.", "Estacionamiento para dos vehículos.",
                       "Lavandería y cocina con muebles rústicos.", "Combustión lenta, calefont y termo eléctrico.", "Corredor techado a lo largo y frente de la casa.", "Bodega e invernadero.",
                       "Pequeña quinta y corral para ovejas y cerdos.", "Luz eléctrica y agua potable.", "Sector tranquilo de Malalhue."],
      ficha=[["Ubicación", "Malalhue, Región de Los Ríos"], ["Terreno", "5.000 m²"], ["Construcción", "82 m² aprox."], ["Dormitorios", "4 dormitorios · 1 baño"], ["Entorno", "Tranquilo y rural"]],
      meta_desc="Parcela de 5.000 m² con casa rústica en Malalhue. Revisa la ficha, sus características y disponibilidad, y contacta a Godben para más información.",
      imagenes=["2026-09-01-1000962532", "2026-09-02-1000962535", "2026-09-03-1000962537", "2026-09-04-1000962541", "2026-09-05-1000962542", "2026-09-06-1000962549", "2026-09-07-1000962557", "2026-09-08-1000962570", "2026-09-09-1000962574", "2026-09-10-1000962585"]),
    P(id="P-004", slug="propiedad-de-inversion-con-3-arriendos-panguipulli", url_original="/proyecto/propiedad-de-inversion-con-3-arriendos-panguipulli/",
      titulo="Propiedad de inversión con 3 arriendos – Panguipulli", tipo="inversion", comuna="Panguipulli", sector="Cerca del Terminal de Buses",
      sup_terreno_m2=326, sup_construida_m2=239, precio=4895, moneda="UF", orden=4,
      resumen="Casa principal de dos pisos más tres unidades independientes en arriendo, cerca del Terminal de Buses de Panguipulli.",
      descripcion=["Propiedad urbana en venta, ubicada en un sector de excelente conectividad y muy cerca del Terminal de Buses de Panguipulli.",
                   "Una alternativa ideal para quienes buscan una vivienda principal y, al mismo tiempo, una oportunidad de inversión con ingresos por arriendo. La propiedad cuenta con una construcción principal de dos pisos y tres unidades independientes actualmente destinadas a arriendo: una cabaña en la parte posterior y dos anexos laterales tipo casa o habitación.",
                   "Por su distribución y ubicación, ofrece gran potencial para continuar desarrollando arriendos residenciales, cabañas o departamentos destinados al turismo."],
      caracteristicas=["Superficie de terreno: 326 m².", "Superficie construida aproximada: 239 m².", "Casa principal de dos pisos.", "Tres unidades independientes para arriendo.", "Una cabaña posterior y dos anexos laterales.",
                       "Cercana al Terminal de Buses de Panguipulli.", "Sector urbano con muy buena conectividad.", "Excelente alternativa habitacional y de inversión."],
      ficha=[["Ubicación", "Panguipulli, Región de Los Ríos"], ["Terreno", "326 m²"], ["Construcción", "239 m² aprox."], ["Unidades", "Casa principal + 3 arriendos"], ["Conectividad", "Cercana al Terminal de Buses"]],
      meta_desc="Propiedad de inversión con tres arriendos en Panguipulli. Revisa los antecedentes y características publicadas y consulta disponibilidad directamente con Godben.",
      imagenes=["2026-09-01-1001012075", "2026-09-02-1001012076", "2026-09-03-1001012074", "2026-09-04-1001012073", "2026-09-05-1001012071", "2026-09-06-1001012069"]),
    P(id="P-005", slug="parcela-de-5000-m2-en-purulon-lanco", url_original="/proyecto/parcela-de-5-000-m%c2%b2-en-purulon-lanco/",
      titulo="Parcela de 5.000 m² en Purulón, Lanco", tipo="parcela", comuna="Lanco", sector="Purulón",
      sup_terreno_m2=5000, precio=42000000, moneda="CLP", permuta=True, orden=5,
      resumen="Parcela plana, limpia y cercada de 5.000 m² a pasos de la Ruta CH-203, con estero todo el año y APR en el sector.",
      descripcion=["Hermosa parcela de 5.000 m², ubicada en Purulón, comuna de Lanco, a pocos metros de la Ruta CH-203 que conecta Lanco y Panguipulli. El terreno es plano, limpio y cercado, con muy buen acceso y un entorno tranquilo y rural. Una excelente alternativa para vivir, invertir o proyectar una propiedad en el sur de Chile."],
      caracteristicas=["Terreno plano y limpio.", "Parcela cercada.", "Muy buen acceso, a pocos metros de la Ruta CH-203.", "APR disponible en el sector.", "Poste eléctrico cercano para conexión.",
                       "Estero con agua todo el año al fondo de la parcela.", "Entorno tranquilo y rural.", "Se evalúa permuta por parcela similar en los alrededores de Panguipulli."],
      ficha=[["Ubicación", "Purulón, Lanco, Región de Los Ríos"], ["Superficie", "5.000 m²"], ["Entorno", "Rural, plano y cercado"], ["Agua", "Estero todo el año; APR en el sector"], ["Acceso", "A pocos metros de Ruta CH-203"]],
      meta_desc="Parcela de 5.000 m² en Purulón, comuna de Lanco. Revisa ubicación, características y precio publicado, y consulta su disponibilidad con Godben.",
      imagenes=["2026-09-purulon-catalogo"]),
    P(id="P-006", slug="terreno-comercial-600m2-centro-de-malalhue", url_original="/proyecto/terreno-comercial-600m%c2%b2-centro-de-malalhue/",
      titulo="Terreno comercial 600 m² – Centro de Malalhue", tipo="comercial", comuna="Lanco", sector="Centro de Malalhue",
      sup_terreno_m2=600, precio=110000000, moneda="CLP", orden=6, cta=CTA_B,
      resumen="600 m² (12 × 50 m) en pleno centro comercial de Malalhue, con casa regularizada, segunda construcción y documentación al día.",
      descripcion=["Ubicación privilegiada en pleno centro de Malalhue. Esta propiedad se encuentra en una zona 100% comercial con un alto flujo peatonal diario, ubicada justo frente a panadería de alto movimiento y a pasos de supermercados, fruterías y comercio local.",
                   "Cuenta con una superficie total de 600 m² (12 metros de frente x 50 metros de fondo) e incluye construcciones existentes: una casa principal en el frente (regularizada) y una segunda construcción en la parte posterior.",
                   "Es una gran oportunidad de inversión con alta plusvalía, ideal para desarrollo comercial (locales, minimarket, bodegas, arriendo o proyecto mixto). Su ubicación estratégica asegura visibilidad y flujo constante de clientes. Documentación al día y en orden, lista para transferir."],
      caracteristicas=["Superficie total de 600 m² (12 m x 50 m).", "Ubicación 100% comercial en el centro de Malalhue.", "Casa principal regularizada en el frente.", "Segunda construcción en la parte posterior.",
                       "Alto flujo peatonal diario y visibilidad constante.", "A pasos de supermercados, comercio local y frente a panadería.", "Ideal para locales, minimarket, bodegas o proyecto mixto.", "Documentación al día y en orden lista para transferir."],
      ficha=[["Ubicación", "Centro de Malalhue, Región de Los Ríos"], ["Superficie", "600 m² (12 m x 50 m)"], ["Uso de suelo", "Comercial / Mixto"], ["Construcciones", "Casa frente (regularizada) + segunda construcción"], ["Estado legal", "Documentación al día"]],
      meta_desc="Terreno comercial de 600 m² en el centro de Malalhue, con dos construcciones, alto flujo peatonal y documentación al día.",
      imagenes=["2026-07-centro-de-malalhue-1", "2026-07-centro-de-malalhue-2"]),
    P(id="P-007", slug="parcela-en-venta-flor-del-lago-panguipulli", url_original="/proyecto/parcela-en-venta-flor-del-lago-panguipulli/",
      titulo="Parcela en venta – Flor del Lago, Panguipulli", tipo="parcela", comuna="Panguipulli", sector="Flor del Lago", proyecto_id="PR-001",
      sup_terreno_m2=5000, precio=2800, moneda="UF", destacada=True, orden=7, cta=CTA_B,
      resumen="La única parcela disponible de Flor del Lago con bosque nativo en un deslinde y vistas al Lago Panguipulli y al volcán Mocho-Choshuenco.",
      descripcion=["Vivir en Panguipulli no es solo cambiar de dirección, es cambiar de vida.",
                   "Esta exclusiva parcela de 5.000 m² forma parte del consolidado proyecto Flor del Lago, ubicado a pocos minutos del centro de Panguipulli con acceso directo desde la Ruta Internacional CH-203.",
                   "Es la única parcela actualmente disponible que cuenta con un hermoso entorno de bosque nativo en uno de sus deslindes, entregando privacidad y una conexión única con la naturaleza.",
                   "Desde el terreno se aprecian espectaculares vistas panorámicas al Lago Panguipulli, la isla y el Volcán Mocho-Choshuenco.",
                   "Ideal para quienes buscan tranquilidad, naturaleza y una excelente inversión en el sur de Chile."],
      caracteristicas=["Parcela de 5.000 m².", "Bosque nativo en uno de sus deslindes.", "Vista panorámica al Lago Panguipulli.", "Vista al Volcán Mocho-Choshuenco.", "Excelente conectividad.", "A pocos minutos del centro.", "Acceso desde Ruta Internacional CH-203.", "Ideal para vivienda o inversión."],
      ficha=[["Ubicación", "Panguipulli, Región de Los Ríos"], ["Superficie", "5.000 m²"], ["Entorno", "Bosque nativo"], ["Acceso", "Ruta Internacional CH-203"], ["Vista", "Lago Panguipulli y Volcán Mocho-Choshuenco"]],
      meta_desc="Parcela de 5.000 m² en Flor del Lago, Panguipulli, con bosque nativo, vista al lago y al volcán Mocho-Choshuenco, y acceso por Ruta CH-203.",
      imagenes=["2026-07-flor-del-lago-1", "2026-07-flor-del-lago-2"]),
    P(id="P-008", slug="parcela-con-casa-en-ruta-ch-203-1-ha", url_original="/proyecto/parcela-con-casa-en-ruta-ch-203-1-ha/",
      titulo="Parcela con casa en Ruta CH-203 | 1 ha", tipo="parcela_casa", comuna="Lanco", sector="Ruta CH-203, entre Lanco y Panguipulli",
      sup_terreno_m2=10000, dormitorios=5, banos=3, precio=160000000, moneda="CLP", orden=8,
      resumen="Hectárea con casa de 5 dormitorios y 3 baños, quincho, invernadero y frutales, al borde de la Ruta CH-203: 10 min de Lanco y 20 min de Panguipulli.",
      descripcion=["Hermosa parcela de 1 hectárea (10.000 m²) ubicada al borde de la ruta internacional CH-203, con excelente conectividad entre Lanco y Panguipulli.",
                   "Un lugar ideal para quienes buscan vivir en el sur con tranquilidad, naturaleza y fácil acceso.",
                   "Ubicada en un punto estratégico: a solo 10 minutos de Lanco, 20 minutos de Panguipulli y con acceso directo por ruta principal. Una propiedad muy completa, perfecta para vivir, descansar o desarrollar un proyecto familiar en el sur de Chile."],
      caracteristicas=["Casa principal con 5 dormitorios y 3 baños.", "Amplio living comedor y cocina sureña espaciosa.", "Espacio cerrado contiguo ideal como quincho.", "Invernadero, bodega y leñera.", "Árboles frutales y áreas verdes consolidadas.",
                       "Jardín formado que entrega armonía y privacidad.", "Acceso directo por Ruta Internacional CH-203.", "A 10 min de Lanco y 20 min de Panguipulli."],
      ficha=[["Ubicación", "Ruta CH-203, Lanco – Panguipulli"], ["Superficie", "1 hectárea (10.000 m²)"], ["Distribución", "5 dorm. / 3 baños / quincho"], ["Entorno", "Jardín, frutales, invernadero"], ["Acceso", "Borde de Ruta CH-203"]],
      meta_desc="Parcela con casa de 1 hectárea en Ruta CH-203. Revisa las características y antecedentes publicados y consulta disponibilidad directamente con Godben.",
      imagenes=["2026-07-casa-1", "2026-07-casa--2"]),
    P(id="P-009", slug="parcelas-con-vista-al-lago-flor-del-lago", url_original="/proyecto/parcelas-con-vista-al-lago/",
      titulo="Parcelas con vista al lago – Flor del Lago, Panguipulli", tipo="parcela", comuna="Panguipulli", sector="Flor del Lago (a 2 km del centro)", proyecto_id="PR-001",
      sup_terreno_m2=5000, precio=2500, moneda="UF", destacada=True, orden=9, cta=CTA_B,
      resumen="Parcelas de 5.000 m² en Flor del Lago a 2 km del centro de Panguipulli: agua y electricidad soterrada operativas, acceso controlado con portón por app.",
      descripcion=["Vivir en Panguipulli no es solo cambiar de dirección… es cambiar de vida.",
                   "Flor del Lago es un proyecto consolidado, ubicado en un sector estratégico y de alta plusvalía, al borde de la Ruta Internacional CH-203 y a solo 2 km del centro de Panguipulli. Cuenta con conectividad inmediata, acceso directo y un entorno natural privilegiado.",
                   "Parcelas de 5.000 m² con lomaje suave y espectaculares vistas al Lago Panguipulli, la cordillera y los volcanes. Un lugar donde la naturaleza, la seguridad y la proyección de inversión se unen en un solo proyecto.",
                   "Pensado para quienes valoran la tranquilidad, seguridad y calidad de vida sin perder conexión con la ciudad. Ideal para primera vivienda, segunda vivienda o inversión con visión a largo plazo."],
      caracteristicas=["Parcelas de 5.000 m².", "Vista al lago, volcanes y cordillera.", "Terrenos con lomaje suave y excelente orientación.", "Agua potable lista y operativa.", "Electricidad soterrada lista y operativa.", "Caminos interiores consolidados.",
                       "Acceso controlado con cámaras de seguridad.", "Portón eléctrico automatizado con apertura por app móvil.", "A solo 2 km del centro de Panguipulli."],
      ficha=[["Ubicación", "Panguipulli (a 2 km del centro)"], ["Superficie", "5.000 m²"], ["Servicios", "Agua y luz soterrada operativas"], ["Seguridad", "Portón eléctrico por app y cámaras"], ["Vista", "Lago Panguipulli y volcanes"]],
      meta_desc="Parcelas de 5.000 m² en Flor del Lago, a 2 km del centro de Panguipulli, con vista al lago, servicios operativos y acceso controlado.",
      imagenes=["2025-08-flor-1", "2025-08-flor-2"]),
]
for p in propiedades:
    p["imagenes"] = imgs(*p["imagenes"])
    p["tiene_fotos"] = bool(p["imagenes"])
    # Ilustraciones generadas (firma 2752×1536 / 1376×768): NO son fotos del terreno → se rotulan «Imagen referencial».
    p["imagen_referencial"] = bool(p["imagenes"]) and all((i["w"], i["h"]) in ((2752, 1536), (1376, 768)) for i in p["imagenes"])
save("propiedades.json", propiedades)
save("proyectos.json", [{"id": "PR-001", "slug": "flor-del-lago", "nombre": "Flor del Lago", "comuna": "Panguipulli",
                         "descripcion": "Proyecto consolidado de parcelas de 5.000 m² a 2 km del centro de Panguipulli, al borde de la Ruta CH-203, con vistas al lago y los volcanes."}])

# ───────────── Zonas (landing /parcelas-panguipulli-lanco-los-rios/) ─────────────
zonas = [
    {"id": "Z-001", "slug": "panguipulli", "nombre": "Panguipulli y alrededores", "comuna": "Panguipulli",
     "descripcion": "Atendemos búsquedas de parcelas, terrenos y otras propiedades en la comuna de Panguipulli y sectores cercanos dentro de nuestra zona de trabajo."},
    {"id": "Z-002", "slug": "lanco", "nombre": "Lanco y alrededores", "comuna": "Lanco",
     "descripcion": "También gestionamos oportunidades inmobiliarias en la comuna de Lanco y sus alrededores, incluyendo publicaciones ubicadas en Purulón cuando existe disponibilidad."},
    {"id": "Z-003", "slug": "malalhue", "nombre": "Malalhue", "comuna": "Lanco", "descripcion": "Sector parte de la cobertura territorial de Godben. La disponibilidad cambia: revisa las fichas publicadas o consulta por una ubicación específica."},
    {"id": "Z-004", "slug": "melefquen", "nombre": "Melefquén", "comuna": "Panguipulli", "descripcion": "Sector parte de la cobertura territorial de Godben. La disponibilidad cambia: revisa las fichas publicadas o consulta por una ubicación específica."},
    {"id": "Z-005", "slug": "purulon", "nombre": "Purulón", "comuna": "Lanco", "descripcion": "Sector parte de la cobertura territorial de Godben. La disponibilidad cambia: revisa las fichas publicadas o consulta por una ubicación específica."},
    {"id": "Z-006", "slug": "huellahue", "nombre": "Huellahue", "comuna": "Panguipulli", "descripcion": "Sector parte de la cobertura territorial de Godben. La disponibilidad cambia: revisa las fichas publicadas o consulta por una ubicación específica."},
    {"id": "Z-007", "slug": "los-tallos", "nombre": "Los Tallos", "comuna": "Panguipulli", "descripcion": "Sector parte de la cobertura territorial de Godben. La disponibilidad cambia: revisa las fichas publicadas o consulta por una ubicación específica.",
     "nota_revision": "La comuna de cada sector menor (Melefquén, Huellahue, Los Tallos) no figura en el sitio original: se asignó por conocimiento general; confirmar."},
]
save("zonas.json", zonas)

faq = [
    {"id": "F-001", "orden": 1, "pregunta": "¿En qué zonas trabaja Godben?", "respuesta": "Trabajamos en Panguipulli y alrededores, Lanco y alrededores, Malalhue, Melefquén, Purulón, Huellahue y Los Tallos, en la Región de Los Ríos."},
    {"id": "F-002", "orden": 2, "pregunta": "¿Puedo consultar si vivo en otra región de Chile?", "respuesta": "Sí. Puedes contactarnos por WhatsApp, teléfono o mediante el formulario del sitio para consultar las propiedades disponibles y coordinar una conversación con el equipo."},
    {"id": "F-003", "orden": 3, "pregunta": "¿Dónde reviso precios y superficies?", "respuesta": "Los datos comerciales deben revisarse directamente en cada ficha publicada. Si necesitas confirmar información, contáctanos antes de tomar una decisión."},
    {"id": "F-004", "orden": 4, "pregunta": "¿Cómo sé qué propiedades continúan disponibles?", "respuesta": "Consulta el catálogo de propiedades y escríbenos indicando la ficha que te interesa. La disponibilidad puede cambiar."},
]
save("faq.json", faq)

# ───────────── Testimonios ─────────────
NOTA_T = "REVISAR: la foto del sitio original es de demostración del tema; confirmar que es cliente real y autorizó publicar. El texto corto de las páginas de servicio hablaba de jardinería («Pasto Sur»)."
testimonios = [
    {"id": "T-001", "nombre": "Claudia Contreras", "lugar": "Panguipulli", "empresa_id": "godben", "verificado": False, "publicado": True,
     "texto": "Llevaba meses buscando una oportunidad comercial con buena ubicación y plusvalía en la Región de Los Ríos. Con el equipo de Godben la gestión fue rápida y muy transparente; la propiedad tenía toda la documentación al día tal como lo prometieron y el proceso de firma salió sin ningún contratiempo. Gran asesoría profesional.",
     "texto_original_pastosur": "Terminaron el trabajo a tiempo y quedó mejor de lo esperado. Estamos muy satisfechos.", "nota_revision": NOTA_T},
    {"id": "T-002", "nombre": "Rodrigo Salazar", "lugar": "Lanco", "empresa_id": "godben", "verificado": False, "publicado": True,
     "texto": "Comprar una propiedad ya construida a distancia daba un poco de susto, pero la transparencia de Godben hizo toda la diferencia. Nos coordinaron las visitas sin problemas, resolvieron cada duda sobre la casa y el terreno, y nos acompañaron hasta la entrega final. Quedamos felices con nuestro nuevo hogar y el entorno natural.",
     "texto_original_pastosur": "Excelente trabajo, excelente mano de obra. El trabajo fue impecable, minucioso y profesional.", "nota_revision": NOTA_T},
    {"id": "T-003", "nombre": "Andrés Barra", "lugar": "Malalhue", "empresa_id": "godben", "verificado": False, "publicado": True,
     "texto": "Queríamos un refugio familiar en el sur para descansar los fines de semana. Desde el primer contacto en la web nos guiaron paso a paso, recomendándonos la opción que mejor se ajustaba a lo que buscábamos en cuanto a conectividad y seguridad. Muy agradecidos por la dedicación y el profesionalismo durante todo el flujo de compra.",
     "texto_original_pastosur": "Increíble diseño de nuestra parcela. Pasto Sur ha sido una solución total, son muy profesionales.", "nota_revision": NOTA_T},
    {"id": "T-004", "nombre": "Carolina y Felipe", "lugar": "Malalhue", "empresa_id": "godben", "verificado": False, "publicado": True,
     "texto": "Buscábamos un terreno con vista al lago para construir nuestra casa definitiva y el proceso con Godben fue impecable. Nos transmitieron mucha tranquilidad desde el primer día, explicándonos claramente los deslindes, accesos y la factibilidad de agua y luz. La atención fue muy personalizada y cercana. ¡Totalmente recomendados para quienes quieren dar el paso de irse al sur!",
     "texto_original_pastosur": "Pasto Sur me ayudó a transformar mi parcela en un espacio limpio, ordenado y agradable. Su servicio fue puntual, profesional y de excelente calidad.",
     "nota_revision": NOTA_T + " El slug original era «marta-y-luis-alvarado» (nombre distinto)."},
]
save("testimonios.json", testimonios)

# ───────────── Noticias ─────────────
noticias = [
    {"id": "N-001", "slug": "auge-de-parcelas-sostenibles-en-los-lagos", "url_original": "/auge-de-parcelas-sostenibles-en-los-lagos-impulsa-la-necesidad-de-asesoria-especializada/",
     "titulo": "Auge de parcelas sostenibles en Los Lagos impulsa la necesidad de asesoría especializada", "fecha": "2026-07-23", "autor": "admin", "categoria": "Noticias", "publicada": True,
     "imagen": imgs("2026-07-noticia-1-1"), "externa": True,
     "resumen": "PUERTO VARAS, Chile — El mercado de propiedades en la Región de Los Lagos está experimentando una transformación sin precedentes…",
     "cuerpo": ["PUERTO VARAS, Chile — El mercado de propiedades en la Región de Los Lagos está experimentando una transformación sin precedentes, marcada por una demanda masiva de parcelas de agrado con enfoque en la sostenibilidad y la conservación. Según datos recientes de las principales corredoras de la zona, las búsquedas de terrenos que incluyen bosque nativo, acceso controlado a agua y normativas internas de protección ambiental han aumentado un 45% en el último año.",
                "Este fenómeno ha generado un cuello de botella para los compradores que no cuentan con asesoría especializada. «Muchos clientes llegan buscando un sueño ecológico, pero desconocen las complejidades legales de los derechos de agua, el cambio de uso de suelo o los planes de manejo forestal requeridos para construir sin dañar», explica Carmen Gloria Cerda, presidenta del gremio local de corredores. Las empresas de corretaje que han integrado departamentos de asesoría técnico-legal están liderando las operaciones exitosas, garantizando que la inversión sea segura y ambientalmente responsable. Se proyecta que esta tendencia de «lujo sustentable» duplique la plusvalía de ciertos sectores en la cuenca del Lago Llanquihue para fines de 2026."],
     "nota_revision": "Región de Los Lagos (no Los Ríos). Cifras y cita sin fuente verificable. Decidir: retirar, reemplazar por contenido propio o dejar como lectura externa."},
    {"id": "N-002", "slug": "transformacion-digital-del-corretaje-en-la-patagonia", "url_original": "/transformacion-digital-del-corretaje-en-la-patagonia-uniendo-tecnologia-y-cercania/",
     "titulo": "Transformación digital del corretaje en la Patagonia: uniendo tecnología y cercanía", "fecha": "2026-06-09", "autor": "admin", "categoria": "Noticias", "publicada": True,
     "imagen": imgs("2026-06-noticia-1-2"), "externa": True,
     "resumen": "COYHAIQUE, Chile — La Región de Aysén, conocida por su belleza indómita y propiedades de gran extensión, está viviendo una…",
     "cuerpo": ["COYHAIQUE, Chile — La Región de Aysén, conocida por su belleza indómita y propiedades de gran extensión, está viviendo una revolución silenciosa en la forma en que se compran y venden bienes raíces. El corretaje tradicional está dando paso a un modelo híbrido donde la transformación digital y la asesoría personalizada en terreno son inseparables. Empresas líderes en la zona han reportado un aumento del 60% en cierres de operaciones con clientes internacionales y de Santiago gracias al uso intensivo de tecnologías de visualización y gestión remota.",
                "«En la Patagonia, las distancias son enormes; una propiedad puede estar a horas de la ciudad más cercana», comenta Ricardo Lagos, fundador de una corredora tecnológica en Coyhaique. «Hoy, la primera visita es virtual: usamos tours 360°, drones de alta resolución y modelos digitales del terreno. Sin embargo, el cierre de la operación sigue requiriendo que nuestro asesor verifique en persona la conectividad, los deslindes y la realidad vecinal». Este nuevo enfoque permite a los inversores tomar decisiones informadas sin múltiples viajes, mientras que los vendedores obtienen una exposición global de sus propiedades. La implementación exitosa de estas herramientas, combinada con la asesoría experta sobre la realidad patagónica, está redefiniendo el estándar de profesionalismo en el extremo sur del país."],
     "nota_revision": "Región de Aysén. Cifra y cita sin fuente verificable. Misma decisión que N-001."},
    {"id": "N-003", "slug": "fortalecen-el-emprendimiento-femenino-en-panguipulli-viraliza-los-rios", "url_original": "/fortalecen-el-emprendimiento-femenino-en-panguipulli-a-traves-del-programa-viraliza-los-rios/",
     "titulo": "Fortalecen el emprendimiento femenino en Panguipulli a través del programa «Viraliza Los Ríos»", "fecha": "2026-03-20", "autor": "admin", "categoria": "Noticias", "publicada": True,
     "imagen": imgs("2026-01-noticia-1-3"), "externa": False,
     "resumen": "PANGUIPULLI, Chile — En un esfuerzo por impulsar la economía local y poner en valor la identidad cultural de la zona, concluyó con éxito el programa «Viraliza Los Ríos: Raíces Creativas»…",
     "cuerpo": ["PANGUIPULLI, Chile — En un esfuerzo por impulsar la economía local y poner en valor la identidad cultural de la zona, concluyó con éxito el programa «Viraliza Los Ríos: Raíces Creativas», una iniciativa que benefició directamente a mujeres artesanas de las comunas de Panguipulli y Los Lagos.",
                "El programa, apoyado por Corfo, se centró en entregar herramientas de formación en innovación, gestión de negocios y creación de redes. Durante el primer semestre de 2026, las participantes asistieron a diversos talleres diseñados para fortalecer sus capacidades emprendedoras, permitiéndoles mejorar la comercialización de sus productos y desarrollar modelos de negocio más sostenibles en el tiempo.",
                "«Esta iniciativa no solo busca mejorar los ingresos de las artesanas, sino también preservar y difundir los saberes tradicionales que forman parte del patrimonio de nuestra región», destacaron desde la organización del evento. La ceremonia de cierre sirvió como vitrina para exponer los avances de los proyectos y celebrar el empuje de las mujeres de Panguipulli en el ámbito del emprendimiento creativo."],
     "nota_revision": "Local (Panguipulli). Conservar; agregar fuente/enlace al programa."},
]
for _n in noticias: _n["imagen_tipo"] = "ilustracion"   # confirmar con el cliente; reemplazar por fotos reales
save("noticias.json", noticias)

# ───────────── Páginas (textos largos) ─────────────
paginas = {
    "nuestra-empresa": {
        "titulo": "Nuestra empresa", "subtitulo": "Quiénes somos",
        "parrafos": [
            "Godben | Vida en el Sur, es una empresa integrada por profesionales de la zona que en sus áreas específicas cuentan con más de 20 años de experiencia, trabajando para nuestros clientes en las regiones de Los Ríos y Araucanía en el Corretaje de Propiedades. Ofreciendo a nuestros clientes servicios integrales con asesorías de calidad y personalizadas.",
            "Nuestra historia nace del conocimiento profundo de nuestra tierra y de la confianza de nuestros clientes. Durante años, nos hemos dedicado al mercado inmobiliario y a la asesoría en la hermosa Región de Los Ríos, abarcando comunas clave como Panguipulli, Lanco y sus alrededores. Nos dimos cuenta de que adquirir o vender una propiedad en el sur no es simplemente un trámite comercial o de legalidades: es un paso fundamental en la vida de cada persona y familia.",
            "Por eso, en Godben integramos una asesoría integral y cercana que acompaña a nuestros clientes en cada etapa del proceso, garantizando el máximo profesionalismo, rigurosidad jurídica y un trato personalizado de principio a fin. Conocemos el sur, entendemos las particularidades de la tierra y nos apasiona conectar a las personas con el lugar donde proyectan su futuro.",
            "Siempre les decimos a quienes confían en nosotros que adquirir un terreno o parcela en el sur no es solo comprar metros cuadrados: es invertir en una mejor calidad de vida y resguardar un sueño. Nuestro compromiso es liberarte de incertidumbres y trámites complejos para que disfrutes con tranquilidad de este proceso, sabiendo que tu inversión está en las mejores manos.",
            "Esa es nuestra misión: ser tu aliado estratégico y humano en el corretaje y la asesoría inmobiliaria, aportando valor y dedicación en cada proyecto.",
        ],
        "firma": {"nombre": "Fernando Godoy Benavente", "cargo": "Fundador Godben | Vida en el Sur"},
        "cifras": [{"valor": "20+", "etiqueta": "Años de experiencia"}, {"valor": "635+", "etiqueta": "Casos de éxito"}, {"valor": "3", "etiqueta": "Equipo de trabajo"}, {"valor": "2010+", "etiqueta": "Clientes felices"}],
        "nota_revision": "Cifras no verificadas y mutuamente inconsistentes (2010+ clientes con equipo de 3). La sección «Equipo» original era texto de plantilla (Mead Eldridge / Landscaper / Gardenhub.com) y NO se migra.",
    },
    "parcelas-zonas": {
        "titulo": "Parcelas en Panguipulli, Lanco y Región de Los Ríos",
        "intro": ["¿Buscas parcelas o propiedades en la Región de Los Ríos desde Santiago, Concepción u otra zona de Chile? En Godben te ayudamos a conocer alternativas en Panguipulli, Lanco y los sectores donde trabajamos, con información clara y atención directa.",
                  "Nuestra zona de trabajo comprende Panguipulli y alrededores, comuna de Panguipulli; Lanco y alrededores, comuna de Lanco; Malalhue, Melefquén, Purulón, Huellahue y Los Tallos."],
        "secciones": [
            {"titulo": "Parcelas y propiedades en Panguipulli, Lanco y alrededores", "texto": ["La búsqueda de una propiedad a distancia exige información fácil de revisar y un contacto confiable. Por eso reunimos nuestras publicaciones en un catálogo actualizado, donde puedes consultar la ubicación indicada, superficie, precio y características informadas para cada propiedad.", "Si una alternativa te interesa, puedes conversar directamente con Godben para resolver dudas y coordinar los siguientes pasos. No es necesario vivir en la Región de Los Ríos para iniciar una consulta."]},
            {"titulo": "Comprar una parcela desde otra región", "texto": ["Puedes comenzar revisando las fichas disponibles y enviándonos el enlace de la propiedad que te interesa. Indícanos la zona que prefieres, el tipo de propiedad que buscas y tus principales dudas. El equipo de Godben podrá orientarte según la información de cada publicación y coordinar una conversación o visita.", "Antes de tomar una decisión, revisa cuidadosamente los antecedentes específicos informados para la propiedad, su ubicación, accesos, superficie, servicios declarados y documentación disponible. Cada inmueble es diferente y debe evaluarse por sus propios antecedentes."]},
        ],
        "cierre": {"titulo": "Conversemos sobre la propiedad que buscas", "texto": "Cuéntanos si buscas una parcela, casa, terreno u otra propiedad y en qué sector prefieres comprar. Te responderemos con la información disponible para ayudarte a avanzar con mayor claridad."},
    },
}
save("paginas.json", paginas)


# ───────────── Checklist «Compra sin sorpresas» (preguntas; no afirman datos) ─────────────
CK = [
 ("legal", "Legal y trámites", [
   "¿El vendedor es el dueño inscrito y el título está al día en el Conservador?",
   "¿Existen hipotecas, prohibiciones, embargos o servidumbres sobre el predio?",
   "¿Los deslindes están claros y el cierre coincide con el plano?",
   "¿El predio se subdividió conforme a la norma de predios rústicos y tiene plano de subdivisión aprobado?",
   "¿Cuál es el uso de suelo permitido y qué se puede construir?",
   "¿Hay contribuciones o deudas pendientes?"]),
 ("agua", "Agua, luz y saneamiento", [
   "¿De dónde saldrá el agua: pozo, vertiente, agua potable rural u otra? ¿Hay derechos de agua inscritos?",
   "¿Existe empalme eléctrico o cuánto falta para llegar a la red y cuánto demora?",
   "¿Cómo se resolverán aguas servidas (fosa séptica, alcantarillado) y qué exige la autoridad?",
   "¿Qué calefacción se usará en invierno y cómo se abastece de leña o combustible?"]),
 ("acceso", "Camino y acceso", [
   "¿El camino es público o privado y quién lo mantiene?",
   "¿Cómo está el camino en invierno (barro, nieve, crecidas) y qué vehículo conviene?",
   "¿Cuánto tarda llegar al supermercado, colegio, centro de salud y bomberos en un día normal y en invierno?"]),
 ("riesgos", "Riesgos del entorno", [
   "¿El terreno o sus alrededores se anegan o inundan en temporadas de lluvia? ¿Qué dicen los mapas oficiales y los vecinos?",
   "¿Hay riesgo de incendio forestal, deslizamientos o actividad volcánica o sísmica en la zona?",
   "¿Cómo son las heladas, el viento y la humedad, y cómo afectan la casa y el jardín?"]),
 ("vida", "Vida diaria y vecindario", [
   "¿Hay cobertura de internet y celular suficientes para trabajar o estudiar?",
   "¿Cómo es el vecindario: ruido, animales, actividades productivas, vistas que podrían cambiar?",
   "¿Qué seguridad existe en el sector (cierre, portería, patrullaje) y qué medidas conviene tomar?",
   "¿Hay transporte público o dependerás siempre de un vehículo?"]),
 ("costos", "Costos que suelen olvidarse", [
   "¿Cuánto costará el pozo, el estanque, el empalme, el cierre y el camino interior?",
   "¿Qué costos habrá de escritura, notaría, Conservador, contribuciones y seguros?",
   "¿Cuánto costará mantener la parcela cada año (corte de pasto, poda, cortafuegos)?",
   "¿Hay gastos comunes o cuotas del loteo?"]),
 ("obra", "Construcción y plazos", [
   "¿Cuántos meses toman permisos, obra y habilitación de servicios hasta poder vivir ahí?",
   "¿La pendiente y el suelo exigen fundaciones o movimiento de tierra especiales?",
   "¿Dónde conviene ubicar casa, acceso, estacionamiento, quincho, huerta y piscina según sol, viento y pendiente?"]),
 ("futuro", "A futuro", [
   "¿Podrás ampliar la casa o construir una segunda vivienda?",
   "¿Se puede arrendar o vender fácilmente si cambian tus planes?",
   "¿Cómo se espera que cambie el entorno en los próximos años?"]),
]
checklist = [{"id": f"CK-{i+1:02d}", "categoria_id": cid, "categoria": cat, "pregunta": q, "estado_dato": "REAL"}
             for cid, cat, qs in CK for i, q in enumerate([x for c in CK for x in c[2]]) if False]
n = 0; checklist = []
for cid, cat, qs in CK:
    for q in qs:
        n += 1; checklist.append({"id": f"CK-{n:02d}", "categoria_id": cid, "categoria": cat, "pregunta": q})
save("checklist.json", checklist)


# ───────────── TARS-GB: intenciones (editables en Sheets; {{tokens}} los resuelve el motor) ─────────────
tars = [
 {"id": "T-01", "palabras": ["hola", "buenas", "buenos dias", "buenas tardes", "buenas noches", "que tal"], "respuesta": "¡Hola! Soy TARS-GB, el asistente de Godben. Puedo contarte de parcelas, precios, zonas, servicios y cómo agendar una visita. ¿Qué te gustaría saber?", "enlaces": []},
 {"id": "T-02", "palabras": ["precio", "precios", "valor", "valores", "cuanto cuesta", "cuanto cuestan", "cuestan", "cuesta", "cuanto vale", "cuanto valen", "valen", "cuanto sale", "uf", "barato", "caro", "presupuesto"], "respuesta": "Las parcelas publicadas parten desde {{precio_min}}. Cada ficha muestra el precio y, cuando hay conexión con el valor de la UF, su equivalente referencial en pesos. Los precios pueden cambiar: confirma la disponibilidad con un asesor.", "enlaces": [{"label": "Ver propiedades", "href": "/propiedades/"}]},
 {"id": "T-03", "palabras": ["parcela", "parcelas", "propiedad", "propiedades", "casa", "terreno", "comprar", "venta", "vender", "disponible", "disponibilidad"], "respuesta": "Estas son algunas propiedades publicadas:\n{{props}}\nPuedes filtrarlas por zona, tipo y precio en el catálogo.", "enlaces": [{"label": "Abrir el catálogo", "href": "/propiedades/"}]},
 {"id": "T-04", "palabras": ["zona", "zonas", "donde", "ubicacion", "panguipulli", "lanco", "malalhue", "purulon", "melefquen", "huellahue", "los tallos", "region"], "respuesta": "Trabajamos en {{zonas}}. Cada sector tiene su propio carácter: lago, bosque, cercanía a servicios o a la ruta.", "enlaces": [{"label": "Conocer las zonas", "href": "/zonas/"}]},
 {"id": "T-05", "palabras": ["servicio", "servicios", "corretaje", "asesoria", "asesor", "como trabajan", "que hacen"], "respuesta": "Ofrecemos asesoría de corretaje, compra y venta de propiedades y compra y venta de parcelas. Te acompañamos de principio a fin.", "enlaces": [{"label": "Ver servicios", "href": "/servicios/"}]},
 {"id": "T-06", "palabras": ["contacto", "telefono", "llamar", "whatsapp", "correo", "email", "mail", "escribir", "hablar"], "respuesta": "Puedes escribirnos por WhatsApp al {{telefono}} o al correo {{email}}. También puedes dejar tu consulta en el formulario.", "enlaces": [{"label": "WhatsApp", "href": "{{whatsapp}}"}, {"label": "Formulario de contacto", "href": "/contacto/"}]},
 {"id": "T-07", "palabras": ["horario", "horarios", "atienden", "abierto", "cuando atienden", "hora"], "respuesta": "Nuestro horario de atención: {{horarios}}.", "enlaces": [{"label": "Contacto", "href": "/contacto/"}]},
 {"id": "T-08", "palabras": ["visita", "visitar", "agendar", "conocer el terreno", "ver la parcela", "coordinar"], "respuesta": "Para coordinar una visita escríbenos por WhatsApp indicando la propiedad que te interesa; un asesor confirma día y hora.", "enlaces": [{"label": "Agendar por WhatsApp", "href": "{{whatsapp}}"}]},
 {"id": "T-09", "palabras": ["pasto sur", "mantencion", "mantener", "corte de pasto", "desmalezado", "poda", "jardin"], "respuesta": "Pasto Sur es la empresa hermana que se ocupa de la mantención integral de parcelas: corte de pasto, desmalezado, poda y caminos interiores.", "enlaces": [{"label": "Conocer Pasto Sur", "href": "/pasto-sur/"}]},
 {"id": "T-10", "palabras": ["taller", "disenar", "diseno", "construir", "piscina", "quincho", "casa del arbol", "soñar", "sueño", "maqueta"], "respuesta": "En el Taller del Sueño puedes colocar una casa, piscina, quincho o casa del árbol en una parcela y verlos de día, de noche y con lluvia. Funciona en modo privado: nada se guarda ni se envía.", "enlaces": [{"label": "Abrir el Taller", "href": "/taller/"}]},
 {"id": "T-11", "palabras": ["sorpresas", "checklist", "antes de comprar", "que debo revisar", "legal", "titulo", "agua", "camino", "inundacion", "riesgo", "costos ocultos", "servidumbre"], "respuesta": "Preparamos una guía con las preguntas que casi nadie hace al comprar una parcela: títulos, agua, camino en invierno, riesgos, costos ocultos y plazos. No reemplaza asesoría legal ni técnica.", "enlaces": [{"label": "Ver la guía", "href": "/compra-sin-sorpresas/"}]},
 {"id": "T-12", "palabras": ["privacidad", "datos", "cookies", "seguridad de mis datos", "confidencial"], "respuesta": "Tu privacidad importa. El Taller y esta conversación viven solo en tu navegador: no usamos cookies ni historial y no enviamos lo que escribes a ningún servidor. Solo el formulario de contacto envía datos, y únicamente si tú lo presionas.", "enlaces": [{"label": "Política de privacidad", "href": "/privacidad/"}]},
 {"id": "T-13", "palabras": ["gracias", "chao", "adios", "hasta luego", "perfecto", "genial"], "respuesta": "¡Con gusto! Cuando quieras retomar, aquí estaré. Que tengas un excelente día.", "enlaces": []},
]
save("tars.json", tars)

# ───────────── Contenido (labels) ─────────────
contenido = {
    "home.hero.kicker": "Panguipulli · Lanco · Malalhue",
    "home.hero.titulo": "Tu lugar en el sur, con gente de aquí",
    "home.hero.sub": "Parcelas y casas en la Región de Los Ríos. Te acompañamos desde la primera visita hasta la escritura.",
    "pz.tab3d": "Maqueta 3D",
    "pz.tabfoto": "Mi foto (pizarra)",
    "pz.titulo": "Pizarra: diseña sobre una foto real",
    "pz.sub": "Toma una foto de tu terreno o elige una de nuestras propiedades, mide, coloca casa, piscina o quincho a escala y, si quieres, pídele a la IA que lo muestre como se vería.",
    "pz.paso1": "1 · Elige la foto base",
    "pz.camara": "Tomar foto con la cámara",
    "pz.subir": "Subir una foto",
    "pz.subir.ayuda": "En el celular puedes elegir desde tu galería, Google Drive, OneDrive, iCloud o Dropbox.",
    "pz.propiedad": "Propiedad que quieres trabajar",
    "pz.sinprop": "(ninguna: mi propio terreno)",
    "pz.fotosprop": "Fotos reales de esta propiedad",
    "pz.priv": "Tu foto se procesa en tu dispositivo. No se guarda ni se envía, salvo que uses la IA y lo autorices.",
    "pz.cam.capturar": "Capturar",
    "pz.cam.cerrar": "Cerrar cámara",
    "pz.cam.error": "No pude abrir la cámara. Revisa los permisos del navegador o sube una foto.",
    "pz.paso2": "2 · Mide y diseña",
    "pz.mover": "Mover",
    "pz.calibrar": "Calibrar escala",
    "pz.medir": "Medir",
    "pz.dibujar": "Dibujar",
    "pz.calibrar.ayuda": "Toca dos puntos de algo que conozcas (un portón, un cerco, una casa) e indica cuántos metros hay entre ellos.",
    "pz.metros": "Metros entre los dos puntos",
    "pz.aplicar": "Aplicar",
    "pz.sinescala": "Escala sin calibrar: las medidas son aproximadas. Usa «Calibrar escala».",
    "pz.aviso.escala": "Las medidas son referenciales: valen sobre el suelo, en fotos aéreas o con la cámara apuntando hacia abajo. En fotos de frente la perspectiva las distorsiona.",
    "pz.agregar": "Agregar a la foto",
    "pz.girar": "Girar",
    "pz.borrar": "Borrar",
    "pz.deshacer": "Deshacer",
    "pz.limpiar": "Limpiar todo",
    "pz.descargar": "Descargar imagen",
    "pz.ancho": "Ancho (m)",
    "pz.largo": "Largo (m)",
    "pz.paso3": "3 · Pide a la IA que lo muestre realista",
    "pz.ia.prompt": "Cuéntale qué quieres ver",
    "pz.ia.placeholder": "Ej.: casa de madera de dos pisos con techo de zinc, quincho al costado y árboles nativos",
    "pz.ia.guia": "Usar mis formas como guía de posición y tamaño",
    "pz.ia.refs": "Imágenes de referencia (opcional, hasta 2)",
    "pz.ia.consent": "Autorizo enviar esta foto y mi texto a Google (Gemini) para generar la imagen. No se guardan en este sitio.",
    "pz.ia.generar": "Generar imagen con IA",
    "pz.ia.generando": "Generando… puede tardar hasta un minuto",
    "pz.ia.login": "Para usar la IA ingresa con tu usuario.",
    "pz.ia.user": "Usuario",
    "pz.ia.pass": "Clave",
    "pz.ia.entrar": "Ingresar",
    "pz.ia.solicitar": "¿No tienes acceso? Solicítalo",
    "pz.ia.sesion": "Sesión de",
    "pz.ia.salir": "Salir",
    "pz.ia.aviso": "La imagen de IA es una ilustración referencial: no es un plano ni garantiza permisos de construcción ni cómo quedará la obra.",
    "pz.ia.nueva_base": "Usar como nueva foto base",
    "pz.ia.antes": "Antes",
    "pz.ia.despues": "Con IA",
    "pz.ia.nodisp": "La IA aún no está disponible en este sitio.",
    "pz.ubic": "Usar mi ubicación",
    "pz.ubic.ayuda": "Lee tu posición una sola vez, solo para mostrártela. No se guarda.",
    "pz.altitud": "Consultar altitud",
    "pz.altitud.ayuda": "Consulta open-meteo.com con estas coordenadas.",
    "pz.mapa": "Ver en el mapa",
    "pz.ubic.error": "No pude obtener tu ubicación.",
    "hero.credito": "Foto real", "hero.pausar": "Pausar las fotos", "hero.seguir": "Reanudar las fotos", "hero.ir": "Ver la foto",
    "social.kicker": "Desde nuestras redes", "social.titulo": "Así se vive el sur, día a día",
    "social.sub": "Lo último que compartimos. Al mostrarlo, Facebook o Instagram pueden recibir datos de tu visita; por eso solo se carga si tú lo pides.",
    "social.cargar": "Mostrar publicaciones", "social.ver": "Abrir en", "social.pendiente": "Pronto verás aquí nuestras publicaciones destacadas.",
    "prop.referencial": "Imagen referencial", "prop.referencial.nota": "Las imágenes de esta propiedad son ilustraciones referenciales, no fotos del terreno. Pide fotos reales a tu asesor.", "noticia.ilustracion": "Ilustración",
    "home.hero.cta1": "Ver propiedades",
    "home.hero.cta2": "Hablar por WhatsApp",
    "home.hero.slide1": "Propiedades en el sur de Chile",
    "home.hero.slide2": "Expertos en corretaje de propiedades en la Región de Los Ríos",
    "home.hero.slide3": "Parcelas en el sur de Chile · Vive, invierte o conecta",
    "home.servicios.titulo": "Nuestros servicios",
    "home.servicios.sub": "En Godben nos especializamos en asesoría y corretaje en la Región de Los Ríos.",
    "home.servicios.leer": "Ver servicio",
    "home.nosotros.titulo": "Acerca de nuestra empresa",
    "home.nosotros.texto": "En Godben entregamos asesoría personalizada y soluciones confiables, con un enfoque cercano y profesional en la Región de Los Ríos.",
    "home.nosotros.cita": "La asesoría personalizada y el acompañamiento continuo son elementos ampliamente valorados en el corretaje profesional.",
    "home.props.titulo": "Propiedades Godben",
    "home.props.todas": "Ver todas las propiedades",
    "home.porque.titulo": "Por qué elegirnos",
    "home.porque.1.t": "Honestos y confiables", "home.porque.1.d": "Comprometidos con la transparencia, la integridad y la excelencia en cada gestión inmobiliaria.",
    "home.porque.2.t": "Asesoría personalizada", "home.porque.2.d": "Cada propiedad es única. Brindamos una asesoría personalizada para encontrar la mejor solución para ti.",
    "home.porque.3.t": "Experiencia local", "home.porque.3.d": "Nuestra experiencia local nos permite ofrecer soluciones adaptadas a tus necesidades.",
    "home.porque.4.t": "Compromiso con el medio ambiente", "home.porque.4.d": "Construimos un futuro más sostenible. Promovemos prácticas responsables con el medio ambiente.",
    "home.porque.5.t": "Especialistas en parcelas", "home.porque.5.d": "Tu próximo hogar comienza con Godben. Especialistas en propiedades en la Región de Los Ríos.",
    "home.porque.6.t": "Resultados que hablan por sí solos", "home.porque.6.d": "Especialistas en compra, venta y arriendo de propiedades. Asesoría profesional y personalizada en cada etapa.",
    "home.testimonios.titulo": "Testimonios de clientes",
    "home.noticias.titulo": "Noticias y consejos", "home.noticias.mas": "Ver más", "home.noticias.leer": "Continuar leyendo",
    "nav.cta": "Contáctenos",
    "footer.descripcion": "Asesorías y corretaje de propiedades, con más de 20 años de experiencia en la Región de Los Ríos. Te acompañamos durante todo el proceso para que inviertas con seguridad y confianza.",
    "footer.servicios": "Nuestros servicios",
    "servicio.beneficios": "Beneficios de nuestro servicio", "servicio.consejos": "Consejos para una mejor decisión",
    "servicio.cta.titulo": "¿Necesitas ayuda para la compra o venta de tu propiedad?",
    "servicio.cta.texto": "En Godben.cl te ofrecemos un servicio de corretaje profesional, con asesoría personalizada y acompañamiento en cada etapa del proceso para que tomes la mejor decisión. ¡Contáctanos y deja tu propiedad en manos expertas!",
    "servicio.cta.boton": "Contáctanos",
    "propiedad.descripcion": "Descripción", "propiedad.caracteristicas": "Características", "propiedad.info": "Información de la propiedad", "propiedad.ubicacion": "Ubicación",
    "propiedad.cta.titulo": "¿Te interesa esta propiedad?", "propiedad.cta.boton": "Solicitar información",
    "contacto.titulo": "Contacto", "contacto.detalles": "Detalles de contacto", "contacto.horarios": "Horarios de atención", "contacto.enviar": "Envíanos un mensaje",
    "contacto.intro": "Da el primer paso para tu próxima inversión en el sur. Déjanos tu mensaje y un asesor te responderá muy pronto.",
    "contacto.f.nombre": "Nombre y apellido", "contacto.f.email": "Correo electrónico", "contacto.f.telefono": "Teléfono", "contacto.f.mensaje": "Mensaje (opcional)", "contacto.f.boton": "Enviar mensaje",
    "contacto.f.consentimiento": "Acepto que Godben use estos datos para responder mi consulta.",
    "faq.titulo": "Preguntas frecuentes",
    "portal.kicker": "Acceso privado", "portal.titulo": "Portal de clientes", "portal.sub": "Sigue el avance de tu compra y envía tus consultas privadas a tu asesor.",
    "portal.prep.titulo": "Estamos activando el acceso", "portal.prep.texto": "El ingreso con usuario y contraseña asignados se habilita en la próxima etapa. Mientras tanto, tu asesor te comparte la información por los canales habituales.",
    "portal.f.user": "Usuario", "portal.f.pass": "Clave", "portal.f.entrar": "Ingresar", "portal.salir": "Cerrar sesión", "portal.hola": "Sesión iniciada como",
    "portal.demo.titulo": "Modo demo activo", "portal.demo.texto": "Estás usando la clave de fábrica. Por seguridad solo verás datos enmascarados y no podrás guardar claves de API. Cambia la clave para continuar.",
    "portal.clave.titulo": "Cambiar clave", "portal.clave.actual": "Clave actual", "portal.clave.nueva": "Clave nueva", "portal.clave.guardar": "Guardar clave nueva", "portal.clave.reglas": "10 o más caracteres, con letras y números, sin la palabra «godben».", "portal.clave.ok": "Clave actualizada. Modo demo desactivado.",
    "portal.tablas": "Tablas de la base de datos", "portal.filas": "filas", "portal.tabla.cerrar": "Cerrar tabla", "portal.privada": "privada",
    "portal.api.titulo": "Claves de API de IA", "portal.api.texto": "Se guardan en el servidor y nunca se vuelven a mostrar. Solo tú, como root, ves este bloque.", "portal.api.proveedor": "Proveedor", "portal.api.clave": "Clave de API", "portal.api.guardar": "Guardar clave", "portal.api.ok": "Clave guardada en el servidor.", "portal.api.cfg": "configurada", "portal.api.nocfg": "sin configurar",
    "cl.tab.proceso": "Mi proceso", "cl.tab.consultas": "Mis consultas", "cl.tab.datos": "Mis datos y clave",
    "cl.fc.titulo": "Elige tu propia clave", "cl.fc.texto": "Entraste con una clave temporal. Por tu seguridad, crea una clave propia para continuar.",
    "cl.proceso.titulo": "Cómo va tu compra", "cl.proceso.vacio": "Aún no hay un proceso registrado. Tu asesor lo irá actualizando aquí.",
    "cl.proceso.propiedad": "Propiedad", "cl.proceso.monto": "Valor acordado", "cl.proceso.nota": "Mensaje de tu asesor", "cl.proceso.actual": "Estás aquí", "cl.proceso.actualizado": "Última actualización",
    "cl.proceso.aviso": "Guía de proceso. Los pasos legales los valida un abogado; este avance no reemplaza asesoría legal ni técnica.",
    "cl.consultas.titulo": "Tus consultas privadas", "cl.consultas.texto": "Solo tú y tu asesor las ven. No se muestran en ninguna página pública.",
    "cl.consultas.asunto": "Asunto", "cl.consultas.mensaje": "Tu consulta", "cl.consultas.propiedad": "Propiedad (opcional)", "cl.consultas.enviar": "Enviar consulta",
    "cl.consultas.ok": "Consulta enviada. Tu asesor te responderá pronto.", "cl.consultas.vacio": "Todavía no has enviado consultas.",
    "cl.consultas.abierta": "Esperando respuesta", "cl.consultas.respondida": "Respondida", "cl.consultas.respuesta": "Respuesta de tu asesor",
    "cl.datos.titulo": "Tus datos", "cl.datos.nombre": "Nombre", "cl.datos.email": "Correo", "cl.datos.telefono": "Teléfono", "cl.datos.cambio": "Para corregir un dato, envíanos una consulta.",
    "adm.cl.titulo": "Clientes", "adm.cl.nuevo": "Nuevo cliente", "adm.cl.nombre": "Nombre y apellido", "adm.cl.email": "Correo", "adm.cl.telefono": "Teléfono", "adm.cl.usuario": "Usuario (opcional)", "adm.cl.crear": "Crear cliente",
    "adm.cl.temp.titulo": "Clave temporal", "adm.cl.temp.texto": "Entrégala por un canal privado. Se muestra una sola vez y el cliente deberá cambiarla al ingresar.", "adm.cl.copiar": "Copiar", "adm.cl.copiado": "Copiado",
    "adm.cl.reset": "Nueva clave temporal", "adm.cl.estado": "Estado", "adm.cl.notas": "Notas internas (el cliente no las ve)", "adm.cl.guardar": "Guardar",
    "adm.cl.vacio": "Aún no hay clientes.", "adm.cl.demo": "En modo demo no se pueden crear ni modificar clientes y los datos salen enmascarados.",
    "adm.cl.venta": "Registrar avance de compra", "adm.cl.venta.prop": "Propiedad", "adm.cl.venta.etapa": "Etapa", "adm.cl.venta.monto": "Valor acordado (CLP, opcional)", "adm.cl.venta.nota": "Mensaje visible para el cliente", "adm.cl.venta.guardar": "Guardar avance",
    "adm.cl.consultas": "Consultas de clientes", "adm.cl.responder": "Responder", "adm.cl.respuesta": "Tu respuesta", "adm.cl.abiertas": "abiertas",
    "portal.tab.clientes": "Clientes", "portal.tab.datos": "Base de datos y claves",
    "portal.cliente.texto": "Tu cuenta aún no tiene un proceso asignado. Tu asesor lo irá actualizando aquí.",
    "tars.nombre": "TARS-GB", "tars.sub": "Asistente de Godben", "tars.abrir": "Abrir asistente TARS-GB", "tars.cerrar": "Cerrar asistente",
    "tars.placeholder": "Escribe tu pregunta…", "tars.enviar": "Enviar", "tars.mic": "Hablar", "tars.mic.parar": "Detener", "tars.voz": "Leer respuestas en voz alta",
    "tars.aviso": "Asistente básico: responde con la información del sitio, sin IA generativa. Esta conversación no se guarda ni se envía.",
    "tars.mic.aviso": "Para dictar, tu navegador puede enviar el audio a su proveedor de voz (por ejemplo Google en Chrome). Úsalo solo si estás de acuerdo.",
    "tars.mic.ok": "Entiendo, activar micrófono", "tars.fallback": "No encontré eso en la información del sitio. Puedo conectarte con un asesor para que te responda con precisión.",
    "tars.chip1": "¿Cuánto cuestan las parcelas?", "tars.chip2": "¿En qué zonas trabajan?", "tars.chip3": "¿Qué debo revisar antes de comprar?", "tars.chip4": "Quiero agendar una visita",
    "taller.kicker": "Taller del Sueño",
    "taller.titulo": "Construye tu sueño en el terreno, antes de comprarlo",
    "taller.sub": "Coloca una casa, una piscina, un quincho o una casa del árbol; cámbiales el color; míralos de día, de tarde, de noche y con lluvia. Es una maqueta ilustrativa, no a escala.",
    "taller.privado": "Modo privado: nada se guarda ni se envía",
    "taller.privado.detalle": "Tu diseño vive solo en esta pestaña. No usamos cookies, historial ni análisis. Al cerrar o pulsar «Borrar todo», desaparece.",
    "taller.borrar": "Borrar todo",
    "taller.agregar": "Agregar",
    "taller.obj.casa": "Casa", "taller.obj.piscina": "Piscina", "taller.obj.estacionamiento": "Estacionamiento", "taller.obj.quincho": "Quincho",
    "taller.obj.casaarbol": "Casa del árbol", "taller.obj.cerca": "Cerca", "taller.obj.arbol": "Árbol", "taller.obj.huerta": "Huerta",
    "taller.sel.titulo": "Elemento seleccionado", "taller.tab.editar": "Editar", "taller.tab.ambiente": "Ambiente",
    "taller.sel.girar": "Girar", "taller.sel.pisos": "Pisos", "taller.sel.color": "Color", "taller.sel.eliminar": "Eliminar", "taller.sel.vacio": "Toca un elemento para moverlo, girarlo o pintarlo.",
    "taller.momento.dia": "Día", "taller.momento.tarde": "Tarde", "taller.momento.noche": "Noche", "taller.lluvia": "Lluvia", "taller.anos": "Dentro de",
    "taller.vista.aerea": "Aérea", "taller.vista.pie": "A pie",
    "taller.png": "Descargar imagen", "taller.consultar": "Consultar este diseño",
    "taller.aviso": "Imagen ilustrativa, no representa una construcción real ni sus medidas. La información del terreno (clima, agua, distancias) se agrega cuando Godben cuente con la ubicación exacta de cada parcela.",
    "taller.proximamente": "Con una cuenta activa, la pizarra puede pedirle a la IA que muestre tu diseño sobre la foto. Próximamente: realidad aumentada, informe del terreno y recorridos 360.",
    "ck.kicker": "Compra sin sorpresas", "ck.titulo": "Lo que casi nadie piensa al comprar una parcela",
    "ck.sub": "Marca lo que ya tienes claro. Es una guía de preguntas para hacerle a Godben, al vendedor y a un profesional; no reemplaza asesoría legal ni técnica.",
    "ck.privado": "Tus marcas no se guardan: viven en esta pestaña.", "ck.progreso": "preguntas resueltas", "ck.cta": "Llevar mis dudas a un asesor",
}
save("contenido.json", contenido)

# ───────────── Mapa de redirecciones (URL vieja → ruta nueva) ─────────────
redirects = {"/": "/", "/blog/": "/noticias/", "/category/noticias/": "/noticias/", "/contactenos/": "/contacto/", "/mi-cuenta/": "/portal/",
             "/nuestra-empresa/": "/nuestra-empresa/", "/parcelas-panguipulli-lanco-los-rios/": "/zonas/", "/project/": "/propiedades/", "/service/": "/servicios/",
             "/servicios/": "/servicios/", "/testimonial/": "/#testimonios", "/service-cat/servicios/": "/servicios/"}
for p in propiedades: redirects[p["url_original"]] = f"/propiedades/{p['slug']}/"
for s in servicios: redirects[s["url_original"]] = f"/servicios/{s['slug']}/"
for n in noticias: redirects[n["url_original"]] = f"/noticias/{n['slug']}/"
for t in testimonios: redirects[f"/testimonial/{t['nombre'].lower().replace(' ', '-')}/"] = "/#testimonios"
redirects["/testimonial/marta-y-luis-alvarado/"] = "/#testimonios"
save("redirects.json", redirects)
print("\nListo:", len(propiedades), "propiedades,", len(servicios), "servicios,", len(testimonios), "testimonios,", len(noticias), "noticias,", len(contenido), "claves de contenido")
