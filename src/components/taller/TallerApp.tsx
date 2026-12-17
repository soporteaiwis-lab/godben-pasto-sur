"use client";
import { useCallback, useRef, useState } from "react";
import { Building2, CloudRain, Download, Droplets, Flower2, Footprints, Home, LayoutGrid, Lock, MessageCircle, Moon, Palette, ParkingSquare, RotateCw, Sparkles, Sun, Sunset, Tent, Trash2, TreePine, Trees, Fence, type LucideIcon } from "lucide-react";
import { cfg, t } from "@/lib/content";
import { waLink } from "@/lib/site";
import TallerScene, { type Moment, type View } from "./TallerScene";
import { KINDS, PALETTE, type Item, type Kind } from "./objects";

const ICON: Record<Kind, LucideIcon> = { casa: Home, piscina: Droplets, estacionamiento: ParkingSquare, quincho: Tent, casaarbol: TreePine, cerca: Fence, arbol: Trees, huerta: Flower2 };
const ORDER: Kind[] = ["casa", "piscina", "estacionamiento", "quincho", "casaarbol", "cerca", "arbol", "huerta"];
type Tab = "agregar" | "editar" | "ambiente";

/** Todo el estado vive en memoria de esta pestaña (ADR-012): no hay localStorage, cookies ni red. */
export default function TallerApp() {
  const [items, setItems] = useState<Item[]>([]); const [sel, setSel] = useState<string | null>(null); const [drag, setDrag] = useState<string | null>(null);
  const [moment, setMoment] = useState<Moment>("dia"); const [rain, setRain] = useState(false); const [years, setYears] = useState(0); const [view, setView] = useState<View>("aerea");
  const [tab, setTab] = useState<Tab>("agregar");
  const seq = useRef(0); const exporter = useRef<(() => string) | null>(null);
  const reg = useCallback((f: () => string) => { exporter.current = f; }, []);
  const cur = items.find((i) => i.id === sel) ?? null;

  const add = (kind: Kind) => {
    const n = seq.current++; const it: Item = { id: `o${n}`, kind, x: ((n * 11) % 27) - 13, z: ((n * 7) % 21) - 10, rot: 0, color: KINDS[kind].def, floors: 1 };
    setItems((a) => [...a, it]); setSel(it.id);
  };
  const patch = (id: string, p: Partial<Item>) => setItems((a) => a.map((i) => (i.id === id ? { ...i, ...p } : i)));
  const remove = () => { if (!cur) return; setItems((a) => a.filter((i) => i.id !== cur.id)); setSel(null); };
  const clear = () => { setItems([]); setSel(null); setMoment("dia"); setRain(false); setYears(0); };
  const onItemDown = (id: string) => { if (id === sel) setDrag(id); else { setSel(id); setTab("editar"); } };

  const png = () => {
    const url = exporter.current?.(); if (!url) return;
    const img = new Image(); img.onload = () => {
      const c = document.createElement("canvas"); c.width = img.width; c.height = img.height; const x = c.getContext("2d")!; x.drawImage(img, 0, 0);
      const fs = Math.max(14, Math.round(img.width / 55)); x.font = `600 ${fs}px sans-serif`; const txt = "Imagen ilustrativa · Taller del Sueño · Godben";
      x.fillStyle = "rgba(6,25,34,.7)"; x.fillRect(0, img.height - fs * 2.1, x.measureText(txt).width + fs * 2, fs * 2.1); x.fillStyle = "#EAF2F0"; x.fillText(txt, fs, img.height - fs * 0.75);
      const a = document.createElement("a"); a.href = c.toDataURL("image/png"); a.download = "mi-diseno-godben.png"; a.click();
    }; img.src = url;
  };
  const consult = () => {
    const cnt = ORDER.map((k) => ({ k, n: items.filter((i) => i.kind === k).length })).filter((x) => x.n); const casa = items.find((i) => i.kind === "casa");
    const lista = cnt.length ? cnt.map((x) => `${x.n} ${t(`taller.obj.${x.k}`).toLowerCase()}`).join(", ") : "aún sin elementos";
    return waLink(cfg.contacto.whatsapp, `Hola Godben, armé un diseño en el Taller del Sueño (${lista}${casa ? `, casa de ${casa.floors} piso${casa.floors > 1 ? "s" : ""}` : ""}). Me gustaría conversar qué parcela y proyecto calzan con esto.`);
  };

  const Seg = ({ v, set, opts }: { v: string; set: (x: never) => void; opts: { id: string; label: string; icon?: LucideIcon }[] }) => (
    <div role="group" className="flex rounded-2xl border border-border bg-background/60 p-1">{opts.map((o) => { const I = o.icon; return (
      <button key={o.id} type="button" aria-pressed={v === o.id} onClick={() => set(o.id as never)} className={`flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-xl px-2 text-sm font-bold transition-colors ${v === o.id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>{I && <I className="size-4" aria-hidden />}{o.label}</button>); })}</div>);

  return (
    <section aria-label={t("taller.titulo")} className="relative h-[100dvh] min-h-[620px] overflow-hidden bg-[#8ec9f0]">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-28 bg-gradient-to-b from-[#061922]/85 to-transparent" />
      <TallerScene items={items} selectedId={sel} moment={moment} rain={rain} years={years} view={view} dragId={drag} onSelect={setSel} onItemDown={onItemDown} onMove={(id, x, z) => patch(id, { x, z })} onDrop={() => setDrag(null)} reg={reg} />

      <div className="pointer-events-none absolute left-3 top-[8rem] flex lg:top-[4.75rem] max-w-[calc(100%-1.5rem)] flex-wrap items-center gap-2">
        <p className="glass pointer-events-auto flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-bold" title={t("taller.privado.detalle")}><Lock className="size-4 text-primary" aria-hidden />{t("taller.privado")}</p>
        <button type="button" onClick={clear} className="glass pointer-events-auto flex min-h-11 items-center gap-1.5 rounded-full px-3.5 text-xs font-bold hover:text-destructive"><Trash2 className="size-4" aria-hidden />{t("taller.borrar")}</button>
      </div>

      <div className={`glass absolute inset-x-2 bottom-[calc(5.2rem+env(safe-area-inset-bottom))] z-10 flex max-h-[37dvh] flex-col rounded-3xl p-2.5 lg:inset-x-auto lg:bottom-4 lg:right-4 lg:top-[4.75rem] lg:max-h-none lg:w-[22rem]`}>
        <div role="tablist" aria-label="Panel del taller" className="flex gap-1">
          {([["agregar", t("taller.agregar"), LayoutGrid], ["editar", t("taller.tab.editar"), Palette], ["ambiente", t("taller.tab.ambiente"), Sparkles]] as [Tab, string, LucideIcon][]).map(([id, label, I]) => (
            <button key={id} role="tab" aria-selected={tab === id} type="button" onClick={() => setTab(id)} className={`flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-xl px-1 text-xs font-bold sm:text-sm ${tab === id ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}><I className="size-4" aria-hidden /><span className="truncate">{label}</span></button>))}
        </div>
        <div className="mt-2 overflow-y-auto overscroll-contain pr-0.5" role="tabpanel">
          {tab === "agregar" && <ul className="grid grid-cols-4 gap-1.5 lg:grid-cols-2">{ORDER.map((k) => { const I = ICON[k]; return (<li key={k}><button type="button" onClick={() => add(k)} className="flex min-h-[4.2rem] w-full flex-col items-center justify-center gap-1 rounded-2xl border border-border bg-background/50 p-1.5 text-[0.7rem] font-bold leading-tight hover:border-primary lg:min-h-14 lg:flex-row lg:justify-start lg:gap-3 lg:px-3 lg:text-sm"><I className="size-6 text-primary" aria-hidden /><span className="text-center lg:text-left">{t(`taller.obj.${k}`)}</span></button></li>); })}</ul>}
          {tab === "editar" && (cur ? (
            <div className="space-y-3 p-1">
              <p className="font-display text-lg font-semibold">{t(`taller.obj.${cur.kind}`)}</p>
              <div className="flex gap-2">
                <button type="button" onClick={() => patch(cur.id, { rot: cur.rot + Math.PI / 4 })} className="btn-ghost min-h-11 flex-1 !px-3 text-sm"><RotateCw className="size-4" aria-hidden />{t("taller.sel.girar")}</button>
                <button type="button" onClick={remove} className="btn-ghost min-h-11 flex-1 !px-3 text-sm hover:!text-destructive"><Trash2 className="size-4" aria-hidden />{t("taller.sel.eliminar")}</button>
              </div>
              {cur.kind === "casa" && <div><p className="mb-1 text-sm font-bold"><Building2 className="mr-1 inline size-4" aria-hidden />{t("taller.sel.pisos")}</p><Seg v={String(cur.floors)} set={(x: never) => patch(cur.id, { floors: Number(x) })} opts={[{ id: "1", label: "1" }, { id: "2", label: "2" }]} /></div>}
              {KINDS[cur.kind].color && <div><p className="mb-1.5 text-sm font-bold">{t("taller.sel.color")}</p><div className="flex flex-wrap gap-2">{PALETTE.map((c) => <button key={c} type="button" aria-label={`Color ${c}`} aria-pressed={cur.color === c} onClick={() => patch(cur.id, { color: c })} style={{ background: c }} className={`size-11 rounded-full border-2 ${cur.color === c ? "border-primary ring-2 ring-primary/50" : "border-white/30"}`} />)}</div></div>}
              <p className="text-xs text-muted-foreground"><Footprints className="mr-1 inline size-3.5" aria-hidden />Toca de nuevo y arrastra para moverlo.</p>
            </div>) : <p className="p-3 text-sm text-muted-foreground">{t("taller.sel.vacio")}</p>)}
          {tab === "ambiente" && (
            <div className="space-y-2 p-1">
              <Seg v={moment} set={(x: never) => setMoment(x)} opts={[{ id: "dia", label: t("taller.momento.dia"), icon: Sun }, { id: "tarde", label: t("taller.momento.tarde"), icon: Sunset }, { id: "noche", label: t("taller.momento.noche"), icon: Moon }]} />
              <div className="grid grid-cols-2 gap-2">
                <button type="button" aria-pressed={rain} onClick={() => setRain((r) => !r)} className={`flex min-h-11 items-center justify-center gap-2 rounded-2xl border font-bold ${rain ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background/50"}`}><CloudRain className="size-5" aria-hidden />{t("taller.lluvia")}</button>
                <Seg v={view} set={(x: never) => setView(x)} opts={[{ id: "aerea", label: t("taller.vista.aerea") }, { id: "pie", label: t("taller.vista.pie") }]} />
              </div>
              <label className="block text-sm font-bold">{t("taller.anos")} <span className="tabular text-primary">{years} {years === 1 ? "año" : "años"}</span>
                <input type="range" min={0} max={20} value={years} onChange={(e) => setYears(Number(e.target.value))} className="h-9 w-full accent-[var(--primary)]" /></label>
              <div className="flex gap-2"><button type="button" onClick={png} className="btn-ghost min-h-11 flex-1 !px-3 text-sm"><Download className="size-4" aria-hidden />PNG</button>
                <a href={consult()} target="_blank" rel="noopener" className="btn-cta min-h-11 flex-[2] !px-3 text-sm"><MessageCircle className="size-4" aria-hidden />{t("taller.consultar")}</a></div>
            </div>)}
        </div>
      </div>
      <span className="sr-only" aria-live="polite">{items.length} elementos en el diseño</span>
    </section>
  );
}
