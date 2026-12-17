"use client";
import dynamic from "next/dynamic";
import { useState } from "react";
import { Box, Camera } from "lucide-react";
import { t } from "@/lib/content";

const Loading = ({ txt }: { txt: string }) => <div className="grid h-[70dvh] place-items-center bg-background text-muted-foreground">{txt}</div>;
const Maqueta = dynamic(() => import("./TallerApp"), { ssr: false, loading: () => <Loading txt="Preparando el terreno…" /> });
const Pizarra = dynamic(() => import("./PizarraApp"), { ssr: false, loading: () => <Loading txt="Preparando la pizarra…" /> });

/** Dos formas de diseñar: sobre una foto real (pizarra, por defecto) o en una maqueta 3D (juego). */
export default function TallerShell() {
  const [tab, setTab] = useState<"foto" | "3d">("foto");
  const opts = [["foto", t("pz.tabfoto"), Camera], ["3d", t("pz.tab3d"), Box]] as const;
  return (
    <div className="relative">
      <div role="tablist" aria-label="Modo del Taller" className="glass absolute left-3 top-[4.9rem] z-30 flex gap-1 rounded-full p-1 lg:left-1/2 lg:-translate-x-1/2">
        {opts.map(([k, label, Icon]) => (
          <button key={k} role="tab" type="button" aria-selected={tab === k} onClick={() => setTab(k)}
            className={`inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-sm font-bold transition-colors ${tab === k ? "bg-primary text-primary-foreground" : "hover:bg-accent"}`}><Icon className="size-4" aria-hidden />{label}</button>))}
      </div>
      {tab === "foto" ? <Pizarra /> : <Maqueta />}
    </div>
  );
}
