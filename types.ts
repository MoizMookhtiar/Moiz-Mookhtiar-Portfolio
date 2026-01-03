
export interface Project {
  id: string;
  title: string;
  period: string;
  description: string;
  techStack: string[];
  link?: string;
  prompt: string; // Used for Gemini image generation
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  points: string[];
}

export interface Publication {
  id: string;
  title: string;
  year: string;
  journal: string;
  description: string;
  authors: string;
  prompt: string;
}

export interface Volunteering {
  id: string;
  organization: string;
  period: string;
  location: string;
  description: string;
}
