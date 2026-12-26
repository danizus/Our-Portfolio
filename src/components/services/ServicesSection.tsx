import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ServicesAccordion } from "./ServicesAccordion";

export function ServicesSection() {
  return (
    <section
      id="services"
      className="relative z-20 scroll-mt-20 w-full bg-[#FAFAFA] text-[#09090B]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-12 py-20 md:py-28 lg:py-36">
        {/* Right-Aligned Editorial Header (Server-Rendered) */}
        <div className="flex flex-col items-end text-right mb-12 md:mb-16">
          <ScrollReveal y={12} duration={0.55} amount={0.4}>
            <p className="font-mono text-[11px] sm:text-xs tracking-[0.22em] uppercase text-[#71717A] mb-3">
              SERVICES &amp; CAPABILITIES
            </p>
          </ScrollReveal>

          <h2 className="text-[clamp(2.6rem,11.5vw,5.25rem)] lg:text-[84px] font-black uppercase tracking-[-0.04em] leading-[0.88] text-[#09090B]">
            <span className="block overflow-hidden pb-1">
              <ScrollReveal
                as="span"
                y={36}
                delay={0.05}
                duration={0.65}
                amount={0.4}
                className="block will-change-transform"
              >
                WHAT WE
              </ScrollReveal>
            </span>
            <span className="block overflow-hidden pb-1">
              <ScrollReveal
                as="span"
                y={36}
                delay={0.14}
                duration={0.68}
                amount={0.4}
                className="block will-change-transform"
              >
                CAN DO
              </ScrollReveal>
            </span>
          </h2>
        </div>

        {/* Interactive Accordion Island (keeps all 5 descriptions permanently in SSR HTML) */}
        <ServicesAccordion />
      </div>
    </section>
  );
}
