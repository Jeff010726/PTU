import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Términos y condiciones",
  description: "Condiciones generales de uso del sitio y la aplicación PuntoUno.",
};

export default function TermsPage() {
  return (
    <LegalPage eyebrow="Información legal" title="Términos y condiciones" intro="Reglas generales para acceder al sitio, registrarte y utilizar los servicios digitales de PuntoUno.">
      <h2>1. Aceptación</h2>
      <p>Al utilizar el sitio o la aplicación aceptas estos términos y los documentos que correspondan al producto. Si no estás de acuerdo, no continúes con el uso del servicio.</p>

      <h2>2. Requisitos de uso</h2>
      <p>Debes ser mayor de 18 años, proporcionar información verdadera y mantener actualizados tus datos. Para solicitar un préstamo se requiere ciudadanía mexicana, INE vigente y una cuenta bancaria mexicana a tu nombre.</p>

      <h2>3. Solicitud y evaluación</h2>
      <p>El registro o envío de una solicitud no garantiza aprobación. PuntoUno puede validar información, solicitar documentación adicional y determinar el monto y plazo disponibles conforme a sus criterios de evaluación.</p>

      <h2>4. Información del préstamo</h2>
      <p>Antes de aceptar se mostrarán las condiciones aplicables, incluyendo monto, plazo, tasa, intereses, IVA, calendario y total a pagar. Es tu responsabilidad revisar esta información y conservar una copia de los documentos aceptados.</p>

      <h2>5. Cuenta y seguridad</h2>
      <p>Eres responsable de proteger tus credenciales y de informar cualquier uso no autorizado. No compartas códigos de verificación ni permitas que terceros operen tu cuenta.</p>

      <h2>6. Pagos</h2>
      <p>Los pagos deberán realizarse mediante los métodos y referencias indicados dentro de la app. Conserva los comprobantes y reporta cualquier diferencia por los canales oficiales.</p>

      <h2>7. Uso prohibido</h2>
      <p>No puedes utilizar el servicio para suplantar identidad, proporcionar documentación falsa, vulnerar sistemas, distribuir software malicioso o realizar actividades contrarias a la ley.</p>

      <h2>8. Modificaciones</h2>
      <p>Los términos pueden actualizarse por cambios operativos o legales. La versión vigente estará disponible en este sitio y, cuando corresponda, se notificará por la app.</p>
    </LegalPage>
  );
}
