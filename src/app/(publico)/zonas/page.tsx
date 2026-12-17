import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { PropertyCard } from "@/components/site/PropertyCard";
import { JsonLd } from "@/components/site/JsonLd";
import { FAQ, PAGINAS, PROPIEDADES, ZONAS, cfg, t } from "@/lib/content";
export const metadata: Metadata = { title: "Parcelas en Panguipulli y Lanco | Región de Los Ríos", description: "Busca parcelas y propiedades en Panguipulli, Lanco, Malalhue, Melefquén, Purulón, Huellahue y Los Tallos. Consulta disponibilidad con Godben." };
export default function Page() {
  const z = PAGINAS["parcelas-zonas"];
  return (<>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.pregunta, acceptedAnswer: { "@type": "Answer", text: f.respuesta } })) }} />
    <PageHero kicker="Zonas donde trabajamos" title={z.titulo} sub={z.intro[0]} />
    <section className="container-x space-y-14 py-16">
      <p className="max-w-3xl text-lg">{z.intro[1]}</p>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{ZONAS.map((x, i) => <li key={x.id}><Reveal delay={i * 50} className="h-full rounded-3xl border border-border bg-card p-6"><h2 className="text-xl font-semibold">{x.nombre}</h2><p className="mt-1 text-sm font-bold text-primary">Comuna de {x.comuna}</p><p className="mt-3 text-muted-foreground">{x.descripcion}</p></Reveal></li>)}</ul>
      {z.secciones.map((s) => <Reveal key={s.titulo} className="max-w-3xl space-y-4"><h2 className="text-3xl font-semibold">{s.titulo}</h2>{s.texto.map((p, i) => <p key={i} className="text-lg text-foreground/90">{p}</p>)}</Reveal>)}
      <div><h2 className="mb-6 text-3xl font-semibold">Propiedades publicadas en la zona</h2><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{PROPIEDADES.slice(0, 6).map((p) => <PropertyCard key={p.id} p={p} />)}</div><p className="mt-6"><Link className="font-bold text-primary" href="/propiedades/">Revisa aquí todas las propiedades y su disponibilidad actual →</Link></p></div>
      <div className="max-w-3xl"><h2 className="mb-6 text-3xl font-semibold">{t("faq.titulo")}</h2><div className="space-y-3">{FAQ.map((f) => <details key={f.id} className="group rounded-2xl border border-border bg-card p-5"><summary className="flex min-h-11 cursor-pointer items-center justify-between gap-4 font-bold">{f.pregunta}<span aria-hidden className="text-primary transition-transform group-open:rotate-45">+</span></summary><p className="mt-3 text-muted-foreground">{f.respuesta}</p></details>)}</div></div>
      <Reveal className="rounded-3xl bg-[color:var(--color-lago)] p-8 text-nieve md:p-12"><h2 className="text-3xl font-semibold">{z.cierre.titulo}</h2><p className="mt-3 max-w-2xl text-niebla">{z.cierre.texto}</p><div className="mt-6 flex flex-col gap-3 sm:flex-row"><a className="btn-cta" href={cfg.contacto.whatsapp_url} target="_blank" rel="noopener">Hablar con Godben por WhatsApp</a><Link className="btn-ghost text-nieve" href="/contacto/">Formulario de contacto</Link></div></Reveal>
    </section></>);
}
