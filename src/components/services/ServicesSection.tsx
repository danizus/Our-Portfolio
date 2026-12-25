"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Plus } from "lucide-react";
import { SERVICES } from "@/data/services";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ServicesSection() {
  const [openId, setOpenId] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const toggleRow = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="services"
      className="relative z-20 scroll-mt-20 w-full bg-[#FAFAFA] text-[#09090B]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-12 py-20 md:py-28 lg:py-36">
        {/* Right-Aligned Editorial Header (Exact Reference Match) */}
        <div className="flex flex-col items-end text-right mb-12 md:mb-16">
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            className="font-mono text-[11px] sm:text-xs tracking-[0.22em] uppercase text-[#71717A] mb-3"
          >
            SERVICES &amp; CAPABILITIES
          </motion.p>

          <h2 className="text-[clamp(2.6rem,11.5vw,5.25rem)] lg:text-[84px] font-black uppercase tracking-[-0.04em] leading-[0.88] text-[#09090B]">
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block will-change-transform"
                initial={prefersReducedMotion ? false : { y: 36, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.65, delay: 0.05, ease: EASE_OUT_EXPO }}
              >
                WHAT WE
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block will-change-transform"
                initial={prefersReducedMotion ? false : { y: 36, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.68, delay: 0.14, ease: EASE_OUT_EXPO }}
              >
                CAN DO
              </motion.span>
            </span>
          </h2>
        </div>

        {/* 5 Numbered Expandable Editorial Rows (01 -> 05) — all content kept in SSR DOM */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: prefersReducedMotion ? 0 : 0.08,
              },
            },
          }}
          className="w-full"
        >
          {SERVICES.map((service) => {
            const isOpen = openId === service.id;
            const panelId = `service-panel-${service.id}`;

            return (
              <motion.div
                key={service.id}
                variants={{
                  hidden: prefersReducedMotion
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 18 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.55, ease: EASE_OUT_EXPO },
                  },
                }}
                className="relative"
              >
                {/* Top 1px Hairline Divider drawing cleanly left-to-right */}
                <motion.div
                  initial={prefersReducedMotion ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
                  className={`h-px w-full origin-left transition-colors duration-200 ${
                    isOpen ? "bg-[#D4D4D8]" : "bg-[#E5E7EB]"
                  }`}
                  aria-hidden="true"
                />

                <div
                  className={`transition-colors duration-200 ${
                    isOpen ? "bg-[#FFFFFF]" : "hover:bg-[#FFFFFF]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleRow(service.id)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="group w-full flex items-center justify-between gap-3 sm:gap-4 py-5 md:py-7 px-0 hover:px-2 focus-visible:px-2 text-left cursor-pointer active:scale-[0.99] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#09090B]"
                  >
                    <div className="flex items-center gap-4 sm:gap-5 min-w-0">
                      {/* Crisp Square Monospace Index Badge (01–05) */}
                      <span
                        className={`w-9 h-9 shrink-0 flex items-center justify-center font-mono text-[11px] font-medium rounded-[2px] border transition-colors duration-200 ${
                          isOpen
                            ? "bg-[#09090B] text-[#FFFFFF] border-[#09090B]"
                            : "bg-[#FFFFFF] text-[#09090B] border-[#E5E7EB] group-hover:bg-[#09090B] group-hover:text-[#FFFFFF] group-hover:border-[#09090B]"
                        }`}
                      >
                        {service.index}
                      </span>

                      {/* Semantic H3 Bold Uppercase Service Title */}
                      <h3
                        className={`text-[15px] sm:text-lg lg:text-[20px] font-bold uppercase tracking-[-0.015em] leading-snug text-[#09090B] transition-transform duration-200 ${
                          isOpen
                            ? "translate-x-1.5"
                            : "group-hover:translate-x-1.5"
                        }`}
                      >
                        {service.title}
                      </h3>
                    </div>

                    {/* Minimal Thin + Icon Rotating 45deg into × */}
                    <span
                      className="shrink-0 w-8 h-8 flex items-center justify-end text-[#18181B]"
                      aria-hidden="true"
                    >
                      <Plus
                        strokeWidth={1.35}
                        className={`w-[18px] h-[18px] transition-transform duration-300 ease-out ${
                          isOpen ? "rotate-45 text-[#09090B]" : "rotate-0"
                        }`}
                      />
                    </span>
                  </button>

                  {/* CSS grid-rows accordion keeps all 5 descriptions permanently in SSR HTML for SEO/AI crawlers */}
                  <div
                    id={panelId}
                    role="region"
                    aria-label={service.title}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0 pointer-events-none"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="pb-8 pt-1 px-2 md:pl-[62px] md:pr-4 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                        <div className="lg:col-span-7 space-y-4">
                          <p className="text-[15px] md:text-base leading-[1.7] text-[#52525B]">
                            {service.description}
                          </p>
                          <Link
                            href={`/services/${service.slug}`}
                            tabIndex={isOpen ? 0 : -1}
                            className="group/link inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-[#09090B] hover:text-[#52525B] transition-colors"
                          >
                            <span>Read Full Breakdown</span>
                            <ArrowRight
                              className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-1"
                              aria-hidden="true"
                            />
                          </Link>
                        </div>

                        <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-2">
                          {service.tags.map((tag) => (
                            <span
                              key={tag}
                              className="inline-flex items-center bg-[#FAFAFA] border border-[#E5E7EB] text-[#09090B] text-xs font-mono px-3 py-1.5 rounded-[4px]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}

          {/* Closing Bottom 1px Hairline Divider */}
          <motion.div
            initial={prefersReducedMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.25, ease: EASE_OUT_EXPO }}
            className="h-px w-full origin-left bg-[#E5E7EB]"
            aria-hidden="true"
          />
        </motion.div>
      </div>
    </section>
  );
}
