import type { Metadata } from "next";
import Link from "next/link";
import { ResourceArticle } from "@/components/resource-article";

export const metadata: Metadata = { title: "Qué revisar antes de aceptar un préstamo digital" };

export default function ChooseLoanGuidePage() {
  return (
    <ResourceArticle category="Decisiones financieras" title="Qué revisar antes de aceptar un préstamo digital" intro="La rapidez no debería impedirte revisar si el monto, el plazo y el pago caben realmente en tu presupuesto." readTime="5 min">
      <h2>1. Define para qué necesitas el dinero</h2>
      <p>Un objetivo concreto facilita calcular el monto mínimo necesario. Pedir más de lo que necesitas aumenta los intereses y el total a pagar.</p>

      <h2>2. Calcula tu margen mensual</h2>
      <p>Resta de tus ingresos los gastos esenciales y otras deudas. No uses todo el saldo restante: conserva un margen para transporte, comida, salud y nuevos imprevistos.</p>

      <h2>3. Compara el total a pagar</h2>
      <p>Dos préstamos con el mismo monto pueden tener plazos y costos muy diferentes. Compara el total, las fechas y las consecuencias de un pago tardío.</p>

      <h2>4. Verifica a quién estás contratando</h2>
      <p>Busca razón social, domicilio, teléfono, aviso de privacidad, términos y costos. Evita aplicaciones que solo publican un chat o que cambian de cuenta para recibir pagos.</p>

      <h2>5. Lee antes de confirmar</h2>
      <p>Guarda la carátula, el contrato y el calendario de pagos. Si una cifra no coincide con lo mostrado antes, detén el proceso y contacta al proveedor.</p>

      <div className="articleCallout"><strong>Regla práctica</strong><p>Si necesitas otro préstamo para pagar el primero, detente y busca orientación antes de asumir una nueva obligación.</p></div>
      <p><Link className="textLink" href="/prestamo">Revisar las condiciones de PuntoUno</Link></p>
    </ResourceArticle>
  );
}
