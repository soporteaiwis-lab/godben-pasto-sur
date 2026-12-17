import type { Metadata } from "next";
import Link from "next/link";
import { Scissors, Shovel, Sprout, Tractor, Trees, CalendarCheck } from "lucide-react";
import { PageHero } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { cfg } from "@/lib/content";
export const metadata: Metadata = { title: "Pasto Sur · Mantención integral de parcelas", description: "Mantención integral de parcelas en Panguipulli, Lanco y Malalhue: corte de pasto, desmalezado, poda y caminos interiores." };
const SERV = [
  { i: Scissors, t: "Corte de pasto", d: "Corte completo del terreno, incluyendo bordes y cercos." }, { i: Sprout, t: "Limpieza y desmalezado", d: "Control de matorrales y maleza en terrenos con vegetación densa." },
  { i: Trees, t: "Poda de árboles", d: "Poda de frutales y árboles del predio." }, { i: Shovel, t: "Caminos interiores", d: "Preparación y mantención de accesos dentro de la parcela." },
  { i: Tractor, t: "Maquinaria propia", d: "Tractor de corte, desbrozadora, motosierra y sopladora." }, { i: CalendarCheck, t: "Mantención mensual", d: "Plan periódico para parcelas y condominios." },
];
export default function Page() {
  return (<><PageHero kicker="Un proyecto del holding Godben" title="Pasto Sur: tu parcela, siempre lista" sub="Mantención integral de parcelas en Panguipulli, Lanco y Malalhue, para que disfrutes el sur sin preocuparte del terreno." />
    <section className="container-x py-16"><ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{SERV.map(({ i: Icon, t, d }, k) => <li key={t}><Reveal delay={k * 60} className="h-full rounded-3xl border border-border bg-card p-7"><span className="mb-4 grid size-12 place-items-center rounded-2xl bg-[color:var(--color-bosque)] text-alba"><Icon className="size-6" aria-hidden /></span><h2 className="text-xl font-semibold">{t}</h2><p className="mt-2 text-muted-foreground">{d}</p></Reveal></li>)}</ul>
      <Reveal className="mt-12 rounded-3xl bg-[color:var(--color-bosque)] p-8 text-nieve md:p-12"><h2 className="text-3xl font-semibold">¿Compraste una parcela con Godben?</h2><p className="mt-3 max-w-2xl text-niebla">Coordinamos la mantención desde el primer día. Pide tu cotización y te respondemos con la información disponible.</p><div className="mt-6 flex flex-col gap-3 sm:flex-row"><a className="btn-cta" href={cfg.contacto.whatsapp_url} target="_blank" rel="noopener">Cotizar por WhatsApp</a><Link className="btn-ghost text-nieve" href="/contacto/">Escribirnos</Link></div></Reveal></section></>);
}
