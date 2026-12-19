"use client";
import { useState } from "react";
import { KeyRound } from "lucide-react";
import { api } from "@/lib/api";
import { t } from "@/lib/content";

export type Sess = { token: string; usuario: string; rol: string; demo: boolean; fc?: boolean };
export const field = "min-h-12 w-full rounded-2xl border border-input bg-card px-4 text-base";
export const fecha = (iso?: string) => { if (!iso) return ""; const d = new Date(iso); return isNaN(+d) ? "" : d.toLocaleDateString("es-CL", { day: "2-digit", month: "short", year: "numeric" }); };
export const clp = (v: unknown) => (v === "" || v == null || isNaN(Number(v)) ? "" : new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 }).format(Number(v)));

/** Cambio de clave (usado por el cliente, también cuando es obligatorio por clave temporal). */
export function CambiarClave({ s, onDone, obligatorio }: { s: Sess; onDone: (x: Sess) => void; obligatorio?: boolean }) {
  const [pw, setPw] = useState({ actual: "", nueva: "" }); const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false);
  const go = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true); setMsg("");
    const r = await api("auth.cambiarClave", pw, s.token); setBusy(false);
    if (r.ok) { setPw({ actual: "", nueva: "" }); setMsg(t("portal.clave.ok")); onDone({ ...s, demo: false, fc: false }); } else setMsg(r.e?.m ?? "Error");
  };
  return (
    <form onSubmit={go} className="mx-auto max-w-md space-y-3 rounded-3xl border border-border bg-card p-6">
      <h2 className="flex items-center gap-2 text-xl font-semibold"><KeyRound className="size-5 text-primary" aria-hidden />{obligatorio ? t("cl.fc.titulo") : t("portal.clave.titulo")}</h2>
      {obligatorio && <p className="text-sm text-muted-foreground">{t("cl.fc.texto")}</p>}
      <label className="block text-sm font-bold">{t("portal.clave.actual")}<input type="password" autoComplete="current-password" required value={pw.actual} onChange={(e) => setPw({ ...pw, actual: e.target.value })} className={`${field} mt-1 font-normal`} /></label>
      <label className="block text-sm font-bold">{t("portal.clave.nueva")}<input type="password" autoComplete="new-password" required value={pw.nueva} onChange={(e) => setPw({ ...pw, nueva: e.target.value })} className={`${field} mt-1 font-normal`} /></label>
      <p className="text-xs text-muted-foreground">{t("portal.clave.reglas")}</p>
      {msg && <p role="status" className="rounded-2xl border border-border p-3 text-sm font-semibold">{msg}</p>}
      <button type="submit" disabled={busy} className="btn-cta w-full disabled:opacity-60">{t("portal.clave.guardar")}</button>
    </form>);
}
