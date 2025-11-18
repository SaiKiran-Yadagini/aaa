import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle, TrendingDown, HelpCircle } from "lucide-react";

export const PainPointSection = () => {
  const painPoints = [
    {
      icon: AlertCircle,
      title: "Fragmented Teams",
      description: "Your digital team doesn't talk to your print team. Your brand message is broken. You're wasting money."
    },
    {
      icon: HelpCircle,
      title: "No Real Strategy",
      description: "You're spending on ads but have no full-funnel plan. You're guessing, not growing."
    },
    {
      icon: TrendingDown,
      title: "Vague Results",
      description: "Your current agency talks about 'impressions.' We deliver measurable revenue."
    }
  ];

  return (
    <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 md:px-8">
        <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-8 sm:mb-12 md:mb-16 px-4">
          Is Your Marketing an Investment...
          <br />
          <span className="text-muted-foreground">or Just a Cost?</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 max-w-6xl mx-auto">
          {painPoints.map((point, idx) => (
            <Card key={idx} className="bg-card border-border hover:border-primary/50 transition-all duration-300 animate-fade-in" style={{ animationDelay: `${idx * 100}ms` }}>
              <CardContent className="p-6 sm:p-7 md:p-8 space-y-3 sm:space-y-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <point.icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold">{point.title}</h3>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {point.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
