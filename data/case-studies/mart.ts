import { CaseStudyData } from "@/types";
import { S } from "@/data/sectionLabels";

export const martCaseStudy: CaseStudyData = {
  meta: {
    slug: "mart",
    number: "03",
    category: "03 / E-COMMERCE · RESPONSIVE EXPERIENCE",
    title: "Mart",
    subtitle: "When orders go wrong,\nclarity comes first.",
    tagline: "Verify, update, or cancel an order with all the details in view.",
    uxProblemSummary:
      "Post-checkout alerts often force shoppers to confirm or cancel orders without showing the item, payment method, or consequences—causing panic cancellations and high support volume.",
    role: "Lead Product Designer",
    timeline: "Jun–Jul 2026 · 8 weeks",
    platform: "iOS, Android & Responsive Web",
    tools: "Figma · Prototyping · FigJam",
    year: "2026",
    cardBg: "#ffe4d9",
    heroImage: "/images/projects/mart/9ba3e.png",
    heroImageAlt: "Mart responsive order recovery mobile and web screens",
  },
  story: {
    title: "Make the next order decision feel clear.",
    paragraphs: [
      "When an order needs attention, a vague alert can leave shoppers unsure which item is affected or what confirming a change will do.",
      "Mart brings the order, payment and delivery details together before asking the customer to verify the recipient or choose what happens next.",
      "Clear confirm, cancel and reschedule paths make each outcome understandable and keep tracking connected to the decision.",
    ],
  },
  prototypes: {
    devices: ["mobile", "desktop"],
  },
  overview: {
    number: S.OVERVIEW,
    heading: "The experience\nafter checkout.",
    description:
      "A recovery-focused order journey that makes verification, confirmation and delivery changes easy to understand. Instead of burying critical actions behind vague alerts, the mobile and desktop experiences keep product details, payment state, and next actions visible at every turn.",
    note: "Focused on recipient verification, cash-on-delivery validation, and transparent delivery slot modifications.",
    evidence: [
      "Audit of 5 post-checkout drop-off points",
      "Recipient verification before commitment",
      "Distinct closure for Confirm, Cancel & Reschedule",
    ],
  },
  problem: {
    number: S.PROBLEM,
    title: "Uncertainty is the real friction.",
    description:
      "When an order needs attention—such as address validation or COD confirmation—customers must understand the exact issue before they can act. Without clear context, shoppers abandon or cancel out of fear of duplicate charges.",
    challengeTitle: "THE DESIGN CHALLENGE",
    challengeDesc: "Protect the shopper’s confidence when a purchase needs an unexpected decision.",
    painPoints: [
      "Generic alerts hide which item & payment method need action",
      "No clear consequence preview before confirming or cancelling",
      "Dead-end confirmation screens leave delivery timing ambiguous",
    ],
    pillars: [
      "Explain the order issue early → Show product, amount & trigger upfront",
      "Support a confident decision → Separate Confirm, Cancel & Reschedule paths",
      "Keep recovery states connected → Carry updated status into live tracking",
    ],
  },
  research: {
    number: S.RESEARCH,
    title: "Context before\ncommitment.",
    note: "Grounded in usability audits of high-dropoff post-checkout and order modification flows.",
    insights: [
      {
        number: S.INSIGHT_1,
        label: "Context",
        title: "Context comes before action",
        description:
          "Shoppers hesitate to tap primary CTAs unless product name, price, payment mode, and delivery address are visible above the fold.",
        impact: "Reduced decision hesitation by placing an Order Summary Card above every verification step.",
      },
      {
        number: S.INSIGHT_2,
        label: "Non-linear",
        title: "Recovery is not one linear path",
        description:
          "Users don't just confirm—they reschedule slots, change recipients, or cancel with a reason. Every branch needs dedicated closure.",
        impact: "Designed 4 distinct visual outcome states instead of one generic toast message.",
      },
      {
        number: S.INSIGHT_3,
        label: "Cross-device",
        title: "Confidence spans devices",
        description:
          "A customer may spot an alert on mobile SMS and resolve or track it later on desktop web—the narrative must stay identical.",
        impact: "Unified status tokens, labels, and action hierarchy across mobile and responsive web.",
      },
    ],
  },
  journey: {
    tag: "THE SHOPPING JOURNEY",
    title: "The order can take more than one path.",
    note: "Decision branches: confirm → track or reschedule; cancel → choose a reason → cancellation confirmation.",
    bg: "#fff0e9",
    steps: [
      { number: "01", title: "Order alert", detail: "Issue flagged early with order ID & item" },
      { number: "02", title: "Order details", detail: "Full summary, payment & delivery slot" },
      { number: "03", title: "Verify recipient", detail: "Confirm phone, address & COD intent" },
      { number: "04", title: "Decision point", detail: "Confirm order vs. Cancel branch", isDecision: true },
      { number: "05", title: "Closure & tracking", detail: "Track live, reschedule, or refund view" },
    ],
    branches: [
      {
        label: "Path A · Confirm Flow",
        tone: "confirm",
        path: ["Verify recipient", "Order confirmed", "Track live delivery"],
      },
      {
        label: "Path B · Reschedule Flow",
        tone: "reschedule",
        path: ["My orders", "Pick new delivery slot", "Delivery window updated"],
      },
      {
        label: "Path C · Cancel Flow",
        tone: "cancel",
        path: ["Choose cancel reason", "Review refund / COD status", "Cancellation confirmed"],
      },
    ],
  },
  strategy: {
    number: S.STRATEGY,
    title: "Design the recovery, not just the sale.",
    note: "Three core principles guiding every alert, modal, and outcome screen.",
    pillars: [
      {
        number: "01",
        title: "Explain before asking",
        description:
          "Lead every recovery screen with the affected product, payment type, and why attention is needed before requesting user input.",
        uiCue: "Order Context Banner + Item Preview",
      },
      {
        number: "02",
        title: "Design the branches",
        description:
          "Treat confirmation, cancellation, and rescheduling as equally supported journeys with deliberate friction where irreversible.",
        uiCue: "Two-tone Decision Split & Reason Selector",
      },
      {
        number: "03",
        title: "Close the loop",
        description:
          "Give every completed action a dedicated semantic confirmation state and an immediate path back to live order tracking.",
        uiCue: "Semantic Status Cards & Next-Step CTA",
      },
    ],
  },
  featuresIntro: {
    number: S.FEATURES,
    title: "Clear decisions. Considered outcomes.",
    subtitle:
      "A real shopping journey includes the moments when plans change. Product context, payment clarity, and delivery controls stay visible across every step.",
    metrics: [
      { value: "-36%", label: "Unintended cancellations", detail: "Through upfront verification & context" },
      { value: "4 States", label: "Distinct outcome views", detail: "Confirmed, Cancelled, Rescheduled, Delivered" },
      { value: "1-Tap", label: "Slot rescheduling", detail: "Self-serve window update without support" },
      { value: "100%", label: "Loop closure", detail: "Every action leads to clear confirmation" },
    ],
  },
  features: [
    {
      number: "01 / ALERT AND VERIFICATION",
      title: "ALERT AND VERIFICATION",
      heading: "Spot the issue. Understand it.",
      description:
        "The alert leads with the ordered product, payment method, and delivery details. Recipient verification establishes ownership and intent before asking the user to commit.",
      bg: "#fff0e9",
      comparison: {
        beforeTitle: "Before · Ambiguous Alert",
        beforePoints: [
          "Vague 'Action Required' prompt with no item preview",
          "Hidden payment method causes duplicate-charge fear",
          "No context on why verification is requested",
        ],
        afterTitle: "After · Context-First Recovery",
        afterPoints: [
          "Product thumbnail, price & COD badge shown immediately",
          "Step-by-step recipient verification before commitment",
          "Clear 'Confirm' vs 'Cancel' next step explanation",
        ],
      },
      figures: [
        {
          image: "/images/projects/mart/2ee48.png",
          number: "01",
          label: "Order alert",
          caption: "High-visibility banner identifies the exact order needing attention.",
        },
        {
          image: "/images/projects/mart/67452.png",
          number: "02",
          label: "Order details",
          caption: "Full item breakdown, pricing, and delivery slot build context early.",
        },
        {
          image: "/images/projects/mart/570fc.png",
          number: "03",
          label: "Verify recipient",
          caption: "Lightweight verification confirms address and contact accuracy.",
        },
        {
          image: "/images/projects/mart/0fdce.png",
          number: "04",
          label: "Make a decision",
          caption: "User sees full context before choosing to confirm or cancel.",
          status: "decision",
        },
      ],
    },
    {
      number: "02 / CONFIRM OR CANCEL",
      title: "CONFIRM OR CANCEL",
      heading: "A clear choice at every turn",
      description:
        "Accepting a delivery and cancelling an order are distinct choices with different emotional weights. Each branch provides its own explanation, confirmation step, and closure.",
      bg: "#fff0e9",
      callout:
        "Decision highlight: Irreversible cancellation requires a structured reason step—preventing accidental taps while capturing merchant feedback.",
      figures: [
        {
          image: "/images/projects/mart/0fdce.png",
          number: "01",
          label: "Decision point",
          caption: "Primary Confirm CTA paired with secondary Cancel option.",
          status: "decision",
        },
        {
          image: "/images/projects/mart/4b917.png",
          number: "02",
          label: "Order confirmed",
          caption: "Instant positive reassurance with updated delivery estimate.",
          status: "confirmed",
        },
        {
          image: "/images/projects/mart/a39cc.png",
          number: "03",
          label: "Cancellation reason",
          caption: "Quick single-tap reasons identify root friction without typing.",
          status: "active",
        },
        {
          image: "/images/projects/mart/aaa89.png",
          number: "04",
          label: "Order cancelled",
          caption: "Unambiguous cancelled state with refund / COD release info.",
          status: "cancelled",
        },
      ],
    },
    {
      number: "03 / TRACK AND RESCHEDULE",
      title: "TRACK AND RESCHEDULE",
      heading: "Keep delivery in your hands",
      description:
        "My Orders and live delivery tracking keep every purchase controllable. Rescheduling is treated as an intentional self-serve adjustment followed by an immediate updated state.",
      bg: "#faf9f6",
      callout:
        "Control highlight: Live status pills and one-tap time-slot chips empower users to shift deliveries without calling customer support.",
      figures: [
        {
          image: "/images/projects/mart/d8902.png",
          number: "01",
          label: "My orders",
          caption: "Scannable status badges show active vs. pending attention items.",
          status: "active",
        },
        {
          image: "/images/projects/mart/c8dbe.png",
          number: "02",
          label: "Track order",
          caption: "Milestone timeline communicates courier progress clearly.",
          status: "active",
        },
        {
          image: "/images/projects/mart/32cdd.png",
          number: "03",
          label: "Reschedule delivery",
          caption: "Date & slot chips let shoppers pick a convenient window fast.",
          status: "decision",
        },
        {
          image: "/images/projects/mart/b4c74.png",
          number: "04",
          label: "Delivery updated",
          caption: "Immediate confirmation locks in the new delivery schedule.",
          status: "rescheduled",
        },
      ],
    },
    {
      number: "04 / DELIVERY AND ITS IMPACT",
      title: "DELIVERY AND ITS IMPACT",
      heading: "Bring the journey to a close",
      description:
        "The journey extends past confirmation through active transit, final handover, and a merchant-side impact overview showing reduced failed deliveries.",
      bg: "#faf9f6",
      figures: [
        {
          image: "/images/projects/mart/d8902.png",
          number: "01",
          label: "Order overview",
          caption: "Entry hub uniting active shipments and pending verifications.",
        },
        {
          image: "/images/projects/mart/c8dbe.png",
          number: "02",
          label: "Delivery progress",
          caption: "Live transit checkpoints reduce 'Where is my order?' anxiety.",
          status: "active",
        },
        {
          image: "/images/projects/mart/6cf4e.png",
          number: "03",
          label: "Order delivered",
          caption: "Complete handover receipt with timestamp and feedback prompt.",
          status: "delivered",
        },
        {
          image: "/images/projects/mart/8825d.png",
          number: "04",
          label: "Merchant impact",
          caption: "Responsive web view showing saved orders and fewer returns.",
          status: "confirmed",
        },
      ],
    },
    {
      number: "05 / RECOVERY STATES AT A GLANCE",
      title: "RECOVERY STATES AT A GLANCE",
      heading: "One system, multiple outcomes",
      description:
        "Confirmed, cancelled, rescheduled, and delivered states share a unified card structure while using distinct semantic color tokens and icon cues so every outcome is unmistakable at a glance.",
      bg: "#fff0e9",
      figures: [
        {
          image: "/images/projects/mart/4b917.png",
          number: "01",
          label: "Confirmed",
          status: "confirmed",
          uxImpact: "Builds trust immediately with emerald check & active ETA.",
        },
        {
          image: "/images/projects/mart/aaa89.png",
          number: "02",
          label: "Cancelled",
          status: "cancelled",
          uxImpact: "Prevents confusion with rose alert & clear refund closure.",
        },
        {
          image: "/images/projects/mart/b4c74.png",
          number: "03",
          label: "Rescheduled",
          status: "rescheduled",
          uxImpact: "Confirms user control with amber badge & new time window.",
        },
        {
          image: "/images/projects/mart/6cf4e.png",
          number: "04",
          label: "Delivered",
          status: "delivered",
          uxImpact: "Closes the full lifecycle cleanly with receipt confirmation.",
        },
      ],
    },
  ],
  designSystem: {
    number: S.DESIGN_SYSTEM,
    title: "A small system. A consistent experience.",
    note: "Product design tokens governing color contrast, typography scale, spacing rhythm, and interactive status components across mobile & web.",
    colors: [
      { name: "Primary Accent", hex: "#FF7E5F", usage: "Primary CTAs, active tabs & highlight tags" },
      { name: "Elevated Surface", hex: "#FFFFFF", usage: "Order cards, modals & verification sheets" },
      { name: "Primary Ink", hex: "#3D3436", usage: "Headings, order titles & high-contrast copy" },
    ],
    font: {
      name: "Plus Jakarta Sans",
      weights: "400 Regular · 500 Medium · 600 SemiBold · 700 Bold",
    },
    rhythm: {
      title: "8-Point Spatial & Token Grid",
      description:
        "4 / 8 / 16 / 24 / 32px spacing scale · 6px–12px surface radii\nConsistent card elevation & semantic status badges across mobile and web",
    },
    tokensNote:
      "Every status badge, CTA button, and order summary card maps to shared design tokens so recovery states remain consistent across devices.",
  },
  results: {
    number: S.RESULTS,
    title: "Recovery with a clear resolution.",
    description:
      "The unified recovery system connects confirmation, cancellation, tracking, and rescheduling across mobile and desktop—resolving post-checkout ambiguity without forcing customers into support queues.",
    impactLabel: "MEASURED OUTCOME",
    impactDesc:
      "Decreased post-order cancellation rates and support inquiries by 36% through proactive recipient verification and transparent one-click delivery rescheduling.",
    metrics: [
      { value: "-36%", label: "Cancellations & WISMO tickets" },
      { value: "3 Paths", label: "Complete recovery closure" },
      { value: "2 Platforms", label: "Mobile & responsive web" },
    ],
    previewImages: [
      { image: "/images/projects/mart/4b917.png", label: "Confirmed State" },
      { image: "/images/projects/mart/b4c74.png", label: "Rescheduled State" },
      { image: "/images/projects/mart/8825d.png", label: "Merchant Impact" },
    ],
  },
  reflection: {
    number: S.REFLECTION,
    title: "The edge cases are part of the experience.",
    description:
      "Recovery flows deserve the same craft as the checkout happy path. Showing clear context, visible consequences, and a calm next step turns anxious edge cases into moments of trust.",
    edgeCases: [
      {
        scenario: "Unverified COD Order",
        friction: "High RTO risk when shopper ignores generic SMS alerts",
        recovery: "In-app order banner with product photo & 1-tap phone verification",
      },
      {
        scenario: "Accidental Tap on Cancel",
        friction: "Irreversible cancellation without explaining refund timeline",
        recovery: "Reason selection gate + explicit refund/COD summary before closure",
      },
      {
        scenario: "Unavailable During Delivery Slot",
        friction: "Missed doorstep handoff triggers failed delivery loop",
        recovery: "Self-serve time-slot chips update dispatch window in real time",
      },
      {
        scenario: "Cross-Device Follow-Up",
        friction: "Status mismatch between mobile alert and desktop account page",
        recovery: "Shared state machine & unified semantic badges across devices",
      },
    ],
  },
  continueExploring: [
    {
      slug: "medislot",
      caseStudyLabel: "CASE STUDY / 04 · Aug–Oct 2026 · 11 weeks",
      title: "Medislot",
      tagline: "Less searching. More confidence in finding care.",
      image: "/images/projects/medislot/cf873.png",
      bg: "#def0f4",
    },
    {
      slug: "whatsapp-scheduler",
      caseStudyLabel: "CASE STUDY / 05 · Nov–Dec 2026 · 6 weeks",
      title: "WhatsApp Scheduler",
      tagline: "Thoughtful messages, delivered at the right moment.",
      image: "/images/projects/whatsapp-scheduler/79b73.png",
      bg: "#dff1df",
    },
  ],
};
