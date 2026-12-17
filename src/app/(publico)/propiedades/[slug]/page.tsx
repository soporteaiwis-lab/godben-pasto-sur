import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, MessageCircle } from "lucide-react";
import { Gallery } from "@/components/site/Gallery";
import { Price } from "@/components/site/Price";
import { JsonLd } from "@/components/site/JsonLd";
import { cfg, PROPIEDADES, propBySlug, t } from "@/lib/content";
import { imgUrl, SITE_URL, waLink } from "@/lib/site";

export function generateStaticParams() { return PROPIEDADES.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = propBySlug((await params).slug); if (!p) return {};
  return { title: p.titulo, description: p.meta_desc, openGraph: { title: p.titulo, description: p.meta_desc, images: p.imagenes[0] ? [imgUrl(p.imagenes[0], 960)] : undefined } };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const p = propBySlug((await params).slug); if (!p) notFound();
  const wa = waLink(cfg.contacto.whatsapp, `Hola Godben, me interesa la propiedad «${p.titulo}». ¿Sigue disponible?`);
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "RealEstateListing", name: p.titulo, description: p.meta_desc, url: `${SITE_URL}/propiedades/${p.slug}/`,
        offers: { "@type": "Offer", price: p.precio, priceCurrency: p.moneda === "UF" ? "CLF" : "CLP", availability: "https://schema.org/InStock" },
        about: { "@type": "Place", name: p.sector, address: { "@type": "PostalAddress", addressLocality: p.comuna, addressRegion: "Región de Los Ríos", addressCountry: "CL" } } }} />
      <div className="container-x pb-8 pt-28 md:pt-36">
        <nav aria-label="Migas de pan" className="mb-6 text-sm"><Link href="/propiedades/" className="inline-flex min-h-11 items-center gap-2 font-semibold text-muted-foreground hover:text-primary"><ArrowLeft className="size-4" aria-hidden />Propiedades</Link></nav>
        <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
          <div className="min-w-0 space-y-10">
            <Gallery imgs={p.imagenes} alt={p.titulo} />
            {p.imagen_referencial && <p role="note" className="mt-3 rounded-2xl border border-primary/40 bg-primary/10 p-3 text-sm font-semibold">{t("prop.referencial.nota")}</p>}
            <section aria-labelledby="desc"><h2 id="desc" className="mb-4 text-2xl font-semibold">{t("propiedad.descripcion")}</h2><div className="space-y-4 text-lg leading-relaxed text-foreground/90">{p.descripcion.map((d, i) => <p key={i}>{d}</p>)}</div></section>
            <section aria-labelledby="car"><h2 id="car" className="mb-4 text-2xl font-semibold">{t("propiedad.caracteristicas")}</h2>
              <ul className="grid gap-x-8 gap-y-2.5 sm:grid-cols-2">{p.caracteristicas.map((c) => <li key={c} className="flex gap-3"><Check className="mt-1 size-5 shrink-0 text-primary" aria-hidden /><span>{c}</span></li>)}</ul></section>
            {p.ubicacion_texto && <section aria-labelledby="ubi"><h2 id="ubi" className="mb-3 text-2xl font-semibold">{t("propiedad.ubicacion")}</h2><p className="text-lg text-foreground/90">{p.ubicacion_texto}</p></section>}
          </div>
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="space-y-6 rounded-3xl border border-border bg-card p-6 shadow-xl shadow-black/10 md:p-8">
              <div><h1 className="font-display text-2xl font-semibold leading-snug md:text-3xl">{p.titulo}</h1><p className="mt-2 text-muted-foreground">{p.sector} · {p.comuna}</p></div>
              <Price precio={p.precio} moneda={p.moneda} size="lg" />
              {p.permuta && <p className="rounded-xl bg-primary/15 px-4 py-2 text-sm font-semibold">Se evalúa permuta por parcela similar en los alrededores de Panguipulli.</p>}
              <dl className="divide-y divide-border">{p.ficha.map(([k, v]) => <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-3 py-3 text-sm"><dt className="font-bold text-muted-foreground">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl>
              <div><h2 className="font-display text-xl font-semibold">{t("propiedad.cta.titulo")}</h2><p className="mt-2 text-sm text-muted-foreground">{p.cta}</p></div>
              <div className="flex flex-col gap-3">
                <a href={wa} target="_blank" rel="noopener" className="btn-cta"><MessageCircle className="size-5" aria-hidden />Consultar por WhatsApp</a>
                <Link href={`/contacto/?propiedad=${encodeURIComponent(p.slug)}`} className="btn-ghost">{t("propiedad.cta.boton")}</Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
