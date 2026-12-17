import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { cfg, SERVICIOS, t } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-[color:var(--color-lago)] text-nieve">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4 lg:col-span-2">
          <div className="text-nieve"><Logo /></div>
          <p className="max-w-md text-[0.95rem] leading-relaxed text-niebla">{t("footer.descripcion")}</p>
          <ul className="flex flex-wrap gap-2 pt-1" aria-label="Redes sociales">
            {cfg.redes.filter((r) => r.url).map((r) => (
              <li key={r.plataforma}><a href={r.url!} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-full border border-white/15 px-4 text-sm font-semibold transition-colors hover:border-alba hover:text-alba">{r.plataforma}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-4 font-sans text-sm font-bold uppercase tracking-[0.2em] text-alba">{t("footer.servicios")}</h2>
          <ul className="space-y-1">
            {SERVICIOS.map((s) => <li key={s.id}><Link className="inline-flex min-h-11 items-center text-niebla transition-colors hover:text-nieve" href={`/servicios/${s.slug}/`}>{s.titulo}</Link></li>)}
          </ul>
        </div>
        <div>
          <h2 className="mb-4 font-sans text-sm font-bold uppercase tracking-[0.2em] text-alba">{t("contacto.titulo")}</h2>
          <ul className="space-y-3 text-niebla">
            <li className="flex gap-3"><MapPin className="mt-1 size-4 shrink-0 text-alba" aria-hidden />{cfg.contacto.zona}</li>
            <li><a className="flex min-h-11 items-center gap-3 hover:text-nieve" href={`tel:${cfg.contacto.telefono.replace(/\s/g, "")}`}><Phone className="size-4 shrink-0 text-alba" aria-hidden /><span className="tabular">{cfg.contacto.telefono}</span></a></li>
            <li><a className="flex min-h-11 items-center gap-3 hover:text-nieve" href={`mailto:${cfg.contacto.email}`}><Mail className="size-4 shrink-0 text-alba" aria-hidden />{cfg.contacto.email}</a></li>
            {cfg.horarios.map((h) => <li key={h.dias} className="flex justify-between gap-4 text-sm"><span>{h.dias}</span><span className="tabular">{h.horas}</span></li>)}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-5 text-xs text-niebla md:flex-row md:items-center md:justify-between">
          <p>© 2026 Godben | Vida en el Sur · Región de Los Ríos, Chile</p>
          <p><Link href="/privacidad/" className="underline-offset-4 hover:underline">Privacidad</Link> · Un proyecto del holding Godben · <Link href="/pasto-sur/" className="underline-offset-4 hover:underline">Pasto Sur</Link></p>
        </div>
      </div>
    </footer>
  );
}
