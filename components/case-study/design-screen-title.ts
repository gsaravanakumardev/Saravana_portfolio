export function cleanDesignScreenTitle(label: string): string {
  return label
    .replace(/\b(?:step|screen)\s*\d+\b/gi, "")
    .replace(/\b\d+(?:\.\d+)?\b/g, "")
    .replace(/\s*[·•|]\s*/g, " · ")
    .replace(/\s+/g, " ")
    .trim();
}
