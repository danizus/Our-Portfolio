"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/projects";
import { ProjectMockup } from "./ProjectMockups";
import { ArchitectureModal } from "./ArchitectureModal";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function FeaturedEngineeringSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  return (
    <section
      id="work"
      className="relative z-20 scroll-mt-20 w-full bg-[#050505] text-[#FFFFFF] border-t border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-12 py-20 md:py-28 lg:py-36">
        {/* Left-Aligned Header Block */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
          className="flex flex-col items-start text-left mb-14 md:mb-20 lg:mb-28"
        >
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#71717A] mb-3">
            PRODUCTION SYSTEMS
          </p>
          <h2
            className="text-[clamp(2.45rem,10.5vw,5.5rem)] lg:text-8xl font-black uppercase tracking-tighter leading-[0.9] bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(180deg, #FFFFFF 20%, #A1A1AA 100%)",
            }}
          >
            <span className="block">FEATURED</span>
            <span className="block">ENGINEERING</span>
          </h2>
        </motion.div>

        {/* Alternating Zig-Zag Project Rows */}
        <div className="space-y-16 md:space-y-24 lg:space-y-36">
          {PROJECTS.map((project, idx) => {
            const isEven = idx % 2 === 1; // 02, 04 -> text left, mockup right on desktop

            return (
              <article
                key={project.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                {/* Mockup Window (always first on mobile) */}
                <motion.div
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, y: 24, scale: 0.96 }
                  }
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.72, ease: EASE_OUT_EXPO }}
                  className={`group lg:col-span-7 will-change-transform ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="transition-transform duration-300 ease-out group-hover:-translate-y-1">
                    <ProjectMockup id={project.id} />
                  </div>
                </motion.div>

                {/* Project Details Block */}
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.68,
                    delay: prefersReducedMotion ? 0 : 0.1,
                    ease: EASE_OUT_EXPO,
                  }}
                  className={`lg:col-span-5 ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <p className="font-mono text-xs tracking-widest uppercase text-[#71717A]">
                    {project.index} // {project.category}
                  </p>

                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-tight text-[#FFFFFF] mt-2">
                    {project.title}
                  </h3>

                  <p className="text-[#A1A1AA] text-sm sm:text-base leading-relaxed mt-3.5 sm:mt-4">
                    {project.description}
                  </p>

                  <p className="font-mono text-xs text-zinc-300 border-l border-white/20 pl-3 mt-5">
                    {project.metric}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center bg-[#0E0E11] border border-white/10 text-zinc-300 text-xs font-mono px-3 py-1.5 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="group/btn mt-6 sm:mt-7 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-white hover:text-zinc-300 active:scale-[0.98] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded-sm"
                  >
                    <span>View Architecture</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </motion.div>
              </article>
            );
          })}
        </div>
      </div>

      <ArchitectureModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
