"use client";
import { useState } from "react";
import { Picture } from "./Picture";
import { imgUrl, type Img } from "@/lib/site";

export function Gallery({ imgs, alt }: { imgs: Img[]; alt: string }) {
  const [i, setI] = useState(0);
  if (!imgs.length) return <div className="grid aspect-[16/10] place-items-center rounded-3xl bg-muted text-muted-foreground">Fotos próximamente</div>;
  return (
    <div className="space-y-3">
      <div className="aspect-[16/10] overflow-hidden rounded-3xl bg-muted"><Picture key={imgs[i].id} img={imgs[i]} alt={`${alt} — foto ${i + 1} de ${imgs.length}`} sizes="(min-width:1024px) 60vw, 100vw" priority={i === 0} /></div>
      {imgs.length > 1 && (
        <ul className="flex snap-x gap-2 overflow-x-auto pb-2" aria-label="Fotos de la propiedad">
          {imgs.map((m, k) => (
            <li key={m.id} className="snap-start">
              <button type="button" onClick={() => setI(k)} aria-label={`Ver foto ${k + 1}`} aria-current={k === i}
                className={`block size-20 shrink-0 overflow-hidden rounded-xl border-2 transition-all md:size-24 ${k === i ? "border-primary" : "border-transparent opacity-70 hover:opacity-100"}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={imgUrl(m, 480)} alt="" width={96} height={96} loading="lazy" className="h-full w-full object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
