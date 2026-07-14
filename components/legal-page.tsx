import type { ReactNode } from "react";

export function LegalPage({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <>
      <section className="legalHero">
        <div className="container legalHeroInner">
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p>{intro}</p>
        </div>
      </section>
      <section className="legalContent">
        <div className="container legalLayout">
          <aside>
            <strong>Documento informativo</strong>
            <span>Última revisión: 14 de julio de 2026</span>
          </aside>
          <article className="legalArticle">
            <div className="draftNotice">
              <strong>Revisión legal pendiente</strong>
              <p>Antes de publicar, completar la razón social responsable, correo de privacidad, registro aplicable y datos contractuales definitivos.</p>
            </div>
            {children}
          </article>
        </div>
      </section>
    </>
  );
}
