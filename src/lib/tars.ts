/**
 * Motor local de TARS-GB (sin red, sin IA generativa): empareja la pregunta con las intenciones editables en Sheets
 * (`Tars_Intenciones`), con las FAQ y con las propiedades publicadas. Todo corre en el navegador (ADR-012).
 */
import { FAQ, PROPIEDADES, TARS, ZONAS, cfg, t } from "./content";

export interface Reply { text: string; links: { label: string; href: string }[]; fallback?: boolean }

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
const STOP = new Set(["para", "como", "pero", "esta", "este", "esto", "unos", "unas", "sobre", "donde", "cuando", "quien", "tengo", "puedo", "tiene", "tienen", "hacen", "hace", "algo", "muy", "mas", "con", "los", "las", "del", "que", "por", "una", "uno", "son", "sus"]);
const toks = (s: string) => norm(s).split(" ").filter((w) => w.length > 3 && !STOP.has(w));

function tokens() {
  const ufMin = PROPIEDADES.filter((p) => p.moneda === "UF" && p.tipo === "parcela").map((p) => p.precio).filter((n): n is number => typeof n === "number" && n > 0);
  return {
    precio_min: ufMin.length ? `UF ${Math.min(...ufMin).toLocaleString("es-CL")}` : "los valores indicados en cada ficha",
    props: PROPIEDADES.filter((p) => p.destacada).slice(0, 3).map((p) => `• ${p.titulo}${p.moneda === "UF" && p.precio ? ` — UF ${p.precio.toLocaleString("es-CL")}` : ""}`).join("\n"),
    zonas: ZONAS.map((z) => z.nombre).join(", "),
    telefono: cfg.contacto.telefono, email: cfg.contacto.email, whatsapp: cfg.contacto.whatsapp_url,
    horarios: cfg.horarios.map((h) => `${h.dias} ${h.horas}`).join("; "),
  } as Record<string, string>;
}
const fill = (s: string, tk: Record<string, string>) => s.replace(/\{\{(\w+)\}\}/g, (_, k) => tk[k] ?? "");

export function answer(question: string): Reply {
  const q = norm(question), padded = ` ${q} `, tk = tokens();
  if (!q) return { text: t("tars.fallback"), links: [], fallback: true };

  let best: (typeof TARS)[number] | null = null, bestScore = 0;
  for (const it of TARS) {
    let sc = 0;
    for (const kw of it.palabras) { const k = norm(kw); if (k && padded.includes(` ${k} `)) sc += k.split(" ").length + 1; }
    if (sc > bestScore) { best = it; bestScore = sc; }
  }
  // Mención de un sector/comuna → propiedades de esa zona
  const zona = PROPIEDADES.filter((p) => [p.comuna, p.sector].some((x) => x && norm(String(x)).split(" ").some((w) => w.length > 3 && padded.includes(` ${w} `))));
  if (zona.length && (!best || ["T-03", "T-04"].includes(best.id))) {
    const lista = zona.slice(0, 4).map((p) => `• ${p.titulo}${p.moneda === "UF" && p.precio ? ` — UF ${p.precio.toLocaleString("es-CL")}` : ""}`).join("\n");
    return { text: `En esa zona tenemos:\n${lista}\nConfirma la disponibilidad actual con un asesor.`, links: [{ label: "Ver el catálogo", href: "/propiedades/" }, { label: "Hablar por WhatsApp", href: cfg.contacto.whatsapp_url }] };
  }
  if (best) return { text: fill(best.respuesta, tk), links: best.enlaces.map((l) => ({ label: l.label, href: fill(l.href, tk) })) };

  // Preguntas frecuentes por solapamiento de palabras
  const qt = new Set(toks(question)); let fb: (typeof FAQ)[number] | null = null, fs = 0;
  for (const f of FAQ) { const ft = new Set(toks(`${f.pregunta} ${f.respuesta}`)); let n = 0; qt.forEach((w) => { if (ft.has(w)) n++; }); if (n > fs) { fs = n; fb = f; } }
  if (fb && fs >= 2) return { text: fb.respuesta, links: [{ label: "Más preguntas frecuentes", href: "/zonas/" }] };

  return { text: t("tars.fallback"), links: [{ label: "Hablar con un asesor", href: cfg.contacto.whatsapp_url }, { label: "Formulario de contacto", href: "/contacto/" }], fallback: true };
}
