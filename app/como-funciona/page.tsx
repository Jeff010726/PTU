import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Banknote, CircleCheck, ClipboardList, CreditCard, Download, Smartphone } from "lucide-react";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Cómo funciona",
  description: "Conoce el proceso para registrarte, solicitar, recibir y pagar un préstamo PuntoUno.",
};

const process = [
  { number: "01", icon: Download, title: "Descarga la app", text: "Instala PuntoUno desde la tienda oficial y comienza el registro con tu número celular." },
  { number: "02", icon: ClipboardList, title: "Completa tus datos", text: "Captura la información solicitada y ten a la mano tu INE y datos bancarios." },
  { number: "03", icon: CreditCard, title: "Elige monto y plazo", text: "Revisa las opciones disponibles, así como intereses, IVA, fechas y total a pagar." },
  { number: "04", icon: BadgeCheck, title: "Espera la evaluación", text: "Validamos la información. Enviar una solicitud no garantiza su aprobación." },
  { number: "05", icon: Banknote, title: "Recibe el depósito", text: "Si se aprueba, los fondos se transfieren a la cuenta bancaria registrada." },
  { number: "06", icon: CircleCheck, title: "Paga desde la opción indicada", text: "Sigue las instrucciones dentro de la app y conserva el comprobante de cada pago." },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="Cómo funciona"
        title="Del registro al pago, paso a paso."
        aside={<div className="heroIconPanel"><Smartphone aria-hidden="true" /><strong>Proceso 100% móvil</strong><span>Sin acudir a una sucursal</span></div>}
      >
        <p>Un proceso digital con puntos de revisión claros para que sepas qué ocurre en cada etapa.</p>
      </PageHero>

      <section className="section">
        <div className="container processTimeline">
          {process.map(({ number, icon: Icon, title, text }) => (
            <article className="timelineItem" key={number}>
              <div className="timelineNumber">{number}</div>
              <div className="timelineIcon"><Icon aria-hidden="true" /></div>
              <div><h2>{title}</h2><p>{text}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="section paymentSection">
        <div className="container detailGrid">
          <div className="detailIntro"><span className="eyebrow">Pagos</span><h2>Consulta siempre la app</h2><p>Las opciones habilitadas y sus referencias se muestran en tu cuenta.</p></div>
          <div className="paymentContent">
            <h3>Antes de realizar un pago</h3>
            <ul className="checkList">
              <li><CircleCheck aria-hidden="true" /> Verifica el importe y la fecha correspondiente.</li>
              <li><CircleCheck aria-hidden="true" /> Utiliza únicamente los datos indicados en PuntoUno.</li>
              <li><CircleCheck aria-hidden="true" /> Conserva el comprobante hasta ver el pago reflejado.</li>
              <li><CircleCheck aria-hidden="true" /> Contacta a soporte si encuentras una diferencia.</li>
            </ul>
            <Link className="textLink" href="/ayuda">Consultar ayuda <ArrowRight aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="simpleCta">
        <div className="container simpleCtaInner">
          <div><h2>Empieza desde tu celular</h2><p>Descarga PuntoUno y completa tu registro en pocos minutos.</p></div>
          <Link className="button buttonPrimary" href="/descargar">Ir a descargas <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
      </section>
    </>
  );
}
