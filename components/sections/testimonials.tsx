import Image from "next/image";
import ContentIcon from "@/components/content-icon";
import Reveal from "@/components/reveal";
import SectionHeading from "@/components/section-heading";
import { testimonials } from "@/config/content";

/** 5. TESTIMONIAL — 3 kartu kutipan. */
export default function Testimonials() {
  return (
    <section id="testimoni" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <SectionHeading
        eyebrow={testimonials.eyebrow}
        title={testimonials.title}
        subtitle={testimonials.subtitle}
      />

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {testimonials.items.map((item, index) => (
          <Reveal key={item.name} delay={index * 100}>
            <figure className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6">
              <ContentIcon name="quote" className="h-7 w-7 text-accent" />
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground/90">
                {item.quote}
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                <Image
                  src={item.avatar.src}
                  alt={item.avatar.alt}
                  width={48}
                  height={48}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-semibold">{item.name}</p>
                  <p className="text-xs text-muted">{item.role}</p>
                </div>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
