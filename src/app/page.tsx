import { Navbar } from "@/components/landing/navbar";
import { Hero } from "@/components/landing/hero";
import { ProblemStatement, Features } from "@/components/landing/features";
import { AIDemo } from "@/components/landing/ai-demo";
import { SuccessStories, CommunityPreview } from "@/components/landing/stories";
import { MoodPreview, JournalPreview } from "@/components/landing/previews";
import { Pricing, FAQ, Footer } from "@/components/landing/pricing";
import { ParticleField } from "@/components/effects/particles";

export default function HomePage() {
  return (
    <main className="bg-gradient-radial min-h-screen">
      <ParticleField />
      <Navbar />
      <Hero />
      <ProblemStatement />
      <Features />
      <AIDemo />
      <MoodPreview />
      <JournalPreview />
      <SuccessStories />
      <CommunityPreview />
      <Pricing />
      <FAQ />
      <Footer />
    </main>
  );
}
