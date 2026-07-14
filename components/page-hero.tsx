import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  children,
  aside,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="pageHero">
      <div className="container pageHeroGrid">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <div className="pageHeroCopy">{children}</div>
        </div>
        {aside && <div className="pageHeroAside">{aside}</div>}
      </div>
    </section>
  );
}
