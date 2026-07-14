import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BellRing, EyeOff, Fingerprint, KeyRound, LockKeyhole, ShieldAlert, ShieldCheck, Smartphone } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Seguridad y privacidad",
  description: "Conoce las medidas de seguridad, privacidad y prevención de fraude de PuntoUno.",
};

const protections = [
  { icon: LockKeyhole, title: "Protección de la comunicación", text: "Usamos medidas técnicas para reducir el riesgo de acceso no autorizado durante el uso de la app." },
  { icon: Fingerprint, title: "Validación de identidad", text: "Solicitamos información para verificar que la cuenta corresponde a quien realiza la solicitud." },
  { icon: KeyRound, title: "Acceso controlado", text: "El acceso interno a información se limita según las funciones y necesidades operativas." },
  { icon: EyeOff, title: "Uso limitado de datos", text: "Tratamos la información para evaluar, operar y atender el servicio conforme al aviso de privacidad." },
];

export default function SecurityPage() {
  return (
    <>
      <PageHero
        eyebrow="Seguridad"
        title="La confianza se construye protegiendo tus datos."
        aside={<div className="heroIconPanel"><ShieldCheck aria-hidden="true" /><strong>Protección por diseño</strong><span>Controles técnicos y operativos</span></div>}
      >
        <p>PuntoUno combina controles de acceso, validación y prácticas de privacidad para proteger la información durante el proceso.</p>
      </PageHero>

      <section className="section">
        <div className="container protectionGrid">
          {protections.map(({ icon: Icon, title, text }) => (
            <article key={title}><div className="featureIcon"><Icon aria-hidden="true" /></div><h2>{title}</h2><p>{text}</p></article>
          ))}
        </div>
      </section>

      <section className="section fraudSection">
        <div className="container fraudGrid">
          <div className="fraudIcon"><ShieldAlert aria-hidden="true" /></div>
          <div><span className="eyebrow eyebrowLight">Prevención de fraude</span><h2>Protege tu cuenta</h2><p>PuntoUno nunca debería pedirte contraseñas, códigos de verificación o pagos anticipados por mensajería informal.</p></div>
          <ul className="fraudList">
            <li><Smartphone aria-hidden="true" /> Descarga únicamente desde tiendas oficiales.</li>
            <li><BellRing aria-hidden="true" /> Desconfía de promesas de aprobación garantizada.</li>
            <li><KeyRound aria-hidden="true" /> No compartas códigos de acceso con otras personas.</li>
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container privacySplit">
          <div><span className="eyebrow">Privacidad</span><h2>Decisiones informadas sobre tus datos</h2></div>
          <div><p>Consulta qué datos se recopilan, para qué se utilizan, con quién pueden compartirse y cómo ejercer tus derechos de acceso, rectificación, cancelación u oposición.</p><Link className="textLink" href="/legal/privacidad">Leer aviso de privacidad <ArrowRight aria-hidden="true" /></Link></div>
        </div>
      </section>

      <section className="reportBand">
        <div className="container reportInner">
          <div><strong>¿Detectaste una comunicación sospechosa?</strong><span>Repórtala antes de compartir información o realizar un pago.</span></div>
          <a className="button buttonPrimary" href={siteConfig.phoneHref}>Llamar a {siteConfig.phoneDisplay}</a>
        </div>
      </section>
    </>
  );
}
