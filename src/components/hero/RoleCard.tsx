"use client";

import { motion, type MotionValue } from "framer-motion";

interface RoleCardProps {
  side: "left" | "right";
  eyebrow: string;
  headline: string;
  subLabel: string;
  description: string;
  opacity: MotionValue<number>;
  shiftX: MotionValue<number>;
  scale: MotionValue<number>;
  isInteractive: boolean;
}

export function RoleCard({
  side,
  eyebrow,
  headline,
  subLabel,
  description,
  opacity,
  shiftX,
  scale,
  isInteractive,
}: RoleCardProps) {
  const isRight = side === "right";

  return (
    <motion.div
      style={
        isInteractive
          ? { opacity, x: shiftX, scale }
          : { opacity: 1, x: 0, scale: 1 }
      }
      className={`pointer-events-auto select-text will-change-transform w-full lg:w-[275px] xl:w-[320px] rounded-xl lg:rounded-none border border-[#E5E7EB] lg:border-none bg-white/90 lg:bg-transparent p-4 lg:p-0 shadow-[0_6px_20px_rgba(17,17,17,0.04)] lg:shadow-none ${
        isRight ? "text-left lg:text-right" : "text-left"
      }`}
    >
      <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.13em] uppercase text-[#666666] mb-1.5">
        {eyebrow}
      </p>

      <h3 className="text-[28px] sm:text-[34px] lg:text-[36px] xl:text-[42px] font-bold tracking-[-0.04em] leading-[1.06] text-[#222222] whitespace-nowrap">
        {headline}
      </h3>

      <p className="mt-2 font-mono text-[10px] sm:text-[11px] tracking-[0.11em] uppercase text-[#374151] font-semibold">
        {subLabel}
      </p>

      <p
        className={`mt-1.5 text-[13.5px] xl:text-[14.5px] leading-[1.55] text-[#666666] max-w-[275px] xl:max-w-[300px] ${
          isRight ? "lg:ml-auto" : ""
        }`}
      >
        {description}
      </p>
    </motion.div>
  );
}
