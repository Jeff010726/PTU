import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { siteConfig } from "@/lib/site";
import { assetPath } from "@/lib/paths";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.stalliongrowth.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "PuntoUno | Préstamos personales desde tu celular",
    template: "%s | PuntoUno",
  },
  description: siteConfig.description,
  applicationName: "PuntoUno",
  openGraph: {
    type: "website",
    locale: "es_MX",
    siteName: "PuntoUno",
    title: "PuntoUno | Préstamos personales desde tu celular",
    description: siteConfig.description,
    images: [{ url: `${siteUrl}/brand/puntouno-logo.png`, width: 1269, height: 1269 }],
  },
  icons: { icon: assetPath("/brand/puntouno-logo.png"), apple: assetPath("/brand/puntouno-logo.png") },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-MX">
      <body>
        <a className="skipLink" href="#contenido">Saltar al contenido</a>
        <Header />
        <main id="contenido">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
