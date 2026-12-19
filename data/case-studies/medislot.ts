import { CaseStudyData } from "@/types";
import { S } from "@/data/sectionLabels";

export const medislotCaseStudy: CaseStudyData = {
  meta: {
    slug: "medislot",
    number: "04",
    category: "04 / HEALTHCARE · MOBILE EXPERIENCE",
    title: "Medislot",
    subtitle: "Find trusted care.\nBook with confidence.",
    tagline: "Find nearby doctors, compare options, book, and manage visits.",
    role: "Product design",
    timeline: "Aug–Oct 2026 · 11 weeks",
    platform: "Mobile app",
    tools: "Figma",
    year: "2026",
    cardBg: "#def0f4",
    heroImage: "/images/projects/Project-hero/Medislot.png",
    heroImageAlt: "Medislot artwork",
  },
  story: {
    title: "A calmer path from finding care to booking it.",
    paragraphs: [
      "Finding a doctor involves more than searching nearby; people need enough context to decide who to trust and when to book.",
      "MediSlot connects nearby providers with profiles, fees, reviews and available appointment times in one flow.",
      "After booking, visit details and follow-up tools keep the experience useful beyond the first appointment.",
    ],
  },
  prototypes: {
    devices: ["mobile"],
  },
  overview: {
    number: S.OVERVIEW,
    heading: "From nearby care\nto the next visit.",
    description:
      "A healthcare booking experience that connects nearby care, doctor evaluation and appointment management. Discovery and booking belong to the same calm, continuous journey.",
    note: "Designed to remove anxiety from healthcare booking through upfront practitioner credentials, transparent pricing, and instant confirmations.",
  },
  highlight: {
    tag: "THE DEFINING MOMENT",
    title: "A person, not just a time slot.",
    description:
      "Doctor information and patient feedback belong together. The profile becomes the bridge between finding a specialist and choosing care.",
    bg: "#eaf5f6",
    // figures: [
    //   { image: "/images/projects/Medislot/06 · Medi Slot · Doctor profile.png", number: "01", label: "Doctor profile" },
    //   { image: "/images/projects/Medislot/05 · Medi Slot · Find a doctor.png", number: "02", label: "Patient reviews" },
    // ],
  },
  problem: {
    number: S.PROBLEM,
    title: "Finding care takes confidence.",
    description:
      "Booking an appointment involves evaluating nearby options, understanding a doctor’s profile and finding a suitable time. Those decisions need clear information, not competing screens.",
    challengeTitle: "THE DESIGN CHALLENGE",
    challengeDesc: "Help people compare care and commit to a slot without making the experience feel clinical or crowded.",
    pillars: [
      "Make nearby care discoverable",
      "Support informed doctor selection",
      "Simplify booking and changes",
    ],
  },
  research: {
    number: S.RESEARCH,
    title: "Trust has to arrive\nbefore the booking.",
    note: "Derived from patient feedback analyzing clinical appointment scheduling friction and doctor comparison hurdles.",
    insights: [
      {
        number: S.INSIGHT_1,
        label: "Trust",
        title: "Trust is built before booking",
        description: "Speciality, fees and reviews help people evaluate a doctor.",
      },
      {
        number: S.INSIGHT_2,
        label: "Availability",
        title: "Availability is a decision point",
        description: "Date and time selection need a clear place in the journey.",
      },
      {
        number: S.INSIGHT_3,
        label: "Continuity",
        title: "Care continues after confirmation",
        description: "Upcoming visits, rescheduling and records complete the experience.",
      },
    ],
  },
  journey: {
    tag: "THE CARE JOURNEY",
    title: "From “Who can help?” to a booked visit.",
    note: "Appointment details, rescheduling and records extend the experience beyond the initial booking.",
    bg: "#eaf5f6",
    steps: [
      { number: "01", title: "Find care", detail: "Search for a nearby doctor or specialty." },
      { number: "02", title: "Compare doctors", detail: "Review options before making a choice." },
      { number: "03", title: "View profile", detail: "Check a doctor's details and experience." },
      { number: "04", title: "Choose a slot", detail: "Pick an appointment time that works." },
      { number: "05", title: "Confirm booking", detail: "Review the details and book your visit." },
    ],
  },
  strategy: {
    number: S.STRATEGY,
    title: "Reveal the right detail at the right decision.",
    pillars: [
      {
        number: "01 —",
        title: "Support discovery",
        description: "Connect nearby providers, specialties and search.",
      },
      {
        number: "02 —",
        title: "Make trust legible",
        description: "Group doctor details, fees, availability and reviews.",
      },
      {
        number: "03 —",
        title: "Reduce booking ambiguity",
        description: "Make the chosen date, time and appointment summary explicit.",
      },
    ],
  },
  featuresIntro: {
    number: S.FEATURES,
    title: "Carefully designed, from search to slot.",
    subtitle: "Discovery, evaluation, booking and follow-up are different decisions. The interface gives each one room to breathe.",
  },
  features: [
    {
      number: "01 / WELCOME AND DISCOVERY",
      title: "WELCOME AND DISCOVERY",
      heading: "Care, within easy reach",
      description:
        "Nearby providers and specialty-led exploration create multiple ways into care. The home and explore screens keep discovery connected to the booking journey.",
      bg: "#eaf5f6",
      figures: [
        { image: "/images/projects/medislot/8904f.png", number: "01", label: "Welcome" },
        { image: "/images/projects/medislot/d9c7b.png", number: "02", label: "Home" },
        { image: "/images/projects/medislot/2459a.png", number: "03", label: "Nearby healthcare" },
        { image: "/images/projects/medislot/7c217.png", number: "04", label: "Explore" },
      ],
    },
    {
      number: "02 / SEARCH AND EVALUATE",
      title: "SEARCH AND EVALUATE",
      heading: "Find the right specialist",
      description:
        "Specialty filters narrow the field; profiles and patient reviews support evaluation. Fees, experience and availability sit beside the doctor rather than in disconnected steps.",
      bg: "#faf9f6",
      figures: [
        { image: "/images/projects/medislot/11fca.png", number: "01", label: "Doctor list" },
        { image: "/images/projects/medislot/d9c46.png", number: "02", label: "Filter specialists" },
        { image: "/images/projects/Medislot/06 · Medi Slot · Doctor profile.png", number: "03", label: "Doctor profile" },
        { image: "/images/projects/Medislot/05 · Medi Slot · Find a doctor.png", number: "04", label: "Patient reviews" },
      ],
    },
    {
      number: "03 / CHOOSE AND CONFIRM",
      title: "CHOOSE AND CONFIRM",
      heading: "A focused booking journey",
      description:
        "Date, time and booking details become explicit choices. A review and a dedicated success screen provide closure before the appointment moves into ongoing care.",
      bg: "#faf9f6",
      figures: [
        { image: "/images/projects/medislot/d1ca1.png", number: "01", label: "Booking step 01" },
        { image: "/images/projects/medislot/7acdb.png", number: "02", label: "Booking step 02" },
        { image: "/images/projects/medislot/f5f76.png", number: "03", label: "Booking review" },
        { image: "/images/projects/medislot/b6416.png", number: "04", label: "Booking success" },
      ],
    },
    {
      number: "04 / MANAGE APPOINTMENTS",
      title: "MANAGE APPOINTMENTS",
      heading: "Plans change. Care continues.",
      description:
        "An upcoming visit remains a living plan. Appointment detail, reschedule and cancellation screens preserve a clear route when circumstances change.",
      bg: "#eaf5f6",
      layout: "split",
      figures: [
        { image: "/images/projects/medislot/0786c.png", number: "01", label: "Upcoming visits" },
        { image: "/images/projects/medislot/3b55d.png", number: "02", label: "Appointment details" },
        { image: "/images/projects/medislot/659f0.png", number: "03", label: "Reschedule" },
        { image: "/images/projects/medislot/e204b.png", number: "04", label: "Cancel appointment" },
      ],
    },
    {
      number: "05 / RECORDS AND CONTINUITY",
      title: "RECORDS AND CONTINUITY",
      heading: "Everything for the next visit",
      description:
        "Completed visits, saved doctors and medical records make the experience useful after one booking. Continuity is supported through the same account context.",
      bg: "#eaf5f6",
      figures: [
        { image: "/images/projects/medislot/bcfa4.png", number: "01", label: "Completed visits" },
        { image: "/images/projects/medislot/41321.png", number: "02", label: "Saved doctors" },
        { image: "/images/projects/medislot/32bb8.png", number: "03", label: "Medical records" },
        { image: "/images/projects/medislot/db1f2.png", number: "04", label: "Profile" },
      ],
    },
  ],
  designSystem: {
    number: S.DESIGN_SYSTEM,
    title: "A small system. A consistent experience.",
    note: "A focused type hierarchy makes care and booking details easy to scan.",
    colors: [
      { name: "Accent", hex: "#0C8599" },
      { name: "Surface", hex: "#FFFFFF" },
      { name: "Text", hex: "#1E293B" },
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
    title: "A continuous care-booking journey.",
    description:
      "Discovery, doctor evaluation, booking and appointment changes are connected in the supplied screens. Saved doctors and medical records support continuity beyond the first appointment.",
    impactLabel: "DESIGN OUTCOME",
    impactDesc:
      "Designed a connected booking journey that keeps practitioner credentials, fees, and slot availability visible from discovery through appointment management.",
  },
  reflection: {
    number: S.REFLECTION,
    title: "Confidence grows through useful detail.",
    description:
      "The right information at the right decision point matters more than displaying everything at once. Clear profiles and booking summaries support deliberate choices.",
  },
  continueExploring: [
    {
      slug: "whatsapp-scheduler",
      caseStudyLabel: "CASE STUDY / 05 · Nov–Dec 2026 · 6 weeks",
      title: "WhatsApp Scheduler",
      tagline: "Thoughtful messages, delivered at the right moment.",
      image: "/images/projects/whatsapp-scheduler/79b73.png",
      bg: "#dff1df",
    },
    {
      slug: "civic-voice",
      caseStudyLabel: "CASE STUDY / 01 · Jan–Mar 2026 · 12 weeks",
      title: "Civic Voice",
      tagline: "Making neighbourhood issues impossible to ignore.",
      image: "/images/projects/civic-voice/d230b.png",
      bg: "#e8e5fc",
    },
  ],
};
