import type { Metadata } from "next";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { SiApple, SiGoogleplay } from "react-icons/si";
import { PageHero } from "@/components/page-hero";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Descargar la app",
  description: "Accede a los canales oficiales para descargar PuntoUno.",
};

export default function DownloadPage() {
  return (
    <>
      <PageHero
        eyebrow="Descarga PuntoUno"
        title="Comienza desde la tienda oficial."
        aside={<div className="heroIconPanel"><ShieldCheck aria-hidden="true" /><strong>Descarga segura</strong><span>Verifica siempre el nombre del desarrollador</span></div>}
      >
        <p>Utiliza los enlaces oficiales de esta página y evita archivos enviados por mensajes, anuncios o sitios no verificados.</p>
      </PageHero>
      <section className="section">
        <div className="container downloadCards">
          <article className="downloadCard">
            <SiGoogleplay aria-hidden="true" />
            <span>Android</span><h2>Google Play</h2>
            <p>Abre la búsqueda oficial. Confirma el nombre y desarrollador de PuntoUno antes de instalar.</p>
            <a className="button buttonPrimary" href={siteConfig.storeLinks.googlePlay} target="_blank" rel="noreferrer">Buscar en Google Play</a>
          </article>
          <article className="downloadCard" id="ios">
            <SiApple aria-hidden="true" />
            <span>iPhone</span><h2>App Store</h2>
            <p>El enlace definitivo de iOS se publicará aquí cuando el identificador oficial esté confirmado.</p>
            <span className="button disabledButton" aria-disabled="true">Próximamente</span>
          </article>
        </div>
        <div className="container downloadChecklist">
          <h2>Antes de instalar</h2>
          <ul className="checkList">
            <li><CheckCircle2 aria-hidden="true" /> Ingresa desde un enlace oficial de PuntoUno.</li>
            <li><CheckCircle2 aria-hidden="true" /> Revisa permisos y política de privacidad.</li>
            <li><CheckCircle2 aria-hidden="true" /> No pagues por descargar o activar la aplicación.</li>
          </ul>
        </div>
      </section>
    </>
  );
}
