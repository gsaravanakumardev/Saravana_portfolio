import type { Metadata } from "next";
import { Inter, K2D, Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import PortfolioShell from "@/components/PortfolioShell";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_NAME, SITE_URL } from "@/data/site";
import "./globals.css";

const k2d = K2D({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-k2d",
});
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  preload: false,
  variable: "--font-inter",
});
const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  preload: false,
  variable: "--font-plus-jakarta-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Saravana Kumar | UI/UX Designer in Tirunelveli, India",
    template: "%s | Saravana Kumar",
  },
  description:
    "Saravana Kumar is a UI/UX and product designer in Tirunelveli, India, open to remote roles with teams in Bengaluru, Hyderabad, and across India.",
  keywords: [
    "UI/UX designer",
    "product designer",
    "Design Technologist",
    "Tirunelveli",
    "Tamil Nadu",
    "India",
    "React.js",
    "UI/UX design portfolio",
    "Saravana Kumar designer",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: SITE_NAME,
    title: "Saravana Kumar | UI/UX Designer in Tirunelveli, India",
    description:
      "Explore the portfolio of Saravana Kumar, a UI/UX and product designer based in Tirunelveli, India, open to remote roles with teams in Bengaluru and Hyderabad.",
    images: [
      {
        url: "/images/profile/homehero.png",
        alt: "Saravana Kumar, UI/UX and product designer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Saravana Kumar | UI/UX Designer in Tirunelveli, India",
    description:
      "UI/UX and product designer based in Tirunelveli, India. Open to remote roles with teams in Bengaluru, Hyderabad, and across India.",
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
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: SITE_NAME,
        alternateName: "Saravanakumar",
        url: SITE_URL,
        jobTitle: "UI/UX Designer, Product Designer, and Design Technologist",
        description:
          "UI/UX and product designer and Design Technologist based in Tirunelveli, Tamil Nadu, India, with a software development background and React.js skills.",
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
          "React.js",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: `${SITE_NAME} Portfolio`,
        publisher: { "@id": `${SITE_URL}/#person` },
        inLanguage: "en-IN",
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${k2d.variable} ${inter.variable} ${plusJakartaSans.variable} h-full scroll-smooth antialiased`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("portfolio-theme");var d=t==="dark"||(!t&&window.matchMedia("(prefers-color-scheme: dark)").matches);if(d){document.documentElement.classList.add("dark");document.documentElement.setAttribute("data-theme","dark");}else{document.documentElement.classList.remove("dark");document.documentElement.setAttribute("data-theme","light");}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-full bg-[var(--bg)] font-sans text-[var(--ink)] antialiased overflow-x-hidden selection:bg-[#F24E1E] selection:text-white">
        <JsonLd data={structuredData} />
        <PortfolioShell>{children}</PortfolioShell>
        <Analytics />
      </body>
    </html>
  );
}
