"use client";
import { useCallback, useEffect, useState } from "react";
import { AlertTriangle, Copy, Loader2, RefreshCw, UserPlus } from "lucide-react";
import { api } from "@/lib/api";
import { t } from "@/lib/content";
import { fecha, field, type Sess } from "./shared";

type Etapa = { id: string; nombre: string };
type Cli = { id: string; usuario: string; nombre: string; email: string; telefono: string; estado: string; notas: string; creado: string; ventas: number; consultas_abiertas: number };
type Cons = { id: string; cliente: string; nombre: string; ts: string; asunto: string; mensaje: string; propiedad: string; estado: string; respuesta: string };
type Venta = { id: string; cliente: string; propiedad: string; etapa: string; monto_clp: number | ""; notas: string };
type Temp = { id: string; usuario: string; clave_temporal: string };

export function AdminClientes({ s }: { s: Sess }) {
  const [d, setD] = useState<{ demo: boolean; etapas: Etapa[]; estados: string[]; clientes: Cli[] } | null>(null);
  const [cons, setCons] = useState<Cons[]>([]); const [ventas, setVentas] = useState<Venta[]>([]);
  const [msg, setMsg] = useState(""); const [temp, setTemp] = useState<Temp | null>(null); const [copiado, setCopiado] = useState(false);
  const [nuevo, setNuevo] = useState({ nombre: "", email: "", telefono: "", usuario: "" }); const [busy, setBusy] = useState(false);
  const [sel, setSel] = useState<string | null>(null);
  const load = useCallback(async () => {
    const [a, b, c] = await Promise.all([api<typeof d>("admin.clientes", {}, s.token), api<{ consultas: Cons[] }>("admin.consultas", {}, s.token), api<{ ventas: Venta[] }>("admin.ventas", {}, s.token)]);
    if (a.ok && a.d) setD(a.d); else setMsg(a.e?.m ?? "No se pudo cargar.");
    if (b.ok && b.d) setCons(b.d.consultas); if (c.ok && c.d) setVentas(c.d.ventas);
  }, [s.token]);
  useEffect(() => { load(); }, [load]);
  const demo = d?.demo ?? s.demo;

  const crear = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true); setMsg(""); setTemp(null);
    const r = await api<Temp>("admin.cliente.crear", nuevo, s.token); setBusy(false);
    if (r.ok && r.d) { setTemp(r.d); setNuevo({ nombre: "", email: "", telefono: "", usuario: "" }); load(); } else setMsg(r.e?.m ?? "Error");
  };
  const reset = async (id: string) => { const r = await api<Temp>("admin.cliente.resetClave", { id }, s.token); if (r.ok && r.d) { setTemp(r.d); setMsg(""); } else setMsg(r.e?.m ?? "Error"); };
  const copiar = async () => { if (!temp) return; try { await navigator.clipboard.writeText(`Usuario: ${temp.usuario}\nClave temporal: ${temp.clave_temporal}`); setCopiado(true); setTimeout(() => setCopiado(false), 2000); } catch { /* el usuario puede copiarla a mano */ } };

  return (<div className="space-y-8">
    {demo && <div role="alert" className="flex gap-3 rounded-3xl border border-primary/50 bg-primary/10 p-5"><AlertTriangle className="mt-0.5 size-6 shrink-0 text-primary" aria-hidden /><p className="text-sm">{t("adm.cl.demo")}</p></div>}
    {msg && <p role="status" className="rounded-2xl border border-border bg-card p-3 text-sm font-semibold">{msg}</p>}
    {temp && <div role="status" className="space-y-2 rounded-3xl border border-primary bg-primary/10 p-5"><p className="font-bold">{t("adm.cl.temp.titulo")} · {temp.usuario}</p>
      <p className="select-all rounded-xl bg-card p-3 font-mono text-lg tracking-wide">{temp.clave_temporal}</p><p className="text-sm text-muted-foreground">{t("adm.cl.temp.texto")}</p>
      <button type="button" onClick={copiar} className="btn-ghost min-h-11 !px-4 text-sm"><Copy className="size-4" aria-hidden />{copiado ? t("adm.cl.copiado") : t("adm.cl.copiar")}</button></div>}

    <form onSubmit={crear} className="grid gap-3 rounded-3xl border border-border bg-card p-6 sm:grid-cols-2"><h2 className="flex items-center gap-2 text-xl font-semibold sm:col-span-2"><UserPlus className="size-5 text-primary" aria-hidden />{t("adm.cl.nuevo")}</h2>
      <label className="block text-sm font-bold">{t("adm.cl.nombre")}<input required disabled={demo} value={nuevo.nombre} onChange={(e) => setNuevo({ ...nuevo, nombre: e.target.value })} className={`${field} mt-1 font-normal disabled:opacity-50`} /></label>
      <label className="block text-sm font-bold">{t("adm.cl.email")}<input type="email" required disabled={demo} value={nuevo.email} onChange={(e) => setNuevo({ ...nuevo, email: e.target.value })} className={`${field} mt-1 font-normal disabled:opacity-50`} /></label>
      <label className="block text-sm font-bold">{t("adm.cl.telefono")}<input type="tel" disabled={demo} value={nuevo.telefono} onChange={(e) => setNuevo({ ...nuevo, telefono: e.target.value })} className={`${field} mt-1 font-normal disabled:opacity-50`} /></label>
      <label className="block text-sm font-bold">{t("adm.cl.usuario")}<input disabled={demo} value={nuevo.usuario} onChange={(e) => setNuevo({ ...nuevo, usuario: e.target.value })} className={`${field} mt-1 font-normal disabled:opacity-50`} /></label>
      <button type="submit" disabled={demo || busy} className="btn-cta disabled:opacity-50 sm:col-span-2">{busy && <Loader2 className="size-5 animate-spin" aria-hidden />}{t("adm.cl.crear")}</button></form>

    <section className="space-y-3"><h2 className="text-2xl font-semibold">{t("adm.cl.titulo")}</h2>
      {!d || d.clientes.length === 0 ? <p className="text-muted-foreground">{t("adm.cl.vacio")}</p> :
        <ul className="space-y-2">{d.clientes.map((c) => <li key={c.id} className="rounded-2xl border border-border bg-card">
          <button type="button" aria-expanded={sel === c.id} onClick={() => setSel(sel === c.id ? null : c.id)} className="flex min-h-12 w-full flex-wrap items-center justify-between gap-2 px-4 py-2 text-left">
            <span><b>{c.nombre}</b> <span className="text-sm text-muted-foreground">· {c.id} · {c.usuario}</span></span>
            <span className="flex items-center gap-2 text-xs"><span className="rounded-full bg-muted px-2 py-0.5 font-bold">{c.estado}</span>{c.consultas_abiertas > 0 && <span className="rounded-full bg-primary px-2 py-0.5 font-bold text-primary-foreground">{c.consultas_abiertas} {t("adm.cl.abiertas")}</span>}</span></button>
          {sel === c.id && <Detalle s={s} c={c} d={d} demo={demo} ventas={ventas.filter((v) => v.cliente === c.id)} onSaved={load} onReset={() => reset(c.id)} setMsg={setMsg} />}
        </li>)}</ul>}
    </section>

    <Bandeja s={s} cons={cons} demo={demo} onSaved={load} setMsg={setMsg} />
    <button type="button" onClick={load} className="btn-ghost min-h-11 !px-4 text-sm"><RefreshCw className="size-4" aria-hidden />Actualizar</button>
  </div>);
}

function Detalle({ s, c, d, demo, ventas, onSaved, onReset, setMsg }: { s: Sess; c: Cli; d: { etapas: Etapa[]; estados: string[] }; demo: boolean; ventas: Venta[]; onSaved: () => void; onReset: () => void; setMsg: (m: string) => void }) {
  const [est, setEst] = useState({ estado: c.estado, notas: demo ? "" : c.notas });
  const v0 = ventas[0];
  const [v, setV] = useState({ id: v0?.id ?? "", propiedad: v0?.propiedad ?? "", etapa: v0?.etapa ?? d.etapas[0]?.id ?? "", monto_clp: v0?.monto_clp === "" || v0?.monto_clp == null ? "" : String(v0.monto_clp), nota: "" });
  const saveEst = async (e: React.FormEvent) => { e.preventDefault(); const r = await api("admin.cliente.estado", { id: c.id, ...est }, s.token); setMsg(r.ok ? "Guardado." : r.e?.m ?? "Error"); if (r.ok) onSaved(); };
  const saveV = async (e: React.FormEvent) => { e.preventDefault(); const r = await api("admin.venta.guardar", { cliente: c.id, ...v }, s.token); setMsg(r.ok ? "Avance guardado." : r.e?.m ?? "Error"); if (r.ok) { setV({ ...v, nota: "" }); onSaved(); } };
  const dis = "disabled:opacity-50";
  return (<div className="grid gap-5 border-t border-border p-4 lg:grid-cols-2">
    <form onSubmit={saveEst} className="space-y-3"><p className="text-sm text-muted-foreground">{c.email} · {c.telefono} · {fecha(c.creado)}</p>
      <label className="block text-sm font-bold">{t("adm.cl.estado")}<select disabled={demo} value={est.estado} onChange={(e) => setEst({ ...est, estado: e.target.value })} className={`${field} mt-1 font-normal ${dis}`}>{d.estados.map((x) => <option key={x}>{x}</option>)}</select></label>
      <label className="block text-sm font-bold">{t("adm.cl.notas")}<textarea disabled={demo} rows={3} maxLength={1000} value={est.notas} onChange={(e) => setEst({ ...est, notas: e.target.value })} className={`${field} mt-1 py-3 font-normal ${dis}`} /></label>
      <div className="flex flex-wrap gap-2"><button type="submit" disabled={demo} className={`btn-cta ${dis}`}>{t("adm.cl.guardar")}</button><button type="button" disabled={demo} onClick={onReset} className={`btn-ghost ${dis}`}>{t("adm.cl.reset")}</button></div></form>
    <form onSubmit={saveV} className="space-y-3"><p className="font-bold">{t("adm.cl.venta")}</p>
      <label className="block text-sm font-bold">{t("adm.cl.venta.prop")}<input disabled={demo} value={v.propiedad} onChange={(e) => setV({ ...v, propiedad: e.target.value })} className={`${field} mt-1 font-normal ${dis}`} /></label>
      <label className="block text-sm font-bold">{t("adm.cl.venta.etapa")}<select disabled={demo} value={v.etapa} onChange={(e) => setV({ ...v, etapa: e.target.value })} className={`${field} mt-1 font-normal ${dis}`}>{d.etapas.map((x) => <option key={x.id} value={x.id}>{x.nombre}</option>)}</select></label>
      <label className="block text-sm font-bold">{t("adm.cl.venta.monto")}<input disabled={demo} inputMode="numeric" value={v.monto_clp} onChange={(e) => setV({ ...v, monto_clp: e.target.value.replace(/[^0-9]/g, "") })} className={`${field} mt-1 font-normal ${dis}`} /></label>
      <label className="block text-sm font-bold">{t("adm.cl.venta.nota")}<input disabled={demo} maxLength={500} value={v.nota} onChange={(e) => setV({ ...v, nota: e.target.value })} className={`${field} mt-1 font-normal ${dis}`} /></label>
      <button type="submit" disabled={demo} className={`btn-cta ${dis}`}>{t("adm.cl.venta.guardar")}</button></form>
  </div>);
}

function Bandeja({ s, cons, demo, onSaved, setMsg }: { s: Sess; cons: Cons[]; demo: boolean; onSaved: () => void; setMsg: (m: string) => void }) {
  const [resp, setResp] = useState<Record<string, string>>({});
  const go = async (id: string) => { const r = await api("admin.consulta.responder", { id, respuesta: resp[id] ?? "" }, s.token); setMsg(r.ok ? "Respuesta enviada al portal del cliente." : r.e?.m ?? "Error"); if (r.ok) { setResp({ ...resp, [id]: "" }); onSaved(); } };
  if (!cons.length) return null;
  return (<section className="space-y-3"><h2 className="text-2xl font-semibold">{t("adm.cl.consultas")}</h2>
    <ul className="space-y-3">{cons.map((q) => <li key={q.id} className="space-y-2 rounded-2xl border border-border bg-card p-4">
      <div className="flex flex-wrap items-center justify-between gap-2"><p className="font-bold">{q.asunto} <span className="text-sm font-normal text-muted-foreground">· {q.nombre} · {q.cliente} · {fecha(q.ts)}</span></p><span className="rounded-full bg-muted px-2 py-0.5 text-xs font-bold">{q.estado}</span></div>
      {!demo && <p className="whitespace-pre-line text-sm">{q.mensaje}</p>}
      {q.respuesta && <p className="rounded-xl bg-primary/10 p-3 text-sm">{q.respuesta}</p>}
      {!demo && q.estado !== "respondida" && <div className="flex flex-col gap-2 sm:flex-row"><textarea rows={2} maxLength={2000} aria-label={t("adm.cl.respuesta")} placeholder={t("adm.cl.respuesta")} value={resp[q.id] ?? ""} onChange={(e) => setResp({ ...resp, [q.id]: e.target.value })} className={`${field} py-3`} /><button type="button" onClick={() => go(q.id)} className="btn-cta shrink-0">{t("adm.cl.responder")}</button></div>}
    </li>)}</ul></section>);
}
