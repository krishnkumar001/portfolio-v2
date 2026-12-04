export type ThemeMode = 'dark' | 'light';

export type ProjectCategory = 'All' | 'Mobile App' | 'Full-Stack' | 'Enterprise';

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export interface ProfileData {
  name: string;
  initials: string;
  role: string;
  roles: string[];
  tagline: string;
  bio: string;
  location: string;
  email: string;
  phone: string;
  availability: string;
  resumeUrl: string;
  resumeFileName: string;
  coverLetterUrl: string;
  coverLetterFileName: string;
  socials: SocialLink[];
  languages: string[];
}

export interface StatItem {
  label: string;
  value: string;
  detail: string;
}

export interface SkillGroup {
  category: string;
  description: string;
  items: {
    name: string;
    level: string;
  }[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  summary: string;
  description: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  tech: string[];
  playStoreUrl?: string;
  appStoreUrl?: string;
  availabilityNote?: string;
  year: string;
  featured?: boolean;
  accent: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  employmentType: string;
  summary: string;
  achievements: string[];
  tech: string[];
}

export interface EducationItem {
  id: string;
  level: string;
  degree: string;
  institution: string;
  location: string;
  period?: string;
  score: string;
  highlights: string[];
}

export interface CoverLetterData {
  badge: string;
  greeting: string;
  introParagraphs: string[];
  highlights: string[];
  closingParagraphs: string[];
  signOff: string;
  signatureName: string;
  signatureRole: string;
}

export interface LearningTrackItem {
  id: 'ai-ml' | 'mobile-ai' | 'prompt-agentic';
  badge: string;
  title: string;
  subtitle: string;
  status: string;
  accent: string;
  summary: string;
  pillars: string[];
  buildingNow: string;
  stack: string[];
}
