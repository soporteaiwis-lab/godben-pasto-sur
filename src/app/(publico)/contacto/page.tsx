import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/site/Section";
import { ContactForm } from "@/components/site/ContactForm";
import { cfg, t } from "@/lib/content";
export const metadata: Metadata = { title: "Contacto", description: "Da el primer paso para tu próxima inversión en el sur. Déjanos tu mensaje y un asesor te responderá muy pronto." };
export default function Page() {
  const c = cfg.contacto;
  return (<><PageHero kicker="Hablemos" title={t("contacto.enviar")} sub={t("contacto.intro")} />
    <section className="container-x grid gap-10 py-16 lg:grid-cols-[1.3fr_1fr]">
      <Suspense fallback={<div className="h-96 animate-shimmer rounded-3xl bg-card" />}><ContactForm /></Suspense>
      <aside className="space-y-6">
        <div className="rounded-3xl border border-border bg-card p-7"><h2 className="mb-4 text-xl font-semibold">{t("contacto.detalles")}</h2>
          <ul className="space-y-1">
            <li><a className="flex min-h-11 items-center gap-3 font-semibold hover:text-primary" href={`tel:${c.telefono.replace(/\s/g, "")}`}><Phone className="size-5 text-primary" aria-hidden /><span className="tabular">{c.telefono}</span></a></li>
            <li><a className="flex min-h-11 items-center gap-3 font-semibold hover:text-primary" href={`mailto:${c.email}`}><Mail className="size-5 text-primary" aria-hidden />{c.email}</a></li>
            <li className="flex gap-3 py-2"><MapPin className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />{c.zona}</li>
          </ul>
          <a href={c.whatsapp_url} target="_blank" rel="noopener" className="btn-cta mt-4 w-full"><MessageCircle className="size-5" aria-hidden />WhatsApp</a></div>
        <div className="rounded-3xl border border-border bg-card p-7"><h2 className="mb-4 flex items-center gap-2 text-xl font-semibold"><Clock className="size-5 text-primary" aria-hidden />{t("contacto.horarios")}</h2>
          <ul className="divide-y divide-border">{cfg.horarios.map((h) => <li key={h.dias} className="flex justify-between gap-4 py-2.5"><span>{h.dias}</span><span className="tabular font-semibold">{h.horas}</span></li>)}</ul></div>
      </aside></section></>);
}
