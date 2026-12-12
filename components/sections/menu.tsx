import Image from "next/image";
import ContentIcon from "@/components/content-icon";
import Reveal from "@/components/reveal";
import SectionHeading from "@/components/section-heading";
import { isWhatsappValid, menu } from "@/config/content";

/** 6. PRICING / MENU — menu unggulan: foto + harga. */
export default function Menu() {
  return (
    <section id="menu" className="bg-surface-2/60">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeading
          eyebrow={menu.eyebrow}
          title={menu.title}
          subtitle={menu.subtitle}
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {menu.items.map((item, index) => (
            <Reveal key={item.name} delay={index * 100}>
              <article className="group h-full overflow-hidden rounded-2xl border border-border bg-surface transition hover:-translate-y-1 hover:shadow-xl hover:shadow-black/5">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  {item.tag && (
                    <span className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-contrast">
                      {item.tag}
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-lg font-semibold">
                      {item.name}
                    </h3>
                    <p className="font-display text-lg font-semibold text-accent">
                      {item.price}
                    </p>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 flex justify-center">
          {isWhatsappValid ? (
            <a
              href={menu.cta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 font-medium text-accent-contrast transition hover:bg-accent-hover"
            >
              {menu.cta.label}
              <ContentIcon name="arrow-right" className="h-4 w-4" />
            </a>
          ) : (
            <span
              aria-disabled="true"
              className="inline-flex cursor-not-allowed items-center gap-2 rounded-full bg-accent px-6 py-3.5 font-medium text-accent-contrast opacity-60"
            >
              {menu.cta.label}
              <ContentIcon name="arrow-right" className="h-4 w-4" />
            </span>
          )}
        </Reveal>
      </div>
    </section>
  );
}
