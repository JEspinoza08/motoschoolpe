const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

Deno.serve((req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  return Response.json(
    {
      ok: false,
      error: "Flujo reemplazado: la operación se registra únicamente después del pago aprobado mediante create-culqi-payment.",
    },
    { status: 410, headers: { ...corsHeaders, "Content-Type": "application/json" } },
  );
});
