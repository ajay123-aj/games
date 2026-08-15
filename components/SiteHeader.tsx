"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navItems } from "@/lib/site";

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  /* Close the mobile menu when the route changes. */
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  /* Trailing-slash URLs, so "/about-us/" matches "/about-us". */
  const current = pathname.endsWith("/") ? pathname : `${pathname}/`;

  return (
    <header className="site-header" id="masthead">
      <div className="container header-inner">
        <div className="site-branding">
          <Link href="/" rel="home" aria-label="IV77 home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/logo-64.jpg" width={50} height={50} decoding="async" alt="" />
          </Link>
          <p className="site-title">
            <Link href="/" rel="home">
              IV77
            </Link>
          </p>
        </div>

        <button
          type="button"
          className="menu-toggle"
          id="menu-toggle"
          ref={toggleRef}
          aria-expanded={open}
          aria-controls="primary-nav"
          aria-label="Main menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="icon-open" aria-hidden="true">
            <svg viewBox="0 0 24 24" focusable="false">
              <path d="M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z" />
            </svg>
          </span>
          <span className="icon-close" aria-hidden="true">
            <svg viewBox="0 0 24 24" focusable="false">
              <path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
            </svg>
          </span>
        </button>

        <nav
          className={open ? "main-nav is-open" : "main-nav"}
          id="primary-nav"
          aria-label="Primary"
        >
          <ul>
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={current === item.href ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
