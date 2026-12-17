"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { menuItems } from "@/lib/content";
import { NAV_ICONS } from "./nav-icons";

/** Navegación inferior móvil: 5 destinos primarios con icono + etiqueta (zona del pulgar, safe-area iOS). */
export function MobileDock() {
  const path = usePathname();
  const items = menuItems.filter((m) => m.grupo === "primario");
  return (
    <nav aria-label="Navegación móvil" className="glass fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 rounded-3xl lg:hidden">
      <ul className="grid grid-cols-5">
        {items.map((m) => {
          const Icon = NAV_ICONS[m.icono]; const on = path.startsWith(m.ruta);
          return (
            <li key={m.ruta}>
              <Link href={m.ruta} aria-current={on ? "page" : undefined}
                className={`flex min-h-[3.5rem] flex-col items-center justify-center gap-0.5 rounded-3xl text-[0.68rem] font-bold transition-colors ${on ? "text-primary" : "text-foreground/80"}`}>
                <span className={`grid size-8 place-items-center rounded-full transition-all ${on ? "bg-primary/18 scale-110" : ""}`}>{Icon && <Icon className="size-5" aria-hidden />}</span>
                {m.etiqueta}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
