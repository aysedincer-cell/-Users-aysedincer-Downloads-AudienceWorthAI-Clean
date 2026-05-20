import { CtaBanner } from "@/components/landing/cta-banner";
import { FeatureGrid } from "@/components/landing/feature-grid";
import { Hero } from "@/components/landing/hero";
import { PreviewSection } from "@/components/landing/preview-section";
import { SocialProof } from "@/components/landing/social-proof";

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 grid-overlay opacity-35" />
      <Hero />
      <SocialProof />
      <PreviewSection />
      <FeatureGrid />
      <CtaBanner />
    </main>
  );
}
