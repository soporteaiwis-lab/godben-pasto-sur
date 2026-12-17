"use client";
import { useMemo, useState } from "react";
import { CheckCircle2, Circle, Lock, MessageCircle } from "lucide-react";
import { CHECKLIST, cfg, t } from "@/lib/content";
import { waLink } from "@/lib/site";

/** Marcas solo en memoria (modo privado): no hay almacenamiento ni red. */
export function Checklist() {
  const [done, setDone] = useState<Set<string>>(new Set());
  const cats = useMemo(() => { const m = new Map<string, { nombre: string; qs: typeof CHECKLIST }>(); CHECKLIST.forEach((q) => { const c = m.get(q.categoria_id) ?? { nombre: q.categoria, qs: [] }; c.qs.push(q); m.set(q.categoria_id, c); }); return [...m.entries()]; }, []);
  const toggle = (id: string) => setDone((s) => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  const pend = CHECKLIST.filter((q) => !done.has(q.id));
  const pct = Math.round((done.size / CHECKLIST.length) * 100);
  const wa = waLink(cfg.contacto.whatsapp, `Hola Godben, estoy revisando la guía «Compra sin sorpresas» y me quedan ${pend.length} dudas. Algunas: ${pend.slice(0, 3).map((q) => q.pregunta).join(" · ")}`);
  return (
    <div className="space-y-8">
      <div className="glass sticky top-[4.5rem] z-10 rounded-2xl p-4"><div className="flex items-center justify-between gap-3 text-sm font-bold"><span className="tabular">{done.size}/{CHECKLIST.length} {t("ck.progreso")}</span><span className="flex items-center gap-1.5 text-xs text-muted-foreground"><Lock className="size-3.5" aria-hidden />{t("ck.privado")}</span></div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}><div className="h-full rounded-full bg-primary transition-[width] duration-500" style={{ width: `${pct}%` }} /></div></div>
      {cats.map(([id, c]) => (
        <fieldset key={id} className="space-y-2"><legend className="mb-2 font-display text-2xl font-semibold">{c.nombre}</legend>
          {c.qs.map((q) => { const on = done.has(q.id); return (
            <label key={q.id} className={`flex min-h-12 cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-colors ${on ? "border-primary/50 bg-primary/10" : "border-border bg-card hover:border-primary/40"}`}>
              <input type="checkbox" className="sr-only" checked={on} onChange={() => toggle(q.id)} />
              {on ? <CheckCircle2 className="mt-0.5 size-6 shrink-0 text-primary" aria-hidden /> : <Circle className="mt-0.5 size-6 shrink-0 text-muted-foreground" aria-hidden />}
              <span className={on ? "text-muted-foreground line-through decoration-primary/60" : ""}>{q.pregunta}</span></label>); })}
        </fieldset>))}
      <a href={wa} target="_blank" rel="noopener" className="btn-cta w-full sm:w-auto"><MessageCircle className="size-5" aria-hidden />{t("ck.cta")}</a>
    </div>);
}
