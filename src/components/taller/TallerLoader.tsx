"use client";
import dynamic from "next/dynamic";
const TallerApp = dynamic(() => import("./TallerApp"), { ssr: false, loading: () => <div className="grid h-[calc(100dvh-4rem)] min-h-[600px] place-items-center bg-[color:var(--color-lago)] text-niebla">Preparando el terreno…</div> });
export default function TallerLoader() { return <TallerApp />; }
