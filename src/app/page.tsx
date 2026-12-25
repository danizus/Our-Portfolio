import { Navbar } from "@/components/hero/Navbar";
import { HeroSection } from "@/components/hero/HeroSection";
import { IntroSection } from "@/components/intro/IntroSection";
import { ServicesSection } from "@/components/services/ServicesSection";
import { FeaturedEngineeringSection } from "@/components/projects/FeaturedEngineeringSection";
import { BreakItSection } from "@/components/playground/BreakItSection";
import { ContactFooterSection } from "@/components/contact/ContactFooterSection";
import { StructuredData } from "@/components/seo/StructuredData";

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-x-clip bg-[#FAFAFA] text-[#09090B]">
      <StructuredData />
      <Navbar />
      <HeroSection />
      <IntroSection />
      <ServicesSection />
      <FeaturedEngineeringSection />
      <BreakItSection />
      <ContactFooterSection />
    </main>
  );
}
