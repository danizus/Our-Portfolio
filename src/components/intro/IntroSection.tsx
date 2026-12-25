"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ScrollLitManifesto } from "./ScrollLitManifesto";
import { TechStackMarquee } from "./TechStackMarquee";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function IntroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="intro"
      className="relative z-20 scroll-mt-20 w-full bg-[#050505] text-[#FFFFFF] border-b border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-12 pt-20 md:pt-28 lg:pt-36">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* LEFT COLUMN (5 cols, sticky on desktop) */}
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
              className="font-mono text-xs tracking-[0.2em] uppercase text-[#71717A]"
            >
              WHO WE ARE
            </motion.p>

            <motion.h2
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.08, ease: EASE_OUT_EXPO }}
              className="mt-3 lg:mt-4 text-[clamp(3.25rem,14vw,6rem)] lg:text-8xl font-bold tracking-tight leading-[0.98] bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, #FFFFFF 20%, #A1A1AA 100%)",
              }}
            >
              Intro
            </motion.h2>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.16, ease: EASE_OUT_EXPO }}
              className="mt-6 lg:mt-8 flex flex-wrap items-center gap-2.5 lg:gap-3"
            >
              <span className="inline-flex items-center px-3.5 py-1.5 rounded-full border border-white/15 bg-white/[0.02] text-xs text-zinc-400 tracking-tight">
                0 Account Managers
              </span>
              <span className="inline-flex items-center px-3.5 py-1.5 rounded-full border border-white/15 bg-white/[0.02] text-xs text-zinc-400 tracking-tight">
                100% Direct Engineering
              </span>
            </motion.div>
          </div>

          {/* RIGHT COLUMN (7 cols — Single Existing Matte Manifesto Card) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.12, ease: EASE_OUT_EXPO }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl bg-[#0E0E11] hover:bg-[#18181B]/75 border border-white/[0.08] hover:border-white/[0.14] p-6 sm:p-8 lg:p-12 transition-colors duration-300">
              <ScrollLitManifesto />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Full-width 3-Row Infinite Tech-Stack Marquee directly below Intro grid */}
      <div className="pb-20 md:pb-28 lg:pb-36">
        <TechStackMarquee />
      </div>
    </section>
  );
}
