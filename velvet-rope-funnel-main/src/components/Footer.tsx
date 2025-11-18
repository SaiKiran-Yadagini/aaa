export const Footer = () => {
  return (
    <footer className="py-8 sm:py-10 md:py-12 bg-background border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 md:px-8">
        <div className="text-center space-y-4 sm:space-y-5 md:space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-center gap-3 sm:gap-4 md:gap-6">
            <img 
              src="/logo-dark.png" 
              alt="AA Advertising & Communications" 
              className="h-12 sm:h-14 md:h-16 lg:h-20 w-auto object-contain"
            />
            <div className="text-center md:text-left">
              <div className="text-sm sm:text-base md:text-lg lg:text-xl font-bold tracking-tight leading-tight">
                AA ADVERTISING &<br />
                COMMUNICATIONS<br />
                <span className="text-xs sm:text-sm font-normal">PVT. LTD.</span>
              </div>
              <div className="text-[10px] sm:text-xs font-semibold text-primary mt-1">
                INS ACCREDITED ADVERTISING AGENCY
              </div>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground px-4">
            © 2025 AA Advertising & Communications Pvt. Ltd. All rights reserved.
          </p>
          <p className="text-xs sm:text-sm font-semibold text-primary">
            INS Accredited Since 2002
          </p>
          <div className="text-xs sm:text-sm text-muted-foreground space-y-1 px-4">
            <p>info@aaa.net.in</p>
            <p className="break-words">#27, AA Towers, MSR Main Road, Mathikere, Bangalore - 560 054</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
