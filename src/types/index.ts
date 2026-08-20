// Domain types for the B2B community platform

export interface Project {
  readonly id: string;
  readonly name: string;
  readonly tagline: string;
  readonly description: string;
  readonly category: Category;
  readonly website: string;
  readonly logo: string;
  readonly votes: number;
  readonly mrr?: number;
  readonly users?: number;
  readonly founded: string;
  readonly founder: string;
  readonly featured?: boolean;
}

export interface Job {
  readonly id: string;
  readonly title: string;
  readonly company: string;
  readonly companyLogo: string;
  readonly location: string;
  readonly remote: boolean;
  readonly salaryMin: number;
  readonly salaryMax: number;
  readonly equity?: string;
  readonly tags: ReadonlyArray<string>;
  readonly posted: string;
  readonly type: 'full-time' | 'contract' | 'part-time';
}

export interface CommunityPost {
  readonly id: string;
  readonly title: string;
  readonly author: string;
  readonly authorAvatar: string;
  readonly category: 'case-study' | 'discussion' | 'ama' | 'metrics';
  readonly excerpt: string;
  readonly replies: number;
  readonly likes: number;
  readonly readTime: string;
  readonly posted: string;
  readonly tags: ReadonlyArray<string>;
}

export type Category =
  | 'all'
  | 'developer-tools'
  | 'saas'
  | 'fintech'
  | 'ai-ml'
  | 'ecommerce'
  | 'healthcare'
  | 'productivity'
  | 'marketing'
  | 'analytics'
  | 'no-code'
  | 'devops'
  | 'security'
  | 'remote-work';

export interface CategoryInfo {
  readonly id: Category;
  readonly label: string;
  readonly icon: string;
}

export type SortMode = 'votes' | 'newest' | 'mrr';
export type TabName = 'projects' | 'jobs' | 'community';
