import Link from "next/link";
import { SiApple, SiGoogleplay } from "react-icons/si";
import { siteConfig } from "@/lib/site";

export function StoreButtons({ inverse = false }: { inverse?: boolean }) {
  return (
    <div className="storeButtons" aria-label="Opciones para descargar PuntoUno">
      <a
        className={`storeButton ${inverse ? "storeButtonInverse" : ""}`}
        href={siteConfig.storeLinks.googlePlay}
        target="_blank"
        rel="noreferrer"
      >
        <SiGoogleplay aria-hidden="true" />
        <span>
          <small>Disponible en</small>
          Google Play
        </span>
      </a>
      {siteConfig.storeLinks.appStore ? (
        <a
          className={`storeButton ${inverse ? "storeButtonInverse" : ""}`}
          href={siteConfig.storeLinks.appStore}
          target="_blank"
          rel="noreferrer"
        >
          <SiApple aria-hidden="true" />
          <span>
            <small>Descárgala en</small>
            App Store
          </span>
        </a>
      ) : (
        <Link className={`storeButton ${inverse ? "storeButtonInverse" : ""}`} href="/descargar#ios">
          <SiApple aria-hidden="true" />
          <span>
            <small>Próximamente en</small>
            App Store
          </span>
        </Link>
      )}
    </div>
  );
}
