import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { CheckCircle2 } from "lucide-react";
import { LegalPage, LegalSection } from "@/components/site/LegalPage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/lib/supabase";

const emptyForm = {
  consumer_type: "adulto",
  guardian_name: "",
  full_name: "",
  document_type: "DNI",
  document_number: "",
  address: "",
  phone: "",
  email: "",
  item_type: "servicio",
  item_description: "",
  amount: "",
  claim_type: "reclamo",
  detail: "",
  request: "",
};

type FormState = typeof emptyForm;

export default function LibroReclamacionesPage() {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [loading, setLoading] = useState(false);
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  useEffect(() => window.scrollTo({ top: 0, behavior: "smooth" }), []);
  const isMinor = useMemo(() => form.consumer_type === "menor", [form.consumer_type]);

  const update = (field: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.full_name.trim() || !form.document_number.trim() || !form.address.trim() || !form.email.trim() || !form.item_description.trim() || !form.detail.trim() || !form.request.trim()) {
      toast.error("Completa todos los campos obligatorios.");
      return;
    }
    if (isMinor && !form.guardian_name.trim()) {
      toast.error("Ingresa el nombre del padre, madre o representante del menor.");
      return;
    }

    setLoading(true);
    const { data, error } = await supabase.rpc("submit_complaint", {
      payload: {
        consumer_type: form.consumer_type,
        guardian_name: isMinor ? form.guardian_name.trim() : null,
        full_name: form.full_name.trim(),
        document_type: form.document_type,
        document_number: form.document_number.trim(),
        address: form.address.trim(),
        phone: form.phone.trim() || null,
        email: form.email.trim().toLowerCase(),
        item_type: form.item_type,
        item_description: form.item_description.trim(),
        amount: form.amount ? Number(form.amount) : null,
        claim_type: form.claim_type,
        detail: form.detail.trim(),
        request: form.request.trim(),
        source: "web",
      },
    });
    setLoading(false);

    if (error) {
      console.error(error);
      toast.error("No se pudo registrar la solicitud. Verifica la tabla y sus políticas en Supabase.");
      return;
    }

    setSubmittedCode(String(data));
    setForm(emptyForm);
    toast.success("Tu registro fue enviado correctamente.");
  };

  if (submittedCode) {
    return (
      <LegalPage title="Libro de Reclamaciones">
        <div className="rounded-xl border border-primary/30 bg-primary/5 p-6 text-center">
          <CheckCircle2 className="mx-auto h-12 w-12 text-primary" />
          <h2 className="mt-4 font-display text-3xl text-foreground">Registro enviado</h2>
          <p className="mt-2">Tu código de hoja de reclamación es:</p>
          <p className="my-4 font-display text-3xl text-primary">{submittedCode}</p>
          <p>Guarda este código para realizar el seguimiento correspondiente. Se remitirá una constancia al correo registrado cuando el flujo de notificaciones esté configurado.</p>
          <Button className="mt-6" onClick={() => setSubmittedCode(null)}>Registrar otro caso</Button>
        </div>
      </LegalPage>
    );
  }

  return (
    <LegalPage title="Libro de Reclamaciones">
      <p>
        Registra aquí una queja o reclamo relacionado con un producto o servicio. La presentación de esta hoja no impide acudir a otras vías de solución de controversias ni constituye por sí misma una denuncia ante Indecopi.
      </p>
      <div className="rounded-xl border border-amber-300/50 bg-amber-50 p-4 text-sm text-amber-950">
        Antes de publicar: reemplaza los datos empresariales de las páginas legales y configura el correo que recibirá las notificaciones.
      </div>
      <form onSubmit={submit} className="space-y-8">
        <LegalSection title="1. Identificación del consumidor">
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Tipo de consumidor *">
              <select className="h-10 w-full rounded-md border border-input bg-background px-3 text-foreground" value={form.consumer_type} onChange={(e) => update("consumer_type", e.target.value)}>
                <option value="adulto">Mayor de edad</option>
                <option value="menor">Menor de edad</option>
              </select>
            </Field>
            {isMinor && <Field label="Padre, madre o representante *"><Input value={form.guardian_name} onChange={(e) => update("guardian_name", e.target.value)} /></Field>}
            <Field label="Nombres y apellidos *"><Input value={form.full_name} onChange={(e) => update("full_name", e.target.value)} /></Field>
            <div className="grid grid-cols-[120px_1fr] gap-3">
              <Field label="Documento *">
                <select className="h-10 w-full rounded-md border border-input bg-background px-3 text-foreground" value={form.document_type} onChange={(e) => update("document_type", e.target.value)}>
                  <option>DNI</option><option>CE</option><option>Pasaporte</option><option>RUC</option>
                </select>
              </Field>
              <Field label="Número *"><Input value={form.document_number} onChange={(e) => update("document_number", e.target.value)} /></Field>
            </div>
            <Field label="Domicilio *"><Input value={form.address} onChange={(e) => update("address", e.target.value)} /></Field>
            <Field label="Teléfono"><Input inputMode="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} /></Field>
            <Field label="Correo electrónico *"><Input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} /></Field>
          </div>
        </LegalSection>

        <LegalSection title="2. Producto o servicio contratado">
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Tipo *">
              <select className="h-10 w-full rounded-md border border-input bg-background px-3 text-foreground" value={form.item_type} onChange={(e) => update("item_type", e.target.value)}>
                <option value="producto">Producto</option><option value="servicio">Servicio</option>
              </select>
            </Field>
            <Field label="Monto reclamado (S/)"><Input type="number" min="0" step="0.01" value={form.amount} onChange={(e) => update("amount", e.target.value)} /></Field>
            <div className="md:col-span-2"><Field label="Descripción del producto o servicio *"><Textarea rows={3} value={form.item_description} onChange={(e) => update("item_description", e.target.value)} /></Field></div>
          </div>
        </LegalSection>

        <LegalSection title="3. Detalle de la reclamación">
          <Field label="Tipo de registro *">
            <select className="h-10 w-full rounded-md border border-input bg-background px-3 text-foreground" value={form.claim_type} onChange={(e) => update("claim_type", e.target.value)}>
              <option value="reclamo">Reclamo — disconformidad relacionada con productos o servicios</option>
              <option value="queja">Queja — malestar respecto de la atención al público</option>
            </select>
          </Field>
          <Field label="Detalle *"><Textarea rows={5} value={form.detail} onChange={(e) => update("detail", e.target.value)} /></Field>
          <Field label="Pedido concreto del consumidor *"><Textarea rows={4} value={form.request} onChange={(e) => update("request", e.target.value)} /></Field>
        </LegalSection>

        <p className="text-xs">Al enviar este formulario declaras que la información consignada es verdadera y autorizas su tratamiento para atender y dar seguimiento a tu solicitud.</p>
        <Button type="submit" size="lg" disabled={loading} className="w-full md:w-auto">
          {loading ? "Registrando..." : "Enviar hoja de reclamación"}
        </Button>
      </form>
    </LegalPage>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="space-y-2"><Label>{label}</Label>{children}</div>;
}
