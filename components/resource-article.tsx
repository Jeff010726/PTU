import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, Clock3, Info } from "lucide-react";

export function ResourceArticle({
  category,
  title,
  intro,
  readTime,
  children,
}: {
  category: string;
  title: string;
  intro: string;
  readTime: string;
  children: ReactNode;
}) {
  return (
    <>
      <section className="articleHero">
        <div className="container articleHeroInner">
          <Link href="/recursos" className="articleBack"><ArrowLeft aria-hidden="true" /> Centro de recursos</Link>
          <span className="eyebrow">{category}</span>
          <h1>{title}</h1>
          <p>{intro}</p>
          <div className="articleMeta"><Clock3 aria-hidden="true" /> Lectura aproximada: {readTime}</div>
        </div>
      </section>
      <section className="articleSection">
        <div className="container articleLayout">
          <aside>
            <Info aria-hidden="true" />
            <strong>Contenido educativo</strong>
            <p>Esta guía es informativa y no sustituye asesoría financiera, legal o fiscal.</p>
          </aside>
          <article className="articleBody">{children}</article>
        </div>
      </section>
    </>
  );
}
