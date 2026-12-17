import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { PAGINAS } from "@/lib/content";
export const metadata: Metadata = { title: "Nuestra empresa", description: "Profesionales de la zona con más de 20 años de experiencia en corretaje de propiedades en la Región de Los Ríos." };
export default function Page() {
  const p = PAGINAS["nuestra-empresa"];
  return (<>
    <PageHero kicker={p.subtitulo} title="Conocemos el sur y conectamos personas con él" />
    <section className="container-x grid gap-14 py-16 lg:grid-cols-[1.3fr_1fr]">
      <div className="space-y-6 text-lg leading-relaxed">{p.parrafos.map((t, i) => <Reveal key={i}><p className={i === 0 ? "text-2xl font-display leading-snug" : ""}>{t}</p></Reveal>)}
        <Reveal><div className="border-l-2 border-primary pl-5"><p className="font-display text-xl font-semibold">{p.firma.nombre}</p><p className="text-muted-foreground">{p.firma.cargo}</p></div></Reveal></div>
      <aside className="space-y-4"><div className="glass rounded-3xl p-7"><p className="tabular text-5xl font-semibold text-primary">20+</p><p className="mt-1 text-muted-foreground">años de experiencia de los profesionales del equipo</p></div>
        <div className="rounded-3xl bg-[color:var(--color-bosque)] p-7 text-nieve"><p className="font-display text-xl">Adquirir un terreno en el sur no es solo comprar metros cuadrados: es invertir en una mejor calidad de vida.</p><Link href="/contacto/" className="btn-cta mt-6">Hablemos</Link></div></aside>
    </section></>);
}
