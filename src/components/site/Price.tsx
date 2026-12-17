"use client";
import { fmtCLP, fmtUF } from "@/lib/site";
import { useUF } from "@/lib/uf";

/** Precio principal + equivalente (UF↔CLP) cuando el valor de la UF está disponible. */
export function Price({ precio, moneda, size = "md" }: { precio: number; moneda: string; size?: "md" | "lg" }) {
  const uf = useUF();
  const main = moneda === "UF" ? fmtUF(precio) : fmtCLP(precio);
  const alt = uf ? (moneda === "UF" ? `≈ ${fmtCLP(Math.round(precio * uf))}` : `≈ ${fmtUF(Math.round(precio / uf))}`) : null;
  return (
    <span className="flex flex-col">
      <span className={`tabular font-semibold text-foreground ${size === "lg" ? "text-3xl md:text-4xl" : "text-xl"}`}>{main}</span>
      <span className={`tabular text-muted-foreground ${size === "lg" ? "text-base" : "text-sm"} min-h-[1.25rem]`} aria-live="polite">{alt ?? "\u00a0"}</span>
    </span>
  );
}
