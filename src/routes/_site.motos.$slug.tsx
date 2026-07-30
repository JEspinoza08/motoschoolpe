import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/contexts/AuthContext";
import CulqiCheckout, { type CheckoutPayload } from "@/components/payments/CulqiCheckout";
import type { MotorcycleRow } from "@/lib/domain";
import { images } from "@/lib/mock-data";
import { toast } from "sonner";

export default function MotoDetalle() {
  const { slug } = useParams();
  const { user, profile } = useAuth();
  const [motorcycle, setMotorcycle] = useState<MotorcycleRow | null | undefined>(undefined);
  const [mode, setMode] = useState<"sale" | "rent">("sale");
  const [days, setDays] = useState(1);
  const [start, setStart] = useState("");
  const [completed, setCompleted] = useState<any>(null);
  const [form, setForm] = useState({
    name: [profile?.first_name, profile?.last_name].filter(Boolean).join(" "),
    email: user?.email || "",
    phone: profile?.phone || "",
    document: profile?.document || "",
  });

  useEffect(() => {
    supabase
      .from("motorcycles")
      .select("*")
      .eq("slug", slug)
      .maybeSingle()
      .then(({ data }) => {
        const item = data as MotorcycleRow | null;
        setMotorcycle(item);
        if (item && !item.available_for_sale && item.available_for_rent) setMode("rent");
      });
  }, [slug]);

  useEffect(() => {
    setForm((current) => ({
      name: current.name || [profile?.first_name, profile?.last_name].filter(Boolean).join(" "),
      email: current.email || user?.email || "",
      phone: current.phone || profile?.phone || "",
      document: current.document || profile?.document || "",
    }));
  }, [profile, user]);

  if (motorcycle === undefined)
    return <div className="min-h-[60vh] grid place-items-center">Cargando...</div>;
  if (!motorcycle) return <Navigate to="/motos" />;

  const total =
    mode === "sale"
      ? Number(motorcycle.sale_price || 0)
      : Number(motorcycle.rental_daily_price || 0) * days;
  const startsAt = start ? new Date(`${start}T12:00:00`).toISOString() : undefined;
  const payload: CheckoutPayload = {
    type: mode === "sale" ? "motorcycle_sale" : "motorcycle_rental",
    motorcycle_id: motorcycle.id,
    quantity: 1,
    days: mode === "rent" ? days : undefined,
    starts_at: mode === "rent" ? startsAt : undefined,
    customer_name: form.name.trim(),
    customer_email: form.email.trim(),
    customer_phone: form.phone.trim(),
    customer_document: form.document.trim(),
  };

  const validate = () => {
    if (!user) return "Inicia sesión para continuar";
    if (motorcycle.stock <= 0 || motorcycle.status !== "available")
      return "Esta motocicleta no tiene stock disponible";
    if (mode === "sale" && !motorcycle.available_for_sale)
      return "Esta motocicleta no está disponible para venta";
    if (mode === "rent" && !motorcycle.available_for_rent)
      return "Esta motocicleta no está disponible para renta";
    if (mode === "rent" && !start) return "Selecciona la fecha de inicio";
    if (mode === "rent" && days < 1) return "Ingresa una cantidad válida de días";
    if (!form.name.trim()) return "Ingresa tu nombre completo";
    if (!form.email.trim()) return "Ingresa tu correo";
    if (!form.phone.trim()) return "Ingresa tu celular";
    if (!form.document.trim()) return "Ingresa tu documento";
    return null;
  };

  return (
    <section className="py-12">
      <div className="mx-auto max-w-7xl px-4">
        <Link to="/motos" className="flex gap-2 mb-6">
          <ArrowLeft />
          Volver
        </Link>
        <div className="grid lg:grid-cols-2 gap-10">
          <div className="aspect-[4/3] border rounded-2xl overflow-hidden bg-card">
            <img
              src={motorcycle.image_url || images.catMotos}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <div className="flex gap-2">
              {motorcycle.available_for_sale && <Badge>Venta</Badge>}
              {motorcycle.available_for_rent && <Badge variant="outline">Renta</Badge>}
              <Badge variant="outline">Stock {motorcycle.stock}</Badge>
            </div>
            <h1 className="text-hero text-5xl mt-4">
              {motorcycle.brand} {motorcycle.model}
            </h1>
            <p className="text-muted-foreground mt-4">{motorcycle.description}</p>
            <div className="grid grid-cols-2 gap-3 mt-6">
              {[
                ["Año", motorcycle.year],
                ["Cilindrada", `${motorcycle.displacement_cc || "-"} cc`],
              ].map(([key, value]) => (
                <div className="border rounded-lg p-3" key={String(key)}>
                  <small className="text-muted-foreground">{key}</small>
                  <div>{value}</div>
                </div>
              ))}
            </div>

            {completed ? (
              <div className="mt-8 border rounded-xl p-6 text-center">
                <h2 className="font-display text-2xl">Pago aprobado</h2>
                <p className="text-muted-foreground mt-3">
                  La operación {completed.code} fue registrada correctamente.
                </p>
                <Button asChild className="mt-5">
                  <Link to="/mi-cuenta">Ver en Mi cuenta</Link>
                </Button>
              </div>
            ) : (
              <div className="mt-8 border rounded-xl p-5">
                <div className="flex gap-2 mb-5">
                  {motorcycle.available_for_sale && (
                    <Button
                      variant={mode === "sale" ? "hero" : "outline"}
                      onClick={() => setMode("sale")}
                    >
                      Comprar
                    </Button>
                  )}
                  {motorcycle.available_for_rent && (
                    <Button
                      variant={mode === "rent" ? "hero" : "outline"}
                      onClick={() => setMode("rent")}
                    >
                      Rentar
                    </Button>
                  )}
                </div>
                <div className="grid sm:grid-cols-2 gap-3 mb-4">
                  <div>
                    <Label>Nombre completo</Label>
                    <Input
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label>Correo</Label>
                    <Input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label>Celular</Label>
                    <Input
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label>Documento</Label>
                    <Input
                      value={form.document}
                      onChange={(e) => setForm({ ...form, document: e.target.value })}
                    />
                  </div>
                  {mode === "rent" && (
                    <>
                      <div>
                        <Label>Fecha de inicio</Label>
                        <Input
                          type="date"
                          min={new Date().toISOString().slice(0, 10)}
                          value={start}
                          onChange={(e) => setStart(e.target.value)}
                        />
                      </div>
                      <div>
                        <Label>Días</Label>
                        <Input
                          type="number"
                          min={1}
                          value={days}
                          onChange={(e) => setDays(Number(e.target.value))}
                        />
                      </div>
                    </>
                  )}
                </div>
                <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
                  <div>
                    <small className="text-muted-foreground">Total</small>
                    <div className="font-display text-3xl text-primary">S/ {total.toFixed(2)}</div>
                  </div>
                  {!user ? (
                    <Button asChild variant="hero" size="lg">
                      <Link to="/login">Iniciar sesión para pagar</Link>
                    </Button>
                  ) : (
                    <CulqiCheckout
                      amount={total}
                      email={form.email}
                      checkoutPayload={payload}
                      validate={validate}
                      disabled={motorcycle.stock <= 0}
                      onSuccess={({ operation }) => {
                        setCompleted(operation);
                        toast.success("Operación registrada");
                      }}
                    />
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
