import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";

export const LeadershipSection = () => {
  return (
    <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 md:px-8">
        <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-10 sm:mb-12 md:mb-16 px-4">
          Meet the Leadership
        </h2>

        <div className="max-w-5xl mx-auto">
          <Card className="bg-card border-border overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
              {/* Founder Image */}
              <div className="bg-gradient-to-br from-primary/10 to-background flex items-center justify-center p-8 sm:p-10 md:p-12 order-2 md:order-1">
                <div className="w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-full overflow-hidden bg-gradient-to-br from-primary/30 to-primary/10 flex items-center justify-center ring-4 ring-primary/20">
                  <img 
                    src="/founder.jpg" 
                    alt="Jaijo Joseph - Managing Director" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Quote content */}
              <CardContent className="p-6 sm:p-8 md:p-10 lg:p-12 flex flex-col justify-center space-y-4 sm:space-y-5 md:space-y-6 order-1 md:order-2">
                <Quote className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-primary" />
                
                <blockquote className="text-sm sm:text-base md:text-lg leading-relaxed text-muted-foreground italic">
                  "In 20+ years, technology has changed, but the principles of building a dominant brand have not. Our 360° approach is our proven philosophy. We are not just your agency; we are your strategic partner for life."
                </blockquote>

                <div className="border-t border-border pt-4 sm:pt-5 md:pt-6">
                  <div className="font-bold text-lg sm:text-xl mb-1">Jaijo Joseph</div>
                  <div className="text-primary font-medium text-sm sm:text-base">MD</div>
                  <div className="text-xs sm:text-sm text-muted-foreground mt-2">
                    AA Advertising & Communications
                  </div>
                </div>
              </CardContent>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};
