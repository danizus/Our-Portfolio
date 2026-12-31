"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  VolumeX,
  X,
} from "lucide-react";
import type { ProjectItem } from "@/data/projects";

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
  initialTab = "video",
  initialScreenIndex = 0,
  onClose,
}: ProjectShowcaseModalProps) {
  const [screenIndex, setScreenIndex] = useState(initialScreenIndex);
  const [slideDir, setSlideDir] = useState(1);
  const [autoplayMutedFallback, setAutoplayMutedFallback] = useState(false);
  const [mounted, setMounted] = useState(false);
  const modalVideoRef = useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const isVideoMode = initialTab === "video";
  const totalScreens = project?.screens.length ?? 0;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!project) return;
    setScreenIndex(initialScreenIndex);
    setSlideDir(1);
    setAutoplayMutedFallback(false);
  }, [project, initialTab, initialScreenIndex]);

  // Immediately play video with sound whenever video modal opens
  useEffect(() => {
    if (!project || !isVideoMode) return;
    setAutoplayMutedFallback(false);

    const frame = requestAnimationFrame(() => {
      const v = modalVideoRef.current;
      if (!v) return;
      v.currentTime = 0;
      v.muted = false;
      const playPromise = v.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          if (!modalVideoRef.current) return;
          modalVideoRef.current.muted = true;
          setAutoplayMutedFallback(true);
          const mutedPlay = modalVideoRef.current.play();
          if (mutedPlay && typeof mutedPlay.catch === "function") {
            mutedPlay.catch(() => {});
          }
        });
      }
    });

    return () => cancelAnimationFrame(frame);
  }, [project, isVideoMode]);

  const handleUnmute = () => {
    const v = modalVideoRef.current;
    if (!v) return;
    v.muted = false;
    setAutoplayMutedFallback(false);
    const p = v.play();
    if (p && typeof p.catch === "function") p.catch(() => {});
  };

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
      } else if (!isVideoMode && e.key === "ArrowRight") {
        goToScreen(screenIndex + 1);
      } else if (!isVideoMode && e.key === "ArrowLeft") {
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
  }, [project, isVideoMode, screenIndex, goToScreen, onClose]);

  const currentScreen = project?.screens[screenIndex] ?? project?.screens[0];

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {project && isVideoMode && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} demo video`}
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-hidden"
        >
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.96 }
            }
            animate={{ opacity: 1, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96 }
            }
            transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl flex flex-col items-end gap-2.5"
          >
            {/* Clean high-contrast close button above top-right of video */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close video"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white hover:text-[#050505] border border-white/25 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative w-full flex items-center justify-center">
              <video
                ref={modalVideoRef}
                key={project.videoUrl}
                src={project.videoUrl}
                poster={project.posterUrl}
                controls
                autoPlay
                playsInline
                preload="auto"
                onVolumeChange={(e) => {
                  if (!e.currentTarget.muted && autoplayMutedFallback) {
                    setAutoplayMutedFallback(false);
                  }
                }}
                className="w-full max-w-5xl max-h-[82dvh] object-contain rounded-xl bg-black border border-white/10 shadow-2xl"
              />

              {autoplayMutedFallback && (
                <button
                  type="button"
                  onClick={handleUnmute}
                  aria-label="Unmute video audio"
                  className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/80 hover:bg-white hover:text-[#050505] border border-white/25 text-white text-[11px] font-semibold uppercase tracking-[0.1em] shadow-lg transition-colors cursor-pointer"
                >
                  <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Unmute</span>
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}

      {project && !isVideoMode && currentScreen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} screenshot gallery`}
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] bg-black/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-hidden"
        >
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.97, y: 10 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.97 }
            }
            transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl flex flex-col gap-3"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-zinc-400 truncate">
                  {project.title} · {String(screenIndex + 1).padStart(2, "0")} /{" "}
                  {String(totalScreens).padStart(2, "0")}
                </p>
                <p className="text-sm sm:text-base font-semibold text-white truncate">
                  {currentScreen.title}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close gallery"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white hover:text-[#050505] border border-white/25 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative w-full aspect-[16/10] max-h-[68dvh] rounded-xl overflow-hidden bg-[#050505] border border-white/15">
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
                  transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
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

              <button
                type="button"
                onClick={() => goToScreen(screenIndex - 1)}
                aria-label="Previous screen"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/75 hover:bg-white hover:text-[#050505] border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => goToScreen(screenIndex + 1)}
                aria-label="Next screen"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/75 hover:bg-white hover:text-[#050505] border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="flex overflow-x-auto gap-2 pb-1 sm:grid sm:grid-cols-6 sm:overflow-visible sm:pb-0">
              {project.screens.map((shot, idx) => {
                const isSelected = idx === screenIndex;
                return (
                  <button
                    key={shot.src}
                    type="button"
                    onClick={() => goToScreen(idx)}
                    aria-label={`View screen ${idx + 1}: ${shot.title}`}
                    className={`relative w-20 sm:w-auto shrink-0 aspect-[16/10] rounded-lg overflow-hidden border transition-all cursor-pointer ${
                      isSelected
                        ? "border-white ring-1 ring-white/40"
                        : "border-white/10 opacity-60 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={shot.src}
                      alt={shot.title}
                      fill
                      sizes="140px"
                      className="object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
