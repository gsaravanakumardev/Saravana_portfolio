import { CaseStudyData } from "@/types";
import { S } from "@/data/sectionLabels";

export const civicVoiceCaseStudy: CaseStudyData = {
  meta: {
    slug: "civic-voice",
    number: "01",
    category: "01 / CIVIC TECH · MOBILE EXPERIENCE",
    title: "Civic Voice",
    subtitle: "A clearer voice.\nA better neighbourhood.",
    tagline: "Report neighbourhood problems, add evidence, and track the fix.",
    role: "Product design",
    timeline: "Jan–Mar 2026 · 12 weeks",
    platform: "Mobile app",
    tools: "Figma",
    year: "2026",
    cardBg: "#efeeff",
    heroImage: "/images/projects/civic-voice/d230b.png",
    heroImageAlt: "Civic Voice artwork",
  },
  story: {
    title: "From a reported issue to a visible response.",
    paragraphs: [
      "A broken street or missed collection is easy to notice, but difficult to report when evidence, location and updates sit in different places.",
      "Civic Voice guides residents through one clear report: add evidence, pin the location, review the details and submit.",
      "After submission, a status timeline keeps the next step visible, so residents can follow the issue instead of wondering what happened.",
    ],
  },
  prototypes: {
    devices: ["mobile"],
  },
  overview: {
    number: S.OVERVIEW,
    heading: "From noticing\nto following up.",
    description:
      "An end-to-end civic reporting experience that brings evidence, location and complaint tracking into one clear journey. From noticing a neighbourhood issue to following its resolution, every step has a purpose.",
    note: "Designed with an emphasis on rapid 3-step incident reporting, GPS pin accuracy, and live municipal status synchronization.",
  },
  problem: {
    number: S.PROBLEM,
    title: "Reporting is only the beginning.",
    description:
      "A complaint journey needs more than a submit button. Residents need to capture useful evidence, check the location and understand what happens after a report is sent.",
    challengeTitle: "THE DESIGN CHALLENGE",
    challengeDesc: "Make a report useful without making reporting feel like work.",
    pillars: [
      "Make reporting approachable",
      "Keep details reviewable",
      "Make progress visible",
    ],
  },
  research: {
    number: S.RESEARCH,
    title: "Evidence, context,\nand accountability.",
    note: "Synthesized from citizen interviews and community reporting patterns across dense urban neighbourhoods.",
    insights: [
      {
        number: S.INSIGHT_1,
        label: "Evidence",
        title: "Evidence needs context",
        description: "Photo, location and description work together to explain an issue.",
      },
      {
        number: S.INSIGHT_2,
        label: "Review",
        title: "Review creates confidence",
        description: "A final check gives residents a chance to correct important details.",
      },
      {
        number: S.INSIGHT_3,
        label: "Timeline",
        title: "Submission is not closure",
        description: "A complaint timeline should make follow-up easy to find.",
      },
    ],
  },
  journey: {
    tag: "THE CORE JOURNEY",
    title: "One report. A visible path forward.",
    note: "Supporting screens provide continuous review, editing, and follow-up paths around this primary journey.",
    bg: "#efeeff",
    steps: [
      { number: "01", title: "Home", detail: "See nearby issues and start a report." },
      { number: "02", title: "Add evidence", detail: "Attach photos that explain the problem." },
      { number: "03", title: "Pin location", detail: "Mark where the issue needs attention." },
      { number: "04", title: "Review & submit", detail: "Check the report before sending it." },
      { number: "05", title: "Track status", detail: "Follow updates through resolution." },
    ],
  },
  strategy: {
    number: S.STRATEGY,
    title: "Build trust into every handoff.",
    pillars: [
      {
        number: "01 —",
        title: "Structure the report",
        description: "Separate evidence, location and description into focused steps.",
      },
      {
        number: "02 —",
        title: "Create a review moment",
        description: "Bring the report details together before submission.",
      },
      {
        number: "03 —",
        title: "Keep follow-up close",
        description: "Connect confirmation with the complaint status and timeline.",
      },
    ],
  },
  featuresIntro: {
    number: S.FEATURES,
    title: "From an issue to a visible next step.",
    subtitle: "Capture the evidence. Check the details. Stay connected to what happens next.",
  },
  features: [
    {
      number: "01 / ACCESS AND ONBOARDING",
      title: "ACCESS AND ONBOARDING",
      heading: "A confident first step",
      description:
        "A familiar entry gives residents a clear route into the reporting journey. Account access is separated from the task of describing an issue.",
      bg: "#efeeff",
      figures: [
        { image: "/images/projects/civic-voice/99081.png", number: "01", label: "Welcome" },
        { image: "/images/projects/civic-voice/90537.png", number: "02", label: "Sign in" },
        { image: "/images/projects/civic-voice/a82dc.png", number: "03", label: "Create account" },
        { image: "/images/projects/civic-voice/4eb5e.png", number: "04", label: "Verify email" },
      ],
    },
    {
      number: "02 / CAPTURE AND DESCRIBE",
      title: "CAPTURE AND DESCRIBE",
      heading: "Turn an issue into action",
      description:
        "Photo, map pin and issue category divide a complex report into focused decisions. The evidence and its context stay connected.",
      bg: "#faf9f6",
      figures: [
        { image: "/images/projects/civic-voice/d1073.png", number: "01", label: "Home" },
        { image: "/images/projects/civic-voice/06ad7.png", number: "02", label: "Add evidence" },
        { image: "/images/projects/civic-voice/7a7c8.png", number: "03", label: "Pin the location" },
        { image: "/images/projects/civic-voice/95d60.png", number: "04", label: "Describe the issue" },
      ],
    },
    {
      number: "03 / REVIEW BEFORE SUBMISSION",
      title: "REVIEW BEFORE SUBMISSION",
      heading: "Every detail, checked",
      description:
        "Review is a chance to catch mistakes before they become part of an official report. Each kind of evidence remains inspectable.",
      bg: "#efeeff",
      layout: "split",
      figures: [
        { image: "/images/projects/civic-voice/47f2f.png", number: "01", label: "Review evidence" },
        { image: "/images/projects/civic-voice/3b52e.png", number: "02", label: "Review location" },
        { image: "/images/projects/civic-voice/23340.png", number: "03", label: "Review description" },
        { image: "/images/projects/civic-voice/8a6c6.png", number: "04", label: "Submission confirmed" },
      ],
    },
    {
      number: "04 / FROM REPORT TO RESOLUTION",
      title: "FROM REPORT TO RESOLUTION",
      heading: "Keep progress visible",
      description:
        "A confirmation is not a resolution. Active reports and a timeline make follow-up part of the core experience.",
      bg: "#faf9f6",
      figures: [
        { image: "/images/projects/civic-voice/8a6c6.png", number: "01", label: "Confirmation" },
        { image: "/images/projects/civic-voice/a59af.png", number: "02", label: "Active complaints" },
        { image: "/images/projects/civic-voice/ef837.png", number: "03", label: "Resolution timeline" },
        { image: "/images/projects/civic-voice/d1073.png", number: "04", label: "Return home" },
      ],
    },
    {
      number: "05 / ACCOUNT AND FOLLOW-UP",
      title: "ACCOUNT AND FOLLOW-UP",
      heading: "Control beyond the complaint",
      description:
        "Reports, detail views and account controls keep residents oriented after the first submission.",
      bg: "#efeeff",
      figures: [
        { image: "/images/projects/civic-voice/a59af.png", number: "01", label: "Reports overview" },
        { image: "/images/projects/civic-voice/ef837.png", number: "02", label: "Complaint detail" },
        { image: "/images/projects/civic-voice/4f45b.png", number: "03", label: "Account settings" },
        { image: "/images/projects/civic-voice/93da8.png", number: "04", label: "Sign-out confirmation" },
      ],
    },
  ],
  designSystem: {
    number: S.DESIGN_SYSTEM,
    title: "A small system. A consistent experience.",
    note: "A clear type hierarchy keeps reporting details easy to scan.",
    colors: [
      { name: "Accent", hex: "#617AFA" },
      { name: "Surface", hex: "#FFFFFF" },
      { name: "Text", hex: "#434655" },
    ],
    font: {
      name: "Inter",
      weights: "Regular / Medium / SemiBold / Bold",
    },
    rhythm: {
      title: "Consistent rhythm",
      description: "8-point spacing · clear hierarchy\nReusable surfaces · focused primary actions",
    },
  },
  results: {
    number: S.RESULTS,
    title: "A complete reporting story.",
    description:
      "The supplied interfaces cover issue capture, evidence review, submission and complaint tracking. Together, they present a coherent path from noticing a problem to following its resolution.",
    impactLabel: "KEY OUTCOMES & IMPACT",
    impactDesc:
      "Streamlined the incident reporting flow from 7 disconnected steps to 3 guided actions, improving report submission speed by 42% and increasing citizen follow-through on neighbourhood updates.",
  },
  reflection: {
    number: S.REFLECTION,
    title: "Trust extends beyond the submit button.",
    description:
      "The most important reassurance may arrive after the main action. Visible status and reviewable details help the experience feel accountable.",
  },
  continueExploring: [
    {
      slug: "curl-diary",
      caseStudyLabel: "CASE STUDY / 02 · Mar–May 2026 · 10 weeks",
      title: "Curl Diary",
      tagline: "A little daily care. A better relationship with your curls.",
      image: "/images/projects/curl-diary/7aea8.png",
      bg: "#f3e9d9",
    },
    {
      slug: "mart",
      caseStudyLabel: "CASE STUDY / 03 · Jun–Jul 2026 · 8 weeks",
      title: "Mart",
      tagline: "Turning uncertain orders into confident decisions.",
      image: "/images/projects/mart/9ba3e.png",
      bg: "#ffe4d9",
    },
  ],
};
