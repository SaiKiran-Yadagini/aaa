import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const ProofSection = () => {
  const projects = [
    {
      client: "Leading FMCG Brand",
      service: "Full Brand Launch (TV + Digital)",
      description: "Nationwide campaign reaching 50M+ consumers, 3x ROI in first quarter"
    },
    {
      client: "Tech Startup Unicorn",
      service: "Digital Marketing & Lead-Gen",
      description: "Generated 10,000+ qualified B2B leads, 45% conversion rate"
    },
    {
      client: "Premium Auto Manufacturer",
      service: "National Event Activation",
      description: "Pan-India launch event series, 500+ dealers, 15K+ test drives"
    }
  ];

  return (
    <section id="proof" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-card">
      <div className="container mx-auto px-4 sm:px-6 md:px-8">
        <div className="text-center mb-10 sm:mb-12 md:mb-16 px-4">
          <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4">
            Proof, Not Promises.
          </h2>
          <p className="text-lg sm:text-xl text-primary font-semibold">Here's Our Work.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 max-w-6xl mx-auto">
          {projects.map((project, idx) => (
            <Card key={idx} className="bg-background border-border overflow-hidden hover:border-primary/50 transition-all duration-300 animate-fade-in" style={{ animationDelay: `${idx * 100}ms` }}>
              {/* Placeholder image area */}
              <div className="h-40 sm:h-44 md:h-48 bg-gradient-to-br from-primary/20 to-background flex items-center justify-center">
                <div className="text-4xl sm:text-5xl md:text-6xl font-bold text-primary/30">
                  {idx + 1}
                </div>
              </div>
              
              <CardContent className="p-4 sm:p-5 md:p-6 space-y-3 sm:space-y-4">
                <Badge variant="secondary" className="text-[10px] sm:text-xs">
                  {project.service}
                </Badge>
                <h3 className="text-lg sm:text-xl font-bold">{project.client}</h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {project.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
