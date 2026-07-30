import { Link } from "react-router-dom";
import { Flame, Heart, Shield, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { images } from "@/lib/mock-data";
import { PageHero } from "@/components/site/PageHero";

export default function NosotrosPage() {
  return (
    <>
      <PageHero img={images.exp2} eyebrow="La escuela" title="Somos MotoSchool" subtitle="Pasión por las dos ruedas, cultura off-road y comunidad." />

      <section className="py-16 bg-background">
        <div className="mx-auto max-w-4xl px-4 md:px-6 space-y-6 text-muted-foreground">
          <p className="text-lg leading-relaxed">
            <span className="text-foreground">MotoSchool</span> es un espacio dedicado al motociclismo off-road, donde el aprendizaje se combina con la aventura. (Contenido demo editable — el detalle empresarial exacto puede ajustarse cuando el cliente confirme la información.)
          </p>
          <p>
            Trabajamos con un enfoque técnico progresivo: cada clase construye sobre la anterior. Creemos que la seguridad y la técnica son la base para disfrutar la moto con confianza.
          </p>
        </div>
      </section>

      <section className="py-16 bg-carbon">
        <div className="mx-auto max-w-7xl px-4 md:px-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { i: Flame, t: "Pasión", d: "Vivir la moto como estilo de vida." },
            { i: Shield, t: "Seguridad", d: "Protocolo y equipamiento en cada sesión." },
            { i: Users, t: "Comunidad", d: "Riders que aprenden juntos." },
            { i: Heart, t: "Cultura off-road", d: "Respeto por el terreno y la técnica." },
          ].map((v) => (
            <div key={v.t} className="p-6 rounded-xl bg-card border border-border">
              <v.i className="h-6 w-6 text-primary mb-3" />
              <h3 className="font-display text-lg mb-1">{v.t}</h3>
              <p className="text-sm text-muted-foreground">{v.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[images.exp1, images.exp2, images.moto1, images.moto2, images.moto3, images.moto4, images.catClases, images.catRenta].map((img, i) => (
              <div key={i} className="aspect-square overflow-hidden rounded-lg">
                <img src={img} alt="" loading="lazy" className="h-full w-full object-cover hover:scale-110 transition-transform duration-700" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-carbon text-center">
        <div className="mx-auto max-w-3xl px-4 md:px-6">
          <h2 className="text-hero text-3xl md:text-5xl">¿Listo para rodar con nosotros?</h2>
          <Button asChild variant="hero" size="xl" className="mt-8">
            <Link to="/reservar">Reservar mi clase</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
