"use client";
import { useMemo, useState } from "react";
import { Search, SearchX } from "lucide-react";
import { PropertyCard, TIPO } from "./PropertyCard";
import type { Propiedad } from "@/lib/content";

export function PropertyExplorer({ props }: { props: Propiedad[] }) {
  const [q, setQ] = useState(""); const [tipo, setTipo] = useState("todas"); const [comuna, setComuna] = useState("todas");
  const tipos = useMemo(() => ["todas", ...Array.from(new Set(props.map((p) => p.tipo)))], [props]);
  const comunas = useMemo(() => ["todas", ...Array.from(new Set(props.map((p) => p.comuna)))], [props]);
  const list = useMemo(() => props.filter((p) => (tipo === "todas" || p.tipo === tipo) && (comuna === "todas" || p.comuna === comuna) &&
    (q.trim() === "" || `${p.titulo} ${p.sector} ${p.resumen}`.toLowerCase().includes(q.trim().toLowerCase()))), [props, q, tipo, comuna]);
  const chip = (on: boolean) => `min-h-11 rounded-full border px-4 text-sm font-semibold transition-colors ${on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary"}`;
  return (
    <div>
      <div className="mb-8 space-y-4">
        <label className="relative block">
          <span className="sr-only">Buscar propiedades</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Busca por zona, tipo o característica…" className="min-h-12 w-full rounded-full border border-input bg-card pl-12 pr-4 text-base outline-offset-2 placeholder:text-muted-foreground" />
        </label>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por tipo">
          {tipos.map((t) => <button key={t} type="button" aria-pressed={tipo === t} onClick={() => setTipo(t)} className={chip(tipo === t)}>{t === "todas" ? "Todos los tipos" : TIPO[t] ?? t}</button>)}
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por comuna">
          {comunas.map((c) => <button key={c} type="button" aria-pressed={comuna === c} onClick={() => setComuna(c)} className={chip(comuna === c)}>{c === "todas" ? "Todas las comunas" : c}</button>)}
        </div>
        <p className="text-sm text-muted-foreground" aria-live="polite">{list.length} {list.length === 1 ? "propiedad" : "propiedades"}</p>
      </div>
      {list.length ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{list.map((p, i) => <PropertyCard key={p.id} p={p} priority={i < 3} />)}</div>
      ) : (
        <div className="grid place-items-center gap-3 rounded-3xl border border-dashed border-border p-12 text-center"><SearchX className="size-10 text-muted-foreground" aria-hidden /><p className="text-lg font-semibold">No hay propiedades con esos filtros</p><button type="button" onClick={() => { setQ(""); setTipo("todas"); setComuna("todas"); }} className="btn-ghost">Limpiar filtros</button></div>
      )}
    </div>
  );
}
