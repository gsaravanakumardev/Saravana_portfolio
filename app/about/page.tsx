import type { Metadata } from "next";
import AboutPage from "@/components/about/AboutPage";

export const metadata: Metadata = {
  title: "UI/UX Designer",
  description:
    "Saravana Kumar is a UI/UX and product designer based in Tirunelveli, Tamil Nadu, India. Explore his experience and product design work.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Saravana Kumar | UI/UX & Product Designer",
    description:
      "Meet Saravana Kumar, a UI/UX and product designer based in Tirunelveli, India.",
    url: "/about",
  },
  twitter: {
    title: "About Saravana Kumar | UI/UX & Product Designer",
    description:
      "Meet Saravana Kumar, a UI/UX and product designer based in Tirunelveli, India.",
  },
};

export default function AboutRoutePage() {
  return <AboutPage />;
}
