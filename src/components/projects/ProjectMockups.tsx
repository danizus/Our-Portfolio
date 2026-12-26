"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { ProjectMockupId } from "@/data/projects";

function BrowserFrame({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="relative h-full flex flex-col rounded-xl bg-[#0B0B0D] border border-white/[0.08] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.55)] transition-colors duration-300 group-hover:border-white/[0.22]">
      {/* Window chrome */}
      <div className="shrink-0 flex items-center justify-between px-4 h-9 border-b border-white/[0.07] bg-[#0E0E11]">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-white/[0.16]" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/[0.11]" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/[0.07]" />
        </div>
        <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#71717A]">
          {label}
        </span>
        <span className="w-10" aria-hidden="true" />
      </div>
      <div className="flex-1 flex flex-col justify-center p-4 sm:p-5">{children}</div>
    </div>
  );
}

function DocuForgeMockup() {
  return (
    <BrowserFrame label="docuforge // parser">
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-4 min-h-[250px] sm:min-h-[280px]">
        {/* Left pane: wireframe document bounding-box scan */}
        <div className="sm:col-span-6 rounded-lg bg-[#0E0E11] border border-white/[0.07] p-3.5 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-2">
              {/* Highlighted bounding box 1 */}
              <div className="relative border border-white/40 bg-white/[0.03] px-2.5 py-2 w-[62%]">
                <span className="absolute -top-1 -left-1 w-1.5 h-1.5 bg-white" />
                <span className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-white" />
                <span className="absolute -bottom-1 -left-1 w-1.5 h-1.5 bg-white" />
                <span className="absolute -bottom-1 -right-1 w-1.5 h-1.5 bg-white" />
                <div className="h-1.5 w-14 bg-white/40 rounded-full" />
                <div className="h-1 w-20 bg-white/18 rounded-full mt-1.5" />
              </div>
              <div className="space-y-1.5 pt-1">
                <div className="h-1 w-12 bg-white/15 rounded-full ml-auto" />
                <div className="h-1 w-9 bg-white/10 rounded-full ml-auto" />
              </div>
            </div>

            {/* Bounding box 2 */}
            <div className="relative border border-white/25 bg-white/[0.02] px-2.5 py-2 w-[78%]">
              <span className="absolute -top-1 -left-1 w-1.5 h-1.5 bg-white/70" />
              <span className="absolute -bottom-1 -right-1 w-1.5 h-1.5 bg-white/70" />
              <div className="h-1.5 w-24 bg-white/30 rounded-full" />
              <div className="h-1 w-32 bg-white/15 rounded-full mt-1.5" />
            </div>
          </div>

          {/* Wireframe table scan */}
          <div className="mt-5 border border-white/[0.08] rounded-md overflow-hidden">
            <div className="grid grid-cols-3 gap-2 px-2.5 py-1.5 bg-white/[0.04] border-b border-white/[0.07]">
              <div className="h-1 w-8 bg-white/25 rounded-full" />
              <div className="h-1 w-10 bg-white/25 rounded-full" />
              <div className="h-1 w-6 bg-white/25 rounded-full ml-auto" />
            </div>
            {[0, 1, 2].map((row) => (
              <div
                key={row}
                className="grid grid-cols-3 gap-2 px-2.5 py-2 border-b last:border-b-0 border-white/[0.05]"
              >
                <div className="h-1 w-12 bg-white/15 rounded-full" />
                <div className="h-1 w-9 bg-white/12 rounded-full" />
                <div className="h-1 w-7 bg-white/20 rounded-full ml-auto" />
              </div>
            ))}
          </div>
        </div>

        {/* Right pane: validation table + extracted JSON payload */}
        <div className="sm:col-span-6 flex flex-col gap-3">
          {/* Validation table */}
          <div className="rounded-lg bg-[#0E0E11] border border-white/[0.07] p-3">
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#71717A]">
                Validation
              </span>
              <span className="font-mono text-[9.5px] text-white/80">
                3 / 3 pass
              </span>
            </div>
            <div className="space-y-1.5 font-mono text-[10px]">
              {[
                ["invoice_id", "0.998"],
                ["total_amount", "0.994"],
                ["tax_line", "0.991"],
              ].map(([field, score]) => (
                <div
                  key={field}
                  className="flex items-center justify-between py-1 px-2 rounded bg-white/[0.03] border border-white/[0.05]"
                >
                  <span className="text-zinc-300">{field}</span>
                  <span className="text-zinc-500 tabular-nums">{score}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Extracted JSON */}
          <div className="flex-1 rounded-lg bg-[#08080A] border border-white/[0.08] p-3 font-mono text-[10.5px] leading-[1.6] text-zinc-400">
            <p className="text-zinc-600">{"{"}</p>
            <p className="pl-3">
              <span className="text-zinc-500">&quot;document&quot;</span>:{" "}
              <span className="text-white">&quot;invoice&quot;</span>,
            </p>
            <p className="pl-3">
              <span className="text-zinc-500">&quot;fields&quot;</span>: [
              <span className="text-zinc-300">&quot;id&quot;</span>,{" "}
              <span className="text-zinc-300">&quot;total&quot;</span>,{" "}
              <span className="text-zinc-300">&quot;tax&quot;</span>],
            </p>
            <p className="pl-3">
              <span className="text-zinc-500">&quot;latency_ms&quot;</span>:{" "}
              <span className="text-zinc-200">1180</span>,
            </p>
            <p className="pl-3">
              <span className="text-zinc-500">&quot;status&quot;</span>:{" "}
              <span className="text-white">&quot;verified&quot;</span>
            </p>
            <p className="text-zinc-600">{"}"}</p>
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}

function AgentMeshMockup() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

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
    <BrowserFrame label="agentmesh // orchestrator">
      <div
        ref={ref}
        data-paused={!inView}
        className="relative rounded-lg bg-[#08080A] border border-white/[0.07] min-h-[250px] sm:min-h-[280px] flex items-center justify-center overflow-hidden"
      >
        {/* Subtle hairline dot grid */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
          aria-hidden="true"
        />

        <svg
          viewBox="0 0 600 260"
          className="relative z-10 w-full h-full max-h-[280px]"
          fill="none"
          role="img"
          aria-label="AgentMesh multi-agent node workflow diagram"
        >
          {/* Base connecting paths */}
          <path
            d="M 118 130 C 155 130, 155 72, 195 72"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1.2"
          />
          <path
            d="M 118 130 C 155 130, 155 188, 195 188"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1.2"
          />
          <path
            d="M 305 72 C 342 72, 342 122, 378 122"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1.2"
          />
          <path
            d="M 305 188 C 342 188, 342 138, 378 138"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1.2"
          />
          <path
            d="M 480 130 L 516 130"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="1.2"
          />

          {/* Subtle retry loop dashed paths */}
          <path
            d="M 250 54 C 250 28, 429 28, 429 108"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
          <path
            d="M 250 206 C 250 232, 429 232, 429 152"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1"
            strokeDasharray="3 4"
          />

          {/* Animated white pulse dots travelling along connections */}
          <path
            className="mockup-pulse"
            d="M 118 130 C 155 130, 155 72, 195 72"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            className="mockup-pulse mockup-pulse-delay-1"
            d="M 118 130 C 155 130, 155 188, 195 188"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            className="mockup-pulse mockup-pulse-delay-2"
            d="M 305 72 C 342 72, 342 122, 378 122"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            className="mockup-pulse mockup-pulse-delay-1"
            d="M 305 188 C 342 188, 342 138, 378 138"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            className="mockup-pulse mockup-pulse-delay-2"
            d="M 480 130 L 516 130"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Nodes */}
          <g transform="translate(18, 108)">
            <rect
              width="100"
              height="44"
              rx="8"
              fill="#0E0E11"
              stroke="rgba(255,255,255,0.32)"
              strokeWidth="1"
            />
            <text
              x="50"
              y="26"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="11"
              fontFamily="var(--font-mono), monospace"
            >
              Coordinator
            </text>
          </g>

          <g transform="translate(195, 50)">
            <rect
              width="110"
              height="44"
              rx="8"
              fill="#0E0E11"
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="1"
            />
            <text
              x="55"
              y="26"
              textAnchor="middle"
              fill="#E4E4E7"
              fontSize="11"
              fontFamily="var(--font-mono), monospace"
            >
              Extraction
            </text>
          </g>

          <g transform="translate(195, 166)">
            <rect
              width="110"
              height="44"
              rx="8"
              fill="#0E0E11"
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="1"
            />
            <text
              x="55"
              y="26"
              textAnchor="middle"
              fill="#E4E4E7"
              fontSize="11"
              fontFamily="var(--font-mono), monospace"
            >
              Validation
            </text>
          </g>

          <g transform="translate(378, 108)">
            <rect
              width="102"
              height="44"
              rx="8"
              fill="#141417"
              stroke="rgba(255,255,255,0.38)"
              strokeWidth="1"
            />
            <text
              x="51"
              y="26"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="11"
              fontFamily="var(--font-mono), monospace"
            >
              Tool Router
            </text>
          </g>

          <g transform="translate(516, 108)">
            <rect
              width="66"
              height="44"
              rx="8"
              fill="#0E0E11"
              stroke="rgba(255,255,255,0.24)"
              strokeWidth="1"
            />
            <text
              x="33"
              y="26"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="11"
              fontFamily="var(--font-mono), monospace"
            >
              Output
            </text>
          </g>
        </svg>
      </div>
    </BrowserFrame>
  );
}

function VeriFindMockup() {
  return (
    <BrowserFrame label="verifind // rag engine">
      <div className="space-y-3 min-h-[250px] sm:min-h-[280px] flex flex-col justify-between">
        {/* Query input */}
        <div className="flex items-center justify-between gap-3 rounded-lg bg-[#0E0E11] border border-white/[0.1] px-3.5 py-2.5">
          <span className="font-mono text-[11px] text-zinc-200 truncate">
            &gt; What is our Q4 SLA uptime threshold for Tier-1?
          </span>
          <span className="font-mono text-[9.5px] uppercase tracking-wider text-zinc-500 shrink-0">
            312ms
          </span>
        </div>

        {/* Split retrieval chunks + cited answer */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 flex-1">
          <div className="sm:col-span-5 space-y-2">
            {[
              { id: "1", doc: "sla_policy_v4.md", score: "0.96" },
              { id: "2", doc: "enterprise_terms.pdf", score: "0.93" },
              { id: "3", doc: "incident_runbook.sql", score: "0.89" },
            ].map((chunk) => (
              <div
                key={chunk.id}
                className="rounded-lg bg-[#0E0E11] border border-white/[0.07] p-2.5"
              >
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span className="text-zinc-300 truncate">
                    [{chunk.id}] {chunk.doc}
                  </span>
                  <span className="text-white tabular-nums ml-2 shrink-0">
                    {chunk.score}
                  </span>
                </div>
                <div className="mt-2 space-y-1">
                  <div className="h-1 w-full bg-white/[0.08] rounded-full" />
                  <div className="h-1 w-3/4 bg-white/[0.05] rounded-full" />
                </div>
              </div>
            ))}
          </div>

          <div className="sm:col-span-7 rounded-lg bg-[#08080A] border border-white/[0.08] p-3.5 flex flex-col justify-between">
            <div>
              <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-zinc-500">
                Grounded Answer
              </span>
              <p className="mt-2.5 text-[12.5px] leading-[1.65] text-zinc-300">
                Tier-1 enterprise accounts guarantee{" "}
                <span className="text-white font-semibold">99.95% uptime</span>{" "}
                measured monthly, excluding scheduled maintenance windows{" "}
                <span className="inline-block font-mono text-[10px] px-1.5 py-0.5 rounded bg-white/[0.08] text-white">
                  [1]
                </span>
                . Breach credits apply automatically after 22 minutes of
                unplanned downtime{" "}
                <span className="inline-block font-mono text-[10px] px-1.5 py-0.5 rounded bg-white/[0.08] text-white">
                  [2]
                </span>
                .
              </p>
            </div>

            <div className="mt-4 pt-2.5 border-t border-white/[0.07] flex items-center justify-between font-mono text-[9.5px] text-zinc-500">
              <span>RBAC: org_ops_verified</span>
              <span className="text-zinc-300">0 uncited claims</span>
            </div>
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}

function SentinelGateMockup() {
  return (
    <BrowserFrame label="sentinel // llm gateway">
      <div className="space-y-3 min-h-[250px] sm:min-h-[280px] flex flex-col justify-between">
        {/* Top metrics */}
        <div className="grid grid-cols-3 gap-2.5">
          {[
            { label: "Passed", val: "48,912" },
            { label: "Blocked", val: "184" },
            { label: "Cost Saved", val: "42%" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-lg bg-[#0E0E11] border border-white/[0.07] p-3"
            >
              <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-zinc-500">
                {stat.label}
              </p>
              <p className="mt-1 font-mono text-lg font-semibold text-white tabular-nums">
                {stat.val}
              </p>
            </div>
          ))}
        </div>

        {/* Hairline latency sparkline */}
        <div className="rounded-lg bg-[#08080A] border border-white/[0.07] px-3.5 py-3">
          <div className="flex items-center justify-between font-mono text-[9.5px] text-zinc-500 mb-2">
            <span>LATENCY P95</span>
            <span className="text-zinc-300 tabular-nums">182ms avg</span>
          </div>
          <svg
            viewBox="0 0 360 56"
            className="w-full h-12"
            fill="none"
            aria-hidden="true"
          >
            <line
              x1="0"
              y1="28"
              x2="360"
              y2="28"
              stroke="rgba(255,255,255,0.06)"
              strokeDasharray="3 4"
            />
            <polyline
              points="0,38 30,34 60,40 90,26 120,30 150,20 180,24 210,16 240,22 270,18 300,25 330,14 360,18"
              stroke="rgba(255,255,255,0.82)"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="330" cy="14" r="3" fill="#FFFFFF" />
          </svg>
        </div>

        {/* Log feed */}
        <div className="rounded-lg bg-[#0E0E11] border border-white/[0.07] p-3 space-y-1.5 font-mono text-[10.5px]">
          <div className="flex items-center justify-between gap-2 text-zinc-300">
            <span className="truncate">
              <span className="text-white">[PASS]</span> pii_redacted · email, ssn
            </span>
            <span className="text-zinc-500 shrink-0 tabular-nums">14ms</span>
          </div>
          <div className="flex items-center justify-between gap-2 text-zinc-400">
            <span className="truncate">
              <span className="text-zinc-200">[BLOCK]</span> injection_attempt · rule_07
            </span>
            <span className="text-zinc-500 shrink-0 tabular-nums">8ms</span>
          </div>
          <div className="flex items-center justify-between gap-2 text-zinc-300">
            <span className="truncate">
              <span className="text-white">[ROUTE]</span> tier_fast · token_cap ok
            </span>
            <span className="text-zinc-500 shrink-0 tabular-nums">11ms</span>
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}

export function ProjectMockup({ id }: { id: ProjectMockupId }) {
  switch (id) {
    case "docuforge":
      return <DocuForgeMockup />;
    case "agentmesh":
      return <AgentMeshMockup />;
    case "verifind":
      return <VeriFindMockup />;
    case "sentinel":
      return <SentinelGateMockup />;
  }
}
