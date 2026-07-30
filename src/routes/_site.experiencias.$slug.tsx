import { useEffect, useMemo, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, CalendarDays, MapPin, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/contexts/AuthContext";
import CulqiCheckout, { type CheckoutPayload } from "@/components/payments/CulqiCheckout";
import { toast } from "sonner";
import type { ExperienceRow } from "@/lib/domain";
import { images } from "@/lib/mock-data";

export default function ExperienciaDetalle() {
  const { slug } = useParams();
  const { user, profile } = useAuth();
  const [experience, setExperience] = useState<ExperienceRow | null | undefined>(undefined);
  const [participants, setParticipants] = useState(1);
  const [completed, setCompleted] = useState<any>(null);
  const [form, setForm] = useState({
    name: [profile?.first_name, profile?.last_name].filter(Boolean).join(" "),
    email: user?.email || "",
    phone: profile?.phone || "",
    document: profile?.document || "",
  });

  useEffect(() => {
    supabase.from("experiences").select("*").eq("slug", slug).eq("active", true).maybeSingle()
      .then(({ data }) => setExperience(data as ExperienceRow | null));
  }, [slug]);

  useEffect(() => {
    setForm((current) => ({
      name: current.name || [profile?.first_name, profile?.last_name].filter(Boolean).join(" "),
      email: current.email || user?.email || "",
      phone: current.phone || profile?.phone || "",
      document: current.document || profile?.document || "",
    }));
  }, [profile, user]);

  if (experience === undefined) return <div className="min-h-[60vh] grid place-items-center">Cargando...</div>;
  if (!experience) return <Navigate to="/experiencias" />;

  const total = Number(experience.price || 0) * participants;
  const payload = useMemo<CheckoutPayload>(() => ({
    type: "experience_booking",
    experience_id: experience.id,
    participants,
    customer_name: form.name.trim(),
    customer_email: form.email.trim(),
    customer_phone: form.phone.trim(),
    customer_document: form.document.trim(),
  }), [experience.id, participants, form]);

  const validate = () => {
    if (!user) return "Inicia sesión para reservar";
    if (!form.name.trim()) return "Ingresa tu nombre completo";
    if (!form.email.trim()) return "Ingresa tu correo";
    if (!form.phone.trim()) return "Ingresa tu celular";
    if (!form.document.trim()) return "Ingresa tu documento";
    if (participants < 1 || participants > Number(experience.capacity || 1)) return "Cantidad de participantes inválida";
    return null;
  };

  return (
    <section className="py-12">
      <div className="mx-auto max-w-7xl px-4">
        <Link to="/experiencias" className="flex items-center gap-2 mb-6"><ArrowLeft size={18} /> Volver a experiencias</Link>
        <div className="grid lg:grid-cols-2 gap-10">
          <div className="aspect-[4/3] rounded-2xl border overflow-hidden bg-card"><img src={experience.image_url || images.exp1} className="w-full h-full object-cover" /></div>
          <div>
            <div className="inline-flex rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">Experiencia MotoSchool</div>
            <h1 className="text-hero text-5xl mt-4">{experience.name}</h1>
            <p className="text-muted-foreground mt-4">{experience.description}</p>
            <div className="grid sm:grid-cols-3 gap-3 mt-6">
              <div className="border rounded-xl p-4"><CalendarDays className="text-primary mb-2" size={18} /><small>Fecha</small><div>{experience.starts_at ? new Date(experience.starts_at).toLocaleString("es-PE") : "Por confirmar"}</div></div>
              <div className="border rounded-xl p-4"><MapPin className="text-primary mb-2" size={18} /><small>Lugar</small><div>{experience.location || "Por confirmar"}</div></div>
              <div className="border rounded-xl p-4"><Users className="text-primary mb-2" size={18} /><small>Cupos</small><div>{experience.capacity}</div></div>
            </div>

            {completed ? (
              <div className="mt-8 rounded-xl border bg-card p-6 text-center"><h2 className="font-display text-2xl">Pago aprobado</h2><p className="text-muted-foreground mt-3">La experiencia se registró correctamente con código {completed.code}.</p><Button asChild className="mt-5"><Link to="/mi-cuenta">Ver en Mi cuenta</Link></Button></div>
            ) : (
              <div className="mt-8 rounded-xl border bg-card p-5">
                <div className="grid sm:grid-cols-2 gap-3">
                  <div><Label>Nombre completo</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
                  <div><Label>Correo</Label><Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
                  <div><Label>Celular</Label><Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
                  <div><Label>Documento</Label><Input value={form.document} onChange={(e) => setForm({ ...form, document: e.target.value })} /></div>
                  <div><Label>Participantes</Label><Input type="number" min={1} max={experience.capacity} value={participants} onChange={(e) => setParticipants(Math.max(1, Number(e.target.value)))} /></div>
                </div>
                <div className="mt-5 flex flex-col sm:flex-row gap-4 items-center justify-between">
                  <div><small className="text-muted-foreground">Total</small><div className="font-display text-3xl text-primary">S/ {total.toFixed(2)}</div></div>
                  {!user ? <Button asChild variant="hero" size="lg"><Link to="/login">Iniciar sesión para pagar</Link></Button> : <CulqiCheckout amount={total} email={form.email} checkoutPayload={payload} validate={validate} onSuccess={({ operation }) => { setCompleted(operation); toast.success("Experiencia registrada"); }} />}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
