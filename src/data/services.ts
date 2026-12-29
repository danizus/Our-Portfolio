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
    title: "INVOICE & DOCUMENT AUTOMATION",
    description:
      "Stop paying staff to copy-paste from PDFs, invoices, contracts, and scanned forms. We build AI document pipelines that extract every field accurately, cross-check the math automatically, and send clean records straight into Excel, your database, or your CRM.",
    tags: [
      "PDF & Invoice Extraction",
      "CRM & Spreadsheet Sync",
      "Built-In Math Checks",
      "Human Review Queue",
    ],
  },
  {
    id: "custom-rag",
    slug: "custom-ai-chatbots-rag",
    index: "02",
    title: "PRIVATE AI ASSISTANTS & SUPPORT CHATBOTS",
    description:
      "Give your customers and internal team instant, accurate answers trained exclusively on your company docs, help center, and product data. Every response links directly back to the exact source document — so the AI never guesses or invents policies.",
    tags: [
      "Company Knowledge Base",
      "Website & WhatsApp Support",
      "Clickable Source Links",
      "Private Data Access",
    ],
  },
  {
    id: "multi-agent-workflows",
    slug: "ai-workflow-automation",
    index: "03",
    title: "AI WORKFLOW & OPERATIONS AUTOMATION",
    description:
      "Eliminate hours of repetitive admin work every week by connecting AI directly across your CRM, inbox, calendar, and internal tools. Built with clear business rules, human approval steps, and strict monthly usage caps so nothing runs unchecked.",
    tags: [
      "CRM & Inbox Automation",
      "Lead Research & Scoring",
      "Human Approval Gates",
      "Predictable Costs",
    ],
  },
  {
    id: "full-stack-ai-platforms",
    slug: "ai-platform-engineering",
    index: "04",
    title: "CUSTOM WEB APPS & AI PRODUCTS",
    description:
      "Turn your product idea or internal workflow into a fast, intuitive web application your team and customers genuinely enjoy using. We handle UI design, user accounts, dashboards, and reliable cloud hosting end to end.",
    tags: [
      "Product UI & UX",
      "Client Dashboards",
      "Existing Tool Integration",
      "End-to-End Delivery",
    ],
  },
  {
    id: "ai-security-system-design",
    slug: "ai-security-guardrails",
    index: "05",
    title: "AI ACCURACY, PRIVACY & COST CONTROL",
    description:
      "Already using AI but worried about wrong answers, private data leaks, or growing API bills? We audit your setup, add privacy masking and accuracy guardrails, and optimize model routing so your AI stays trustworthy and affordable as you grow.",
    tags: [
      "Data Privacy & Redaction",
      "Hallucination Prevention",
      "Monthly API Cost Cuts",
      "Reliability Audits",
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
      "Yes—end-to-end document extraction directly into Excel, your database, or your existing CRM.",
  },
  {
    question: "Can you build a private AI assistant trained on our company documents?",
    answer:
      "Yes—secure assistants for customer support or internal teams with clickable source citations and strict data privacy.",
  },
  {
    question: "Why hire two independent engineers instead of an AI agency?",
    answer:
      "You work directly with the AI Engineer and Platform Engineer building your product—faster turnaround, transparent costs, and zero middlemen.",
  },
];
