"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { SplitBackgrounds } from "./SplitBackgrounds";
import { RoleCard } from "./RoleCard";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

type MobileFocus = "both" | "hassan" | "daniyal";

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollToTarget } = useSmoothScroll();

  const [isDesktopPointer, setIsDesktopPointer] = useState(false);
  const [heroInView, setHeroInView] = useState(true);
  const [mobileFocus, setMobileFocus] = useState<MobileFocus>("both");
  const [hasTappedMobile, setHasTappedMobile] = useState(false);
  const [isAiActive, setIsAiActive] = useState(false);
  const [isPlatformActive, setIsPlatformActive] = useState(false);

  // Pause Hero SVG pulses automatically when scrolled off-screen
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setHeroInView(entry.isIntersecting),
      { threshold: 0.02 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const toggleMobileFocus = (side: "hassan" | "daniyal") => {
    setHasTappedMobile(true);
    setMobileFocus((prev) => (prev === side ? "both" : side));
  };

  // Detect fine pointer + desktop width (>= 1024px)
  useEffect(() => {
    const check = () => {
      const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
      const wide = window.innerWidth >= 1024;
      setIsDesktopPointer(fine && wide);
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Desktop hover OR mobile segmented toggle drives the same smooth spring engine
  const isSplitInteractive =
    !prefersReducedMotion && (isDesktopPointer || mobileFocus !== "both");

  const rawX = useMotionValue(0.5);
  const rawY = useMotionValue(0);

  const smoothX = useSpring(rawX, { stiffness: 125, damping: 24, mass: 0.72 });
  const smoothY = useSpring(rawY, { stiffness: 125, damping: 24, mass: 0.72 });

  // Sync mobile toggle state into spring target on < lg screens
  useEffect(() => {
    if (isDesktopPointer) return;
    if (mobileFocus === "hassan") {
      rawX.set(0.08);
      setIsAiActive(true);
      setIsPlatformActive(false);
    } else if (mobileFocus === "daniyal") {
      rawX.set(0.92);
      setIsAiActive(false);
      setIsPlatformActive(true);
    } else {
      rawX.set(0.5);
      setIsAiActive(false);
      setIsPlatformActive(false);
    }
    rawY.set(0);
  }, [isDesktopPointer, mobileFocus, rawX, rawY]);

  // Delta: -1 (Hassan focus) -> 0 (balanced) -> +1 (Daniyal focus)
  const delta = useTransform(smoothX, (x) => (x - 0.5) * 2);

  // Inverse expansion: left focus expands #FAFAFA right (50% -> 86%), right focus expands #F4F6F9 left (50% -> 14%)
  const splitPct = useTransform(delta, (d) => Math.max(14, Math.min(86, 50 - d * 36)));

  const bottomLeftClip = useTransform(splitPct, (v) => `inset(0 ${(100 - v).toFixed(2)}% 0 0)`);
  const bottomRightClip = useTransform(splitPct, (v) => `inset(0 0 0 ${v.toFixed(2)}%)`);

  // Portrait counter-parallax shift pulling the active engineer toward center spotlight
  const portraitShiftX = useTransform(delta, (d) =>
    isSplitInteractive ? -d * (isDesktopPointer ? 30 : 22) : 0
  );

  // Dual-layer vivid vs ghosted monochrome portrait clip paths
  const portraitLeftClip = useTransform(delta, (d) => {
    if (!isSplitInteractive || d <= 0) return "inset(0 50% 0 0)";
    const rightInset = 50 + d * 50;
    return `inset(0 ${rightInset.toFixed(2)}% 0 0)`;
  });

  const portraitRightClip = useTransform(delta, (d) => {
    if (!isSplitInteractive || d >= 0) return "inset(0 0 0 50%)";
    const leftInset = 50 + -d * 50;
    return `inset(0 0 0 ${leftInset.toFixed(2)}%)`;
  });

  const leftOpacity = useTransform(delta, (d) =>
    Math.max(0.14, Math.min(1, 1 - Math.max(0, d) * 0.86))
  );
  const rightOpacity = useTransform(delta, (d) =>
    Math.max(0.14, Math.min(1, 1 - Math.max(0, -d) * 0.86))
  );
  const leftScale = useTransform(delta, (d) => 1 + Math.max(0, -d) * 0.03);
  const rightScale = useTransform(delta, (d) => 1 + Math.max(0, d) * 0.03);
  const roleShiftX = useTransform(delta, (d) => -d * 9);

  const bridgeOpacity = useTransform(delta, (d) =>
    isSplitInteractive ? Math.max(0.38, 1 - Math.abs(d) * 0.6) : 1
  );

  // Fade ghost layer to 0 at 50/50 rest so zero pale-gray fringe bleeds behind hair
  const ghostOpacity = useTransform(delta, (d) =>
    isSplitInteractive ? Math.min(0.22, Math.abs(d) * 0.44) : 0
  );

  useEffect(() => {
    if (!isDesktopPointer || prefersReducedMotion) return;
    return delta.on("change", (d) => {
      const nextAi = d < -0.12;
      const nextPlatform = d > 0.12;
      setIsAiActive((prev) => (prev !== nextAi ? nextAi : prev));
      setIsPlatformActive((prev) => (prev !== nextPlatform ? nextPlatform : prev));
    });
  }, [delta, isDesktopPointer, prefersReducedMotion]);

  // Scroll-linked depth animation
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const copyScrollOpacity = useTransform(scrollYProgress, [0, 0.42], [1, 0]);
  const copyScrollY = useTransform(scrollYProgress, [0, 0.42], [0, -26]);
  const portraitScrollScale = useTransform(scrollYProgress, [0, 0.85], [1, 0.92]);
  const portraitScrollY = useTransform(scrollYProgress, [0, 0.85], [0, -40]);
  const cueScrollOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!isDesktopPointer || prefersReducedMotion || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const rawRelX = (e.clientX - rect.left) / rect.width;
    const mappedX = Math.max(0, Math.min(1, (rawRelX - 0.26) / 0.48));
    const relY = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height - 0.5) * 2));
    rawX.set(mappedX);
    rawY.set(relY);
  };

  const handleMouseLeave = () => {
    if (!isDesktopPointer || prefersReducedMotion) return;
    rawX.set(0.5);
    rawY.set(0);
  };

  return (
    <section
      id="top"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative z-10 w-full min-h-0 lg:h-[calc(100svh-4rem)] lg:min-h-[636px] lg:max-h-[836px] bg-[#FAFAFA] overflow-hidden flex flex-col justify-between border-b border-[#E5E7EB]"
    >
      {/* 1. CONNECTED SPLIT BACKGROUNDS: Always visible behind portrait on mobile, tablet & desktop */}
      <SplitBackgrounds
        splitPct={splitPct}
        delta={delta}
        mouseY={smoothY}
        isAiActive={isAiActive && heroInView}
        isPlatformActive={isPlatformActive && heroInView}
        isInteractive={isSplitInteractive}
      />

      {/* 2. TOP HEADLINE + MOBILE SEGMENTED TOGGLE */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { opacity: copyScrollOpacity, y: copyScrollY }
        }
        className="relative z-30 pt-5 sm:pt-6 md:pt-8 lg:pt-9 px-5 sm:px-8 text-center max-w-[820px] mx-auto will-change-transform"
      >
        <motion.h1
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.62, ease: EASE_OUT_EXPO }}
          className="text-[clamp(1.75rem,7vw,2.65rem)] lg:text-[44px] font-bold tracking-[-0.04em] leading-[1.08] text-[#222222]"
        >
          Two Engineers.{" "}
          <span className="text-[#757575] font-medium">Zero Agency Bloat.</span>
        </motion.h1>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.06, ease: EASE_OUT_EXPO }}
          className="mt-2 text-sm sm:text-[15px] text-[#52525B] max-w-[560px] mx-auto leading-relaxed"
        >
          We design and build practical AI software, workflow automation, and web apps that save your team hours every week.
        </motion.p>

        {/* Direct Client Navigation CTAs */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.11, ease: EASE_OUT_EXPO }}
          className="mt-3 flex flex-wrap items-center justify-center gap-2.5"
        >
          <a
            href="#work"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget("#work");
            }}
            className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#09090B] hover:bg-[#27272A] text-white text-xs sm:text-[13px] font-semibold transition-all active:scale-[0.98]"
          >
            <span>See Our Projects</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget("#contact");
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/95 hover:bg-white border border-[#D4D4D8] text-[#09090B] text-xs sm:text-[13px] font-medium transition-all active:scale-[0.98]"
          >
            <span>Book a Free Intro Call</span>
          </a>
        </motion.div>

        {/* Whisper-Subtle Mobile Hint (fades after first tap) */}
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: hasTappedMobile ? 0 : 1 }}
          transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
          className="md:hidden mt-2.5 font-mono text-[9.5px] tracking-[0.16em] uppercase text-[#71717A]"
          aria-hidden={hasTappedMobile}
        >
          TAP EITHER ENGINEER
        </motion.p>
      </motion.div>

      {/* 3. COMMANDING MIDDLE STAGE */}
      <div className="relative z-20 w-full max-w-[1380px] mx-auto flex-1 flex flex-col justify-end mt-3 md:mt-2 lg:mt-0">
        {/* DESKTOP FLANKING ROLE LOCKUPS (>= lg: unchanged!) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.14, ease: EASE_OUT_EXPO }}
          className="hidden lg:flex px-8 xl:px-10 z-30 flex-row items-center justify-between gap-4 absolute inset-x-0 top-[46%] -translate-y-1/2 pointer-events-none"
        >
          <RoleCard
            side="left"
            eyebrow="HASSAN • AI & AUTOMATION"
            headline="AI Engineer"
            subLabel="ASSISTANTS, WORKFLOWS & SAFETY"
            description="Practical AI tools, document automation, and accuracy guardrails built around your business data."
            opacity={leftOpacity}
            shiftX={roleShiftX}
            scale={leftScale}
            isInteractive={isDesktopPointer && !prefersReducedMotion}
          />
          <RoleCard
            side="right"
            eyebrow="DANIYAL • PRODUCT & PLATFORM"
            headline="Platform Engineer"
            subLabel="WEB APPS, INTEGRATIONS & SCALE"
            description="Fast, intuitive dashboards and reliable backends that fit straight into how your team works."
            opacity={rightOpacity}
            shiftX={roleShiftX}
            scale={rightScale}
            isInteractive={isDesktopPointer && !prefersReducedMotion}
          />
        </motion.div>

        {/* ENLARGED CENTERED DUO PORTRAIT */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.82, delay: 0.2, ease: EASE_OUT_EXPO }}
          style={
            prefersReducedMotion
              ? undefined
              : { scale: portraitScrollScale, y: portraitScrollY }
          }
          className="relative mx-auto w-full max-w-[840px] flex justify-center items-end pointer-events-none will-change-transform"
        >
          <motion.div
            style={{ x: portraitShiftX }}
            animate={
              !isDesktopPointer && !prefersReducedMotion
                ? { scale: mobileFocus === "both" ? 1 : 1.04 }
                : { scale: 1 }
            }
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="relative aspect-[3/2] w-[106%] -mx-[3%] sm:w-[92%] sm:mx-0 md:w-[82%] md:max-w-[660px] lg:w-[660px] xl:w-[780px] will-change-transform"
          >
            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{ opacity: ghostOpacity }}
              aria-hidden="true"
            >
              <Image
                src="/Gemini_Generated_Image.png"
                alt=""
                fill
                priority
                quality={92}
                sizes="(max-width: 768px) 106vw, (max-width: 1024px) 660px, 820px"
                className="portrait-ghost object-contain object-bottom select-none pointer-events-none"
              />
            </motion.div>

            {/* LAYER A — HASSAN (Left Half) */}
            <motion.div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: portraitLeftClip }}
            >
              <Image
                src="/Gemini_Generated_Image.png"
                alt="Hassan, AI Engineer specializing in models, agents and guardrails"
                fill
                priority
                quality={92}
                sizes="(max-width: 768px) 106vw, (max-width: 1024px) 660px, 820px"
                className="portrait-vivid object-contain object-bottom select-none pointer-events-none"
              />
            </motion.div>

            {/* LAYER B — DANIYAL (Right Half) */}
            <motion.div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: portraitRightClip }}
            >
              <Image
                src="/Gemini_Generated_Image.png"
                alt="Daniyal, Platform Engineer specializing in AI interfaces, backend and scale"
                fill
                priority
                quality={92}
                sizes="(max-width: 768px) 106vw, (max-width: 1024px) 660px, 820px"
                className="portrait-vivid object-contain object-bottom select-none pointer-events-none"
              />
            </motion.div>

            {/* Direct 50/50 Tap-on-Portrait Zones (Mobile < 768px only) */}
            <div className="md:hidden absolute inset-0 z-20 grid grid-cols-2 pointer-events-auto">
              <button
                type="button"
                onClick={() => toggleMobileFocus("hassan")}
                aria-label="Focus Hassan, AI Engineer"
                aria-pressed={mobileFocus === "hassan"}
                className="w-full h-full bg-transparent cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#09090B]"
              />
              <button
                type="button"
                onClick={() => toggleMobileFocus("daniyal")}
                aria-label="Focus Daniyal, Platform Engineer"
                aria-pressed={mobileFocus === "daniyal"}
                className="w-full h-full bg-transparent cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#09090B]"
              />
            </div>

            {/* CENTER BRIDGE PILL (Desktop >= lg only; Tablet renders centered above cards) */}
            <motion.div
              style={{ opacity: bridgeOpacity }}
              className="hidden lg:block pointer-events-auto absolute left-1/2 -translate-x-1/2 bottom-[18%] z-30"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 border border-black/[0.14] shadow-[0_10px_28px_rgba(17,17,17,0.13)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#111111]" aria-hidden="true" />
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#111111] whitespace-nowrap font-semibold">
                  End-to-End System Design
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#666666]" aria-hidden="true" />
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* COMPACT FROSTED BOTTOM DOCK (Mobile < 768px only) */}
        <div className="md:hidden relative z-40 px-4 -mt-5 pb-2">
          <div className="rounded-xl bg-white/95 border border-[#E5E7EB] shadow-[0_8px_24px_rgba(9,9,11,0.06)] overflow-hidden">
            <AnimatePresence mode="wait">
              {mobileFocus === "both" ? (
                <motion.div
                  key="dock-both"
                  initial={prefersReducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="grid grid-cols-2 divide-x divide-[#E5E7EB]"
                >
                  <button
                    type="button"
                    onClick={() => toggleMobileFocus("hassan")}
                    className="px-3.5 py-2.5 text-left active:bg-[#FAFAFA] transition-colors cursor-pointer"
                  >
                    <p className="font-mono text-[9px] tracking-[0.14em] uppercase text-[#71717A]">
                      Hassan
                    </p>
                    <p className="text-[13.5px] font-bold tracking-tight text-[#09090B] leading-snug">
                      AI Engineer
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleMobileFocus("daniyal")}
                    className="px-3.5 py-2.5 text-right active:bg-[#FAFAFA] transition-colors cursor-pointer"
                  >
                    <p className="font-mono text-[9px] tracking-[0.14em] uppercase text-[#71717A]">
                      Daniyal
                    </p>
                    <p className="text-[13.5px] font-bold tracking-tight text-[#09090B] leading-snug">
                      Platform Engineer
                    </p>
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key={`dock-${mobileFocus}`}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                  className="px-4 py-3 flex items-start justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="font-mono text-[9.5px] tracking-[0.12em] uppercase text-[#71717A]">
                      {mobileFocus === "hassan"
                        ? "HASSAN • INTELLIGENCE & SAFETY"
                        : "DANIYAL • SYSTEMS & INTEGRATION"}
                    </p>
                    <p className="text-[16px] font-bold tracking-tight text-[#09090B] leading-tight mt-0.5">
                      {mobileFocus === "hassan" ? "AI Engineer" : "Platform Engineer"}
                    </p>
                    <p className="text-[12px] leading-snug text-[#52525B] mt-1">
                      {mobileFocus === "hassan"
                        ? "Models, document parsing, multi-agent logic & AI security."
                        : "AI interfaces, resilient APIs, backend & cloud scale."}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileFocus("both")}
                    className="shrink-0 font-mono text-[10px] tracking-tight text-[#52525B] hover:text-[#09090B] border border-[#E5E7EB] bg-[#FAFAFA] px-2.5 py-1 rounded-md active:scale-[0.96] transition-all cursor-pointer"
                  >
                    Show both
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* TABLET SIDE-BY-SIDE ROLE CARDS FLANKING BOTTOM SEAM (768px–1023px only) */}
        <div className="hidden md:block lg:hidden relative z-40 px-8 -mt-6 pb-3">
          <div className="flex justify-center mb-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 border border-black/[0.14] shadow-[0_8px_24px_rgba(17,17,17,0.10)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#111111]" aria-hidden="true" />
              <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#111111] whitespace-nowrap font-semibold">
                End-to-End System Design
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#666666]" aria-hidden="true" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => toggleMobileFocus("hassan")}
              aria-pressed={mobileFocus === "hassan"}
              className={`text-left rounded-xl bg-white/95 border p-4 shadow-[0_8px_24px_rgba(9,9,11,0.05)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#09090B] ${
                mobileFocus === "hassan"
                  ? "border-[#09090B] ring-1 ring-[#09090B]/15"
                  : "border-[#E5E7EB] hover:border-[#A1A1AA]"
              }`}
            >
              <p className="font-mono text-[10px] tracking-[0.13em] uppercase text-[#666666]">
                HASSAN • INTELLIGENCE &amp; SAFETY
              </p>
              <p className="mt-1 text-2xl font-bold tracking-[-0.03em] text-[#09090B]">
                AI Engineer
              </p>
              <p className="mt-1 font-mono text-[10px] tracking-[0.11em] uppercase text-[#374151] font-semibold">
                MODELS, AGENTS &amp; GUARDRAILS
              </p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[#52525B]">
                Training, document parsing, multi-agent logic &amp; AI security.
              </p>
            </button>
            <button
              type="button"
              onClick={() => toggleMobileFocus("daniyal")}
              aria-pressed={mobileFocus === "daniyal"}
              className={`text-right rounded-xl bg-white/95 border p-4 shadow-[0_8px_24px_rgba(9,9,11,0.05)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#09090B] ${
                mobileFocus === "daniyal"
                  ? "border-[#09090B] ring-1 ring-[#09090B]/15"
                  : "border-[#E5E7EB] hover:border-[#A1A1AA]"
              }`}
            >
              <p className="font-mono text-[10px] tracking-[0.13em] uppercase text-[#666666]">
                DANIYAL • SYSTEMS &amp; INTEGRATION
              </p>
              <p className="mt-1 text-2xl font-bold tracking-[-0.03em] text-[#09090B]">
                Platform Engineer
              </p>
              <p className="mt-1 font-mono text-[10px] tracking-[0.11em] uppercase text-[#374151] font-semibold">
                AI INTERFACES, BACKEND &amp; SCALE
              </p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[#52525B]">
                Harnessing AI into full-stack apps, resilient APIs &amp; cloud systems.
              </p>
            </button>
          </div>
        </div>
      </div>

      {/* SEAMLESS DUAL-MATCHED BOTTOM LINEAR-GRADIENT FADE */}
      <motion.div
        className="pointer-events-none absolute bottom-0 inset-x-0 h-20 sm:h-24 z-30"
        style={{
          clipPath: isSplitInteractive ? bottomLeftClip : "inset(0 50% 0 0)",
          background:
            "linear-gradient(to top, #FAFAFA 14%, rgba(250,250,250,0.88) 50%, rgba(250,250,250,0) 100%)",
        }}
        aria-hidden="true"
      />
      <motion.div
        className="pointer-events-none absolute bottom-0 inset-x-0 h-20 sm:h-24 z-30"
        style={{
          clipPath: isSplitInteractive ? bottomRightClip : "inset(0 0 0 50%)",
          background:
            "linear-gradient(to top, #F4F6F9 14%, rgba(244,246,249,0.88) 50%, rgba(244,246,249,0) 100%)",
        }}
        aria-hidden="true"
      />

      {/* MINIMAL BOTTOM SCROLL CUE */}
      <motion.div
        style={prefersReducedMotion ? undefined : { opacity: cueScrollOpacity }}
        className="relative z-40 pb-3.5 pt-1 px-4 text-center pointer-events-none"
      >
        <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] sm:text-[10px] tracking-[0.15em] sm:tracking-[0.18em] uppercase text-[#757575]">
          <span className="hidden sm:inline">
            Scroll to see how we work &amp; live product demos
          </span>
          <span className="sm:hidden">Scroll to explore our work</span>
          <ArrowDown className="cue-arrow w-3 h-3 text-[#111111]" aria-hidden="true" />
        </span>
      </motion.div>
    </section>
  );
}
