export type ProjectCategory = 'UI' | 'Game' | 'Poster';

export interface ProjectDetail {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  videoUrl?: string;
  imageUrl: string;
  tags: string[];
  pmInsights: string; // Product Manager perspective optimization
  fullPmReport?: {
    background: string;
    purpose: string;
    potential: string;
  };
  workflow?: {
    step: string;
    tool: string;
    description: string;
  }[];
  galleryConfig?: {
    count: number;
    aspectRatio: 'video' | 'portrait'; // video = 16:9, portrait = 9:16
  };
}

export interface CategoryData {
  type: ProjectCategory;
  title: string;
  description: string;
  projects: ProjectDetail[];
}
