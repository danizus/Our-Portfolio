import { CONTACT_CONFIG } from "@/data/contact";
import { FAQ_ITEMS, SERVICES } from "@/data/services";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export function StructuredData() {
  const hassan = CONTACT_CONFIG.profiles.find((p) => p.name === "Hassan");
  const daniyal = CONTACT_CONFIG.profiles.find((p) => p.name === "Daniyal");

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        description:
          "Two independent engineers building custom AI chatbots, automated document parsing, multi-agent workflows, and full-stack platforms.",
        inLanguage: "en-US",
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: "Daniyal & Hassan — Freelance AI & Automation Engineers for Businesses",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#service` },
        inLanguage: "en-US",
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#hassan`,
        name: "Hassan",
        jobTitle: "AI Engineer",
        description:
          "Independent AI Engineer specializing in model evaluation, document parsing, custom RAG architecture, multi-agent orchestration, and AI security guardrails.",
        knowsAbout: [
          "Artificial Intelligence",
          "Document Parsing",
          "Retrieval-Augmented Generation",
          "Multi-Agent Systems",
          "LangGraph",
          "AI Security & Guardrails",
        ],
        sameAs: hassan?.sameAs ?? [],
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#daniyal`,
        name: "Daniyal",
        jobTitle: "Platform Engineer",
        description:
          "Independent Platform Engineer specializing in full-stack AI interfaces, resilient APIs, backend infrastructure, databases, and scalable cloud deployment.",
        knowsAbout: [
          "Full-Stack Engineering",
          "Next.js",
          "TypeScript",
          "FastAPI",
          "PostgreSQL",
          "Cloud Architecture",
          "System Design",
        ],
        sameAs: daniyal?.sameAs ?? [],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#service`,
        name: "Daniyal & Hassan — AI & Platform Engineering",
        url: SITE_URL,
        email: CONTACT_CONFIG.email,
        description:
          "Independent two-engineer freelance duo delivering production AI systems, custom chatbots, automated invoice & PDF data extraction, workflow automation, and full-stack platforms with zero agency bloat.",
        areaServed: "Worldwide",
        availableLanguage: "English",
        founder: [
          { "@id": `${SITE_URL}/#hassan` },
          { "@id": `${SITE_URL}/#daniyal` },
        ],
        member: [
          { "@id": `${SITE_URL}/#hassan` },
          { "@id": `${SITE_URL}/#daniyal` },
        ],
        serviceType: SERVICES.map((s) => s.title),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "AI & Platform Engineering Services",
          itemListElement: SERVICES.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: service.description,
            },
          })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
