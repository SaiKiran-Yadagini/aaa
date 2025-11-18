export const LogoMarquee = () => {
  const clients = [
    { name: "Monier Roofing", logo: "/clients/Monier roofing logo.png" },
    { name: "ISDC", logo: "/clients/isdc-logo1.png" },
    { name: "IFINE Interiors", logo: "/clients/IFINE Interiors logo.jpg" },
    { name: "Confident Group", logo: "/clients/Confident group.jpg" },
    { name: "Brillent Printers", logo: "/clients/Brillent printers logo.jpg" },
    { name: "Anu Solar", logo: "/clients/Anu-Solar.jpg" },
    { name: "AWARE", logo: "/clients/AWARE.png" },
    { name: "IAS", logo: "/clients/IAS.png" },
    { name: "Alliance University", logo: "/clients/Alliance university logo.jpg" },
    { name: "GCU", logo: "/clients/GCU.png" },
    { name: "DPDC", logo: "/clients/DPDC.png" },
    { name: "Bhima", logo: "/clients/Bhima.png" }
  ];

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-card border-y border-border">
      <div className="container mx-auto px-4 sm:px-6 md:px-8">
        <h3 className="text-center text-muted-foreground text-sm sm:text-base md:text-lg mb-8 sm:mb-10 md:mb-12 font-medium px-4">
          Trusted by India's Top Brands for 20+ Years
        </h3>
        
        <div className="relative overflow-hidden">
          <div className="flex animate-marquee hover:pause">
            {/* First set */}
            {clients.map((client, idx) => (
              <div
                key={`client-1-${idx}`}
                className="flex-shrink-0 mx-3 sm:mx-4 md:mx-6 lg:mx-8 flex items-center justify-center h-12 sm:h-14 md:h-16 lg:h-20"
              >
                <img
                  src={client.logo}
                  alt={client.name}
                  className="max-h-full max-w-[80px] xs:max-w-[100px] sm:max-w-[120px] md:max-w-[140px] lg:max-w-[150px] w-auto object-contain opacity-60 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0"
                />
              </div>
            ))}
            {/* Duplicate for seamless loop */}
            {clients.map((client, idx) => (
              <div
                key={`client-2-${idx}`}
                className="flex-shrink-0 mx-3 sm:mx-4 md:mx-6 lg:mx-8 flex items-center justify-center h-12 sm:h-14 md:h-16 lg:h-20"
              >
                <img
                  src={client.logo}
                  alt={client.name}
                  className="max-h-full max-w-[80px] xs:max-w-[100px] sm:max-w-[120px] md:max-w-[140px] lg:max-w-[150px] w-auto object-contain opacity-60 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
