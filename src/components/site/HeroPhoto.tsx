"use client";
import { useCallback, useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import { HERO, t } from "@/lib/content";
import { imgSrcSet, imgUrl } from "@/lib/site";

/** Portada con fotografías reales (hoja «Hero»). Cambia despacio; se detiene con prefers-reduced-motion, pestaña oculta o botón. */
export function HeroPhoto({ children }: { children: React.ReactNode }) {
  const [i, setI] = useState(0); const [paused, setPaused] = useState(false); const [reduce, setReduce] = useState(false);
  useEffect(() => { const m = matchMedia("(prefers-reduced-motion: reduce)"); setReduce(m.matches); const f = () => setReduce(m.matches); m.addEventListener("change", f); return () => m.removeEventListener("change", f); }, []);
  const next = useCallback(() => setI((v) => (v + 1) % HERO.length), []);
  useEffect(() => {
    if (reduce || paused || HERO.length < 2) return;
    const id = setInterval(() => { if (!document.hidden) next(); }, 7500);
    return () => clearInterval(id);
  }, [reduce, paused, next]);
  const cur = HERO[i];
  return (
    <section className="relative isolate h-[100dvh] min-h-[36rem] overflow-hidden bg-[color:var(--hero-night)] text-nieve lg:h-[92dvh]" aria-label={cur.alt}>
      {HERO.map((h, k) => (
        <div key={h.id} aria-hidden={k !== i} className={`absolute inset-0 transition-opacity duration-[1800ms] ease-in-out ${k === i ? "opacity-100" : "opacity-0"}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imgUrl(h.imagen, 1536)} srcSet={imgSrcSet(h.imagen)} sizes="100vw" width={h.imagen.w} height={h.imagen.h} alt={k === i ? h.alt : ""}
            loading={k === 0 ? "eager" : "lazy"} fetchPriority={k === 0 ? "high" : "auto"} decoding="async"
            style={{ objectPosition: h.foco }} className={`h-full w-full object-cover ${k === i && !reduce ? "hero-kb" : ""}`} />
        </div>
      ))}
      {/* velo cálido: legibilidad del texto sin apagar la foto */}
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgb(20_35_26/.82)_0%,rgb(20_35_26/.38)_38%,rgb(20_35_26/.08)_70%,rgb(20_35_26/.28)_100%)]" />
      <div className="relative z-10 h-full">{children}</div>
      <div className="absolute inset-x-0 bottom-[calc(5.6rem+env(safe-area-inset-bottom))] z-10 flex items-center justify-between gap-2 pl-4 pr-20 lg:bottom-16 lg:px-8">
        <p className="rounded-full bg-black/35 px-3 py-1 text-xs text-nieve/95 backdrop-blur-sm">{t("hero.credito")} · {cur.lugar}</p>
        {HERO.length > 1 && (
          <div className="flex items-center gap-1">
            {HERO.map((h, k) => (
              <button key={h.id} type="button" onClick={() => setI(k)} aria-label={`${t("hero.ir")} ${k + 1}`} aria-current={k === i} className="grid size-9 place-items-center">
                <span className={`block h-2 rounded-full transition-all ${k === i ? "w-6 bg-alba" : "w-2 bg-nieve/60"}`} />
              </button>))}
            <button type="button" onClick={() => setPaused((v) => !v)} aria-pressed={paused} aria-label={paused ? t("hero.seguir") : t("hero.pausar")} className="grid size-9 place-items-center rounded-full bg-black/35 backdrop-blur-sm">
              {paused ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}
            </button>
          </div>)}
      </div>
    </section>
  );
}
