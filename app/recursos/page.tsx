import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpenCheck, Calculator, ShieldAlert } from "lucide-react";
import { resources } from "@/lib/resources";

export const metadata: Metadata = {
  title: "Recursos financieros",
  description: "Guías para entender tasas, comparar préstamos y protegerte de fraudes digitales.",
};

export default function ResourcesPage() {
  return (
    <>
      <section className="resourcesHero">
        <div className="container resourcesHeroGrid">
          <div><span className="eyebrow eyebrowLight">Centro de recursos</span><h1>Entender primero. Decidir después.</h1></div>
          <p>Guías prácticas para leer el costo de un préstamo, evaluar si cabe en tu presupuesto y reconocer señales de fraude.</p>
        </div>
      </section>

      <section className="resourceTopicsBand">
        <div className="container resourceTopicsGrid">
          <div><Calculator aria-hidden="true" /><span><strong>Costos</strong>Tasas, APR, IVA y total.</span></div>
          <div><BookOpenCheck aria-hidden="true" /><span><strong>Decisiones</strong>Presupuesto y comparación.</span></div>
          <div><ShieldAlert aria-hidden="true" /><span><strong>Seguridad</strong>Fraude y canales oficiales.</span></div>
        </div>
      </section>

      <section className="trustSection">
        <div className="container resourceLibraryHeader"><span className="eyebrow">Guías PuntoUno</span><h2>Información útil, sin lenguaje complicado.</h2><p>Los ejemplos son educativos. Las condiciones de cada préstamo se muestran en la app antes de contratar.</p></div>
        <div className="container resourceLibrary">
          {resources.map((resource, index) => (
            <article key={resource.slug}>
              <span className="resourceLibraryNumber">0{index + 1}</span>
              <div><span>{resource.category}</span><h2>{resource.title}</h2><p>{resource.excerpt}</p><small>{resource.readTime} de lectura</small></div>
              <Link href={`/recursos/${resource.slug}`} aria-label={`Leer ${resource.title}`}><ArrowRight aria-hidden="true" /></Link>
            </article>
          ))}
        </div>
      </section>

      <section className="resourceDisclaimer"><div className="container"><strong>Una guía no decide por ti.</strong><p>Evalúa tu capacidad de pago y busca orientación profesional cuando tu situación financiera lo requiera.</p></div></section>
    </>
  );
}
