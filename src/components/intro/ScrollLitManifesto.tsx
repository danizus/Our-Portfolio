"use client";

import { Fragment, useRef } from "react";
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
  { text: "An AI feature means nothing unless it is " },
  { text: "engineered for real outcomes", highlight: true },
  { text: ". In production, " },
  { text: "security, reliability, and maintainability", highlight: true },
  { text: " matter more than hype. As " },
  { text: "two complementary engineers", highlight: true },
  { text: ", we understand your " },
  { text: "business goals first", highlight: true },
  { text: " and ship " },
  { text: "complete, resilient systems", highlight: true },
  { text: " that hold up under real users and drive " },
  { text: "measurable revenue", highlight: true },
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
}

function WordToken({ word, highlight, progress, range }: WordTokenProps) {
  const opacity = useTransform(progress, range, [0.08, 1]);

  return (
    <motion.span
      style={{ opacity }}
      className={`inline-block ${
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
        const nextWord = MANIFESTO_WORDS[idx + 1]?.word;
        const nextIsPunctuationOnly = Boolean(
          nextWord && /^[.,;:!?—-]+$/.test(nextWord)
        );
        const addSpace = idx < total - 1 && !nextIsPunctuationOnly;

        return (
          <Fragment key={`${idx}-${item.word}`}>
            <WordToken
              word={item.word}
              highlight={item.highlight}
              progress={scrollYProgress}
              range={[start, end]}
            />
            {addSpace ? " " : null}
          </Fragment>
        );
      })}
    </p>
  );
}
