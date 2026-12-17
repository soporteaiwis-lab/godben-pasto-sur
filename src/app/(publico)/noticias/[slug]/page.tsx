import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/site/Section";
import { Picture } from "@/components/site/Picture";
import { NOTICIAS, newsBySlug } from "@/lib/content";
import { fmtFecha } from "@/lib/site";
export function generateStaticParams() { return NOTICIAS.map((n) => ({ slug: n.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const n = newsBySlug((await params).slug); return n ? { title: n.titulo, description: n.resumen } : {}; }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const n = newsBySlug((await params).slug); if (!n) notFound();
  return (<><PageHero kicker={fmtFecha(n.fecha)} title={n.titulo} />
    <article className="container-x max-w-3xl space-y-6 py-14 text-lg leading-relaxed">
      {n.imagen[0] && <div className="aspect-[16/9] overflow-hidden rounded-3xl"><Picture img={n.imagen[0]} alt="" sizes="(min-width:768px) 48rem, 100vw" priority /></div>}
      {n.cuerpo.map((p, i) => <p key={i}>{p}</p>)}
    </article></>);
}
