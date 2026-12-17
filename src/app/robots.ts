import type { MetadataRoute } from "next";
import { BASE, SITE_URL } from "@/lib/site";
export const dynamic = "force-static";
// Mientras el sitio viva en una subruta de pruebas (github.io/<repo>), no se indexa:
// godben.cl sigue siendo el sitio oficial. Al apuntar el dominio propio (BASE vacío) se abre a buscadores.
export default function robots(): MetadataRoute.Robots {
  if (BASE) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: ["/portal/", "/admin/"] }, sitemap: `${SITE_URL}/sitemap.xml` };
}
