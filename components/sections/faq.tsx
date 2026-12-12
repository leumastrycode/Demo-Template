"use client";

import { useState } from "react";
import ContentIcon from "@/components/content-icon";
import Reveal from "@/components/reveal";
import SectionHeading from "@/components/section-heading";
import { faq } from "@/config/content";

/** 7. FAQ — accordion (satu pertanyaan terbuka pada satu waktu). */
export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <SectionHeading
        eyebrow={faq.eyebrow}
        title={faq.title}
        subtitle={faq.subtitle}
      />

      <Reveal className="mt-12 flex flex-col gap-3">
        {faq.items.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={item.question}
              className="overflow-hidden rounded-2xl border border-border bg-surface"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${index}`}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:text-accent"
              >
                <span className="font-medium">{item.question}</span>
                <ContentIcon
                  name="chevron-down"
                  className={`h-5 w-5 shrink-0 text-muted transition-transform duration-300 ${
                    isOpen ? "rotate-180 text-accent" : ""
                  }`}
                />
              </button>
              <div
                id={`faq-panel-${index}`}
                aria-hidden={!isOpen}
                inert={!isOpen}
                className={`grid transition-all duration-300 ease-out ${
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="px-5 pb-4 text-sm leading-relaxed text-muted">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </Reveal>
    </section>
  );
}
