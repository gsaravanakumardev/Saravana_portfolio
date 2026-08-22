import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Analytics } from "@vercel/analytics/react";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--app-font-sans",
});

const eulogyDemo = localFont({
  src: [
    { path: "../fonts/eulogy-demo.thin.ttf", weight: "100", style: "normal" },
    { path: "../fonts/eulogy-demo.extra-light.ttf", weight: "200", style: "normal" },
    { path: "../fonts/eulogy-demo.light.ttf", weight: "300", style: "normal" },
    { path: "../fonts/eulogy-demo.regular.ttf", weight: "400", style: "normal" },
    { path: "../fonts/eulogy-demo.medium.ttf", weight: "500", style: "normal" },
    { path: "../fonts/eulogy-demo.semi-bold.ttf", weight: "600", style: "normal" },
    { path: "../fonts/eulogy-demo.bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--app-font-serif",
});

export const metadata: Metadata = {
  title: "Saravanan Portfolio",
  description: "UI/UX Designer Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${montserrat.variable} ${eulogyDemo.variable} font-sans antialiased bg-background text-foreground`}
      >
        <Providers>
          <div className="min-h-[100dvh] flex flex-col relative">
            <Navbar />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}
