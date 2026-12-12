import Header from "@/components/header";
import CtaBanner from "@/components/sections/cta-banner";
import Faq from "@/components/sections/faq";
import Features from "@/components/sections/features";
import Footer from "@/components/sections/footer";
import Hero from "@/components/sections/hero";
import HowItWorks from "@/components/sections/how-it-works";
import Menu from "@/components/sections/menu";
import Testimonials from "@/components/sections/testimonials";
import TrustBar from "@/components/sections/trust-bar";

/**
 * Landing page "Kopi Senja" (demo template).
 * Urutan section mengikuti brief:
 * Hero → Trust bar → Features → How it works → Testimonial →
 * Menu → FAQ → CTA banner → Footer.
 * Semua teks berasal dari config/content.ts.
 */
export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <TrustBar />
        <Features />
        <HowItWorks />
        <Testimonials />
        <Menu />
        <Faq />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
