import { MessageSquare, CheckCircle, UserPlus, Zap } from "lucide-react";

const HowItWorks = () => {
  const customerSteps = [
    {
      icon: MessageSquare,
      title: "Send one WhatsApp message",
      description: "Describe your plumbing problem and location",
    },
    {
      icon: CheckCircle,
      title: "Get up to 5 fast quotes",
      description: "Available plumbers respond quickly",
    },
    {
      icon: CheckCircle,
      title: "Choose the best plumber",
      description: "Compare options and decide fast",
    },
  ];

  const plumberSteps = [
    {
      icon: UserPlus,
      title: "Join via WhatsApp",
      description: "No app, no dashboard",
    },
    {
      icon: MessageSquare,
      title: "Receive real job requests",
      description: "Only from people actively looking",
    },
    {
      icon: Zap,
      title: "Win work by responding fast",
      description: "Fair access — no bidding wars",
    },
  ];

  return (
    <section className="py-8 sm:py-12 md:py-16 bg-background">
      <div className="container px-4 sm:px-6">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-center mb-6 sm:mb-8 md:mb-12">
          How It Works
        </h2>

        <div className="grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-12">
          {/* For Customers */}
          <div className="space-y-4 sm:space-y-6">
            <div className="text-center md:text-left">
              <h3 className="text-lg sm:text-xl md:text-2xl font-semibold mb-1 sm:mb-2">For Customers</h3>
              <p className="text-xs sm:text-sm text-muted-foreground">
                No endless calls. No chasing.
              </p>
            </div>
            <div className="space-y-3 sm:space-y-4">
              {customerSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div
                    key={index}
                    className="flex gap-3 sm:gap-4 items-start p-3 sm:p-4 rounded-lg bg-card border border-border/50 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                      </div>
                      <div className="mt-1 sm:mt-2 text-[10px] sm:text-xs font-bold text-primary text-center">
                        {index + 1}
                      </div>
                    </div>
                    <div className="flex-1 pt-0.5 sm:pt-1">
                      <h4 className="font-semibold text-xs sm:text-sm md:text-base mb-0.5 sm:mb-1">
                        {step.title}
                      </h4>
                      <p className="text-[11px] sm:text-xs md:text-sm text-muted-foreground leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* For Plumbers */}
          <div className="space-y-4 sm:space-y-6">
            <div className="text-center md:text-left">
              <h3 className="text-lg sm:text-xl md:text-2xl font-semibold mb-1 sm:mb-2">For Plumbers</h3>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Get high-quality leads instantly
              </p>
            </div>
            <div className="space-y-3 sm:space-y-4">
              {plumberSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div
                    key={index}
                    className="flex gap-3 sm:gap-4 items-start p-3 sm:p-4 rounded-lg bg-card border border-border/50 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                      </div>
                      <div className="mt-1 sm:mt-2 text-[10px] sm:text-xs font-bold text-primary text-center">
                        {index + 1}
                      </div>
                    </div>
                    <div className="flex-1 pt-0.5 sm:pt-1">
                      <h4 className="font-semibold text-xs sm:text-sm md:text-base mb-0.5 sm:mb-1">
                        {step.title}
                      </h4>
                      <p className="text-[11px] sm:text-xs md:text-sm text-muted-foreground leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;

