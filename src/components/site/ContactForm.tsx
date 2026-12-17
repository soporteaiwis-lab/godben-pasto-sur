"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Loader2, MessageCircle } from "lucide-react";
import { api, backendConfigured } from "@/lib/api";
import { cfg, t } from "@/lib/content";
import { waLink } from "@/lib/site";

type S = "idle" | "sending" | "ok" | "fallback" | "error";

export function ContactForm() {
  const sp = useSearchParams(); const prop = sp.get("propiedad") ?? "";
  const [s, setS] = useState<S>("idle"); const [err, setErr] = useState<Record<string, string>>({}); const [msg, setMsg] = useState("");
  const [f, setF] = useState({ nombre: "", email: "", telefono: "", mensaje: prop ? `Hola, me interesa la propiedad: ${prop}.` : "", ok: false, hp: "" });
  const set = (k: string, v: string | boolean) => setF((x) => ({ ...x, [k]: v }));

  function validate() {
    const e: Record<string, string> = {};
    if (f.nombre.trim().length < 3) e.nombre = "Escribe tu nombre y apellido.";
    if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = "Escribe un correo válido, por ejemplo nombre@correo.cl.";
    if (f.telefono.replace(/\D/g, "").length < 8) e.telefono = "Escribe un teléfono de al menos 8 dígitos.";
    if (!f.ok) e.ok = "Necesitamos tu autorización para responderte.";
    setErr(e); return Object.keys(e).length === 0;
  }
  const waText = `Hola Godben, soy ${f.nombre || "(nombre)"}. ${f.mensaje || "Quisiera más información."} Mi teléfono: ${f.telefono || "-"}.`;

  async function submit(ev: React.FormEvent) {
    ev.preventDefault(); if (!validate()) return;
    if (f.hp) return; // honeypot
    if (!backendConfigured()) { setS("fallback"); return; }
    setS("sending");
    const r = await api("public.lead", { nombre: f.nombre, email: f.email, telefono: f.telefono, mensaje: f.mensaje, propiedad: prop, consentimiento: true });
    if (r.ok) setS("ok"); else { setMsg(r.e?.m ?? "No pudimos enviar tu mensaje."); setS("error"); }
  }

  if (s === "ok") return <div role="status" className="rounded-3xl border border-primary/40 bg-primary/10 p-8 text-center"><CheckCircle2 className="mx-auto mb-3 size-12 text-primary" aria-hidden /><h2 className="text-2xl font-semibold">¡Mensaje enviado!</h2><p className="mt-2 text-muted-foreground">Un asesor te responderá muy pronto.</p></div>;

  const field = "min-h-12 w-full rounded-2xl border border-input bg-card px-4 text-base outline-offset-2 placeholder:text-muted-foreground aria-[invalid=true]:border-destructive";
  const Err = ({ k }: { k: string }) => err[k] ? <p id={`e-${k}`} role="alert" className="mt-1.5 text-sm font-semibold text-destructive">{err[k]}</p> : null;
  return (
    <form onSubmit={submit} noValidate className="space-y-5 rounded-3xl border border-border bg-card p-6 md:p-8" aria-describedby={s === "error" ? "form-err" : undefined}>
      <div><label htmlFor="nombre" className="mb-1.5 block font-bold">{t("contacto.f.nombre")} <span aria-hidden className="text-destructive">*</span></label>
        <input id="nombre" name="nombre" autoComplete="name" required value={f.nombre} onChange={(e) => set("nombre", e.target.value)} aria-invalid={!!err.nombre} aria-describedby="e-nombre" className={field} /><Err k="nombre" /></div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div><label htmlFor="email" className="mb-1.5 block font-bold">{t("contacto.f.email")} <span aria-hidden className="text-destructive">*</span></label>
          <input id="email" name="email" type="email" inputMode="email" autoComplete="email" required value={f.email} onChange={(e) => set("email", e.target.value)} aria-invalid={!!err.email} aria-describedby="e-email" className={field} /><Err k="email" /></div>
        <div><label htmlFor="tel" className="mb-1.5 block font-bold">{t("contacto.f.telefono")} <span aria-hidden className="text-destructive">*</span></label>
          <input id="tel" name="telefono" type="tel" inputMode="tel" autoComplete="tel" required value={f.telefono} onChange={(e) => set("telefono", e.target.value)} aria-invalid={!!err.telefono} aria-describedby="e-telefono" className={field} /><Err k="telefono" /></div>
      </div>
      <div><label htmlFor="msg" className="mb-1.5 block font-bold">{t("contacto.f.mensaje")}</label>
        <textarea id="msg" name="mensaje" rows={5} value={f.mensaje} onChange={(e) => set("mensaje", e.target.value)} className={`${field} py-3`} /></div>
      <div aria-hidden className="absolute -left-[9999px]"><label>No completar<input tabIndex={-1} autoComplete="off" value={f.hp} onChange={(e) => set("hp", e.target.value)} /></label></div>
      <div><label className="flex min-h-11 items-start gap-3 text-sm"><input type="checkbox" checked={f.ok} onChange={(e) => set("ok", e.target.checked)} aria-invalid={!!err.ok} aria-describedby="e-ok" className="mt-1 size-5 accent-[var(--primary)]" /><span>{t("contacto.f.consentimiento")} Ver <a className="font-bold underline" href="/privacidad/">política de privacidad</a>.</span></label><Err k="ok" /></div>

      {s === "error" && <p id="form-err" role="alert" className="rounded-2xl bg-destructive/15 p-4 font-semibold text-destructive">{msg} Puedes escribirnos directo por WhatsApp.</p>}
      {s === "fallback" && <div role="status" className="space-y-3 rounded-2xl border border-primary/40 bg-primary/10 p-5"><p className="font-semibold">El envío automático se activa en la próxima etapa. Para que tu consulta no se pierda, envíala ahora por WhatsApp con tus datos ya escritos:</p><a href={waLink(cfg.contacto.whatsapp, waText)} target="_blank" rel="noopener" className="btn-cta w-full sm:w-auto"><MessageCircle className="size-5" aria-hidden />Enviar por WhatsApp</a></div>}
      <button type="submit" disabled={s === "sending"} className="btn-cta w-full disabled:opacity-60 sm:w-auto">{s === "sending" ? <><Loader2 className="size-5 animate-spin" aria-hidden />Enviando…</> : t("contacto.f.boton")}</button>
    </form>
  );
}
