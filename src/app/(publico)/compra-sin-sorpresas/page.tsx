import type { Metadata } from "next";
import { PageHero } from "@/components/site/Section";
import { Checklist } from "@/components/site/Checklist";
import { t } from "@/lib/content";
export const metadata: Metadata = { title: "Compra sin sorpresas · guía para comprar una parcela", description: "Preguntas que casi nadie hace al comprar una parcela: agua, camino en invierno, riesgos, costos ocultos, trámites y plazos." };
export default function Page() {
  return (<><PageHero kicker={t("ck.kicker")} title={t("ck.titulo")} sub={t("ck.sub")} /><section className="container-x max-w-3xl py-14"><Checklist /></section></>);
}
