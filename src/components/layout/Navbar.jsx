"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Tech Stack", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
];

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-xl transition-colors duration-300 ${
        isScrolled || isOpen
          ? "border-border bg-background/90 shadow-[0_8px_30px_rgba(0,0,0,0.35)]"
          : "border-border/60 bg-background/70"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-5 sm:h-[4.5rem] sm:px-6 lg:px-8"
      >
        <Link
          href="/#home"
          onClick={closeMenu}
          aria-label="Md Radwan — back to home"
          className={`font-heading text-xl font-bold tracking-wide text-foreground transition-colors hover:text-brand ${focusRing}`}
        >
          RADWAN<span className="text-brand">.</span>
        </Link>

        <ul className="hidden items-center gap-7 lg:flex lg:gap-9">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`group relative py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground ${focusRing}`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover:scale-x-100"
                />
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <Link
            href="/#contact"
            className={`hidden items-center gap-1.5 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-[0_0_24px_rgba(198,243,107,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand/90 hover:shadow-[0_0_32px_rgba(198,243,107,0.4)] lg:inline-flex ${focusRing}`}
          >
            Let&apos;s Talk
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>

          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            className={`inline-flex size-11 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:border-brand/60 hover:text-brand lg:hidden ${focusRing}`}
          >
            {isOpen ? (
              <X aria-hidden="true" className="size-5" />
            ) : (
              <Menu aria-hidden="true" className="size-5" />
            )}
          </button>
        </div>
      </nav>

      {isOpen && (
        <div
          id="mobile-navigation"
          className="animate-in fade-in slide-in-from-top-2 border-t border-border bg-background/95 duration-200 lg:hidden"
        >
          <nav aria-label="Mobile">
            <ul className="mx-auto w-full max-w-7xl space-y-1 px-5 py-4 sm:px-6">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 font-heading text-base font-medium text-foreground transition-colors hover:bg-surface hover:text-brand ${focusRing}`}
                  >
                    {link.label}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 text-muted-foreground"
                    />
                  </Link>
                </li>
              ))}
              <li className="pt-3">
                <Link
                  href="/#contact"
                  onClick={closeMenu}
                  className={`flex items-center justify-center gap-1.5 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-brand/90 ${focusRing}`}
                >
                  Let&apos;s Talk
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
