/** Utilidades globales del sitio (rutas con basePath, formatos es-CL). */
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.godben.cl";

/** Ruta pública a un recurso de /public respetando basePath (para <img>, <a> a archivos, etc.). */
export const asset = (p: string) => `${BASE}${p.startsWith("/") ? p : `/${p}`}`;

export interface Img { id: string; w: number; h: number; widths: number[] }

/** URL de una imagen optimizada (tools/optimize_images.py) en el ancho más cercano disponible. */
export function imgUrl(img: Img, width: number): string {
  const w = img.widths.find((x) => x >= width) ?? img.widths[img.widths.length - 1];
  return asset(`/img/s/${img.id}-${w}.webp`);
}
export function imgSrcSet(img: Img): string {
  return img.widths.map((w) => `${asset(`/img/s/${img.id}-${w}.webp`)} ${w}w`).join(", ");
}

const clp = new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 });
const num = new Intl.NumberFormat("es-CL", { maximumFractionDigits: 0 });
const uf = new Intl.NumberFormat("es-CL", { maximumFractionDigits: 0 });
export const fmtCLP = (v: number) => clp.format(v);
export const fmtNum = (v: number) => num.format(v);
export const fmtUF = (v: number) => `UF ${uf.format(v)}`;
export const fmtM2 = (v: number) => `${num.format(v)} m²`;
export const fmtFecha = (iso: string) => new Date(iso + "T12:00:00").toLocaleDateString("es-CL", { day: "numeric", month: "long", year: "numeric" });
export function precioTexto(p: { precio: number; moneda: string }) { return p.moneda === "UF" ? fmtUF(p.precio) : fmtCLP(p.precio); }
export const waLink = (tel: string, texto: string) => `https://wa.me/${tel}?text=${encodeURIComponent(texto)}`;
