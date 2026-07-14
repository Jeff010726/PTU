import type { Metadata } from "next";
import Link from "next/link";
import { ResourceArticle } from "@/components/resource-article";

export const metadata: Metadata = { title: "Cómo identificar una app de préstamo falsa" };

export default function FraudGuidePage() {
  return (
    <ResourceArticle category="Seguridad" title="Cómo identificar una app de préstamo falsa o un intento de fraude" intro="Los fraudes suelen usar urgencia, promesas de aprobación y solicitudes de pago anticipado para evitar que verifiques la información." readTime="7 min">
      <h2>Señales de alerta</h2>
      <ul><li>Te garantizan aprobación sin evaluación.</li><li>Piden un depósito para liberar, activar o asegurar el préstamo.</li><li>Solicitan contraseñas, NIP o códigos de verificación.</li><li>Envían archivos APK o enlaces fuera de la tienda oficial.</li><li>Presionan para pagar a una cuenta personal o diferente cada vez.</li><li>No publican domicilio, términos, privacidad ni costos.</li></ul>

      <h2>Antes de instalar una app</h2>
      <p>Accede desde el sitio oficial, revisa el desarrollador, las políticas y los permisos. Una aplicación de préstamo no debería pedir acceso ilimitado a información que no necesita para prestar el servicio.</p>

      <h2>Si recibes un mensaje sospechoso</h2>
      <ol><li>No abras enlaces ni descargues archivos.</li><li>No compartas documentos o códigos.</li><li>Captura la pantalla y guarda el número.</li><li>Contacta al proveedor mediante el teléfono publicado en su sitio oficial.</li><li>Si ya transferiste dinero, comunícate de inmediato con tu banco.</li></ol>

      <h2>Canales oficiales de PuntoUno</h2>
      <p>Verifica el teléfono, horario y domicilio en la página de contacto. PuntoUno no cobra por descargar o activar la aplicación.</p>
      <p><Link className="textLink" href="/seguridad">Ver seguridad y prevención de fraude</Link></p>
    </ResourceArticle>
  );
}
