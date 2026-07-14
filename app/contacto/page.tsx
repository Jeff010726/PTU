import type { Metadata } from "next";
import { Clock3, ExternalLink, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Canales de atención, horario y domicilio de PuntoUno.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contacto" title="Atención directa cuando la necesitas.">
        <p>Para consultas, aclaraciones, quejas o sugerencias, utiliza únicamente los canales publicados en este sitio.</p>
      </PageHero>
      <section className="section">
        <div className="container contactGrid">
          <a className="contactCard" href={siteConfig.phoneHref}><Phone aria-hidden="true" /><span>Teléfono</span><strong>{siteConfig.phoneDisplay}</strong><small>Llamar ahora</small></a>
          <div className="contactCard"><Clock3 aria-hidden="true" /><span>Horario</span><strong>8:00–18:00 h</strong><small>Hora de Ciudad de México, todos los días</small></div>
          <a className="contactCard" href={siteConfig.website} target="_blank" rel="noreferrer"><ExternalLink aria-hidden="true" /><span>Sitio corporativo</span><strong>stalliongrowth.com</strong><small>Abrir sitio</small></a>
        </div>
        <div className="container addressPanel"><MapPin aria-hidden="true" /><div><span>Domicilio</span><strong>{siteConfig.address}</strong></div></div>
        <div className="container contactNotice"><strong>Antes de comunicarte</strong><p>No compartas contraseñas ni códigos de verificación. Para una aclaración de pago, conserva el comprobante y la fecha de la operación.</p></div>
      </section>
    </>
  );
}
