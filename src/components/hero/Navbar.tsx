"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CONTACT_CONFIG } from "@/data/contact";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

const DESKTOP_LINKS = [
  { id: "intro", label: "About", href: "#intro" },
  { id: "services", label: "Services", href: "#services" },
  { id: "work", label: "Projects", href: "#work" },
  { id: "play", label: "Play", href: "#play" },
];

const MOBILE_MENU_LINKS = [
  { num: "01", id: "intro", label: "ABOUT", href: "#intro" },
  { num: "02", id: "services", label: "SERVICES", href: "#services" },
  { num: "03", id: "work", label: "PROJECTS", href: "#work" },
  { num: "04", id: "play", label: "PLAY", href: "#play" },
  { num: "05", id: "contact", label: "CONTACT", href: "#contact" },
];

const OBSERVED_SECTIONS = ["top", "intro", "services", "work", "play", "contact"];
const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("top");
  const { scrollToTarget, scrollToTop } = useSmoothScroll();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    let rafId = 0;

    const updateActive = () => {
      rafId = 0;
      const center = window.innerHeight * 0.42;
      let matched = "top";

      for (const id of OBSERVED_SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= center && rect.bottom >= center) {
          matched = id;
          break;
        }
      }

      setActiveSection((prev) => (prev !== matched ? matched : prev));
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Lock body scroll & support Escape when full-screen mobile overlay is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = (
    e: MouseEvent<HTMLAnchorElement>,
    href: string,
    closeMobile = false
  ) => {
    e.preventDefault();
    if (closeMobile) setMobileOpen(false);
    if (href === "#top") {
      scrollToTop();
    } else {
      scrollToTarget(href);
    }
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 bg-[#111111]/95 backdrop-blur-md border-b border-white/[0.08]">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8 h-14 lg:h-16 flex items-center justify-between gap-4">
          {/* Left: Brand Mark + Availability Indicator */}
          <div className="flex items-center gap-3 lg:gap-4 min-w-0">
            <a
              href="#top"
              onClick={(e) => handleNavClick(e, "#top", true)}
              className="flex items-center gap-2.5 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded-sm"
              aria-label="Daniyal and Hassan Home"
            >
              <span className="w-7 h-7 lg:w-8 lg:h-8 rounded-full border border-white/25 bg-white/[0.06] flex items-center justify-center transition-colors group-hover:border-white/50">
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect x="2.5" y="2.5" width="4" height="11" rx="1" fill="#FFFFFF" />
                  <rect
                    x="9.5"
                    y="2.5"
                    width="4"
                    height="11"
                    rx="1"
                    stroke="#A3A3A3"
                    strokeWidth="1.4"
                  />
                </svg>
              </span>
              <span className="text-[14px] sm:text-[15px] font-semibold tracking-tight text-white whitespace-nowrap">
                Daniyal <span className="text-[#888888] font-normal">&amp;</span> Hassan
              </span>
            </a>

            {/* Compact pulsing availability dot on < lg */}
            <span
              className="lg:hidden relative flex h-2 w-2 shrink-0"
              title="Available for New Builds"
              aria-label="Available for New Builds"
            >
              <span className="status-pulse absolute inline-flex h-full w-full rounded-full bg-[#34D399]/75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#34D399]" />
            </span>

            {/* Full availability badge on Desktop (>= lg) */}
            <div className="hidden lg:inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/[0.1]">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="status-pulse absolute inline-flex h-full w-full rounded-full bg-[#34D399]/75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#34D399]" />
              </span>
              <span className="text-[11px] font-medium text-[#D4D4D4] tracking-tight whitespace-nowrap">
                Available for New Builds
              </span>
            </div>
          </div>

          {/* Right: Desktop Navigation (>= lg) + Minimal 2-Line Hamburger (< lg) */}
          <div className="flex items-center gap-6">
            <nav aria-label="Primary" className="hidden lg:flex items-center gap-6">
              {DESKTOP_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative py-1 text-[13px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded-sm ${
                      isActive
                        ? "text-white font-medium"
                        : "text-[#A1A1AA] hover:text-white"
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute inset-x-0 -bottom-0.5 h-px bg-white transition-opacity duration-200 ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </nav>

            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="hidden lg:inline-flex items-center justify-center px-3.5 py-1.5 rounded-md text-[13px] font-medium bg-white hover:bg-[#EAEAEA] text-[#111111] transition-all active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Talk directly with us
            </a>

            {/* Minimal 2-line architectural hamburger toggle (< lg) */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="lg:hidden relative inline-flex flex-col items-center justify-center w-9 h-9 rounded-md text-white hover:bg-white/10 active:scale-[0.96] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span
                className={`block h-[1.5px] w-5 bg-white transition-transform duration-300 ease-out ${
                  mobileOpen ? "translate-y-[3.25px] rotate-45" : "-translate-y-[3px]"
                }`}
              />
              <span
                className={`block h-[1.5px] w-5 bg-white transition-transform duration-300 ease-out ${
                  mobileOpen ? "-translate-y-[3.25px] -rotate-45" : "translate-y-[3px]"
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen #050505 Black Editorial Menu Overlay (< lg) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden fixed inset-0 z-40 bg-[#050505] text-white pt-20 pb-8 px-6 sm:px-10 flex flex-col justify-between overflow-y-auto"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 mb-8">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="status-pulse absolute inline-flex h-full w-full rounded-full bg-[#34D399]/75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#34D399]" />
                </span>
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-zinc-300">
                  Available for New Builds
                </span>
              </div>

              <nav aria-label="Mobile editorial navigation" className="divide-y divide-white/[0.08]">
                {MOBILE_MENU_LINKS.map((link, idx) => {
                  const isActive = activeSection === link.id;
                  return (
                    <motion.a
                      key={link.id}
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href, true)}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 18 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.45,
                        delay: prefersReducedMotion ? 0 : 0.05 + idx * 0.05,
                        ease: EASE_OUT_EXPO,
                      }}
                      className="group py-4 sm:py-5 flex items-baseline justify-between gap-4 active:scale-[0.99] transition-transform"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs tracking-[0.16em] text-[#71717A]">
                          {link.num}
                        </span>
                        <span
                          className={`text-[clamp(1.75rem,7.5vw,2.75rem)] font-black uppercase tracking-tight leading-none transition-colors ${
                            isActive
                              ? "text-white"
                              : "text-zinc-400 group-hover:text-white"
                          }`}
                        >
                          {link.label}
                        </span>
                      </div>
                      {isActive && (
                        <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-zinc-400">
                          Current
                        </span>
                      )}
                    </motion.a>
                  );
                })}
              </nav>
            </div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.25, ease: EASE_OUT_EXPO }}
              className="pt-8 border-t border-white/[0.08] space-y-3"
            >
              <a
                href={CONTACT_CONFIG.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center px-6 py-4 rounded-lg bg-white hover:bg-zinc-200 active:scale-[0.98] text-[#050505] font-semibold text-xs sm:text-sm tracking-wide uppercase transition-all"
              >
                BOOK A FREE INTRO CALL
              </a>
              <p className="text-center font-mono text-[10px] tracking-[0.14em] uppercase text-[#71717A]">
                Direct to Daniyal &amp; Hassan · 0 Account Managers
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
