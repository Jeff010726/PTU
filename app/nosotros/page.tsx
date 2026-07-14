import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, CircleDollarSign, Headphones, Scale, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { assetPath } from "@/lib/paths";

export const metadata: Metadata = {
  title: "Nosotros",
  description: "Conoce el propósito, los principios de servicio y los canales oficiales de PuntoUno en México.",
};

const principles = [
  { icon: CircleDollarSign, title: "Costo visible", text: "Explicamos los componentes del préstamo antes de aceptar." },
  { icon: Scale, title: "Comunicación responsable", text: "No prometemos aprobación ni presentamos el crédito como dinero sin consecuencias." },
  { icon: ShieldCheck, title: "Privacidad", text: "Limitamos el uso de datos a las finalidades informadas y necesarias para operar el servicio." },
  { icon: Headphones, title: "Atención verificable", text: "Publicamos canales, horarios y domicilio para consultas y aclaraciones." },
];

export default function AboutPage() {
  return (
    <>
      <section className="aboutHero">
        <div className="aboutHeroImage"><Image src={assetPath("/images/people-at-table.jpg")} alt="Personas colaborando alrededor de una mesa" fill priority sizes="(max-width: 820px) 100vw, 50vw" /></div>
        <div className="aboutHeroCopy"><span className="eyebrow">Nosotros</span><h1>Un servicio digital debe ser fácil de usar y fácil de entender.</h1><p>PuntoUno ofrece una experiencia móvil para solicitar un préstamo personal, revisar sus condiciones y darle seguimiento desde México.</p></div>
      </section>

      <section className="trustSection">
        <div className="container purposeGrid">
          <div><span className="eyebrow">Nuestro propósito</span><h2>Dar claridad en un momento que suele venir con presión.</h2></div>
          <div><p>Cuando aparece un gasto inesperado, la velocidad importa, pero la información también. Nuestro propósito es que cada persona pueda ver el costo, el plazo y la obligación completa antes de decidir.</p><p>No buscamos sustituir un presupuesto ni presentar el crédito como solución para todo. Diseñamos una herramienta concreta para necesidades concretas.</p></div>
        </div>
      </section>

      <section className="principlesSection">
        <div className="container"><span className="eyebrow eyebrowLight">Principios de servicio</span><h2>Lo que guía la experiencia PuntoUno.</h2></div>
        <div className="container principlesGrid">
          {principles.map(({ icon: Icon, title, text }) => <article key={title}><Icon aria-hidden="true" /><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </section>

      <section className="trustSection">
        <div className="container aboutTruthGrid">
          <div><span className="eyebrow">Qué es PuntoUno</span><h2>Una plataforma de solicitud y gestión de préstamos personales.</h2><p>El servicio se realiza desde la app y las solicitudes están sujetas a evaluación.</p></div>
          <div className="truthList">
            <div><BadgeCheck aria-hidden="true" /><span><strong>Sí hacemos</strong> Mostrar condiciones y costos aplicables antes de aceptar.</span></div>
            <div><BadgeCheck aria-hidden="true" /><span><strong>Sí hacemos</strong> Proporcionar canales oficiales para orientación y aclaraciones.</span></div>
            <div><Scale aria-hidden="true" /><span><strong>No hacemos</strong> Garantizar aprobación, monto o tiempo exacto de depósito.</span></div>
            <div><Scale aria-hidden="true" /><span><strong>No hacemos</strong> Solicitar pagos por adelantado para descargar o activar la app.</span></div>
          </div>
        </div>
      </section>

      <section className="aboutContactSection">
        <div className="container aboutContactGrid">
          <div><span className="eyebrow eyebrowLight">Operación en México</span><h2>Información de contacto publicada.</h2></div>
          <dl>
            <div><dt>Teléfono</dt><dd><a href={siteConfig.phoneHref}>{siteConfig.phoneDisplay}</a></dd></div>
            <div><dt>Horario</dt><dd>{siteConfig.serviceHours}</dd></div>
            <div><dt>Domicilio</dt><dd>{siteConfig.address}</dd></div>
          </dl>
          <Link className="button officialButton" href="/contacto">Contactar a PuntoUno <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="publicationNoticeSection"><div className="container"><strong>Dato necesario antes de publicación</strong><p>La razón social responsable, correo oficial y registros aplicables deben incorporarse cuando sean proporcionados por el equipo legal.</p></div></section>
    </>
  );
}
