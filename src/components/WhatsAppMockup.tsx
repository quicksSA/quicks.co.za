import { CheckCheck } from "lucide-react";

const WhatsAppMockup = () => {
  return (
    <div className="w-full max-w-[240px] sm:max-w-[280px] mx-auto">
      {/* Phone frame */}
      <div className="bg-secondary rounded-[1.5rem] sm:rounded-[2rem] p-1.5 sm:p-2 shadow-lifted">
        {/* Screen */}
        <div className="bg-card rounded-[1.2rem] sm:rounded-[1.5rem] overflow-hidden">
          {/* WhatsApp header */}
          <div className="bg-primary px-2 sm:px-3 py-1.5 sm:py-2 flex items-center gap-1.5 sm:gap-2">
            <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-primary-foreground/20 flex items-center justify-center flex-shrink-0">
                <span className="text-primary-foreground text-[10px] sm:text-xs font-bold">Q</span>
            </div>
            <div className="min-w-0">
              <p className="text-primary-foreground text-xs sm:text-sm font-semibold truncate">Quicks.co.za</p>
              <p className="text-primary-foreground/70 text-[9px] sm:text-[10px]">Online</p>
            </div>
          </div>

          {/* Chat area */}
          <div className="bg-[hsl(142_30%_95%)] p-1.5 sm:p-2 space-y-1.5 sm:space-y-2 min-h-[160px] sm:min-h-[200px]">
            {/* Customer message */}
            <div className="flex justify-end">
              <div className="bg-primary/10 rounded-lg rounded-tr-sm p-1.5 sm:p-2 max-w-[85%] shadow-sm">
                <p className="text-[10px] sm:text-[11px] text-foreground leading-tight">
                  Hi, I need a plumber in Sandton today. Burst pipe.
                </p>
                <div className="flex items-center justify-end gap-0.5 sm:gap-1 mt-0.5">
                  <span className="text-[8px] sm:text-[9px] text-muted-foreground">10:30</span>
                  <CheckCheck className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-primary" />
                </div>
              </div>
            </div>

            {/* System reply */}
            <div className="flex justify-start">
              <div className="bg-card rounded-lg rounded-tl-sm p-1.5 sm:p-2 max-w-[85%] shadow-sm">
                <p className="text-[10px] sm:text-[11px] text-foreground leading-tight">
                  ✅ Request sent. Up to 5 plumbers will contact you shortly.
                </p>
                <div className="flex items-center gap-0.5 sm:gap-1 mt-0.5">
                  <span className="text-[8px] sm:text-[9px] text-muted-foreground">10:30</span>
                </div>
              </div>
            </div>

            {/* Plumber 1 - blurred */}
            <div className="flex justify-start">
              <div className="bg-card rounded-lg rounded-tl-sm p-1.5 sm:p-2 max-w-[85%] shadow-sm opacity-60 blur-[1px]">
                <p className="text-[10px] sm:text-[11px] text-foreground leading-tight">
                  Hi, I'm Mike the plumber, available now
                </p>
                <div className="flex items-center gap-0.5 sm:gap-1 mt-0.5">
                  <span className="text-[8px] sm:text-[9px] text-muted-foreground">10:31</span>
                </div>
              </div>
            </div>

            {/* Plumber 2 - blurred */}
            <div className="flex justify-start">
              <div className="bg-card rounded-lg rounded-tl-sm p-1.5 sm:p-2 max-w-[85%] shadow-sm opacity-60 blur-[1px]">
                <p className="text-[10px] sm:text-[11px] text-foreground leading-tight">
                  Hello, I can assist in 30 mins
                </p>
                <div className="flex items-center gap-0.5 sm:gap-1 mt-0.5">
                  <span className="text-[8px] sm:text-[9px] text-muted-foreground">10:32</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatsAppMockup;
