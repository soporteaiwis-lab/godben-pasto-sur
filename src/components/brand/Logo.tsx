import { asset } from "@/lib/site";

/** Monograma «G»: arco de lago + volcán con nieve + ondas. Usa currentColor para el trazo. */
export function Mark({ className = "size-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <path d="M50.4 16.6A24 24 0 1 0 55.9 34H42" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <path d="M14 43 26 21l14 22Z" style={{ fill: "var(--c-alba, #E3AE57)" }} />
      <path d="m21.6 29.2 4.4-8.2 4.4 8.2-2.2-1.6-2.2 2.4-2.2-2.4Z" style={{ fill: "var(--c-nieve, #F6F1E7)" }} />
      <path d="M19 48.5q3-2.6 6 0t6 0 6 0 6 0" fill="none" stroke="currentColor" strokeOpacity=".6" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ compact = false, light = false }: { compact?: boolean; light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-3 ${light ? "text-white drop-shadow-[0_1px_6px_rgba(0,0,0,.5)]" : "text-foreground"}`}>
      <Mark className="size-10 shrink-0" />
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[1.35rem] font-semibold tracking-[0.18em]">GODBEN</span>
          <span className={`mt-1 text-[0.62rem] font-bold uppercase tracking-[0.34em] ${light ? "text-alba" : "text-[color:var(--color-lenga)] dark:text-alba"}`}>Vida en el Sur</span>
        </span>
      )}
    </span>
  );
}

export const logoUrl = asset("/brand/logo-horizontal.svg");
