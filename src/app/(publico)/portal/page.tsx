import type { Metadata } from "next";
import Link from "next/link";
import { LockKeyhole } from "lucide-react";
import { PageHero } from "@/components/site/Section";
export const metadata: Metadata = { title: "Portal de clientes", robots: { index: false, follow: false } };
export default function Page() {
  return (<><PageHero kicker="Acceso privado" title="Portal de clientes" sub="Consulta el historial de tus operaciones, tus consultas privadas y tus documentos." />
    <section className="container-x max-w-xl py-16"><div className="space-y-5 rounded-3xl border border-border bg-card p-8 text-center"><LockKeyhole className="mx-auto size-12 text-primary" aria-hidden />
      <h2 className="text-2xl font-semibold">Estamos activando el acceso</h2>
      <p className="text-muted-foreground">El ingreso con usuario y contraseña asignados se habilita en la próxima etapa. Mientras tanto, tu asesor te comparte la información por los canales habituales.</p>
      <Link href="/contacto/" className="btn-cta">Contactar a mi asesor</Link></div></section></>);
}
