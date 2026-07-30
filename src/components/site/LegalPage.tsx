import type { ReactNode } from "react";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export function LegalPage({
  title,
  updated = "29 de julio de 2026",
  children,
}: {
  title: string;
  updated?: string;
  children: ReactNode;
}) {
  useEffect(() => window.scrollTo({ top: 0, behavior: "smooth" }), []);

  return (
    <section className="mx-auto w-full max-w-4xl px-4 py-10 md:px-6 md:py-16">
      <Link
        to="/"
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary-glow"
      >
        <ArrowLeft className="h-4 w-4" /> Volver al inicio
      </Link>
      <div className="rounded-2xl border border-border bg-card p-6 shadow-sm md:p-10">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Información legal</p>
        <h1 className="font-display text-4xl leading-none md:text-5xl">{title}</h1>
        <p className="mt-3 text-sm text-muted-foreground">Última actualización: {updated}</p>
        <div className="legal-content mt-8 space-y-7 text-sm leading-7 text-muted-foreground md:text-base">
          {children}
        </div>
      </div>
    </section>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-2 font-display text-2xl text-foreground">{title}</h2>
      <div className="space-y-3">{children}</div>
    </section>
  );
}
