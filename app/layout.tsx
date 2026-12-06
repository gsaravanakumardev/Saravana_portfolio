import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import PortfolioShell from "@/components/PortfolioShell";
import { SITE_NAME, SITE_URL } from "@/data/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Saravana Kumar | UI/UX & Product Designer in India",
    template: "%s | Saravana Kumar",
  },
  description:
    "Saravana Kumar is a UI/UX and product designer based in Tirunelveli, India, available to work remotely with teams in Bengaluru, Bangalore, Hyderabad, and across India.",
  keywords: [
    "UI/UX designer in Tirunelveli",
    "product designer in Tirunelveli",
    "UI/UX designer in India",
    "product designer in India",
    "UX designer in Tamil Nadu",
    "UI/UX design portfolio",
    "Saravana Kumar designer",
    "remote UI/UX designer Bengaluru",
    "remote UI/UX designer Bangalore",
    "remote product designer Hyderabad",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: SITE_NAME,
    title: "Saravana Kumar | UI/UX & Product Designer in India",
    description:
      "Explore the portfolio of Saravana Kumar, a UI/UX and product designer based in Tirunelveli and open to remote work with teams across India.",
    images: [
      {
        url: "/images/profile/homehero.png",
        alt: "Saravana Kumar, UI/UX and product designer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Saravana Kumar | UI/UX & Product Designer in India",
    description:
      "UI/UX and product designer based in Tirunelveli, India. Available for remote work with Bengaluru and Hyderabad teams.",
    images: ["/images/profile/homehero.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: SITE_NAME,
    alternateName: "Saravanakumar",
    url: SITE_URL,
    jobTitle: "UI/UX Designer and Product Designer",
    description:
      "UI/UX and product designer based in Tirunelveli, Tamil Nadu, India.",
    image: `${SITE_URL}/images/profile/Saravana%20Kumar.jpg`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Tirunelveli",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    sameAs: [
      "https://www.linkedin.com/in/saravana-design/",
      "https://www.behance.net/saravanan_design",
      "https://dribbble.com/saravanan_design",
    ],
    knowsAbout: [
      "UI/UX design",
      "Product design",
      "User experience design",
      "Interface design",
      "Mobile app design",
      "Web design",
      "Figma",
    ],
  };

  return (
    <html
      lang="en"
      className="h-full scroll-smooth antialiased"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("portfolio-theme");var d=t==="dark"||(!t&&window.matchMedia("(prefers-color-scheme: dark)").matches);if(d){document.documentElement.classList.add("dark");document.documentElement.setAttribute("data-theme","dark");}else{document.documentElement.classList.remove("dark");document.documentElement.setAttribute("data-theme","light");}}catch(e){}})();`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=K2D:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full bg-[var(--bg)] font-sans text-[var(--ink)] antialiased overflow-x-hidden selection:bg-[#F24E1E] selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema).replace(/</g, "\\u003c"),
          }}
        />
        <PortfolioShell>{children}</PortfolioShell>
        <Analytics />
      </body>
    </html>
  );
}
