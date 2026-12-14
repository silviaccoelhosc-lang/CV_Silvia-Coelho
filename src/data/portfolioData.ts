import bundledCvPdf from '../assets/CV_Silvia_Coelho.pdf';
import contactsJson from '../content/contacts.json';
import educationJson from '../content/education.json';
import experienceJson from '../content/experience.json';
import profileJson from '../content/profile.json';
import projectsJson from '../content/projects.json';
import skillsJson from '../content/skills.json';

export type ExperienceCategory = 'todas' | 'compras' | 'logistica' | 'administracao';

export interface KeyFact {
  value: string;
  label: string;
  detail: string;
}

export interface PillarItem {
  title: string;
  text: string;
}

export interface AchievementHighlight {
  id: string;
  index: string;
  title: string;
  company: string;
  description: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  department?: string;
  company: string;
  period: string;
  sector: string;
  category: Exclude<ExperienceCategory, 'todas'>;
  summary: string;
  responsibilities: string[];
  achievements?: string[];
  featured?: boolean;
}

export interface EducationItem {
  id: string;
  title: string;
  institution: string;
  period: string;
  kind: 'Formação Académica e Técnica' | 'Formação Complementar';
  highlight?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  company?: string;
  period?: string;
  description: string;
  image?: string;
  link?: string;
}

export interface TechnicalSkillItem {
  name: string;
  context: string;
}

export interface SoftSkillItem {
  index: string;
  name: string;
  note: string;
}

export interface LanguageItem {
  name: string;
  level: string;
  note: string;
}

export function normalizePublicAssetPath(path: string | undefined): string {
  if (!path) return '';
  const trimmed = path.trim();
  if (!trimmed) return '';
  if (
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('data:')
  ) {
    return trimmed;
  }
  if (trimmed.startsWith('/public/')) {
    return trimmed.slice('/public'.length);
  }
  if (trimmed.startsWith('public/')) {
    return trimmed.slice('public'.length);
  }
  return trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
}

async function fetchValidPdfBlob(url: string): Promise<Blob | null> {
  if (!url) return null;
  try {
    const response = await fetch(url, { cache: 'no-cache' });
    if (!response.ok) return null;
    const buffer = await response.arrayBuffer();
    if (buffer.byteLength < 5) return null;
    const header = new TextDecoder().decode(buffer.slice(0, 5));
    if (header !== '%PDF-') return null;
    return new Blob([buffer], { type: 'application/pdf' });
  } catch {
    return null;
  }
}

export async function downloadCvPdf(
  preferredUrl?: string,
  filename = 'CV_Silvia_Coelho.pdf',
): Promise<void> {
  const candidates = Array.from(
    new Set([preferredUrl, bundledCvPdf].filter((u): u is string => Boolean(u))),
  );

  for (const candidate of candidates) {
    const pdfBlob = await fetchValidPdfBlob(candidate);
    if (pdfBlob) {
      const objectUrl = URL.createObjectURL(pdfBlob);
      const link = document.createElement('a');
      link.href = objectUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 10000);
      return;
    }
  }

  // Last-resort direct link trigger
  const fallbackTarget = preferredUrl || bundledCvPdf;
  if (fallbackTarget) {
    const link = document.createElement('a');
    link.href = fallbackTarget;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}

export const contacts = contactsJson;

export const profile = {
  ...profileJson,
  location: contactsJson.location,
  phoneRaw: contactsJson.phoneRaw,
  phoneDisplay: contactsJson.phoneDisplay,
  email: contactsJson.email,
  photoUrl: normalizePublicAssetPath(profileJson.photoUrl),
  cvDownloadUrl: normalizePublicAssetPath(profileJson.cvDownloadUrl) || bundledCvPdf,
  keyFacts: profileJson.keyFacts as KeyFact[],
  pillars: profileJson.pillars as PillarItem[],
  achievementHighlights: profileJson.achievementHighlights as AchievementHighlight[],
};

export const achievementHighlights: AchievementHighlight[] =
  profile.achievementHighlights;

export const experienceContent = {
  sectionTitle: experienceJson.sectionTitle,
  items: experienceJson.items as ExperienceItem[],
};

export const experiences: ExperienceItem[] = experienceContent.items;

export const educationContent = {
  sectionTitle: educationJson.sectionTitle,
  sectionDescription: educationJson.sectionDescription,
  items: educationJson.items as EducationItem[],
};

export const educationList: EducationItem[] = educationContent.items;

export const skillsContent = {
  sectionTitle: skillsJson.sectionTitle,
  erp: skillsJson.erp as TechnicalSkillItem[],
  office: skillsJson.office as TechnicalSkillItem[],
  softSkills: skillsJson.softSkills as SoftSkillItem[],
  languages: skillsJson.languages as LanguageItem[],
};

export const technicalSkills = {
  erp: skillsContent.erp,
  office: skillsContent.office,
};

export const softSkills: SoftSkillItem[] = skillsContent.softSkills;
export const languages: LanguageItem[] = skillsContent.languages;

export const projectsContent = {
  sectionTitle: projectsJson.sectionTitle,
  sectionDescription: projectsJson.sectionDescription,
  items: (projectsJson.items as ProjectItem[]).map((item) => ({
    ...item,
    image: item.image ? normalizePublicAssetPath(item.image) : '',
  })),
};
