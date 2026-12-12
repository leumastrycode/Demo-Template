import Image from "next/image";
import ContentIcon from "@/components/content-icon";
import Reveal from "@/components/reveal";
import { hero, isWhatsappValid } from "@/config/content";

/** 1. HERO — headline, subheadline, CTA, visual utama. */
export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* Aksen dekoratif — warna dari token `--accent` */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[28rem] w-[28rem] rounded-full bg-accent/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-32 h-80 w-80 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pb-20 pt-12 sm:px-6 lg:grid-cols-2 lg:pb-28 lg:pt-20">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-sm text-muted">
            <ContentIcon name="sparkles" className="h-4 w-4 text-accent" />
            {hero.eyebrow}
          </span>

          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            {hero.title}
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            {hero.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {isWhatsappValid ? (
              <a
                href={hero.primaryCta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 font-medium text-accent-contrast transition hover:bg-accent-hover"
              >
                {hero.primaryCta.label}
                <ContentIcon name="arrow-right" className="h-4 w-4" />
              </a>
            ) : (
              <span
                aria-disabled="true"
                className="inline-flex cursor-not-allowed items-center gap-2 rounded-full bg-accent px-6 py-3.5 font-medium text-accent-contrast opacity-60"
              >
                {hero.primaryCta.label}
                <ContentIcon name="arrow-right" className="h-4 w-4" />
              </span>
            )}
            <a
              href={hero.secondaryCta.href}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-6 py-3.5 font-medium text-foreground transition hover:border-accent hover:text-accent"
            >
              {hero.secondaryCta.label}
            </a>
          </div>
        </Reveal>

        <Reveal delay={150} className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border shadow-2xl shadow-black/10">
            <Image
              src={hero.image.src}
              alt={hero.image.alt}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

          {/* Kartu kecil: jam buka hari ini */}
          <div className="absolute -bottom-6 left-4 max-w-[15rem] rounded-2xl border border-border bg-surface px-4 py-3 shadow-xl shadow-black/10 sm:left-8">
            <p className="text-xs font-medium uppercase tracking-wider text-accent">
              {hero.floatingCard.title}
            </p>
            <p className="mt-1 font-display text-xl font-semibold">
              {hero.floatingCard.value}
            </p>
            <p className="mt-0.5 text-xs text-muted">{hero.floatingCard.note}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
