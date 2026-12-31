import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { CONTACT_CONFIG } from "@/data/contact";
import { getServicePageBySlug, SERVICE_PAGES } from "@/data/servicePages";
import { CopyEmailButton } from "@/components/services/CopyEmailButton";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return SERVICE_PAGES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServicePageBySlug(slug);
  if (!service) return {};

  const canonicalPath = `/services/${service.slug}`;
  const canonicalUrl = `${SITE_URL}${canonicalPath}`;

  return {
    title: { absolute: service.seoTitle },
    description: service.metaDescription,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: canonicalUrl,
      siteName: SITE_NAME,
      title: service.seoTitle,
      description: service.metaDescription,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: service.headline,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: service.seoTitle,
      description: service.metaDescription,
      images: ["/opengraph-image"],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServicePageBySlug(slug);

  if (!service) {
    notFound();
  }

  const pageUrl = `${SITE_URL}/services/${service.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: `${SITE_URL}/#services`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: service.headline,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "Service",
        name: service.headline,
        description: service.metaDescription,
        url: pageUrl,
        areaServed: "Worldwide",
        provider: {
          "@type": "ProfessionalService",
          name: `${SITE_NAME} — AI & Platform Engineering`,
          url: SITE_URL,
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: service.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#FFFFFF]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Minimal Top Bar */}
      <header className="relative z-50 bg-[#111111] border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-12 h-16 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 shrink-0 whitespace-nowrap text-[13px] font-medium text-[#D4D4D8] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>
              Back<span className="hidden sm:inline"> to Main Site</span>
            </span>
          </Link>

          <a
            href={CONTACT_CONFIG.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-3.5 py-2 rounded-md text-xs sm:text-[13px] font-medium bg-white hover:bg-zinc-200 active:scale-[0.98] text-[#09090B] transition-all whitespace-nowrap"
          >
            Book a Technical Call
          </a>
        </div>
      </header>

      <main>
        {/* 1. Full-Black Hero Header (#050505) */}
        <section className="w-full bg-[#050505] text-[#FFFFFF] border-b border-white/[0.08]">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-12 pt-8 md:pt-10 lg:pt-12 pb-14 sm:pb-20 md:pb-28 lg:pb-32">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#71717A]">
              {service.index} // {service.eyebrow.replace("SERVICE // ", "")}
            </p>

            <h1
              className="mt-4 max-w-4xl text-[clamp(1.85rem,7vw,4.75rem)] font-black uppercase tracking-tighter leading-[0.96] bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, #FFFFFF 20%, #A1A1AA 100%)",
              }}
            >
              {service.headline}
            </h1>

            <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#A1A1AA]">
              {service.summary}
            </p>

            <div className="mt-9 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <a
                href={CONTACT_CONFIG.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center bg-[#FFFFFF] text-[#050505] hover:bg-zinc-200 active:scale-[0.98] font-semibold text-xs sm:text-sm tracking-wide uppercase px-6 py-4 rounded-lg transition-all"
              >
                BOOK A TECHNICAL CALL
              </a>
              <CopyEmailButton />
            </div>
          </div>
        </section>

        {/* 2. Crisp White Middle Section (#FAFAFA): Problems vs. Deliverables + Stack */}
        <section className="w-full bg-[#FAFAFA] text-[#09090B] border-b border-[#E5E7EB]">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-12 py-14 sm:py-20 md:py-28 lg:py-32">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              {/* Problems We Eliminate */}
              <div className="lg:col-span-5">
                <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#71717A] mb-3">
                  WHY TEAMS CALL US
                </p>
                <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#09090B]">
                  Problems We Eliminate
                </h2>

                <div className="mt-8 space-y-3">
                  {service.problemsSolved.map((problem, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl bg-[#FFFFFF] border border-[#E5E7EB] p-5 flex items-start gap-3.5"
                    >
                      <span className="font-mono text-[11px] text-[#71717A] pt-0.5 shrink-0">
                        0{idx + 1}
                      </span>
                      <p className="text-sm sm:text-[15px] leading-relaxed text-[#52525B]">
                        {problem}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* What We Deliver */}
              <div className="lg:col-span-7">
                <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#71717A] mb-3">
                  PRODUCTION DELIVERABLES
                </p>
                <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#09090B]">
                  What We Deliver
                </h2>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.whatWeBuild.map((item, idx) => (
                    <div
                      key={item.title}
                      className="rounded-xl bg-[#FFFFFF] border border-[#E5E7EB] p-6 flex flex-col justify-between"
                    >
                      <div>
                        <span className="inline-flex w-8 h-8 items-center justify-center rounded-[2px] border border-[#E5E7EB] bg-[#FAFAFA] font-mono text-[11px] text-[#09090B] mb-4">
                          0{idx + 1}
                        </span>
                        <h3 className="text-base sm:text-lg font-bold tracking-tight text-[#09090B]">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tech Stack Pills */}
                <div className="mt-10 pt-8 border-t border-[#E5E7EB]">
                  <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#71717A] mb-3">
                    Typical Stack
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {service.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center bg-[#FFFFFF] border border-[#E5E7EB] text-[#09090B] text-xs font-mono px-3.5 py-2 rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Full-Black FAQ & Direct CTA Section (#050505) */}
        <section className="w-full bg-[#050505] text-[#FFFFFF]">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-12 py-14 sm:py-20 md:py-28 lg:py-32">
            {/* 3-Item FAQ List */}
            <div className="max-w-3xl">
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#71717A] mb-3">
                COMMON QUESTIONS
              </p>
              <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#FFFFFF]">
                Frequently Asked
              </h2>

              <div className="mt-8 space-y-4">
                {service.faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="rounded-xl bg-[#0E0E11] border border-white/[0.08] p-6"
                  >
                    <h3 className="text-base sm:text-lg font-semibold text-[#FFFFFF]">
                      {faq.question}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#A1A1AA]">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Compact Direct-to-Engineer CTA Block */}
            <div className="mt-14 md:mt-20 rounded-2xl bg-[#0E0E11] border border-white/[0.08] p-6 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div>
                <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#71717A] mb-3">
                  DIRECT TO DANIYAL &amp; HASSAN
                </p>
                <h2
                  className="text-3xl sm:text-5xl font-black uppercase tracking-tighter leading-[0.95] bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(180deg, #FFFFFF 20%, #A1A1AA 100%)",
                  }}
                >
                  LET&apos;S BUILD THIS.
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#A1A1AA] max-w-lg">
                  Zero agency markup or account managers—talk directly with the
                  two engineers shipping your system.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                <a
                  href={CONTACT_CONFIG.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center bg-[#FFFFFF] text-[#050505] hover:bg-zinc-200 active:scale-[0.98] font-semibold text-xs sm:text-sm tracking-wide uppercase px-6 py-4 rounded-lg transition-all whitespace-nowrap"
                >
                  BOOK A TECHNICAL CALL
                </a>
                <CopyEmailButton />
              </div>
            </div>

            {/* Minimal Subpage Footer */}
            <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs tracking-wider uppercase text-[#71717A]">
              <span>&copy; 2026 DANIYAL &amp; HASSAN</span>
              <Link
                href="/"
                className="hover:text-white transition-colors"
              >
                &larr; BACK TO MAIN SITE
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
