"use client";

import { ExternalLink } from "lucide-react";
import ScrollReveal from "@/components/common/ScrollReveal";

const skillCategories = [
  {
    title: "Core UX Skills",
    skills: ["User Experience Design", "User-Centered Design", "User Research", "User Interviews", "Usability Testing", "Information Architecture"],
  },
  {
    title: "Design & Prototyping",
    skills: ["User Flows", "Wireframing", "Prototyping", "Interaction Design", "Visual Design", "Design Systems"],
  },
  {
    title: "Methods & Tools",
    skills: ["Accessibility (WCAG)", "Design Thinking", "Responsive Design", "Figma", "FigJam"],
  },
  {
    title: "Frontend Development",
    skills: ["React.js"],
  },
];

const certifications = [
  {
    provider: "Coursera",
    title: "Foundations of User Experience (UX) Design",
    href: "https://coursera.org/share/b9f2bde9f4a5fca1480caa6a85b76523",
  },
  {
    provider: "Coursera",
    title: "Introduction to Back-End Development",
    href: "https://coursera.org/share/1d525976a8ce1296e3876c15a54dc35a",
  },
  {
    provider: "Scribbles School of Design",
    title: "UI/UX Design and Web Development",
    href: "https://drive.google.com/file/d/1Jv3yIOCJXV-ghzX8XvR80CRJ4jjDbn8z/view?usp=drive_link",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-full bg-[var(--bg)] text-[var(--ink)] py-10 px-4 w-full">
      <div className="max-w-[1440px] mx-auto flex flex-col gap-14">

        {/* ── Frame 1: About Intro Frame ── */}
        <section className="group relative bg-[var(--bg2)] rounded-[6px] border border-black/10 dark:border-white/10 p-6 sm:p-10 md:p-12 transition-all duration-300 hover:ring-[1.5px] hover:ring-[#0D99FF] shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
          <span className="absolute left-0 bottom-[calc(100%+6px)] inline-flex items-center gap-1.5 text-[11px] font-medium text-[#85858b] dark:text-[#8f8e8b] group-hover:text-[#F24E1E] transition-colors select-none">
            <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 fill-none stroke-current" strokeWidth="1.5">
              <rect x="2.5" y="3.5" width="10" height="4" rx="1" />
              <rect x="2.5" y="9.5" width="6" height="4" rx="1" />
            </svg>
            About · Journey &amp; Philosophy
          </span>

          <span className="absolute -top-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          <span className="absolute -top-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          <span className="absolute -bottom-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          <span className="absolute -bottom-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

          <ScrollReveal direction="up" delay={50}>
            <div className="flex flex-col gap-3 max-w-3xl">
              <p className="text-[11px] font-mono uppercase tracking-widest text-[#85858b] dark:text-[#8f8e8b]">ABOUT ME</p>
              <h1 className="text-[clamp(36px,5.5vw,68px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#121214] dark:text-[#f5f4f2]">
                Saravana Kumar
              </h1>
              <p className="text-[17px] sm:text-[20px] leading-[1.5] text-[#4b4b50] dark:text-[#c9c8c5]">
                UI/UX and product designer and Design Technologist based in Tirunelveli, Tamil Nadu, India. My software development background and React.js skills help me connect user needs with practical implementation.
              </p>
              <p className="text-[17px] sm:text-[20px] leading-[1.5] text-[#4b4b50] dark:text-[#c9c8c5] italic">
                &ldquo;Design is not just what it looks like and feels like. Design is how it works.&rdquo;
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 pt-8 mt-8 border-t border-black/10 dark:border-white/10">
            <div className="flex flex-col gap-3">
              <h3 className="text-[18px] font-bold text-[#121214] dark:text-[#f5f4f2]">The journey to design</h3>
              <div className="text-[15px] leading-[1.65] text-[#4b4b50] dark:text-[#c9c8c5] space-y-3">
                <p>My journey into UI/UX design was driven by a deep curiosity about how people interact with technology. Being self-taught has allowed me to explore the field with a beginner&apos;s mind, questioning assumptions and learning through hands-on practice.</p>
                <p>I&apos;ve spent countless hours in Figma, transforming complex problems into intuitive, beautiful interfaces. For me, design is about bridging the gap between human needs and digital solutions.</p>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <h3 className="text-[18px] font-bold text-[#121214] dark:text-[#f5f4f2]">Empathy first, pixels second</h3>
              <div className="text-[15px] leading-[1.65] text-[#4b4b50] dark:text-[#c9c8c5] space-y-3">
                <p>I believe that great design starts with understanding the user. User research isn&apos;t just a step in the process; it&apos;s the foundation of every decision I make.</p>
                <p>I focus on creating clean, functional, and accessible designs that solve real problems. Aesthetics matter, but they must serve usability. A beautiful interface that confuses the user is a failed design.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Frame 2: Experience Frame 1 (DesignPettai) ── */}
        <section className="group relative bg-[var(--bg2)] rounded-[6px] border border-black/10 dark:border-white/10 p-6 sm:p-10 transition-all duration-300 hover:ring-[1.5px] hover:ring-[#0D99FF] shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
          <span className="absolute left-0 bottom-[calc(100%+6px)] inline-flex items-center gap-1.5 text-[11px] font-medium text-[#85858b] dark:text-[#8f8e8b] group-hover:text-[#F24E1E] transition-colors select-none">
            <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 fill-none stroke-current" strokeWidth="1.5">
              <rect x="2.5" y="3.5" width="10" height="4" rx="1" />
              <rect x="2.5" y="9.5" width="6" height="4" rx="1" />
            </svg>
            Role · Design Technologist @ DesignPettai
          </span>

          <span className="absolute -top-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          <span className="absolute -top-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          <span className="absolute -bottom-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          <span className="absolute -bottom-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3 pb-3 border-b border-black/10 dark:border-white/10">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#F24E1E]">DesignPettai</span>
              <h3 className="text-[20px] font-bold text-[#121214] dark:text-[#f5f4f2]">Design Technologist</h3>
            </div>
            <span className="text-[12px] font-mono text-[#85858b] dark:text-[#8f8e8b] bg-[var(--bg3)] px-3 py-1 rounded-[4px] border border-black/5">Oct 2024 – Present</span>
          </div>
          <ul className="text-[14px] text-[#4b4b50] dark:text-[#c9c8c5] leading-[1.7] list-disc list-outside ml-4 space-y-2">
            <li>Designed intuitive web and mobile interfaces using Figma, applying user-centered design principles to improve usability and task completion.</li>
            <li>Conducted user research and user interviews to understand user needs, pain points, behaviors, and expectations.</li>
            <li>Created user flows, information architecture, wireframes, high-fidelity mockups, and interactive prototypes to communicate and validate design solutions.</li>
            <li>Facilitated usability testing sessions, gathered user feedback, and iterated designs based on usability findings and stakeholder input.</li>
            <li>Collaborated closely with developers, product teams, and stakeholders to ensure design feasibility and accurate implementation.</li>
          </ul>
        </section>

        {/* ── Frame 3: Experience Frame 2 (Gove.co) ── */}
        <section className="group relative bg-[var(--bg2)] rounded-[6px] border border-black/10 dark:border-white/10 p-6 sm:p-10 transition-all duration-300 hover:ring-[1.5px] hover:ring-[#0D99FF] shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
          <span className="absolute left-0 bottom-[calc(100%+6px)] inline-flex items-center gap-1.5 text-[11px] font-medium text-[#85858b] dark:text-[#8f8e8b] group-hover:text-[#F24E1E] transition-colors select-none">
            <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 fill-none stroke-current" strokeWidth="1.5">
              <rect x="2.5" y="3.5" width="10" height="4" rx="1" />
              <rect x="2.5" y="9.5" width="6" height="4" rx="1" />
            </svg>
            Role · Software Developer @ Gove.co
          </span>

          <span className="absolute -top-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          <span className="absolute -top-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          <span className="absolute -bottom-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          <span className="absolute -bottom-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3 pb-3 border-b border-black/10 dark:border-white/10">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#F24E1E]">Gove.co</span>
              <h3 className="text-[20px] font-bold text-[#121214] dark:text-[#f5f4f2]">Software Developer</h3>
            </div>
            <span className="text-[12px] font-mono text-[#85858b] dark:text-[#8f8e8b] bg-[var(--bg3)] px-3 py-1 rounded-[4px] border border-black/5">Jun 2023 – Jun 2024</span>
          </div>
          <ul className="text-[14px] text-[#4b4b50] dark:text-[#c9c8c5] leading-[1.7] list-disc list-outside ml-4 space-y-2">
            <li>Collaborated with clients and stakeholders to understand business requirements and translate them into effective digital solutions.</li>
            <li>Worked closely with cross-functional teams to support user-focused application development and improve overall product usability.</li>
            <li>Contributed to application development, testing, debugging, and optimization to improve system performance and reliability.</li>
            <li>Collaborated with development teams to deliver scalable solutions aligned with business and user requirements.</li>
          </ul>
        </section>

        {/* ── Frame 4: Skills Frame ── */}
        <section className="group relative bg-[var(--bg2)] rounded-[6px] border border-black/10 dark:border-white/10 p-6 sm:p-10 transition-all duration-300 hover:ring-[1.5px] hover:ring-[#0D99FF] shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
          <span className="absolute left-0 bottom-[calc(100%+6px)] inline-flex items-center gap-1.5 text-[11px] font-medium text-[#85858b] dark:text-[#8f8e8b] group-hover:text-[#F24E1E] transition-colors select-none">
            <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 fill-none stroke-current" strokeWidth="1.5">
              <rect x="2.5" y="3.5" width="10" height="4" rx="1" />
              <rect x="2.5" y="9.5" width="6" height="4" rx="1" />
            </svg>
            Skills &amp; Methodologies
          </span>

          <span className="absolute -top-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          <span className="absolute -top-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          <span className="absolute -bottom-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          <span className="absolute -bottom-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

          <h2 className="text-[24px] font-bold tracking-[-0.02em] text-[#121214] dark:text-[#f5f4f2] mb-6">
            Skills &amp; Expertise
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {skillCategories.map((cat) => (
              <div key={cat.title} className="flex flex-col gap-3">
                <h3 className="text-[13px] font-semibold uppercase tracking-wider text-[#121214] dark:text-[#f5f4f2]">
                  {cat.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-[12px] font-medium px-3.5 py-1.5 rounded-[7px] border border-black/10 dark:border-white/10 text-[#4b4b50] dark:text-[#c9c8c5] hover:border-[#F24E1E] hover:text-[#F24E1E] transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Frame 5: Certifications Frame ── */}
        <section className="group relative bg-[var(--bg2)] rounded-[6px] border border-black/10 dark:border-white/10 p-6 sm:p-10 transition-all duration-300 hover:ring-[1.5px] hover:ring-[#0D99FF] shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
          <span className="absolute left-0 bottom-[calc(100%+6px)] inline-flex items-center gap-1.5 text-[11px] font-medium text-[#85858b] dark:text-[#8f8e8b] group-hover:text-[#F24E1E] transition-colors select-none">
            <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 fill-none stroke-current" strokeWidth="1.5">
              <rect x="2.5" y="3.5" width="10" height="4" rx="1" />
              <rect x="2.5" y="9.5" width="6" height="4" rx="1" />
            </svg>
            Continuous Learning · Certifications
          </span>

          <span className="absolute -top-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          <span className="absolute -top-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          <span className="absolute -bottom-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          <span className="absolute -bottom-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

          <h3 className="text-[24px] font-bold tracking-[-0.02em] text-[#121214] dark:text-[#f5f4f2] mb-6">
            Courses &amp; Certifications
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {certifications.map((cert) => (
              <a
                key={cert.title}
                href={cert.href}
                target="_blank"
                rel="noreferrer"
                className="flex flex-col justify-between gap-4 p-5 rounded-[6px] border border-black/10 dark:border-white/10 hover:border-[#0D99FF] hover:ring-[1.5px] hover:ring-[#0D99FF] transition-all group"
              >
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#F24E1E] block mb-1">
                    {cert.provider}
                  </span>
                  <h4 className="text-[14px] font-semibold text-[#121214] dark:text-[#f5f4f2] leading-snug">
                    {cert.title}
                  </h4>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#85858b] dark:text-[#8f8e8b] group-hover:text-[#F24E1E] transition-colors">
                  View certificate <ExternalLink className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
