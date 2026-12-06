import type { Metadata } from "next";
import WorksPage from "@/components/works/WorksPage";

export const metadata: Metadata = {
  title: "Product Design Work",
  description:
    "Explore UI/UX and product design case studies by Saravana Kumar, a product designer in Tirunelveli, India.",
  alternates: { canonical: "/work" },
  openGraph: {
    title: "UI/UX & Product Design Work | Saravana Kumar",
    description:
      "Explore selected mobile app, website, and digital product design case studies by Saravana Kumar.",
    url: "/work",
  },
  twitter: {
    title: "UI/UX & Product Design Work | Saravana Kumar",
    description:
      "Explore selected mobile app, website, and digital product design case studies.",
  },
};

export default function WorkRoutePage() {
  return <WorksPage />;
}
