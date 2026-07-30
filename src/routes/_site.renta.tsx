import {  } from "react-router-dom";
import { useState } from "react";
import { toast } from "sonner";
import { Bike, Calendar, Users, ShieldCheck, HardHat, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { MotoCard } from "@/components/site/MotoCard";
import { motos, images } from "@/lib/mock-data";
import { PageHero } from "@/components/site/PageHero";

export default function RentaPage() {
  const [extras, setExtras] = useState<string[]>(["Casco"]);
  const rentables = motos.filter((m) => m.modalidad === "renta" || m.modalidad === "ambos");
  const toggle = (name: string) =>
    setExtras((e) => (e.includes(name) ? e.filter((x) => x !== name) : [...e, name]));

  return (
    <>
      <PageHero img={images.catRenta} eyebrow="Renta" title="Elige tu moto, elige tu aventura" subtitle="Renta diaria con equipamiento incluido." />

      <section className="py-10 bg-background">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="p-6 md:p-8 rounded-2xl border border-border bg-card shadow-elegant grid gap-4 md:grid-cols-5">
            <Field label="Fecha inicio" icon={Calendar}><Input type="date" /></Field>
            <Field label="Fecha devolución" icon={Calendar}><Input type="date" /></Field>
            <Field label="Tipo de moto" icon={Bike}><Input placeholder="Enduro, Trail, Adventure..." /></Field>
            <Field label="Nivel" icon={Users}><Input placeholder="Intermedio" /></Field>
            <div className="flex items-end">
              <Button variant="hero" className="w-full h-11" onClick={() => toast.success("Búsqueda simulada")}>Buscar motos</Button>
            </div>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3 lg:grid-cols-6">
            {[
              { i: HardHat, t: "Casco" },
              { i: ShieldCheck, t: "Guantes" },
              { i: ShieldCheck, t: "Protección" },
              { i: Bike, t: "Botas" },
              { i: Users, t: "Instructor" },
              { i: Truck, t: "Transporte" },
            ].map((e) => {
              const active = extras.includes(e.t);
              return (
                <button
                  key={e.t}
                  onClick={() => toggle(e.t)}
                  className={
                    "p-4 rounded-xl border transition-all text-left " +
                    (active ? "border-primary bg-primary/10 shadow-glow" : "border-border hover:border-primary/40")
                  }
                >
                  <e.i className={"h-5 w-5 mb-2 " + (active ? "text-primary" : "text-muted-foreground")} />
                  <div className="text-sm font-medium">{e.t}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">Extra demo</div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-carbon">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <h2 className="text-hero text-3xl md:text-4xl mb-8">Motos disponibles para renta</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rentables.map((m) => <MotoCard key={m.slug} moto={m} />)}
          </div>

          <div className="mt-12 p-6 rounded-xl border border-border bg-card">
            <h3 className="font-display text-xl mb-3">Requisitos (demo)</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {[
                "Licencia vigente",
                "Documento de identidad",
                "Depósito de garantía (demo)",
                "Aceptar términos y condiciones",
              ].map((r) => (
                <li key={r} className="flex items-center gap-2">
                  <Checkbox checked disabled /> {r}
                </li>
              ))}
            </ul>
            <Badge variant="outline" className="mt-4">Información referencial editable</Badge>
          </div>
        </div>
      </section>
    </>
  );
}

function Field({ label, icon: Icon, children }: { label: string; icon: React.ComponentType<{ className?: string }>; children: React.ReactNode }) {
  return (
    <div>
      <Label className="text-xs uppercase tracking-widest text-muted-foreground flex items-center gap-1.5 mb-2">
        <Icon className="h-3.5 w-3.5 text-primary" /> {label}
      </Label>
      {children}
    </div>
  );
}
