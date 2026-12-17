"use client";
import { useEffect, useState } from "react";

/** Valor de la UF (CLP) desde mindicador.cl. Caché local 6 h, timeout 6 s. Sin dato → null (no se muestra conversión). */
const KEY = "godben.uf.v1";
let inflight: Promise<number | null> | null = null;

async function fetchUF(): Promise<number | null> {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const { v, t } = JSON.parse(raw) as { v: number; t: number };
      if (Date.now() - t < 6 * 3600_000) return v;
    }
  } catch {}
  const ctl = new AbortController();
  const to = setTimeout(() => ctl.abort(), 6000);
  try {
    const r = await fetch("https://mindicador.cl/api/uf", { signal: ctl.signal });
    const d = await r.json();
    const v = Number(d?.serie?.[0]?.valor);
    if (!Number.isFinite(v) || v <= 0) return null;
    try { localStorage.setItem(KEY, JSON.stringify({ v, t: Date.now() })); } catch {}
    return v;
  } catch {
    try { const raw = localStorage.getItem(KEY); if (raw) return (JSON.parse(raw) as { v: number }).v; } catch {}
    return null;
  } finally { clearTimeout(to); }
}

export function useUF(): number | null {
  const [uf, setUf] = useState<number | null>(null);
  useEffect(() => {
    let alive = true;
    (inflight ??= fetchUF()).then((v) => { if (alive) setUf(v); });
    return () => { alive = false; };
  }, []);
  return uf;
}
