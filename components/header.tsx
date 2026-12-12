"use client";

import { useState } from "react";
import ContentIcon from "@/components/content-icon";
import ThemeToggle from "@/components/theme-toggle";
import { isWhatsappValid, nav, site } from "@/config/content";

/** Header sticky: logo, navigasi (desktop), toggle tema, CTA, dan menu mobile. */
export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5" aria-label={site.name}>
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-accent-contrast">
            <ContentIcon name="coffee" className="h-5 w-5" />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">
            {site.name}
          </span>
        </a>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-6 lg:flex">
          {nav.items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-muted transition hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {isWhatsappValid ? (
            <a
              href={nav.cta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-medium text-accent-contrast transition hover:bg-accent-hover sm:inline-flex"
            >
              {nav.cta.label}
            </a>
          ) : (
            <span
              aria-disabled="true"
              className="hidden cursor-not-allowed items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-medium text-accent-contrast opacity-60 sm:inline-flex"
            >
              {nav.cta.label}
            </span>
          )}
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-foreground transition hover:border-accent hover:text-accent lg:hidden"
          >
            <ContentIcon name={mobileOpen ? "x" : "menu"} className="h-5 w-5" />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Navigasi mobile"
          className="border-t border-border bg-background px-4 pb-5 pt-3 sm:px-6 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {nav.items.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-3 py-2.5 text-muted transition hover:bg-surface-2 hover:text-foreground"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          {isWhatsappValid ? (
            <a
              href={nav.cta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex items-center justify-center gap-2 rounded-full bg-accent px-4 py-3 text-sm font-medium text-accent-contrast transition hover:bg-accent-hover"
            >
              {nav.cta.label}
            </a>
          ) : (
            <span
              aria-disabled="true"
              className="mt-3 flex cursor-not-allowed items-center justify-center gap-2 rounded-full bg-accent px-4 py-3 text-sm font-medium text-accent-contrast opacity-60"
            >
              {nav.cta.label}
            </span>
          )}
        </nav>
      )}
    </header>
  );
}
