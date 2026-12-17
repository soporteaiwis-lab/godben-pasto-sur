import Link from "next/link";
export default function NotFound() {
  return (<main className="grid min-h-[100dvh] place-items-center bg-[color:var(--color-lago)] p-6 text-center text-nieve"><div className="space-y-5"><p className="font-mono text-sm tracking-[0.3em] text-alba">ERROR 404</p><h1 className="text-4xl font-semibold md:text-6xl">Este camino no lleva a ninguna parcela</h1><p className="text-niebla">La página que buscas no existe o cambió de lugar.</p><Link href="/" className="btn-cta">Volver al inicio</Link></div></main>);
}
