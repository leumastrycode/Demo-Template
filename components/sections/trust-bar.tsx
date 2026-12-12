import Reveal from "@/components/reveal";
import { trustBar } from "@/config/content";

/** 2. TRUST BAR — highlight angka kepercayaan. */
export default function TrustBar() {
  return (
    <section className="border-y border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <Reveal>
          <ul className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {trustBar.items.map((item) => (
              <li key={item.label} className="text-center">
                <p className="font-display text-2xl font-semibold text-accent sm:text-3xl">
                  {item.value}
                </p>
                <p className="mt-1 text-sm text-muted">{item.label}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
