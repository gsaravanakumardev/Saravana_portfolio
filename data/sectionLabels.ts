/**
 * Shared section label constants used across all case study data files.
 * Synchronized 1-to-1 with each section's outer Figma Frame number.
 */

export const S = {
  OVERVIEW: "03 / PROJECT OVERVIEW",
  PROBLEM: "04 / THE PROBLEM",
  RESEARCH: "05 / RESEARCH & INSIGHTS",
  STRATEGY: "06 / DESIGN STRATEGY",
  FEATURES: "07 / FINAL UI & KEY FEATURES",
  DESIGN_SYSTEM: "08 / DESIGN SYSTEM",
  RESULTS: "09 / RESULTS",
  REFLECTION: "10 / REFLECTION",

  // Research insight sub-labels (reused across all case studies)
  INSIGHT_1: "01 / INSIGHT",
  INSIGHT_2: "02 / INSIGHT",
  INSIGHT_3: "03 / INSIGHT",

  // Strategy pillar prefixes
  PILLAR_1: "01 —",
  PILLAR_2: "02 —",
  PILLAR_3: "03 —",

  // Journey step numbers
  STEP_1: "01",
  STEP_2: "02",
  STEP_3: "03",
  STEP_4: "04",
  STEP_5: "05",

  /**
   * Generates a feature sub-section label matching Frame 07.
   * e.g. featureSubLabel(0) → "07.1"
   */
  featureSubLabel: (featureIndex: number, parentSection = 7): string => {
    const parent = String(parentSection).padStart(2, "0");
    return `${parent}.${featureIndex + 1}`;
  },
} as const;
