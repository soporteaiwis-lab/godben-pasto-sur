import type { Metadata } from "next";
import { PageHero } from "@/components/site/Section";
import { PropertyExplorer } from "@/components/site/PropertyExplorer";
import { PROPIEDADES } from "@/lib/content";

export const metadata: Metadata = { title: "Parcelas y propiedades en Panguipulli, Lanco y Malalhue", description: "Revisa parcelas y propiedades disponibles en Panguipulli, Lanco y sectores de la Región de Los Ríos, con asesoría inmobiliaria de Godben." };

export default function Page() {
  return (
    <>
      <PageHero kicker="Catálogo" title="Parcelas y propiedades en el sur" sub="Ubicación, superficie, precio y características de cada publicación. Consulta la disponibilidad directamente con Godben." />
      <section className="container-x py-12 md:py-16"><PropertyExplorer props={PROPIEDADES} /></section>
    </>
  );
}
