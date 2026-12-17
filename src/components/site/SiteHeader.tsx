"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LogIn, MessageCircle } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { ThemeToggle } from "./ThemeToggle";
import { cfg, menuItems, t } from "@/lib/content";

export function SiteHeader() {
  const path = usePathname();
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const primary = menuItems.filter((m) => m.grupo === "primario" && m.ruta !== "/contacto/");
  const over = !solid && (path === "/" || path === "");   // sobre la foto de portada
  const active = (r: string) => path === r || path.startsWith(r);
  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${solid ? "glass shadow-lg shadow-black/10" : over ? "bg-gradient-to-b from-black/60 via-black/25 to-transparent" : "bg-transparent"}`}>
      <a href="#contenido" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">Saltar al contenido</a>
      <div className="container-x flex h-[4.25rem] items-center justify-between gap-4 pt-[env(safe-area-inset-top)] lg:h-20">
        <Link href="/" aria-label="Godben, inicio"><Logo light={over} /></Link>
        <nav aria-label="Principal" className="hidden items-center gap-1 lg:flex">
          {primary.map((m) => (
            <Link key={m.ruta} href={m.ruta} aria-current={active(m.ruta) ? "page" : undefined}
              className={`relative rounded-full px-4 py-2.5 text-[0.95rem] font-semibold transition-colors ${over ? (active(m.ruta) ? "text-alba" : "text-white/95 hover:text-alba") : active(m.ruta) ? "text-primary" : "text-foreground/85"}`}>
              {m.etiqueta}
              {active(m.ruta) && <span className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-primary" />}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link href="/portal/" className="glass hidden size-11 place-items-center rounded-full transition-transform hover:scale-105 lg:inline-grid" aria-label="Ingresar al portal de clientes"><LogIn className="size-5" aria-hidden /></Link>
          <a href={cfg.contacto.whatsapp_url} target="_blank" rel="noopener" className="btn-cta hidden !min-h-11 !px-5 text-sm lg:inline-flex"><MessageCircle className="size-4" aria-hidden />{t("nav.cta")}</a>
          <a href={cfg.contacto.whatsapp_url} target="_blank" rel="noopener" aria-label="Escribir por WhatsApp" className="btn-cta !size-11 !min-h-0 !p-0 lg:hidden"><MessageCircle className="size-5" aria-hidden /></a>
        </div>
      </div>
    </header>
  );
}
