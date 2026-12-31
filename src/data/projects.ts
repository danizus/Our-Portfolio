export type ProjectId = "callagent" | "socialagent" | "leadagent";

export interface ProjectScreen {
  src: string;
  title: string;
  caption: string;
}

export interface VideoBeat {
  time: string;
  label: string;
  detail: string;
}

export interface WorkflowStage {
  step: string;
  name: string;
  detail: string;
}

export interface AdaptableIndustry {
  name: string;
  fit: string;
}

export interface ProjectItem {
  id: ProjectId;
  slug: ProjectId;
  index: string;
  category: string;
  title: string;
  tagline: string;
  seoTitle: string;
  metaDescription: string;
  description: string;
  outcomePills: string[];
  beforePoints: string[];
  afterPoints: string[];
  daniyalRole: string;
  hassanRole: string;
  adaptableIndustries: AdaptableIndustry[];
  businessCase: string;
  aiRole: string;
  architectureNotes: string[];
  businessOutcomes: string[];
  highlights: string;
  accentColor: string;
  tags: string[];
  videoUrl: string;
  posterUrl: string;
  videoDuration: string;
  videoBeats: VideoBeat[];
  screens: ProjectScreen[];
  stages: WorkflowStage[];
  guarantees: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "callagent",
    slug: "callagent",
    index: "01",
    category: "AI SALES COPILOT",
    title: "CALLAGENT",
    tagline: "Know what to say next.",
    seoTitle: "CallAgent — AI Outbound Sales Copilot | Daniyal & Hassan",
    metaDescription:
      "An AI-assisted live call sheet giving outbound sales reps tailored scripts, one-click objection replies, account briefs, and instant meeting wrap-up.",
    description:
      "An AI-assisted live call sheet for outbound sales reps. Instead of freezing when a prospect pushes back, reps get tailored scripts, one-click objection replies, account context, and instant meeting wrap-up on one calm screen.",
    outcomePills: [
      "One-click AI objection replies",
      "Zero tab-switching mid-call",
      "Instant meeting wrap-up",
    ],
    beforePoints: [
      "Reps lose good prospects in the first 20 seconds when a tough objection catches them off guard.",
      "Digging through CRM tabs and scattered notes mid-call breaks conversation flow and confidence.",
      "New sales hires take weeks to memorize how to handle common brush-offs like 'just send an email.'",
      "Post-call notes and booked times get logged inconsistently, leaving managers blind to what works.",
    ],
    afterPoints: [
      "Every rep starts each call with a scannable account brief and a calm, running call sheet on one screen.",
      "Clicking an objection in the margin surfaces a clear, tailored reply immediately — while the rep stays 100% in control.",
      "New hires sound like seasoned reps from day one with approved, on-brand playbooks always one click away.",
      "Saving the booked meeting slot updates Call History and team conversion reports automatically.",
    ],
    daniyalRole:
      "Designed and built the calm, single-screen call desk, fast one-click wrap-up flow, Call History log, and real-time team reporting dashboards so reps never fight slow tabs during live calls.",
    hassanRole:
      "Engineered the AI account-brief preparation, campaign-specific objection reply logic, and messaging guardrails so every suggested line stays accurate, natural, and on-brand.",
    adaptableIndustries: [
      {
        name: "B2B Outbound Sales Teams",
        fit: "Equip SDRs and account executives with live objection handling and instant meeting logging.",
      },
      {
        name: "Logistics & Freight Brokerages",
        fit: "Surface depot counts, lane context, and quick follow-up booking on high-volume outreach calls.",
      },
      {
        name: "Recruiting & Staffing Firms",
        fit: "Keep candidate and hiring-manager pitch notes organized on one screen with zero CRM friction.",
      },
      {
        name: "High-Ticket Service Agencies",
        fit: "Help founders and setters turn early discovery brush-offs into qualified strategy calls.",
      },
    ],
    businessCase:
      "Outbound sales teams lose good prospects in the first 20 seconds when a tough objection catches a rep off guard or forces them to dig through notes and CRM tabs. CallAgent keeps the conversation natural, speeds up rep ramp time, and turns brush-offs into booked meetings.",
    aiRole:
      "AI prepares tailored account briefs and campaign-specific objection responses before and during the call — while the human rep dials on their own phone and stays 100% in control of every word.",
    architectureNotes: [
      "Pre-computed account briefs and objection trees load in milliseconds — zero mid-call LLM spinner delays.",
      "Strict campaign-scoped prompt grounding keeps every reply aligned to approved product messaging.",
      "Human-in-the-loop workflow: reps dial from their own handset with zero risky automated voice bots.",
      "Structured call outcome writes sync cleanly to Call History and weekly team reporting tables.",
    ],
    businessOutcomes: [
      "Turns common brush-offs ('send me an email') into natural booked discovery calls.",
      "Cuts new-rep onboarding time by putting proven objection playbooks on screen immediately.",
      "Eliminates post-call CRM admin friction with one-click wrap-up and scheduled slot logging.",
      "Gives sales managers clear visibility into recurring objections and weekly booking trends.",
    ],
    highlights: "One-click AI objection replies · Zero tab-switching · Instant wrap-up",
    accentColor: "#F5E982",
    tags: ["Sales Teams", "AI Copilot", "Live Playbooks", "Meeting Tracking"],
    videoUrl: "/projects/callagent/demo.mp4",
    posterUrl: "/projects/callagent/cover.png",
    videoDuration: "0:40",
    videoBeats: [
      {
        time: "0:00 – 0:11",
        label: "Today's Desk to Live Call",
        detail: "Pick the next scheduled prospect, scan their account notes, and launch the live call sheet in one click.",
      },
      {
        time: "0:12 – 0:25",
        label: "Handle Objections Without Freezing",
        detail: "Click 'Send an email' in the margin to surface a calm, tailored reply large and clear mid-conversation.",
      },
      {
        time: "0:26 – 0:40",
        label: "Book, Save & Track Results",
        detail: "Log the Thursday 2:30 PM meeting slot and see Call History and team Reports update automatically.",
      },
    ],
    screens: [
      {
        src: "/projects/callagent/screens/01.png",
        title: "Live Call — One-Click Objection Reply",
        caption: "Clicking an objection in the margin brings a tailored response center-stage so the rep never loses momentum.",
      },
      {
        src: "/projects/callagent/screens/02.png",
        title: "Active Call Script & Timer",
        caption: "Keeps the current opening line large and easy to glance at while completed and upcoming steps stay organized.",
      },
      {
        src: "/projects/callagent/screens/03.png",
        title: "Inline Account Brief",
        caption: "Open company background, team size, and pain points right inside the call without switching browser tabs.",
      },
      {
        src: "/projects/callagent/screens/04.png",
        title: "Today's Desk Queue",
        caption: "A clean daily call list showing who to call next, local time, and one-click entry into the prospect profile.",
      },
      {
        src: "/projects/callagent/screens/05.png",
        title: "Prospect Profile & Past Notes",
        caption: "Review previous touchpoints and key account context right before picking up the phone.",
      },
      {
        src: "/projects/callagent/screens/06.png",
        title: "Team Outcome & Booking Reports",
        caption: "Managers see booked meetings, common objections, and weekly conversion trends updated from every saved call.",
      },
    ],
    stages: [
      {
        step: "01",
        name: "Prep Before You Dial",
        detail: "AI summarizes company size, industry context, and past touchpoints into a scannable brief before the call starts.",
      },
      {
        step: "02",
        name: "Stay Calm on the Phone",
        detail: "A clean running call sheet tracks the script and timer without cluttering the screen.",
      },
      {
        step: "03",
        name: "Pivot Any Objection in One Click",
        detail: "Clicking a margin objection instantly surfaces a clear, on-brand reply tailored to that prospect.",
      },
      {
        step: "04",
        name: "Automatic History & Reporting",
        detail: "Saving the call outcome and booked time updates the rep's history and leadership reports immediately.",
      },
    ],
    guarantees: [
      "Human rep stays 100% in control of the call",
      "No robotic voice or awkward automated dialers",
      "Faster onboarding for new sales hires",
      "Every call outcome feeds clean team reports",
    ],
  },
  {
    id: "socialagent",
    slug: "socialagent",
    index: "02",
    category: "AI CONTENT STUDIO",
    title: "SOCIALAGENT",
    tagline: "One brief. Four native channels.",
    seoTitle: "SocialAgent — AI Multi-Channel Content Studio | Daniyal & Hassan",
    metaDescription:
      "Turn one short product brief into four channel-native drafts for LinkedIn, X, Instagram, and Facebook — scheduled on a weekly calendar behind human approval.",
    description:
      "An AI publishing desk for brands and marketing teams. Enter one short product update and get four distinct, platform-ready posts for LinkedIn, X, Instagram, and Facebook — pinned to your weekly calendar and locked behind human approval.",
    outcomePills: [
      "1 brief → 4 channel-native posts",
      "Visual weekly calendar",
      "1-click human approval",
    ],
    beforePoints: [
      "Founders and small marketing teams spend hours every week rewriting the same launch four different ways.",
      "Resizing product photos and adjusting tone separately for LinkedIn, X, Instagram, and Facebook creates constant busywork.",
      "Drafts get buried in scattered docs and chat threads, slowing down simple sign-offs before launch day.",
      "Generic copy-pasted posts feel off-brand or accidentally drift away from exact product facts.",
    ],
    afterPoints: [
      "Type one short, plain-English product brief and immediately get four tailored posts formatted for each channel.",
      "Send all four drafts straight into your weekly calendar with accurate pre-launch and launch-day wording.",
      "Edit any line inline on the visual proof and click Approve — nothing ever publishes without human sign-off.",
      "Review impressions, shop clicks, and saves across all four channels on one simple performance sheet.",
    ],
    daniyalRole:
      "Built the visual campaign desk, drag-free weekly publishing calendar, inline proof editor, one-click approval workflow, and cross-channel performance ledger so teams move from idea to approved schedule in minutes.",
    hassanRole:
      "Built the fact-locked multi-channel AI adaptation engine, brand-voice rule enforcement, exact spelling locks, and banned-phrase guardrails so every draft sounds like your team and never invents claims.",
    adaptableIndustries: [
      {
        name: "D2C & E-Commerce Brands",
        fit: "Turn every new product drop or restock into four channel-native posts in minutes.",
      },
      {
        name: "Specialty Food & Retail",
        fit: "Keep tasting notes, launch dates, and local store reminders accurate across every channel.",
      },
      {
        name: "SaaS Founders & Lean Teams",
        fit: "Ship consistent weekly product updates across LinkedIn and X without hiring a full content agency.",
      },
      {
        name: "Multi-Location Local Brands",
        fit: "Keep brand voice, promotions, and approvals locked behind one clean weekly calendar.",
      },
    ],
    businessCase:
      "Founders and small marketing teams waste hours every week rewriting the same launch four different ways, resizing product photos, and chasing approvals in scattered docs. SocialAgent cuts campaign prep from hours to minutes while keeping every post on-brand.",
    aiRole:
      "AI adapts a single factual product brief into channel-native copy and crops for LinkedIn, X, Instagram, and Facebook while obeying strict brand-voice rules, exact product spellings, and banned-phrase guardrails.",
    architectureNotes: [
      "Fact-locked generation pipeline reads strictly from the structured campaign brief to prevent hallucinated claims.",
      "Rule-based brand guardrails enforce required product spellings, tone boundaries, and banned clichés.",
      "Channel-aware aspect cropping ensures product photography frames cleanly across LinkedIn, X, Instagram, and Facebook.",
      "Explicit approval state machine guarantees nothing moves to scheduled/published without human sign-off.",
    ],
    businessOutcomes: [
      "Compresses multi-channel launch preparation from several hours into a single 5-minute brief.",
      "Keeps brand voice sharp and consistent across every platform with zero generic copy-pasting.",
      "Eliminates scattered Google Docs review threads by centralizing inline edits and approvals on one calendar.",
      "Tracks channel-level impressions, clicks, and saves so teams double down on what converts.",
    ],
    highlights: "1 brief → 4 tailored posts · Weekly calendar · 1-click human approval",
    accentColor: "#C92A21",
    tags: ["Marketing Teams", "AI Content", "Brand Voice Rules", "Weekly Calendar"],
    videoUrl: "/projects/socialagent/demo.mp4",
    posterUrl: "/projects/socialagent/cover.png",
    videoDuration: "0:38",
    videoBeats: [
      {
        time: "0:00 – 0:11",
        label: "One Brief Becomes Four Posts",
        detail: "A single product release brief adapts into four distinct formats — LinkedIn, X, Instagram, and Facebook.",
      },
      {
        time: "0:12 – 0:24",
        label: "Visual Weekly Schedule",
        detail: "Send all four drafts into Tuesday–Thursday slots while keeping pre-launch and launch-day wording accurate.",
      },
      {
        time: "0:25 – 0:38",
        label: "Edit Inline & Approve",
        detail: "Tweak any phrase directly on the post, click Approve, and lock the updated version into the calendar.",
      },
    ],
    screens: [
      {
        src: "/projects/socialagent/screens/01.webp",
        title: "Four Channel-Native Proofs",
        caption: "Each platform gets its own natural layout, photo crop, and tone — never one generic copy-pasted post.",
      },
      {
        src: "/projects/socialagent/screens/02.webp",
        title: "Single Campaign Brief",
        caption: "Type product facts, tasting notes, and launch time once instead of repeating yourself across four tools.",
      },
      {
        src: "/projects/socialagent/screens/03.webp",
        title: "Weekly Publishing Calendar",
        caption: "See the whole release week at a glance with clear draft vs. approved status on every scheduled post.",
      },
      {
        src: "/projects/socialagent/screens/04.webp",
        title: "Direct Caption Edit & Approval",
        caption: "Review the full visual proof, tighten a sentence inline, and sign off with one click before it ships.",
      },
      {
        src: "/projects/socialagent/screens/05.webp",
        title: "Brand Voice & Guardrails",
        caption: "Define your exact tone, required spellings, and phrases the AI is never allowed to use.",
      },
      {
        src: "/projects/socialagent/screens/06.webp",
        title: "Release Performance Ledger",
        caption: "Compare impressions, shop clicks, and saves across all four channels on one simple summary sheet.",
      },
    ],
    stages: [
      {
        step: "01",
        name: "Lock In Your Brand Voice",
        detail: "Set tone guidelines, exact product spellings, and banned clichés once so every draft sounds like your team.",
      },
      {
        step: "02",
        name: "Turn One Brief Into Four Drafts",
        detail: "AI writes platform-native posts for LinkedIn, X, Instagram, and Facebook using only facts from your brief.",
      },
      {
        step: "03",
        name: "Plan the Week Visually",
        detail: "Place pre-launch teasers and launch-day posts onto your weekly calendar with accurate timing rules.",
      },
      {
        step: "04",
        name: "Approve & Track Performance",
        detail: "Edit any line inline, approve with one click, and review which channel drove the most clicks afterward.",
      },
    ],
    guarantees: [
      "Nothing ever publishes without human approval",
      "Zero invented claims beyond your brief",
      "Full product photo framed cleanly per channel",
      "Consistent brand voice across every post",
    ],
  },
  {
    id: "leadagent",
    slug: "leadagent",
    index: "03",
    category: "AI LEAD QUALIFICATION",
    title: "LEADAGENT",
    tagline: "Find the accounts worth calling.",
    seoTitle: "LeadAgent — AI B2B Lead Qualification & Scoring | Daniyal & Hassan",
    metaDescription:
      "Filter hundreds of B2B companies visually, audit every transparent 100-point AI fit score, and export high-fit accounts straight into your CRM pipeline.",
    description:
      "An AI account-qualification map for B2B sales teams. Instead of sifting through massive spreadsheets, filter hundreds of companies live, see exactly how every 100-point fit score adds up, and send the best matches straight to your pipeline.",
    outcomePills: [
      "420 accounts narrowed to 14 fits",
      "Transparent 100-point score",
      "1-click CRM & CSV export",
    ],
    beforePoints: [
      "B2B sales reps spend half their week researching cold spreadsheets only to call companies that aren't a fit.",
      "Endless rows make it hard to spot which prospects match team size, sector, and active buying signals.",
      "Black-box lead scores give reps zero explanation, so they waste time double-checking every recommendation.",
      "Manually cleaning lists before importing into Salesforce or HubSpot slows down outbound campaigns.",
    ],
    afterPoints: [
      "Toggle live filters to narrow 420 raw companies down to the 14 strongest matches in seconds.",
      "Click any account on the visual map to see exactly how its 100-point score adds up across four weighted criteria.",
      "Adjust scoring weights anytime your ideal customer profile changes and preview qualifying counts live.",
      "Move top-ranked accounts into your Pipeline and export clean lists straight into Salesforce, HubSpot, or CSV.",
    ],
    daniyalRole:
      "Built the interactive visual market map, instant live filtering experience, customizable scoring rubric controls, outreach pipeline table, and one-click CRM/CSV export handoffs.",
    hassanRole:
      "Designed the AI company-enrichment pipeline, signal normalization (sector, headcount, hiring momentum, tech stack), and transparent 100-point scoring logic with zero black-box guesswork.",
    adaptableIndustries: [
      {
        name: "B2B Sales & Revenue Teams",
        fit: "Focus outbound reps exclusively on high-fit accounts actively showing buying signals.",
      },
      {
        name: "Industrial & Fleet Vendors",
        fit: "Target mid-market operations and dispatch teams within your exact headcount sweet spot.",
      },
      {
        name: "B2B Agencies & Consultancies",
        fit: "Build transparent, repeatable prospect shortlists for high-value retainers without spreadsheet sprawl.",
      },
      {
        name: "Commercial Partnerships Teams",
        fit: "Score and prioritize distribution or integration partners using your own custom criteria.",
      },
    ],
    businessCase:
      "B2B sales reps spend half their week researching cold lists only to call companies that are too small, in the wrong sector, or not hiring. LeadAgent cuts research noise by surfacing the handful of high-fit accounts worth real outreach — with full transparency.",
    aiRole:
      "AI gathers and normalizes company size, sector fit, recent hiring signals, and tech-stack indicators, then scores every company transparently against your custom 100-point rubric so reps trust every recommendation.",
    architectureNotes: [
      "Deterministic 100-point rubric engine evaluates enriched attributes so scores are reproducible and auditable.",
      "Live client-side filtering keeps 400+ company map slicing instant with exact step-down match counts.",
      "Configurable weighting schema lets revenue teams tune sector, headcount, hiring, and tech signals anytime.",
      "Structured CSV and CRM webhook/API export handoffs preserve full score breakdowns for Salesforce and HubSpot.",
    ],
    businessOutcomes: [
      "Narrows 420 raw accounts down to the 14 highest-fit matches in seconds instead of days of manual research.",
      "Builds rep trust by replacing mysterious black-box lead grades with transparent point-by-point breakdowns.",
      "Focuses outbound sales hours on companies actively hiring and matching your exact ideal customer profile.",
      "Delivers clean, ready-to-sequence lists straight into existing CRM workflows with zero spreadsheet cleanup.",
    ],
    highlights: "420 accounts narrowed to 14 fits · Clear 100-pt score · 1-click CRM export",
    accentColor: "#1D4ED8",
    tags: ["B2B Revenue", "AI Lead Scoring", "Visual Market Map", "CRM Export"],
    videoUrl: "/projects/leadagent/demo.mp4",
    posterUrl: "/projects/leadagent/cover.png",
    videoDuration: "0:38",
    videoBeats: [
      {
        time: "0:00 – 0:12",
        label: "Narrow 420 Companies Live",
        detail: "Toggle team size, industry, and active hiring filters to sift 420 accounts down to 14 strong matches.",
      },
      {
        time: "0:13 – 0:28",
        label: "See Exactly Why a Lead Scored 92",
        detail: "Click any account on the map to inspect its transparent 100-point breakdown across four weighted criteria.",
      },
      {
        time: "0:29 – 0:38",
        label: "Move Straight Into Pipeline",
        detail: "Add top-ranked accounts in one click and export clean, ready-to-use lists straight to your CRM.",
      },
    ],
    screens: [
      {
        src: "/projects/leadagent/screens/01.webp",
        title: "Filtered 14-Account Map",
        caption: "Live filters narrow 420 companies to the 14 high-fit accounts inside your target team-size band.",
      },
      {
        src: "/projects/leadagent/screens/02.webp",
        title: "Full 420-Company Market View",
        caption: "See your entire addressable market plotted by team size and buying signal instead of endless rows.",
      },
      {
        src: "/projects/leadagent/screens/03.webp",
        title: "Transparent 92/100 Score Breakdown",
        caption: "Every point is explained clearly (sector fit, team size, hiring signal, tech stack) — zero black-box AI scores.",
      },
      {
        src: "/projects/leadagent/screens/04.webp",
        title: "Outreach Pipeline Table",
        caption: "Approved accounts land at the top of your outreach list with score, headcount, and next-step status.",
      },
      {
        src: "/projects/leadagent/screens/05.webp",
        title: "Custom Scoring Rubric",
        caption: "Adjust how much each criterion matters out of 100 points and preview how many accounts qualify live.",
      },
      {
        src: "/projects/leadagent/screens/06.webp",
        title: "CSV & CRM Export Handoff",
        caption: "Export selected accounts with full score breakdowns to CSV or push directly into Salesforce and HubSpot.",
      },
    ],
    stages: [
      {
        step: "01",
        name: "Enrich & Map Your Market",
        detail: "AI pulls company size, industry, hiring momentum, and tech stack onto one visual market map.",
      },
      {
        step: "02",
        name: "Filter Live With Exact Counts",
        detail: "Narrow hundreds of prospects down to your ideal segment while seeing exact step-down counts at every click.",
      },
      {
        step: "03",
        name: "Audit Every 100-Point Score",
        detail: "Click any company to see exactly why it ranked high before your team spends time on outreach.",
      },
      {
        step: "04",
        name: "Hand Off to Your CRM",
        detail: "Add top fits to Pipeline and export clean CSVs or structured CRM payloads in one click.",
      },
    ],
    guarantees: [
      "100% transparent scoring — never a black box",
      "Your team controls the scoring weights anytime",
      "Cuts hours of manual prospect list research",
      "Clean handoff into Salesforce, HubSpot, or CSV",
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
