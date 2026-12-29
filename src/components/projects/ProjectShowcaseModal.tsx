"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Images,
  Play,
  X,
} from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

export type ShowcaseModalTab = "video" | "screens" | "business";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface ProjectShowcaseModalProps {
  project: ProjectItem | null;
  nextProject?: ProjectItem | null;
  initialTab?: ShowcaseModalTab;
  initialScreenIndex?: number;
  onSelectProject?: (project: ProjectItem, tab: ShowcaseModalTab) => void;
  onClose: () => void;
}

export function ProjectShowcaseModal({
  project,
  nextProject,
  initialTab = "video",
  initialScreenIndex = 0,
  onSelectProject,
  onClose,
}: ProjectShowcaseModalProps) {
  const [activeTab, setActiveTab] = useState<ShowcaseModalTab>(initialTab);
  const [screenIndex, setScreenIndex] = useState(initialScreenIndex);
  const [slideDir, setSlideDir] = useState(1);
  const [videoStarted, setVideoStarted] = useState(false);
  const modalVideoRef = useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollToTarget } = useSmoothScroll();

  useEffect(() => {
    if (!project) return;
    setActiveTab(initialTab);
    setScreenIndex(initialScreenIndex);
    setSlideDir(1);
    setVideoStarted(false);
  }, [project, initialTab, initialScreenIndex]);

  const handleStartModalVideo = () => {
    setVideoStarted(true);
    requestAnimationFrame(() => {
      const v = modalVideoRef.current;
      if (v) {
        const p = v.play();
        if (p && typeof p.catch === "function") p.catch(() => {});
      }
    });
  };

  const totalScreens = project?.screens.length ?? 0;

  const goToScreen = useCallback(
    (nextIdx: number) => {
      if (!totalScreens) return;
      const wrapped = (nextIdx + totalScreens) % totalScreens;
      setSlideDir(nextIdx >= screenIndex ? 1 : -1);
      setScreenIndex(wrapped);
    },
    [screenIndex, totalScreens]
  );

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (activeTab === "screens" && e.key === "ArrowRight") {
        goToScreen(screenIndex + 1);
      } else if (activeTab === "screens" && e.key === "ArrowLeft") {
        goToScreen(screenIndex - 1);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [project, activeTab, screenIndex, goToScreen, onClose]);

  const handleContactJump = () => {
    onClose();
    setTimeout(() => {
      scrollToTarget("#contact");
    }, 180);
  };

  const currentScreen = project?.screens[screenIndex] ?? project?.screens[0];

  const TABS: { id: ShowcaseModalTab; label: string; icon: typeof Play }[] = [
    { id: "video", label: `Product Film (${project?.videoDuration ?? ""})`, icon: Play },
    { id: "screens", label: `${totalScreens} Screens`, icon: Images },
    { id: "business", label: "Business Case & AI", icon: Briefcase },
  ];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby={`showcase-title-${project.id}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] bg-black/82 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
        >
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 24, scale: 0.97 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 18, scale: 0.97 }
            }
            transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl max-h-[92vh] flex flex-col rounded-2xl bg-[#0B0B0D] border border-white/[0.12] text-white shadow-[0_32px_90px_rgba(0,0,0,0.85)] overflow-hidden"
          >
            {/* Modal Header */}
            <div className="px-5 sm:px-7 py-4 sm:py-5 border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-4 bg-[#0E0E11] shrink-0">
              <div className="min-w-0">
                <div className="flex items-center gap-2.5">
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: project.accentColor }}
                    aria-hidden="true"
                  />
                  <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#A1A1AA]">
                    {project.index} // {project.category}
                  </p>
                </div>
                <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3
                    id={`showcase-title-${project.id}`}
                    className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-white"
                  >
                    {project.title}
                  </h3>
                  <span className="text-xs sm:text-sm text-[#A1A1AA]">
                    {project.tagline}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {/* Animated Pill Tabs */}
                <div
                  role="tablist"
                  aria-label={`${project.title} showcase views`}
                  className="inline-flex items-center p-1 rounded-lg bg-[#050505] border border-white/[0.1] overflow-x-auto max-w-[78vw] sm:max-w-none"
                >
                  {TABS.map((tab) => {
                    const Icon = tab.icon;
                    const isSelected = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveTab(tab.id)}
                        className={`relative px-3 py-1.5 rounded-md text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                          isSelected
                            ? "text-[#050505]"
                            : "text-zinc-400 hover:text-white"
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="showcase-modal-tab"
                            transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                            className="absolute inset-0 rounded-md bg-white"
                          />
                        )}
                        <Icon className="relative z-10 w-3.5 h-3.5 shrink-0" />
                        <span className="relative z-10 whitespace-nowrap">
                          {tab.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close project showcase"
                  className="shrink-0 w-9 h-9 rounded-lg border border-white/[0.1] bg-[#050505] hover:bg-[#18181B] flex items-center justify-center text-zinc-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-7">
              <AnimatePresence mode="wait">
                {activeTab === "video" && (
                  <motion.div
                    key={`tab-video-${project.id}`}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                    className="space-y-5"
                  >
                    <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-black border border-white/[0.1] shadow-2xl">
                      <video
                        ref={modalVideoRef}
                        key={project.videoUrl}
                        src={project.videoUrl}
                        poster={project.posterUrl}
                        controls={videoStarted}
                        playsInline
                        preload="metadata"
                        onPlay={() => setVideoStarted(true)}
                        className="w-full h-full object-contain bg-black"
                      />

                      {!videoStarted && (
                        <button
                          type="button"
                          onClick={handleStartModalVideo}
                          aria-label={`Play ${project.title} product film`}
                          className="group absolute inset-0 flex items-end justify-end p-5 sm:p-7 bg-black/10 hover:bg-black/20 transition-colors cursor-pointer"
                        >
                          <span className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#050505]/90 border border-white/25 group-hover:bg-white group-hover:text-[#050505] text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] shadow-xl transition-all group-hover:scale-[1.03]">
                            <Play className="w-4 h-4 fill-current" />
                            <span>Play Film ({project.videoDuration})</span>
                          </span>
                        </button>
                      )}
                    </div>

                    {/* 3 Concise Workflow Beats */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {project.videoBeats.map((beat) => (
                        <div
                          key={beat.time}
                          className="rounded-xl bg-[#0E0E11] border border-white/[0.08] p-4"
                        >
                          <p className="font-mono text-[11px] tracking-[0.14em] text-zinc-400">
                            {beat.time}
                          </p>
                          <p className="mt-1 text-sm font-semibold text-white">
                            {beat.label}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                            {beat.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeTab === "screens" && currentScreen && (
                  <motion.div
                    key={`tab-screens-${project.id}`}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                    className="space-y-4"
                  >
                    {/* Large Full-Color Screen Stage */}
                    <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-[#050505] border border-white/[0.12]">
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                          key={currentScreen.src}
                          initial={
                            prefersReducedMotion
                              ? { opacity: 1 }
                              : { opacity: 0, x: slideDir * 24 }
                          }
                          animate={{ opacity: 1, x: 0 }}
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, x: slideDir * -24 }
                          }
                          transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                          className="absolute inset-0"
                        >
                          <Image
                            src={currentScreen.src}
                            alt={`${project.title} — ${currentScreen.title}`}
                            fill
                            sizes="(max-width: 1024px) 95vw, 960px"
                            priority
                            className="object-contain bg-[#050505]"
                          />
                        </motion.div>
                      </AnimatePresence>

                      {/* Prev / Next Controls */}
                      <button
                        type="button"
                        onClick={() => goToScreen(screenIndex - 1)}
                        aria-label="Previous screen"
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/75 hover:bg-black border border-white/20 text-white flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => goToScreen(screenIndex + 1)}
                        aria-label="Next screen"
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/75 hover:bg-black border border-white/20 text-white flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Screen Caption Row */}
                    <div className="flex flex-wrap items-start justify-between gap-4 px-1">
                      <div>
                        <p className="text-sm sm:text-base font-semibold text-white">
                          {currentScreen.title}
                        </p>
                        <p className="mt-0.5 text-xs sm:text-sm text-[#A1A1AA] max-w-2xl">
                          {currentScreen.caption}
                        </p>
                      </div>
                      <span className="font-mono text-xs tracking-[0.16em] text-zinc-400 tabular-nums shrink-0 pt-0.5">
                        {String(screenIndex + 1).padStart(2, "0")} /{" "}
                        {String(totalScreens).padStart(2, "0")}
                      </span>
                    </div>

                    {/* 6-Thumbnail Filmstrip */}
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 pt-1">
                      {project.screens.map((shot, idx) => {
                        const isSelected = idx === screenIndex;
                        return (
                          <button
                            key={shot.src}
                            type="button"
                            onClick={() => goToScreen(idx)}
                            aria-label={`View screen ${idx + 1}: ${shot.title}`}
                            className={`group relative aspect-[16/10] rounded-lg overflow-hidden border transition-all cursor-pointer ${
                              isSelected
                                ? "border-white ring-1 ring-white/40 scale-[1.02]"
                                : "border-white/10 opacity-65 hover:opacity-100 hover:border-white/30"
                            }`}
                          >
                            <Image
                              src={shot.src}
                              alt={shot.title}
                              fill
                              sizes="160px"
                              className="object-cover"
                            />
                            <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/80 font-mono text-[9px] text-zinc-200 tabular-nums">
                              0{idx + 1}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {activeTab === "business" && (
                  <motion.div
                    key={`tab-business-${project.id}`}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                    className="space-y-6"
                  >
                    {/* Business Case & AI Role Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="rounded-xl bg-[#0E0E11] border border-white/[0.1] p-5">
                        <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#A1A1AA]">
                          The Business Problem &amp; Value
                        </p>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#E4E4E7]">
                          {project.businessCase}
                        </p>
                      </div>
                      <div
                        className="rounded-xl bg-[#0E0E11] border border-white/[0.1] p-5"
                        style={{ borderTopColor: project.accentColor, borderTopWidth: 2 }}
                      >
                        <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#A1A1AA]">
                          How AI Helps Here
                        </p>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#E4E4E7]">
                          {project.aiRole}
                        </p>
                      </div>
                    </div>

                    <div>
                      <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#71717A] mb-3">
                        How Your Team Uses It
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {project.stages.map((stage) => (
                          <div
                            key={stage.step}
                            className="rounded-xl bg-[#0E0E11] border border-white/[0.08] p-4 flex items-start gap-3.5"
                          >
                            <span
                              className="font-mono text-[11px] font-semibold pt-0.5 shrink-0"
                              style={{ color: project.accentColor }}
                            >
                              {stage.step}
                            </span>
                            <div>
                              <p className="text-sm font-semibold text-white">
                                {stage.name}
                              </p>
                              <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-[#A1A1AA]">
                                {stage.detail}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#71717A] mb-3">
                        Built-In Safeguards
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {project.guarantees.map((item) => (
                          <div
                            key={item}
                            className="text-xs sm:text-[13px] text-zinc-200 bg-[#0E0E11] border border-white/[0.08] rounded-lg px-3.5 py-2.5"
                          >
                            {item}
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Modal Footer */}
            <div className="px-5 sm:px-7 py-4 border-t border-white/[0.08] bg-[#0E0E11] flex flex-wrap items-center justify-between gap-3 shrink-0">
              <div className="flex flex-wrap items-center gap-3">
                {nextProject && onSelectProject && (
                  <button
                    type="button"
                    onClick={() => onSelectProject(nextProject, activeTab)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.1] text-xs font-medium text-zinc-200 transition-colors cursor-pointer"
                  >
                    <span>Next: {nextProject.title}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                )}
                <p className="text-xs text-[#A1A1AA] hidden sm:block">
                  Want a similar AI tool built for your team?
                </p>
              </div>
              <button
                type="button"
                onClick={handleContactJump}
                className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#050505] hover:bg-zinc-200 text-xs font-semibold uppercase tracking-[0.1em] transition-colors cursor-pointer"
              >
                <span>Book a Free Intro Call</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
