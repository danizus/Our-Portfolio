import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Minus } from "lucide-react";
import { CONTACT_CONFIG } from "@/data/contact";
import { getProjectBySlug, PROJECTS } from "@/data/projects";
import { CopyEmailButton } from "@/components/services/CopyEmailButton";
import {
  CaseStudyGallery,
  CaseStudyVideoPlayer,
} from "@/components/projects/ProjectCaseStudyMedia";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  const canonicalPath = `/projects/${project.slug}`;
  const canonicalUrl = `${SITE_URL}${canonicalPath}`;

  return {
    title: { absolute: project.seoTitle },
    description: project.metaDescription,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "article",
      locale: "en_US",
      url: canonicalUrl,
      siteName: SITE_NAME,
      title: project.seoTitle,
      description: project.metaDescription,
      images: [
        {
          url: project.posterUrl,
          width: 1200,
          height: 675,
          alt: `${project.title} — ${project.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: project.seoTitle,
      description: project.metaDescription,
      images: [project.posterUrl],
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];
  const pageUrl = `${SITE_URL}/projects/${project.slug}`;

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
            name: "Projects",
            item: `${SITE_URL}/#work`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.title,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "SoftwareApplication",
        name: project.title,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description: project.metaDescription,
        url: pageUrl,
        image: `${SITE_URL}${project.posterUrl}`,
        author: {
          "@type": "Organization",
          name: SITE_NAME,
          url: SITE_URL,
        },
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[#050505] text-[#FFFFFF] overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. TOP NAV BAR */}
      <header className="relative z-50 bg-[#050505] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 shrink-0 whitespace-nowrap text-xs sm:text-sm font-medium text-zinc-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>

          <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-zinc-400 truncate">
            {project.index} // {project.category}
          </span>
        </div>
      </header>

      {/* 2. HERO + EXISTING SHOWCASE VIDEO */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-6 md:pt-8 lg:pt-10 pb-10">
        <div className="max-w-4xl">
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-zinc-500">
            BUSINESS CASE · {project.index} /{" "}
            {String(PROJECTS.length).padStart(2, "0")}
          </p>

          <h1
            className="mt-3 text-[clamp(2rem,8.5vw,5.25rem)] font-black uppercase tracking-tighter leading-[0.92] bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(180deg, #FFFFFF 20%, #A1A1AA 100%)",
            }}
          >
            {project.title}
          </h1>

          <p className="mt-4 text-base sm:text-xl text-[#D4D4D8] max-w-2xl leading-relaxed">
            {project.description}
          </p>

          {/* 3 Scannable Outcome Pills */}
          <div className="mt-6 flex flex-wrap gap-2.5">
            {project.outcomePills.map((pill) => (
              <span
                key={pill}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#0B0B0D] border border-white/15 text-xs sm:text-[13px] font-medium text-white"
              >
                <span
                  className="w-1.5 h-1.5 rounded-full bg-white shrink-0"
                  aria-hidden="true"
                />
                <span>{pill}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-5 sm:px-8 pb-16 sm:pb-24">
        <CaseStudyVideoPlayer
          title={project.title}
          videoUrl={project.videoUrl}
          posterUrl={project.posterUrl}
          duration={project.videoDuration}
        />

        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {project.videoBeats.map((beat) => (
            <div
              key={beat.time}
              className="rounded-xl bg-[#0B0B0D] border border-white/10 p-4"
            >
              <p className="font-mono text-[11px] tracking-[0.14em] text-zinc-500">
                {beat.time}
              </p>
              <p className="mt-1 text-sm font-semibold text-white">
                {beat.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                {beat.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. BEFORE VS. AFTER (2-COLUMN COMPARISON CARDS) */}
      <section className="border-t border-white/10 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <div className="mb-10">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-zinc-500">
              WORKFLOW IMPACT
            </p>
            <h2 className="mt-2 text-3xl sm:text-5xl font-black uppercase tracking-tighter text-white">
              Before vs. After
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Left Card: The Old Way */}
            <div className="rounded-2xl bg-[#0B0B0D] border border-white/10 p-6 sm:p-8">
              <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-zinc-500">
                THE OLD WAY
              </p>
              <h3 className="mt-2 text-xl sm:text-2xl font-bold text-zinc-300">
                Manual Bottlenecks &amp; Lost Momentum
              </h3>
              <ul className="mt-5 space-y-3.5">
                {project.beforePoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed text-zinc-400"
                  >
                    <Minus
                      className="w-4 h-4 shrink-0 mt-1 text-zinc-600"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Card: With [Project Name] */}
            <div className="rounded-2xl bg-[#0E0E11] border border-white/20 p-6 sm:p-8">
              <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-white">
                WITH {project.title}
              </p>
              <h3 className="mt-2 text-xl sm:text-2xl font-bold text-white">
                Fast, Consistent &amp; Built for Real Teams
              </h3>
              <ul className="mt-5 space-y-3.5">
                {project.afterPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed text-zinc-200"
                  >
                    <Check
                      className="w-4 h-4 shrink-0 mt-1 text-white"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHAT IT ACTUALLY DELIVERS (VISUAL WALKTHROUGH) */}
      <section className="border-t border-white/10 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <div className="mb-10">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-zinc-500">
              VISUAL WALKTHROUGH
            </p>
            <h2 className="mt-2 text-3xl sm:text-5xl font-black uppercase tracking-tighter text-white">
              What It Actually Delivers
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#A1A1AA]">
              Click any screen to inspect it full-screen.
            </p>
          </div>

          <CaseStudyGallery
            projectTitle={project.title}
            screens={project.screens}
          />
        </div>
      </section>

      {/* 5. HOW WE BUILT IT (DANIYAL & HASSAN SPLIT) */}
      <section className="border-t border-white/10 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <div className="mb-10">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-zinc-500">
              TWO ENGINEERS · FULL OWNERSHIP
            </p>
            <h2 className="mt-2 text-3xl sm:text-5xl font-black uppercase tracking-tighter text-white">
              How We Built It
            </h2>
          </div>

          <div className="rounded-2xl bg-[#0B0B0D] border border-white/10 overflow-hidden grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/10">
            <div className="p-6 sm:p-8">
              <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-zinc-500">
                DANIYAL · PRODUCT &amp; WORKFLOW
              </p>
              <h3 className="mt-2 text-xl sm:text-2xl font-bold text-white">
                Product Experience, Speed &amp; Integration
              </h3>
              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#A1A1AA]">
                {project.daniyalRole}
              </p>
            </div>

            <div className="p-6 sm:p-8">
              <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-zinc-500">
                HASSAN · AI &amp; GUARDRAILS
              </p>
              <h3 className="mt-2 text-xl sm:text-2xl font-bold text-white">
                AI Decision Logic, Accuracy &amp; Safety
              </h3>
              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#A1A1AA]">
                {project.hassanRole}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. BUSINESSES WE CAN ADAPT THIS FOR */}
      <section className="border-t border-white/10 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <div className="mb-10">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-zinc-500">
              CUSTOM DEPLOYMENTS
            </p>
            <h2 className="mt-2 text-3xl sm:text-5xl font-black uppercase tracking-tighter text-white">
              Businesses We Can Adapt This For
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {project.adaptableIndustries.map((industry, idx) => (
              <div
                key={industry.name}
                className="rounded-2xl bg-[#0B0B0D] border border-white/10 p-5 sm:p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="font-mono text-[11px] tracking-[0.16em] text-zinc-500">
                    {String(idx + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 text-base font-bold text-white leading-snug">
                    {industry.name}
                  </h3>
                  <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#A1A1AA]">
                    {industry.fit}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CONVERSION FOOTER */}
      <section className="border-t border-white/10 bg-[#0B0B0D]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
          <div className="max-w-xl">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-zinc-500">
              NEXT STEP
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-black uppercase tracking-tight text-white">
              Want a system like this adapted to your workflow?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#A1A1AA]">
              Talk directly with Daniyal &amp; Hassan — no sales reps, no agency
              layers. Bring your team&apos;s bottleneck and we&apos;ll map out a
              clear, practical build plan.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row flex-wrap gap-3">
              <a
                href={CONTACT_CONFIG.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white text-[#050505] hover:bg-zinc-200 px-6 py-4 text-xs sm:text-sm font-semibold uppercase tracking-wide transition-colors"
              >
                <span>Talk directly with us</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <CopyEmailButton />
            </div>
          </div>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="group rounded-2xl bg-[#050505] border border-white/15 hover:border-white/40 p-6 sm:p-7 min-w-[260px] lg:min-w-[320px] transition-colors"
          >
            <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-zinc-500">
              Next Project →
            </p>
            <p className="mt-2 text-2xl font-black uppercase tracking-tight text-white group-hover:translate-x-1 transition-transform">
              {nextProject.title}
            </p>
            <p className="mt-1 text-xs text-[#A1A1AA]">
              {nextProject.tagline}
            </p>
          </Link>
        </div>
      </section>
    </main>
  );
}
