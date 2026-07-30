import {  } from "react-router-dom";
import { toast } from "sonner";
import { Instagram, Mail, MapPin, Phone, Bike, Calendar, Send, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { images } from "@/lib/mock-data";
import { PageHero } from "@/components/site/PageHero";

export default function ContactoPage() {
  return (
    <>
      <PageHero img={images.moto2} eyebrow="Contacto" title="Hablemos de motos" subtitle="Cuéntanos qué buscas y te respondemos pronto." />

      <section className="py-14 bg-background">
        <div className="mx-auto max-w-7xl px-4 md:px-6 grid gap-10 lg:grid-cols-3">
          <form
            onSubmit={(e) => { e.preventDefault(); toast.success("Mensaje enviado (demo)"); (e.target as HTMLFormElement).reset(); }}
            className="lg:col-span-2 p-6 md:p-8 rounded-2xl border border-border bg-card space-y-4"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <div><Label>Nombre</Label><Input required className="mt-1.5" /></div>
              <div><Label>Correo</Label><Input type="email" required className="mt-1.5" /></div>
              <div><Label>Celular</Label><Input className="mt-1.5" /></div>
              <div><Label>Motivo</Label><Input placeholder="Clases, renta, venta..." className="mt-1.5" /></div>
            </div>
            <div><Label>Mensaje</Label><Textarea required rows={5} className="mt-1.5" /></div>
            <Button type="submit" variant="hero" size="lg"><Send className="h-4 w-4" /> Enviar mensaje</Button>
          </form>

          <aside className="space-y-3">
            {[
              { i: Bike, t: "Clases", d: "Reserva tu experiencia off-road" },
              { i: Wrench, t: "Venta", d: "Motos preparadas" },
              { i: Calendar, t: "Renta", d: "Diaria con equipamiento" },
              { i: Send, t: "Eventos", d: "Rutas y experiencias privadas" },
            ].map((c) => (
              <div key={c.t} className="p-4 rounded-xl border border-border bg-card">
                <c.i className="h-5 w-5 text-primary mb-2" />
                <div className="font-medium">{c.t}</div>
                <div className="text-xs text-muted-foreground">{c.d}</div>
              </div>
            ))}
            <a href="https://www.instagram.com/motoschool.pe/" target="_blank" rel="noreferrer" className="block">
              <Button variant="outline" className="w-full"><Instagram className="h-4 w-4" /> @motoschool.pe</Button>
            </a>
            <div className="p-4 rounded-xl border border-border bg-card text-sm space-y-2 text-muted-foreground">
              <div className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" /> +51 000 000 000</div>
              <div className="flex items-center gap-2"><Mail className="h-4 w-4 text-primary" /> hola@motoschool.demo</div>
              <div className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> Lima, Perú (demo)</div>
            </div>
          </aside>
        </div>

        <div className="mx-auto max-w-7xl px-4 md:px-6 mt-10">
          <div className="aspect-[21/9] rounded-2xl bg-sand-texture border border-border grid place-items-center text-muted-foreground">
            <div className="text-center">
              <MapPin className="h-8 w-8 mx-auto text-primary mb-2" />
              <div className="font-display text-lg">Mapa (pendiente de ubicación real)</div>
              <div className="text-xs">Placeholder — se reemplazará por integración de mapa</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
