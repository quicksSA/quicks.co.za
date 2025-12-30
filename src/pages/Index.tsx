import HeroSection from "@/components/HeroSection";
import HowItWorks from "@/components/HowItWorks";
import TrustSafety from "@/components/TrustSafety";
import { Helmet } from "react-helmet-async";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Quicks.co.za - Get 5 Plumbers Bidding for Your Job in 90 Seconds</title>
        <meta
          name="description"
          content="Get 5 plumbers in your area bidding for your job in at least 90 seconds. Send only 1 message and up to 5 plumbers will bid to give you the best price. Compare quotes instantly. Save money. Choose the best deal on WhatsApp."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <link rel="canonical" href="https://quicks.co.za" />
      </Helmet>
      <main>
        <HeroSection />
        <HowItWorks />
        <TrustSafety />
      </main>
    </>
  );
};

export default Index;
