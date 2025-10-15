
export interface Service {
  slug: string;
  title: string;
  shortDescription: string;
  icon: React.ComponentType<{ className?: string }>;
  problem: string;
  solution: string;
  keyFeatures: string[];
  useCases: string[];
  techStack: string[];
}

export interface PortfolioProject {
  slug: string;
  title: string;
  category: string;
  imageUrl: string;
  client: string;
  problem: string;
  solution: string;
  result: string;
  tools: string[];
}

export interface Testimonial {
  name: string;
  title: string;
  photoUrl: string;
  quote: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  imageUrl: string;
  category: string;
  date: string;
}

export interface JobListing {
  id: number;
  title: string;
  department: 'Engineering' | 'Design' | 'Marketing' | 'Management';
  location: string;
  type: 'Full-time' | 'Part-time';
}
