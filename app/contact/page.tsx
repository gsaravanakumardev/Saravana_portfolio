import type { Metadata } from "next";
import ContactPage from "@/components/contact/ContactPage";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Saravana Kumar, a UI/UX and product designer and Design Technologist in Tirunelveli, India, about design opportunities.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Saravana Kumar | UI/UX & Product Designer",
    description:
      "Get in touch with Saravana Kumar about product design opportunities.",
    url: "/contact",
  },
  twitter: {
    title: "Contact Saravana Kumar | UI/UX & Product Designer",
    description:
      "Get in touch with Saravana Kumar about product design opportunities.",
  },
};

export default function ContactRoutePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        url: `${SITE_URL}/contact`,
        name: "Contact Saravana Kumar",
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
            name: "Contact",
            item: `${SITE_URL}/contact`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={structuredData} />
      <ContactPage />
    </>
  );
}
