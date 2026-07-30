import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Moto } from "@/lib/mock-data";

export function MotoCard({ moto }: { moto: Moto }) {
  const showRenta = moto.modalidad === "renta" || moto.modalidad === "ambos";
  const showVenta = moto.modalidad === "venta" || moto.modalidad === "ambos";
  return (
    <article className="group relative overflow-hidden rounded-xl border border-border bg-card shadow-card hover:shadow-glow hover:-translate-y-1 transition-all duration-500">
      <Link to={`/motos/${moto.slug}`} className="block relative aspect-[4/3] overflow-hidden bg-carbon-2">
        <img
          src={moto.imagen}
          alt={moto.nombre}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-card" />
        <div className="absolute top-3 left-3 flex gap-2">
          {showVenta && <Badge className="bg-primary text-primary-foreground border-0 uppercase">Venta</Badge>}
          {showRenta && <Badge variant="outline" className="bg-black/60 backdrop-blur border-white/30 text-white uppercase">Renta</Badge>}
        </div>
        <div className="absolute bottom-3 right-3">
          <Badge
            variant="outline"
            className={
              moto.estado === "Disponible"
                ? "bg-emerald-500/20 border-emerald-400/40 text-emerald-300"
                : "bg-orange-500/20 border-orange-400/40 text-orange-300"
            }
          >
            {moto.estado}
          </Badge>
        </div>
      </Link>
      <div className="p-5">
        <div className="flex items-baseline justify-between gap-2 mb-1">
          <h3 className="font-display text-lg group-hover:text-primary transition-colors">{moto.nombre}</h3>
          <span className="text-xs text-muted-foreground">{moto.anio}</span>
        </div>
        <p className="text-xs text-muted-foreground mb-4">
          {moto.marca} · {moto.cilindrada} · {moto.tipo}
        </p>

        <div className="flex items-end justify-between border-t border-border pt-4">
          <div>
            {showVenta && (
              <>
                <span className="text-xs text-muted-foreground block">Venta demo</span>
                <span className="font-display text-xl text-primary">S/ {moto.precio.toLocaleString()}</span>
              </>
            )}
            {showRenta && moto.precioRenta && (
              <span className="text-xs text-muted-foreground block mt-1">
                Renta: <span className="text-foreground font-medium">S/ {moto.precioRenta}/día</span>
              </span>
            )}
          </div>
          <Button asChild size="sm" variant="hero">
            <Link to={`/motos/${moto.slug}`}>Ver moto</Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
