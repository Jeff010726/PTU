import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Costos y comisiones",
  description: "Rangos de tasas, IVA, plazos y ejemplo representativo de PuntoUno.",
};

export default function CostsPage() {
  return (
    <LegalPage eyebrow="Transparencia" title="Costos y comisiones" intro="Rangos generales y un ejemplo para comprender el costo del préstamo PuntoUno.">
      <h2>Condiciones generales</h2>
      <div className="legalDataTable">
        <div><span>Monto</span><strong>Hasta $40,000 MXN</strong></div>
        <div><span>Plazo</span><strong>91 a 360 días</strong></div>
        <div><span>Tasa diaria</span><strong>Desde 0.09%</strong></div>
        <div><span>Tasa anual (APR)</span><strong>32% a 371%</strong></div>
        <div><span>IVA</span><strong>16% sobre intereses</strong></div>
        <div><span>Comisión de apertura</span><strong>$0</strong></div>
      </div>

      <h2>Ejemplo representativo</h2>
      <p>Para un préstamo de $5,000 MXN a 120 días, con tasa diaria de 0.09%:</p>
      <ul>
        <li>Monto recibido: $5,000 MXN.</li>
        <li>Interés total: $540 MXN.</li>
        <li>IVA: $86 MXN.</li>
        <li>Total a pagar: $5,626 MXN.</li>
      </ul>

      <h2>Información importante</h2>
      <p>La tasa y las condiciones específicas dependen del monto, plazo y resultado de la evaluación. Los rangos de esta página no constituyen una oferta individual. Revisa en la app el desglose completo antes de aceptar.</p>
    </LegalPage>
  );
}
