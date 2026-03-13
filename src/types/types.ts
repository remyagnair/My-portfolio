export interface Project {
  id: number;
  title: string;
  client: string;
  country: string;
  tags: string[];
  stack: string[];
  description: string;
  highlights: string[];
  category: string;
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
}

export interface Skill {
  category: string;
  icon: string;
  items: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  icon: string;
  color: string;
}