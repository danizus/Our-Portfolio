"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { ProjectMockup } from "./ProjectMockups";
import { ArchitectureModal } from "./ArchitectureModal";

const CARD_Z_CLASSES = ["z-40", "z-30", "z-20", "z-10"];
const EXIT_ROTATIONS = [-4, 3, -3, 0];

// Smooth wavy monochrome S-curve ribbon peeking out behind the right edge of the card deck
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
  const wireSvgRef = useRef<SVGSVGElement>(null);
  const wirePathRef = useRef<SVGPathElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [modalProject, setModalProject] = useState<ProjectItem | null>(null);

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

          // Initial physical deck offsets so underlying card edges peek cleanly beneath active card
          const restY = [0, 42, 54, 64];
          const restScale = [1, 0.97, 0.94, 0.91];

          cards.forEach((card, i) => {
            gsap.set(card, {
              y: restY[i] ?? 64,
              scale: restScale[i] ?? 0.91,
              rotation: 0,
              yPercent: 0,
              transformOrigin: "center center",
              force3D: true,
            });
          });

          // Prepare white wavy SVG wire stroke drawing
          const wirePath = wirePathRef.current;
          const wireSvg = wireSvgRef.current;
          let wireLength = 0;
          if (wirePath) {
            wireLength = wirePath.getTotalLength();
            gsap.set(wirePath, {
              strokeDasharray: wireLength,
              strokeDashoffset: wireLength * 0.42,
            });
          }
          if (wireSvg) {
            gsap.set(wireSvg, { y: 26 });
          }

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: stageEl,
              start: "top top",
              end: "+=320%",
              pin: true,
              scrub: 1,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const p = self.progress;
                const next =
                  p < 0.24 ? 0 : p < 0.54 ? 1 : p < 0.82 ? 2 : 3;
                setActiveIndex((prev) => (prev !== next ? next : prev));
              },
            },
          });

          // Segment 1: Card 1 flies UP & off-screen (-4deg), Card 2 rises into 1.0 focus
          tl.to(
            cards[0],
            {
              yPercent: -140,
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
              { scale: 0.97, y: 42, ease: "power1.out", duration: 1 },
              0
            )
            .to(
              cards[3],
              { scale: 0.94, y: 54, ease: "power1.out", duration: 1 },
              0
            );

          // Segment 2: Card 2 flies UP & off-screen (+3deg), Card 3 rises into 1.0 focus
          if (cards[2]) {
            tl.to(
              cards[1],
              {
                yPercent: -140,
                rotation: EXIT_ROTATIONS[1],
                ease: "power1.inOut",
                duration: 1,
              },
              1
            )
              .to(
                cards[2],
                { scale: 1, y: 0, ease: "power1.out", duration: 1 },
                1
              )
              .to(
                cards[3],
                { scale: 0.97, y: 42, ease: "power1.out", duration: 1 },
                1
              );
          }

          // Segment 3: Card 3 flies UP & off-screen (-3deg), Card 4 rises into 1.0 focus
          if (cards[3]) {
            tl.to(
              cards[2],
              {
                yPercent: -140,
                rotation: EXIT_ROTATIONS[2],
                ease: "power1.inOut",
                duration: 1,
              },
              2
            ).to(
              cards[3],
              { scale: 1, y: 0, ease: "power1.out", duration: 1 },
              2
            );
          }

          // Brief settle beat on Card 4 before ScrollTrigger unpins cleanly into Section 5
          tl.to({}, { duration: 0.35 });

          // Scrub the white wavy SVG wire drawing + subtle vertical parallax across entire timeline
          if (wirePath) {
            tl.to(
              wirePath,
              { strokeDashoffset: 0, ease: "none", duration: 3.35 },
              0
            );
          }
          if (wireSvg) {
            tl.to(
              wireSvg,
              { y: -26, ease: "none", duration: 3.35 },
              0
            );
          }
        }
      );
    }, stageRef);

    return () => {
      ctx.revert();
    };
  }, [projects.length]);

  const activeStepLabel = `${String(activeIndex + 1).padStart(2, "0")} / ${String(
    projects.length
  ).padStart(2, "0")}`;

  return (
    <>
      {/* ================= DESKTOP PINNED 100VH STAGE (>= 1024px) ================= */}
      <div
        ref={stageRef}
        className="hidden lg:block relative w-full h-screen min-h-[680px] bg-[#050505] overflow-hidden"
      >
        {/* Bold White Wavy SVG Wire Peeking Out Right Side (z-0, behind card deck) */}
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
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 h-full grid grid-cols-12 items-center gap-12">
          {/* LEFT COLUMN (6 cols — Pinned & Vertically Centered Dynamic Text) */}
          <div className="col-span-6 flex flex-col justify-center items-start z-10">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#71717A] mb-3">
              PRODUCTION SYSTEMS
            </p>

            <h2
              className="text-[60px] xl:text-[74px] font-black uppercase tracking-tighter leading-[0.9] bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, #FFFFFF 20%, #A1A1AA 100%)",
              }}
            >
              <span className="block">FEATURED</span>
              <span className="block">ENGINEERING</span>
            </h2>

            {/* All 4 project blocks remain in SSR HTML; active one cross-fades cleanly */}
            <div className="grid mt-8 w-full max-w-lg">
              {projects.map((project, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <article
                    key={project.id}
                    aria-hidden={!isActive}
                    className={`col-start-1 row-start-1 transition-all duration-300 ease-out ${isActive
                      ? "opacity-100 translate-y-0 pointer-events-auto"
                      : "opacity-0 translate-y-2.5 pointer-events-none"
                      }`}
                  >
                    <p className="font-mono text-xs tracking-widest uppercase text-[#71717A]">
                      {project.index} // {project.category}
                    </p>

                    <h3 className="text-3xl xl:text-4xl font-bold uppercase tracking-tight text-[#FFFFFF] mt-2">
                      {project.title}
                    </h3>

                    <p className="text-[#A1A1AA] text-sm xl:text-[15.5px] leading-relaxed mt-3.5">
                      {project.description}
                    </p>

                    <p className="font-mono text-xs text-zinc-300 border-l border-white/25 pl-3 mt-4">
                      {project.metric}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center bg-[#0E0E11] border border-white/10 text-zinc-300 text-xs font-mono px-3 py-1 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => setModalProject(project)}
                      className="group/btn mt-6 inline-flex items-center gap-2 rounded-full bg-[#FFFFFF] text-[#050505] hover:bg-zinc-200 active:scale-[0.98] px-6 py-3 font-semibold text-xs uppercase tracking-[0.12em] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                      <span>View Architecture</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </article>
                );
              })}
            </div>

            {/* Minimal Monochrome Step Counter (01 / 04) */}
            <p
              className="mt-7 font-mono text-xs tracking-[0.18em] text-[#A1A1AA] tabular-nums"
              aria-live="polite"
            >
              {activeStepLabel}
            </p>
          </div>

          {/* RIGHT COLUMN (6 cols — Single Stacked Vertical Card Deck) */}
          <div className="col-span-6 flex items-center justify-center z-10">
            <div className="relative w-full max-w-[440px] aspect-[4/5] mx-auto -mt-6">
              {projects.map((project, idx) => (
                <div
                  key={project.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className={`absolute inset-0 will-change-transform ${CARD_Z_CLASSES[idx] ?? "z-10"
                    }`}
                >
                  <button
                    type="button"
                    onClick={() => setModalProject(project)}
                    aria-label={`View architecture for ${project.title}`}
                    className="group relative block w-full h-full text-left bg-[#0B0B0D] border border-white/15 hover:border-white/30 rounded-2xl overflow-hidden shadow-2xl transition-colors duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={
                          project.imageAlt ||
                          `${project.title} — ${project.category}`
                        }
                        fill
                        sizes="(max-width: 1280px) 42vw, 440px"
                        className="object-cover grayscale contrast-[1.08] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="absolute inset-0 p-4 pb-20 flex items-center justify-center">
                        <div className="w-full h-full max-h-[380px]">
                          <ProjectMockup id={project.id} />
                        </div>
                      </div>
                    )}

                    {/* Bottom Overlay Bar (Bold Project Name + Crisp White Arrow) */}
                    <div className="pointer-events-none absolute bottom-0 inset-x-0 p-5 bg-gradient-to-t from-[#050505] via-[#050505]/85 to-transparent flex items-center justify-between border-t border-white/[0.06]">
                      <span className="text-base xl:text-lg font-bold uppercase tracking-tight text-[#FFFFFF]">
                        {project.title}
                      </span>
                      <ArrowRight
                        className="w-4 h-4 text-[#FFFFFF] transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ================= MOBILE & TABLET STICKY OVERLAPPING DECK (< 1024px) ================= */}
      <div className="block lg:hidden relative w-full bg-[#050505] px-5 sm:px-8 py-20 md:py-28 overflow-x-clip">
        {/* Subtle monochrome white wavy SVG accent running softly behind the right edge */}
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
          {/* Natural-Scrolling Section Header */}
          <div className="mb-10">
            <p className="text-xs font-mono tracking-[0.2em] uppercase text-zinc-500 mb-3">
              PRODUCTION SYSTEMS
            </p>
            <h2
              className="text-4xl sm:text-5xl font-black uppercase tracking-tighter leading-[0.95] text-white"
            >
              <span className="block">FEATURED</span>
              <span className="block">ENGINEERING</span>
            </h2>
          </div>

          {/* Native CSS Sticky Overlapping Card Stack */}
          <div className="relative flex flex-col gap-6 pb-8">
            {projects.map((project, index) => (
              <div
                key={project.id}
                style={{
                  top: `calc(76px + ${index * 14}px)`,
                  zIndex: 10 + index,
                }}
                className="sticky bg-[#0B0B0D] border border-white/15 rounded-2xl overflow-hidden shadow-[0_-16px_40px_rgba(0,0,0,0.9)] min-h-[460px] sm:min-h-[500px] flex flex-col"
              >
                {/* Top Folder-Lip Bar (remains visible as subsequent cards stack over) */}
                <div className="px-5 py-3 border-b border-white/10 flex items-center justify-between gap-3 bg-[#0E0E11] shrink-0">
                  <span className="font-mono text-[11px] text-zinc-400 uppercase tracking-wider truncate">
                    {project.index} // {project.category}
                  </span>
                  <span className="font-mono text-[11px] text-zinc-500 tabular-nums shrink-0">
                    {project.index} / {String(projects.length).padStart(2, "0")}
                  </span>
                </div>

                {/* Visual Preview (16:10) */}
                <div className="aspect-[16/10] w-full bg-[#070709] border-b border-white/10 overflow-hidden relative shrink-0">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={
                        project.imageAlt ||
                        `${project.title} — ${project.category}`
                      }
                      fill
                      sizes="(max-width: 768px) 100vw, 672px"
                      className="object-cover grayscale contrast-[1.08]"
                    />
                  ) : (
                    <div className="absolute inset-0 p-2.5 sm:p-3 overflow-hidden">
                      <div className="w-[125%] h-[125%] origin-top-left scale-[0.8] pointer-events-none">
                        <ProjectMockup id={project.id} />
                      </div>
                    </div>
                  )}
                </div>

                {/* Compact Card Body */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-3">
                  <div className="flex flex-col gap-2.5">
                    <p className="text-2xl font-black uppercase tracking-tight text-white">
                      {project.title}
                    </p>
                    <p className="text-sm text-zinc-400 leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                    <p className="text-xs font-mono text-zinc-200 border-l border-white/25 pl-2.5 mt-0.5">
                      {project.metric}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mt-0.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] font-mono px-2.5 py-1 rounded bg-white/5 border border-white/10 text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setModalProject(project)}
                    className="group/btn mt-2 w-full sm:w-auto sm:self-start inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#050505] hover:bg-zinc-200 active:scale-[0.98] transition-transform px-5 py-3 font-semibold text-xs uppercase tracking-[0.12em] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span>View Architecture</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ArchitectureModal
        project={modalProject}
        onClose={() => setModalProject(null)}
      />
    </>
  );
}
