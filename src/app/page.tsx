import AuroraBackground from "@/components/ui/AuroraBackground";
import AIOrb from "@/components/ui/AIOrb";
import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import FeaturesSection from "@/components/sections/FeaturesSection";
import TimelineSection from "@/components/sections/TimelineSection";
import StatsSection from "@/components/sections/StatsSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import FAQSection from "@/components/sections/FAQSection";
import FooterSection from "@/components/sections/FooterSection";
import ProblemSection from "@/components/sections/ProblemSection";
import AIShowcaseSection from "@/components/sections/AIShowcaseSection";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <AuroraBackground />
      <div className="relative z-10">
        <Navbar />
        <HeroSection />
        <ProblemSection />
        <AIShowcaseSection />
        <FeaturesSection />
        <TimelineSection />
        <StatsSection />
        <TestimonialsSection />
        <FAQSection />
        <FooterSection />
        <AIOrb />
      </div>
    </main>
  );
}
