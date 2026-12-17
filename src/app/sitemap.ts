import type { MetadataRoute } from "next";
import { NOTICIAS, PROPIEDADES, SERVICIOS } from "@/lib/content";
import { BASE, SITE_URL } from "@/lib/site";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => `${SITE_URL}${BASE}${p}`;
  const fijas = ["/", "/propiedades/", "/servicios/", "/zonas/", "/nuestra-empresa/", "/noticias/", "/contacto/", "/pasto-sur/", "/taller/", "/compra-sin-sorpresas/"];
  return [...fijas, ...PROPIEDADES.map((p) => `/propiedades/${p.slug}/`), ...SERVICIOS.map((s) => `/servicios/${s.slug}/`), ...NOTICIAS.map((n) => `/noticias/${n.slug}/`)].map((p) => ({ url: u(p) }));
}
