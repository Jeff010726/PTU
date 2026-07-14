import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Aviso de privacidad",
  description: "Información sobre el tratamiento y protección de datos personales en PuntoUno.",
};

export default function PrivacyPage() {
  return (
    <LegalPage eyebrow="Información legal" title="Aviso de privacidad" intro="Cómo recopilamos, utilizamos, protegemos y, cuando corresponde, compartimos tus datos personales.">
      <h2>1. Responsable del tratamiento</h2>
      <p>La entidad jurídica responsable de PuntoUno deberá identificarse aquí con su razón social completa y datos de contacto. El domicilio de referencia del servicio es {siteConfig.address}.</p>

      <h2>2. Datos que podemos tratar</h2>
      <p>Podemos solicitar datos de identificación, contacto, información bancaria, información del dispositivo, documentos de identidad, datos sobre la solicitud y datos necesarios para prevenir fraude y atender el servicio.</p>

      <h2>3. Finalidades principales</h2>
      <ul>
        <li>Crear y administrar tu cuenta.</li>
        <li>Verificar identidad y validar la información proporcionada.</li>
        <li>Evaluar solicitudes y, cuando corresponda, operar el préstamo.</li>
        <li>Procesar depósitos, pagos, aclaraciones y atención al cliente.</li>
        <li>Prevenir fraude, abuso, suplantación y riesgos de seguridad.</li>
        <li>Cumplir obligaciones legales y contractuales aplicables.</li>
      </ul>

      <h2>4. Transferencias y encargados</h2>
      <p>No vendemos tus datos personales. Podemos compartir información con proveedores que apoyan la validación, infraestructura, prevención de fraude, pagos, soporte u otras funciones necesarias, bajo obligaciones de confidencialidad, así como cuando exista autorización o mandato legal.</p>

      <h2>5. Medidas de seguridad</h2>
      <p>Aplicamos medidas administrativas, técnicas y físicas razonables para proteger los datos contra pérdida, acceso no autorizado, alteración o divulgación indebida. Ningún sistema puede garantizar seguridad absoluta.</p>

      <h2>6. Derechos ARCO</h2>
      <p>Puedes solicitar acceso, rectificación, cancelación u oposición al tratamiento de tus datos, así como revocar el consentimiento cuando resulte procedente. El correo y procedimiento definitivo para ejercer estos derechos deberán incorporarse antes de publicar.</p>

      <h2>7. Cambios al aviso</h2>
      <p>Los cambios relevantes se comunicarán mediante este sitio o la app. Consulta periódicamente la versión vigente.</p>
    </LegalPage>
  );
}
