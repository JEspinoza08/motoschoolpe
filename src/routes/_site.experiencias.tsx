import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, MapPin, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageHero } from "@/components/site/PageHero";
import { images } from "@/lib/mock-data";
import { supabase } from "@/lib/supabase";
import type { ExperienceRow } from "@/lib/domain";

export default function ExperienciasPage() {
  const [rows, setRows] = useState<ExperienceRow[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    supabase.from("experiences").select("*").eq("active", true).order("starts_at", { ascending: true, nullsFirst: false })
      .then(({ data }) => { setRows((data || []) as ExperienceRow[]); setLoading(false); });
  }, []);
  return <>
    <PageHero img={images.exp2} eyebrow="Experiencias" title="Rutas, eventos y aventuras" subtitle="Actividades diseñadas para riders que buscan más que una clase." />
    <section className="py-14 bg-background"><div className="mx-auto max-w-7xl px-4 md:px-6">
      {loading ? <p>Cargando experiencias...</p> : rows.length === 0 ? <div className="rounded-xl border bg-card p-10 text-center"><h2 className="font-display text-2xl">Próximamente nuevas experiencias</h2><p className="mt-2 text-muted-foreground">Estamos preparando nuevas rutas y eventos.</p></div> :
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{rows.map(e => <article key={e.id} className="group overflow-hidden rounded-xl border bg-card shadow-card transition hover:-translate-y-1 hover:shadow-glow">
        <Link to={`/experiencias/${e.slug}`} className="block relative aspect-[16/10] overflow-hidden bg-muted"><img src={e.image_url || images.exp1} alt={e.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"/><Badge className="absolute top-3 left-3">Experiencia</Badge></Link>
        <div className="p-5"><h3 className="font-display text-xl">{e.name}</h3><div className="mt-3 space-y-2 text-sm text-muted-foreground">{e.starts_at && <p className="flex gap-2"><CalendarDays className="h-4 w-4 text-primary"/>{new Date(e.starts_at).toLocaleString("es-PE", { dateStyle:"medium", timeStyle:"short" })}</p>}<p className="flex gap-2"><MapPin className="h-4 w-4 text-primary"/>{e.location || "Lugar por confirmar"}</p><p className="flex gap-2"><Users className="h-4 w-4 text-primary"/>{e.capacity} cupos</p></div><p className="mt-3 line-clamp-2 text-sm text-muted-foreground">{e.description}</p><div className="mt-5 flex items-end justify-between"><div><small className="text-muted-foreground">Precio</small><div className="font-display text-2xl text-primary">S/ {Number(e.price).toFixed(2)}</div></div><Button asChild variant="hero"><Link to={`/experiencias/${e.slug}`}>Ver experiencia</Link></Button></div></div>
      </article>)}</div>}
    </div></section>
  </>;
}
