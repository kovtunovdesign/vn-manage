"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";

const SERVICE_LINKS = [
  {
    href: "/services/portfolio-management",
    label: "Portfolio Management",
  },
  {
    href: "/services/beyond-portfolio-management",
    label: "Beyond Portfolio Management",
  },
] as const;

const NAV_LINKS = [
  { href: "/about", label: "ABOUT" },
  { href: "/partnership", label: "PARTNERSHIP" },
  { href: "/newsfeed", label: "NEWSFEED" },
  { href: "/contact", label: "CONTACT" },
  { href: "/regulatory", label: "REGULATORY" },
] as const;

function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const menuId = useId();
  const servicesActive = pathname.startsWith("/services");

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 border-b-2 border-line bg-canvas">
      <div className="flex h-[88px] items-center justify-between px-[24px] sm:px-[40px] lg:h-[110px] lg:justify-start lg:gap-[70px] lg:px-[120px]">
        <Link
          href="/"
          className="shrink-0 text-[22px] font-semibold leading-[1.3] tracking-[0.01em] text-ink lg:text-[27px]"
        >
          VN MANAGE AG
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-[34px] text-[13px] font-bold tracking-[0.04em] text-muted lg:flex"
        >
          <NavLink href="/about" label="ABOUT" active={isActivePath(pathname, "/about")} />
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              className={`inline-flex items-center gap-1 uppercase transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine ${servicesActive || servicesOpen ? "text-ink" : ""}`}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              aria-controls={menuId}
              onClick={() => setServicesOpen((open) => !open)}
            >
              SERVICES ▾
            </button>
            <div
              id={menuId}
              hidden={!servicesOpen}
              className="absolute left-0 top-full z-50 pt-3"
            >
              <ul className="min-w-[280px] border border-line bg-canvas py-2 shadow-[0_12px_32px_rgba(18,19,20,0.08)]">
                {SERVICE_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`block px-4 py-3 text-[13px] font-semibold tracking-normal transition-colors hover:bg-mist hover:text-pine focus-visible:bg-mist focus-visible:text-pine focus-visible:outline-none ${
                        isActivePath(pathname, item.href) ? "text-pine" : "text-ink"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {NAV_LINKS.filter((item) => item.href !== "/about").map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              label={item.label}
              active={isActivePath(pathname, item.href)}
            />
          ))}
        </nav>

        <button
          type="button"
          className="inline-flex size-11 items-center justify-center text-ink lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          onClick={() => setMobileOpen((open) => !open)}
        >
          <span className="sr-only">{mobileOpen ? "Close menu" : "Open menu"}</span>
          <span className="flex flex-col gap-1.5" aria-hidden="true">
            <span className={`block h-[1.5px] w-6 bg-ink transition ${mobileOpen ? "translate-y-[4.5px] rotate-45" : ""}`} />
            <span className={`block h-[1.5px] w-6 bg-ink transition ${mobileOpen ? "opacity-0" : ""}`} />
            <span className={`block h-[1.5px] w-6 bg-ink transition ${mobileOpen ? "-translate-y-[4.5px] -rotate-45" : ""}`} />
          </span>
        </button>
      </div>

      {mobileOpen ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-line bg-canvas px-[24px] py-6 lg:hidden"
        >
          <ul className="flex flex-col gap-1 text-[15px] font-bold tracking-[0.04em] text-muted">
            <li>
              <Link
                href="/about"
                className={`block py-3 ${isActivePath(pathname, "/about") ? "text-ink" : ""}`}
              >
                ABOUT
              </Link>
            </li>
            <li>
              <p className="pt-2 pb-1 text-ink">SERVICES</p>
              <ul className="mb-2 ml-3 flex flex-col border-l border-line">
                {SERVICE_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`block py-2 pl-4 text-[14px] font-semibold tracking-normal ${
                        isActivePath(pathname, item.href) ? "text-pine" : "text-ink"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            {NAV_LINKS.filter((item) => item.href !== "/about").map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`block py-3 ${isActivePath(pathname, item.href) ? "text-ink" : ""}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}

function NavLink({
  href,
  label,
  active,
}: {
  href: string;
  label: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={`uppercase transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine ${active ? "text-ink" : ""}`}
    >
      {label}
    </Link>
  );
}
