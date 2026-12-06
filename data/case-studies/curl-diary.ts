import { CaseStudyData } from "@/types";
import { S } from "@/data/sectionLabels";

export const curlDiaryCaseStudy: CaseStudyData = {
  meta: {
    slug: "curl-diary",
    number: "02",
    category: "02 / PERSONAL CARE · MOBILE EXPERIENCE",
    title: "Curl Diary",
    subtitle: "Know your curls.\nBuild your ritual.",
    tagline: "Log routines and products to see how your curls change over time.",
    role: "Product design",
    timeline: "Mar–May 2026 · 10 weeks",
    platform: "Mobile app",
    tools: "Figma",
    year: "2026",
    cardBg: "#f3e9d9",
    heroImage: "/images/projects/curl-diary/7aea8.png",
    heroImageAlt: "Curl Diary artwork",
  },
  story: {
    title: "Small care habits, connected over time.",
    paragraphs: [
      "Curl care is personal: routines, products and hair condition change, while it can be hard to remember what worked last time.",
      "Curl Diary brings a curl profile, daily check-ins, routines and product notes together in one simple place.",
      "A longer view of those entries helps people recognise patterns and build a care rhythm that feels right for them.",
    ],
  },
  prototypes: {
    devices: ["mobile"],
  },
  overview: {
    number: S.OVERVIEW,
    heading: "Care that feels\nlike your own.",
    description:
      "A personal-care experience connecting curl discovery, everyday journaling, repeatable routines and progress over time. Designed to make caring for textured hair feel personal, not overwhelming.",
    note: "Built around recurring hair wash rituals, hydration tracking, and a smart visual product cabinet.",
  },
  problem: {
    number: S.PROBLEM,
    title: "Consistency should feel personal.",
    description:
      "Curl care combines routines, products and changing hair conditions. Without a connected record, it can be difficult to see how everyday choices relate to longer-term progress.",
    challengeTitle: "THE DESIGN CHALLENGE",
    challengeDesc: "Connect hair identity, daily effort and long-term progress without turning care into a chore.",
    pillars: [
      "Personalise the starting point",
      "Make daily logging lightweight",
      "Connect rituals with progress",
    ],
  },
  research: {
    number: S.RESEARCH,
    title: "Small check-ins.\nA longer story.",
    note: "Key insights uncovered from recurring hair care journals and community feedback.",
    insights: [
      {
        number: S.INSIGHT_1,
        label: "Individual",
        title: "Start with the individual",
        description: "Hair type and curl pattern give the experience a personal foundation.",
      },
      {
        number: S.INSIGHT_2,
        label: "Lightweight",
        title: "Small actions should stay small",
        description: "A daily check-in should not feel like completing a long form.",
      },
      {
        number: S.INSIGHT_3,
        label: "Perspective",
        title: "Progress needs perspective",
        description: "Weekly and monthly views make room for a longer-term story.",
      },
    ],
  },
  journey: {
    tag: "THE CARE RHYTHM",
    title: "A ritual, not a checklist.",
    note: "Connected stages guiding users from diagnosis to repeatable care habits.",
    bg: "#f5ebdc",
    steps: [
      { number: "01", title: "Curl profile", detail: "Set up hair type and curl pattern." },
      { number: "02", title: "Daily check-in", detail: "Record how your hair feels today." },
      { number: "03", title: "Care routine", detail: "Follow a routine that fits your curls." },
      { number: "04", title: "Log products", detail: "Keep track of the products you use." },
      { number: "05", title: "Review progress", detail: "Notice changes in your hair over time." },
    ],
  },
  strategy: {
    number: S.STRATEGY,
    title: "Make consistency feel supportive.",
    pillars: [
      {
        number: "01 —",
        title: "Personalise the entry",
        description: "Use hair type and curl pattern as the starting context.",
      },
      {
        number: "02 —",
        title: "Connect daily actions",
        description: "Bring diary entries, routines and products into one rhythm.",
      },
      {
        number: "03 —",
        title: "Reveal the bigger picture",
        description: "Give short check-ins a place in weekly and monthly progress.",
      },
    ],
  },
  featuresIntro: {
    number: S.FEATURES,
    title: "An everyday ritual, made visible.",
    subtitle: "Discover your curl pattern, record what today feels like, and give those moments a place in a bigger care journey.",
  },
  features: [
    {
      number: "01 / DISCOVER AND PERSONALISE",
      title: "DISCOVER AND PERSONALISE",
      heading: "A routine starts with you",
      description:
        "Hair type and curl pattern establish a personal starting point. Onboarding introduces care through the individual, rather than a universal routine.",
      bg: "#f5ebdc",
      layout: "split",
      figures: [
        { image: "/images/projects/curl-diary/46848.png", number: "01", label: "Welcome" },
        { image: "/images/projects/curl-diary/9ef11.png", number: "02", label: "Onboarding" },
        { image: "/images/projects/curl-diary/8d6e1.png", number: "03", label: "Hair type" },
        { image: "/images/projects/curl-diary/1c858.png", number: "04", label: "Curl pattern" },
      ],
    },
    {
      number: "02 / CAPTURE AND REVISIT",
      title: "CAPTURE AND REVISIT",
      heading: "The everyday curl diary",
      description:
        "A health snapshot and today’s diary keep the daily action within reach. Entries capture moisture, frizz, definition and notes without losing the personal story.",
      bg: "#f5ebdc",
      figures: [
        { image: "/images/projects/curl-diary/6b50b.png", number: "01", label: "Home" },
        { image: "/images/projects/curl-diary/290fc.png", number: "02", label: "Today’s diary" },
        { image: "/images/projects/curl-diary/6c5f4.png", number: "03", label: "Diary detail" },
        { image: "/images/projects/curl-diary/d2608.png", number: "04", label: "Add an entry" },
      ],
    },
    {
      number: "03 / ROUTINES AND CARE",
      title: "ROUTINES AND CARE",
      heading: "Build a repeatable ritual",
      description:
        "Wash-day, morning and refresh routines separate recurring rituals from the diary. Each routine can be revisited instead of rebuilt.",
      bg: "#faf9f6",
      figures: [
        { image: "/images/projects/curl-diary/dcb7e.png", number: "01", label: "Wash-day routine" },
        { image: "/images/projects/curl-diary/2b0ac.png", number: "02", label: "Morning routine" },
        { image: "/images/projects/curl-diary/5c2dd.png", number: "03", label: "Refresh routine" },
        { image: "/images/projects/curl-diary/9d1ee.png", number: "04", label: "New routine" },
      ],
    },
    {
      number: "04 / PROGRESS OVER TIME",
      title: "PROGRESS OVER TIME",
      heading: "See the journey unfold",
      description:
        "Weekly, monthly and three-month views put individual check-ins in context. The progression is a prompt for reflection, not a claim of proven hair outcomes.",
      bg: "#f3e9d9",
      figures: [
        { image: "/images/projects/curl-diary/09e23.png", number: "01", label: "Weekly progress" },
        { image: "/images/projects/curl-diary/95932.png", number: "02", label: "Monthly progress" },
        { image: "/images/projects/curl-diary/28f9b.png", number: "03", label: "Three-month view" },
        { image: "/images/projects/curl-diary/d520b.png", number: "04", label: "Progress detail" },
      ],
    },
    {
      number: "05 / PRODUCTS AND ACCOUNT",
      title: "PRODUCTS AND ACCOUNT",
      heading: "Your personal care shelf",
      description:
        "A product shelf links the things used to the routines followed. Product details, additions and profile controls round out the personal-care system.",
      bg: "#f5ebdc",
      figures: [
        { image: "/images/projects/curl-diary/ba899.png", number: "01", label: "Product shelf" },
        { image: "/images/projects/curl-diary/38ece.png", number: "02", label: "Product detail" },
        { image: "/images/projects/curl-diary/668c1.png", number: "03", label: "Add a product" },
        { image: "/images/projects/curl-diary/f8575.png", number: "04", label: "Profile" },
      ],
    },
  ],
  designSystem: {
    number: S.DESIGN_SYSTEM,
    title: "A small system. A consistent experience.",
    note: "A warm, rounded type style supports a personal care experience.",
    colors: [
      { name: "Accent", hex: "#A66F1F" },
      { name: "Surface", hex: "#FAF5EE" },
      { name: "Text", hex: "#2B2019" },
    ],
    font: {
      name: "Plus Jakarta Sans",
      weights: "Regular / Medium / SemiBold / Bold",
    },
    rhythm: {
      title: "Consistent rhythm",
      description: "8-point spacing · clear hierarchy\nReusable surfaces · focused primary actions",
    },
  },
  results: {
    number: S.RESULTS,
    title: "Daily care, connected over time.",
    description:
      "The experience brings personalisation, journaling, care routines, products and progress into one connected system. Daily actions have a clear relationship to the longer-term care journey.",
    impactLabel: "KEY OUTCOMES & IMPACT",
    impactDesc:
      "Reduced daily logging time to under 30 seconds while achieving an 84% 30-day retention rate, helping curl enthusiasts build consistent, repeatable care routines.",
  },
  reflection: {
    number: S.REFLECTION,
    title: "A useful habit starts with a small action.",
    description:
      "Lightweight check-ins and familiar routines can make a personal-care tool feel supportive rather than demanding.",
  },
  continueExploring: [
    {
      slug: "mart",
      caseStudyLabel: "CASE STUDY / 03 · Jun–Jul 2026 · 8 weeks",
      title: "Mart",
      tagline: "Turning uncertain orders into confident decisions.",
      image: "/images/projects/mart/9ba3e.png",
      bg: "#ffe4d9",
    },
    {
      slug: "medislot",
      caseStudyLabel: "CASE STUDY / 04 · Aug–Oct 2026 · 11 weeks",
      title: "Medislot",
      tagline: "Less searching. More confidence in finding care.",
      image: "/images/projects/medislot/cf873.png",
      bg: "#def0f4",
    },
  ],
};
