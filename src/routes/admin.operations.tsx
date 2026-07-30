import { useEffect, useState } from "react";
import type { ElementType, ReactNode } from "react";
import {
  Bike,
  CalendarDays,
  CheckCircle2,
  Clock3,
  CreditCard,
  FileText,
  History,
  Mail,
  MapPin,
  Package,
  Phone,
  User,
  Users,
} from "lucide-react";

import { supabase } from "@/lib/supabase";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";

import {
  fulfillmentLabels,
  operationStatus,
  paymentStatus,
} from "@/lib/domain";

type OperationRow = {
  id: string;
  code: string;
  type: string;
  customer_name: string;
  customer_email: string;
  total: number;
  status: string;
  payment_status: string;
  fulfillment_status: string | null;
  created_at: string;
};

type RelatedClass = {
  id: string;
  slug: string | null;
  name: string;
  description: string | null;
  level: string | null;
  duration_minutes: number | null;
  modality: string | null;
  price: number | null;
  capacity: number | null;
  image_url: string | null;
  active: boolean;
};

type RelatedMotorcycle = {
  id: string;
  slug: string | null;
  brand: string;
  model: string;
  year: number | null;
  displacement_cc: number | null;
  description: string | null;
  image_url: string | null;
  sale_price: number | null;
  rental_daily_price: number | null;
  security_deposit: number | null;
  available_for_sale: boolean;
  available_for_rent: boolean;
  stock: number | null;
  status: string | null;
};

type RelatedExperience = {
  id: string;
  slug: string | null;
  name: string;
  description: string | null;
  location: string | null;
  starts_at: string | null;
  ends_at: string | null;
  price: number | null;
  capacity: number | null;
  image_url: string | null;
  active: boolean;
};

type Payment = {
  id: string;
  operation_id: string;
  provider: string;
  provider_charge_id: string | null;
  amount_cents: number;
  currency: string;
  status: string;
  card_brand: string | null;
  installments: number | null;
  decline_code: string | null;
  paid_at: string | null;
  created_at: string;
};

type StatusHistory = {
  id: number;
  operation_id: string;
  previous_status: string | null;
  new_status: string;
  changed_by: string | null;
  note: string | null;
  created_at: string;
};

type OperationDetail = OperationRow & {
  user_id: string;
  class_id: string | null;
  motorcycle_id: string | null;
  experience_id: string | null;

  scheduled_at: string | null;
  starts_at: string | null;
  ends_at: string | null;

  participants: number | null;
  quantity: number | null;

  customer_phone: string | null;
  customer_document: string | null;
  emergency_contact: string | null;
  experience_level: string | null;
  notes: string | null;

  subtotal: number | null;
  amount_due: number | null;
  metadata: Record<string, unknown> | null;

  updated_at: string | null;

  class: RelatedClass | null;
  motorcycle: RelatedMotorcycle | null;
  experience: RelatedExperience | null;
  payments: Payment[];
  history: StatusHistory[];
};

const operationTypeLabels: Record<string, string> = {
  class_booking: "Reserva de clase",
  motorcycle_sale: "Venta de motocicleta",
  motorcycle_rental: "Renta de motocicleta",
  experience_booking: "Reserva de experiencia",
};

const formatMoney = (value?: number | null) =>
  `S/ ${Number(value || 0).toFixed(2)}`;

const formatDateTime = (value?: string | null) => {
  if (!value) return "No registrado";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Fecha inválida";
  }

  return new Intl.DateTimeFormat("es-PE", {
    dateStyle: "long",
    timeStyle: "short",
  }).format(date);
};

const formatDuration = (minutes?: number | null) => {
  if (!minutes) return "No registrado";

  if (minutes < 60) {
    return `${minutes} minutos`;
  }

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (remainingMinutes === 0) {
    return `${hours} ${hours === 1 ? "hora" : "horas"}`;
  }

  return `${hours} h ${remainingMinutes} min`;
};

const getMetadataValue = (
  metadata: Record<string, unknown> | null,
  key: string,
) => {
  if (!metadata || !(key in metadata)) {
    return null;
  }

  const value = metadata[key];

  if (value === null || value === undefined || value === "") {
    return null;
  }

  return String(value);
};

const InfoItem = ({
  icon: Icon,
  label,
  value,
}: {
  icon: ElementType;
  label: string;
  value: ReactNode;
}) => (
  <div className="rounded-xl border bg-background p-4">
    <div className="mb-1 flex items-center gap-2 text-xs text-muted-foreground">
      <Icon className="h-4 w-4 text-primary" />
      <span>{label}</span>
    </div>

    <div className="break-words font-medium">
      {value === null || value === undefined || value === ""
        ? "No registrado"
        : value}
    </div>
  </div>
);

export default function AdminOperations() {
  const [rows, setRows] = useState<OperationRow[]>([]);
  const [loading, setLoading] = useState(true);

  const [detailOpen, setDetailOpen] = useState(false);
  const [detailLoading, setDetailLoading] = useState(false);
  const [selectedOperation, setSelectedOperation] =
    useState<OperationDetail | null>(null);

  const loadOperations = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("operations")
      .select(`
        id,
        code,
        type,
        customer_name,
        customer_email,
        total,
        status,
        payment_status,
        fulfillment_status,
        created_at
      `)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error cargando operaciones:", error);
      toast.error(`No se pudieron cargar las operaciones: ${error.message}`);
      setRows([]);
    } else {
      setRows((data || []) as OperationRow[]);
    }

    setLoading(false);
  };

  useEffect(() => {
    void loadOperations();
  }, []);

  const openOperationDetail = async (operationId: string) => {
    setDetailOpen(true);
    setDetailLoading(true);
    setSelectedOperation(null);

    const { data, error } = await supabase
      .from("operations")
      .select(`
        id,
        code,
        type,
        user_id,

        class_id,
        motorcycle_id,
        experience_id,

        scheduled_at,
        starts_at,
        ends_at,

        participants,
        quantity,

        customer_name,
        customer_email,
        customer_phone,
        customer_document,
        emergency_contact,
        experience_level,
        notes,

        subtotal,
        total,
        amount_due,

        status,
        payment_status,
        metadata,
        created_at,
        updated_at,
        fulfillment_status,

        class:classes (
          id,
          slug,
          name,
          description,
          level,
          duration_minutes,
          modality,
          price,
          capacity,
          image_url,
          active
        ),

        motorcycle:motorcycles (
          id,
          slug,
          brand,
          model,
          year,
          displacement_cc,
          description,
          image_url,
          sale_price,
          rental_daily_price,
          security_deposit,
          available_for_sale,
          available_for_rent,
          stock,
          status
        ),

        experience:experiences (
          id,
          slug,
          name,
          description,
          location,
          starts_at,
          ends_at,
          price,
          capacity,
          image_url,
          active
        ),

        payments (
          id,
          operation_id,
          provider,
          provider_charge_id,
          amount_cents,
          currency,
          status,
          card_brand,
          installments,
          decline_code,
          paid_at,
          created_at
        ),

        history:operation_status_history (
          id,
          operation_id,
          previous_status,
          new_status,
          changed_by,
          note,
          created_at
        )
      `)
      .eq("id", operationId)
      .order("created_at", {
        referencedTable: "operation_status_history",
        ascending: false,
      })
      .single();

    if (error) {
      console.error("Error cargando detalle de operación:", error);
      toast.error(`No se pudo cargar el detalle: ${error.message}`);
      setDetailLoading(false);
      setDetailOpen(false);
      return;
    }

    const operation = data as unknown as OperationDetail;

    operation.payments = [...(operation.payments || [])].sort((a, b) => {
      const firstDate = new Date(a.created_at).getTime();
      const secondDate = new Date(b.created_at).getTime();

      return secondDate - firstDate;
    });

    operation.history = [...(operation.history || [])].sort((a, b) => {
      const firstDate = new Date(a.created_at).getTime();
      const secondDate = new Date(b.created_at).getTime();

      return secondDate - firstDate;
    });

    setSelectedOperation(operation);
    setDetailLoading(false);
  };

  const setFulfillment = async (
    operationId: string,
    fulfillmentStatus: string,
    finish = false,
  ) => {
    const currentOperation =
      rows.find((row) => row.id === operationId) ||
      (selectedOperation?.id === operationId ? selectedOperation : null);

    if (!currentOperation) {
      toast.error("No se encontró la operación");
      return;
    }

    if (currentOperation.status === "completed") {
      toast.error("Esta operación ya está finalizada");
      return;
    }

    const nextStatus = finish ? "completed" : "in_progress";

    const { error: updateError } = await supabase
      .from("operations")
      .update({
        fulfillment_status: fulfillmentStatus,
        status: nextStatus,
      })
      .eq("id", operationId);

    if (updateError) {
      console.error("Error actualizando operación:", updateError);
      toast.error(updateError.message);
      return;
    }

    const {
      data: { user },
    } = await supabase.auth.getUser();

    const historyNote = finish
      ? "Operación finalizada desde el panel administrativo"
      : `Estado de gestión actualizado a ${
          fulfillmentLabels[fulfillmentStatus] || fulfillmentStatus
        }`;

    const { error: historyError } = await supabase
      .from("operation_status_history")
      .insert({
        operation_id: operationId,
        previous_status: currentOperation.status,
        new_status: nextStatus,
        changed_by: user?.id || null,
        note: historyNote,
      });

    if (historyError) {
      console.error(
        "La operación se actualizó, pero no se registró el historial:",
        historyError,
      );
    }

    toast.success(
      finish ? "Operación finalizada" : "Estado de gestión actualizado",
    );

    await loadOperations();

    if (selectedOperation?.id === operationId) {
      await openOperationDetail(operationId);
    }
  };

  const selectedPayment = selectedOperation?.payments?.[0] || null;

  const relatedImage = selectedOperation
    ? selectedOperation.type === "class_booking"
      ? selectedOperation.class?.image_url
      : selectedOperation.type === "experience_booking"
        ? selectedOperation.experience?.image_url
        : selectedOperation.motorcycle?.image_url
    : null;

  const relatedTitle = selectedOperation
    ? selectedOperation.type === "class_booking"
      ? selectedOperation.class?.name
      : selectedOperation.type === "experience_booking"
        ? selectedOperation.experience?.name
        : `${selectedOperation.motorcycle?.brand || ""} ${
            selectedOperation.motorcycle?.model || ""
          }`.trim()
    : "";

  const relatedDescription = selectedOperation
    ? selectedOperation.type === "class_booking"
      ? selectedOperation.class?.description
      : selectedOperation.type === "experience_booking"
        ? selectedOperation.experience?.description
        : selectedOperation.motorcycle?.description
    : null;

  const isCommerceOperation =
    selectedOperation?.type === "motorcycle_sale" ||
    selectedOperation?.type === "motorcycle_rental";

  return (
    <div className="p-4 sm:p-6 lg:p-10">
      <div className="mb-6">
        <h1 className="text-hero text-3xl sm:text-4xl">Operaciones</h1>

        <p className="text-muted-foreground">
          Consolidado de reservas, compras, rentas y experiencias.
        </p>
      </div>

      <div className="space-y-3 md:hidden">
        {loading ? (
          <div className="rounded-xl border bg-card p-5 text-center text-sm text-muted-foreground">
            Cargando operaciones...
          </div>
        ) : rows.length === 0 ? (
          <div className="rounded-xl border bg-card p-6 text-center text-sm text-muted-foreground">
            Todavía no existen operaciones registradas.
          </div>
        ) : (
          rows.map((row) => {
            const commerce =
              row.type === "motorcycle_sale" ||
              row.type === "motorcycle_rental";
            const isCompleted = row.status === "completed";

            return (
              <article key={row.id} className="rounded-2xl border bg-card p-4 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <button
                      type="button"
                      className="font-semibold text-primary underline-offset-4 hover:underline"
                      onClick={() => void openOperationDetail(row.id)}
                    >
                      {row.code}
                    </button>
                    <p className="mt-1 text-sm font-medium">
                      {operationTypeLabels[row.type] || row.type}
                    </p>
                  </div>
                  <Badge variant="outline" className="shrink-0">
                    {paymentStatus[row.payment_status] || row.payment_status}
                  </Badge>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <div className="col-span-2 rounded-lg bg-muted/40 p-3">
                    <span className="block text-xs text-muted-foreground">Cliente</span>
                    <span className="font-medium">{row.customer_name}</span>
                    <span className="block truncate text-xs text-muted-foreground">
                      {row.customer_email}
                    </span>
                  </div>
                  <div className="rounded-lg bg-muted/40 p-3">
                    <span className="block text-xs text-muted-foreground">Total</span>
                    <span className="font-semibold">{formatMoney(row.total)}</span>
                  </div>
                  <div className="rounded-lg bg-muted/40 p-3">
                    <span className="block text-xs text-muted-foreground">Estado</span>
                    <span className="font-medium">
                      {commerce
                        ? fulfillmentLabels[row.fulfillment_status || "pending"] ||
                          row.fulfillment_status ||
                          "Pendiente"
                        : operationStatus[row.status] || row.status}
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2 border-t pt-4">
                  {commerce && row.payment_status === "paid" && !isCompleted && (
                    <>
                      {row.fulfillment_status !== "preparing" && (
                        <Button size="sm" variant="outline" onClick={() => void setFulfillment(row.id, "preparing")}>
                          Preparando
                        </Button>
                      )}
                      {row.type === "motorcycle_sale" && row.fulfillment_status !== "in_transit" && (
                        <Button size="sm" variant="outline" onClick={() => void setFulfillment(row.id, "in_transit")}>
                          En camino
                        </Button>
                      )}
                      {row.type === "motorcycle_rental" && row.fulfillment_status !== "ready" && (
                        <Button size="sm" variant="outline" onClick={() => void setFulfillment(row.id, "ready")}>
                          Lista para entrega
                        </Button>
                      )}
                      <Button size="sm" variant="hero" onClick={() => void setFulfillment(row.id, "delivered", true)}>
                        Entregado
                      </Button>
                    </>
                  )}
                  {(row.type === "class_booking" || row.type === "experience_booking") &&
                    row.payment_status === "paid" &&
                    !isCompleted && (
                      <Button size="sm" onClick={() => void setFulfillment(row.id, row.fulfillment_status || "pending", true)}>
                        Completar
                      </Button>
                    )}
                  {isCompleted && (
                    <span className="inline-flex items-center gap-1 text-sm text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4" /> Finalizada
                    </span>
                  )}
                </div>
              </article>
            );
          })
        )}
      </div>

      <div className="hidden overflow-x-auto rounded-xl border bg-background md:block">
        <table className="w-full min-w-[900px] text-sm">
          <thead>
            <tr className="bg-muted/30">
              {[
                "Código",
                "Tipo",
                "Cliente",
                "Total",
                "Pago",
                "Estado",
                "Gestión",
              ].map((column) => (
                <th key={column} className="p-3 text-left font-semibold">
                  {column}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7} className="p-8 text-center">
                  Cargando operaciones...
                </td>
              </tr>
            ) : rows.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="p-10 text-center text-muted-foreground"
                >
                  Todavía no existen operaciones registradas.
                </td>
              </tr>
            ) : (
              rows.map((row) => {
                const commerce =
                  row.type === "motorcycle_sale" ||
                  row.type === "motorcycle_rental";

                const isCompleted = row.status === "completed";

                return (
                  <tr key={row.id} className="border-t align-middle">
                    <td className="p-3">
                      <button
                        type="button"
                        className="font-semibold text-primary underline-offset-4 transition hover:underline"
                        onClick={() => void openOperationDetail(row.id)}
                      >
                        {row.code}
                      </button>
                    </td>

                    <td className="p-3">
                      {operationTypeLabels[row.type] || row.type}
                    </td>

                    <td className="p-3">
                      <span className="font-medium">{row.customer_name}</span>

                      <small className="block text-muted-foreground">
                        {row.customer_email}
                      </small>
                    </td>

                    <td className="p-3 font-medium">
                      {formatMoney(row.total)}
                    </td>

                    <td className="p-3">
                      <Badge variant="outline">
                        {paymentStatus[row.payment_status] ||
                          row.payment_status}
                      </Badge>
                    </td>

                    <td className="p-3">
                      {commerce
                        ? fulfillmentLabels[
                            row.fulfillment_status || "pending"
                          ] ||
                          row.fulfillment_status ||
                          "Pendiente"
                        : operationStatus[row.status] || row.status}
                    </td>

                    <td className="p-3">
                      <div className="flex flex-wrap gap-2">
                        {commerce &&
                          row.payment_status === "paid" &&
                          !isCompleted && (
                            <>
                              {row.fulfillment_status !== "preparing" && (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() =>
                                    void setFulfillment(
                                      row.id,
                                      "preparing",
                                    )
                                  }
                                >
                                  Preparando
                                </Button>
                              )}

                              {row.type === "motorcycle_sale" &&
                                row.fulfillment_status !== "in_transit" && (
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() =>
                                      void setFulfillment(
                                        row.id,
                                        "in_transit",
                                      )
                                    }
                                  >
                                    En camino
                                  </Button>
                                )}

                              {row.type === "motorcycle_rental" &&
                                row.fulfillment_status !== "ready" && (
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() =>
                                      void setFulfillment(row.id, "ready")
                                    }
                                  >
                                    Lista para entrega
                                  </Button>
                                )}

                              <Button
                                size="sm"
                                variant="hero"
                                onClick={() =>
                                  void setFulfillment(
                                    row.id,
                                    "delivered",
                                    true,
                                  )
                                }
                              >
                                Entregado
                              </Button>
                            </>
                          )}

                        {(row.type === "class_booking" ||
                          row.type === "experience_booking") &&
                          row.payment_status === "paid" &&
                          !isCompleted && (
                            <Button
                              size="sm"
                              onClick={() =>
                                void setFulfillment(
                                  row.id,
                                  row.fulfillment_status || "pending",
                                  true,
                                )
                              }
                            >
                              Completar
                            </Button>
                          )}

                        {isCompleted && (
                          <span className="inline-flex items-center gap-1 text-muted-foreground">
                            <CheckCircle2 className="h-4 w-4" />
                            Finalizada
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <Dialog open={detailOpen} onOpenChange={setDetailOpen}>
        <DialogContent className="max-h-[92dvh] w-[calc(100vw-1.5rem)] max-w-5xl overflow-y-auto p-4 sm:p-6">
          {detailLoading ? (
            <div className="flex min-h-72 items-center justify-center">
              <p className="text-muted-foreground">
                Cargando detalle de la operación...
              </p>
            </div>
          ) : selectedOperation ? (
            <>
              <DialogHeader>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge>
                    {operationTypeLabels[selectedOperation.type] ||
                      selectedOperation.type}
                  </Badge>

                  <Badge variant="outline">
                    {paymentStatus[selectedOperation.payment_status] ||
                      selectedOperation.payment_status}
                  </Badge>

                  <Badge variant="outline">
                    {isCommerceOperation
                      ? fulfillmentLabels[
                          selectedOperation.fulfillment_status || "pending"
                        ] ||
                        selectedOperation.fulfillment_status ||
                        "Pendiente"
                      : operationStatus[selectedOperation.status] ||
                        selectedOperation.status}
                  </Badge>
                </div>

                <DialogTitle className="text-2xl md:text-3xl">
                  Operación {selectedOperation.code}
                </DialogTitle>

                <DialogDescription>
                  Registrada el{" "}
                  {formatDateTime(selectedOperation.created_at)}
                </DialogDescription>
              </DialogHeader>

              <div className="grid gap-6 lg:grid-cols-[360px_minmax(0,1fr)]">
                <div>
                  <div className="overflow-hidden rounded-2xl border bg-muted">
                    {relatedImage ? (
                      <img
                        src={relatedImage}
                        alt={relatedTitle || "Detalle de operación"}
                        className="aspect-[4/3] w-full object-cover"
                      />
                    ) : (
                      <div className="flex aspect-[4/3] items-center justify-center text-muted-foreground">
                        <Package className="mr-2 h-5 w-5" />
                        Sin imagen disponible
                      </div>
                    )}
                  </div>

                  <div className="mt-4 rounded-2xl border p-5">
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">
                      Producto o servicio
                    </p>

                    <h3 className="mt-1 text-xl font-bold">
                      {relatedTitle || "Información no disponible"}
                    </h3>

                    <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                      {relatedDescription || "Sin descripción registrada."}
                    </p>
                  </div>
                </div>

                <div className="space-y-7">
                  <section>
                    <h3 className="mb-3 text-lg font-semibold">
                      Datos del cliente
                    </h3>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <InfoItem
                        icon={User}
                        label="Nombre completo"
                        value={selectedOperation.customer_name}
                      />

                      <InfoItem
                        icon={FileText}
                        label="Documento"
                        value={selectedOperation.customer_document}
                      />

                      <InfoItem
                        icon={Mail}
                        label="Correo electrónico"
                        value={selectedOperation.customer_email}
                      />

                      <InfoItem
                        icon={Phone}
                        label="Celular"
                        value={selectedOperation.customer_phone}
                      />
                    </div>
                  </section>

                  <section>
                    <h3 className="mb-3 text-lg font-semibold">
                      Información de la operación
                    </h3>

                    <div className="grid gap-3 sm:grid-cols-2">
                      {selectedOperation.type === "class_booking" && (
                        <>
                          <InfoItem
                            icon={CalendarDays}
                            label="Fecha y hora de la clase"
                            value={formatDateTime(
                              selectedOperation.scheduled_at,
                            )}
                          />

                          <InfoItem
                            icon={Users}
                            label="Participantes"
                            value={selectedOperation.participants || 1}
                          />

                          <InfoItem
                            icon={User}
                            label="Nivel del participante"
                            value={selectedOperation.experience_level}
                          />

                          <InfoItem
                            icon={Phone}
                            label="Contacto de emergencia"
                            value={selectedOperation.emergency_contact}
                          />

                          <InfoItem
                            icon={Clock3}
                            label="Duración"
                            value={formatDuration(
                              selectedOperation.class?.duration_minutes,
                            )}
                          />

                          <InfoItem
                            icon={MapPin}
                            label="Modalidad"
                            value={selectedOperation.class?.modality}
                          />

                          <InfoItem
                            icon={FileText}
                            label="Nivel de la clase"
                            value={selectedOperation.class?.level}
                          />

                          <InfoItem
                            icon={Users}
                            label="Capacidad total"
                            value={selectedOperation.class?.capacity}
                          />
                        </>
                      )}

                      {selectedOperation.type === "experience_booking" && (
                        <>
                          <InfoItem
                            icon={CalendarDays}
                            label="Inicio de la experiencia"
                            value={formatDateTime(
                              selectedOperation.starts_at ||
                                selectedOperation.experience?.starts_at,
                            )}
                          />

                          <InfoItem
                            icon={CalendarDays}
                            label="Fin de la experiencia"
                            value={formatDateTime(
                              selectedOperation.ends_at ||
                                selectedOperation.experience?.ends_at,
                            )}
                          />

                          <InfoItem
                            icon={Users}
                            label="Participantes"
                            value={selectedOperation.participants || 1}
                          />

                          <InfoItem
                            icon={MapPin}
                            label="Lugar"
                            value={selectedOperation.experience?.location}
                          />

                          <InfoItem
                            icon={Users}
                            label="Capacidad total"
                            value={selectedOperation.experience?.capacity}
                          />

                          <InfoItem
                            icon={CreditCard}
                            label="Precio por participante"
                            value={formatMoney(
                              selectedOperation.experience?.price,
                            )}
                          />
                        </>
                      )}

                      {selectedOperation.type === "motorcycle_sale" && (
                        <>
                          <InfoItem
                            icon={Bike}
                            label="Motocicleta"
                            value={relatedTitle}
                          />

                          <InfoItem
                            icon={Package}
                            label="Cantidad"
                            value={selectedOperation.quantity || 1}
                          />

                          <InfoItem
                            icon={CalendarDays}
                            label="Año"
                            value={selectedOperation.motorcycle?.year}
                          />

                          <InfoItem
                            icon={Bike}
                            label="Cilindrada"
                            value={
                              selectedOperation.motorcycle?.displacement_cc
                                ? `${selectedOperation.motorcycle.displacement_cc} cc`
                                : null
                            }
                          />

                          <InfoItem
                            icon={CreditCard}
                            label="Precio unitario"
                            value={formatMoney(
                              selectedOperation.motorcycle?.sale_price,
                            )}
                          />

                          <InfoItem
                            icon={Package}
                            label="Stock actual"
                            value={selectedOperation.motorcycle?.stock}
                          />
                        </>
                      )}

                      {selectedOperation.type === "motorcycle_rental" && (
                        <>
                          <InfoItem
                            icon={Bike}
                            label="Motocicleta"
                            value={relatedTitle}
                          />

                          <InfoItem
                            icon={Package}
                            label="Cantidad de motos"
                            value={selectedOperation.quantity || 1}
                          />

                          <InfoItem
                            icon={CalendarDays}
                            label="Inicio de la renta"
                            value={formatDateTime(
                              selectedOperation.starts_at,
                            )}
                          />

                          <InfoItem
                            icon={CalendarDays}
                            label="Fin de la renta"
                            value={formatDateTime(selectedOperation.ends_at)}
                          />

                          <InfoItem
                            icon={Clock3}
                            label="Días de renta"
                            value={getMetadataValue(
                              selectedOperation.metadata,
                              "days",
                            )}
                          />

                          <InfoItem
                            icon={CreditCard}
                            label="Precio diario"
                            value={formatMoney(
                              selectedOperation.motorcycle
                                ?.rental_daily_price,
                            )}
                          />

                          <InfoItem
                            icon={CreditCard}
                            label="Depósito de seguridad"
                            value={formatMoney(
                              selectedOperation.motorcycle?.security_deposit,
                            )}
                          />

                          <InfoItem
                            icon={Bike}
                            label="Cilindrada"
                            value={
                              selectedOperation.motorcycle?.displacement_cc
                                ? `${selectedOperation.motorcycle.displacement_cc} cc`
                                : null
                            }
                          />
                        </>
                      )}
                    </div>
                  </section>

                  <section>
                    <h3 className="mb-3 text-lg font-semibold">
                      Información del pago
                    </h3>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <InfoItem
                        icon={CreditCard}
                        label="Total pagado"
                        value={formatMoney(selectedOperation.total)}
                      />

                      <InfoItem
                        icon={CreditCard}
                        label="Estado del pago"
                        value={
                          paymentStatus[selectedOperation.payment_status] ||
                          selectedOperation.payment_status
                        }
                      />

                      <InfoItem
                        icon={CreditCard}
                        label="Proveedor"
                        value={selectedPayment?.provider?.toUpperCase()}
                      />

                      <InfoItem
                        icon={CreditCard}
                        label="Marca de tarjeta"
                        value={selectedPayment?.card_brand}
                      />

                      <InfoItem
                        icon={FileText}
                        label="Cargo Culqi"
                        value={selectedPayment?.provider_charge_id}
                      />

                      <InfoItem
                        icon={CalendarDays}
                        label="Fecha de pago"
                        value={formatDateTime(selectedPayment?.paid_at)}
                      />

                      <InfoItem
                        icon={CreditCard}
                        label="Moneda"
                        value={selectedPayment?.currency || "PEN"}
                      />

                      <InfoItem
                        icon={CreditCard}
                        label="Cuotas"
                        value={
                          selectedPayment?.installments &&
                          selectedPayment.installments > 0
                            ? selectedPayment.installments
                            : "Sin cuotas"
                        }
                      />
                    </div>
                  </section>

                  {selectedOperation.notes && (
                    <section>
                      <h3 className="mb-3 text-lg font-semibold">
                        Observaciones
                      </h3>

                      <div className="whitespace-pre-line rounded-xl border bg-muted/30 p-4">
                        {selectedOperation.notes}
                      </div>
                    </section>
                  )}

                  <section>
                    <h3 className="mb-3 flex items-center gap-2 text-lg font-semibold">
                      <History className="h-5 w-5 text-primary" />
                      Historial de estados
                    </h3>

                    {selectedOperation.history.length === 0 ? (
                      <div className="rounded-xl border p-4 text-sm text-muted-foreground">
                        No existe historial registrado para esta operación.
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {selectedOperation.history.map((item) => (
                          <div
                            key={item.id}
                            className="relative rounded-xl border p-4 pl-10"
                          >
                            <span className="absolute left-4 top-5 h-3 w-3 rounded-full bg-primary" />

                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <p className="font-medium">
                                {item.previous_status
                                  ? `${
                                      operationStatus[item.previous_status] ||
                                      item.previous_status
                                    } → `
                                  : ""}
                                {operationStatus[item.new_status] ||
                                  item.new_status}
                              </p>

                              <span className="text-xs text-muted-foreground">
                                {formatDateTime(item.created_at)}
                              </span>
                            </div>

                            {item.note && (
                              <p className="mt-1 text-sm text-muted-foreground">
                                {item.note}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </section>

                  {selectedOperation.status !== "completed" && (
                    <section className="flex flex-wrap justify-end gap-2 border-t pt-5">
                      {(selectedOperation.type === "class_booking" ||
                        selectedOperation.type === "experience_booking") &&
                        selectedOperation.payment_status === "paid" && (
                          <Button
                            onClick={() =>
                              void setFulfillment(
                                selectedOperation.id,
                                selectedOperation.fulfillment_status ||
                                  "pending",
                                true,
                              )
                            }
                          >
                            Completar operación
                          </Button>
                        )}

                      {isCommerceOperation && (
                        <>
                          {selectedOperation.fulfillment_status !==
                            "preparing" && (
                            <Button
                              variant="outline"
                              onClick={() =>
                                void setFulfillment(
                                  selectedOperation.id,
                                  "preparing",
                                )
                              }
                            >
                              Preparando
                            </Button>
                          )}

                          {selectedOperation.type === "motorcycle_sale" &&
                            selectedOperation.fulfillment_status !==
                              "in_transit" && (
                              <Button
                                variant="outline"
                                onClick={() =>
                                  void setFulfillment(
                                    selectedOperation.id,
                                    "in_transit",
                                  )
                                }
                              >
                                En camino
                              </Button>
                            )}

                          {selectedOperation.type === "motorcycle_rental" &&
                            selectedOperation.fulfillment_status !==
                              "ready" && (
                              <Button
                                variant="outline"
                                onClick={() =>
                                  void setFulfillment(
                                    selectedOperation.id,
                                    "ready",
                                  )
                                }
                              >
                                Lista para entrega
                              </Button>
                            )}

                          <Button
                            onClick={() =>
                              void setFulfillment(
                                selectedOperation.id,
                                "delivered",
                                true,
                              )
                            }
                          >
                            Marcar entregada
                          </Button>
                        </>
                      )}
                    </section>
                  )}

                  {selectedOperation.status === "completed" && (
                    <div className="flex items-center gap-2 rounded-xl border bg-muted/30 p-4 text-muted-foreground">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                      Esta operación ya está finalizada y no admite más
                      cambios.
                    </div>
                  )}
                </div>
              </div>
            </>
          ) : (
            <div className="flex min-h-72 items-center justify-center">
              <p className="text-muted-foreground">
                No se pudo cargar la operación.
              </p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}