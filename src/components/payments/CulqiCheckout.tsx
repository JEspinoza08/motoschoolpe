import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";

export type CheckoutPayload =
  | {
      type: "class_booking";
      class_id: string;
      scheduled_at: string;
      participants: number;
      customer_name: string;
      customer_email: string;
      customer_phone: string;
      customer_document: string;
      emergency_contact: string;
      experience_level?: string;
      notes?: string;
    }
  | {
      type: "experience_booking";
      experience_id: string;
      participants: number;
      customer_name: string;
      customer_email: string;
      customer_phone: string;
      customer_document: string;
      notes?: string;
    }
  | {
      type: "motorcycle_sale" | "motorcycle_rental";
      motorcycle_id: string;
      quantity: number;
      days?: number;
      starts_at?: string;
      ends_at?: string;
      customer_name: string;
      customer_email: string;
      customer_phone: string;
      customer_document: string;
      notes?: string;
    };

declare global {
  interface Window {
    CulqiCheckout: any;
  }
}

export default function CulqiCheckout({
  amount,
  email,
  checkoutPayload,
  onSuccess,
  disabled = false,
  validate,
}: {
  amount: number;
  email: string;
  checkoutPayload: CheckoutPayload;
  onSuccess: (result: { charge: any; operation: any }) => void;
  disabled?: boolean;
  validate?: () => string | null;
}) {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (document.getElementById("culqi-checkout")) return;
    const script = document.createElement("script");
    script.id = "culqi-checkout";
    script.src = "https://js.culqi.com/checkout-js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  const pay = () => {
    const validationError = validate?.();
    if (validationError) return toast.error(validationError);

    const publicKey = import.meta.env.VITE_CULQI_PUBLIC_KEY;
    if (!publicKey) return toast.error("Falta VITE_CULQI_PUBLIC_KEY");
    if (!window.CulqiCheckout) return toast.error("Culqi aún está cargando");
    if (!email) return toast.error("Ingresa un correo válido");
    if (!Number.isFinite(amount) || amount <= 0) return toast.error("Monto inválido");

    const checkout = new window.CulqiCheckout(publicKey, {
      settings: {
        title: "MotoSchool Perú",
        currency: "PEN",
        amount: Math.round(amount * 100),
      },
      options: {
        lang: "es",
        modal: true,
        installments: false,
        paymentMethods: {
          tarjeta: true,
          yape: false,
          billetera: false,
          bancaMovil: false,
          agente: false,
          cuotealo: false,
        },
      },
      appearance: { theme: "default" },
    });

    checkout.culqi = async () => {
      const token = checkout.token;
      if (!token?.id) {
        return toast.error(checkout.error?.user_message || "No se generó el token de pago");
      }

      setLoading(true);
      const { data, error } = await supabase.functions.invoke("create-culqi-payment", {
        body: {
          source_id: token.id,
          email,
          checkout: checkoutPayload,
        },
      });
      setLoading(false);
      checkout.close();

      if (error || !data?.ok) {
        return toast.error(data?.user_message || error?.message || "Pago rechazado");
      }

      toast.success("Pago aprobado y operación registrada");
      onSuccess({ charge: data.charge, operation: data.operation });
    };

    checkout.open();
  };

  return (
    <Button type="button" variant="hero" size="lg" onClick={pay} disabled={disabled || loading}>
      {loading ? "Procesando pago..." : `Pagar S/ ${amount.toFixed(2)} con Culqi`}
    </Button>
  );
}
