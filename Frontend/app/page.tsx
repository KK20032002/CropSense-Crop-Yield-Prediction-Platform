import { LandingNav } from "@/components/landing/nav";
import { Hero } from "@/components/landing/hero";
import { Features } from "@/components/landing/features";
import { HowItWorks } from "@/components/landing/how-it-works";
import { LandingFooter } from "@/components/landing/footer";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-parchment text-ink dark:bg-ink dark:text-parchment">
      <LandingNav />
      <Hero />
      <Features />
      <HowItWorks />
      <LandingFooter />
    </main>
  );
}
