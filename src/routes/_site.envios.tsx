import { LegalPage, LegalSection } from "@/components/site/LegalPage";

export default function EnviosPage() {
  return (
    <LegalPage title="Política de envíos y entregas">
      <p>Esta política aplica a la entrega de motocicletas, accesorios u otros productos físicos adquiridos mediante la plataforma.</p>
      <LegalSection title="1. Cobertura">
        <p>La cobertura, modalidad y costo de entrega se informarán antes de confirmar la compra. Algunos productos pueden requerir recojo coordinado, transporte especializado o entrega únicamente en zonas determinadas.</p>
      </LegalSection>
      <LegalSection title="2. Plazos">
        <p>El plazo estimado comienza luego de la aprobación del pago y de la validación de los datos del comprador. Los plazos son referenciales y pueden variar por disponibilidad, ubicación, condiciones de transporte, clima, restricciones de acceso o causas ajenas al negocio.</p>
      </LegalSection>
      <LegalSection title="3. Coordinación">
        <p>El cliente debe registrar un teléfono y dirección correctos, mantener disponibilidad para la coordinación y comunicar restricciones de acceso. En la entrega podrá solicitarse identificación y constancia de recepción.</p>
      </LegalSection>
      <LegalSection title="4. Revisión al recibir">
        <p>El cliente debe revisar el estado general y la correspondencia del producto al momento de la entrega. Cualquier observación visible debe dejarse registrada y comunicarse de inmediato mediante los canales de contacto.</p>
      </LegalSection>
      <LegalSection title="5. Entrega fallida">
        <p>Si la entrega no puede realizarse por datos incorrectos, ausencia del receptor o restricciones no informadas, podrá coordinarse un nuevo intento sujeto a disponibilidad y a los costos adicionales que se comuniquen previamente.</p>
      </LegalSection>
      <LegalSection title="6. Clases y experiencias">
        <p>Las clases y experiencias son servicios presenciales y no están sujetas a envío. La ubicación, fecha, horario y requisitos se mostrarán en la ficha y confirmación de la reserva.</p>
      </LegalSection>
    </LegalPage>
  );
}
