export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServicePageData {
  slug: string;
  index: string;
  shortLabel: string;
  eyebrow: string;
  headline: string;
  seoTitle: string;
  metaDescription: string;
  summary: string;
  problemsSolved: string[];
  whatWeBuild: { title: string; detail: string }[];
  techStack: string[];
  faqs: ServiceFAQ[];
}

export const SERVICE_PAGES: ServicePageData[] = [
  {
    slug: "document-parsing-automation",
    index: "01",
    shortLabel: "Document Parsing",
    eyebrow: "SERVICE // DOCUMENT EXTRACTION",
    headline: "AI Document Parsing & Invoice Automation",
    seoTitle: "AI Document Parsing & Invoice Automation | Daniyal & Hassan",
    metaDescription:
      "Automate invoice data entry, PDF-to-Excel/CRM pipelines, and contract extraction with schema-validated OCR/Vision AI pipelines built directly by two senior engineers.",
    summary:
      "Stop wasting hours on manual copy-pasting. We engineer high-accuracy extraction pipelines that turn messy PDFs, scanned invoices, receipts, and contracts directly into validated JSON, Excel sheets, or CRM records.",
    problemsSolved: [
      "Manual invoice data entry causing billing delays, typos, and rising back-office labor costs.",
      "Brittle regex or template-based OCR parsers that break the moment a vendor changes PDF layout.",
      "Unvalidated AI outputs writing broken numbers, missing line items, or duplicate entries into databases.",
      "No confidence tracking or review queue when scanned documents are blurry, handwritten, or skewed.",
    ],
    whatWeBuild: [
      {
        title: "Layout-Aware OCR & Vision Pipelines",
        detail:
          "Dual-path extraction handling digital PDFs, multi-page tables, scanned receipts, and complex contracts accurately.",
      },
      {
        title: "Strict Schema & Math Validation",
        detail:
          "JSON Schema / Pydantic enforcement with automatic subtotal, tax, and line-item reconciliation before saving.",
      },
      {
        title: "Direct Excel, Database & CRM Sync",
        detail:
          "Validated records pushed directly into PostgreSQL, spreadsheets, ERPs, or your existing CRM via clean APIs.",
      },
      {
        title: "Confidence-Gated Review Queues",
        detail:
          "Automated flagging for low-confidence fields with visual source bounding boxes so humans only check exceptions.",
      },
    ],
    techStack: [
      "OCR & Vision Models",
      "Pydantic Validation",
      "FastAPI",
      "Python",
      "PostgreSQL",
      "Queue Workers",
    ],
    faqs: [
      {
        question: "Can you automate PDF and invoice data entry directly into Excel or our CRM?",
        answer:
          "Yes. We build end-to-end pipelines that ingest invoices or PDFs from email, uploads, or cloud drives, validate every extracted field, and write clean rows directly into Excel, PostgreSQL, or your CRM.",
      },
      {
        question: "How accurate is AI document parsing on scanned or inconsistent vendor layouts?",
        answer:
          "By combining layout-aware vision models with OCR fallbacks, strict schema checks, and arithmetic reconciliation, production pipelines routinely achieve 98–99%+ accuracy without brittle vendor-specific templates.",
      },
      {
        question: "What happens when the AI is uncertain about a field on a blurry document?",
        answer:
          "Instead of silently saving bad data, low-confidence extractions are routed cleanly to a lightweight human-in-the-loop review queue showing the exact highlighted region on the source page.",
      },
    ],
  },
  {
    slug: "custom-ai-chatbots-rag",
    index: "02",
    shortLabel: "RAG & Chatbots",
    eyebrow: "SERVICE // PRIVATE KNOWLEDGE AI",
    headline: "Custom AI Chatbots & Private RAG Systems",
    seoTitle: "Custom AI Chatbots & Private RAG Systems | Daniyal & Hassan",
    metaDescription:
      "Build a private custom ChatGPT for company documents or AI customer support chatbot for your website and WhatsApp with pgvector hybrid search and verifiable citations.",
    summary:
      "Give customers and internal teams instant, accurate answers grounded strictly in your own data. We build private RAG systems and support chatbots with hybrid vector search, role-based access, and clickable citations.",
    problemsSolved: [
      "Teams losing hours digging through scattered PDFs, Notion docs, SOPs, emails, and internal databases.",
      "Generic off-the-shelf chatbots hallucinating policies, pricing, or product details in front of customers.",
      "Sensitive company documents leaking into unauthorized user answers due to missing access controls.",
      "Slow, bloated retrieval systems returning irrelevant snippets instead of precise, cited answers.",
    ],
    whatWeBuild: [
      {
        title: "Private Company Knowledge Bases",
        detail:
          "A custom ChatGPT-style assistant trained securely on your internal docs, SOPs, handbooks, and SQL data.",
      },
      {
        title: "Website & WhatsApp Support Chatbots",
        detail:
          "Fast, brand-aligned customer support bots that resolve repetitive questions and escalate edge cases cleanly.",
      },
      {
        title: "Hybrid Vector + Keyword Search",
        detail:
          "pgvector semantic retrieval combined with full-text search and reranking for accurate sub-second lookups.",
      },
      {
        title: "Citations & RBAC Enforcement",
        detail:
          "Every claim links to its exact source passage, with user permissions filtered strictly before retrieval.",
      },
    ],
    techStack: [
      "pgvector",
      "PostgreSQL",
      "Hybrid Search",
      "Reranking",
      "Next.js",
      "RBAC Security",
    ],
    faqs: [
      {
        question: "Can you build a private AI chatbot trained only on our company documents?",
        answer:
          "Yes. We index your internal PDFs, docs, and databases in a private vector store with strict retrieval grounding so the chatbot answers strictly from approved sources and refuses to guess when evidence is missing.",
      },
      {
        question: "Will our private business data be used to train public AI models?",
        answer:
          "No. We architect deployments using zero-data-retention API tiers or private/self-hosted infrastructure so your documents and customer conversations remain completely private.",
      },
      {
        question: "Can the chatbot work on our website, Slack, or WhatsApp?",
        answer:
          "Yes. We build clean embedded web chat widgets as well as backend integrations for Slack, WhatsApp, email triage, and internal dashboards.",
      },
    ],
  },
  {
    slug: "ai-workflow-automation",
    index: "03",
    shortLabel: "Workflow Automation",
    eyebrow: "SERVICE // MULTI-AGENT SYSTEMS",
    headline: "Multi-Agent AI & Business Workflow Automation",
    seoTitle: "Multi-Agent AI & Business Workflow Automation | Daniyal & Hassan",
    metaDescription:
      "Eliminate repetitive admin work with autonomous multi-agent AI workflows, LangGraph orchestration, deterministic tool contracts, and CRM, email, and internal tool automation.",
    summary:
      "Replace fragile prompt chains and manual back-office busywork with reliable multi-agent workflows. Our agents plan, validate, call your existing tools safely, and finish multi-step operations end-to-end.",
    problemsSolved: [
      "Operations teams spending hours manually syncing leads, emails, tickets, and spreadsheets across tools.",
      "No-code automation chains failing silently when APIs time out or LLM outputs drift off-format.",
      "Runaway agent loops burning through API budgets with no step ceilings or observability.",
      "Zero audit trail showing why an automated system took a specific action or sent a message.",
    ],
    whatWeBuild: [
      {
        title: "Stateful Multi-Agent Orchestration",
        detail:
          "LangGraph supervisor and worker graphs with typed state, clear exit conditions, and checkpointed recovery.",
      },
      {
        title: "Deterministic Tool Contracts",
        detail:
          "Allow-listed CRM, email, database, and webhook tools guarded by strict input/output schema validation.",
      },
      {
        title: "Self-Healing Retries & Cost Caps",
        detail:
          "Exponential backoff, idempotency keys, hard step limits, and per-workflow token spend ceilings.",
      },
      {
        title: "Human Approval & Observability",
        detail:
          "Approval checkpoints for high-impact actions plus replayable traces of every decision and tool call.",
      },
    ],
    techStack: [
      "LangGraph",
      "Tool Calling",
      "FastAPI",
      "Redis",
      "WebSockets",
      "CRM & Email APIs",
    ],
    faqs: [
      {
        question: "What business workflows are best suited for multi-agent AI automation?",
        answer:
          "Lead qualification and CRM updates, email triage and drafting, onboarding packets, document verification, support ticket routing, and recurring reporting pipelines deliver the fastest ROI.",
      },
      {
        question: "How do you prevent AI agents from making costly mistakes or looping forever?",
        answer:
          "Every workflow runs under hard step limits, typed tool contracts, idempotency keys, token budget caps, and optional human-in-the-loop approval before sending emails or mutating critical records.",
      },
      {
        question: "Can you integrate automation with our existing CRM and internal tools?",
        answer:
          "Yes. We connect directly to HubSpot, Salesforce, Slack, Gmail/Outlook, Stripe, Airtable, PostgreSQL, and custom REST/webhook APIs without forcing you to replace your stack.",
      },
    ],
  },
  {
    slug: "ai-platform-engineering",
    index: "04",
    shortLabel: "AI Platforms",
    eyebrow: "SERVICE // FULL-STACK INTEGRATION",
    headline: "Full-Stack AI App Development & Integration",
    seoTitle: "Full-Stack AI App Development & Integration | Daniyal & Hassan",
    metaDescription:
      "Connect AI to your existing website, software, or internal dashboard. Production Next.js & TypeScript interfaces, FastAPI/Node.js streaming APIs, and scalable cloud backends.",
    summary:
      "A great model is useless without a fast, dependable product around it. We build production web applications, real-time streaming APIs, authentication, and cloud infrastructure that bring AI smoothly to your users.",
    problemsSolved: [
      "AI prototypes stuck in Jupyter notebooks or brittle scripts that real customers cannot actually use.",
      "Slow, blocking UI experiences instead of crisp real-time streaming responses and progress states.",
      "Missing authentication, multi-tenant permissions, billing hooks, and production monitoring.",
      "Miscommunication between separate frontend, backend, and AI contractors slowing down delivery.",
    ],
    whatWeBuild: [
      {
        title: "Fast Next.js & TypeScript Interfaces",
        detail:
          "Clean dashboards, copilot panels, review workspaces, and customer portals engineered for speed and clarity.",
      },
      {
        title: "Resilient Streaming AI Backends",
        detail:
          "FastAPI and Node.js services with SSE/WebSocket streaming, background queues, and structured error recovery.",
      },
      {
        title: "Auth, Multi-Tenancy & Databases",
        detail:
          "Role-based access control, PostgreSQL/pgvector schemas, Redis caching, and clean audit logging.",
      },
      {
        title: "Production Cloud Deployment",
        detail:
          "Dockerized CI/CD pipelines, AWS infrastructure, edge caching, and automated observability from day one.",
      },
    ],
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "FastAPI",
      "AWS & Docker",
    ],
    faqs: [
      {
        question: "Can you integrate AI directly into our existing website or SaaS product?",
        answer:
          "Yes. We regularly embed streaming AI assistants, document upload workflows, and automated pipelines cleanly into existing Next.js, React, Node.js, or Python codebases.",
      },
      {
        question: "Do you handle both the frontend UI and the backend infrastructure?",
        answer:
          "Yes. Daniyal owns full-stack interfaces, APIs, databases, and cloud scale while Hassan owns models, RAG, agents, and guardrails—giving you one cohesive system with zero handoff friction.",
      },
      {
        question: "How long does it typically take to ship a production AI platform?",
        answer:
          "Focused integrations and internal tools typically ship in 2–4 weeks; larger multi-agent or customer-facing SaaS platforms are delivered in clear weekly production milestones.",
      },
    ],
  },
  {
    slug: "ai-security-guardrails",
    index: "05",
    shortLabel: "Security & Guardrails",
    eyebrow: "SERVICE // SAFETY & COST CONTROL",
    headline: "AI Security, Guardrails & Cost Optimization",
    seoTitle: "AI Security, Guardrails & Cost Optimization | Daniyal & Hassan",
    metaDescription:
      "Keep business data private, stop prompt injection, redact PII, reduce hallucinations, and cut monthly LLM/OpenAI API costs with production AI guardrails and gateways.",
    summary:
      "Scale AI safely without surprise bills or data leaks. We audit your architecture, harden prompts against injection, automatically redact sensitive data, add automated evals, and route traffic to cut monthly inference spend.",
    problemsSolved: [
      "Rising monthly OpenAI, Anthropic, or cloud GPU bills driven by oversized prompts and unrouted traffic.",
      "Risk of customer PII, contracts, or secrets leaking into upstream model prompts or logs.",
      "Prompt-injection vulnerabilities and unverified outputs putting brand reputation at risk.",
      "No systematic evaluation suite to catch accuracy regressions when models or prompts change.",
    ],
    whatWeBuild: [
      {
        title: "LLM Gateway & Dynamic Routing",
        detail:
          "Reverse-proxy gateway routing simple tasks to fast, low-cost models while reserving frontier models for complex reasoning.",
      },
      {
        title: "PII Redaction & Prompt Hardening",
        detail:
          "Automated scrubbing of emails, IDs, and sensitive entities before egress, plus deterministic injection defenses.",
      },
      {
        title: "Automated Eval & Regression Suites",
        detail:
          "Repeatable accuracy, grounding, and safety benchmarks run before any prompt or model update hits production.",
      },
      {
        title: "Token Budgets & Spend Observability",
        detail:
          "Per-tenant rate limits, hard monthly spend caps, latency alerts, and structured pass/block audit logs.",
      },
    ],
    techStack: [
      "API Gateways",
      "PII Scrubbing",
      "Prompt Hardening",
      "Eval Harness",
      "Cost Control",
      "Observability",
    ],
    faqs: [
      {
        question: "How much can we realistically cut our monthly OpenAI or LLM API costs?",
        answer:
          "Teams commonly reduce inference spend by 30–50% through dynamic model routing, prompt/context trimming, semantic caching, and eliminating unnecessary multi-step retries.",
      },
      {
        question: "How do you keep small and medium business data private when using AI?",
        answer:
          "We enforce PII redaction prior to API egress, configure zero-data-retention enterprise endpoints, isolate tenant data at the database level, and maintain clean audit logs.",
      },
      {
        question: "Can you audit an existing AI feature we already built with another team?",
        answer:
          "Yes. We run focused security, reliability, and cost-optimization audits with concrete code-level fixes you can deploy immediately.",
      },
    ],
  },
];

export function getServicePageBySlug(slug: string): ServicePageData | undefined {
  return SERVICE_PAGES.find((page) => page.slug === slug);
}
