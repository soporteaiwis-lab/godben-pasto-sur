"use client";
import { useState } from "react";
import { ExternalLink, Facebook, Instagram, Music2, ShieldCheck } from "lucide-react";
import { REDES_DESTACADAS, t, type RedDestacada } from "@/lib/content";

const ICON: Record<string, typeof Facebook> = { Facebook, Instagram, TikTok: Music2 };
const instaCode = (u: string) => u.match(/instagram\.com\/(?:p|reel)\/([A-Za-z0-9_-]+)/)?.[1];

/** Publicaciones destacadas de las redes. NADA se carga de terceros hasta que la persona lo pide (privacidad). */
export function SocialFeed() {
  const [on, setOn] = useState(false);
  const pagina = REDES_DESTACADAS.find((r) => r.modo === "pagina" && r.red === "Facebook");
  const posts = REDES_DESTACADAS.filter((r) => r.modo === "publicacion" && instaCode(r.url));
  const enlaces = REDES_DESTACADAS.filter((r) => r.modo === "enlace" || r.modo === "pagina");
  const fb = pagina ? `https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(pagina.url)}&tabs=timeline&width=500&height=560&small_header=true&adapt_container_width=true&hide_cover=false&show_facepile=false` : null;
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-3">
        {enlaces.map((r: RedDestacada) => { const I = ICON[r.red] ?? ExternalLink; return (
          <a key={r.id} href={r.url} target="_blank" rel="noopener" className="btn-ghost"><I className="size-5" aria-hidden />{t("social.ver")} {r.red}</a>); })}
      </div>
      {!on ? (
        <div className="rounded-3xl border border-border bg-card p-6 text-center md:p-10">
          <ShieldCheck className="mx-auto size-9 text-primary" aria-hidden />
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">{t("social.sub")}</p>
          {(fb || posts.length > 0)
            ? <button type="button" onClick={() => setOn(true)} className="btn-cta mt-5">{t("social.cargar")}</button>
            : <p className="mt-4 text-sm font-semibold">{t("social.pendiente")}</p>}
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {fb && <iframe title="Facebook de Godben" src={fb} width="500" height="560" loading="lazy" className="h-[560px] w-full rounded-3xl border border-border bg-card" allow="encrypted-media" />}
          {posts.map((r) => <iframe key={r.id} title={r.titulo} src={`https://www.instagram.com/p/${instaCode(r.url)}/embed`} loading="lazy" className="h-[560px] w-full rounded-3xl border border-border bg-card" />)}
        </div>)}
    </div>
  );
}
