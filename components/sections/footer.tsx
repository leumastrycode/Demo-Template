import ContentIcon from "@/components/content-icon";
import { cacheLife } from "next/cache";
import { footer, isWhatsappValid, nav, site } from "@/config/content";

/** Tahun berjalan, di-cache agar stabil saat prerender (cacheComponents). */
async function getCurrentYear(): Promise<number> {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

/** 9. FOOTER — jam buka, alamat, navigasi, sosmed, copyright. */
export default async function Footer() {
  const year = await getCurrentYear();

  return (
    <footer id="kontak" className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-accent-contrast">
                <ContentIcon name="coffee" className="h-5 w-5" />
              </span>
              <span className="font-display text-lg font-semibold">
                {site.name}
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              {footer.blurb}
            </p>
            <div className="mt-5 flex gap-2">
              {site.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted transition hover:border-accent hover:text-accent"
                >
                  <ContentIcon name={social.icon} className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Jam buka */}
          <div>
            <h3 className="font-display text-base font-semibold">
              {footer.columns.hoursTitle}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              {footer.openingHours.map((row) => (
                <li key={row.days} className="flex items-start gap-2">
                  <ContentIcon
                    name="clock"
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                  />
                  <span>
                    <span className="block text-foreground">{row.days}</span>
                    {row.hours}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigasi */}
          <div>
            <h3 className="font-display text-base font-semibold">
              {footer.columns.navTitle}
            </h3>
            <ul className="mt-4 space-y-1 text-sm text-muted">
              {nav.items.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="inline-block py-1 transition hover:text-accent">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Kontak */}
          <div>
            <h3 className="font-display text-base font-semibold">
              {footer.columns.contactTitle}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              <li className="flex items-start gap-2">
                <ContentIcon
                  name="map-pin"
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                />
                <a
                  href={site.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-1 transition hover:text-accent"
                >
                  {site.address}
                </a>
              </li>
              {isWhatsappValid && site.phone && (
                <li className="flex items-center gap-2">
                  <ContentIcon name="phone" className="h-4 w-4 shrink-0 text-accent" />
                  <a
                    href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}
                    className="inline-block py-1 transition hover:text-accent"
                  >
                    {site.phone}
                  </a>
                </li>
              )}
              <li className="flex items-center gap-2">
                <ContentIcon name="mail" className="h-4 w-4 shrink-0 text-accent" />
                <a
                  href={`mailto:${site.email}`}
                  className="inline-block py-1 transition hover:text-accent"
                >
                  {site.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. {site.tagline}.
          </p>
          <p>{footer.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
