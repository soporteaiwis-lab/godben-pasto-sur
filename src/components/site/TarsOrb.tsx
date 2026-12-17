"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Mic, MicOff, Send, Volume2, VolumeX, X } from "lucide-react";
import { t } from "@/lib/content";
import { answer, type Reply } from "@/lib/tars";

type Msg = { from: "bot" | "me"; text: string; links?: Reply["links"] };
interface SR { lang: string; interimResults: boolean; onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null; onend: (() => void) | null; onerror: (() => void) | null; start(): void; stop(): void }
const getSR = (): (new () => SR) | null => { if (typeof window === "undefined") return null; const w = window as unknown as { SpeechRecognition?: new () => SR; webkitSpeechRecognition?: new () => SR }; return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null; };

/** Orbe SVG: anillos que giran (se detienen con reduced-motion) y respira cuando escucha o habla. */
function Orb({ active, size = 56 }: { active: boolean; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden className={active ? "orb-active" : ""}>
      <defs><radialGradient id="og" cx="38%" cy="32%" r="75%"><stop offset="0" style={{ stopColor: "var(--c-nieve, #F6F1E7)" }} /><stop offset=".35" style={{ stopColor: "var(--c-alba, #E3AE57)" }} /><stop offset="1" style={{ stopColor: "var(--c-lago, #1F3A2D)" }} /></radialGradient></defs>
      <circle cx="32" cy="32" r="22" fill="url(#og)" />
      <g className="orb-ring" style={{ transformOrigin: "32px 32px" }}><circle cx="32" cy="32" r="28" fill="none" style={{ stroke: "var(--c-nieve, #F6F1E7)" }} strokeOpacity=".55" strokeWidth="1.4" strokeDasharray="3 7" /></g>
      <g className="orb-ring-r" style={{ transformOrigin: "32px 32px" }}><ellipse cx="32" cy="32" rx="30" ry="11" fill="none" style={{ stroke: "var(--c-niebla, #CDC7B1)" }} strokeOpacity=".6" strokeWidth="1" transform="rotate(-24 32 32)" /></g>
      <circle cx="25" cy="24" r="4" fill="#fff" fillOpacity=".55" />
    </svg>
  );
}

export function TarsOrb() {
  const path = usePathname(); const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]); const [text, setText] = useState(""); const [speak, setSpeak] = useState(false);
  const [listening, setListening] = useState(false); const [micNotice, setMicNotice] = useState(false); const [micOk, setMicOk] = useState(false);
  const end = useRef<HTMLDivElement>(null); const input = useRef<HTMLInputElement>(null); const rec = useRef<SR | null>(null);
  const supported = typeof window !== "undefined" && !!getSR();

  const say = useCallback((s: string) => { if (typeof window === "undefined" || !("speechSynthesis" in window)) return; window.speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(s.replace(/[•\n]+/g, ". ")); u.lang = "es-CL"; window.speechSynthesis.speak(u); }, []);
  const ask = useCallback((q: string) => {
    const clean = q.trim(); if (!clean) return; const r = answer(clean);
    setMsgs((m) => [...m, { from: "me", text: clean }, { from: "bot", text: r.text, links: r.links }]); setText("");
    if (speak) say(r.text);
  }, [speak, say]);

  useEffect(() => { if (open && msgs.length === 0) setMsgs([{ from: "bot", text: answer("hola").text }]); if (open) input.current?.focus(); }, [open, msgs.length]);
  useEffect(() => { end.current?.scrollIntoView({ block: "end" }); }, [msgs]);
  useEffect(() => { const k = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); }; window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, []);
  useEffect(() => { if (!open && typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel(); }, [open]);

  const startMic = () => {
    const S = getSR(); if (!S) return; const r = new S(); r.lang = "es-CL"; r.interimResults = false;
    r.onresult = (e) => { const tr = e.results[0]?.[0]?.transcript; if (tr) ask(tr); }; r.onend = () => setListening(false); r.onerror = () => setListening(false);
    rec.current = r; setListening(true); r.start();
  };
  const toggleMic = () => { if (listening) { rec.current?.stop(); return; } if (!micOk) { setMicNotice(true); return; } startMic(); };

  if (path?.replace(/\/$/, "").endsWith("/taller")) return null; // el Taller usa todo el espacio inferior
  const chips = [t("tars.chip1"), t("tars.chip2"), t("tars.chip3"), t("tars.chip4")];
  return (<>
    {!open && (
      <button type="button" onClick={() => setOpen(true)} aria-label={t("tars.abrir")} className="orb-btn fixed bottom-[calc(6.4rem+env(safe-area-inset-bottom))] right-3 z-40 grid size-16 place-items-center rounded-full border border-white/20 bg-[color:var(--color-lago)]/85 shadow-2xl shadow-black/40 backdrop-blur transition-transform hover:scale-105 lg:bottom-6 lg:right-6">
        <Orb active={false} size={52} />
      </button>)}
    {open && (
      <div role="dialog" aria-label={t("tars.nombre")} className="glass fixed inset-x-2 bottom-[calc(5.4rem+env(safe-area-inset-bottom))] z-50 flex max-h-[72dvh] flex-col overflow-hidden rounded-3xl lg:inset-x-auto lg:bottom-6 lg:right-6 lg:w-[24rem] lg:max-h-[34rem]">
        <header className="flex items-center gap-3 border-b border-border/60 p-3">
          <Orb active={listening} size={44} />
          <div className="min-w-0 flex-1"><p className="font-display text-lg font-semibold leading-none">{t("tars.nombre")}</p><p className="truncate text-xs text-muted-foreground">{t("tars.sub")}</p></div>
          <button type="button" onClick={() => { setSpeak((v) => !v); if (speak && typeof window !== "undefined") window.speechSynthesis?.cancel(); }} aria-pressed={speak} aria-label={t("tars.voz")} className="grid size-11 place-items-center rounded-full hover:bg-white/10">{speak ? <Volume2 className="size-5 text-primary" aria-hidden /> : <VolumeX className="size-5" aria-hidden />}</button>
          <button type="button" onClick={() => setOpen(false)} aria-label={t("tars.cerrar")} className="grid size-11 place-items-center rounded-full hover:bg-white/10"><X className="size-5" aria-hidden /></button>
        </header>
        <div className="flex-1 space-y-3 overflow-y-auto overscroll-contain p-3" aria-live="polite">
          {msgs.map((m, i) => (
            <div key={i} className={m.from === "me" ? "flex justify-end" : "flex"}>
              <div className={`max-w-[88%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-[0.93rem] leading-relaxed ${m.from === "me" ? "bg-primary text-primary-foreground" : "bg-background/70"}`}>
                {m.text}
                {m.links && m.links.length > 0 && <div className="mt-2 flex flex-wrap gap-1.5">{m.links.map((l) => /^https?:/.test(l.href)
                  ? <a key={l.label} href={l.href} target="_blank" rel="noopener" className="inline-flex min-h-9 items-center rounded-full border border-primary/60 px-3 text-xs font-bold text-primary hover:bg-primary/15">{l.label}</a>
                  : <Link key={l.label} href={l.href} onClick={() => setOpen(false)} className="inline-flex min-h-9 items-center rounded-full border border-primary/60 px-3 text-xs font-bold text-primary hover:bg-primary/15">{l.label}</Link>)}</div>}
              </div>
            </div>))}
          {msgs.length <= 1 && <div className="flex flex-wrap gap-1.5">{chips.map((c) => <button key={c} type="button" onClick={() => ask(c)} className="min-h-10 rounded-full border border-border bg-background/50 px-3 text-xs font-semibold hover:border-primary">{c}</button>)}</div>}
          {micNotice && <div className="rounded-2xl border border-primary/50 bg-primary/10 p-3 text-xs"><p>{t("tars.mic.aviso")}</p><button type="button" onClick={() => { setMicOk(true); setMicNotice(false); startMic(); }} className="mt-2 min-h-10 rounded-full bg-primary px-3 font-bold text-primary-foreground">{t("tars.mic.ok")}</button></div>}
          <div ref={end} />
        </div>
        <form onSubmit={(e) => { e.preventDefault(); ask(text); }} className="flex items-center gap-2 border-t border-border/60 p-2.5">
          <label className="sr-only" htmlFor="tars-in">{t("tars.placeholder")}</label>
          <input id="tars-in" ref={input} value={text} onChange={(e) => setText(e.target.value)} placeholder={t("tars.placeholder")} autoComplete="off" className="min-h-11 min-w-0 flex-1 rounded-full border border-input bg-card px-4 text-base" />
          {supported && <button type="button" onClick={toggleMic} aria-pressed={listening} aria-label={listening ? t("tars.mic.parar") : t("tars.mic")} className={`grid size-11 shrink-0 place-items-center rounded-full border ${listening ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>{listening ? <MicOff className="size-5" aria-hidden /> : <Mic className="size-5" aria-hidden />}</button>}
          <button type="submit" aria-label={t("tars.enviar")} className="btn-cta grid size-11 shrink-0 place-items-center !p-0"><Send className="size-5" aria-hidden /></button>
        </form>
        <p className="px-3 pb-2 text-[0.68rem] leading-snug text-muted-foreground">{t("tars.aviso")}</p>
      </div>)}
  </>);
}
