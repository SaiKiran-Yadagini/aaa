export const LegacyTimeline = () => {
  const milestones = [
    { year: "2002", event: "AA Advertising is Born", highlight: "Founded" },
    { year: "2005", event: "Became INS Accredited", highlight: "Accredited" },
    { year: "2010", event: "Launched Major Client Nationally", highlight: "National" },
    { year: "2015", event: "Grew to 100+ Clients", highlight: "100+ Clients" },
    { year: "2020", event: "Mastered Full-Funnel Digital", highlight: "Digital Mastery" },
    { year: "2025", event: "Your Partner for the Next Decade", highlight: "Future Ready" }
  ];

  return (
    <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-card relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] sm:w-[600px] md:w-[800px] h-[400px] sm:h-[600px] md:h-[800px] bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-3 sm:mb-4 px-4">
          20+ Years of Building
          <br />
          <span className="text-primary bg-clip-text">Market Leaders</span>
        </h2>
        <p className="text-center text-muted-foreground text-sm sm:text-base md:text-lg mb-10 sm:mb-12 md:mb-16 max-w-2xl mx-auto px-4">
          A journey of innovation, growth, and excellence in advertising
        </p>

        <div className="max-w-7xl mx-auto">
          {/* Desktop Timeline - Horizontal with cards */}
          <div className="hidden lg:block relative">
            {/* Animated timeline line */}
            <div className="absolute top-32 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
            <div className="absolute top-32 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent animate-pulse" style={{ width: '100%' }} />
            
            <div className="grid grid-cols-6 gap-4 relative">
              {milestones.map((milestone, idx) => (
                <div 
                  key={idx} 
                  className="group relative animate-fade-in" 
                  style={{ animationDelay: `${idx * 150}ms` }}
                >
                  {/* Timeline marker */}
                  <div className="absolute top-32 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                    <div className="w-4 h-4 rounded-full bg-primary ring-4 ring-primary/20 ring-offset-4 ring-offset-card group-hover:scale-125 transition-transform duration-300" />
                  </div>
                  
                  {/* Card */}
                  <div className="mt-40 bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-6 h-[280px] flex flex-col justify-between hover:border-primary/50 hover:bg-card/70 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 group-hover:-translate-y-2">
                    <div>
                      <div className="inline-block px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold mb-4">
                        {milestone.highlight}
                      </div>
                      {/* Creative Year Display */}
                      <div className="relative mb-4">
                        <div className="relative inline-block">
                          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-primary/10 to-transparent rounded-lg blur-xl group-hover:blur-2xl transition-all" />
                          <div className="relative bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 rounded-lg px-4 py-3 group-hover:border-primary/40 transition-all">
                            <div className="flex items-baseline gap-1">
                              <span className="text-4xl font-black text-primary tracking-tight group-hover:scale-110 transition-transform inline-block">
                                {milestone.year.slice(2)}
                              </span>
                              <span className="text-lg font-bold text-primary/60">'</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-xs text-muted-foreground/70 font-mono mt-2 ml-1">
                          {milestone.year}
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {milestone.event}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile/Tablet Timeline - Vertical */}
          <div className="lg:hidden space-y-6 sm:space-y-8">
            {milestones.map((milestone, idx) => (
              <div 
                key={idx} 
                className="relative pl-6 sm:pl-8 animate-fade-in"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                {/* Vertical line */}
                {idx !== milestones.length - 1 && (
                  <div className="absolute left-2.5 sm:left-3 top-10 sm:top-12 bottom-0 w-0.5 bg-gradient-to-b from-primary/50 to-transparent" />
                )}
                
                {/* Marker */}
                <div className="absolute left-0 top-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-primary ring-2 sm:ring-4 ring-primary/20 ring-offset-1 sm:ring-offset-2 ring-offset-card flex items-center justify-center">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-card" />
                </div>
                
                {/* Content card */}
                <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl p-4 sm:p-5 md:p-6 hover:border-primary/50 hover:bg-card/70 transition-all duration-300">
                  <div className="mb-3 sm:mb-4">
                    <div className="inline-block px-2 sm:px-3 py-0.5 sm:py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] sm:text-xs font-semibold mb-2 sm:mb-3">
                      {milestone.highlight}
                    </div>
                    {/* Creative Year Display */}
                    <div className="relative mb-2 sm:mb-3">
                      <div className="relative inline-block">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-primary/10 to-transparent rounded-lg blur-lg" />
                        <div className="relative bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 rounded-lg px-2.5 sm:px-3 py-1.5 sm:py-2">
                          <div className="flex items-baseline gap-0.5 sm:gap-1">
                            <span className="text-2xl sm:text-3xl font-black text-primary tracking-tight">
                              {milestone.year.slice(2)}
                            </span>
                            <span className="text-sm sm:text-base font-bold text-primary/60">'</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-[10px] sm:text-xs text-muted-foreground/70 font-mono mt-1 sm:mt-1.5 ml-1">
                        {milestone.year}
                      </div>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-foreground leading-relaxed">
                    {milestone.event}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
