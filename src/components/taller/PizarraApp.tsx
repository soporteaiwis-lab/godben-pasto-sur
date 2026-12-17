"use client";
import Link from "next/link";
import { useCallback, useEffect, useReducer, useRef, useState } from "react";
import { Camera, Crosshair, Download, ImagePlus, Loader2, LocateFixed, LogIn, MousePointer2, Pencil, RotateCw, Ruler, ShieldCheck, Sparkles, Trash2, Undo2, X } from "lucide-react";
import { api } from "@/lib/api";
import { PROPIEDADES, cfg, t } from "@/lib/content";
import { imgUrl } from "@/lib/site";
import { session } from "@/lib/session";

type Pt = [number, number];
interface Shape { id: number; k: string; label: string; w: number; h: number; x: number; y: number; rot: number; color: string }
interface Seg { a: Pt; b: Pt }
interface Stroke { c: string; pts: Pt[] }
interface Snap { shapes: Shape[]; segs: Seg[]; strokes: Stroke[]; calib: number | null }
type Mode = "mover" | "calibrar" | "medir" | "dibujar";
const MAXPX = 1400;
const PEN = ["#ef4444", "#ffffff", "#facc15", "#22c55e"];
const nombre = (l: string) => l.replace(/\s*\d.*$/, "").trim();
const field = "min-h-11 w-full rounded-xl border border-input bg-card px-3 text-base";

function toJpeg(src: HTMLCanvasElement, max: number, q = 0.85): string {
  const sc = Math.min(1, max / Math.max(src.width, src.height)); const c = document.createElement("canvas");
  c.width = Math.round(src.width * sc); c.height = Math.round(src.height * sc); c.getContext("2d")!.drawImage(src, 0, 0, c.width, c.height);
  return c.toDataURL("image/jpeg", q);
}
async function blobToCanvas(blob: Blob, max: number): Promise<HTMLCanvasElement> {
  let w = 0, h = 0; let draw: (c: CanvasRenderingContext2D, W: number, H: number) => void;
  try {
    const bmp = await createImageBitmap(blob, { imageOrientation: "from-image" } as ImageBitmapOptions); w = bmp.width; h = bmp.height;
    draw = (c, W, H) => { c.drawImage(bmp, 0, 0, W, H); bmp.close?.(); };
  } catch {
    const url = URL.createObjectURL(blob); const im = new Image(); im.src = url; await im.decode(); w = im.naturalWidth; h = im.naturalHeight;
    draw = (c, W, H) => { c.drawImage(im, 0, 0, W, H); URL.revokeObjectURL(url); };
  }
  const sc = Math.min(1, max / Math.max(w, h)); const c = document.createElement("canvas"); c.width = Math.round(w * sc); c.height = Math.round(h * sc);
  draw(c.getContext("2d")!, c.width, c.height); return c; // al re-dibujar se descartan EXIF y GPS de la foto
}

export default function PizarraApp() {
  const cv = useRef<HTMLCanvasElement>(null); const baseC = useRef<HTMLCanvasElement | null>(null);
  const shapes = useRef<Shape[]>([]); const segs = useRef<Seg[]>([]); const strokes = useRef<Stroke[]>([]); const calib = useRef<number | null>(null);
  const pend = useRef<Pt[]>([]); const drag = useRef<{ id: number; dx: number; dy: number } | null>(null); const drawing = useRef(false);
  const sel = useRef<number | null>(null); const idc = useRef(1); const hist = useRef<Snap[]>([]);
  const fileIn = useRef<HTMLInputElement>(null); const refIn = useRef<HTMLInputElement>(null); const video = useRef<HTMLVideoElement>(null); const stream = useRef<MediaStream | null>(null);
  const [, bump] = useReducer((n: number) => n + 1, 0);
  const [dims, setDims] = useState<{ w: number; h: number } | null>(null);
  const [mode, setMode] = useState<Mode>("mover"); const [pen, setPen] = useState(PEN[0]);
  const [cam, setCam] = useState(false); const [err, setErr] = useState("");
  const [propId, setPropId] = useState(""); const [calibAsk, setCalibAsk] = useState(false); const [metros, setMetros] = useState("");
  const [coords, setCoords] = useState<{ lat: number; lng: number; acc: number } | null>(null); const [alt, setAlt] = useState<number | null>(null);
  const [prompt, setPrompt] = useState(""); const [useGuia, setUseGuia] = useState(true); const [consent, setConsent] = useState(false);
  const [refs, setRefs] = useState<string[]>([]); const [busy, setBusy] = useState(false); const [iaMsg, setIaMsg] = useState("");
  const [result, setResult] = useState<{ antes: string; despues: string } | null>(null); const [cut, setCut] = useState(50);
  const [login, setLogin] = useState({ user: "", pass: "" }); const [who, setWho] = useState(session.get().usuario);
  const P = cfg.pizarra; const prop = PROPIEDADES.find((p) => p.id === propId);

  const mpp = () => calib.current ?? P.escala_defecto_ancho_m / (baseC.current?.width || 1);
  const snap = () => { hist.current.push({ shapes: JSON.parse(JSON.stringify(shapes.current)), segs: JSON.parse(JSON.stringify(segs.current)), strokes: JSON.parse(JSON.stringify(strokes.current)), calib: calib.current }); if (hist.current.length > 40) hist.current.shift(); };

  const paint = useCallback((ctx: CanvasRenderingContext2D, ui: boolean) => {
    const b = baseC.current; if (!b) return; ctx.drawImage(b, 0, 0); const m = mpp(); const fs = Math.max(16, b.width / 26);
    for (const s of strokes.current) { ctx.strokeStyle = s.c; ctx.lineWidth = Math.max(4, b.width / 200); ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath(); s.pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke(); }
    for (const s of shapes.current) {
      const wp = s.w / m, hp = s.h / m; ctx.save(); ctx.translate(s.x, s.y); ctx.rotate(s.rot);
      ctx.fillStyle = s.color + "8c"; ctx.strokeStyle = s.color; ctx.lineWidth = ui && s.id === sel.current ? 8 : 4; ctx.fillRect(-wp / 2, -hp / 2, wp, hp); ctx.strokeRect(-wp / 2, -hp / 2, wp, hp); ctx.restore();
      ctx.font = `700 ${fs}px sans-serif`; ctx.textAlign = "center"; const txt = `${nombre(s.label)} ${s.w}×${s.h} m`; ctx.lineWidth = 6; ctx.strokeStyle = "#000c"; ctx.strokeText(txt, s.x, s.y + fs / 3); ctx.fillStyle = "#fff"; ctx.fillText(txt, s.x, s.y + fs / 3);
    }
    const seg = (a: Pt, bb: Pt, c: string, label: string) => {
      ctx.strokeStyle = c; ctx.lineWidth = Math.max(4, b.width / 200); ctx.setLineDash([16, 10]); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(bb[0], bb[1]); ctx.stroke(); ctx.setLineDash([]);
      [a, bb].forEach((p) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(p[0], p[1], Math.max(7, b.width / 150), 0, 7); ctx.fill(); });
      if (label) { ctx.font = `700 ${fs}px sans-serif`; ctx.textAlign = "center"; ctx.lineWidth = 6; ctx.strokeStyle = "#000c"; const mx = (a[0] + bb[0]) / 2, my = (a[1] + bb[1]) / 2 - fs * 0.6; ctx.strokeText(label, mx, my); ctx.fillStyle = "#fff"; ctx.fillText(label, mx, my); }
    };
    for (const s of segs.current) { const d = Math.hypot(s.a[0] - s.b[0], s.a[1] - s.b[1]) * m; seg(s.a, s.b, "#38bdf8", `${calib.current ? "" : "~"}${d.toFixed(1)} m`); }
    if (ui) { if (pend.current.length === 1) seg(pend.current[0], pend.current[0], "#facc15", ""); if (pend.current.length === 2) seg(pend.current[0], pend.current[1], "#facc15", ""); }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const redraw = useCallback(() => { const c = cv.current; const x = c?.getContext("2d"); if (c && x) paint(x, true); }, [paint]);
  useEffect(() => { redraw(); }, [dims, redraw]);

  const resetBoard = () => { shapes.current = []; segs.current = []; strokes.current = []; calib.current = null; pend.current = []; sel.current = null; hist.current = []; setResult(null); setCalibAsk(false); };
  const setBase = async (blob: Blob) => {
    setErr(""); try { const c = await blobToCanvas(blob, MAXPX); baseC.current = c; resetBoard(); setDims({ w: c.width, h: c.height }); bump(); }
    catch { setErr("No pude leer esa imagen. Prueba con otra foto (JPG o PNG)."); }
  };
  const stopCam = () => { stream.current?.getTracks().forEach((x) => x.stop()); stream.current = null; setCam(false); };
  useEffect(() => () => stream.current?.getTracks().forEach((x) => x.stop()), []);
  const startCam = async () => {
    setErr("");
    if (!navigator.mediaDevices?.getUserMedia) { fileIn.current?.setAttribute("capture", "environment"); fileIn.current?.click(); return; }
    try { stream.current = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" }, width: { ideal: 1920 } }, audio: false }); setCam(true); }
    catch { setErr(t("pz.cam.error")); }
  };
  useEffect(() => { if (cam && video.current && stream.current) { video.current.srcObject = stream.current; video.current.play().catch(() => {}); } }, [cam]);
  const capture = () => { const v = video.current; if (!v?.videoWidth) return; const c = document.createElement("canvas"); c.width = v.videoWidth; c.height = v.videoHeight; c.getContext("2d")!.drawImage(v, 0, 0); c.toBlob((b) => { if (b) setBase(b); stopCam(); }, "image/jpeg", 0.92); };
  const pickProp = async (img: { id: string; w: number; h: number; widths: number[] }) => { const r = await fetch(imgUrl(img, 960)); setBase(await r.blob()); };

  const locate = () => {
    setErr(""); if (!navigator.geolocation) { setErr(t("pz.ubic.error")); return; }
    navigator.geolocation.getCurrentPosition((p) => { setCoords({ lat: p.coords.latitude, lng: p.coords.longitude, acc: p.coords.accuracy }); setAlt(p.coords.altitude ?? null); }, () => setErr(t("pz.ubic.error")), { enableHighAccuracy: true, timeout: 15000 });
  };
  const getAlt = async () => { if (!coords) return; try { const r = await fetch(`https://api.open-meteo.com/v1/elevation?latitude=${coords.lat}&longitude=${coords.lng}`); const j = await r.json(); if (Array.isArray(j.elevation)) setAlt(j.elevation[0]); } catch { setErr(t("pz.ubic.error")); } };

  const pos = (e: React.PointerEvent<HTMLCanvasElement>): Pt => { const r = cv.current!.getBoundingClientRect(); return [((e.clientX - r.left) * cv.current!.width) / r.width, ((e.clientY - r.top) * cv.current!.height) / r.height]; };
  const hit = (p: Pt) => { const m = mpp(); for (let i = shapes.current.length - 1; i >= 0; i--) { const s = shapes.current[i]; const dx = p[0] - s.x, dy = p[1] - s.y, c = Math.cos(-s.rot), n = Math.sin(-s.rot); const lx = dx * c - dy * n, ly = dx * n + dy * c; if (Math.abs(lx) <= s.w / m / 2 && Math.abs(ly) <= s.h / m / 2) return s; } return null; };
  const down = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!baseC.current) return; e.currentTarget.setPointerCapture(e.pointerId); const p = pos(e);
    if (mode === "mover") { const s = hit(p); sel.current = s ? s.id : null; if (s) { snap(); drag.current = { id: s.id, dx: p[0] - s.x, dy: p[1] - s.y }; } }
    else if (mode === "dibujar") { snap(); strokes.current.push({ c: pen, pts: [p] }); drawing.current = true; }
    else { pend.current.push(p); if (pend.current.length === 2) { const [a, b] = pend.current; if (mode === "calibrar") setCalibAsk(true); else { snap(); segs.current.push({ a, b }); pend.current = []; } } }
    redraw(); bump();
  };
  const move = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const p = pos(e);
    if (drag.current) { const s = shapes.current.find((x) => x.id === drag.current!.id); if (s) { s.x = p[0] - drag.current.dx; s.y = p[1] - drag.current.dy; redraw(); } }
    else if (drawing.current) { strokes.current[strokes.current.length - 1].pts.push(p); redraw(); }
  };
  const up = () => { drag.current = null; drawing.current = false; };

  const applyCalib = () => { const mts = parseFloat(metros.replace(",", ".")); const [a, b] = pend.current; if (!(mts > 0) || !a || !b) return; snap(); calib.current = mts / Math.hypot(a[0] - b[0], a[1] - b[1]); pend.current = []; setCalibAsk(false); setMetros(""); setMode("mover"); redraw(); bump(); };
  const addShape = (o: { k: string; label: string; w: number; h: number; color: string }) => { const b = baseC.current; if (!b) return; snap(); const n = shapes.current.length; const s: Shape = { id: idc.current++, ...o, x: b.width / 2 + (n % 4) * 18, y: b.height / 2 + (n % 4) * 18, rot: 0 }; shapes.current.push(s); sel.current = s.id; setMode("mover"); redraw(); bump(); };
  const cur = shapes.current.find((s) => s.id === sel.current);
  const edit = (f: (s: Shape) => void) => { if (!cur) return; snap(); f(cur); redraw(); bump(); };
  const undo = () => { const h = hist.current.pop(); if (!h) return; shapes.current = h.shapes; segs.current = h.segs; strokes.current = h.strokes; calib.current = h.calib; if (!shapes.current.find((s) => s.id === sel.current)) sel.current = null; redraw(); bump(); };
  const clearAll = () => { snap(); shapes.current = []; segs.current = []; strokes.current = []; sel.current = null; pend.current = []; redraw(); bump(); };

  const exportCanvas = () => { const b = baseC.current!; const c = document.createElement("canvas"); c.width = b.width; c.height = b.height; const x = c.getContext("2d")!; paint(x, false); const fs = Math.max(12, b.width / 70); x.font = `600 ${fs}px sans-serif`; x.textAlign = "left"; x.fillStyle = "#000a"; x.fillRect(0, b.height - fs * 2, b.width, fs * 2); x.fillStyle = "#fff"; x.fillText("Ilustrativo · Godben · no es un plano ni una promesa", fs / 2, b.height - fs * 0.6); return c; };
  const download = (url: string, name: string) => { const a = document.createElement("a"); a.href = url; a.download = name; a.click(); };

  const onFile = async (f?: File | null) => { if (f) await setBase(f); if (fileIn.current) { fileIn.current.value = ""; fileIn.current.removeAttribute("capture"); } };
  const onRef = async (list: FileList | null) => { if (!list) return; const out: string[] = []; for (const f of Array.from(list).slice(0, 2 - refs.length)) out.push(toJpeg(await blobToCanvas(f, 1024), 1024, 0.8)); setRefs((r) => [...r, ...out].slice(0, 2)); if (refIn.current) refIn.current.value = ""; };

  const doLogin = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true); setIaMsg("");
    const r = await api<{ token: string; usuario: string; demo: boolean }>("auth.login", { user: login.user, pass: login.pass }); setBusy(false);
    if (r.ok && r.d) { session.set(r.d.token, r.d.usuario, r.d.demo); setWho(r.d.usuario); setLogin({ user: "", pass: "" }); } else setIaMsg(r.e?.m ?? "No se pudo ingresar.");
  };
  const generar = async () => {
    if (!baseC.current || !consent) return; setBusy(true); setIaMsg(""); setResult(null);
    const base = toJpeg(baseC.current, cfg.ia.max_px); const guia = useGuia && shapes.current.length ? toJpeg(exportCanvas(), cfg.ia.max_px) : null;
    const medidas = shapes.current.map((s) => ({ tipo: nombre(s.label), w: s.w, h: s.h }));
    const r = await api<{ imagen: string; restantes: number }>("ia.imagen", { base, guia, refs, prompt, ctx: { propiedad: prop?.titulo, terreno_m2: prop?.sup_terreno_m2, altitud_m: alt, medidas } }, session.get().token);
    setBusy(false);
    if (r.ok && r.d) { setResult({ antes: base, despues: r.d.imagen }); setIaMsg(`Listo. Te quedan ${r.d.restantes} imágenes hoy.`); return; }
    if (r.e?.c === "AUTH") { session.clear(); setWho(""); }
    setIaMsg(r.e?.c === "NOT_FOUND" || r.e?.c === "NO_BACKEND" ? t("pz.ia.nodisp") : (r.e?.m ?? "No se pudo generar la imagen."));
  };
  const useAsBase = async () => { if (!result) return; const r = await fetch(result.despues); await setBase(await r.blob()); };

  const ready = !!dims; const uncal = calib.current === null;
  const tools: [Mode, string, typeof Ruler][] = [["mover", t("pz.mover"), MousePointer2], ["calibrar", t("pz.calibrar"), Crosshair], ["medir", t("pz.medir"), Ruler], ["dibujar", t("pz.dibujar"), Pencil]];
  const withPhotos = (prop?.imagenes ?? []).length > 0 && !prop?.imagen_referencial;

  return (
    <section className="bg-background pb-28 pt-[8.4rem] lg:pb-16 lg:pt-32" aria-label={t("pz.titulo")}>
      <div className="container-x max-w-5xl space-y-8">
        <header className="space-y-3">
          <h2 className="text-3xl font-semibold md:text-4xl">{t("pz.titulo")}</h2>
          <p className="max-w-3xl text-lg text-muted-foreground">{t("pz.sub")}</p>
          <p className="inline-flex items-start gap-2 rounded-2xl border border-border bg-card p-3 text-sm"><ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />{t("pz.priv")}</p>
        </header>

        <div className="space-y-4 rounded-3xl border border-border bg-card p-5 md:p-6">
          <h3 className="font-sans text-lg font-bold">{t("pz.paso1")}</h3>
          <div className="flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={startCam} className="btn-cta"><Camera className="size-5" aria-hidden />{t("pz.camara")}</button>
            <button type="button" onClick={() => fileIn.current?.click()} className="btn-ghost"><ImagePlus className="size-5" aria-hidden />{t("pz.subir")}</button>
            <input ref={fileIn} type="file" accept="image/*" className="sr-only" tabIndex={-1} aria-label={t("pz.subir")} onChange={(e) => onFile(e.target.files?.[0])} />
          </div>
          <p className="text-sm text-muted-foreground">{t("pz.subir.ayuda")}</p>
          {err && <p role="alert" className="rounded-xl bg-destructive/15 p-3 font-semibold text-destructive">{err}</p>}
          {cam && (
            <div className="space-y-3 rounded-2xl bg-black p-2">
              <video ref={video} playsInline muted autoPlay className="max-h-[60dvh] w-full rounded-xl object-contain" />
              <div className="flex gap-2"><button type="button" onClick={capture} className="btn-cta flex-1"><Camera className="size-5" aria-hidden />{t("pz.cam.capturar")}</button><button type="button" onClick={stopCam} className="btn-ghost"><X className="size-5" aria-hidden />{t("pz.cam.cerrar")}</button></div>
            </div>)}
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block text-sm font-bold">{t("pz.propiedad")}
              <select value={propId} onChange={(e) => setPropId(e.target.value)} className={`${field} mt-1 font-normal`}>
                <option value="">{t("pz.sinprop")}</option>{PROPIEDADES.map((p) => <option key={p.id} value={p.id}>{p.titulo}</option>)}
              </select></label>
            <div className="space-y-2 text-sm">
              <button type="button" onClick={locate} className="btn-ghost !min-h-11"><LocateFixed className="size-5" aria-hidden />{t("pz.ubic")}</button>
              <p className="text-muted-foreground">{t("pz.ubic.ayuda")}</p>
              {coords && <p className="tabular">{coords.lat.toFixed(5)}, {coords.lng.toFixed(5)} · ±{Math.round(coords.acc)} m{alt !== null ? ` · ${Math.round(alt)} m s. n. m.` : ""}
                {" · "}<a className="font-bold text-primary underline" target="_blank" rel="noopener" href={`https://www.openstreetmap.org/?mlat=${coords.lat}&mlon=${coords.lng}#map=17/${coords.lat}/${coords.lng}`}>{t("pz.mapa")}</a>
                {alt === null && <> · <button type="button" onClick={getAlt} className="font-bold text-primary underline">{t("pz.altitud")}</button> <span className="text-muted-foreground">({t("pz.altitud.ayuda")})</span></>}</p>}
            </div>
          </div>
          {propId && <div className="space-y-2">
            <p className="text-sm font-bold">{t("pz.fotosprop")}</p>
            {withPhotos ? <ul className="flex gap-2 overflow-x-auto pb-1">{prop!.imagenes.map((im) => (
              <li key={im.id} className="shrink-0"><button type="button" onClick={() => pickProp(im)} className="block overflow-hidden rounded-xl border-2 border-transparent hover:border-primary focus-visible:border-primary">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={imgUrl(im, 480)} alt="" width={120} height={90} className="h-20 w-28 object-cover" loading="lazy" /></button></li>))}</ul>
              : <p className="text-sm text-muted-foreground">{t("prop.referencial.nota")}</p>}
          </div>}
        </div>

        {ready && (
          <div className="space-y-4 rounded-3xl border border-border bg-card p-5 md:p-6">
            <h3 className="font-sans text-lg font-bold">{t("pz.paso2")}</h3>
            <div role="toolbar" aria-label={t("pz.paso2")} className="flex flex-wrap gap-2">
              {tools.map(([m, label, Icon]) => (
                <button key={m} type="button" aria-pressed={mode === m} onClick={() => { setMode(m); pend.current = []; setCalibAsk(false); redraw(); }}
                  className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-bold ${mode === m ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary"}`}><Icon className="size-4" aria-hidden />{label}</button>))}
              <button type="button" onClick={undo} disabled={!hist.current.length} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-4 text-sm font-bold disabled:opacity-40"><Undo2 className="size-4" aria-hidden />{t("pz.deshacer")}</button>
              <button type="button" onClick={clearAll} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-4 text-sm font-bold"><Trash2 className="size-4" aria-hidden />{t("pz.limpiar")}</button>
            </div>
            {mode === "dibujar" && <div className="flex items-center gap-2" role="group" aria-label="Color del lápiz">{PEN.map((c) => <button key={c} type="button" onClick={() => setPen(c)} aria-label={c} aria-pressed={pen === c} className={`size-9 rounded-full border-2 ${pen === c ? "border-primary" : "border-border"}`} style={{ background: c }} />)}</div>}
            {mode === "calibrar" && <p className="text-sm text-muted-foreground">{t("pz.calibrar.ayuda")}</p>}
            {uncal && <p className="rounded-xl bg-primary/10 p-2.5 text-sm font-semibold">{t("pz.sinescala")}</p>}
            <div className="flex flex-wrap gap-2" role="group" aria-label={t("pz.agregar")}>
              {P.objetos.map((o) => <button key={o.k} type="button" onClick={() => addShape({ k: o.k, label: o.label, w: o.w, h: o.h, color: o.color })} className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border px-3 text-sm font-semibold hover:border-primary"><span aria-hidden className="size-3 rounded-sm" style={{ background: o.color }} />{o.label}</button>)}
            </div>
            <div className="overflow-hidden rounded-2xl border border-border bg-black/5">
              <canvas ref={cv} width={dims!.w} height={dims!.h} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
                aria-label="Pizarra sobre tu foto" className="mx-auto block max-h-[72dvh] w-auto max-w-full" style={{ touchAction: "none", cursor: mode === "mover" ? "grab" : "crosshair" }} />
            </div>
            <p className="text-xs text-muted-foreground">{t("pz.aviso.escala")}</p>
            {calibAsk && (
              <form onSubmit={(e) => { e.preventDefault(); applyCalib(); }} className="flex flex-wrap items-end gap-3 rounded-2xl border border-primary/50 bg-primary/10 p-3">
                <label className="text-sm font-bold">{t("pz.metros")}<input inputMode="decimal" required value={metros} onChange={(e) => setMetros(e.target.value)} className={`${field} mt-1 w-40 font-normal`} /></label>
                <button type="submit" className="btn-cta !min-h-11">{t("pz.aplicar")}</button></form>)}
            {cur && (
              <div className="flex flex-wrap items-end gap-3 rounded-2xl border border-border p-3">
                <p className="w-full text-sm font-bold">{nombre(cur.label)}</p>
                <label className="text-sm font-bold">{t("pz.ancho")}<input type="number" min={1} max={200} step={0.5} value={cur.w} onChange={(e) => edit((s) => (s.w = Math.max(1, +e.target.value || 1)))} className={`${field} mt-1 w-28 font-normal`} /></label>
                <label className="text-sm font-bold">{t("pz.largo")}<input type="number" min={1} max={200} step={0.5} value={cur.h} onChange={(e) => edit((s) => (s.h = Math.max(1, +e.target.value || 1)))} className={`${field} mt-1 w-28 font-normal`} /></label>
                <button type="button" onClick={() => edit((s) => (s.rot += Math.PI / 12))} className="btn-ghost !min-h-11"><RotateCw className="size-4" aria-hidden />{t("pz.girar")}</button>
                <button type="button" onClick={() => { snap(); shapes.current = shapes.current.filter((s) => s.id !== cur.id); sel.current = null; redraw(); bump(); }} className="btn-ghost !min-h-11"><Trash2 className="size-4" aria-hidden />{t("pz.borrar")}</button>
              </div>)}
            <button type="button" onClick={() => download(exportCanvas().toDataURL("image/png"), "pizarra-godben.png")} className="btn-ghost"><Download className="size-5" aria-hidden />{t("pz.descargar")}</button>
          </div>)}

        {ready && (
          <div className="space-y-4 rounded-3xl border border-border bg-card p-5 md:p-6">
            <h3 className="flex items-center gap-2 font-sans text-lg font-bold"><Sparkles className="size-5 text-primary" aria-hidden />{t("pz.paso3")}</h3>
            {!who ? (
              <form onSubmit={doLogin} className="grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
                <p className="text-sm text-muted-foreground sm:col-span-3">{t("pz.ia.login")}</p>
                <label className="text-sm font-bold">{t("pz.ia.user")}<input autoComplete="username" required value={login.user} onChange={(e) => setLogin({ ...login, user: e.target.value })} className={`${field} mt-1 font-normal`} /></label>
                <label className="text-sm font-bold">{t("pz.ia.pass")}<input type="password" autoComplete="current-password" required value={login.pass} onChange={(e) => setLogin({ ...login, pass: e.target.value })} className={`${field} mt-1 font-normal`} /></label>
                <button type="submit" disabled={busy} className="btn-cta !min-h-11">{busy ? <Loader2 className="size-5 animate-spin" aria-hidden /> : <LogIn className="size-5" aria-hidden />}{t("pz.ia.entrar")}</button>
                <Link href="/contacto/" className="text-sm font-bold text-primary underline sm:col-span-3">{t("pz.ia.solicitar")}</Link>
              </form>
            ) : (
              <div className="space-y-4">
                <p className="flex flex-wrap items-center gap-3 text-sm">{t("pz.ia.sesion")} <b>{who}</b><button type="button" onClick={() => { session.clear(); setWho(""); }} className="font-bold text-primary underline">{t("pz.ia.salir")}</button></p>
                <div className="flex flex-wrap gap-2" role="group" aria-label="Ideas">{P.ideas.map((i) => <button key={i} type="button" onClick={() => setPrompt(i)} className="min-h-10 rounded-full border border-border px-3 text-sm hover:border-primary">{i}</button>)}</div>
                <label className="block text-sm font-bold">{t("pz.ia.prompt")}<textarea value={prompt} onChange={(e) => setPrompt(e.target.value.slice(0, 700))} rows={3} placeholder={t("pz.ia.placeholder")} className={`${field} mt-1 py-2 font-normal`} /></label>
                <label className="flex items-center gap-3 text-sm"><input type="checkbox" checked={useGuia} onChange={(e) => setUseGuia(e.target.checked)} className="size-5" />{t("pz.ia.guia")}</label>
                <div className="space-y-2"><p className="text-sm font-bold">{t("pz.ia.refs")}</p>
                  <div className="flex flex-wrap items-center gap-2">{refs.map((r, i) => (
                    <span key={i} className="relative">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={r} alt={`Referencia ${i + 1}`} className="h-16 w-20 rounded-lg object-cover" /><button type="button" onClick={() => setRefs(refs.filter((_, k) => k !== i))} aria-label="Quitar referencia" className="absolute -right-2 -top-2 grid size-6 place-items-center rounded-full bg-destructive text-white"><X className="size-3" aria-hidden /></button></span>))}
                    {refs.length < 2 && <button type="button" onClick={() => refIn.current?.click()} className="btn-ghost !min-h-11"><ImagePlus className="size-4" aria-hidden />{t("pz.subir")}</button>}
                    <input ref={refIn} type="file" accept="image/*" multiple className="sr-only" tabIndex={-1} aria-label={t("pz.ia.refs")} onChange={(e) => onRef(e.target.files)} /></div></div>
                <label className="flex items-start gap-3 text-sm"><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 size-5 shrink-0" />{t("pz.ia.consent")}</label>
                <button type="button" onClick={generar} disabled={busy || !consent || prompt.trim().length < 6} className="btn-cta disabled:opacity-50">{busy ? <Loader2 className="size-5 animate-spin" aria-hidden /> : <Sparkles className="size-5" aria-hidden />}{busy ? t("pz.ia.generando") : t("pz.ia.generar")}</button>
              </div>)}
            {iaMsg && <p role="status" className="rounded-xl border border-border bg-background p-3 text-sm font-semibold">{iaMsg}</p>}
            {result && dims && (
              <div className="space-y-3">
                <div className="relative mx-auto max-w-3xl overflow-hidden rounded-2xl border border-border" style={{ aspectRatio: `${dims.w} / ${dims.h}` }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={result.antes} alt={t("pz.ia.antes")} className="absolute inset-0 h-full w-full object-cover" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={result.despues} alt={t("pz.ia.despues")} className="absolute inset-0 h-full w-full object-cover" style={{ clipPath: `inset(0 ${100 - cut}% 0 0)` }} />
                  <span className="absolute left-2 top-2 rounded-full bg-black/55 px-2 py-0.5 text-xs font-bold text-white">{t("pz.ia.despues")}</span><span className="absolute right-2 top-2 rounded-full bg-black/55 px-2 py-0.5 text-xs font-bold text-white">{t("pz.ia.antes")}</span>
                </div>
                <input type="range" min={0} max={100} value={cut} onChange={(e) => setCut(+e.target.value)} aria-label={`${t("pz.ia.despues")} / ${t("pz.ia.antes")}`} className="mx-auto block w-full max-w-3xl" />
                <div className="flex flex-wrap gap-2"><button type="button" onClick={() => download(result.despues, "diseno-ia-godben.png")} className="btn-ghost"><Download className="size-5" aria-hidden />{t("pz.descargar")}</button><button type="button" onClick={useAsBase} className="btn-ghost">{t("pz.ia.nueva_base")}</button></div>
                <p className="text-xs text-muted-foreground">{t("pz.ia.aviso")}</p>
              </div>)}
          </div>)}
      </div>
    </section>
  );
}
