import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const requiredText = (value: unknown, label: string) => {
  const text = String(value ?? "").trim();
  if (!text) throw new Error(`Falta ${label}`);
  return text;
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const auth = req.headers.get("Authorization");
    if (!auth) throw new Error("No autenticado");

    const url = Deno.env.get("SUPABASE_URL")!;
    const anon = Deno.env.get("SUPABASE_ANON_KEY")!;
    const service = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const secret = Deno.env.get("CULQI_SECRET_KEY");
    if (!secret) throw new Error("CULQI_SECRET_KEY no configurado");

    const userClient = createClient(url, anon, {
      global: { headers: { Authorization: auth } },
    });
    const { data: { user } } = await userClient.auth.getUser();
    if (!user) throw new Error("Sesión inválida");

    const admin = createClient(url, service);
    const body = await req.json();
    const sourceId = requiredText(body.source_id, "el token de pago");
    const email = requiredText(body.email, "el correo");
    const checkout = body.checkout ?? {};
    const type = checkout.type;

    if (!["class_booking", "motorcycle_sale", "motorcycle_rental", "experience_booking"].includes(type)) {
      throw new Error("Tipo de operación inválido");
    }

    const customerName = requiredText(checkout.customer_name, "el nombre");
    const customerEmail = requiredText(checkout.customer_email, "el correo del cliente");
    const customerPhone = requiredText(checkout.customer_phone, "el celular");
    const customerDocument = requiredText(checkout.customer_document, "el documento");

    let total = 0;
    let description = "Compra MotoSchool";
    const operation: Record<string, unknown> = {
      type,
      user_id: user.id,
      customer_name: customerName,
      customer_email: customerEmail,
      customer_phone: customerPhone,
      customer_document: customerDocument,
      participants: 1,
      quantity: 1,
      notes: String(checkout.notes ?? "").trim() || null,
      metadata: {},
    };

    if (type === "class_booking") {
      const classId = requiredText(checkout.class_id, "la clase");
      const scheduledAt = requiredText(checkout.scheduled_at, "la fecha y hora");
      const participants = Math.max(1, Number(checkout.participants || 1));
      if (new Date(scheduledAt).getTime() <= Date.now()) throw new Error("Selecciona una fecha futura");
      requiredText(checkout.emergency_contact, "el contacto de emergencia");

      const { data: item, error } = await admin.from("classes").select("*").eq("id", classId).eq("active", true).single();
      if (error || !item) throw new Error("Clase no encontrada o inactiva");
      if (participants > Number(item.capacity)) throw new Error("La cantidad supera los cupos permitidos");

      total = Number(item.price) * participants;
      description = `Clase ${item.name}`;
      Object.assign(operation, {
        class_id: item.id,
        scheduled_at: new Date(scheduledAt).toISOString(),
        participants,
        emergency_contact: String(checkout.emergency_contact).trim(),
        experience_level: String(checkout.experience_level ?? "").trim() || null,
      });
    }

    if (type === "experience_booking") {
      const experienceId = requiredText(checkout.experience_id, "la experiencia");
      const participants = Math.max(1, Number(checkout.participants || 1));
      const { data: item, error } = await admin.from("experiences").select("*").eq("id", experienceId).eq("active", true).single();
      if (error || !item) throw new Error("Experiencia no encontrada o inactiva");
      if (participants > Number(item.capacity)) throw new Error("La cantidad supera los cupos permitidos");

      total = Number(item.price) * participants;
      description = `Experiencia ${item.name}`;
      Object.assign(operation, {
        experience_id: item.id,
        starts_at: item.starts_at,
        ends_at: item.ends_at,
        participants,
      });
    }

    if (type === "motorcycle_sale" || type === "motorcycle_rental") {
      const motorcycleId = requiredText(checkout.motorcycle_id, "la motocicleta");
      const quantity = Math.max(1, Number(checkout.quantity || 1));
      const { data: item, error } = await admin.from("motorcycles").select("*").eq("id", motorcycleId).single();
      if (error || !item) throw new Error("Motocicleta no encontrada");
      if (item.status !== "available" || Number(item.stock) < quantity) throw new Error("La motocicleta ya no tiene stock disponible");

      if (type === "motorcycle_sale") {
        if (!item.available_for_sale || item.sale_price == null) throw new Error("Esta motocicleta no está habilitada para venta");
        total = Number(item.sale_price) * quantity;
        description = `Compra ${item.brand} ${item.model}`;
      } else {
        if (!item.available_for_rent || item.rental_daily_price == null) throw new Error("Esta motocicleta no está habilitada para renta");
        const days = Math.max(1, Number(checkout.days || 1));
        const startsAt = requiredText(checkout.starts_at, "la fecha de inicio");
        const startDate = new Date(startsAt);
        if (startDate.getTime() < new Date(new Date().toDateString()).getTime()) throw new Error("Selecciona una fecha válida");
        const endDate = new Date(startDate.getTime() + days * 86400000);
        total = Number(item.rental_daily_price) * days * quantity;
        description = `Renta ${item.brand} ${item.model}`;
        Object.assign(operation, {
          starts_at: startDate.toISOString(),
          ends_at: endDate.toISOString(),
          metadata: { days },
        });
      }
      Object.assign(operation, { motorcycle_id: item.id, quantity });
    }

    const expected = Math.round(total * 100);
    if (!Number.isFinite(expected) || expected <= 0) throw new Error("Monto inválido");

    const checkoutRef = crypto.randomUUID();
    const response = await fetch("https://api.culqi.com/v2/charges", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${secret}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount: expected,
        currency_code: "PEN",
        email,
        source_id: sourceId,
        description: description.slice(0, 80),
        metadata: { checkout_ref: checkoutRef, operation_type: type, user_id: user.id },
      }),
    });

    const charge = await response.json();
    if (!response.ok || charge.object === "error") {
      return Response.json(
        { ok: false, user_message: charge.user_message || charge.merchant_message || "Pago rechazado" },
        { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const { data: created, error: finalizeError } = await admin.rpc("finalize_paid_checkout", {
      p_operation: operation,
      p_charge: charge,
      p_amount_cents: expected,
    });

    if (finalizeError || !created) {
      console.error("Pago aprobado pero no se pudo registrar", finalizeError);
      throw new Error("El pago fue aprobado, pero no se pudo registrar la operación. Contacta a soporte con el cargo " + charge.id);
    }

    return Response.json(
      { ok: true, charge, operation: created },
      { headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  } catch (error) {
    return Response.json(
      { ok: false, user_message: error instanceof Error ? error.message : "Error interno" },
      { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  }
});
