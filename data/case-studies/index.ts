import { CaseStudyData } from "@/types";
import { civicVoiceCaseStudy } from "./civic-voice";
import { curlDiaryCaseStudy } from "./curl-diary";
import { martCaseStudy } from "./mart";
import { medislotCaseStudy } from "./medislot";
import { whatsappSchedulerCaseStudy } from "./whatsapp-scheduler";

export const allCaseStudies: CaseStudyData[] = [
  civicVoiceCaseStudy,
  curlDiaryCaseStudy,
  martCaseStudy,
  medislotCaseStudy,
  whatsappSchedulerCaseStudy,
];

export const caseStudiesMap: Record<string, CaseStudyData> = {
  civicvoice: civicVoiceCaseStudy,
  curldiary: curlDiaryCaseStudy,
  mart: martCaseStudy,
  medislot: medislotCaseStudy,
  whatsappscheduler: whatsappSchedulerCaseStudy,
};

export function getProjectUrlSlug(rawSlug: string): string {
  const compact = rawSlug.toLowerCase().replace(/[\s-]+/g, "");
  if (compact === "curldairy") return "curldiary";
  if (compact === "martorderissue") return "mart";
  if (compact === "whatsappmessageschedule") return "whatsappscheduler";
  return compact;
}

export function getProjectHref(rawSlug: string): string {
  return `/work/${getProjectUrlSlug(rawSlug)}`;
}

export function getCaseStudyBySlug(rawSlug: string): CaseStudyData | undefined {
  if (!rawSlug) return undefined;

  const compact = getProjectUrlSlug(rawSlug);
  return caseStudiesMap[compact];
}
