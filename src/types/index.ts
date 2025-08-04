export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  features: string[];
  contributions: string[];
  imageUrl: string;
  liveUrl?: string;
  githubUrl?: string;
  achievements: string[];
}

export interface Skill {
  name: string;
  level: 'Advanced' | 'Intermediate' | 'Tools' | 'Frontend';
  icon: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  company?: string;
  description: string;
  type: 'education' | 'work' | 'certification' | 'relocation';
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
}