"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { projects, Project } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";
import {
  ArrowLeft,
  ExternalLink,
  CheckCircle2,
  Zap,
  Target,
  ArrowRight,
  Sparkles,
  Lightbulb,
  Check,
  Layers,
  Calendar,
  User,
  Briefcase,
  Folder
} from "lucide-react";
import { SiBehance } from "react-icons/si";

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
    <div className="min-h-screen pt-8 pb-20 bg-[#FCFAF8]">
      <div className="max-w-7xl mx-auto px-6 space-y-10">

        {/* Back Link */}
        <Link
          href="/portfolio"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft size={16} /> Back to Portfolio
        </Link>

        {/* 1. Header Section */}
        <header className="space-y-6">
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs font-semibold px-3 py-1 rounded-full bg-[#E8EEED] text-[#4A6B6C]"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="font-serif text-4xl md:text-7xl text-foreground tracking-tight leading-tight">
            {project.title}
          </h1>

          <p className="text-lg md:text-xl text-[#333] font-medium leading-relaxed max-w-3xl">
            {project.description}
          </p>

          {/* Quick Info Pastel Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-sm mt-8">
            {/* Pastel Pink */}
            <div className="flex justify-between items-start bg-[#FCE8ED] p-5 rounded-2xl border-2 border-[#F9C3D3]">
              <div className="pr-2">
                <span className="text-[11px] text-[#B7536A] block uppercase tracking-widest font-bold mb-1.5">Role</span>
                <span className="font-semibold text-[#4A2630] leading-snug block">{project.role}</span>
              </div>
              <User className="text-[#B7536A] shrink-0" size={24} />
            </div>

            {/* Pastel Lavender */}
            <div className="flex justify-between items-start bg-[#EAE6F5] p-5 rounded-2xl border-2 border-[#D5CBEA]">
              <div className="pr-2">
                <span className="text-[11px] text-[#694E96] block uppercase tracking-widest font-bold mb-1.5">Client</span>
                <span className="font-semibold text-[#2D2142] leading-snug block">{project.client}</span>
              </div>
              <Briefcase className="text-[#694E96] shrink-0" size={24} />
            </div>

            {/* Pastel Orange */}
            <div className="flex justify-between items-start bg-[#FDECDA] p-5 rounded-2xl border-2 border-[#FAD0A8]">
              <div className="pr-2">
                <span className="text-[11px] text-[#B56725] block uppercase tracking-widest font-bold mb-1.5">Category</span>
                <span className="font-semibold text-[#472A11] leading-snug block">{project.category}</span>
              </div>
              <Folder className="text-[#B56725] shrink-0" size={24} />
            </div>

            {/* Pastel Green */}
            <div className="flex justify-between items-start bg-[#E4F2E7] p-5 rounded-2xl border-2 border-[#C2E3CA]">
              <div className="pr-2">
                <span className="text-[11px] text-[#427A52] block uppercase tracking-widest font-bold mb-1.5">Year</span>
                <span className="font-semibold text-[#1C3623] leading-snug block">{project.year}</span>
              </div>
              <Calendar className="text-[#427A52] shrink-0" size={24} />
            </div>
          </div>

          {/* Action Links */}
          {(project.prototypeUrl || project.behanceUrl) && (
            <div className="flex gap-4 pt-2">
              {project.prototypeUrl && (
                <a
                  href={project.prototypeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-[#2D2B2A] text-[#FAF8F5] text-sm font-medium px-6 py-3 rounded-full hover:bg-[#423F3D] transition-colors"
                >
                  <ExternalLink size={16} /> View Prototype
                </a>
              )}
              {project.behanceUrl && (
                <a
                  href={project.behanceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-[#EAE5DD] text-[#2D2B2A] text-sm font-medium px-6 py-3 rounded-full hover:bg-[#E0D8CD] transition-colors"
                >
                  <SiBehance size={16} /> Read on Behance
                </a>
              )}
            </div>
          )}
        </header>

        {/* 2. Hero Image FIRST */}
        <section className="relative w-full aspect-[16/9] md:aspect-[21/9] rounded-3xl overflow-hidden bg-card border border-border shadow-sm flex items-center justify-center">
          {project.mockImage ? (
            <Image
              src={project.mockImage}
              alt={project.title}
              fill
              className="object-contain p-4 md:p-12"
              priority
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground">
              <Layers size={64} />
            </div>
          )}
        </section>

        {/* 3. Pastel Content Layout */}

        {/* Overview & Problem */}
        <div className="flex flex-col gap-8">
          {/* Overview Section - Pastel Sage/Green */}
          <section className="bg-[#E4EDE3] p-8 md:p-10 rounded-3xl space-y-4 border-2 border-[#D1E0D0]">
            <div className="flex items-center gap-3 text-[#3B543B]">
              <Sparkles size={24} />
              <h2 className="text-2xl md:text-3xl font-serif">Overview</h2>
            </div>
            <p className="text-base md:text-lg text-[#333] font-medium leading-relaxed">
              {project.overview}
            </p>
          </section>

          {/* Problem Section - Pastel Coral/Peach */}
          <section className="bg-[#F5E6DF] p-8 md:p-10 rounded-3xl space-y-4 border-2 border-[#EACEC1]">
            <div className="flex items-center gap-3 text-[#8A4A3A]">
              <Target size={24} />
              <h2 className="text-2xl md:text-3xl font-serif">The Problem</h2>
            </div>
            <p className="text-base md:text-lg text-[#333] font-semibold leading-relaxed">
              {project.problem}
            </p>
          </section>
        </div>

        {/* Goals & Key Features */}
        <div className="flex flex-col gap-8">
          {/* Goals Section - Pastel Warm Sand */}
          <section className="bg-[#F2E8DF] p-8 md:p-10 rounded-3xl space-y-6 border-2 border-[#E6D1C1]">
            <div className="flex items-center gap-3 text-[#7A5B45]">
              <CheckCircle2 size={24} />
              <h2 className="text-2xl md:text-3xl font-serif">Goals</h2>
            </div>
            <ul className="space-y-4">
              {project.goals?.map((goal, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Check className="text-[#7A5B45] shrink-0 mt-1" size={20} />
                  <span className="text-base text-[#333] leading-relaxed font-medium">{goal}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Key Features Section - Pastel Soft Blue */}
          <section className="bg-[#E4EEF5] p-8 md:p-10 rounded-3xl space-y-6 border-2 border-[#C9DCEB]">
            <div className="flex items-center gap-3 text-[#39566B]">
              <Zap size={24} />
              <h2 className="text-2xl md:text-3xl font-serif">Key Features</h2>
            </div>
            <ul className="space-y-4">
              {project.features?.map((feature, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Sparkles className="text-[#39566B] shrink-0 mt-1" size={20} />
                  <span className="text-base text-[#333] leading-relaxed font-medium">{feature}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Outcome Section - Pastel Muted Yellow/Gold */}
        {project.outcome && (
          <section className="bg-[#F5EFD7] p-8 md:p-12 rounded-3xl space-y-4 border-2 border-[#E8DDB1]">
            <div className="flex items-center gap-3 text-[#735D20]">
              <CheckCircle2 size={24} />
              <h2 className="text-2xl md:text-3xl font-serif">Outcome</h2>
            </div>
            <p className="text-xl md:text-2xl font-serif text-[#333] font-medium leading-relaxed">
              {project.outcome}
            </p>
          </section>
        )}

        {/* Learnings Section - Pastel Soft Lavender */}
        {project.learnings && project.learnings.length > 0 && (
          <section className="bg-[#EBE7F2] p-8 md:p-12 rounded-3xl space-y-6 border-2 border-[#D6CBE8]">
            <div className="flex items-center gap-3 text-[#584873]">
              <Lightbulb size={24} />
              <h2 className="text-2xl md:text-3xl font-serif">Key Learnings</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {project.learnings.slice(0, 3).map((learning, i) => (
                <div key={i} className="flex items-start gap-3 bg-white/70 p-5 rounded-2xl border border-white">
                  <Lightbulb className="text-[#584873] shrink-0 mt-0.5" size={20} />
                  <p className="text-sm text-[#333] font-medium leading-relaxed">{learning}</p>
                </div>
              ))}
            </div>
          </section>
        )}

      </div>

      {/* Explore More Footer */}
      {moreProjects.length > 0 && (
        <div className="max-w-7xl mx-auto px-6 mt-20 pt-16 border-t border-border">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase mb-1">Explore More</p>
              <h2 className="text-3xl font-serif text-foreground">More Works</h2>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 text-sm font-semibold border border-border text-foreground px-6 py-3 rounded-full hover:border-primary hover:text-primary transition-colors"
            >
              View All Projects <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16">
            {moreProjects.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}