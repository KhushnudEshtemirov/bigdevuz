export interface NavLink {
  href: string;
  label: string;
}

export interface ProjectEntry {
  name: string;
  href: string;
  description: string;
  stack: string[];
}

export interface ExperienceEntry {
  role: string;
  company: string;
  yearLabel: string;
  period: string;
  city: string;
  description: string;
  isCurrent?: boolean;
}

export type SkillLevel = 'proficient' | 'competent' | 'familiar';

export interface SkillGroup {
  level: SkillLevel;
  items: string[];
}

export interface EducationEntry {
  degree: string;
  school: string;
  years: string;
  gpa: number;
  gpaScale: number;
}

export interface ContactLink {
  label: string;
  href: string;
}
