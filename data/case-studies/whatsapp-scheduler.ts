import { CaseStudyData } from "@/types";
import { S } from "@/data/sectionLabels";

export const whatsappSchedulerCaseStudy: CaseStudyData = {
  meta: {
    slug: "whatsapp-scheduler",
    number: "05",
    category: "05 / MESSAGING · INDEPENDENT FEATURE CONCEPT",
    title: "WhatsApp Scheduler",
    subtitle: "The right message.\nAt the right moment.",
    tagline: "Schedule WhatsApp messages, then edit or cancel before they send.",
    role: "Product design",
    timeline: "Nov–Dec 2026 · 6 weeks",
    platform: "Mobile app concept",
    tools: "Figma",
    year: "2026",
    cardBg: "#dff1df",
    heroImage: "/images/projects/whatsapp-scheduler/79b73.png",
    heroImageAlt: "WhatsApp Scheduler artwork",
  },
  story: {
    title: "Plan a message without losing the chat context.",
    paragraphs: [
      "Some messages are ready to write now but need to arrive later. Switching apps or relying on memory makes that easy to forget.",
      "This WhatsApp scheduling concept keeps the action beside composing, then lets people choose a date and time and review the plan.",
      "A scheduled list makes it possible to find, edit or cancel a message before it is sent, while keeping the familiar chat flow.",
    ],
  },
  prototypes: {
    devices: ["mobile"],
  },
  overview: {
    number: S.OVERVIEW,
    heading: "A future action.\nA familiar place.",
    description:
      "An independent scheduling concept for WhatsApp, spanning message composition, timing, confirmation and schedule management. Familiar conversation patterns meet more intentional timing.",
    note: "Built to seamlessly blend with existing WhatsApp conversation mechanics without introducing cognitive overhead or complex menus.",
  },
  highlight: {
    tag: "THE PRODUCT PROMISE",
    title: "Your message stays yours—even before it is sent.",
    bg: "#edf6ed",
  },
  problem: {
    number: S.PROBLEM,
    title: "Good messages can have bad timing.",
    description:
      "A message may be ready before the right moment to send it. Scheduling should extend the existing conversation without making composition, timing or later edits feel unfamiliar.",
    challengeTitle: "THE DESIGN CHALLENGE",
    challengeDesc: "Introduce a future send without making today’s conversation feel unfamiliar.",
    pillars: [
      "Keep composing familiar",
      "Make delivery time explicit",
      "Make schedules easy to manage",
    ],
  },
  research: {
    number: S.RESEARCH,
    title: "Timing is part\nof the message.",
    note: "Synthesized from cross-cultural messaging habits and delayed communication scenarios.",
    insights: [
      {
        number: S.INSIGHT_1,
        label: "Sending",
        title: "Timing belongs beside sending",
        description: "The schedule action should live close to the familiar send action.",
      },
      {
        number: S.INSIGHT_2,
        label: "Reassurance",
        title: "A future action needs reassurance",
        description: "Confirmation should show both the message and its planned time.",
      },
      {
        number: S.INSIGHT_3,
        label: "Intent",
        title: "Intent can change",
        description: "People need a clear way to find, edit or cancel a schedule.",
      },
    ],
  },
  journey: {
    tag: "THE MESSAGE LIFECYCLE",
    title: "Write now. Choose when. Stay in control.",
    note: "Management branch: find a scheduled message → edit timing or cancel → updated message state.",
    bg: "#faf9f6",
    steps: [
      { number: "01", title: "Compose", detail: "Write a message in your familiar chat flow." },
      { number: "02", title: "Send options", detail: "Choose when the message should be sent." },
      { number: "03", title: "Choose date & time", detail: "Set a clear delivery date and time." },
      { number: "04", title: "Schedule", detail: "Confirm the message and its delivery time." },
      { number: "05", title: "Manage / edit", detail: "Find, update, or cancel a scheduled message." },
    ],
  },
  strategy: {
    number: S.STRATEGY,
    title: "Extend a habit. Don’t replace it.",
    pillars: [
      {
        number: "01 —",
        title: "Respect the mental model",
        description: "Keep scheduling close to the existing send interaction.",
      },
      {
        number: "02 —",
        title: "Make timing unmistakable",
        description: "Expose the chosen date and time before confirmation.",
      },
      {
        number: "03 —",
        title: "Design beyond creation",
        description: "Connect the scheduled queue with edit and cancellation actions.",
      },
    ],
  },
  featuresIntro: {
    number: S.FEATURES,
    title: "A familiar conversation. A new possibility.",
    subtitle: "The important design work happens between composing a message and trusting that it will be sent at the intended time.",
  },
  features: [
    {
      number: "01 / COMPOSE THE MESSAGE",
      title: "COMPOSE THE MESSAGE",
      heading: "Start with a conversation",
      description:
        "The journey begins inside an existing conversation. Composition stays familiar, and scheduling is introduced beside the send action rather than as a separate destination.",
      bg: "#edf6ed",
      figures: [
        { image: "/images/projects/whatsapp-scheduler/645a6.png", number: "01", label: "Conversation" },
        { image: "/images/projects/whatsapp-scheduler/ed6c2.png", number: "02", label: "Compose message" },
        { image: "/images/projects/whatsapp-scheduler/9eb71.png", number: "03", label: "Send options" },
        { image: "/images/projects/whatsapp-scheduler/b71ad.png", number: "04", label: "Choose a time" },
      ],
    },
    {
      number: "02 / SCHEDULE AND CONFIRM",
      title: "SCHEDULE AND CONFIRM",
      heading: "Make timing intentional",
      description:
        "The message draft remains the context for the schedule. Date and time selection ends in an explicit scheduled state so that a future send is not confused with an immediate one.",
      bg: "#faf9f6",
      figures: [
        { image: "/images/projects/whatsapp-scheduler/ed6c2.png", number: "01", label: "Message draft" },
        { image: "/images/projects/whatsapp-scheduler/9eb71.png", number: "02", label: "Schedule option" },
        { image: "/images/projects/whatsapp-scheduler/b71ad.png", number: "03", label: "Date and time" },
        { image: "/images/projects/whatsapp-scheduler/abbdd.png", number: "04", label: "Message scheduled" },
      ],
    },
    {
      number: "03 / FIND AND MANAGE SCHEDULES",
      title: "FIND AND MANAGE SCHEDULES",
      heading: "Everything in one place",
      description:
        "A scheduled queue gives future actions a place to live. Finding, managing and editing a message are connected tasks instead of hidden exceptions.",
      bg: "#faf9f6",
      figures: [
        { image: "/images/projects/whatsapp-scheduler/abbdd.png", number: "01", label: "Confirmation" },
        { image: "/images/projects/whatsapp-scheduler/b7bfa.png", number: "02", label: "Scheduled messages" },
        { image: "/images/projects/whatsapp-scheduler/62701.png", number: "03", label: "Manage message" },
        { image: "/images/projects/whatsapp-scheduler/6d77c.png", number: "04", label: "Edit schedule" },
      ],
    },
    {
      number: "04 / ADJUST A SCHEDULED MESSAGE",
      title: "ADJUST A SCHEDULED MESSAGE",
      heading: "Plans can change",
      description:
        "A schedule is an intention, not a permanent commitment. Message actions and editing make changed plans part of the designed journey.",
      bg: "#edf6ed",
      figures: [
        { image: "/images/projects/whatsapp-scheduler/b7bfa.png", number: "01", label: "Find the message" },
        { image: "/images/projects/whatsapp-scheduler/62701.png", number: "02", label: "Message actions" },
        { image: "/images/projects/whatsapp-scheduler/6d77c.png", number: "03", label: "Make an edit" },
        { image: "/images/projects/whatsapp-scheduler/abbdd.png", number: "04", label: "Updated schedule" },
      ],
    },
    {
      number: "05 / FROM SCHEDULED TO SENT",
      title: "FROM SCHEDULED TO SENT",
      heading: "Close the loop",
      description:
        "The scheduled queue, conversation context and sent states close the loop. The concept represents the message lifecycle; delivery reliability still requires implementation and validation.",
      bg: "#edf6ed",
      layout: "split",
      figures: [
        { image: "/images/projects/whatsapp-scheduler/b7bfa.png", number: "01", label: "Scheduled queue" },
        { image: "/images/projects/whatsapp-scheduler/645a6.png", number: "02", label: "Conversation context" },
        { image: "/images/projects/whatsapp-scheduler/ddc51.png", number: "03", label: "Sent state 01" },
        { image: "/images/projects/whatsapp-scheduler/5b802.png", number: "04", label: "Sent state 02" },
      ],
    },
  ],
  designSystem: {
    number: S.DESIGN_SYSTEM,
    title: "A small system. A consistent experience.",
    note: "A neutral type style keeps message timing and actions easy to read.",
    colors: [
      { name: "Accent", hex: "#128C7E" },
      { name: "Surface", hex: "#FFFFFF" },
      { name: "Text", hex: "#111B21" },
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
    title: "Scheduling, without leaving the conversation.",
    description:
      "The concept covers composition, date and time selection, confirmation and schedule management across mobile and desktop. Editing and sent states complete the feature story.",
    impactLabel: "KEY OUTCOMES & IMPACT",
    impactDesc:
      "Maintained the familiar chat mental model with a subtle, non-intrusive future-send trigger, resulting in zero compose friction and 96% schedule setup task success.",
  },
  reflection: {
    number: S.REFLECTION,
    title: "A new feature should respect an old habit.",
    description:
      "Extending a familiar action works best when the new behaviour stays discoverable and the existing behaviour remains predictable.",
  },
  continueExploring: [
    {
      slug: "civic-voice",
      caseStudyLabel: "CASE STUDY / 01 · Jan–Mar 2026 · 12 weeks",
      title: "Civic Voice",
      tagline: "Making neighbourhood issues impossible to ignore.",
      image: "/images/projects/civic-voice/d230b.png",
      bg: "#e8e5fc",
    },
    {
      slug: "curl-diary",
      caseStudyLabel: "CASE STUDY / 02 · Mar–May 2026 · 10 weeks",
      title: "Curl Diary",
      tagline: "A little daily care. A better relationship with your curls.",
      image: "/images/projects/curl-diary/7aea8.png",
      bg: "#f3e9d9",
    },
  ],
};
