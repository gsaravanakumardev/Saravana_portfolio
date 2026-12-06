export * from "./case-study";

export type Project = {
  slug: string;
  number: string;
  name: string;
  label: string; // e.g. "Mobile app", "Responsive web"
  device?: string; // shown above card, right
  category: string; // e.g. "CIVIC TECH", "E-COMMERCE"
  year: string; // e.g. "YEAR · 2026"
  meta?: string; // shown under title
  tagline: string;
  bg: string; // card background
  image: string; // path relative to /public
  tool: string; // e.g. "Figma"
  featured?: boolean; // wide card
};

export type NavItem = {
  label: "Home" | "Work" | "About" | "Contact";
  href: string;
};

export type SidebarLink = {
  label: string;
  href: string;
  icon: string;
};
