"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Briefcase, Play } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import {
  ProjectShowcaseModal,
  type ShowcaseModalTab,
} from "./ProjectShowcaseModal";

const CARD_Z_CLASSES = ["z-30", "z-20", "z-10"];
const EXIT_ROTATIONS = [-3.5, 2.8, 0];
const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Smooth monochrome S-curve ribbon peeking behind the right edge of the card deck
const WAVY_WIRE_PATH =
  "M 18 140 C 78 140, 84 260, 146 260 C 208 260, 214 100, 276 100 C 338 100, 344 230, 406 230 C 446 230, 462 155, 498 155";

interface FeaturedEngineeringShowcaseProps {
  projects: ProjectItem[];
}

export function FeaturedEngineeringShowcase({
  projects,
}: FeaturedEngineeringShowcaseProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const wireSvgRef = useRef<SVGSVGElement>(null);
  const wirePathRef = useRef<SVGPathElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isSectionInView, setIsSectionInView] = useState(false);
  const [modalState, setModalState] = useState<{
    project: ProjectItem;
    tab: ShowcaseModalTab;
    screenIndex: number;
  } | null>(null);

  const prefersReducedMotion = useReducedMotion();
  const { scrollToTarget } = useSmoothScroll();

  const openModal = (
    project: ProjectItem,
    tab: ShowcaseModalTab = "video",
    screenIndex = 0
  ) => {
    setModalState({ project, tab, screenIndex });
  };

  // Detect when the desktop Projects stage enters/leaves the viewport
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setIsSectionInView(entry.isIntersecting),
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Automatically play the active desktop card's muted preview video on scroll into section
  useEffect(() => {
    videoRefs.current.forEach((video, idx) => {
      if (!video) return;
      const shouldPlay =
        isSectionInView &&
        idx === activeIndex &&
        !modalState &&
        !prefersReducedMotion;
      if (shouldPlay) {
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {});
        }
      } else {
        video.pause();
        video.currentTime = 0;
      }
    });
  }, [isSectionInView, activeIndex, modalState, prefersReducedMotion]);

  // GSAP ScrollTrigger pinned 3-card deck on desktop (>= 1024px)
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const stageEl = stageRef.current;
    if (!stageEl) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 1024px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { isDesktop, reduceMotion } = context.conditions ?? {};
          if (!isDesktop || reduceMotion) return;

          const cards = cardRefs.current.filter(
            (el): el is HTMLDivElement => el !== null
          );
          if (cards.length < 2) return;

          const restY = [0, 32, 58];
          const restScale = [1, 0.96, 0.92];

          cards.forEach((card, i) => {
            gsap.set(card, {
              y: restY[i] ?? 58,
              scale: restScale[i] ?? 0.92,
              rotation: 0,
              yPercent: 0,
              transformOrigin: "center center",
              force3D: true,
            });
          });

          const wirePath = wirePathRef.current;
          const wireSvg = wireSvgRef.current;
          if (wirePath) {
            const wireLength = wirePath.getTotalLength();
            gsap.set(wirePath, {
              strokeDasharray: wireLength,
              strokeDashoffset: wireLength * 0.42,
            });
          }
          if (wireSvg) {
            gsap.set(wireSvg, { y: 24 });
          }

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: stageEl,
              start: "top top",
              end: "+=230%",
              pin: true,
              scrub: 1,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const p = self.progress;
                const next = p < 0.34 ? 0 : p < 0.7 ? 1 : 2;
                setActiveIndex((prev) => (prev !== next ? next : prev));
              },
            },
          });

          scrollTriggerRef.current = tl.scrollTrigger ?? null;

          // Segment 1: Card 1 exits UP (-3.5deg), Card 2 rises to front
          tl.to(
            cards[0],
            {
              yPercent: -135,
              rotation: EXIT_ROTATIONS[0],
              ease: "power1.inOut",
              duration: 1,
            },
            0
          )
            .to(
              cards[1],
              { scale: 1, y: 0, ease: "power1.out", duration: 1 },
              0
            )
            .to(
              cards[2],
              { scale: 0.96, y: 32, ease: "power1.out", duration: 1 },
              0
            );

          // Segment 2: Card 2 exits UP (+2.8deg), Card 3 rises to front
          if (cards[2]) {
            tl.to(
              cards[1],
              {
                yPercent: -135,
                rotation: EXIT_ROTATIONS[1],
                ease: "power1.inOut",
                duration: 1,
              },
              1
            ).to(
              cards[2],
              { scale: 1, y: 0, ease: "power1.out", duration: 1 },
              1
            );
          }

          // Settle beat on final card
          tl.to({}, { duration: 0.35 });

          if (wirePath) {
            tl.to(
              wirePath,
              { strokeDashoffset: 0, ease: "none", duration: 2.35 },
              0
            );
          }
          if (wireSvg) {
            tl.to(wireSvg, { y: -24, ease: "none", duration: 2.35 }, 0);
          }
        }
      );
    }, stageRef);

    return () => {
      scrollTriggerRef.current = null;
      ctx.revert();
    };
  }, [projects.length]);

  const jumpToProject = (idx: number) => {
    const st = scrollTriggerRef.current;
    if (!st) {
      setActiveIndex(idx);
      return;
    }
    const targetProgress = idx === 0 ? 0.01 : idx === 1 ? 0.43 : 0.92;
    const targetY = st.start + (st.end - st.start) * targetProgress;
    scrollToTarget(targetY);
  };

  const activeProject = projects[activeIndex] ?? projects[0];
  const activeStepLabel = `${String(activeIndex + 1).padStart(2, "0")} / ${String(
    projects.length
  ).padStart(2, "0")}`;

  return (
    <>
      {/* ================= DESKTOP PINNED 100VH STAGE (>= 1024px) ================= */}
      <div
        ref={stageRef}
        className="hidden lg:block relative w-full h-screen min-h-[680px] pt-16 bg-[#050505] overflow-hidden"
      >
        {/* Bold White Wavy SVG Wire Peeking Out Right Side (z-0) */}
        <div
          className="pointer-events-none absolute right-[-4%] top-1/2 -translate-y-1/2 z-0 w-[44vw] max-w-[540px]"
          aria-hidden="true"
        >
          <svg
            ref={wireSvgRef}
            viewBox="0 0 510 340"
            fill="none"
            className="w-full h-auto overflow-visible"
          >
            <path
              ref={wirePathRef}
              d={WAVY_WIRE_PATH}
              stroke="#FFFFFF"
              strokeWidth="14"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
        </div>

        {/* Centered 12-Column Pinned Stage */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 h-full grid grid-cols-12 items-center gap-10 xl:gap-12">
          {/* LEFT COLUMN (5 cols — Pinned Narrative & Controls) */}
          <div className="col-span-5 flex flex-col justify-center items-start z-10">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#71717A] mb-3">
              WHAT WE BUILD
            </p>

            <h2
              className="text-[52px] xl:text-[66px] font-black uppercase tracking-tighter leading-[0.9] bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, #FFFFFF 20%, #A1A1AA 100%)",
              }}
            >
              <span className="block">FEATURED</span>
              <span className="block">PROJECTS</span>
            </h2>

            {/* All 3 project blocks remain in SSR HTML; active one transitions cleanly */}
            <div className="grid mt-7 w-full">
              {projects.map((project, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <article
                    key={project.id}
                    aria-hidden={!isActive}
                    className={`col-start-1 row-start-1 transition-all duration-300 ease-out ${
                      isActive
                        ? "relative z-10 opacity-100 translate-y-0 pointer-events-auto"
                        : "z-0 opacity-0 translate-y-3 pointer-events-none"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: project.accentColor }}
                        aria-hidden="true"
                      />
                      <p className="font-mono text-xs tracking-widest uppercase text-[#A1A1AA]">
                        {project.index} // {project.category}
                      </p>
                    </div>

                    <h3 className="text-3xl xl:text-4xl font-bold uppercase tracking-tight text-[#FFFFFF] mt-2">
                      <Link
                        href={`/projects/${project.slug}`}
                        tabIndex={isActive ? 0 : -1}
                        className="hover:opacity-80 hover:underline underline-offset-4 decoration-white/40 transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded-sm"
                      >
                        {project.title}
                      </Link>
                    </h3>

                    <p className="text-[#A1A1AA] text-sm xl:text-[15px] leading-relaxed mt-3">
                      {project.description}
                    </p>

                    <p
                      className="font-mono text-xs text-zinc-200 border-l-2 pl-3 mt-4"
                      style={{ borderColor: project.accentColor }}
                    >
                      {project.highlights}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center bg-[#0E0E11] border border-white/10 text-zinc-300 text-xs font-mono px-2.5 py-1 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        tabIndex={isActive ? 0 : -1}
                        onClick={() => openModal(project, "video", 0)}
                        className="group/btn inline-flex items-center gap-2 rounded-full bg-[#FFFFFF] text-[#050505] hover:bg-zinc-200 active:scale-[0.98] px-5 py-2.5 font-semibold text-xs uppercase tracking-[0.1em] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                        <span>WATCH DEMO</span>
                      </button>

                      <Link
                        href={`/projects/${project.slug}`}
                        tabIndex={isActive ? 0 : -1}
                        className="group/btn inline-flex items-center gap-1.5 rounded-full bg-[#0E0E11] border border-white/15 hover:border-white/40 text-zinc-200 hover:text-white active:scale-[0.98] px-5 py-2.5 font-semibold text-xs uppercase tracking-[0.1em] transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                      >
                        <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>BUSINESS CASE</span>
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Interactive Step Switcher */}
            <div className="mt-7 flex items-center gap-4">
              <p
                className="font-mono text-xs tracking-[0.18em] text-[#A1A1AA] tabular-nums"
                aria-live="polite"
              >
                {activeStepLabel}
              </p>
              <div className="flex items-center gap-1.5">
                {projects.map((p, idx) => {
                  const isCurrent = idx === activeIndex;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => jumpToProject(idx)}
                      className={`px-2.5 py-1 rounded-full font-mono text-[11px] transition-all cursor-pointer ${
                        isCurrent
                          ? "bg-white text-[#050505] font-semibold"
                          : "bg-white/[0.06] text-zinc-400 hover:text-white hover:bg-white/[0.12]"
                      }`}
                    >
                      {p.title}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (7 cols — Full-Color Video Deck + 6-Screen Filmstrip) */}
          <div className="col-span-7 flex flex-col items-center justify-center z-10">
            <div className="relative w-full max-w-[540px] xl:max-w-[620px] aspect-[16/10] mx-auto">
              {projects.map((project, idx) => (
                <div
                  key={project.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className={`absolute inset-0 will-change-transform ${
                    CARD_Z_CLASSES[idx] ?? "z-10"
                  }`}
                >
                  <div
                    className="group relative flex flex-col w-full h-full text-left bg-[#0B0B0D] border border-white/15 hover:border-white/35 rounded-2xl overflow-hidden shadow-[0_28px_70px_rgba(0,0,0,0.75)] transition-colors duration-300"
                  >
                    {/* Crisp Hardware Bevel Top Bar */}
                    <div className="px-4 py-2.5 bg-[#0E0E11] border-b border-white/[0.08] flex items-center justify-between gap-3 shrink-0">
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: project.accentColor }}
                          aria-hidden="true"
                        />
                        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-300 truncate">
                          {project.title} — Featured Showcase
                        </span>
                      </div>
                      <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-zinc-400 px-2 py-0.5 rounded bg-white/[0.06] border border-white/[0.08] shrink-0">
                        {isSectionInView && idx === activeIndex && !modalState && !prefersReducedMotion
                          ? "Previewing"
                          : `1080p · ${project.videoDuration}`}
                      </span>
                    </div>

                    {/* Featured Cover Page + Scroll-Triggered Live Video Preview */}
                    <div className="relative flex-1 w-full bg-[#070709] overflow-hidden">
                      <button
                        type="button"
                        onClick={() => openModal(project, "video", 0)}
                        aria-label={`Play ${project.title} product film with sound`}
                        className="absolute inset-0 w-full h-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white"
                      >
                        <Image
                          src={project.posterUrl}
                          alt={`${project.title} — ${project.tagline}`}
                          fill
                          sizes="(max-width: 1280px) 52vw, 630px"
                          priority={idx === 0}
                          className="object-cover"
                        />
                        <video
                          ref={(el) => {
                            videoRefs.current[idx] = el;
                          }}
                          src={project.videoUrl}
                          poster={project.posterUrl}
                          muted
                          loop
                          playsInline
                          preload="metadata"
                          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
                            isSectionInView && idx === activeIndex && !modalState && !prefersReducedMotion
                              ? "opacity-100"
                              : "opacity-0"
                          }`}
                        />
                      </button>

                      {/* Bottom Overlay: PLAY WITH SOUND (kept exact) + uppercase 6 SCREENS → gallery trigger */}
                      <div className="pointer-events-none absolute bottom-0 inset-x-0 px-5 py-3.5 bg-gradient-to-t from-black/90 via-black/55 to-transparent flex items-center justify-between">
                        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-white">
                          <span className="w-6 h-6 rounded-full bg-white text-[#050505] flex items-center justify-center">
                            <Play className="w-3 h-3 fill-current ml-0.5" />
                          </span>
                          <span>Play with sound</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => openModal(project, "screens", 0)}
                          aria-label={`Open ${project.title} ${project.screens.length} screens gallery`}
                          className="pointer-events-auto inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-zinc-200 hover:text-white transition-colors cursor-pointer"
                        >
                          <span>{project.screens.length} SCREENS</span>
                          <ArrowRight
                            className="w-3.5 h-3.5 transition-transform duration-200 hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Active Project 6-Screen Interactive Filmstrip */}
            <div className="w-full max-w-[540px] xl:max-w-[620px] mt-11 xl:mt-14">
              <div className="flex items-center justify-between mb-2 px-0.5">
                <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-zinc-500">
                  {activeProject.title} — Design Shots (Click any to inspect)
                </span>
                <button
                  type="button"
                  onClick={() => openModal(activeProject, "screens", 0)}
                  className="font-mono text-[10px] tracking-[0.14em] uppercase text-zinc-400 hover:text-white transition-colors cursor-pointer"
                >
                  Open Gallery →
                </button>
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                  className="grid grid-cols-6 gap-2"
                >
                  {activeProject.screens.map((shot, sIdx) => (
                    <button
                      key={shot.src}
                      type="button"
                      onClick={() => openModal(activeProject, "screens", sIdx)}
                      title={shot.title}
                      aria-label={`Open ${activeProject.title} screen ${sIdx + 1}: ${shot.title}`}
                      className="group relative aspect-[16/10] rounded-lg overflow-hidden bg-[#0E0E11] border border-white/12 hover:border-white/60 transition-all duration-200 hover:-translate-y-1 cursor-pointer"
                    >
                      <Image
                        src={shot.src}
                        alt={`${activeProject.title} — ${shot.title}`}
                        fill
                        sizes="110px"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </button>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* ================= MOBILE & TABLET STICKY DECK (< 1024px) ================= */}
      <div className="block lg:hidden relative w-full bg-[#050505] px-5 sm:px-8 py-20 md:py-28 overflow-x-clip">
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden z-0"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 240 1600"
            preserveAspectRatio="none"
            fill="none"
            className="absolute right-[-24px] top-12 h-[92%] w-[180px] sm:w-[220px] opacity-[0.12]"
          >
            <path
              d="M 160 0 C 230 160, 40 310, 150 480 C 245 640, 50 810, 165 980 C 240 1140, 60 1320, 150 1560"
              stroke="#FFFFFF"
              strokeWidth="12"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
        </div>

        <div className="relative z-10 max-w-2xl mx-auto">
          <div className="mb-10">
            <p className="text-xs font-mono tracking-[0.2em] uppercase text-zinc-500 mb-3">
              WHAT WE BUILD
            </p>
            <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tighter leading-[0.95] text-white">
              <span className="block">FEATURED</span>
              <span className="block">PROJECTS</span>
            </h2>
          </div>

          <div className="relative flex flex-col gap-7 pb-8">
            {projects.map((project, index) => (
              <div
                key={project.id}
                style={{
                  top: `calc(16px + ${index * 12}px)`,
                  zIndex: 10 + index,
                }}
                className="sticky bg-[#0B0B0D] border border-white/15 rounded-2xl overflow-hidden shadow-[0_-16px_40px_rgba(0,0,0,0.9)] flex flex-col"
              >
                {/* Top Folder-Lip Bar */}
                <div className="px-4 sm:px-5 py-3 border-b border-white/10 flex items-center justify-between gap-3 bg-[#0E0E11] shrink-0">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: project.accentColor }}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-[11px] text-zinc-300 uppercase tracking-wider truncate">
                      {project.index} // {project.category}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-zinc-500 tabular-nums shrink-0">
                    {project.index} / {String(projects.length).padStart(2, "0")}
                  </span>
                </div>

                {/* Full-Color Hero Poster with Play Trigger */}
                <button
                  type="button"
                  onClick={() => openModal(project, "video", 0)}
                  aria-label={`Play ${project.title} demo video`}
                  className="group relative aspect-[16/9] w-full bg-[#070709] border-b border-white/10 overflow-hidden shrink-0 cursor-pointer"
                >
                  <Image
                    src={project.posterUrl}
                    alt={`${project.title} — ${project.category}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 672px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black/25 group-hover:bg-black/15 transition-colors flex items-center justify-center">
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/80 border border-white/25 text-white text-xs font-semibold uppercase tracking-[0.12em]">
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Watch {project.videoDuration}</span>
                    </span>
                  </div>
                </button>

                {/* Scrollable 6-Screen Thumbnail Strip */}
                <div className="px-3.5 py-2 flex gap-1.5 overflow-x-auto bg-[#09090B] border-b border-white/[0.06]">
                  {project.screens.map((shot, sIdx) => (
                    <button
                      key={shot.src}
                      type="button"
                      onClick={() => openModal(project, "screens", sIdx)}
                      aria-label={`View ${project.title} screen ${sIdx + 1}: ${shot.title}`}
                      className="relative w-20 aspect-[16/10] rounded-md overflow-hidden border border-white/15 shrink-0 cursor-pointer"
                    >
                      <Image
                        src={shot.src}
                        alt={shot.title}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>

                {/* Card Body */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-2.5">
                  <div className="flex flex-col gap-2">
                    <p className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="hover:opacity-80 hover:underline underline-offset-4 decoration-white/40 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded-sm"
                      >
                        {project.title}
                      </Link>
                    </p>
                    <p className="text-[13px] sm:text-sm text-zinc-400 leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                    <p
                      className="text-[11px] sm:text-xs font-mono text-zinc-200 border-l-2 pl-2.5"
                      style={{ borderColor: project.accentColor }}
                    >
                      {project.highlights}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] sm:text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-1.5 grid grid-cols-1 min-[350px]:grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center">
                    <button
                      type="button"
                      onClick={() => openModal(project, "video", 0)}
                      className="h-9 sm:h-10 inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-white border border-transparent text-[#050505] hover:bg-zinc-200 active:scale-[0.98] transition-transform px-2.5 sm:px-5 font-semibold text-[10px] sm:text-xs uppercase tracking-[0.05em] sm:tracking-[0.1em] whitespace-nowrap text-center cursor-pointer"
                    >
                      <Play className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 fill-current" />
                      <span>WATCH DEMO</span>
                    </button>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="h-9 sm:h-10 inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-[#0E0E11] border border-white/15 text-white hover:border-white/35 active:scale-[0.98] transition-transform px-2.5 sm:px-5 font-semibold text-[10px] sm:text-xs uppercase tracking-[0.05em] sm:tracking-[0.1em] whitespace-nowrap text-center"
                    >
                      <Briefcase className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                      <span>BUSINESS CASE</span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ProjectShowcaseModal
        project={modalState?.project ?? null}
        nextProject={
          modalState
            ? projects[
                (projects.findIndex((p) => p.id === modalState.project.id) + 1) %
                  projects.length
              ]
            : null
        }
        initialTab={modalState?.tab ?? "video"}
        initialScreenIndex={modalState?.screenIndex ?? 0}
        onSelectProject={(nextProj, tab) =>
          setModalState({ project: nextProj, tab, screenIndex: 0 })
        }
        onClose={() => setModalState(null)}
      />
    </>
  );
}
