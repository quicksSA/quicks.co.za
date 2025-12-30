import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import WhatsAppMockup from "./WhatsAppMockup";
import TestimonialCard from "./TestimonialCard";
import TrustBadge from "./TrustBadge";

const HeroSection = () => {
  const whatsappCustomerUrl = "https://wa.me/1234567890?text=Hi%20Quicks.co.za";
  const whatsappPlumberUrl = "https://wa.me/1234567890?text=Hi%20Quicks.co.za%2C%20I%27m%20a%20plumber";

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
                Get 5 Plumbers in Your Area{" "}
                <span className="text-primary">Bidding for Your Job in 90 Seconds</span>
              </h1>
              <p className="text-xs sm:text-sm md:text-base text-muted-foreground max-w-md mx-auto lg:mx-0 px-2 sm:px-0">
                Send only 1 message and up to 5 plumbers in your area will bid to give you the best price in at least 90 seconds. Compare quotes instantly. Save money. Choose the best deal — all on WhatsApp.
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
                  <span className="whitespace-nowrap">Get 5 Quotes Now (Free)</span>
                </a>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto text-sm sm:text-base"
                asChild
              >
                <a href={whatsappPlumberUrl} target="_blank" rel="noopener noreferrer">
                  I'm a plumber
                </a>
              </Button>
            </div>

            {/* Trust Badge */}
            <div className="px-2 sm:px-0">
              <TrustBadge />
            </div>

            {/* Testimonials - Mobile: horizontal scroll, Desktop: grid */}
            <div className="px-2 sm:px-0">
              <div className="flex gap-2 sm:gap-3 overflow-x-auto pb-2 lg:grid lg:grid-cols-2 lg:overflow-visible scrollbar-hide -mx-2 sm:mx-0 px-2 sm:px-0">
                <div className="min-w-[220px] sm:min-w-[240px] lg:min-w-0">
                  <TestimonialCard
                    quote="I got 4 quotes in minutes and picked the best one without calling anyone."
                    author="Thabo"
                    role="customer"
                    location="Johannesburg"
                  />
                </div>
                <div className="min-w-[220px] sm:min-w-[240px] lg:min-w-0">
                  <TestimonialCard
                    quote="This saved me so much time. I didn't chase plumbers — they came to me."
                    author="Lerato"
                    role="customer"
                    location="Pretoria"
                  />
                </div>
                <div className="min-w-[220px] sm:min-w-[240px] lg:min-w-0">
                  <TestimonialCard
                    quote="These are real customers. Whoever responds fast gets the job."
                    author="Mike"
                    role="plumber"
                    location="Sandton"
                  />
                </div>
                <div className="min-w-[220px] sm:min-w-[240px] lg:min-w-0">
                  <TestimonialCard
                    quote="I stopped wasting money on ads. This brings serious leads."
                    author="Kabelo"
                    role="plumber"
                    location="Plumbing Business Owner"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right: WhatsApp Mockup */}
          <div className="flex-shrink-0 flex justify-center mt-4 sm:mt-6 lg:mt-0">
            <WhatsAppMockup />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
