import { LegalPage, LegalSection } from "@/components/site/LegalPage";

export default function CambiosDevolucionesPage() {
  return (
    <LegalPage title="Cambios, devoluciones y reprogramaciones">
      <p>Las solicitudes son evaluadas según la naturaleza del producto o servicio, su estado, la fecha de compra y las condiciones informadas al contratar.</p>
      <LegalSection title="1. Productos físicos">
        <p>El cliente debe comunicar cualquier falta de conformidad, daño, defecto o diferencia respecto de lo ofrecido tan pronto como sea detectado. El producto deberá conservar sus componentes, documentos y accesorios, salvo que ello no sea razonablemente posible por el defecto reportado.</p>
      </LegalSection>
      <LegalSection title="2. Evaluación">
        <p>MotoSchool Perú podrá solicitar fotografías, comprobante, número de operación y una revisión técnica. Dependiendo del caso, corresponderá reparación, cambio, cumplimiento de lo ofrecido o devolución, conforme a la normativa aplicable.</p>
      </LegalSection>
      <LegalSection title="3. Clases y experiencias">
        <p>Las reprogramaciones deben solicitarse con la anticipación indicada en la ficha o confirmación. Están sujetas a disponibilidad. La inasistencia sin aviso previo puede considerarse como servicio utilizado, salvo causa justificada o condición distinta informada al comprar.</p>
      </LegalSection>
      <LegalSection title="4. Cancelaciones por MotoSchool Perú">
        <p>Si una clase o experiencia no puede realizarse por seguridad, clima, indisponibilidad u otra causa atribuible al organizador, se ofrecerá una nueva fecha, crédito o devolución, según corresponda.</p>
      </LegalSection>
      <LegalSection title="5. Reembolsos">
        <p>Cuando proceda un reembolso, se gestionará al mismo medio de pago o por un mecanismo acordado. El tiempo de reflejo puede depender de la entidad financiera o pasarela utilizada.</p>
      </LegalSection>
      <LegalSection title="6. Derechos del consumidor">
        <p>Esta política no restringe las garantías ni los derechos reconocidos por el Código de Protección y Defensa del Consumidor.</p>
      </LegalSection>
    </LegalPage>
  );
}
