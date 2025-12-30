import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import WhatsAppMockup from "./WhatsAppMockup";
import TestimonialCard from "./TestimonialCard";
import TrustBadge from "./TrustBadge";

const HeroSection = () => {
  const whatsappCustomerUrl = "https://wa.me/27787914905?text=Hi%2C%20I%20need%20a%20plumber";
  const whatsappPlumberUrl = "https://wa.me/27787914905?text=Hi%20Quicks.co.za%2C%20I%27m%20a%20plumber";

  return (
    <section className="min-h-[100dvh] flex flex-col bg-[linear-gradient(135deg,hsl(var(--background))_0%,hsl(142_30%_95%)_100%)]">
      <div className="container flex-1 flex flex-col py-3 sm:py-4 md:py-6 px-4 sm:px-6">
        {/* Logo */}
        <header className="flex items-center justify-center mb-3 sm:mb-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xs sm:text-sm">🔧</span>
            </div>
            <span className="text-lg sm:text-xl font-bold text-foreground">Quicks.co.za</span>
          </div>
        </header>

        {/* Main content */}
        <div className="flex-1 flex flex-col lg:flex-row lg:items-center lg:gap-8 xl:gap-12">
          {/* Left: Text content */}
          <div className="flex-1 text-center lg:text-left space-y-3 sm:space-y-4">
            {/* Headline */}
            <div className="space-y-2">
              <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold text-foreground leading-tight text-balance px-2 sm:px-0">
                Get up to 5 plumber quotes fast — without calling around
              </h1>
              <p className="text-xs sm:text-sm md:text-base text-muted-foreground max-w-md mx-auto lg:mx-0 px-2 sm:px-0">
                Local plumbers in your area see your request at the same time. Only the first 5 can contact you — you choose the best.
              </p>
              <p className="text-xs sm:text-sm font-medium text-primary px-2 sm:px-0">
                ⚡ Plumbers respond within minutes — first 5 only
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 justify-center lg:justify-start px-2 sm:px-0">
              <Button
                variant="whatsapp"
                size="lg"
                className="w-full sm:w-auto text-sm sm:text-base"
                asChild
              >
                <a href={whatsappCustomerUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="whitespace-nowrap">Get plumber quotes on WhatsApp</span>
                </a>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto text-sm sm:text-base"
                asChild
              >
                <a href={whatsappPlumberUrl} target="_blank" rel="noopener noreferrer">
                  I'm a plumber → get plumbing jobs
                </a>
              </Button>
            </div>

            {/* WhatsApp Mockup - Mobile: show after CTA */}
            <div className="flex-shrink-0 flex justify-center mt-4 sm:mt-6 lg:hidden">
              <WhatsAppMockup />
            </div>

            {/* Pain Points */}
            <div className="px-2 sm:px-0">
              <ul className="flex flex-wrap gap-2 sm:gap-3 justify-center lg:justify-start text-xs sm:text-sm text-muted-foreground">
                <li>❌ Calling 10 plumbers</li>
                <li>❌ No answers or late replies</li>
                <li>❌ Unclear pricing</li>
                <li>❌ Wasting time comparing</li>
              </ul>
            </div>

            {/* How it works (3 steps - micro) */}
            <div className="px-2 sm:px-0">
              <div className="space-y-2 sm:space-y-3">
                <h3 className="text-sm sm:text-base font-semibold text-foreground">How it works</h3>
                <ol className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-muted-foreground">
                  <li className="flex gap-2">
                    <span className="font-semibold text-primary">1.</span>
                    <span>Send one WhatsApp message</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="font-semibold text-primary">2.</span>
                    <span>Local plumbers get notified instantly</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="font-semibold text-primary">3.</span>
                    <span>Up to 5 contact you — you choose</span>
                  </li>
                </ol>
              </div>
            </div>

            {/* Trust Signals */}
            <div className="px-2 sm:px-0">
              <TrustBadge />
            </div>

            {/* Reviews */}
            <div className="px-2 sm:px-0">
              <div className="space-y-3 sm:space-y-4">
                <TestimonialCard
                  quote="I got 4 plumbers calling me within 5 minutes. Picked the best price and it was done the same day."
                  author=""
                  role="customer"
                />
                <TestimonialCard
                  quote="These are real customers. No ads, no chasing — I just call and quote."
                  author=""
                  role="plumber"
                />
              </div>
            </div>
          </div>

          {/* Right: WhatsApp Mockup - Desktop */}
          <div className="hidden lg:flex flex-shrink-0 justify-center">
            <WhatsAppMockup />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
