export interface Project {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  image: string;
  alt: string;
  tags: string[];
  repoUrl: string;
  liveUrl?: string;
  architecture: {
    nodes: Array<{ id: string; label: string; x: number; y: number; type: 'client' | 'server' | 'db' | 'integration' }>;
    links: Array<{ source: string; target: string }>;
  };
  logs: string[];
}

export interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
}

export interface TechItem {
  name: string;
  category: 'frontend' | 'backend' | 'devops' | 'database';
  level: number; // 1-5 stars or rating
  experience: string;
}
