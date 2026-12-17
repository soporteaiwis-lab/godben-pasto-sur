import { BASE } from "@/lib/site";
import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { temaCss } from "@/lib/tema";
import { LiveTheme } from "@/components/site/LiveTheme";
import { ThemeProvider } from "@/lib/theme-provider";
import { cfg } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap", axes: ["opsz"] });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: cfg.seo.titulo, template: "%s · Godben" },
  description: cfg.seo.descripcion,
  applicationName: "Godben",
  openGraph: { type: "website", locale: "es_CL", siteName: "Godben | Vida en el Sur", title: cfg.seo.titulo, description: cfg.seo.descripcion },
  icons: { icon: `${BASE}/brand/icon.svg` },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = {
  themeColor: [{ media: "(prefers-color-scheme: dark)", color: "#061922" }, { media: "(prefers-color-scheme: light)", color: "#f3f7f5" }],
  viewportFit: "cover",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-CL" suppressHydrationWarning className={`${fraunces.variable} ${manrope.variable} ${jetbrains.variable}`}>
      <head><style id="tema-hoja" dangerouslySetInnerHTML={{ __html: temaCss() }} /></head>
      <body>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
          {children}
          <LiveTheme />
        </ThemeProvider>
      </body>
    </html>
  );
}
