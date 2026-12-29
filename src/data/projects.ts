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

export interface ProjectItem {
  id: ProjectId;
  index: string;
  category: string;
  title: string;
  tagline: string;
  description: string;
  businessCase: string;
  aiRole: string;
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
    index: "01",
    category: "AI SALES COPILOT",
    title: "CALLAGENT",
    tagline: "Know what to say next.",
    description:
      "An AI-assisted live call sheet for outbound sales reps. Instead of freezing when a prospect pushes back, reps get tailored scripts, one-click objection replies, account context, and instant meeting wrap-up on one calm screen.",
    businessCase:
      "Outbound sales teams lose good prospects in the first 20 seconds when a tough objection catches a rep off guard or forces them to dig through notes and CRM tabs. CallAgent keeps the conversation natural, speeds up rep ramp time, and turns brush-offs into booked meetings.",
    aiRole:
      "AI prepares tailored account briefs and campaign-specific objection responses before and during the call — while the human rep dials on their own phone and stays 100% in control of every word.",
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
    index: "02",
    category: "AI CONTENT STUDIO",
    title: "SOCIALAGENT",
    tagline: "One brief. Four native channels.",
    description:
      "An AI publishing desk for brands and marketing teams. Enter one short product update and get four distinct, platform-ready posts for LinkedIn, X, Instagram, and Facebook — pinned to your weekly calendar and locked behind human approval.",
    businessCase:
      "Founders and small marketing teams waste hours every week rewriting the same launch four different ways, resizing product photos, and chasing approvals in scattered docs. SocialAgent cuts campaign prep from hours to minutes while keeping every post on-brand.",
    aiRole:
      "AI adapts a single factual product brief into channel-native copy and crops for LinkedIn, X, Instagram, and Facebook while obeying strict brand-voice rules, exact product spellings, and banned-phrase guardrails.",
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
    index: "03",
    category: "AI LEAD QUALIFICATION",
    title: "LEADAGENT",
    tagline: "Find the accounts worth calling.",
    description:
      "An AI account-qualification map for B2B sales teams. Instead of sifting through massive spreadsheets, filter hundreds of companies live, see exactly how every 100-point fit score adds up, and send the best matches straight to your pipeline.",
    businessCase:
      "B2B sales reps spend half their week researching cold lists only to call companies that are too small, in the wrong sector, or not hiring. LeadAgent cuts research noise by surfacing the handful of high-fit accounts worth real outreach — with full transparency.",
    aiRole:
      "AI gathers and normalizes company size, sector fit, recent hiring signals, and tech-stack indicators, then scores every company transparently against your custom 100-point rubric so reps trust every recommendation.",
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
