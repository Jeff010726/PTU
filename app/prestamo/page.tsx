import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarRange, CircleDollarSign, FileText, ReceiptText } from "lucide-react";
import { LoanCalculator } from "@/components/loan-calculator";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Préstamo personal",
  description: "Conoce los montos, plazos, tasas, IVA y requisitos del préstamo personal PuntoUno.",
};

export default function LoanPage() {
  return (
    <>
      <PageHero
        eyebrow="Préstamo PuntoUno"
        title="Información completa antes de aceptar."
        aside={
          <div className="metricStack">
            <div><span>Monto</span><strong>Hasta $40,000 MXN</strong></div>
            <div><span>Plazo</span><strong>91 a 360 días</strong></div>
            <div><span>Comisión de apertura</span><strong>$0</strong></div>
          </div>
        }
      >
        <p>Consulta los componentes del préstamo y revisa un ejemplo de costo antes de iniciar tu solicitud en la app.</p>
      </PageHero>

      <section className="section">
        <div className="container detailGrid">
          <div className="detailIntro">
            <span className="eyebrow">Características</span>
            <h2>Un producto directo</h2>
            <p>El monto y las condiciones finales dependen de la evaluación de cada solicitud.</p>
          </div>
          <div className="featureRows">
            <article><CircleDollarSign aria-hidden="true" /><div><h3>Monto flexible</h3><p>Selecciona en la app el monto disponible que se ajuste a tu necesidad, hasta $40,000 MXN.</p></div></article>
            <article><CalendarRange aria-hidden="true" /><div><h3>Plazo definido</h3><p>Elige entre 91 y 360 días según las opciones habilitadas para tu solicitud.</p></div></article>
            <article><ReceiptText aria-hidden="true" /><div><h3>Desglose visible</h3><p>Revisa intereses, IVA y total a pagar antes de confirmar.</p></div></article>
            <article><FileText aria-hidden="true" /><div><h3>Seguimiento digital</h3><p>Consulta información y sigue las instrucciones de pago dentro de la app.</p></div></article>
          </div>
        </div>
      </section>

      <section className="section ratesSection">
        <div className="container ratesGrid">
          <div>
            <span className="eyebrow">Tasas y costos</span>
            <h2>Lo que debes considerar</h2>
            <p>Los valores mostrados son rangos informativos. Tu oferta individual se presenta antes de contratar.</p>
          </div>
          <div className="infoTable" role="table" aria-label="Tasas y costos del préstamo">
            <div role="row"><span role="cell">Tasa de interés diaria</span><strong role="cell">Desde 0.09%</strong></div>
            <div role="row"><span role="cell">Tasa anual (APR)</span><strong role="cell">32%–371%</strong></div>
            <div role="row"><span role="cell">IVA</span><strong role="cell">16% sobre intereses</strong></div>
            <div role="row"><span role="cell">Comisión por apertura</span><strong role="cell">$0</strong></div>
          </div>
        </div>
      </section>

      <section className="section calculatorSection">
        <div className="container">
          <div className="sectionHeading splitHeading">
            <div><span className="eyebrow">Simulación informativa</span><h2>Revisa un escenario</h2></div>
            <p>El cálculo usa interés simple y la tasa diaria mínima indicada. No constituye una oferta ni garantiza aprobación.</p>
          </div>
          <LoanCalculator />
        </div>
      </section>

      <section className="section">
        <div className="container exampleGrid">
          <div>
            <span className="eyebrow">Ejemplo representativo</span>
            <h2>$5,000 a 120 días</h2>
            <p>Con tasa diaria de 0.09%, sin comisión de apertura.</p>
          </div>
          <dl className="exampleBreakdown">
            <div><dt>Monto recibido</dt><dd>$5,000</dd></div>
            <div><dt>Interés total</dt><dd>$540</dd></div>
            <div><dt>IVA</dt><dd>$86</dd></div>
            <div className="exampleTotal"><dt>Total a pagar</dt><dd>$5,626</dd></div>
          </dl>
        </div>
        <div className="container legalNote">
          El costo específico puede variar según el monto, el plazo y el resultado de la evaluación. Revisa la carátula y el contrato antes de aceptar.
        </div>
      </section>

      <section className="simpleCta">
        <div className="container simpleCtaInner">
          <div><h2>Revisa tus opciones en la app</h2><p>Completa la solicitud y conoce las condiciones disponibles para ti.</p></div>
          <Link className="button buttonPrimary" href="/descargar">Descargar PuntoUno <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
      </section>
    </>
  );
}
