import type { MetadataRoute } from "next";
import { BASE } from "@/lib/site";
export const dynamic = "force-static";
export default function manifest(): MetadataRoute.Manifest {
  return { name: "Godben | Vida en el Sur", short_name: "Godben", description: "Parcelas y propiedades en Panguipulli, Lanco y Malalhue.", start_url: `${BASE}/`, scope: `${BASE}/`, display: "standalone",
    background_color: "#061922", theme_color: "#061922", lang: "es-CL", icons: [{ src: `${BASE}/brand/icon.svg`, sizes: "any", type: "image/svg+xml", purpose: "any" }] };
}
