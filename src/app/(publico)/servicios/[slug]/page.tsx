import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { PageHero } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { Picture } from "@/components/site/Picture";
import { SERVICIOS, servBySlug, t } from "@/lib/content";
export function generateStaticParams() { return SERVICIOS.map((s) => ({ slug: s.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const s = servBySlug((await params).slug); return s ? { title: s.titulo, description: s.resumen } : {}; }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const s = servBySlug((await params).slug); if (!s) notFound();
  return (<>
    <PageHero kicker="Servicio" title={s.titulo} sub={s.resumen} />
    <div className="container-x grid gap-12 py-16 lg:grid-cols-[1.2fr_1fr]">
      <div className="space-y-10">
        <Reveal><p className="text-xl leading-relaxed">{s.cuerpo}</p></Reveal>
        <Reveal><h2 className="mb-3 text-2xl font-semibold">{t("servicio.beneficios")}</h2><p className="mb-5 text-muted-foreground">{s.intro_beneficios}</p>
          <ul className="grid gap-3 sm:grid-cols-2">{s.beneficios.map((b) => <li key={b} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 font-semibold"><Check className="size-5 text-primary" aria-hidden />{b}</li>)}</ul></Reveal>
        <Reveal><h2 className="mb-5 text-2xl font-semibold">{t("servicio.consejos")}</h2>
          <div className="space-y-4">{s.consejos.map((c) => <details key={c.titulo} className="group rounded-2xl border border-border bg-card p-5 open:shadow-lg"><summary className="flex min-h-11 cursor-pointer items-center justify-between font-bold">{c.titulo}<span aria-hidden className="text-primary transition-transform group-open:rotate-45">+</span></summary><p className="mt-3 text-muted-foreground">{c.texto}</p></details>)}</div></Reveal>
      </div>
      <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
        <div className="aspect-[4/3] overflow-hidden rounded-3xl"><Picture img={s.imagen[0]} alt={s.alt} sizes="(min-width:1024px) 40vw, 100vw" priority /></div>
        <div className="rounded-3xl bg-[color:var(--color-lago)] p-7 text-nieve"><h2 className="text-2xl font-semibold">{t("servicio.cta.titulo")}</h2><p className="mt-3 text-niebla">{t("servicio.cta.texto")}</p><Link href="/contacto/" className="btn-cta mt-6">{t("servicio.cta.boton")}</Link></div>
      </aside>
    </div></>);
}
