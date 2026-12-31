"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Check, Mail, Phone } from "lucide-react";
import { CONTACT_CONFIG } from "@/data/contact";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

const DESKTOP_LINKS = [
  { id: "intro", label: "About", href: "#intro" },
  { id: "services", label: "Services", href: "#services" },
  { id: "work", label: "Projects", href: "#work" },
  { id: "play", label: "Play", href: "#play" },
];

const OBSERVED_SECTIONS = ["top", "intro", "services", "work", "play", "contact"];

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>("top");
  const [emailCopied, setEmailCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);
  const { scrollToTarget, scrollToTop } = useSmoothScroll();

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

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (href === "#top") {
      scrollToTop();
    } else {
      scrollToTarget(href);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_CONFIG.email);
    } catch {
      const textArea = document.createElement("textarea");
      textArea.value = CONTACT_CONFIG.email;
      textArea.style.position = "fixed";
      textArea.style.opacity = "0";
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
    }
    setEmailCopied(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setEmailCopied(false);
      copyTimerRef.current = null;
    }, 2000);
  };

  return (
    <header className="relative z-50 bg-[#111111] border-b border-white/[0.08]">
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8 h-14 lg:h-16 flex items-center justify-between gap-4">
        {/* Left: Brand Mark + Availability Indicator */}
        <div className="flex items-center gap-3 lg:gap-4 min-w-0">
          <a
            href="#top"
            onClick={(e) => handleNavClick(e, "#top")}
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

        {/* Right: Desktop Navigation (>= lg) + Email & Call Icon Buttons (< lg) */}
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

          {/* Mobile / Tablet Quick Contact Actions (< lg) */}
          <div className="lg:hidden relative flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={emailCopied ? "Email copied to clipboard" : "Copy email address"}
              title={emailCopied ? "Email copied!" : "Copy email address"}
              className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-white/15 bg-white/[0.04] hover:bg-white/[0.1] active:scale-[0.96] text-white transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {emailCopied ? (
                <Check className="w-4 h-4 text-[#34D399]" aria-hidden="true" />
              ) : (
                <Mail className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            <a
              href={CONTACT_CONFIG.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Book a call"
              title="Book a call"
              className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-white hover:bg-[#EAEAEA] active:scale-[0.96] text-[#111111] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
            </a>

            {emailCopied && (
              <span
                role="status"
                aria-live="polite"
                className="pointer-events-none absolute right-0 top-full mt-2 px-2.5 py-1 rounded-md bg-[#111111] border border-white/15 text-[10px] font-mono uppercase tracking-[0.12em] text-[#34D399] shadow-lg whitespace-nowrap"
              >
                Email Copied
              </span>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
