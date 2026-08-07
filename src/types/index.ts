export interface Project {
  id: string;
  title: string;
  description: string;
  category: 'AI' | 'Mobile' | 'Full Stack';
  technologies: string[];
  features?: string[];
  image: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface SkillCategory {
  category: string;
  skills: { name: string; level: number }[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  description: string[];
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export interface Service {
  title: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
}