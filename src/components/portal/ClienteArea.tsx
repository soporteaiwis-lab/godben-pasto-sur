"use client";
import { useCallback, useEffect, useState } from "react";
import { CheckCircle2, Circle, Loader2, MessageSquare, Send, UserRound } from "lucide-react";
import { api } from "@/lib/api";
import { t } from "@/lib/content";
import { CambiarClave, clp, fecha, field, type Sess } from "./shared";

type Etapa = { id: string; nombre: string; texto: string };
type Venta = { id: string; propiedad: string; etapa: string; monto_clp: number | ""; notas: string; historial: { ts: string; etapa: string; nota: string }[]; actualizado: string };
type Consulta = { id: string; ts: string; asunto: string; mensaje: string; propiedad: string; estado: string; respuesta: string; ts_resp: string };
type Resumen = { cliente: { id: string; nombre: string; email: string; telefono: string }; etapas: Etapa[]; ventas: Venta[]; consultas: Consulta[]; max_consultas_dia: number };

/** Área del cliente: ve SOLO lo suyo (el servidor filtra por usuario; aquí no hay nada que manipular). */
export function ClienteArea({ s, onSess }: { s: Sess; onSess: (x: Sess) => void }) {
  const [tab, setTab] = useState<"proceso" | "consultas" | "datos">("proceso");
  const [r, setR] = useState<Resumen | null>(null); const [err, setErr] = useState(""); const [cargando, setCargando] = useState(true);
  const load = useCallback(async () => { const x = await api<Resumen>("cliente.resumen", {}, s.token); setCargando(false); if (x.ok && x.d) { setR(x.d); setErr(""); } else setErr(x.e?.m ?? "No se pudo cargar tu información."); }, [s.token]);
  useEffect(() => { load(); }, [load]);
  const tabs = [["proceso", t("cl.tab.proceso")], ["consultas", t("cl.tab.consultas")], ["datos", t("cl.tab.datos")]] as const;
  if (cargando) return <p className="flex items-center justify-center gap-2 p-10 text-muted-foreground"><Loader2 className="size-5 animate-spin" aria-hidden />…</p>;
  if (err || !r) return <p role="alert" className="rounded-3xl border border-border bg-card p-8 text-center text-muted-foreground">{err || t("portal.cliente.texto")}</p>;
  return (
    <div className="space-y-6">
      <div role="tablist" aria-label="Portal del cliente" className="flex flex-wrap gap-2">
        {tabs.map(([k, l]) => <button key={k} role="tab" type="button" aria-selected={tab === k} onClick={() => setTab(k)} className={`min-h-11 rounded-full border px-5 text-sm font-bold ${tab === k ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary"}`}>{l}</button>)}
      </div>
      {tab === "proceso" && <Proceso r={r} />}
      {tab === "consultas" && <Consultas s={s} r={r} reload={load} />}
      {tab === "datos" && <div className="space-y-6">
        <section className="space-y-3 rounded-3xl border border-border bg-card p-6"><h2 className="flex items-center gap-2 text-xl font-semibold"><UserRound className="size-5 text-primary" aria-hidden />{t("cl.datos.titulo")}</h2>
          <dl className="grid gap-3 sm:grid-cols-3"><div><dt className="text-xs font-bold uppercase text-muted-foreground">{t("cl.datos.nombre")}</dt><dd>{r.cliente.nombre}</dd></div><div><dt className="text-xs font-bold uppercase text-muted-foreground">{t("cl.datos.email")}</dt><dd className="break-all">{r.cliente.email}</dd></div><div><dt className="text-xs font-bold uppercase text-muted-foreground">{t("cl.datos.telefono")}</dt><dd>{r.cliente.telefono}</dd></div></dl>
          <p className="text-sm text-muted-foreground">{t("cl.datos.cambio")}</p></section>
        <CambiarClave s={s} onDone={onSess} /></div>}
    </div>);
}

function Proceso({ r }: { r: Resumen }) {
  if (!r.ventas.length) return <p className="rounded-3xl border border-border bg-card p-8 text-center text-muted-foreground">{t("cl.proceso.vacio")}</p>;
  return (<div className="space-y-6">
    {r.ventas.map((v) => {
      const idx = Math.max(0, r.etapas.findIndex((e) => e.id === v.etapa));
      return (<section key={v.id} className="space-y-5 rounded-3xl border border-border bg-card p-6">
        <header className="flex flex-wrap items-baseline justify-between gap-2"><h2 className="text-xl font-semibold">{t("cl.proceso.titulo")}{v.propiedad && <span className="font-normal text-muted-foreground"> · {v.propiedad}</span>}</h2>
          {v.monto_clp !== "" && <p className="tabular text-sm"><span className="text-muted-foreground">{t("cl.proceso.monto")}: </span><b>{clp(v.monto_clp)}</b></p>}</header>
        <ol className="space-y-3">{r.etapas.map((e, i) => {
          const hecho = i < idx, actual = i === idx;
          return (<li key={e.id} aria-current={actual ? "step" : undefined} className={`flex gap-3 rounded-2xl p-3 ${actual ? "border border-primary/50 bg-primary/10" : ""}`}>
            {hecho ? <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden /> : <Circle className={`mt-0.5 size-5 shrink-0 ${actual ? "text-primary" : "text-muted-foreground/50"}`} aria-hidden />}
            <div><p className={`font-bold ${i > idx ? "text-muted-foreground" : ""}`}>{e.nombre}{actual && <span className="ml-2 rounded-full bg-primary px-2 py-0.5 text-[0.65rem] font-bold uppercase text-primary-foreground">{t("cl.proceso.actual")}</span>}</p><p className="text-sm text-muted-foreground">{e.texto}</p></div></li>);
        })}</ol>
        {v.notas && <p className="rounded-2xl bg-muted/50 p-4 text-sm"><b>{t("cl.proceso.nota")}: </b>{v.notas}</p>}
        {v.actualizado && <p className="text-xs text-muted-foreground">{t("cl.proceso.actualizado")}: {fecha(v.actualizado)}</p>}
      </section>);
    })}
    <p className="text-xs text-muted-foreground">{t("cl.proceso.aviso")}</p></div>);
}

function Consultas({ s, r, reload }: { s: Sess; r: Resumen; reload: () => void }) {
  const [f, setF] = useState({ asunto: "", mensaje: "", propiedad: "" }); const [busy, setBusy] = useState(false); const [msg, setMsg] = useState("");
  const send = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true); setMsg("");
    const x = await api("cliente.consulta", f, s.token); setBusy(false);
    if (x.ok) { setF({ asunto: "", mensaje: "", propiedad: "" }); setMsg(t("cl.consultas.ok")); reload(); } else setMsg(x.e?.m ?? "Error");
  };
  return (<div className="space-y-6">
    <form onSubmit={send} className="space-y-3 rounded-3xl border border-border bg-card p-6"><h2 className="flex items-center gap-2 text-xl font-semibold"><MessageSquare className="size-5 text-primary" aria-hidden />{t("cl.consultas.titulo")}</h2><p className="text-sm text-muted-foreground">{t("cl.consultas.texto")}</p>
      <label className="block text-sm font-bold">{t("cl.consultas.asunto")}<input required maxLength={120} value={f.asunto} onChange={(e) => setF({ ...f, asunto: e.target.value })} className={`${field} mt-1 font-normal`} /></label>
      <label className="block text-sm font-bold">{t("cl.consultas.propiedad")}<input maxLength={120} value={f.propiedad} onChange={(e) => setF({ ...f, propiedad: e.target.value })} className={`${field} mt-1 font-normal`} /></label>
      <label className="block text-sm font-bold">{t("cl.consultas.mensaje")}<textarea required rows={4} maxLength={2000} value={f.mensaje} onChange={(e) => setF({ ...f, mensaje: e.target.value })} className={`${field} mt-1 py-3 font-normal`} /></label>
      {msg && <p role="status" className="rounded-2xl border border-border p-3 text-sm font-semibold">{msg}</p>}
      <button type="submit" disabled={busy} className="btn-cta disabled:opacity-60">{busy ? <Loader2 className="size-5 animate-spin" aria-hidden /> : <Send className="size-5" aria-hidden />}{t("cl.consultas.enviar")}</button></form>
    {r.consultas.length === 0 ? <p className="text-center text-muted-foreground">{t("cl.consultas.vacio")}</p> :
      <ul className="space-y-3">{r.consultas.map((q) => <li key={q.id} className="space-y-2 rounded-2xl border border-border bg-card p-4">
        <div className="flex flex-wrap items-center justify-between gap-2"><p className="font-bold">{q.asunto}</p><span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${q.estado === "respondida" ? "bg-primary/15 text-primary" : "bg-muted text-muted-foreground"}`}>{q.estado === "respondida" ? t("cl.consultas.respondida") : t("cl.consultas.abierta")}</span></div>
        <p className="whitespace-pre-line text-sm">{q.mensaje}</p><p className="text-xs text-muted-foreground">{fecha(q.ts)}{q.propiedad && ` · ${q.propiedad}`}</p>
        {q.respuesta && <div className="rounded-xl bg-primary/10 p-3 text-sm"><p className="font-bold">{t("cl.consultas.respuesta")}</p><p className="whitespace-pre-line">{q.respuesta}</p></div>}</li>)}</ul>}
  </div>);
}
