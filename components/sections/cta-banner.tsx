import ContentIcon from "@/components/content-icon";
import Reveal from "@/components/reveal";
import { ctaBanner, isWhatsappValid } from "@/config/content";

/** 8. CTA BANNER — ajakan terakhir sebelum footer. */
export default function CtaBanner() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-accent px-6 py-14 text-center sm:px-12">
          {/* Dekorasi lingkaran transparan */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent-contrast/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-accent-contrast/10"
          />

          <div className="relative mx-auto max-w-2xl">
            <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-accent-contrast sm:text-4xl">
              {ctaBanner.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-accent-contrast/85 sm:text-lg">
              {ctaBanner.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {isWhatsappValid ? (
                <a
                  href={ctaBanner.primaryCta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-accent-contrast px-6 py-3.5 font-medium text-accent transition hover:opacity-90"
                >
                  {ctaBanner.primaryCta.label}
                  <ContentIcon name="arrow-up-right" className="h-4 w-4" />
                </a>
              ) : (
                <span
                  aria-disabled="true"
                  className="inline-flex cursor-not-allowed items-center gap-2 rounded-full bg-accent-contrast px-6 py-3.5 font-medium text-accent opacity-60"
                >
                  {ctaBanner.primaryCta.label}
                  <ContentIcon name="arrow-up-right" className="h-4 w-4" />
                </span>
              )}
              <a
                href={ctaBanner.secondaryCta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-accent-contrast/40 px-6 py-3.5 font-medium text-accent-contrast transition hover:bg-accent-contrast/10"
              >
                {ctaBanner.secondaryCta.label}
                <ContentIcon name="map-pin" className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
