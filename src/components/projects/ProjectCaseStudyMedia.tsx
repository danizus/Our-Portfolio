"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Play,
  Volume2,
  X,
} from "lucide-react";
import type { ProjectScreen } from "@/data/projects";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface CaseStudyVideoPlayerProps {
  title: string;
  videoUrl: string;
  posterUrl: string;
  duration: string;
}

export function CaseStudyVideoPlayer({
  title,
  videoUrl,
  posterUrl,
  duration,
}: CaseStudyVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const handlePlayWithSound = () => {
    setStarted(true);
    requestAnimationFrame(() => {
      const v = videoRef.current;
      if (!v) return;
      v.muted = false;
      const p = v.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    });
  };

  return (
    <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-black border border-white/15 shadow-[0_28px_80px_rgba(0,0,0,0.7)]">
      <video
        ref={videoRef}
        src={videoUrl}
        poster={posterUrl}
        controls={started}
        playsInline
        preload="metadata"
        onPlay={() => setStarted(true)}
        className="w-full h-full object-contain bg-black"
      />

      {!started && (
        <button
          type="button"
          onClick={handlePlayWithSound}
          aria-label={`Play ${title} product film with sound`}
          className="group absolute inset-0 flex items-end justify-between p-5 sm:p-7 bg-gradient-to-t from-black/80 via-black/15 to-transparent hover:from-black/85 transition-colors cursor-pointer"
        >
          <span className="inline-flex items-center gap-2.5 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full bg-white text-[#050505] group-hover:bg-zinc-200 text-xs font-bold uppercase tracking-[0.12em] shadow-xl transition-transform group-hover:scale-[1.03]">
            <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
            <span>Play with sound</span>
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/75 border border-white/20 font-mono text-[11px] tracking-[0.12em] uppercase text-zinc-200">
            <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{duration}</span>
          </span>
        </button>
      )}
    </div>
  );
}

interface CaseStudyGalleryProps {
  projectTitle: string;
  screens: ProjectScreen[];
}

export function CaseStudyGallery({
  projectTitle,
  screens,
}: CaseStudyGalleryProps) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setMounted(true);
  }, []);

  const total = screens.length;

  const goTo = useCallback(
    (next: number) => {
      if (!total) return;
      setActiveIdx((next + total) % total);
    },
    [total]
  );

  useEffect(() => {
    if (activeIdx === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIdx(null);
      else if (e.key === "ArrowRight") goTo(activeIdx + 1);
      else if (e.key === "ArrowLeft") goTo(activeIdx - 1);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [activeIdx, goTo]);

  const current = activeIdx !== null ? screens[activeIdx] : null;

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {screens.map((screen, idx) => (
          <button
            key={screen.src}
            type="button"
            onClick={() => setActiveIdx(idx)}
            className="group flex flex-col text-left rounded-2xl bg-[#0B0B0D] border border-white/10 hover:border-white/30 overflow-hidden transition-all duration-300 hover:-translate-y-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <div className="relative aspect-[16/10] w-full bg-[#070709] border-b border-white/[0.08] overflow-hidden">
              <Image
                src={screen.src}
                alt={`${projectTitle} — ${screen.title}`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <span className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-black/75 border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
              <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-black/80 font-mono text-[10px] text-zinc-200 tabular-nums">
                {String(idx + 1).padStart(2, "0")}
              </span>
            </div>
            <div className="p-4 flex-1">
              <p className="text-sm font-semibold text-white leading-snug">
                {screen.title}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                {screen.caption}
              </p>
            </div>
          </button>
        ))}
      </div>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {current && activeIdx !== null && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={`${projectTitle} screenshot viewer`}
                data-lenis-prevent
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setActiveIdx(null)}
                className="fixed inset-0 z-[100] bg-black/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
              >
                <button
                  type="button"
                  onClick={() => setActiveIdx(null)}
                  aria-label="Close lightbox"
                  className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 w-10 h-10 rounded-full bg-[#0E0E11] border border-white/20 hover:bg-white hover:text-[#050505] text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>

                <motion.div
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, scale: 0.97, y: 12 }
                  }
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.97 }
                  }
                  transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-5xl flex flex-col gap-4"
                >
                  <div className="relative w-full aspect-[16/10] max-h-[72vh] rounded-2xl overflow-hidden bg-[#050505] border border-white/15">
                    <Image
                      src={current.src}
                      alt={`${projectTitle} — ${current.title}`}
                      fill
                      sizes="95vw"
                      priority
                      className="object-contain bg-[#050505]"
                    />

                    <button
                      type="button"
                      onClick={() => goTo(activeIdx - 1)}
                      aria-label="Previous screenshot"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/80 hover:bg-white hover:text-[#050505] border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => goTo(activeIdx + 1)}
                      aria-label="Next screenshot"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/80 hover:bg-white hover:text-[#050505] border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="flex flex-wrap items-start justify-between gap-3 px-1">
                    <div>
                      <p className="text-sm sm:text-base font-semibold text-white">
                        {current.title}
                      </p>
                      <p className="mt-1 text-xs sm:text-sm text-[#A1A1AA] max-w-2xl">
                        {current.caption}
                      </p>
                    </div>
                    <span className="font-mono text-xs tracking-[0.16em] text-zinc-400 tabular-nums shrink-0 pt-0.5">
                      {String(activeIdx + 1).padStart(2, "0")} /{" "}
                      {String(total).padStart(2, "0")}
                    </span>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
