export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface Education {
  id: string;
  title: string;
  institution: string;
  period: string;
}

export interface CvData {
  fullName: string;
  headline: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  profile: string;
  languages: string;
  extraSkills: string;
  showPhoto: boolean;
  experience: Experience[];
  education: Education[];
}

export interface CvProject {
  name: string;
  url: string;
  language: string | null;
  summary: string;
}