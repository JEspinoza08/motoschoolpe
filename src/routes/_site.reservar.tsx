import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/contexts/AuthContext";
import CulqiCheckout, { type CheckoutPayload } from "@/components/payments/CulqiCheckout";
import type { ClassRow } from "@/lib/domain";

export default function ReservarPage() {
  const { user, profile } = useAuth();
  const [params] = useSearchParams();
  const [classes, setClasses] = useState<ClassRow[]>([]);
  const [classId, setClassId] = useState(params.get("class") || "");
  const [date, setDate] = useState("");
  const [participants, setParticipants] = useState(1);
  const [completed, setCompleted] = useState<any>(null);
  const [form, setForm] = useState({
    name: [profile?.first_name, profile?.last_name].filter(Boolean).join(" "),
    email: user?.email || "",
    phone: profile?.phone || "",
    document: profile?.document || "",
    emergency: "",
    level: "Inicial",
    notes: "",
  });

  useEffect(() => {
    supabase
      .from("classes")
      .select("*")
      .eq("active", true)
      .order("name")
      .then(({ data }) => {
        const rows = (data || []) as ClassRow[];
        setClasses(rows);
        if (!classId && rows[0]) setClassId(rows[0].id);
      });
  }, []);

  useEffect(() => {
    setForm((current) => ({
      ...current,
      name: current.name || [profile?.first_name, profile?.last_name].filter(Boolean).join(" "),
      email: current.email || user?.email || "",
      phone: current.phone || profile?.phone || "",
      document: current.document || profile?.document || "",
    }));
  }, [profile, user]);

  const selected = classes.find((item) => item.id === classId);
  const total = Number(selected?.price || 0) * participants;

  const payload = useMemo<CheckoutPayload | null>(() => {
    if (!selected || !date) return null;
    return {
      type: "class_booking",
      class_id: selected.id,
      scheduled_at: new Date(date).toISOString(),
      participants,
      customer_name: form.name.trim(),
      customer_email: form.email.trim(),
      customer_phone: form.phone.trim(),
      customer_document: form.document.trim(),
      emergency_contact: form.emergency.trim(),
      experience_level: form.level,
      notes: form.notes.trim(),
    };
  }, [selected, date, participants, form]);

  const validate = () => {
    if (!user) return "Inicia sesión para reservar";
    if (!selected) return "Selecciona una clase";
    if (!date) return "Selecciona fecha y hora";
    if (new Date(date).getTime() <= Date.now()) return "Selecciona una fecha futura";
    if (!form.name.trim()) return "Ingresa tu nombre completo";
    if (!form.email.trim()) return "Ingresa tu correo";
    if (!form.phone.trim()) return "Ingresa tu celular";
    if (!form.document.trim()) return "Ingresa tu documento";
    if (!form.emergency.trim()) return "Ingresa un contacto de emergencia";
    if (participants < 1 || participants > Number(selected.capacity || 1)) return "Cantidad de participantes inválida";
    return null;
  };

  if (completed) {
    return (
      <section className="min-h-[70vh] grid place-items-center p-6">
        <div className="max-w-xl w-full rounded-2xl border bg-card p-8 text-center">
          <div className="text-xs uppercase tracking-widest text-primary">Reserva {completed.code}</div>
          <h1 className="text-hero text-4xl mt-2">Pago aprobado</h1>
          <p className="text-muted-foreground my-6">Tu reserva se registró correctamente y ya aparece como pagada.</p>
          <Button asChild><Link to="/mi-cuenta">Ver mi reserva</Link></Button>
        </div>
      </section>
    );
  }

  return (
    <section className="py-14">
      <div className="mx-auto max-w-3xl px-4">
        <h1 className="text-hero text-4xl mb-2">Reserva tu clase</h1>
        <p className="text-muted-foreground mb-8">Completa tus datos. La reserva se guardará únicamente cuando Culqi apruebe el pago.</p>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <Label>Clase</Label>
            <select className="w-full h-10 rounded-md border bg-background px-3" value={classId} onChange={(event) => setClassId(event.target.value)}>
              {classes.map((item) => <option value={item.id} key={item.id}>{item.name} — S/ {item.price}</option>)}
            </select>
          </div>
          <div>
            <Label>Fecha y hora</Label>
            <Input type="datetime-local" min={new Date().toISOString().slice(0, 16)} value={date} onChange={(event) => setDate(event.target.value)} />
          </div>
          <div><Label>Nombre completo</Label><Input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></div>
          <div><Label>Correo</Label><Input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} /></div>
          <div><Label>Celular</Label><Input value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} /></div>
          <div><Label>Documento</Label><Input value={form.document} onChange={(event) => setForm({ ...form, document: event.target.value })} /></div>
          <div><Label>Participantes</Label><Input type="number" min={1} max={selected?.capacity || 8} value={participants} onChange={(event) => setParticipants(Number(event.target.value))} /></div>
          <div><Label>Contacto de emergencia</Label><Input value={form.emergency} onChange={(event) => setForm({ ...form, emergency: event.target.value })} /></div>
          <div className="md:col-span-2"><Label>Observaciones</Label><Textarea value={form.notes} onChange={(event) => setForm({ ...form, notes: event.target.value })} /></div>
        </div>

        <div className="mt-6 p-5 border rounded-xl flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div><span className="text-muted-foreground">Total a pagar</span><strong className="block text-primary text-2xl">S/ {total.toFixed(2)}</strong></div>
          {!user ? (
            <Button asChild variant="hero" size="lg"><Link to="/login">Iniciar sesión para pagar</Link></Button>
          ) : payload ? (
            <CulqiCheckout amount={total} email={form.email} checkoutPayload={payload} validate={validate} onSuccess={({ operation }) => { setCompleted(operation); toast.success("Reserva creada correctamente"); }} />
          ) : (
            <Button variant="hero" size="lg" onClick={() => toast.error(validate() || "Completa los datos")}>Continuar al pago</Button>
          )}
        </div>
      </div>
    </section>
  );
}
