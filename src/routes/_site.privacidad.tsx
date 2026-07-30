import { LegalPage, LegalSection } from "@/components/site/LegalPage";

export default function PrivacidadPage() {
  return (
    <LegalPage title="Política de privacidad">
      <p>Esta política explica cómo MotoSchool Perú recopila, utiliza y protege los datos personales de usuarios, clientes y visitantes.</p>
      <LegalSection title="1. Responsable del tratamiento">
        <p>El responsable es <strong>[RAZÓN SOCIAL]</strong>, RUC <strong>[RUC]</strong>, con domicilio en <strong>[DOMICILIO FISCAL]</strong> y correo de privacidad <strong>[CORREO DE PRIVACIDAD]</strong>.</p>
      </LegalSection>
      <LegalSection title="2. Datos que recopilamos">
        <p>Podemos recopilar nombres, apellidos, documento de identidad, correo, teléfono, dirección, datos de cuenta, información de compras o reservas, comunicaciones y datos técnicos básicos de navegación.</p>
      </LegalSection>
      <LegalSection title="3. Finalidades">
        <p>Los datos se utilizan para crear y administrar cuentas, procesar pagos, confirmar compras y reservas, coordinar entregas o servicios, brindar soporte, prevenir fraude, atender reclamos y cumplir obligaciones legales.</p>
      </LegalSection>
      <LegalSection title="4. Base y consentimiento">
        <p>El tratamiento se realiza para ejecutar la relación contractual, cumplir obligaciones legales y, cuando corresponda, con el consentimiento del titular. El envío de publicidad requiere autorización y puede ser revocado.</p>
      </LegalSection>
      <LegalSection title="5. Proveedores y transferencias">
        <p>La información puede ser tratada por proveedores tecnológicos indispensables, como alojamiento, base de datos, autenticación, correo y pasarela de pago. Estos proveedores solo deben usarla para prestar sus servicios y aplicar medidas de seguridad apropiadas.</p>
      </LegalSection>
      <LegalSection title="6. Conservación y seguridad">
        <p>Los datos se conservarán durante el tiempo necesario para cumplir las finalidades informadas y las obligaciones legales. Se aplican medidas técnicas y organizativas razonables; sin embargo, ningún sistema es completamente infalible.</p>
      </LegalSection>
      <LegalSection title="7. Derechos del titular">
        <p>El titular puede solicitar acceso, rectificación, cancelación u oposición, así como revocar su consentimiento cuando corresponda, escribiendo al correo de privacidad e identificándose adecuadamente.</p>
      </LegalSection>
      <LegalSection title="8. Cookies y tecnologías similares">
        <p>El sitio puede utilizar almacenamiento local o cookies necesarias para mantener la sesión, recordar preferencias, proteger la plataforma y medir su funcionamiento. Las herramientas no esenciales deberán implementarse con la información y consentimiento que corresponda.</p>
      </LegalSection>
      <LegalSection title="9. Cambios a esta política">
        <p>La política puede actualizarse para reflejar cambios operativos o normativos. La versión vigente será publicada en esta página con su fecha de actualización.</p>
      </LegalSection>
    </LegalPage>
  );
}
