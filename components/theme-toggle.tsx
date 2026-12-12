"use client";

import ContentIcon from "@/components/content-icon";

/**
 * Toggle tema gelap/terang.
 * - Preferensi disimpan di localStorage ("theme").
 * - Saat pertama load, skrip inline di layout mengikuti sistem → tanpa flash.
 * - Ikon sun/moon ditampilkan via CSS (globals.css) sesuai class `.dark`,
 *   sehingga tidak ada mismatch hydration.
 */
export default function ThemeToggle() {
  const toggleTheme = () => {
    const root = document.documentElement;
    const isDark = root.classList.toggle("dark");
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      // localStorage bisa tidak tersedia (private mode) — abaikan.
    }
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Ganti tema gelap atau terang"
      className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-foreground transition hover:border-accent hover:text-accent"
    >
      <ContentIcon name="sun" className="theme-icon-sun h-5 w-5" />
      <ContentIcon name="moon" className="theme-icon-moon h-5 w-5" />
    </button>
  );
}
