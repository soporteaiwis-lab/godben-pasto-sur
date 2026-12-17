/** Detección de capacidad para decidir cuánto 3D mostrar. low → póster estático; mid → escena ligera; high → completa. */
export type Tier = "low" | "mid" | "high";

export function detectTier(): Tier {
  if (typeof window === "undefined") return "low";
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return "low";
  if (nav.connection?.saveData) return "low";
  try {
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl2") || c.getContext("webgl");
    if (!gl) return "low";
  } catch { return "low"; }
  const mem = nav.deviceMemory ?? 4;
  const cores = navigator.hardwareConcurrency ?? 4;
  if (mem < 2 || cores <= 2) return "low";
  const touch = matchMedia("(pointer: coarse)").matches;
  if (touch || mem <= 4 || cores <= 4) return "mid";
  return "high";
}
