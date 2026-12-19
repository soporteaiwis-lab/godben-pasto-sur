"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AlertTriangle, Database, KeyRound, Loader2, LockKeyhole, LogOut, ShieldCheck, X } from "lucide-react";
import { api, backendConfigured } from "@/lib/api";
import { t } from "@/lib/content";
import { session } from "@/lib/session";
import { AdminClientes } from "@/components/portal/AdminClientes";
import { ClienteArea } from "@/components/portal/ClienteArea";
import { CambiarClave, type Sess } from "@/components/portal/shared";

type Tabla = { nombre: string; filas: number; privada: boolean };
const field = "min-h-12 w-full rounded-2xl border border-input bg-card px-4 text-base";

/** La sesión vive solo en memoria de la pestaña (se pierde al recargar): más seguro ante XSS y sin rastro en el equipo. */
export function PortalApp() {
  const [s, setS] = useState<Sess | null>(null); const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  const [f, setF] = useState({ user: "", pass: "" });
  if (!backendConfigured()) return (
    <div className="space-y-5 rounded-3xl border border-border bg-card p-8 text-center"><LockKeyhole className="mx-auto size-12 text-primary" aria-hidden />
      <h2 className="text-2xl font-semibold">{t("portal.prep.titulo")}</h2><p className="text-muted-foreground">{t("portal.prep.texto")}</p><Link href="/contacto/" className="btn-cta">Contactar a mi asesor</Link></div>);

  const login = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true); setErr("");
    const r = await api<Sess>("auth.login", { user: f.user, pass: f.pass }); setBusy(false);
    if (r.ok && r.d) { setS(r.d); session.set(r.d.token, r.d.usuario, r.d.demo); setF({ user: "", pass: "" }); } else setErr(r.e?.m ?? "No se pudo ingresar.");
  };
  if (!s) return (
    <form onSubmit={login} className="mx-auto max-w-md space-y-5 rounded-3xl border border-border bg-card p-6 md:p-8">
      <div><label htmlFor="pu" className="mb-1.5 block font-bold">{t("portal.f.user")}</label><input id="pu" autoComplete="username" required value={f.user} onChange={(e) => setF({ ...f, user: e.target.value })} className={field} /></div>
      <div><label htmlFor="pp" className="mb-1.5 block font-bold">{t("portal.f.pass")}</label><input id="pp" type="password" autoComplete="current-password" required value={f.pass} onChange={(e) => setF({ ...f, pass: e.target.value })} className={field} /></div>
      {err && <p role="alert" className="rounded-2xl bg-destructive/15 p-3 font-semibold text-destructive">{err}</p>}
      <button type="submit" disabled={busy} className="btn-cta w-full disabled:opacity-60">{busy ? <Loader2 className="size-5 animate-spin" aria-hidden /> : <LockKeyhole className="size-5" aria-hidden />}{t("portal.f.entrar")}</button>
    </form>);

  const out = async () => { await api("auth.logout", {}, s.token); session.clear(); setS(null); };
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3"><p className="flex items-center gap-2 font-semibold"><ShieldCheck className="size-5 text-primary" aria-hidden />{t("portal.hola")} <b>{s.usuario}</b> · {s.rol}</p>
        <button type="button" onClick={out} className="btn-ghost min-h-11 !px-4 text-sm"><LogOut className="size-4" aria-hidden />{t("portal.salir")}</button></div>
      {s.fc ? <CambiarClave s={s} obligatorio onDone={(x) => { setS(x); session.set(x.token, x.usuario, x.demo); }} />
        : s.rol === "root" ? <RootTabs s={s} onSess={setS} />
        : s.rol === "cliente" ? <ClienteArea s={s} onSess={setS} />
        : <p className="rounded-3xl border border-border bg-card p-8 text-center text-muted-foreground">{t("portal.cliente.texto")}</p>}
    </div>);
}

function RootTabs({ s, onSess }: { s: Sess; onSess: (x: Sess) => void }) {
  const [tab, setTab] = useState<"clientes" | "datos">("clientes");
  const tabs = [["clientes", t("portal.tab.clientes")], ["datos", t("portal.tab.datos")]] as const;
  return (<div className="space-y-6">
    <div role="tablist" aria-label="Administración" className="flex flex-wrap gap-2">{tabs.map(([k, l]) => <button key={k} role="tab" type="button" aria-selected={tab === k} onClick={() => setTab(k)} className={`min-h-11 rounded-full border px-5 text-sm font-bold ${tab === k ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary"}`}>{l}</button>)}</div>
    {tab === "clientes" ? <AdminClientes s={s} /> : <Admin s={s} onSess={onSess} />}
  </div>);
}

function Admin({ s, onSess }: { s: Sess; onSess: (x: Sess) => void }) {
  const [tablas, setTablas] = useState<Tabla[]>([]); const [vista, setVista] = useState<{ nombre: string; filas: Record<string, unknown>[]; demo: boolean } | null>(null);
  const [keys, setKeys] = useState<Record<string, boolean>>({}); const [msg, setMsg] = useState("");
  const [pw, setPw] = useState({ actual: "", nueva: "" }); const [ak, setAk] = useState({ proveedor: "gemini", clave: "" });
  const load = useCallback(async () => { const [a, b] = await Promise.all([api<Tabla[]>("admin.tablas", {}, s.token), api<Record<string, boolean>>("admin.apiKeys", {}, s.token)]); if (a.ok && a.d) setTablas(a.d); if (b.ok && b.d) setKeys(b.d); }, [s.token]);
  useEffect(() => { load(); }, [load]);
  const open = async (nombre: string) => { const r = await api<{ filas: Record<string, unknown>[]; demo: boolean }>("admin.tabla", { nombre }, s.token); if (r.ok && r.d) setVista({ nombre, filas: r.d.filas, demo: r.d.demo }); else setMsg(r.e?.m ?? "Error"); };
  const chPass = async (e: React.FormEvent) => { e.preventDefault(); const r = await api("auth.cambiarClave", pw, s.token); if (r.ok) { setMsg(t("portal.clave.ok")); setPw({ actual: "", nueva: "" }); onSess({ ...s, demo: false }); } else setMsg(r.e?.m ?? "Error"); };
  const saveKey = async (e: React.FormEvent) => { e.preventDefault(); const r = await api("admin.setApiKey", ak, s.token); if (r.ok) { setMsg(t("portal.api.ok")); setAk({ ...ak, clave: "" }); load(); } else setMsg(r.e?.m ?? "Error"); };
  const cols = vista?.filas[0] ? Object.keys(vista.filas[0]).slice(0, 7) : [];
  return (<>
    {s.demo && <div role="alert" className="flex gap-3 rounded-3xl border border-primary/50 bg-primary/10 p-5"><AlertTriangle className="mt-0.5 size-6 shrink-0 text-primary" aria-hidden /><div><p className="font-bold">{t("portal.demo.titulo")}</p><p className="text-sm text-muted-foreground">{t("portal.demo.texto")}</p></div></div>}
    {msg && <p role="status" className="rounded-2xl border border-border bg-card p-3 text-sm font-semibold">{msg}</p>}
    <section className="space-y-3"><h2 className="flex items-center gap-2 text-2xl font-semibold"><Database className="size-6 text-primary" aria-hidden />{t("portal.tablas")}</h2>
      <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{tablas.map((x) => <li key={x.nombre}><button type="button" onClick={() => open(x.nombre)} className="flex min-h-12 w-full items-center justify-between gap-2 rounded-2xl border border-border bg-card px-4 text-left hover:border-primary"><span className="font-bold">{x.nombre}{x.privada && <span className="ml-2 rounded-full bg-primary/15 px-2 py-0.5 text-[0.65rem] font-bold uppercase text-primary">{t("portal.privada")}</span>}</span><span className="tabular text-sm text-muted-foreground">{x.filas} {t("portal.filas")}</span></button></li>)}</ul>
      {vista && <div className="rounded-2xl border border-border bg-card"><div className="flex items-center justify-between p-3"><p className="font-bold">{vista.nombre}{vista.demo && " · demo"}</p><button type="button" onClick={() => setVista(null)} aria-label={t("portal.tabla.cerrar")} className="grid size-10 place-items-center rounded-full hover:bg-white/10"><X className="size-5" aria-hidden /></button></div>
        <div className="overflow-x-auto"><table className="w-full min-w-[32rem] text-left text-sm"><thead><tr className="border-y border-border">{cols.map((c) => <th key={c} scope="col" className="px-3 py-2 font-mono text-xs uppercase text-muted-foreground">{c}</th>)}</tr></thead>
          <tbody>{vista.filas.slice(0, 50).map((r, i) => <tr key={i} className="border-b border-border/50">{cols.map((c) => <td key={c} className="max-w-[16rem] truncate px-3 py-2">{typeof r[c] === "object" ? JSON.stringify(r[c]) : String(r[c] ?? "")}</td>)}</tr>)}</tbody></table></div></div>}
    </section>
    <section className="grid gap-6 md:grid-cols-2">
      <form onSubmit={chPass} className="space-y-3 rounded-3xl border border-border bg-card p-6"><h2 className="flex items-center gap-2 text-xl font-semibold"><KeyRound className="size-5 text-primary" aria-hidden />{t("portal.clave.titulo")}</h2>
        <label className="block text-sm font-bold">{t("portal.clave.actual")}<input type="password" autoComplete="current-password" required value={pw.actual} onChange={(e) => setPw({ ...pw, actual: e.target.value })} className={`${field} mt-1 font-normal`} /></label>
        <label className="block text-sm font-bold">{t("portal.clave.nueva")}<input type="password" autoComplete="new-password" required value={pw.nueva} onChange={(e) => setPw({ ...pw, nueva: e.target.value })} className={`${field} mt-1 font-normal`} /></label>
        <p className="text-xs text-muted-foreground">{t("portal.clave.reglas")}</p><button type="submit" className="btn-cta w-full">{t("portal.clave.guardar")}</button></form>
      <form onSubmit={saveKey} className="space-y-3 rounded-3xl border border-border bg-card p-6"><h2 className="text-xl font-semibold">{t("portal.api.titulo")}</h2><p className="text-xs text-muted-foreground">{t("portal.api.texto")}</p>
        <label className="block text-sm font-bold">{t("portal.api.proveedor")}<select value={ak.proveedor} onChange={(e) => setAk({ ...ak, proveedor: e.target.value })} className={`${field} mt-1 font-normal`}>{Object.keys(keys).length ? Object.keys(keys).map((k) => <option key={k} value={k}>{k} · {keys[k] ? t("portal.api.cfg") : t("portal.api.nocfg")}</option>) : <option value="gemini">gemini</option>}</select></label>
        <label className="block text-sm font-bold">{t("portal.api.clave")}<input type="password" autoComplete="off" spellCheck={false} disabled={s.demo} required value={ak.clave} onChange={(e) => setAk({ ...ak, clave: e.target.value })} className={`${field} mt-1 font-normal disabled:opacity-50`} /></label>
        <button type="submit" disabled={s.demo} className="btn-cta w-full disabled:opacity-50">{t("portal.api.guardar")}</button></form>
    </section></>);
}
