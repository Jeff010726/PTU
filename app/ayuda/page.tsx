import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock3, FileCheck2, Phone, Receipt, SearchCheck } from "lucide-react";
import { FaqList } from "@/components/faq-list";
import { PageHero } from "@/components/page-hero";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Ayuda y preguntas frecuentes",
  description: "Respuestas sobre solicitudes, costos, pagos y contacto con PuntoUno.",
};

export default function HelpPage() {
  return (
    <>
      <PageHero
        eyebrow="Centro de ayuda"
        title="Respuestas para tomar el siguiente paso."
        aside={<div className="contactAside"><Clock3 aria-hidden="true" /><strong>Atención telefónica</strong><span>{siteConfig.serviceHours}</span><a href={siteConfig.phoneHref}>{siteConfig.phoneDisplay}</a></div>}
      >
        <p>Consulta preguntas sobre requisitos, evaluación, costos, recepción de fondos y pagos.</p>
      </PageHero>

      <section className="section">
        <div className="container helpGrid">
          <aside className="helpTopics">
            <span className="eyebrow">Temas frecuentes</span>
            <a href="#preguntas"><SearchCheck aria-hidden="true" /> Solicitud y evaluación</a>
            <Link href="/legal/costos"><Receipt aria-hidden="true" /> Costos y comisiones</Link>
            <Link href="/como-funciona"><FileCheck2 aria-hidden="true" /> Pagos y proceso</Link>
            <Link href="/contacto"><Phone aria-hidden="true" /> Contactar a soporte</Link>
          </aside>
          <div id="preguntas"><FaqList /></div>
        </div>
      </section>

      <section className="helpContactBand">
        <div className="container helpContactInner">
          <div><span className="eyebrow eyebrowLight">¿Necesitas atención?</span><h2>Habla con nuestro equipo</h2><p>Ten a la mano el número celular registrado y una descripción clara de tu consulta.</p></div>
          <Link className="button buttonPrimary" href="/contacto">Ver canales de contacto <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
      </section>
    </>
  );
}
