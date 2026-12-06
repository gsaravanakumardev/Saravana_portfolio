import type { Metadata } from "next";
import ContactPage from "@/components/contact/ContactPage";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Saravana Kumar, a UI/UX and product designer in Tirunelveli, India, about full-time, freelance, and remote opportunities.",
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
  return <ContactPage />;
}
