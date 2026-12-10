import type { Metadata } from "next";
import AboutPage from "@/components/about/AboutPage";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_NAME, SITE_URL } from "@/data/site";

export const metadata: Metadata = {
  title: "UI/UX Designer in Tirunelveli",
  description:
    "Meet Saravana Kumar, a UI/UX and product designer and Design Technologist in Tirunelveli, India, with React.js skills.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "UI/UX Designer in Tirunelveli | About Saravana Kumar",
    description:
      "Meet Saravana Kumar, a UI/UX and product designer and Design Technologist in Tirunelveli, India, with React.js skills.",
    url: "/about",
  },
  twitter: {
    title: "UI/UX Designer in Tirunelveli | About Saravana Kumar",
    description:
      "Meet Saravana Kumar, a UI/UX and product designer and Design Technologist in Tirunelveli, India, with React.js skills.",
  },
};

export default function AboutRoutePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/about#profile`,
        url: `${SITE_URL}/about`,
        name: `About ${SITE_NAME} | UI/UX and Product Designer`,
        mainEntity: { "@id": `${SITE_URL}/#person` },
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
            name: "About",
            item: `${SITE_URL}/about`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={structuredData} />
      <AboutPage />
    </>
  );
}
