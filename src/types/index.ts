export interface Project {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  description: string;
  highlights: string[];
  techStack: string[];
  githubUrl: string;
  liveUrl: string;
  image: string;
  badge?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  responsibilities: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  timeline: string;
  scoreLabel: string;
  scoreValue: string;
}

export interface SkillCategory {
  title: string;
  iconName: string;
  skills: {
    name: string;
    icon?: string;
  }[];
}

export interface Certification {
  title: string;
  issuer: string;
  date?: string;
  description?: string;
}

export interface CodingProfile {
  platform: string;
  username: string;
  url: string;
  iconName: string;
  highlight: string;
  color: string;
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
  iconName: string;
}
