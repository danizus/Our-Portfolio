"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";

interface SplitBackgroundsProps {
  splitPct: MotionValue<number>;
  delta: MotionValue<number>;
  mouseY: MotionValue<number>;
  isAiActive: boolean;
  isPlatformActive: boolean;
  isInteractive: boolean;
}

// Precomputed organic contour waves sweeping gracefully across Hassan's left half
const CONTOUR_PATHS = Array.from({ length: 14 }, (_, k) => {
  const yOff = 78 + k * 46;
  const wave = Math.sin(k * 0.55) * 44;
  const t = k / 13;
  const opacity = +(0.24 + Math.sin(t * Math.PI) * 0.28).toFixed(2);
  return {
    d: `M -40 ${yOff + 32} C 210 ${yOff - 52 + wave}, 510 ${yOff + 56 - wave}, 1160 ${yOff - 8}`,
    opacity,
  };
});

// Sparse 3px vector intersection nodes layered cleanly over Hassan's curves
const AGENT_NODES = [
  { x: 112, y: 170 },
  { x: 286, y: 124 },
  { x: 476, y: 184 },
  { x: 176, y: 288 },
  { x: 378, y: 256 },
  { x: 612, y: 266 },
  { x: 140, y: 522 },
  { x: 328, y: 562 },
  { x: 538, y: 512 },
  { x: 720, y: 366 }, // Center seam convergence point
];

// Curved dashed paths converging INWARD toward center seam (x=720)
const AI_CONVERGENCE_PATHS = [
  "M 112 170 C 195 120, 230 120, 286 124 C 380 124, 410 184, 476 184 C 565 184, 620 295, 720 366",
  "M 176 288 C 275 288, 310 256, 378 256 C 485 256, 540 266, 612 266 C 668 266, 688 335, 720 366",
  "M 140 522 C 220 522, 260 562, 328 562 C 430 562, 480 512, 538 512 C 635 512, 668 415, 720 366",
];

// 90-degree orthogonal routing tracks originating at center seam (x=720) and flowing OUTWARD to production nodes
const ORTHO_TRACKS = {
  apiGateway: "M 720 244 L 960 244 L 960 152 L 1108 152",
  authEdge: "M 720 244 L 1036 244 L 1036 226 L 1228 226",
  vectorDb: "M 720 474 L 924 474 L 924 542 L 1056 542",
  clientUi: "M 720 474 L 924 474 L 924 542 L 1224 542 L 1224 608 L 1264 608",
};

export function SplitBackgrounds({
  splitPct,
  delta,
  mouseY,
  isAiActive,
  isPlatformActive,
  isInteractive,
}: SplitBackgroundsProps) {
  // Continuous clip-path wipe mirroring Adham Dannaway's inverse expansion
  const leftClip = useTransform(splitPct, (v) => `inset(0 ${(100 - v).toFixed(2)}% 0 0)`);
  const rightClip = useTransform(splitPct, (v) => `inset(0 0 0 ${v.toFixed(2)}%)`);
  const dividerLeft = useTransform(splitPct, (v) => `${v.toFixed(2)}%`);

  // Subtle counter-parallax (8-12px) and intensity shift on SVG layers
  const parallaxX = useTransform(delta, (d) => (isInteractive ? -d * 11 : 0));
  const parallaxY = useTransform(mouseY, (y) => (isInteractive ? y * 6 : 0));

  const leftSvgOpacity = useTransform(delta, (d) =>
    isInteractive ? Math.max(0.28, Math.min(1, 0.72 + -d * 0.28)) : 0.72
  );
  const rightSvgOpacity = useTransform(delta, (d) =>
    isInteractive ? Math.max(0.28, Math.min(1, 0.72 + d * 0.28)) : 0.72
  );

  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden"
      style={{ contain: "layout paint" }}
      aria-hidden="true"
    >
      {/* LEFT WORLD: HASSAN — Latent Space & Agent Topology (#FAFAFA Warm White) */}
      <motion.div
        className={`absolute inset-0 bg-[#FAFAFA] ${isAiActive ? "ai-active" : ""}`}
        style={{ clipPath: isInteractive ? leftClip : "inset(0 50% 0 0)" }}
      >
        <motion.svg
          className="absolute inset-0 w-full h-full will-change-transform"
          style={{ x: parallaxX, y: parallaxY, opacity: leftSvgOpacity }}
          viewBox="0 0 1440 740"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Thin organic contour waves (#E5E7EB) */}
          {CONTOUR_PATHS.map((curve, idx) => (
            <path
              key={idx}
              d={curve.d}
              stroke="#CBD5E1"
              strokeOpacity={curve.opacity}
              strokeWidth="1.1"
            />
          ))}

          {/* Sparse curved dashed vector paths converging toward the center seam */}
          {AI_CONVERGENCE_PATHS.map((d, idx) => (
            <path
              key={`dash-${idx}`}
              d={d}
              stroke="rgba(71, 85, 105, 0.28)"
              strokeWidth="1.1"
              strokeDasharray="4 5"
            />
          ))}

          {/* Hover Left: Faint slate pulses flowing INWARD toward the center seam */}
          <path
            className="ai-pulse-path"
            d={AI_CONVERGENCE_PATHS[0]}
            stroke="#334155"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            className="ai-pulse-path ai-pulse-delay-1"
            d={AI_CONVERGENCE_PATHS[1]}
            stroke="#475569"
            strokeWidth="1.85"
            strokeLinecap="round"
          />
          <path
            className="ai-pulse-path ai-pulse-delay-2"
            d={AI_CONVERGENCE_PATHS[2]}
            stroke="#334155"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Tiny 3px dots at curve intersections */}
          {AGENT_NODES.map((pt, idx) => (
            <circle
              key={`node-${idx}`}
              cx={pt.x}
              cy={pt.y}
              r="2.2"
              fill="rgba(51, 65, 85, 0.48)"
            />
          ))}

          {/* Ultra-subtle monospace telemetry tags (~12-15% opacity) */}
          <text
            x="296"
            y="108"
            fill="rgba(30, 41, 59, 0.18)"
            fontSize="10.5"
            fontFamily="var(--font-mono), monospace"
          >
            guardrail: pass
          </text>
          <text
            x="130"
            y="504"
            fill="rgba(30, 41, 59, 0.18)"
            fontSize="10.5"
            fontFamily="var(--font-mono), monospace"
          >
            rag_score: 0.96
          </text>
          <text
            x="342"
            y="580"
            fill="rgba(30, 41, 59, 0.15)"
            fontSize="10.5"
            fontFamily="var(--font-mono), monospace"
          >
            agent_route: verified
          </text>
        </motion.svg>
      </motion.div>

      {/* RIGHT WORLD: DANIYAL — Production System Blueprint (#F4F6F9 Cool Off-White) */}
      <motion.div
        className={`absolute inset-0 bg-[#F4F6F9] ${isPlatformActive ? "platform-active" : ""}`}
        style={{ clipPath: isInteractive ? rightClip : "inset(0 0 0 50%)" }}
      >
        {/* 24px engineering architecture dot-grid */}
        <div className="absolute inset-0 dot-grid-light opacity-75" />

        <motion.svg
          className="absolute inset-0 w-full h-full will-change-transform"
          style={{ x: parallaxX, y: parallaxY, opacity: rightSvgOpacity }}
          viewBox="0 0 1440 740"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Subtle left-side orthogonal extension revealed when Daniyal's world expands leftward */}
          <path
            d="M 430 168 L 612 168 L 612 244 L 720 244"
            stroke="rgba(30, 41, 59, 0.16)"
            strokeWidth="1.1"
          />

          {/* Sharp 90-degree orthogonal routing lines radiating OUTWARD from center seam */}
          <path d={ORTHO_TRACKS.apiGateway} stroke="rgba(30, 41, 59, 0.22)" strokeWidth="1.15" />
          <path d={ORTHO_TRACKS.authEdge} stroke="rgba(30, 41, 59, 0.18)" strokeWidth="1.15" />
          <path d={ORTHO_TRACKS.vectorDb} stroke="rgba(30, 41, 59, 0.22)" strokeWidth="1.15" />
          <path d={ORTHO_TRACKS.clientUi} stroke="rgba(30, 41, 59, 0.18)" strokeWidth="1.15" />

          {/* Tiny orthogonal junction markers */}
          <rect x="958" y="242" width="4" height="4" fill="rgba(30, 41, 59, 0.34)" />
          <rect x="1034" y="242" width="4" height="4" fill="rgba(30, 41, 59, 0.30)" />
          <rect x="922" y="472" width="4" height="4" fill="rgba(30, 41, 59, 0.34)" />
          <rect x="1222" y="540" width="4" height="4" fill="rgba(30, 41, 59, 0.30)" />

          {/* Hover Right: Tiny dark-slate data packets gliding OUTWARD along 90° tracks */}
          <path
            className="platform-packet-path"
            d={ORTHO_TRACKS.apiGateway}
            stroke="#0F172A"
            strokeWidth="2.4"
            strokeLinecap="square"
          />
          <path
            className="platform-packet-path packet-delay-1"
            d={ORTHO_TRACKS.authEdge}
            stroke="#1E293B"
            strokeWidth="2.2"
            strokeLinecap="square"
          />
          <path
            className="platform-packet-path packet-delay-2"
            d={ORTHO_TRACKS.vectorDb}
            stroke="#0F172A"
            strokeWidth="2.4"
            strokeLinecap="square"
          />
          <path
            className="platform-packet-path packet-delay-3"
            d={ORTHO_TRACKS.clientUi}
            stroke="#1E293B"
            strokeWidth="2.2"
            strokeLinecap="square"
          />

          {/* 4 Lightly Labeled Hairline System Boxes (~16-22% opacity) */}
          <g transform="translate(1108, 134)">
            <rect
              x="0"
              y="0"
              width="126"
              height="36"
              rx="6"
              fill="rgba(255, 255, 255, 0.78)"
              stroke="rgba(30, 41, 59, 0.22)"
              strokeWidth="1"
            />
            <text
              x="63"
              y="22"
              textAnchor="middle"
              fill="rgba(15, 23, 42, 0.32)"
              fontSize="10.5"
              fontFamily="var(--font-mono), monospace"
            >
              API Gateway
            </text>
          </g>

          <g transform="translate(1228, 208)">
            <rect
              x="0"
              y="0"
              width="128"
              height="36"
              rx="6"
              fill="rgba(255, 255, 255, 0.78)"
              stroke="rgba(30, 41, 59, 0.22)"
              strokeWidth="1"
            />
            <text
              x="64"
              y="22"
              textAnchor="middle"
              fill="rgba(15, 23, 42, 0.32)"
              fontSize="10.5"
              fontFamily="var(--font-mono), monospace"
            >
              Auth &amp; Edge
            </text>
          </g>

          <g transform="translate(1056, 524)">
            <rect
              x="0"
              y="0"
              width="120"
              height="36"
              rx="6"
              fill="rgba(255, 255, 255, 0.78)"
              stroke="rgba(30, 41, 59, 0.22)"
              strokeWidth="1"
            />
            <text
              x="60"
              y="22"
              textAnchor="middle"
              fill="rgba(15, 23, 42, 0.32)"
              fontSize="10.5"
              fontFamily="var(--font-mono), monospace"
            >
              Vector DB
            </text>
          </g>

          <g transform="translate(1264, 590)">
            <rect
              x="0"
              y="0"
              width="118"
              height="36"
              rx="6"
              fill="rgba(255, 255, 255, 0.78)"
              stroke="rgba(30, 41, 59, 0.22)"
              strokeWidth="1"
            />
            <text
              x="59"
              y="22"
              textAnchor="middle"
              fill="rgba(15, 23, 42, 0.32)"
              fontSize="10.5"
              fontFamily="var(--font-mono), monospace"
            >
              Client UI
            </text>
          </g>
        </motion.svg>
      </motion.div>

      {/* LIVE MOVING VERTICAL SPLIT HAIRLINE */}
      <motion.div
        className="pointer-events-none absolute top-0 bottom-0 w-px z-10 will-change-transform"
        style={{
          left: isInteractive ? dividerLeft : "50%",
          background:
            "linear-gradient(to bottom, transparent 0%, rgba(17,17,17,0.10) 14%, rgba(17,17,17,0.16) 54%, rgba(17,17,17,0.04) 94%, transparent 100%)",
        }}
      />
    </div>
  );
}
