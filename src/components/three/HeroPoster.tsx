/**
 * Póster estático del hero (SVG). Es el LCP, el fallback para dispositivos débiles / reduced-motion / sin WebGL,
 * y la base sobre la que aparece el 3D. Los colores siguen --p (0 = noche azul, 1 = amanecer) fijado por Hero3D.
 */
const STARS = Array.from({ length: 46 }, (_, i) => {
  const s = Math.sin(i * 91.7) * 43758.5453; const r = (k: number) => { const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); };
  void s; return { x: Math.round(r(1) * 1440), y: Math.round(r(2) * 420), r: 0.7 + r(3) * 1.3, d: Math.round(r(4) * 4000) };
});

export function HeroPoster() {
  return (
    <div className="hero-poster absolute inset-0 overflow-hidden" aria-hidden="true">
      <svg viewBox="0 0 1440 800" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="lake" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--c-lake-a)" /><stop offset="1" stopColor="var(--c-lake-b)" />
          </linearGradient>
          <radialGradient id="sun" cx="50%" cy="100%" r="60%">
            <stop offset="0" stopColor="#FFD9A0" stopOpacity="var(--sun-o)" /><stop offset="1" stopColor="#F2A65A" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g style={{ opacity: "calc(1 - var(--p) * 1.1)" }}>
          {STARS.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#EAF2F0" style={{ animation: `twinkle ${3 + (i % 4)}s ease-in-out ${s.d}ms infinite` }} />)}
        </g>
        <rect x="0" y="260" width="1440" height="420" fill="url(#sun)" />
        {/* Volcán Mocho-Choshuenco (dos cumbres) */}
        <path d="M0 560 L160 520 L300 540 L430 470 L560 380 L640 250 L720 340 L770 318 L860 228 L950 330 L1010 345 L1160 450 L1300 500 L1440 520 V800 H0Z" fill="var(--c-mtn)" />
        <path d="M640 250 L605 306 L624 298 L641 320 L660 298 L674 308 L690 306Z M860 228 L798 290 L824 280 L848 304 L872 278 L894 300 L915 290Z" fill="var(--c-snow)" />
        <path d="M0 640 Q250 575 520 650 T1000 635 T1440 625 V800 H0Z" fill="var(--c-hill)" />
        <rect x="0" y="668" width="1440" height="140" fill="url(#lake)" />
        <g stroke="var(--c-glint)" strokeWidth="2" strokeLinecap="round" opacity=".55">
          <path d="M520 700h120M700 716h200M560 736h90M880 744h150M300 724h110" />
        </g>
        <path d="M0 740 Q300 690 640 760 T1440 730 V800 H0Z" fill="var(--c-front)" />
      </svg>
    </div>
  );
}
