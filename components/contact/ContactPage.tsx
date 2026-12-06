"use client";

import { useState, useRef } from "react";
import { ArrowRight, Check, Send } from "lucide-react";
import ScrollReveal from "@/components/common/ScrollReveal";

const CONTACTS = [
  {
    label: "Email",
    value: "gsaravanakumar1101@gmail.com",
    href: "mailto:gsaravanakumar1101@gmail.com",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/saravana-design",
    href: "https://www.linkedin.com/in/saravana-design/",
  },
  {
    label: "Behance",
    value: "behance.net/saravanan_design",
    href: "https://www.behance.net/saravanan_design",
  },
  {
    label: "Dribbble",
    value: "dribbble.com/saravanan_design",
    href: "https://dribbble.com/saravanan_design",
  },
];

const inputBase =
  "w-full text-[14px] font-normal leading-snug px-3.5 py-2.5 rounded-[7px] border border-black/12 dark:border-white/12 hover:border-black/25 dark:hover:border-white/25 bg-[var(--bg3)]/50 dark:bg-white/[0.03] focus:bg-transparent outline-none focus:border-[#0D99FF] focus:ring-[1.5px] focus:ring-[#0D99FF] transition-all text-[#121214] dark:text-[#f5f4f2] placeholder:text-[#85858b] dark:placeholder:text-[#71717a]";
const labelBase =
  "block text-[13px] font-semibold tracking-[-0.01em] mb-1.5 text-[#121214] dark:text-[#e4e4e7]";
const eyebrowBase =
  "text-[11px] font-semibold uppercase tracking-[0.12em] text-[#85858b] dark:text-[#a1a1aa]";

export default function ContactPage() {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("gsaravanakumar1101@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    const form = formRef.current;
    if (!form) return;
    const data = new FormData(form);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          email: data.get('email'),
          subject: data.get('subject'),
          message: data.get('message'),
        }),
      });
      if (res.ok) {
        setSubmitted(true);
        form.reset();
        setTimeout(() => setSubmitted(false), 5000);
      }
    } catch (err) {
      console.error('Failed to send:', err);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-full bg-[var(--bg)] text-[var(--ink)] py-10 px-4 w-full" id="contact">
      <div className="max-w-[1440px] mx-auto flex flex-col gap-14">

        {/* ── Frame 1: Header Frame ── */}
        <section className="group relative bg-[var(--bg2)] rounded-[6px] border border-black/10 dark:border-white/10 p-6 sm:p-10 md:p-12 transition-all duration-300 hover:ring-[1.5px] hover:ring-[#0D99FF] shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
          <span className="absolute left-0 bottom-[calc(100%+6px)] inline-flex items-center gap-1.5 text-[11px] font-medium text-[#85858b] dark:text-[#8f8e8b] group-hover:text-[#F24E1E] transition-colors select-none">
            <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 fill-none stroke-current" strokeWidth="1.5">
              <rect x="2.5" y="3.5" width="10" height="4" rx="1" />
              <rect x="2.5" y="9.5" width="6" height="4" rx="1" />
            </svg>
            Contact · Overview
          </span>

          <span className="absolute -top-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          <span className="absolute -top-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          <span className="absolute -bottom-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          <span className="absolute -bottom-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

          <ScrollReveal direction="up" delay={50}>
            <p className={`${eyebrowBase} mb-1.5`}>GET IN TOUCH</p>
            <h1 className="text-[clamp(36px,5.5vw,68px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#121214] dark:text-[#f5f4f2]">
              Let&apos;s build something <span className="text-[#F24E1E]">great.</span>
            </h1>
            <p className="text-[16px] sm:text-[18px] leading-[1.6] text-[#4b4b50] dark:text-[#c9c8c5] max-w-xl mt-3">
              Available for full-time product design and freelance opportunities. Open to discussing design systems, mobile apps, or web platforms.
            </p>
          </ScrollReveal>
        </section>

        {/* ── Frame 2 & Frame 3: Side-by-side Standalone Frames ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

          {/* Frame 2: Direct Channels */}
          <section className="group relative bg-[var(--bg2)] rounded-[6px] border border-black/10 dark:border-white/10 p-6 sm:p-8 transition-all duration-300 hover:ring-[1.5px] hover:ring-[#0D99FF] shadow-[0_1px_3px_rgba(0,0,0,0.04)] flex flex-col justify-between gap-6">
            <span className="absolute left-0 bottom-[calc(100%+6px)] inline-flex items-center gap-1.5 text-[11px] font-medium text-[#85858b] dark:text-[#8f8e8b] group-hover:text-[#F24E1E] transition-colors select-none">
              <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 fill-none stroke-current" strokeWidth="1.5">
                <rect x="2.5" y="3.5" width="10" height="4" rx="1" />
                <rect x="2.5" y="9.5" width="6" height="4" rx="1" />
              </svg>
              Channels · Direct &amp; Social
            </span>

            <span className="absolute -top-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            <span className="absolute -top-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            <span className="absolute -bottom-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            <span className="absolute -bottom-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

            <div className="flex flex-col gap-5">
              {/* Email direct card */}
              <div className="p-5 rounded-[6px] border border-black/10 dark:border-white/10 bg-[var(--bg3)] flex flex-col gap-2.5">
                <span className={eyebrowBase}>DIRECT EMAIL</span>
                <p className="text-[16px] font-bold tracking-[-0.01em] text-[#121214] dark:text-[#f5f4f2] break-all">
                  gsaravanakumar1101@gmail.com
                </p>
                <div className="flex items-center gap-3 pt-1">
                  <a
                    href="mailto:gsaravanakumar1101@gmail.com"
                    className="inline-flex h-11 w-[150px] items-center justify-center gap-2 bg-[#F24E1E] hover:bg-[#DC414D] text-white text-[12px] font-semibold px-4 rounded-[7px] transition-all duration-200 hover:-translate-y-0.5"
                  >
                    Send Email
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex h-11 w-[150px] items-center justify-center gap-1.5 border border-black/15 dark:border-white/15 hover:border-black/50 dark:hover:border-white/50 text-[#121214] dark:text-[#f5f4f2] text-[12px] font-semibold px-4 rounded-[7px] transition-all hover:bg-black/[0.03] dark:hover:bg-white/[0.05]"
                  >
                    {copied ? "Copied!" : "Copy address"}
                  </button>
                </div>
              </div>

              {/* Online links */}
              <div>
                <p className={`${eyebrowBase} mb-2`}>ONLINE PROFILES</p>
                <div className="flex flex-col">
                  {CONTACTS.map(({ label, value, href }) => (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noreferrer" : undefined}
                      className="group/profile flex items-center justify-between py-3 px-2 -mx-2 rounded-[6px] border-b border-black/10 dark:border-white/10 hover:bg-black/[0.025] dark:hover:bg-white/[0.04] transition-colors"
                    >
                      <span className="text-[14px] font-semibold text-[#121214] dark:text-[#f5f4f2] group-hover/profile:text-[#F24E1E] transition-colors">{label}</span>
                      <span className="text-[13px] font-medium text-[#686870] dark:text-[#a1a1aa] group-hover/profile:text-[#F24E1E] transition-colors">{value}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Status pill */}
            <div className="flex items-center gap-3 p-3.5 rounded-[6px] border border-black/10 dark:border-white/10">
              <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse flex-shrink-0" />
              <div>
                <p className="text-[13px] font-semibold text-[#121214] dark:text-[#f5f4f2]">Available for work</p>
                <p className="text-[12px] text-[#686870] dark:text-[#a1a1aa]">Full-time &amp; freelance · Remote / India</p>
              </div>
            </div>
          </section>

          {/* Frame 3: Message Composer */}
          <section className="group relative bg-[var(--bg2)] rounded-[6px] border border-black/10 dark:border-white/10 p-6 sm:p-8 transition-all duration-300 hover:ring-[1.5px] hover:ring-[#0D99FF] shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
            <span className="absolute left-0 bottom-[calc(100%+6px)] inline-flex items-center gap-1.5 text-[11px] font-medium text-[#85858b] dark:text-[#8f8e8b] group-hover:text-[#F24E1E] transition-colors select-none">
              <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 fill-none stroke-current" strokeWidth="1.5">
                <rect x="2.5" y="3.5" width="10" height="4" rx="1" />
                <rect x="2.5" y="9.5" width="6" height="4" rx="1" />
              </svg>
              Composer · Send a Message
            </span>

            <span className="absolute -top-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            <span className="absolute -top-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            <span className="absolute -bottom-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            <span className="absolute -bottom-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

            <div className="mb-5">
              <p className={`${eyebrowBase} mb-1`}>SEND A MESSAGE</p>
              <h2 className="text-[20px] font-bold tracking-[-0.02em] text-[#121214] dark:text-[#f5f4f2]">
                Start a conversation
              </h2>
            </div>

            <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className={labelBase}>Name</label>
                  <input id="contact-name" type="text" name="name" placeholder="Your name" required className={inputBase} />
                </div>
                <div>
                  <label htmlFor="contact-email" className={labelBase}>Email</label>
                  <input id="contact-email" type="email" name="email" placeholder="your@email.com" required className={inputBase} />
                </div>
              </div>
              <div>
                <label htmlFor="contact-subject" className={labelBase}>Subject</label>
                <input id="contact-subject" type="text" name="subject" placeholder="What's this about?" required className={inputBase} />
              </div>
              <div>
                <label htmlFor="contact-message" className={labelBase}>Message</label>
                <textarea
                  id="contact-message"
                  rows={5}
                  name="message"
                  placeholder="Tell me about your project or opportunity..."
                  required
                  className={`${inputBase} resize-none`}
                />
              </div>
              <button
                type="submit"
                disabled={sending}
                className="group inline-flex items-center justify-center gap-2 bg-[#F24E1E] hover:bg-[#DC414D] text-white text-[13px] font-semibold px-6 py-3 rounded-[7px] transition-all duration-200 hover:-translate-y-0.5 shadow-sm disabled:opacity-60 w-fit"
              >
                {sending ? (
                  <>Sending… <Send className="w-3.5 h-3.5 animate-pulse" /></>
                ) : submitted ? (
                  <>Message Sent! <Check className="w-3.5 h-3.5" /></>
                ) : (
                  <>Send Message <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" /></>
                )}
              </button>
              {submitted && (
                <p className="text-[13px] text-emerald-600 dark:text-emerald-400 font-medium">✓ Thanks for reaching out! I&apos;ll reply shortly.</p>
              )}
            </form>
          </section>

        </div>

      </div>
    </div>
  );
}
