import Link from "next/link";
import { Maximize2, MapPin, BedDouble } from "lucide-react";
import { Picture } from "./Picture";
import { Price } from "./Price";
import { fmtM2 } from "@/lib/site";
import { t, type Propiedad } from "@/lib/content";

const TIPO: Record<string, string> = { parcela: "Parcela", parcela_casa: "Parcela con casa", urbana: "Propiedad urbana", inversion: "Inversión", comercial: "Comercial" };

export function PropertyCard({ p, priority = false }: { p: Propiedad; priority?: boolean }) {
  return (
    <article className="group relative overflow-hidden rounded-3xl border border-border bg-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-black/25">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        {p.imagenes[0] ? <div className="h-full w-full transition-transform duration-700 group-hover:scale-105"><Picture img={p.imagenes[0]} alt={p.titulo} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" priority={priority} /></div> : <div className="grid h-full place-items-center text-muted-foreground">Sin foto</div>}
        <div className="absolute left-3 top-3 flex gap-2">
          <span className="glass rounded-full px-3 py-1 text-xs font-bold">{TIPO[p.tipo] ?? p.tipo}</span>
          {p.imagen_referencial && <span className="rounded-full bg-black/55 px-3 py-1 text-xs font-bold text-white">{t("prop.referencial")}</span>}
          {p.permuta && <span className="rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">Acepta permuta</span>}
        </div>
      </div>
      <div className="space-y-3 p-5">
        <h3 className="font-display text-xl font-semibold leading-snug">
          <Link href={`/propiedades/${p.slug}/`} className="after:absolute after:inset-0 focus-visible:outline-offset-[-3px]">{p.titulo}</Link>
        </h3>
        <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
          <li className="flex items-center gap-1.5"><MapPin className="size-4" aria-hidden />{p.sector}</li>
          <li className="flex items-center gap-1.5"><Maximize2 className="size-4" aria-hidden />{fmtM2(p.sup_terreno_m2)}</li>
          {p.dormitorios ? <li className="flex items-center gap-1.5"><BedDouble className="size-4" aria-hidden />{p.dormitorios} dorm.</li> : null}
        </ul>
        <Price precio={p.precio} moneda={p.moneda} />
      </div>
    </article>
  );
}
export { TIPO };
