"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { projects, Project } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { ArrowLeft, ExternalLink, LayoutTemplate, CheckCircle2, Zap, Target, ArrowRight } from "lucide-react";
import { SiBehance } from "react-icons/si";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.06, duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function CaseStudy() {
  const params = useParams<{ id: string }>();
  const id = params?.id;
  const [project, setProject] = useState<Project | null>(null);
  const [moreProjects, setMoreProjects] = useState<Project[]>([]);

  useEffect(() => {
    const found = projects.find((p) => p.id === id);
    if (found) {
      setProject(found);
      window.scrollTo(0, 0);
      // Pick 2 other projects
      const others = projects.filter((p) => p.id !== id).slice(0, 2);
      setMoreProjects(others);
    }
  }, [id]);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-serif mb-4">Case study not found</h1>
          <Link href="/portfolio" className="text-primary hover:underline">
            Back to Portfolio
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background">

      {/* ══════════════════════════════════════════
          DESKTOP — Bento Grid
      ══════════════════════════════════════════ */}
      <div className="hidden lg:block px-6 py-10 max-w-7xl mx-auto">
        <div
          className="grid grid-cols-12 gap-4"
          style={{ gridTemplateRows: "520px minmax(300px, auto) minmax(300px, auto) minmax(150px, auto)" }}
        >

          {/* A — Project Hero */}
          <motion.div
            custom={0} initial="hidden" animate="show" variants={fadeUp}
            className="col-span-4 row-span-1 rounded-2xl bg-card border border-border flex flex-col p-7 min-h-0 overflow-hidden "
            style={{ borderTop: `3px solid ${project.primaryColor}` }}
          >
            {/* <Link
              href="/portfolio"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors mb-6 w-fit"
            >
              <ArrowLeft size={14} /> Back to Portfolio
            </Link> */}

            <div className="flex flex-wrap gap-1.5 mb-4">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] font-bold tracking-widest uppercase py-1 px-2.5 rounded-full border border-border text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1
              className="font-serif leading-[1.1] mb-3 text-foreground"
              style={{ fontWeight: 400, fontSize: "clamp(1.75rem, 2.4vw, 2.5rem)" }}
            >
              {project.title}
            </h1>
            <p className="text-sm text-muted-foreground font-light leading-relaxed mb-6">
              {project.description}
            </p>

            <div className="grid grid-cols-2 gap-x-4 gap-y-4 border-t border-border pt-5 mt-auto">
              {[
                { label: "Role", value: project.role },
                { label: "Category", value: project.category },
                { label: "Client", value: project.client },
                { label: "Year", value: project.year },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p className="text-[10px] font-bold tracking-widest text-muted-foreground uppercase mb-1">{label}</p>
                  <p className="text-sm font-medium text-foreground leading-tight">{value}</p>
                </div>
              ))}
            </div>

            <div className="flex gap-2 mt-5">
              {project.prototypeUrl && (
                <a
                  href={project.prototypeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 bg-foreground text-background text-xs font-semibold px-3.5 py-2.5 rounded-full hover:opacity-80 transition-opacity"
                >
                  <ExternalLink size={12} /> Prototype
                </a>
              )}
              {project.behanceUrl && (
                <a
                  href={project.behanceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 border border-border text-foreground text-xs font-semibold px-3.5 py-2.5 rounded-full hover:border-primary hover:text-primary transition-colors"
                >
                  <SiBehance size={13} /> Behance
                </a>
              )}
            </div>
          </motion.div>

          {/* B — Mock Image */}
          <motion.div
            custom={1} initial="hidden" animate="show" variants={fadeUp}
            className="col-span-8 row-span-1 rounded-2xl border border-border overflow-hidden flex items-center justify-center relative "
            style={{ backgroundColor: project.secondaryColor }}
          >
            {project.mockImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={project.mockImage}
                alt={project.title}
                className="w-full h-full object-contain p-6"
              />
            ) : (
              <>
                <div className="w-1/2 h-1/2 absolute blur-[120px] opacity-30" style={{ backgroundColor: project.primaryColor }} />
                <LayoutTemplate size={64} className="text-white/20 relative z-10" />
              </>
            )}
            <div className="absolute bottom-0 left-0 right-0 h-1 z-10" style={{ backgroundColor: project.primaryColor }} />
          </motion.div>

          {/* C & D — Overview & Problem */}
          <motion.div
            custom={2} initial="hidden" animate="show" variants={fadeUp}
            className="col-span-6 row-span-1 rounded-2xl bg-card border border-border flex flex-col p-6 min-h-0  space-y-6"
          >
            {/* Overview */}
            <div>
              <p className="text-[10px] font-bold tracking-widest text-muted-foreground uppercase mb-3">Overview</p>
              <p className="text-sm text-foreground/80 font-light leading-relaxed">
                {project.overview}
              </p>
            </div>

            {/* Problem */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span
                  className="inline-flex items-center justify-center w-7 h-7 rounded-lg flex-shrink-0"
                  style={{ backgroundColor: project.primaryColor + "1A" }}
                >
                  <Target size={13} style={{ color: project.primaryColor }} />
                </span>
                <p className="text-[10px] font-bold tracking-widest text-muted-foreground uppercase">The Problem</p>
              </div>
              <div className="border-l-2 pl-4" style={{ borderColor: project.primaryColor }}>
                <p className="text-sm text-foreground font-medium leading-relaxed">{project.problem}</p>
              </div>
            </div>
          </motion.div>

          {/* E — Goals */}
          <motion.div
            custom={4} initial="hidden" animate="show" variants={fadeUp}
            className="col-span-6 row-span-1 rounded-2xl bg-card border border-border flex flex-col p-6 min-h-0 overflow-hidden "
          >
            <div className="flex items-center gap-2 mb-4">
              <span
                className="inline-flex items-center justify-center w-7 h-7 rounded-lg flex-shrink-0"
                style={{ backgroundColor: project.primaryColor + "1A" }}
              >
                <CheckCircle2 size={13} style={{ color: project.primaryColor }} />
              </span>
              <p className="text-[10px] font-bold tracking-widest text-muted-foreground uppercase">Goals</p>
            </div>

            <ul className="flex-1 space-y-1.5">
              {project.goals.map((goal, i) => (
                <li
                  key={i}
                  className="group flex items-start gap-2.5 px-2 py-1.5 rounded-lg transition-colors"
                  style={{ backgroundColor: "transparent" }}
                  onMouseEnter={e => (e.currentTarget.style.backgroundColor = project.primaryColor + "0D")}
                  onMouseLeave={e => (e.currentTarget.style.backgroundColor = "transparent")}
                >
                  <span
                    className="flex-shrink-0 w-5 h-5 rounded-md text-[12px]  flex items-center justify-center mt-0.5"
                    style={{ backgroundColor: project.primaryColor + "1A", color: project.primaryColor }}
                  >
                    {i + 1}
                  </span>
                  <span className="text-[13px] text-foreground/75 font-normal leading-snug flex-1">{goal}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* F — Features */}
          <motion.div
            custom={5} initial="hidden" animate="show" variants={fadeUp}
            className="col-span-6 row-span-1 rounded-2xl bg-card border border-border flex flex-col p-6 min-h-0 overflow-hidden "
          >
            <div className="flex items-center gap-2 mb-4">
              <span
                className="inline-flex items-center justify-center w-7 h-7 rounded-lg flex-shrink-0"
                style={{ backgroundColor: project.primaryColor + "1A" }}
              >
                <Zap size={13} style={{ color: project.primaryColor }} />
              </span>
              <p className="text-[10px] font-bold tracking-widest text-muted-foreground uppercase">Key Features</p>
            </div>

            <div className="flex-1 space-y-1.5">
              {project.features.map((feature, i) => (
                <div
                  key={i}
                  className="group flex items-start gap-2.5 px-3 py-2 rounded-lg border border-transparent transition-all"
                  style={{ borderLeftColor: project.primaryColor + "55", borderLeftWidth: "2px" }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLDivElement).style.backgroundColor = project.primaryColor + "0D";
                    (e.currentTarget as HTMLDivElement).style.borderLeftColor = project.primaryColor;
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLDivElement).style.backgroundColor = "transparent";
                    (e.currentTarget as HTMLDivElement).style.borderLeftColor = project.primaryColor + "55";
                  }}
                >
                  <span
                    className="flex-shrink-0 w-1.5 h-1.5 rounded-full mt-1.5"
                    style={{ backgroundColor: project.primaryColor }}
                  />
                  <span className="text-[13px] text-foreground/80 font-normal leading-snug flex-1">{feature}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* G — Outcome + Process */}
          <motion.div
            custom={6} initial="hidden" animate="show" variants={fadeUp}
            className="col-span-6 row-span-1 rounded-2xl flex flex-col p-6 min-h-0 overflow-hidden "
            style={{ backgroundColor: project.primaryColor }}
          >
            <p className="text-[10px] font-bold tracking-widest uppercase mb-3" style={{ color: "rgba(255,255,255,0.65)" }}>
              Outcome
            </p>
            <p className="text-sm font-medium leading-relaxed text-white flex-1">
              {project.outcome}
            </p>
            <div className="mt-4 pt-4 border-t border-white/20 flex-shrink-0">
              <p className="text-[10px] font-bold tracking-widest uppercase mb-2" style={{ color: "rgba(255,255,255,0.5)" }}>
                Process
              </p>
              <div className="flex flex-wrap gap-1.5">
                {project.process.map((step, i) => (
                  <span key={i} className="text-[10px] font-semibold px-2.5 py-1 rounded-full border border-white/30 text-white/85">
                    {step.title}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* H — What I Learned */}
          <motion.div
            custom={7} initial="hidden" animate="show" variants={fadeUp}
            className="col-span-12 row-span-1 rounded-2xl bg-card border border-border p-6"
          >
            <p className="text-[10px] font-bold tracking-widest text-muted-foreground uppercase mb-6">What I Learned</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {(project.learnings || [
                "Always test with real users early in the design process to validate core assumptions.",
                "Maintaining a consistent design system significantly speeds up development handoff.",
                "Balancing aesthetic appeal with practical usability is key for complex interfaces."
              ]).slice(0, 3).map((learning, i) => (
                <div key={i} className="flex flex-col gap-2">
                  <span
                    className="text-2xl font-serif opacity-40"
                    style={{ color: project.primaryColor }}
                  >
                    0{i + 1}
                  </span>
                  <p className="text-sm text-foreground/80 leading-relaxed">{learning}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* ══════════════════════════════════════════
          MOBILE — Stacked Cards
      ══════════════════════════════════════════ */}
      <div className="lg:hidden px-4 pt-6 pb-10 space-y-3">
        <Link href="/portfolio" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft size={14} /> Back to Portfolio
        </Link>

        {/* Hero */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
          className="bg-card border border-border p-5 rounded-2xl" style={{ borderTop: `3px solid ${project.primaryColor}` }}>
          <div className="flex flex-wrap gap-1.5 mb-3">
            {project.tags.map((tag) => (
              <span key={tag} className="text-[10px] font-bold tracking-widest uppercase py-0.5 px-2 rounded-full border border-border text-muted-foreground">{tag}</span>
            ))}
          </div>
          <h1 className="text-3xl font-serif text-foreground mb-2" style={{ fontWeight: 400 }}>{project.title}</h1>
          <p className="text-sm text-muted-foreground font-light leading-relaxed mb-4">{project.description}</p>
          <div className="grid grid-cols-2 gap-x-4 gap-y-3 border-t border-border pt-4 mb-4">
            {[{ label: "Role", value: project.role }, { label: "Category", value: project.category }, { label: "Client", value: project.client }, { label: "Year", value: project.year }].map(({ label, value }) => (
              <div key={label}>
                <p className="text-[10px] font-bold tracking-widest text-muted-foreground uppercase mb-0.5">{label}</p>
                <p className="text-xs font-medium text-foreground leading-tight">{value}</p>
              </div>
            ))}
          </div>
          <div className="flex gap-2 flex-wrap">
            {project.prototypeUrl && (
              <a href={project.prototypeUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 bg-foreground text-background text-xs font-semibold px-4 py-2.5 rounded-full hover:opacity-80 transition-opacity">
                <ExternalLink size={12} /> View Prototype
              </a>
            )}
            {project.behanceUrl && (
              <a href={project.behanceUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 border border-border text-foreground text-xs font-semibold px-4 py-2.5 rounded-full hover:border-primary hover:text-primary transition-colors">
                <SiBehance size={13} /> Behance
              </a>
            )}
          </div>
        </motion.div>

        {/* Mockup */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08, duration: 0.4 }}
          className="w-full aspect-video relative overflow-hidden border border-border rounded-2xl" style={{ backgroundColor: project.secondaryColor }}>
          {project.mockImage ? (
            <Image src={project.mockImage} alt={project.title} fill className="object-contain p-4" priority />
          ) : (
            <div className="flex items-center justify-center h-full"><LayoutTemplate size={48} className="text-white/20" /></div>
          )}
          <div className="absolute bottom-0 left-0 right-0 h-1" style={{ backgroundColor: project.primaryColor }} />
        </motion.div>

        {/* Overview & Problem */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.4 }} className="bg-card border border-border p-5 rounded-2xl space-y-6">
          <div>
            <p className="text-[10px] font-bold tracking-widest text-muted-foreground uppercase mb-3">Overview</p>
            <p className="text-sm text-foreground/80 font-light leading-relaxed">{project.overview}</p>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-3"><Target size={13} style={{ color: project.primaryColor }} /><p className="text-[10px] font-bold tracking-widest text-muted-foreground uppercase">The Problem</p></div>
            <div className="border-l-2 pl-4" style={{ borderColor: project.primaryColor }}>
              <p className="text-sm text-foreground font-medium leading-relaxed">{project.problem}</p>
            </div>
          </div>
        </motion.div>

        {/* Goals */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.14, duration: 0.4 }} className="bg-card border border-border p-5 rounded-2xl">
          <div className="flex items-center gap-2.5 mb-4">
            <span
              className="inline-flex items-center justify-center w-6 h-6 rounded-lg"
              style={{ backgroundColor: project.primaryColor + "1A" }}
            >
              <CheckCircle2 size={13} style={{ color: project.primaryColor }} />
            </span>
            <p className="text-[10px] font-bold tracking-widest text-muted-foreground uppercase">Goals</p>
          </div>
          <ul className="space-y-2">
            {project.goals.map((goal, i) => (
              <li key={i} className="flex items-start gap-3 px-2 py-2 rounded-lg"
                style={{ borderLeft: `2px solid ${project.primaryColor}33` }}>
                <span
                  className="flex-shrink-0 w-5 h-5 rounded-md text-[9px] font-black flex items-center justify-center mt-0.5"
                  style={{ backgroundColor: project.primaryColor + "1A", color: project.primaryColor }}
                >
                  {i + 1}
                </span>
                <span className="text-xs text-foreground/80 leading-snug font-normal">{goal}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Features */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16, duration: 0.4 }} className="bg-card border border-border p-5 rounded-2xl">
          <div className="flex items-center gap-2.5 mb-4">
            <span
              className="inline-flex items-center justify-center w-6 h-6 rounded-lg"
              style={{ backgroundColor: project.primaryColor + "1A" }}
            >
              <Zap size={13} style={{ color: project.primaryColor }} />
            </span>
            <p className="text-[10px] font-bold tracking-widest text-muted-foreground uppercase">Key Features</p>
          </div>
          <div className="space-y-2">
            {project.features.map((feature, i) => (
              <div
                key={i}
                className="flex items-start gap-3 px-3 py-2.5 rounded-lg"
                style={{ borderLeft: `2px solid ${project.primaryColor}` }}
              >
                <span
                  className="flex-shrink-0 w-1.5 h-1.5 rounded-full mt-1.5"
                  style={{ backgroundColor: project.primaryColor }}
                />
                <span className="text-xs text-foreground/80 leading-snug font-normal">{feature}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Outcome */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18, duration: 0.4 }} className="p-5 border border-border rounded-2xl" style={{ backgroundColor: project.primaryColor }}>
          <p className="text-[10px] font-bold tracking-widest uppercase mb-3" style={{ color: "rgba(255,255,255,0.6)" }}>Outcome</p>
          <p className="text-sm font-medium leading-relaxed text-white mb-4">{project.outcome}</p>
          <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/20">
            {project.process.map((step, i) => (
              <span key={i} className="text-[10px] font-semibold px-2.5 py-1 rounded-full border border-white/30 text-white/80">{step.title}</span>
            ))}
          </div>
        </motion.div>

        {/* What I Learned */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.4 }} className="bg-card border border-border p-5 rounded-2xl">
          <p className="text-[10px] font-bold tracking-widest text-muted-foreground uppercase mb-4">What I Learned</p>
          <div className="space-y-4">
            {(project.learnings || [
              "Always test with real users early in the design process to validate core assumptions.",
              "Maintaining a consistent design system significantly speeds up development handoff.",
              "Balancing aesthetic appeal with practical usability is key for complex interfaces."
            ]).slice(0, 3).map((learning, i) => (
              <div key={i} className="flex gap-3 items-start">
                <span
                  className="text-lg font-serif opacity-50 mt-[-2px]"
                  style={{ color: project.primaryColor }}
                >
                  0{i + 1}
                </span>
                <p className="text-xs text-foreground/80 leading-snug font-normal flex-1">{learning}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* ══════════════════════════════════════════
          MORE WORKS — shown on all breakpoints
      ══════════════════════════════════════════ */}
      <div className="border-t border-border px-5 lg:px-8 py-12 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-[10px] font-bold tracking-widest text-muted-foreground uppercase mb-1">Explore More</p>
            <h2 className="text-2xl md:text-3xl font-serif text-foreground" style={{ fontWeight: 400 }}>More Works</h2>
          </div>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-1.5 text-xs font-semibold border border-border text-foreground px-4 py-2 rounded-full hover:border-primary hover:text-primary transition-colors"
          >
            View All <ArrowRight size={12} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16 mt-8">
          {moreProjects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>

    </div>
  );
}