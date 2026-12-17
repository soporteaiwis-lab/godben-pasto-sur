import { imgSrcSet, imgUrl, type Img } from "@/lib/site";

/** <img> responsivo con dimensiones reales (evita CLS) y srcset de los anchos disponibles. */
export function Picture({ img, alt, sizes = "(min-width:1024px) 50vw, 100vw", priority = false, className = "" }: { img: Img; alt: string; sizes?: string; priority?: boolean; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={imgUrl(img, 960)} srcSet={imgSrcSet(img)} sizes={sizes} width={img.w} height={img.h} alt={alt}
      loading={priority ? "eager" : "lazy"} decoding="async" fetchPriority={priority ? "high" : "auto"} className={`h-full w-full object-cover ${className}`} />
  );
}
