"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { HeroPoster } from "./HeroPoster";
import { detectTier, type Tier } from "@/lib/perf";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

/**
 * Contenedor del hero: sección alta con capa «sticky». El scroll (0→1) hace amanecer la escena.
 * Tier low (reduced-motion / sin WebGL / poca memoria) → solo póster. La escena se pausa fuera de pantalla.
 */
export function Hero3D({ children }: { children: React.ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const [tier, setTier] = useState<Tier>("low");
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    setTier(detectTier());
    const el = wrap.current; if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const update = () => {
      raf = 0; const r = el.getBoundingClientRect(); const total = r.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
      progress.current = reduce ? 0.55 : p; el.style.setProperty("--p", String(progress.current));
      el.style.setProperty("--sun-o", String(0.15 + progress.current * 0.8));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update(); window.addEventListener("scroll", on, { passive: true }); window.addEventListener("resize", on);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 }); io.observe(el);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); io.disconnect(); if (raf) cancelAnimationFrame(raf); };
  }, []);

  return (
    <div ref={wrap} className="hero relative h-[170dvh] min-h-[1100px]" style={{ ["--p" as string]: 0 }}>
      <div className="sticky top-0 h-[100dvh] min-h-[620px] overflow-hidden">
        <HeroPoster />
        {tier !== "low" && (
          <div className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}>
            <HeroScene progress={progress} quality={tier} active={visible} onReady={() => setReady(true)} />
          </div>
        )}
        {/* Velo de contraste bajo el texto (se aclara al amanecer) + fundido al fondo de la página */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[78%] bg-gradient-to-t from-[#061922]/90 via-[#061922]/55 to-transparent" style={{ opacity: "calc(1 - var(--p) * 0.45)" }} />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
        {children}
      </div>
    </div>
  );
}
