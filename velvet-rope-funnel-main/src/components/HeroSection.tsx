import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Star } from "lucide-react";

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero">
      {/* Animated background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
      
      {/* Glowing orbs */}
      <div className="absolute top-1/4 left-1/4 w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 bg-primary/20 rounded-full blur-[60px] sm:blur-[80px] md:blur-[100px] lg:blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 bg-primary/10 rounded-full blur-[60px] sm:blur-[80px] md:blur-[100px] lg:blur-[120px] animate-pulse delay-1000" />

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b border-border/20">
        <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="flex items-center justify-between py-2 sm:py-2.5 md:py-3">
            <div className="flex items-center gap-1.5 sm:gap-2 md:gap-3 flex-1 min-w-0">
              <img 
                src="/logo-dark.png" 
                alt="AA Advertising & Communications" 
                className="h-8 sm:h-10 md:h-12 lg:h-14 w-auto object-contain flex-shrink-0"
              />
              <div className="hidden xl:block min-w-0">
                <div className="text-xs md:text-sm font-bold tracking-tight leading-tight whitespace-nowrap">
                  AA ADVERTISING & COMMUNICATIONS
                </div>
                <div className="text-[8px] md:text-[9px] lg:text-[10px] font-semibold text-primary mt-0.5 whitespace-nowrap">
                  INS ACCREDITED ADVERTISING AGENCY
                </div>
              </div>
            </div>
            <div className="flex-shrink-0">
              <Button size="sm" className="text-[10px] xs:text-xs sm:text-sm px-2 xs:px-3 sm:px-4 md:px-5 py-1.5 md:py-2 animate-pulse-glow whitespace-nowrap">
                <span className="hidden sm:inline">Book My Free Strategy Call</span>
                <span className="sm:hidden">Book Call</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 md:px-8 py-6 sm:py-16 md:py-20">
        {/* Hero Content */}
        <div className="max-w-5xl mx-auto text-center space-y-3 sm:space-y-8 pt-8 sm:pt-16 md:pt-20">
          <Badge variant="outline" className="border-primary/30 text-primary px-4 sm:px-6 py-1.5 sm:py-2 text-xs sm:text-sm">
            <Star className="w-3 h-3 sm:w-4 sm:h-4 mr-1.5 sm:mr-2 fill-primary" />
            <span className="text-[10px] sm:text-xs md:text-sm">INS-ACCREDITED PARTNER SINCE 2002</span>
          </Badge>

          <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight animate-fade-in px-2">
            Stop Blending In.
            <br />
            <span className="text-primary bg-clip-text">
              Start Dominating Your Market.
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed px-4">
            We are a 360-degree agency that builds high-ROI campaigns. We handle everything—from national TV & Print to full-funnel Digital—all under one roof.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-3 sm:pt-8 px-4">
            <Button size="lg" className="w-full sm:w-auto text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 animate-pulse-glow">
              Book My Free Strategy Call
              <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6">
              See Our Work
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
