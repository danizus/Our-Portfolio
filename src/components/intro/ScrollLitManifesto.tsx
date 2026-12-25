"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

interface PhraseSegment {
  text: string;
  highlight?: boolean;
}

interface WordItem {
  word: string;
  highlight: boolean;
}

const MANIFESTO_SEGMENTS: PhraseSegment[] = [
  { text: "Agencies charge you for " },
  { text: "overhead, handoffs, and inflated retainers", highlight: true },
  { text: ". We are " },
  { text: "two independent engineers", highlight: true },
  { text: " who own the " },
  { text: "entire stack together", highlight: true },
  { text: ". One focuses on " },
  { text: "models, agents, and guardrails", highlight: true },
  { text: ", while the other builds " },
  { text: "backends, integrations, and interfaces", highlight: true },
  { text: ". You get " },
  { text: "usable production AI", highlight: true },
  { text: " engineered for " },
  { text: "strict security", highlight: true },
  { text: ", " },
  { text: "controlled inference costs", highlight: true },
  { text: ", and " },
  { text: "clean, maintainable code", highlight: true },
  { text: "." },
];

// Tokenize into words while keeping punctuation cleanly attached to the preceding word
const MANIFESTO_WORDS: WordItem[] = MANIFESTO_SEGMENTS.flatMap((segment) => {
  const parts = segment.text.split(/(\s+)/);
  return parts
    .filter((part) => part.length > 0 && !/^\s+$/.test(part))
    .map((word) => ({
      word,
      highlight: Boolean(segment.highlight),
    }));
});

interface WordTokenProps {
  word: string;
  highlight: boolean;
  progress: MotionValue<number>;
  range: [number, number];
  isPunctuationOnly: boolean;
}

function WordToken({
  word,
  highlight,
  progress,
  range,
  isPunctuationOnly,
}: WordTokenProps) {
  const opacity = useTransform(progress, range, [0.08, 1]);

  return (
    <motion.span
      style={{ opacity }}
      className={`${isPunctuationOnly ? "" : "ml-[0.28em] first:ml-0"} inline-block ${
        highlight ? "text-[#FFFFFF] font-semibold" : "text-[#71717A] font-normal"
      }`}
    >
      {word}
    </motion.span>
  );
}

export function ScrollLitManifesto() {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 88%", "center 42%"],
  });

  if (prefersReducedMotion) {
    return (
      <p className="text-lg sm:text-xl lg:text-2xl leading-[1.65] lg:leading-[1.68] tracking-[-0.01em] text-[#71717A]">
        {MANIFESTO_SEGMENTS.map((seg, i) => (
          <span
            key={i}
            className={seg.highlight ? "text-[#FFFFFF] font-semibold" : undefined}
          >
            {seg.text}
          </span>
        ))}
      </p>
    );
  }

  const total = MANIFESTO_WORDS.length;

  return (
    <p
      ref={containerRef}
      className="text-lg sm:text-xl lg:text-2xl leading-[1.65] lg:leading-[1.68] tracking-[-0.01em] text-[#71717A]"
    >
      {MANIFESTO_WORDS.map((item, idx) => {
        const start = (idx / total) * 0.84;
        const end = Math.min(1, start + 0.16);
        const isPunctuationOnly = /^[.,;:!?—-]+$/.test(item.word);
        return (
          <WordToken
            key={`${idx}-${item.word}`}
            word={item.word}
            highlight={item.highlight}
            progress={scrollYProgress}
            range={[start, end]}
            isPunctuationOnly={isPunctuationOnly}
          />
        );
      })}
    </p>
  );
}
