import { PROJECTS } from "@/data/projects";
import { FeaturedEngineeringShowcase } from "./FeaturedEngineeringShowcase";

export function FeaturedEngineeringSection() {
  return (
    <section
      id="work"
      className="relative z-20 scroll-mt-20 w-full bg-[#050505] text-[#FFFFFF] border-t border-white/[0.08]"
    >
      <FeaturedEngineeringShowcase projects={PROJECTS} />
    </section>
  );
}
