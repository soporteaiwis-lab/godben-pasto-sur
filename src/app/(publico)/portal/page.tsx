import type { Metadata } from "next";
import { PageHero } from "@/components/site/Section";
import { PortalApp } from "@/components/site/PortalApp";
import { t } from "@/lib/content";
export const metadata: Metadata = { title: "Portal de clientes", robots: { index: false, follow: false } };
export default function Page() {
  return (<><PageHero kicker={t("portal.kicker")} title={t("portal.titulo")} sub={t("portal.sub")} /><section className="container-x max-w-4xl py-14"><PortalApp /></section></>);
}
