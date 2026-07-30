import { Link } from "react-router-dom";
import { Clock, Users, Signal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Clase } from "@/lib/mock-data";

export function ClaseCard({ clase }: { clase: Clase }) {
  return (
    <article className="group relative overflow-hidden rounded-xl border border-border bg-card shadow-card hover:shadow-glow transition-all duration-500">
      <Link
        to={`/clases/${clase.slug}`}
        className="block relative aspect-[4/3] overflow-hidden"
      >
        <img
          src={clase.imagen}
          alt={clase.nombre}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-card" />
        <div className="absolute top-3 left-3 flex gap-2">
          <Badge className="bg-primary text-primary-foreground border-0 uppercase">
            {clase.nivel}
          </Badge>
        </div>
        <div className="absolute bottom-3 right-3">
          <Badge variant="outline" className="bg-black/50 backdrop-blur border-white/20 text-white">
            {clase.modalidad}
          </Badge>
        </div>
      </Link>

      <div className="p-5">
        <h3 className="font-display text-lg mb-2 group-hover:text-primary transition-colors">
          {clase.nombre}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{clase.resumen}</p>

        <div className="grid grid-cols-3 gap-2 text-xs text-muted-foreground mb-4">
          <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5 text-primary" />{clase.duracion}</span>
          <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5 text-primary" />{clase.cupos} cupos</span>
          <span className="flex items-center gap-1"><Signal className="h-3.5 w-3.5 text-primary" />{clase.nivel.slice(0, 6)}</span>
        </div>

        <div className="flex items-center justify-between border-t border-border pt-4">
          <div>
            <span className="text-xs text-muted-foreground block">Precio demo</span>
            <span className="font-display text-xl text-primary">S/ {clase.precio}</span>
          </div>
          <div className="flex gap-2">
            <Button asChild variant="outline" size="sm">
              <Link to={`/clases/${clase.slug}`}>Ver</Link>
            </Button>
            <Button asChild size="sm" variant="hero">
              <Link to="/reservar">Reservar</Link>
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
