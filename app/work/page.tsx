import type { Metadata } from "next";
import WorksPage from "@/components/works/WorksPage";
import JsonLd from "@/components/seo/JsonLd";
import { allCaseStudies, getProjectUrlSlug } from "@/data/case-studies";
import { SITE_URL } from "@/data/site";

export const metadata: Metadata = {
  title: "UI/UX & Product Design Case Studies",
  description:
    "Explore selected UI/UX and product design case studies by Saravana Kumar, a Design Technologist based in Tirunelveli, India.",
  alternates: { canonical: "/work" },
  openGraph: {
    title: "UI/UX & Product Design Case Studies | Saravana Kumar",
    description:
      "Explore selected mobile app, website, and digital product design case studies by Saravana Kumar.",
    url: "/work",
  },
  twitter: {
    title: "UI/UX & Product Design Case Studies | Saravana Kumar",
    description:
      "Explore selected mobile app, website, and digital product design case studies.",
  },
};

export default function WorkRoutePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/work#collection`,
        url: `${SITE_URL}/work`,
        name: "UI/UX and Product Design Case Studies",
        creator: { "@id": `${SITE_URL}/#person` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: allCaseStudies.map((study, index) => {
            const slug = getProjectUrlSlug(study.meta.slug);
            return {
              "@type": "ListItem",
              position: index + 1,
              name: study.meta.title,
              url: `${SITE_URL}/work/${slug}`,
            };
          }),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Work",
            item: `${SITE_URL}/work`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={structuredData} />
      <WorksPage />
    </>
  );
}
