import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import CaseStudyPage from "@/components/case-study/CaseStudyPage";
import JsonLd from "@/components/seo/JsonLd";
import { allCaseStudies, getCaseStudyBySlug, getProjectUrlSlug } from "@/data/case-studies";
import { getDesignScreenFlows } from "@/data/design-screen-flows";
import { SITE_NAME, SITE_URL } from "@/data/site";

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
  const description = `${study.meta.tagline} Explore the ${study.meta.title} UI/UX and product design case study by ${SITE_NAME}.`;
  const image = new URL(study.meta.heroImage, SITE_URL).toString();

  return {
    title,
    description,
    alternates: { canonical: canonicalPath },
    openGraph: {
      title: `${study.meta.title} | Product Design Case Study`,
      description,
      url: canonicalPath,
      images: [
        {
          url: image,
          alt: study.meta.heroImageAlt ?? `${study.meta.title} project screens`,
        },
      ],
    },
    twitter: {
      title: `${study.meta.title} | Product Design Case Study`,
      description,
      images: [image],
    },
  };
}

export default async function WorkDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    notFound();
  }

  const canonicalSlug = getProjectUrlSlug(study.meta.slug);
  if (slug !== canonicalSlug) {
    permanentRedirect(`/work/${canonicalSlug}`);
  }

  const canonicalPath = `/work/${canonicalSlug}`;
  const canonicalUrl = new URL(canonicalPath, SITE_URL).toString();
  const designScreenFlows = getDesignScreenFlows(study.meta.slug);
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${canonicalUrl}#case-study`,
        name: `${study.meta.title} case study`,
        description: study.meta.tagline,
        url: canonicalUrl,
        image: new URL(study.meta.heroImage, SITE_URL).toString(),
        creator: { "@id": `${SITE_URL}/#person` },
        genre: "UI/UX and product design case study",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Work",
            item: `${SITE_URL}/work`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: study.meta.title,
            item: canonicalUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={structuredData} />
      <CaseStudyPage data={study} screenFlows={designScreenFlows} />
    </>
  );
}
