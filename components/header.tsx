"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navItems } from "@/lib/site";
import { Brand } from "./brand";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="siteHeader">
      <div className="container headerInner">
        <Brand />
        <nav className="desktopNav" aria-label="Navegación principal">
          {navItems.map((item) => (
            <Link
              className={pathname === item.href ? "navLink active" : "navLink"}
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="headerActions">
          <Link className="headerHelp desktopDownload" href="/ayuda">Ayuda</Link>
          <Link className="button buttonPrimary buttonCompact desktopDownload" href="/descargar">
            Descargar app
          </Link>
          <button
            className="iconButton menuButton"
            type="button"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="mobileNav" aria-label="Navegación móvil">
          <div className="container mobileNavInner">
            {navItems.map((item) => (
              <Link className="mobileNavLink" href={item.href} key={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
            <Link className="mobileNavLink" href="/ayuda" onClick={() => setOpen(false)}>Ayuda</Link>
            <Link className="button buttonPrimary mobileDownload" href="/descargar" onClick={() => setOpen(false)}>
              Descargar app
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
