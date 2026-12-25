"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import type { ProjectItem } from "@/data/projects";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface ArchitectureModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ArchitectureModal({
  project,
  onClose,
}: ArchitectureModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby={`arch-title-${project.id}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl bg-[#0B0B0D] border border-white/[0.12] p-6 sm:p-8 text-white shadow-[0_32px_80px_rgba(0,0,0,0.8)]"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
              <div>
                <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#71717A]">
                  {project.index} // {project.category}
                </p>
                <h3
                  id={`arch-title-${project.id}`}
                  className="mt-1.5 text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white"
                >
                  {project.title} — System Overview
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close architecture overview"
                className="shrink-0 w-9 h-9 rounded-md border border-white/[0.1] bg-[#0E0E11] hover:bg-[#18181B] flex items-center justify-center text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#A1A1AA]">
              {project.architectureSummary}
            </p>

            <div className="mt-4 font-mono text-xs text-zinc-300 border-l border-white/20 pl-3">
              {project.metric}
            </div>

            {/* Pipeline Stages */}
            <div className="mt-7">
              <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#71717A] mb-3">
                Execution Pipeline
              </p>
              <div className="space-y-2.5">
                {project.stages.map((stage) => (
                  <div
                    key={stage.step}
                    className="rounded-lg bg-[#0E0E11] border border-white/[0.08] p-3.5 flex items-start gap-3.5"
                  >
                    <span className="font-mono text-[11px] text-zinc-500 pt-0.5 shrink-0">
                      {stage.step}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {stage.name}
                      </p>
                      <p className="mt-0.5 text-xs sm:text-[13px] leading-relaxed text-[#A1A1AA]">
                        {stage.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Production Guarantees */}
            <div className="mt-7">
              <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#71717A] mb-3">
                Production Guarantees
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {project.guarantees.map((item) => (
                  <div
                    key={item}
                    className="text-xs font-mono text-zinc-300 bg-[#0E0E11] border border-white/[0.08] rounded-md px-3 py-2"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-[11px] text-[#71717A]">
                Placeholder architecture · swap in live case study data in{" "}
                <span className="text-zinc-400">src/data/projects.ts</span>
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-md bg-white text-[#09090B] text-xs font-semibold hover:bg-zinc-200 transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
