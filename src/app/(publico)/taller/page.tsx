import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import TallerLoader from "@/components/taller/TallerLoader";
import { t } from "@/lib/content";
export const metadata: Metadata = { title: "Taller del Sueño · diseña tu casa en el terreno", description: "Coloca una casa, piscina, quincho o casa del árbol en una parcela, cámbiales el color y míralos de día, tarde, noche y con lluvia. En modo privado: nada se guarda." };
export default function Page() {
  return (<>
    <TallerLoader />
    <section className="container-x grid gap-6 py-14 lg:grid-cols-[1.3fr_1fr]">
      <div className="space-y-3"><p className="font-mono text-xs font-bold uppercase tracking-[0.28em] text-primary">{t("taller.kicker")}</p>
        <h1 className="text-3xl font-semibold md:text-4xl">{t("taller.titulo")}</h1><p className="text-lg text-muted-foreground">{t("taller.sub")}</p>
        <p className="rounded-2xl border border-border bg-card p-4 text-sm text-muted-foreground">{t("taller.aviso")}</p></div>
      <div className="space-y-4"><div className="rounded-3xl border border-primary/40 bg-primary/10 p-5"><p className="flex items-center gap-2 font-bold"><ShieldCheck className="size-5 text-primary" aria-hidden />{t("taller.privado")}</p><p className="mt-1 text-sm text-muted-foreground">{t("taller.privado.detalle")}</p></div>
        <p className="text-sm text-muted-foreground">{t("taller.proximamente")}</p>
        <Link href="/compra-sin-sorpresas/" className="btn-ghost">Revisa la guía «Compra sin sorpresas»</Link></div>
    </section></>);
}
