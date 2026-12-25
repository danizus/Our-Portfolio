"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUp, ArrowUpRight, Check } from "lucide-react";
import { CONTACT_CONFIG } from "@/data/contact";
import { SERVICE_PAGES } from "@/data/servicePages";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ContactFooterSection() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollToTop, scrollToTarget } = useSmoothScroll();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_CONFIG.email);
    } catch {
      // Fallback for restricted clipboard contexts
      const textArea = document.createElement("textarea");
      textArea.value = CONTACT_CONFIG.email;
      textArea.style.position = "fixed";
      textArea.style.opacity = "0";
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
    }

    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer
      id="contact"
      className="relative z-20 scroll-mt-20 w-full bg-[#050505] text-[#FFFFFF] border-t border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-12 pt-20 md:pt-28 lg:pt-36 pb-10">
        {/* Two-Column Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center pb-16 md:pb-24 lg:pb-28">
          {/* Left Column (6 cols — Giant Display CTA) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
            className="lg:col-span-6"
          >
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#71717A] mb-4">
              START A PROJECT
            </p>

            <h2
              className="text-[clamp(2.4rem,10.5vw,4.5rem)] lg:text-7xl font-black uppercase tracking-tighter leading-[0.92] bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, #FFFFFF 20%, #A1A1AA 100%)",
              }}
            >
              <span className="block">LET&apos;S BUILD</span>
              <span className="block">INTELLIGENT</span>
              <span className="block">SYSTEMS.</span>
            </h2>

            <p className="text-[#A1A1AA] text-sm sm:text-base leading-relaxed mt-5 sm:mt-6 max-w-md">
              Talk directly to the two engineers who will architect and ship your
              system.
            </p>

            {/* Action Buttons */}
            <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <a
                href={CONTACT_CONFIG.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center bg-[#FFFFFF] text-[#050505] hover:bg-zinc-200 active:scale-[0.98] font-semibold text-xs sm:text-sm tracking-wide uppercase px-6 py-4 rounded-lg transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                BOOK A TECHNICAL CALL
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-live="polite"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#0E0E11] border border-white/15 hover:border-white/35 active:scale-[0.98] text-[#FFFFFF] font-semibold text-xs sm:text-sm tracking-wide uppercase px-6 py-4 rounded-lg transition-all cursor-pointer sm:min-w-[146px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {copied ? (
                  <>
                    <span>COPIED</span>
                    <Check className="w-4 h-4" aria-hidden="true" />
                  </>
                ) : (
                  <span>COPY EMAIL</span>
                )}
              </button>
            </div>
          </motion.div>

          {/* Right Column (6 cols — Direct Contact & Profiles Card) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.7,
              delay: prefersReducedMotion ? 0 : 0.12,
              ease: EASE_OUT_EXPO,
            }}
            className="lg:col-span-6"
          >
            <div className="bg-[#0E0E11] border border-white/[0.08] rounded-2xl p-5 sm:p-8 divide-y divide-white/[0.08]">
              {/* Row 1: Availability */}
              <div className="py-5 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="font-mono text-xs tracking-widest uppercase text-[#71717A]">
                  AVAILABILITY
                </span>
                <span className="text-sm sm:text-base text-[#FFFFFF] flex items-center gap-2.5">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="status-pulse absolute inline-flex h-full w-full rounded-full bg-[#22C55E]/75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#22C55E]" />
                  </span>
                  <span>{CONTACT_CONFIG.availability}</span>
                </span>
              </div>

              {/* Row 2: Engagement */}
              <div className="py-5 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="font-mono text-xs tracking-widest uppercase text-[#71717A]">
                  ENGAGEMENT
                </span>
                <span className="text-sm sm:text-base text-zinc-200">
                  {CONTACT_CONFIG.engagement}
                </span>
              </div>

              {/* Row 3: Core Focus */}
              <div className="py-5 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="font-mono text-xs tracking-widest uppercase text-[#71717A]">
                  CORE FOCUS
                </span>
                <span className="text-sm sm:text-base text-zinc-200">
                  {CONTACT_CONFIG.coreFocus}
                </span>
              </div>

              {/* Row 4: Profiles */}
              <div className="py-5 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="font-mono text-xs tracking-widest uppercase text-[#71717A]">
                  PROFILES
                </span>
                <div className="flex flex-wrap items-center gap-2.5">
                  {CONTACT_CONFIG.profiles.map((profile) => (
                    <a
                      key={profile.name}
                      href={profile.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-[#141418] border border-white/10 hover:border-white/30 text-zinc-200 hover:text-white text-xs font-mono px-4 py-2 rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <span>{profile.name}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Quiet Horizontal Specialties Row for SEO & Crawler Discovery */}
        <div className="border-t border-white/[0.08] py-6 flex flex-col md:flex-row md:items-center gap-3 md:gap-6 font-mono text-[11px] tracking-wider uppercase text-[#71717A]">
          <span className="shrink-0 text-zinc-500">SPECIALTIES:</span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {SERVICE_PAGES.map((page) => (
              <Link
                key={page.slug}
                href={`/services/${page.slug}`}
                className="text-zinc-400 hover:text-white transition-colors"
              >
                {page.shortLabel}
              </Link>
            ))}
          </div>
        </div>

        {/* Minimal Bottom Footer Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs tracking-wider uppercase text-[#71717A]">
          <span>&copy; 2026 DANIYAL &amp; HASSAN</span>

          <nav
            aria-label="Footer quick links"
            className="hidden md:flex items-center gap-5"
          >
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget("#work");
              }}
              className="hover:text-white transition-colors"
            >
              WORK
            </a>
            <span className="text-white/20" aria-hidden="true">
              &middot;
            </span>
            <a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget("#services");
              }}
              className="hover:text-white transition-colors"
            >
              SERVICES
            </a>
            <span className="text-white/20" aria-hidden="true">
              &middot;
            </span>
            <a
              href="#play"
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget("#play");
              }}
              className="hover:text-white transition-colors"
            >
              PLAY
            </a>
          </nav>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded-sm"
          >
            <span>BACK TO TOP</span>
            <ArrowUp
              className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
