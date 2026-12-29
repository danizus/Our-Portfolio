"use client";

import { ArrowUp } from "lucide-react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

export function FooterQuickLinks() {
  const { scrollToTarget } = useSmoothScroll();

  return (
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
        PROJECTS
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
  );
}

export function BackToTopButton() {
  const { scrollToTop } = useSmoothScroll();

  return (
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
  );
}
