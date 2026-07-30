import type { ReactNode } from "react";

export function PageHero({
  img,
  eyebrow,
  title,
  subtitle,
  cta,
}: { img: string; eyebrow: string; title: string; subtitle?: string; cta?: ReactNode }) {
  return (
    <section className="relative h-[46vh] min-h-[340px] flex items-end overflow-hidden">
      <img src={img} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.5), rgba(0,0,0,0.85))" }} />
      <div className="relative z-10 mx-auto max-w-7xl px-4 md:px-6 pb-12 w-full">
        <div className="text-xs uppercase tracking-[0.25em] text-primary mb-3">{eyebrow}</div>
        <h1 className="text-hero text-4xl md:text-6xl text-white">{title}</h1>
        {subtitle && <p className="mt-4 text-white/80 max-w-2xl">{subtitle}</p>}
        {cta && <div className="mt-6">{cta}</div>}
      </div>
    </section>
  );
}
