import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { Picture } from "@/components/site/Picture";
import { NOTICIAS, t } from "@/lib/content";
import { fmtFecha } from "@/lib/site";
export const metadata: Metadata = { title: "Noticias y consejos", description: "Noticias y consejos sobre el mercado de parcelas y propiedades en el sur de Chile." };
export default function Page() {
  return (<><PageHero kicker="Blog" title={t("home.noticias.titulo")} />
    <section className="container-x grid gap-6 py-16 md:grid-cols-2 lg:grid-cols-3">{NOTICIAS.map((n, i) => (
      <Reveal key={n.id} delay={i * 70}><Link href={`/noticias/${n.slug}/`} className="group block h-full overflow-hidden rounded-3xl border border-border bg-card transition-all hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-black/25">
        <div className="aspect-[16/9] overflow-hidden bg-muted">{n.imagen[0] && <div className="h-full transition-transform duration-700 group-hover:scale-105"><Picture img={n.imagen[0]} alt="" sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw" /></div>}</div>
        <div className="space-y-2 p-6"><time dateTime={n.fecha} className="font-mono text-xs text-muted-foreground">{fmtFecha(n.fecha)}</time><h2 className="font-display text-xl font-semibold leading-snug">{n.titulo}</h2><p className="text-muted-foreground">{n.resumen}</p></div></Link></Reveal>))}</section></>);
}
