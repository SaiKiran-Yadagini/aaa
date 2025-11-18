import { Card, CardContent } from "@/components/ui/card";
import { Lightbulb, Palette, Radio, Rocket } from "lucide-react";

export const MethodSection = () => {
  const steps = [
    {
      icon: Lightbulb,
      title: "Strategy",
      description: "Deep market analysis and positioning"
    },
    {
      icon: Palette,
      title: "Creative",
      description: "Compelling brand stories that convert"
    },
    {
      icon: Radio,
      title: "Media",
      description: "Multi-channel integrated campaigns"
    },
    {
      icon: Rocket,
      title: "Execute",
      description: "Flawless delivery and optimization"
    }
  ];

  const services = [
    "Advertising & Media Strategy",
    "Branding & Creative Design",
    "Full-Funnel Digital Marketing",
    "Events & BTL Activation",
    "TV, Print, & Radio Production"
  ];

  return (
    <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 md:px-8">
        <div className="max-w-4xl mx-auto text-center mb-10 sm:mb-12 md:mb-16 px-4">
          <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
            The 360° Integrated Pipeline
          </h2>
          <p className="text-lg sm:text-xl text-primary font-semibold mb-3 sm:mb-4">
            One Partner, Total Growth
          </p>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
            We are not a "digital" agency or a "creative" agency. We are your <span className="italic">one</span> strategic partner... One brief, one team, one powerful result.
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 max-w-5xl mx-auto mb-10 sm:mb-12 md:mb-16">
          {steps.map((step, idx) => (
            <Card key={idx} className="bg-card border-border relative animate-fade-in" style={{ animationDelay: `${idx * 100}ms` }}>
              <CardContent className="p-4 sm:p-5 md:p-6 text-center space-y-2 sm:space-y-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
                  <step.icon className="w-5 h-5 sm:w-6 sm:h-7 md:w-7 md:h-7 text-primary" />
                </div>
                <div className="text-xs sm:text-sm text-primary font-mono">STEP {idx + 1}</div>
                <h3 className="text-base sm:text-lg md:text-xl font-bold">{step.title}</h3>
                <p className="text-xs sm:text-sm text-muted-foreground">{step.description}</p>
              </CardContent>
              {/* Arrow connector */}
              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-6 border-t-2 border-r-2 border-primary/30 rotate-45 -translate-y-1/2" />
              )}
            </Card>
          ))}
        </div>

        {/* Services Checklist */}
        <div className="max-w-3xl mx-auto px-4">
          <Card className="bg-card border-primary/20">
            <CardContent className="p-6 sm:p-7 md:p-8">
              <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-center">Our Capabilities</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {services.map((service, idx) => (
                  <div key={idx} className="flex items-center space-x-2 sm:space-x-3 animate-fade-in" style={{ animationDelay: `${idx * 50}ms` }}>
                    <div className="w-5 h-5 sm:w-6 sm:h-6 rounded bg-primary flex items-center justify-center flex-shrink-0">
                      <svg className="w-3 h-3 sm:w-4 sm:h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-sm sm:text-base text-foreground font-medium">{service}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
