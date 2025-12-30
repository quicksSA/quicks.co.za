import { Shield, Lock, UserCheck, X } from "lucide-react";

const TrustSafety = () => {
  const trustPoints = [
    {
      icon: Shield,
      text: "Local professionals",
    },
    {
      icon: Lock,
      text: "No customer details shared publicly",
    },
    {
      icon: UserCheck,
      text: "You choose who to work with",
    },
    {
      icon: X,
      text: "Stop anytime",
    },
  ];

  return (
    <section className="py-8 sm:py-12 md:py-16 bg-muted/30">
      <div className="container px-4 sm:px-6">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-center mb-6 sm:mb-8 md:mb-12">
          Trust & Safety
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6 max-w-4xl mx-auto">
          {trustPoints.map((point, index) => {
            const Icon = point.icon;
            return (
              <div
                key={index}
                className="flex flex-col items-center text-center p-3 sm:p-4 rounded-lg bg-card border border-border/50"
              >
                <Icon className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-primary mb-1 sm:mb-2 flex-shrink-0" />
                <p className="text-[10px] sm:text-xs md:text-sm text-foreground font-medium mt-1 sm:mt-2 leading-tight">
                  {point.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TrustSafety;

