import { DemoSection } from "@/components/landing/DemoSection";
import { Features } from "@/components/landing/Features";
import { Hero } from "@/components/landing/Hero";
import { Pricing } from "@/components/landing/Pricing";

export default function LandingPage() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Features />
      <DemoSection />
      <Pricing />
    </main>
  );
}
