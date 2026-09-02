"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { SiBehance, SiGithub, SiDribbble } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";

export function Footer() {
  const [sent, setSent] = useState(false);

  const handleSayHi = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const reachId = formData.get("reachId") as string;
    const message = formData.get("message") as string;

    try {
      const res = await fetch("/api/sayhi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reachId, message }),
      });

      if (res.ok) {
        setSent(true);
        e.currentTarget.reset();
        setTimeout(() => setSent(false), 3000);
      }
    } catch (error) {
      console.error("Failed to send message:", error);
    }
  };

  return (
    <footer className="w-full bg-background/30 backdrop-blur-md py-12 border-t border-border/50">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="font-serif text-3xl text-foreground mb-3" style={{ fontWeight: 400 }}>
          Let's connect!
        </h2>
        <p className="text-muted-foreground mb-8 text-sm font-light max-w-sm mx-auto leading-relaxed">
          Feel free to get in touch for collaborations or to just say hi!
        </p>

        <form onSubmit={handleSayHi} className="flex flex-col max-w-md mx-auto gap-3 mb-8">
          <input
            type="text"
            name="reachId"
            placeholder="Your email, phone, LinkedIn, or Instagram..."
            required
            className="w-full px-4 py-3 bg-background border border-border rounded-md text-foreground text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
          />
          <div className="flex items-stretch shadow-sm rounded-md">
            <input
              type="text"
              name="message"
              placeholder="Say Hi..."
              required
              className="flex-1 px-4 py-3 bg-background border border-r-0 border-border rounded-l-md text-foreground text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all z-10"
            />
            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground text-sm font-medium border border-primary rounded-r-md hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              {sent ? "Sent!" : "Send"} <Send size={15} />
            </button>
          </div>
        </form>

        <div className="flex items-center justify-center gap-2 mt-1">
          <a href="https://github.com/gsaravanakumardev" target="_blank" rel="noreferrer"
            className="p-2.5 border border-border text-foreground hover:text-primary hover:border-primary transition-all" aria-label="GitHub">
            <SiGithub size={17} />
          </a>
          <a href="https://www.linkedin.com/in/saravana-design/" target="_blank" rel="noreferrer"
            className="p-2.5 border border-border text-foreground hover:text-primary hover:border-primary transition-all" aria-label="LinkedIn">
            <FaLinkedin size={17} />
          </a>
          <a href="https://www.behance.net/saravanan_design" target="_blank" rel="noreferrer"
            className="p-2.5 border border-border text-foreground hover:text-primary hover:border-primary transition-all" aria-label="Behance">
            <SiBehance size={17} />
          </a>
          <a href="https://dribbble.com/saravananakumar" target="_blank" rel="noreferrer"
            className="p-2.5 border border-border text-foreground hover:text-primary hover:border-primary transition-all" aria-label="Dribbble">
            <SiDribbble size={17} />
          </a>
        </div>

        <p className="mt-14 text-xs text-muted-foreground tracking-wide">
          © {new Date().getFullYear()} Saravanan. Designed with care.
        </p>
      </div>
    </footer>
  );
}