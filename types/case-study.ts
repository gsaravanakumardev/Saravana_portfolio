export type CaseStudyMeta = {
  slug: string;
  number: string; // e.g. "01"
  category: string; // e.g. "01 / CIVIC TECH · MOBILE EXPERIENCE"
  title: string;
  subtitle: string;
  tagline: string;
  uxProblemSummary?: string;
  role: string;
  timeline: string;
  platform?: string;
  tools: string;
  year: string;
  disclaimer?: string;
  cardBg: string;
  heroImage: string;
  heroImageAlt?: string;
};

export type ScreenAnalysis = {
  number: string;
  label: string;
  title: string;
  description: string;
  impact?: string;
};

export type JourneyStep = {
  number: string;
  title: string;
  detail?: string;
  isDecision?: boolean;
};

export type JourneyBranch = {
  label: string;
  tone: "confirm" | "cancel" | "reschedule" | "neutral";
  path: string[];
};

export type StrategyPillar = {
  number: string;
  title: string;
  description: string;
  uiCue?: string;
};

export type FeatureFigure = {
  image: string;
  number: string;
  label: string;
  caption?: string;
  status?: "confirmed" | "cancelled" | "rescheduled" | "delivered" | "decision" | "active";
  uxImpact?: string;
  width?: string;
  aspectRatio?: string;
};

export type FeatureSection = {
  number: string;
  title: string;
  heading: string;
  description: string;
  bg: string;
  layout?: "split" | "grid";
  comparison?: {
    beforeTitle: string;
    beforePoints: string[];
    afterTitle: string;
    afterPoints: string[];
  };
  callout?: string;
  figures: FeatureFigure[];
};

export type ColorSwatch = {
  name: string;
  hex: string;
  usage?: string;
};

export type CaseStudyMetric = {
  value: string;
  label: string;
  detail?: string;
};

export type EdgeCaseItem = {
  scenario: string;
  friction: string;
  recovery: string;
};

export type CaseStudyData = {
  meta: CaseStudyMeta;
  story: {
    title: string;
    paragraphs: [string, string, string];
  };
  prototypes: {
    devices: ("mobile" | "desktop")[];
    mobile?: string;
    desktop?: string;
  };
  overview: {
    number: string;
    heading: string;
    description: string;
    note?: string;
    evidence?: string[];
  };
  highlight?: {
    tag: string;
    title: string;
    description?: string;
    bg?: string;
    figures?: FeatureFigure[];
  };
  problem: {
    number: string;
    title: string;
    description: string;
    challengeTitle: string;
    challengeDesc: string;
    pillars: string[];
    painPoints?: string[];
  };
  research: {
    number: string;
    title: string;
    note?: string;
    insights: ScreenAnalysis[];
  };
  journey: {
    tag: string;
    title: string;
    note?: string;
    bg: string;
    steps: JourneyStep[];
    branches?: JourneyBranch[];
  };
  strategy: {
    number: string;
    title: string;
    note?: string;
    pillars: StrategyPillar[];
  };
  featuresIntro: {
    number: string;
    title: string;
    subtitle: string;
    metrics?: CaseStudyMetric[];
  };
  features: FeatureSection[];
  designSystem: {
    number: string;
    title: string;
    note: string;
    colors: ColorSwatch[];
    font: {
      name: string;
      weights: string;
    };
    rhythm: {
      title: string;
      description: string;
    };
    tokensNote?: string;
  };
  results: {
    number: string;
    title: string;
    description: string;
    impactLabel: string;
    impactDesc: string;
    metrics?: CaseStudyMetric[];
    previewImages?: { image: string; label: string }[];
  };
  reflection: {
    number: string;
    title: string;
    description: string;
    edgeCases?: EdgeCaseItem[];
  };
  continueExploring: {
    slug: string;
    caseStudyLabel: string;
    title: string;
    tagline: string;
    image: string;
    bg: string;
  }[];
};
