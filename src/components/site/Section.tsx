import { Reveal } from "./Reveal";
export function SectionHead({ kicker, title, sub, center = false }: { kicker?: string; title: string; sub?: string; center?: boolean }) {
  return (
    <Reveal className={`mb-10 max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      {kicker && <p className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.28em] text-[color:var(--color-lenga)] dark:text-alba">{kicker}</p>}
      <h2 className="text-3xl font-semibold leading-tight md:text-5xl">{title}</h2>
      {sub && <p className="mt-4 text-lg text-muted-foreground">{sub}</p>}
    </Reveal>
  );
}
export function PageHero({ kicker, title, sub }: { kicker?: string; title: string; sub?: string }) {
  return (
    <section className="relative overflow-hidden bg-[color:var(--color-lago)] pb-14 pt-32 text-nieve md:pb-20 md:pt-44">
      <div aria-hidden className="absolute inset-0 opacity-60" style={{ background: "radial-gradient(60% 80% at 80% 0%, rgb(242 166 90 / 22%), transparent 60%), radial-gradient(50% 60% at 10% 100%, rgb(15 61 51 / 70%), transparent 70%)" }} />
      <div className="container-x relative">
        {kicker && <p className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.28em] text-alba">{kicker}</p>}
        <h1 className="max-w-4xl text-4xl font-semibold leading-[1.05] md:text-6xl">{title}</h1>
        {sub && <p className="mt-5 max-w-2xl text-lg text-niebla">{sub}</p>}
      </div>
    </section>
  );
}
