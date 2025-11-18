import { HeroSection } from "@/components/HeroSection";
import { LogoMarquee } from "@/components/LogoMarquee";
import { PainPointSection } from "@/components/PainPointSection";
import { LegacyTimeline } from "@/components/LegacyTimeline";
import { MethodSection } from "@/components/MethodSection";
import { ProofSection } from "@/components/ProofSection";
import { LeadershipSection } from "@/components/LeadershipSection";
import { ApplicationForm } from "@/components/ApplicationForm";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <HeroSection />
      <LogoMarquee />
      <PainPointSection />
      <LegacyTimeline />
      <MethodSection />
      <ProofSection />
      <LeadershipSection />
      <ApplicationForm />
      <Footer />
    </div>
  );
};

export default Index;
