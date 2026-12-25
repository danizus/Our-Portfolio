"use client";

import { useEffect, useRef, useState } from "react";

const MARQUEE_ROWS: {
  id: string;
  label: string;
  directionClass: string;
  items: string[];
}[] = [
  {
    id: "ai-agents",
    label: "AI and Agents Stack",
    directionClass: "marquee-left",
    items: [
      "Multi-Agent Systems",
      "LangGraph",
      "RAG Pipelines",
      "Document Parsing",
      "Tool Calling",
      "Guardrails & Eval",
      "Vector Search",
      "LLM Security",
      "Structured Outputs",
      "Prompt Hardening",
    ],
  },
  {
    id: "fullstack-platform",
    label: "Full-Stack and Platform Stack",
    directionClass: "marquee-right",
    items: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "FastAPI",
      "Python",
      "PostgreSQL",
      "pgvector",
      "Redis",
      "REST & WebSockets",
    ],
  },
  {
    id: "infra-production",
    label: "Infrastructure and Production Stack",
    directionClass: "marquee-left-slow",
    items: [
      "AWS Architecture",
      "Docker",
      "CI/CD",
      "Observability",
      "Cost Optimization",
      "Auth & RBAC",
      "Edge Caching",
      "System Design",
      "API Gateways",
      "Cloud Deployment",
    ],
  },
];

export function TechStackMarquee() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      id="stack"
      data-paused={!inView}
      aria-label="Core engineering and AI tech stack"
      className="scroll-mt-20 mt-14 lg:mt-20 w-full overflow-hidden marquee-mask space-y-3"
    >
      {MARQUEE_ROWS.map((row) => (
        <div key={row.id} className="marquee-row flex overflow-hidden">
          <div
            className={`marquee-track ${row.directionClass} flex shrink-0 items-center gap-3 pr-3 will-change-transform`}
          >
            {/* Render two identical halves so -50% translate loops seamlessly */}
            {[0, 1].map((dup) => (
              <div
                key={dup}
                aria-hidden={dup === 1 ? true : undefined}
                className="flex shrink-0 items-center gap-3"
              >
                {row.items.map((tech) => (
                  <span
                    key={`${row.id}-${dup}-${tech}`}
                    className="inline-flex items-center bg-[#0E0E11] border border-white/10 hover:border-white/25 hover:bg-[#18181B] text-zinc-300 text-xs font-mono px-4 py-2 rounded-md whitespace-nowrap transition-colors duration-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
