"use client";
import { useEffect } from "react";
import { api, backendConfigured } from "@/lib/api";
import { temaCss } from "@/lib/tema";
import type { TemaRow } from "@/lib/content";

/** Aplica la paleta de la hoja «Tema» en vivo (sin recompilar). No guarda nada en el navegador; si falla, queda la paleta incluida en el build. */
export function LiveTheme() {
  useEffect(() => {
    if (!backendConfigured()) return;
    const run = async () => {
      const r = await api<{ tema: TemaRow[] }>("public.tema");
      if (!r.ok || !r.d?.tema?.length) return;
      let el = document.getElementById("tema-vivo") as HTMLStyleElement | null;
      if (!el) { el = document.createElement("style"); el.id = "tema-vivo"; document.head.appendChild(el); }
      el.textContent = temaCss(r.d.tema);
    };
    const w = window as unknown as { requestIdleCallback?: (f: () => void) => void };
    if (w.requestIdleCallback) w.requestIdleCallback(run); else setTimeout(run, 1200);
  }, []);
  return null;
}
