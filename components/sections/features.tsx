import ContentIcon from "@/components/content-icon";
import Reveal from "@/components/reveal";
import SectionHeading from "@/components/section-heading";
import { features } from "@/config/content";

/** 3. FEATURES / KEUNGGULAN — kartu ikon. */
export default function Features() {
  return (
    <section id="keunggulan" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <SectionHeading
        eyebrow={features.eyebrow}
        title={features.title}
        subtitle={features.subtitle}
      />

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.items.map((feature, index) => (
          <Reveal key={feature.title} delay={index * 100}>
            <article className="h-full rounded-2xl border border-border bg-surface p-6 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-black/5">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <ContentIcon name={feature.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {feature.description}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
