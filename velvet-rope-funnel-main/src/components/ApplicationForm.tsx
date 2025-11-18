import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, Clock, CheckCircle2, ArrowRight } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export const ApplicationForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    website: "",
    service: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.website || !formData.service) {
      toast.error("Please fill in all required fields");
      return;
    }

    toast.success("Application submitted! We'll respond within 24 hours.");
    console.log("Form submitted:", formData);
  };

  return (
    <section id="apply" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-card">
      <div className="container mx-auto px-4 sm:px-6 md:px-8">
        <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-10 md:mb-12 px-4">
          <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
            Ready to Build Your
            <br />
            <span className="text-primary">Dominant Brand?</span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
            We are an INS-Accredited agency and can only partner with a limited number of clients per quarter. Apply for a free, no-obligation strategy call to see if you qualify for a partnership.
          </p>
        </div>

        <Card className="max-w-2xl mx-auto bg-background border-primary/20 shadow-card">
          <CardContent className="p-4 sm:p-6 md:p-8">
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5 md:space-y-6">
              <div className="space-y-1.5 sm:space-y-2">
                <Label htmlFor="name" className="text-sm sm:text-base">Full Name *</Label>
                <Input
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-card text-sm sm:text-base"
                />
              </div>

              <div className="space-y-1.5 sm:space-y-2">
                <Label htmlFor="email" className="text-sm sm:text-base">Work Email *</Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-card text-sm sm:text-base"
                />
              </div>

              <div className="space-y-1.5 sm:space-y-2">
                <Label htmlFor="website" className="text-sm sm:text-base">Company Website *</Label>
                <Input
                  id="website"
                  type="url"
                  required
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  className="bg-card text-sm sm:text-base"
                  placeholder="https://"
                />
              </div>

              <div className="space-y-1.5 sm:space-y-2">
                <Label htmlFor="service" className="text-sm sm:text-base">What service are you most interested in? *</Label>
                <Select required value={formData.service} onValueChange={(value) => setFormData({ ...formData, service: value })}>
                  <SelectTrigger className="bg-card text-sm sm:text-base">
                    <SelectValue placeholder="Select a service" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="360-integrated">360° Integrated Strategy</SelectItem>
                    <SelectItem value="digital-marketing">Digital Marketing</SelectItem>
                    <SelectItem value="branding-creative">Branding & Creative</SelectItem>
                    <SelectItem value="advertising-media">Advertising & Media</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button type="submit" size="lg" className="w-full text-sm sm:text-base md:text-lg py-5 sm:py-6 animate-pulse-glow">
                Book My Free Strategy Call NOW
                <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
              </Button>

              {/* Trust badges */}
              <div className="grid grid-cols-1 xs:grid-cols-3 gap-3 sm:gap-4 pt-3 sm:pt-4 border-t border-border">
                <div className="flex items-center justify-center xs:justify-start space-x-1.5 sm:space-x-2 text-xs sm:text-sm text-muted-foreground">
                  <Shield className="w-3 h-3 sm:w-4 sm:h-4 text-primary flex-shrink-0" />
                  <span className="text-center xs:text-left">100% Confidential</span>
                </div>
                <div className="flex items-center justify-center xs:justify-start space-x-1.5 sm:space-x-2 text-xs sm:text-sm text-muted-foreground">
                  <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-primary flex-shrink-0" />
                  <span className="text-center xs:text-left">No-Obligation</span>
                </div>
                <div className="flex items-center justify-center xs:justify-start space-x-1.5 sm:space-x-2 text-xs sm:text-sm text-muted-foreground">
                  <Clock className="w-3 h-3 sm:w-4 sm:h-4 text-primary flex-shrink-0" />
                  <span className="text-center xs:text-left">24hr Response</span>
                </div>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
