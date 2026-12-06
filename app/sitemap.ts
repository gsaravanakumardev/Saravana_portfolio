import type { MetadataRoute } from "next";
import { allCaseStudies, getProjectUrlSlug } from "@/data/case-studies";
import { SITE_URL } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/about", "/contact", "/work"];
  const projectRoutes = allCaseStudies.map(
    (study) => `/work/${getProjectUrlSlug(study.meta.slug)}`,
  );

  return [...staticRoutes, ...projectRoutes].map((route) => ({
    url: `${SITE_URL}${route}`,
  }));
}
