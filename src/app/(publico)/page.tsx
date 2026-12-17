import Link from "next/link";
import { ArrowRight, BadgeCheck, HeartHandshake, Leaf, MapPin, MessageCircle, ShieldCheck, Trees, ChevronDown } from "lucide-react";
import { HeroPhoto } from "@/components/site/HeroPhoto";
import { SocialFeed } from "@/components/site/SocialFeed";
import { Reveal } from "@/components/site/Reveal";
import { SectionHead } from "@/components/site/Section";
import { PropertyCard } from "@/components/site/PropertyCard";
import { Picture } from "@/components/site/Picture";
import { JsonLd } from "@/components/site/JsonLd";
import { cfg, NOTICIAS, PROPIEDADES, SERVICIOS, TESTIMONIOS, t } from "@/lib/content";
import { fmtFecha, SITE_URL } from "@/lib/site";

const PORQUE = [
  { i: ShieldCheck, k: 1 }, { i: HeartHandshake, k: 2 }, { i: MapPin, k: 3 }, { i: Leaf, k: 4 }, { i: Trees, k: 5 }, { i: BadgeCheck, k: 6 },
] as const;

export default function Home() {
  const destacadas = PROPIEDADES.filter((p) => p.destacada).slice(0, 6);
  const minUF = Math.min(...PROPIEDADES.filter((p) => p.moneda === "UF" && p.tipo === "parcela").map((p) => p.precio));
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": ["RealEstateAgent", "Organization"], name: "Godben Soluciones Inmobiliarias", url: SITE_URL, telephone: cfg.contacto.telefono, email: cfg.contacto.email,
        areaServed: cfg.zonas_cobertura.map((z) => ({ "@type": "Place", name: z })), sameAs: cfg.redes.filter((r) => r.url).map((r) => r.url) }} />

      <HeroPhoto>
        <div className="container-x relative flex h-full flex-col justify-end pb-[max(7.5rem,18dvh)] pt-28 text-nieve lg:pb-24">
          <p className="mb-4 w-fit max-w-full rounded-full bg-black/35 px-3.5 py-1.5 font-mono text-[0.68rem] font-bold uppercase tracking-[0.16em] text-alba backdrop-blur-sm sm:text-xs sm:tracking-[0.26em]">{t("home.hero.kicker")}</p>
          <h1 className="max-w-4xl text-[clamp(2.4rem,7.4vw,5.6rem)] font-semibold leading-[1.02] drop-shadow-[0_3px_24px_rgba(0,0,0,.5)]">{t("home.hero.titulo")}</h1>
          <p className="mt-5 max-w-xl text-lg text-nieve/90 drop-shadow md:text-xl">{t("home.hero.sub")}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/propiedades/" className="btn-cta">{t("home.hero.cta1")}<ArrowRight className="size-5" aria-hidden /></Link>
            <a href={cfg.contacto.whatsapp_url} target="_blank" rel="noopener" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-white/80 bg-black/25 px-6 font-bold text-white backdrop-blur-sm transition-colors hover:bg-black/40"><MessageCircle className="size-5" aria-hidden />{t("home.hero.cta2")}</a>
          </div>
        </div>
      </HeroPhoto>

      <section className="container-x -mt-10 grid gap-3 md:grid-cols-3" aria-label="Datos clave">
        {[["20+", "años de experiencia local"], [`UF ${minUF.toLocaleString("es-CL")}`, "parcelas desde (Flor del Lago)"], [String(cfg.zonas_cobertura.length), "sectores de cobertura"]].map(([v, l], i) => (
          <Reveal key={l} delay={i * 80} className="glass rounded-2xl px-6 py-5"><p className="tabular text-3xl font-semibold text-primary">{v}</p><p className="text-sm text-muted-foreground">{l}</p></Reveal>
        ))}
      </section>

      <section className="container-x pt-24" aria-labelledby="h-props">
        <SectionHead kicker="Catálogo" title={t("home.props.titulo")} sub="Parcelas, casas y terrenos con información clara de ubicación, superficie y precio." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{destacadas.map((p, i) => <Reveal key={p.id} delay={i * 70}><PropertyCard p={p} /></Reveal>)}</div>
        <div className="mt-10 text-center"><Link href="/propiedades/" className="btn-ghost">{t("home.props.todas")}<ArrowRight className="size-5" aria-hidden /></Link></div>
      </section>

      <section className="container-x pt-28" aria-labelledby="h-serv">
        <SectionHead kicker="Cómo te ayudamos" title={t("home.servicios.titulo")} sub={t("home.servicios.sub")} />
        <div className="grid gap-6 md:grid-cols-3">
          {SERVICIOS.map((s, i) => (
            <Reveal key={s.id} delay={i * 90}>
              <Link href={`/servicios/${s.slug}/`} className="group relative block h-full overflow-hidden rounded-3xl border border-border bg-card transition-all hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-black/25">
                <div className="aspect-[16/10] overflow-hidden"><div className="h-full transition-transform duration-700 group-hover:scale-105"><Picture img={s.imagen[0]} alt={s.alt} sizes="(min-width:768px) 33vw, 100vw" /></div></div>
                <div className="space-y-3 p-6"><h3 className="font-display text-2xl font-semibold">{s.titulo}</h3><p className="text-muted-foreground">{s.resumen}</p><span className="inline-flex items-center gap-2 font-bold text-primary">{t("home.servicios.leer")}<ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden /></span></div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mt-28 bg-[color:var(--color-lago)] py-24 text-nieve">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal><p className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.28em] text-alba">Nosotros</p><h2 className="text-3xl font-semibold md:text-5xl">{t("home.nosotros.titulo")}</h2>
            <p className="mt-5 text-lg text-niebla">{t("home.nosotros.texto")}</p>
            <blockquote className="mt-6 border-l-2 border-alba pl-5 font-display text-xl italic text-nieve/90">{t("home.nosotros.cita")}</blockquote>
            <Link href="/nuestra-empresa/" className="btn-cta mt-8">Conoce Godben<ArrowRight className="size-5" aria-hidden /></Link></Reveal>
          <Reveal delay={120}><ul className="grid gap-4 sm:grid-cols-2">{PORQUE.map(({ i: Icon, k }) => (
            <li key={k} className="rounded-2xl border border-white/10 bg-white/5 p-5"><Icon className="mb-3 size-7 text-alba" aria-hidden /><h3 className="font-sans text-base font-bold">{t(`home.porque.${k}.t`)}</h3><p className="mt-1 text-sm text-niebla">{t(`home.porque.${k}.d`)}</p></li>))}</ul></Reveal>
        </div>
      </section>

      <section id="testimonios" className="container-x scroll-mt-24 pt-28" aria-labelledby="h-test">
        <SectionHead kicker="Clientes" title={t("home.testimonios.titulo")} />
        <ul className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-4">
          {TESTIMONIOS.map((x, i) => (
            <li key={x.id} className="w-[85%] shrink-0 snap-center md:w-auto"><Reveal delay={i * 70} className="h-full rounded-3xl border border-border bg-card p-6">
              <p className="text-[0.95rem] leading-relaxed text-foreground/90">“{x.texto}”</p>
              <footer className="mt-5 flex items-center gap-3"><span className="grid size-11 place-items-center rounded-full bg-primary font-bold text-primary-foreground" aria-hidden>{x.nombre[0]}</span><div><p className="font-bold">{x.nombre}</p><p className="text-sm text-muted-foreground">{x.lugar}</p></div></footer></Reveal></li>
          ))}
        </ul>
      </section>

      <section className="container-x pt-28" aria-labelledby="h-news">
        <div className="flex items-end justify-between gap-4"><SectionHead kicker="Blog" title={t("home.noticias.titulo")} /><Link href="/noticias/" className="mb-10 hidden font-bold text-primary md:inline">{t("home.noticias.mas")} →</Link></div>
        <div className="grid gap-6 md:grid-cols-3">{NOTICIAS.map((n, i) => (
          <Reveal key={n.id} delay={i * 80}><Link href={`/noticias/${n.slug}/`} className="group block overflow-hidden rounded-3xl border border-border bg-card transition-all hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-black/25">
            <div className="aspect-[16/9] overflow-hidden bg-muted">{n.imagen[0] && <div className="h-full transition-transform duration-700 group-hover:scale-105"><Picture img={n.imagen[0]} alt="" sizes="(min-width:768px) 33vw, 100vw" /></div>}</div>
            <div className="space-y-2 p-5"><time dateTime={n.fecha} className="font-mono text-xs text-muted-foreground">{fmtFecha(n.fecha)}</time><h3 className="font-display text-xl font-semibold leading-snug">{n.titulo}</h3><span className="text-sm font-bold text-primary">{t("home.noticias.leer")} →</span></div>
          </Link></Reveal>))}</div>
      </section>

      <section className="container-x pt-28" aria-labelledby="h-social">
        <SectionHead kicker={t("social.kicker")} title={t("social.titulo")} />
        <SocialFeed />
      </section>

      <section className="container-x pt-28">
        <Reveal className="relative overflow-hidden rounded-[2rem] bg-primary p-8 text-primary-foreground md:p-14">
          <div aria-hidden className="absolute -right-16 -top-16 size-72 rounded-full bg-white/20 blur-3xl" />
          <h2 className="relative max-w-2xl text-3xl font-semibold md:text-5xl">{t("servicio.cta.titulo")}</h2>
          <p className="relative mt-4 max-w-2xl text-lg opacity-90">{t("servicio.cta.texto")}</p>
          <div className="relative mt-8 flex flex-col gap-3 sm:flex-row"><Link href="/contacto/" className="inline-flex min-h-12 items-center justify-center rounded-full bg-[color:var(--color-lago)] px-7 font-bold text-nieve transition-transform hover:-translate-y-0.5">{t("servicio.cta.boton")}</Link>
            <a href={cfg.contacto.whatsapp_url} target="_blank" rel="noopener" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-[color:var(--color-lago)] px-7 font-bold transition-transform hover:-translate-y-0.5"><MessageCircle className="size-5" aria-hidden />WhatsApp</a></div>
        </Reveal>
      </section>
    </>
  );
}
