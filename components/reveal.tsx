"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";

// useLayoutEffect di client (sebelum paint) untuk mencegah flicker;
// fallback ke useEffect saat SSR.
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Fade-in on scroll: subtle, sekali tampil saja, dan menghormati
 * preferensi `prefers-reduced-motion` pengguna.
 */
export default function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  // "idle" = tampil apa adanya (SSR / tanpa JS), "hidden" = menunggu scroll,
  // "shown" = sudah terlihat. Konten tidak pernah disembunyikan saat SSR,
  // sehingga halaman tetap terbaca jika JS gagal dimuat.
  const [state, setState] = useState<"idle" | "hidden" | "shown">("idle");

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Hormati reduced-motion: biarkan konten tetap tampil tanpa animasi.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Elemen yang sudah terlihat di viewport saat mount tetap tampil (tanpa flicker).
    const rect = el.getBoundingClientRect();
    const inView = rect.top < window.innerHeight && rect.bottom > 0;
    if (inView) return;

    // Sembunyikan elemen di bawah fold sebelum paint, lalu tampilkan saat masuk viewport.
    setState("hidden");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setState("shown");
            observer.disconnect();
          }
        }
      },
      { threshold: 0, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hidden = state === "hidden";

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        hidden ? "translate-y-5 opacity-0" : "translate-y-0 opacity-100"
      } ${className}`}
    >
      {children}
    </div>
  );
}
