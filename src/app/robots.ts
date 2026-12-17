import type { MetadataRoute } from "next";
import { BASE, SITE_URL } from "@/lib/site";
export const dynamic = "force-static";
export default function robots(): MetadataRoute.Robots { return { rules: { userAgent: "*", allow: "/", disallow: ["/portal/", "/admin/"] }, sitemap: `${SITE_URL}${BASE}/sitemap.xml` }; }
