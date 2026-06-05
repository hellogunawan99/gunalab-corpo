export type Service = {
  slug: string;
  title: string;
  tagline: string;
  icon: string;
  description: string;
  specs: { label: string; value: string }[];
  benefits: string[];
  tech: string[];
};

export type Project = {
  slug: string;
  client: string;
  title: string;
  summary: string;
  industry: string;
  category: 'web' | 'mobile' | 'ai' | 'cloud' | 'iot';
  cover: string;
  accent: string;
  results: { metric: string; value: string }[];
  testimonial?: { quote: string; author: string; role: string };
  body: string[];
};

export type Insight = {
  slug: string;
  title: string;
  excerpt: string;
  category: 'tren' | 'riset' | 'panduan';
  author: { name: string; role: string; avatar: string };
  publishedAt: string;
  cover: string;
  accent: string;
  readingMinutes: number;
  body: string[];
};

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  avatar: string;
  linkedin?: string;
};

export type Testimonial = {
  quote: string;
  author: string;
  role: string;
  company: string;
};

export type CompanyTimelineEntry = {
  year: string;
  title: string;
  description: string;
};

export type CompanyValue = {
  title: string;
  description: string;
  icon: string;
};

export type CompanyInfo = {
  name: string;
  foundedYear: number;
  tagline: string;
  mission: string[];
  vision: string;
  values: CompanyValue[];
  timeline: CompanyTimelineEntry[];
  stats: { label: string; value: string }[];
  address: string;
  phone: string;
  email: string;
  hours: string;
  social: { name: string; href: string }[];
  mapEmbed: string;
  mapLink: string;
  coordinates: { lat: number; lng: number };
};
