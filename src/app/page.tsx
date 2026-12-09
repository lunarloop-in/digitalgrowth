import { Hero } from "@/components/sections/Hero";
import { LogoStrip } from "@/components/sections/LogoStrip";
import { ValueProps } from "@/components/sections/ValueProps";
import { ServicesSnapshot } from "@/components/sections/ServicesSnapshot";
import { LocalResultsShowcase } from "@/components/sections/LocalResultsShowcase";
import { Testimonials } from "@/components/sections/Testimonials";
import { BookingSection } from "@/components/sections/BookingSection";

/**
 * Primary agency landing page engineered for immediate local authority and discovery call conversion.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <LogoStrip />
      <ValueProps />
      <ServicesSnapshot />
      <LocalResultsShowcase />
      <Testimonials />
      <BookingSection />
    </>
  );
}
