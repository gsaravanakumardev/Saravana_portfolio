import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudyPage from "@/components/case-study/CaseStudyPage";
import { allCaseStudies, getCaseStudyBySlug, getProjectUrlSlug } from "@/data/case-studies";
import { SITE_NAME } from "@/data/site";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const params: { slug: string }[] = [];
  for (const study of allCaseStudies) {
    const compact = getProjectUrlSlug(study.meta.slug);
    params.push({ slug: compact });
    if (study.meta.slug !== compact) {
      params.push({ slug: study.meta.slug });
    }
  }
  return params;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) {
    return { title: "Project Not Found" };
  }
  const canonicalPath = `/work/${getProjectUrlSlug(study.meta.slug)}`;
  const title = `${study.meta.title} case study`;
  const description = `${study.meta.tagline} A product design case study by ${SITE_NAME}, UI/UX and product designer in Tirunelveli, India.`;

  return {
    title,
    description,
    alternates: { canonical: canonicalPath },
    openGraph: {
      title: `${study.meta.title} | Product Design Case Study`,
      description,
      url: canonicalPath,
    },
    twitter: {
      title: `${study.meta.title} | Product Design Case Study`,
      description,
    },
  };
}

export default async function WorkDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    notFound();
  }

  return <CaseStudyPage data={study} />;
}
