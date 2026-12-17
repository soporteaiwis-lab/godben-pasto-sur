import type { Metadata } from "next";
import { PageHero } from "@/components/site/Section";
import { cfg } from "@/lib/content";
export const metadata: Metadata = { title: "Política de privacidad" };
export default function Page() {
  return (<><PageHero kicker="Legal" title="Política de privacidad" />
    <article className="container-x max-w-3xl space-y-5 py-14 text-lg leading-relaxed">
      <p className="rounded-2xl border border-primary/40 bg-primary/10 p-4 text-base font-semibold">Borrador informativo pendiente de revisión legal. Debe validarse con un asesor antes de la puesta en producción definitiva.</p>
      <h2 className="text-2xl font-semibold">Qué datos recopilamos</h2><p>Solo los que nos entregas en el formulario de contacto: nombre, correo, teléfono y mensaje.</p>
      <h2 className="text-2xl font-semibold">Para qué los usamos</h2><p>Para responder tu consulta y coordinar visitas o gestiones de la propiedad que te interesa. No vendemos tus datos.</p>
      <h2 className="text-2xl font-semibold">Tus derechos</h2><p>Puedes pedir acceso, rectificación o eliminación de tus datos escribiendo a <a className="font-bold underline" href={`mailto:${cfg.contacto.email}`}>{cfg.contacto.email}</a>.</p>
    </article></>);
}
