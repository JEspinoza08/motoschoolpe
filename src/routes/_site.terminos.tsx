import { LegalPage, LegalSection } from "@/components/site/LegalPage";

export default function TerminosPage() {
  return (
    <LegalPage title="Términos y condiciones">
      <p>
        Estos términos regulan el acceso y uso de la plataforma de MotoSchool Perú, así como la compra de motocicletas, reserva de clases, entrenamientos y experiencias publicadas en el sitio.
      </p>
      <LegalSection title="1. Identificación del proveedor">
        <p>
          La plataforma es operada por <strong>[RAZÓN SOCIAL]</strong>, identificada con RUC <strong>[RUC]</strong>, con domicilio en <strong>[DOMICILIO FISCAL]</strong>. Antes de publicar el sitio, estos datos deben ser reemplazados por la información real del negocio.
        </p>
      </LegalSection>
      <LegalSection title="2. Uso de la plataforma">
        <p>El usuario se compromete a proporcionar información verdadera, actual y completa. No está permitido utilizar la plataforma con fines fraudulentos, interferir con su funcionamiento ni suplantar la identidad de terceros.</p>
      </LegalSection>
      <LegalSection title="3. Precios y disponibilidad">
        <p>Los precios se muestran en soles e incluyen los tributos aplicables, salvo indicación expresa. La disponibilidad de motos, cupos, fechas y horarios puede variar. Una operación se considera confirmada únicamente cuando el pago haya sido aprobado y el usuario reciba la confirmación correspondiente.</p>
      </LegalSection>
      <LegalSection title="4. Pagos">
        <p>Los pagos se procesan mediante una pasarela externa. MotoSchool Perú no almacena los datos completos de la tarjeta. Si el pago es rechazado o no culmina correctamente, no se generará una compra o reserva confirmada.</p>
      </LegalSection>
      <LegalSection title="5. Clases y experiencias">
        <p>La participación puede estar sujeta a edad mínima, experiencia previa, condiciones físicas, uso obligatorio de implementos de seguridad y aceptación de instrucciones del personal. El usuario debe informar previamente cualquier condición que pueda afectar su participación.</p>
      </LegalSection>
      <LegalSection title="6. Motocicletas y productos">
        <p>Las imágenes son referenciales. Las características, kilometraje, estado, accesorios incluidos, garantía y condiciones de entrega aplicables serán las indicadas en la ficha del producto y en la confirmación de compra.</p>
      </LegalSection>
      <LegalSection title="7. Reprogramaciones y cancelaciones">
        <p>Las solicitudes se evaluarán según el tipo de servicio, la anticipación de la solicitud, disponibilidad y condiciones informadas al momento de la compra. Las reglas detalladas se encuentran en la Política de cambios y devoluciones.</p>
      </LegalSection>
      <LegalSection title="8. Responsabilidad">
        <p>MotoSchool Perú brindará los servicios con diligencia y aplicará medidas razonables de seguridad. El usuario debe cumplir las indicaciones, utilizar el equipamiento requerido y actuar de manera responsable. Nada de lo señalado limita los derechos reconocidos por la legislación peruana de protección al consumidor.</p>
      </LegalSection>
      <LegalSection title="9. Propiedad intelectual">
        <p>Los textos, marcas, logotipos, fotografías, diseños y demás contenidos del sitio pertenecen a sus respectivos titulares y no pueden ser reproducidos o utilizados sin autorización.</p>
      </LegalSection>
      <LegalSection title="10. Contacto y reclamos">
        <p>Para consultas puede utilizarse la sección de contacto. Para registrar formalmente una queja o reclamo, el consumidor puede acceder al Libro de Reclamaciones disponible en el footer.</p>
      </LegalSection>
    </LegalPage>
  );
}
