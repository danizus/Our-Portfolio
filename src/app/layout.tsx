import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const DEFAULT_TITLE =
  "Daniyal & Hassan — Freelance AI & Automation Engineers for Businesses";
const DEFAULT_DESCRIPTION =
  "Hire two independent AI & full-stack engineers directly—no agency markup. We build custom AI chatbots, automated PDF & invoice data extraction, workflow automation, and business AI integrations.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: "%s | Daniyal & Hassan",
  },
  description: DEFAULT_DESCRIPTION,
  keywords: [
    // Technical CTO / Startup keywords
    "AI engineering",
    "freelance AI engineer",
    "document parsing pipeline",
    "custom RAG chatbot",
    "multi-agent automation",
    "LangGraph",
    "LLM guardrails",
    "AI platform engineering",
    "Next.js FastAPI AI integration",
    "pgvector hybrid search",
    "AI security and evaluation",
    // Plain-English SMB keywords
    "hire AI freelancer",
    "AI automation for small business",
    "custom ChatGPT for company documents",
    "automate invoice data entry",
    "PDF data extraction automation",
    "AI chatbot for business website",
    "business workflow automation",
    "AI agency alternative",
    "CRM AI integration",
  ],
  authors: [{ name: "Daniyal" }, { name: "Hassan" }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Daniyal & Hassan — Two Engineers. Zero Agency Bloat.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}>
      <body className="antialiased selection:bg-[#09090B] selection:text-white">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
