import Link from "next/link";
import { Phone } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { Brand } from "./brand";

const footerLinks = [
  { href: "/prestamo", label: "Préstamo" },
  { href: "/como-funciona", label: "Cómo funciona" },
  { href: "/seguridad", label: "Seguridad" },
  { href: "/recursos", label: "Recursos" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/ayuda", label: "Preguntas frecuentes" },
  { href: "/contacto", label: "Contacto" },
];

const legalLinks = [
  { href: "/legal/privacidad", label: "Aviso de privacidad" },
  { href: "/legal/terminos", label: "Términos y condiciones" },
  { href: "/legal/costos", label: "Costos y comisiones" },
];

export function Footer() {
  return (
    <footer className="siteFooter">
      <div className="container footerGrid">
        <div className="footerIntro">
          <Brand inverse />
          <p>Crédito personal desde tu celular, con información clara antes de decidir.</p>
          <a className="footerPhone" href={siteConfig.phoneHref}>
            <Phone size={17} aria-hidden="true" /> {siteConfig.phoneDisplay}
          </a>
          <small>{siteConfig.serviceHours}</small>
        </div>
        <div>
          <h2 className="footerHeading">PuntoUno</h2>
          <ul className="footerList">
            {footerLinks.map((item) => (
              <li key={item.href}><Link href={item.href}>{item.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="footerHeading">Información legal</h2>
          <ul className="footerList">
            {legalLinks.map((item) => (
              <li key={item.href}><Link href={item.href}>{item.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="footerHeading">Domicilio</h2>
          <p className="footerAddress">{siteConfig.address}</p>
        </div>
      </div>
      <div className="container footerBottom">
        <span>© {new Date().getFullYear()} PuntoUno. Todos los derechos reservados.</span>
        <span>La aprobación está sujeta a evaluación.</span>
      </div>
    </footer>
  );
}
