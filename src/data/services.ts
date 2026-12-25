export interface ServiceItem {
  id: string;
  slug: string;
  index: string;
  title: string;
  description: string;
  tags: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: "document-parsing",
    slug: "document-parsing-automation",
    index: "01",
    title: "DOCUMENT PARSING & STRUCTURED EXTRACTION",
    description:
      "Automate invoice data entry and convert messy PDFs to Excel or your CRM without manual copy-pasting. We extract contracts, scanned receipts, and forms into clean, validated database records using OCR fallbacks, schema enforcement, and automated confidence checks.",
    tags: [
      "Vision & OCR Pipelines",
      "Schema Validation",
      "High-Volume Extraction",
      "Human-in-the-Loop Fallbacks",
    ],
  },
  {
    id: "custom-rag",
    slug: "custom-ai-chatbots-rag",
    index: "02",
    title: "CUSTOM RAG & PRIVATE KNOWLEDGE SYSTEMS",
    description:
      "Build a custom ChatGPT for your company documents, AI customer support chatbots for your website or WhatsApp, and private internal knowledge bases. Powered by hybrid vector search with verifiable citations and strict hallucination control.",
    tags: [
      "Hybrid Vector Search",
      "Verifiable Citations",
      "pgvector & Postgres",
      "Enterprise Chatbots",
    ],
  },
  {
    id: "multi-agent-workflows",
    slug: "ai-workflow-automation",
    index: "03",
    title: "MULTI-AGENT WORKFLOWS & AUTOMATION",
    description:
      "Business workflow automation that eliminates repetitive admin tasks by syncing AI agents across your CRM, email, and internal tools. Engineered with deterministic tool contracts, self-healing retry logic, and strict cost caps rather than fragile prompt chains.",
    tags: [
      "LangGraph & Tool Calling",
      "Deterministic Contracts",
      "Self-Healing Retries",
      "End-to-End Automation",
    ],
  },
  {
    id: "full-stack-ai-platforms",
    slug: "ai-platform-engineering",
    index: "04",
    title: "FULL-STACK AI PLATFORMS & INTEGRATION",
    description:
      "Connect AI directly to your existing website, software, or internal dashboard. We build fast full-stack interfaces, secure login flows, real-time streaming APIs, and scalable cloud backends tailored to your operations.",
    tags: [
      "Next.js & TypeScript",
      "FastAPI & Node.js",
      "Real-Time Streaming UI",
      "Cloud & API Architecture",
    ],
  },
  {
    id: "ai-security-system-design",
    slug: "ai-security-guardrails",
    index: "05",
    title: "AI SECURITY, GUARDRAILS & SYSTEM DESIGN",
    description:
      "Keep small and medium business data private, prevent AI mistakes and hallucinations, and control monthly API and OpenAI/model costs. Includes architecture audits, prompt hardening, PII redaction, and token budget governance before you scale.",
    tags: [
      "Prompt Hardening",
      "Guardrails & Evals",
      "Inference Cost Control",
      "Production System Design",
    ],
  },
];

export const FAQ_ITEMS = [
  {
    question: "Do you build custom AI solutions for small and medium businesses?",
    answer:
      "Yes—direct-to-engineer pricing without agency retainers, tailored for growing businesses and startups.",
  },
  {
    question: "Can you automate PDF, invoice, and spreadsheet data entry with AI?",
    answer:
      "Yes—end-to-end document extraction directly into Excel, PostgreSQL, or your existing CRM.",
  },
  {
    question: "Can you build a private AI chatbot trained on our company documents?",
    answer:
      "Yes—secure RAG chatbots for customer support or internal teams with citations and strict data privacy.",
  },
  {
    question: "Why hire two independent engineers instead of an AI agency?",
    answer:
      "You work directly with the AI Engineer and Platform Engineer writing the code—faster turnaround, transparent costs, and production-ready delivery.",
  },
];
