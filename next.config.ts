import type { NextConfig } from "next";

// GitHub Pages: sitio estático. basePath = nombre del repo (vacío en local y con dominio propio).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: basePath || undefined,
  images: { unoptimized: true }, // Pages no tiene optimizador; las imágenes ya vienen en WebP responsivo
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
