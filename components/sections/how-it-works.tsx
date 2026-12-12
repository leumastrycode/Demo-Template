import ContentIcon from "@/components/content-icon";
import Reveal from "@/components/reveal";
import SectionHeading from "@/components/section-heading";
import { howItWorks } from "@/config/content";

/** 4. HOW IT WORKS / LAYANAN — 3 langkah memesan. */
export default function HowItWorks() {
  return (
    <section id="cara-pesan" className="bg-surface-2/60">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeading
          eyebrow={howItWorks.eyebrow}
          title={howItWorks.title}
          subtitle={howItWorks.subtitle}
        />

        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {howItWorks.items.map((step, index) => (
            <li key={step.number} className="h-full">
              <Reveal delay={index * 100} className="h-full">
                <div className="relative h-full rounded-2xl border border-border bg-surface p-6">
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-accent-contrast">
                      <ContentIcon name={step.icon} className="h-6 w-6" />
                    </span>
                    <span className="font-display text-3xl font-semibold text-accent/25">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
