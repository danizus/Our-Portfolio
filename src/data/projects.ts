export type ProjectMockupId =
  | "docuforge"
  | "agentmesh"
  | "verifind"
  | "sentinel";

export interface ArchitectureStage {
  step: string;
  name: string;
  detail: string;
}

export interface ProjectItem {
  id: ProjectMockupId;
  index: string;
  category: string;
  title: string;
  description: string;
  metric: string;
  tags: string[];
  /** Optional high-resolution image path under /public/projects/ (falls back to coded monochrome mockup when omitted) */
  image?: string;
  imageAlt?: string;
  architectureSummary: string;
  stages: ArchitectureStage[];
  guarantees: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "docuforge",
    index: "01",
    category: "DOCUMENT PARSING",
    title: "DOCUFORGE",
    description:
      "High-throughput extraction engine turning unstructured PDFs, invoices, and contracts into verified JSON pipelines with automated schema enforcement, OCR fallbacks, and low-latency validation.",
    metric: "99.2% field accuracy · <1.4s avg parse latency",
    tags: ["OCR & Vision", "Schema Validation", "FastAPI", "PostgreSQL"],
    architectureSummary:
      "Multi-stage ingestion pipeline combining layout-aware vision parsing with deterministic JSON Schema validation and confidence-gated human review queues.",
    stages: [
      {
        step: "01",
        name: "Ingest & Preprocess",
        detail: "PDF rasterization, deskewing, table boundary detection, and SHA-256 deduplication.",
      },
      {
        step: "02",
        name: "Dual-Path Extraction",
        detail: "Primary structured vision model with OCR fallback triggered automatically on low-DPI scans.",
      },
      {
        step: "03",
        name: "Schema Verification",
        detail: "Strict Pydantic contract enforcement, cross-field math checks (subtotal + tax = total).",
      },
      {
        step: "04",
        name: "Verified Persistence",
        detail: "Idempotent PostgreSQL writes with audit lineage back to exact page bounding boxes.",
      },
    ],
    guarantees: [
      "Zero silent schema drift downstream",
      "Line-item arithmetic reconciliation",
      "Confidence-threshold review routing",
      "Deterministic replay on raw artifacts",
    ],
  },
  {
    id: "agentmesh",
    index: "02",
    category: "MULTI-AGENT AUTOMATION",
    title: "AGENTMESH",
    description:
      "Distributed multi-agent orchestration framework executing autonomous, multi-step operations with deterministic tool contracts, self-healing retry loops, and real-time state observability.",
    metric: "68% faster resolution · 0 unhandled tool loops",
    tags: ["LangGraph", "Tool Contracts", "Next.js", "WebSockets"],
    architectureSummary:
      "Stateful supervisor graph coordinating specialized extraction, validation, and tool-routing workers under strict step budgets and typed execution contracts.",
    stages: [
      {
        step: "01",
        name: "Coordinator Graph",
        detail: "Decomposes inbound tasks into typed sub-goals with explicit termination conditions.",
      },
      {
        step: "02",
        name: "Parallel Workers",
        detail: "Extraction and Validation nodes run concurrently with isolated memory scopes.",
      },
      {
        step: "03",
        name: "Tool Router & Guards",
        detail: "Allow-listed tool execution with schema validation, idempotency keys, and retry caps.",
      },
      {
        step: "04",
        name: "Live State Stream",
        detail: "WebSocket trace stream exposing every node transition, latency spike, and token cost.",
      },
    ],
    guarantees: [
      "Hard step and token-budget ceilings",
      "Zero runaway recursive tool calls",
      "Checkpointed recovery on worker failure",
      "Full replayable execution traces",
    ],
  },
  {
    id: "verifind",
    index: "03",
    category: "CUSTOM RAG & KNOWLEDGE",
    title: "VERIFIND RAG",
    description:
      "Private enterprise knowledge engine built over internal documentation and SQL records using hybrid vector + keyword retrieval, strict role-based access control, and inline verifiable citations.",
    metric: "Sub-400ms retrieval · Zero uncited claims",
    tags: ["Hybrid Search", "pgvector", "Citations", "RBAC"],
    architectureSummary:
      "Permission-aware hybrid retrieval engine fusing dense embeddings, BM25 lexical matching, and cross-encoder reranking before generating strictly grounded answers.",
    stages: [
      {
        step: "01",
        name: "RBAC Query Filter",
        detail: "User tenant and role scopes are injected directly into PostgreSQL row-level filters.",
      },
      {
        step: "02",
        name: "Hybrid Retrieval",
        detail: "Reciprocal rank fusion across pgvector dense search and full-text keyword indexes.",
      },
      {
        step: "03",
        name: "Rerank & Pack",
        detail: "Top chunks scored, deduplicated, and trimmed to optimal context window density.",
      },
      {
        step: "04",
        name: "Grounded Synthesis",
        detail: "Claim-level inline citations mapped to exact document IDs and paragraph offsets.",
      },
    ],
    guarantees: [
      "Permission boundaries enforced pre-retrieval",
      "Refusal fallback when evidence is insufficient",
      "Exact source span clickable verification",
      "Automated retrieval precision benchmarks",
    ],
  },
  {
    id: "sentinel",
    index: "04",
    category: "AI GUARDRAILS & PLATFORM",
    title: "SENTINEL GATE",
    description:
      "Production LLM gateway and observability platform enforcing prompt-injection defense, automated PII redaction, dynamic model routing, and hard per-tenant token budgets before requests hit upstream models.",
    metric: "42% inference cost reduction · 100% PII scrub rate",
    tags: ["LLM Security", "Prompt Hardening", "Cost Control", "API Gateway"],
    architectureSummary:
      "Low-overhead reverse proxy inspecting inbound and outbound LLM traffic for injection patterns, sensitive entities, policy violations, and routing opportunities.",
    stages: [
      {
        step: "01",
        name: "Inbound Inspection",
        detail: "Deterministic PII masking and prompt-injection classifier run prior to egress.",
      },
      {
        step: "02",
        name: "Policy & Budget Gate",
        detail: "Per-tenant rate limits, token quotas, and model allow-lists enforced at the edge.",
      },
      {
        step: "03",
        name: "Dynamic Routing",
        detail: "Classifies task complexity to route routine prompts to faster, lower-cost models.",
      },
      {
        step: "04",
        name: "Telemetry & Audit",
        detail: "Structured immutable logs tracking scrubbed events, blocks, p95 latency, and spend.",
      },
    ],
    guarantees: [
      "Sensitive data masked before upstream calls",
      "Zero unbudgeted tenant spend spikes",
      "Consistent fallback across model outages",
      "Audit-ready pass/block event ledger",
    ],
  },
];
