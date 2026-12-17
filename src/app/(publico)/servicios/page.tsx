import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { Picture } from "@/components/site/Picture";
import { SERVICIOS, t } from "@/lib/content";
export const metadata: Metadata = { title: "Servicios de corretaje y asesoría inmobiliaria", description: "Asesoría de corretaje, compra y venta de propiedades y de parcelas en la Región de Los Ríos." };
export default function Page() {
  return (<>
    <PageHero kicker="Servicios" title={t("home.servicios.titulo")} sub={t("home.servicios.sub")} />
    <section className="container-x grid gap-6 py-16 md:grid-cols-3">
      {SERVICIOS.map((s, i) => (<Reveal key={s.id} delay={i * 80}><Link href={`/servicios/${s.slug}/`} className="group block h-full overflow-hidden rounded-3xl border border-border bg-card transition-all hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-black/25">
        <div className="aspect-[16/10] overflow-hidden"><div className="h-full transition-transform duration-700 group-hover:scale-105"><Picture img={s.imagen[0]} alt={s.alt} sizes="(min-width:768px) 33vw, 100vw" /></div></div>
        <div className="space-y-3 p-6"><h2 className="text-2xl font-semibold">{s.titulo}</h2><p className="text-muted-foreground">{s.resumen}</p><span className="inline-flex items-center gap-2 font-bold text-primary">{t("home.servicios.leer")}<ArrowRight className="size-4" aria-hidden /></span></div></Link></Reveal>))}
    </section></>);
}
