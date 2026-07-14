import Image from "next/image";
import Link from "next/link";
import { assetPath } from "@/lib/paths";

export function Brand({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link className={`brand ${inverse ? "brandInverse" : ""}`} href="/" aria-label="PuntoUno, inicio">
      <Image
        className="brandImage"
        src={assetPath("/brand/puntouno-logo.png")}
        width={44}
        height={44}
        alt=""
        priority
      />
      <span className="brandName">PuntoUno</span>
    </Link>
  );
}
