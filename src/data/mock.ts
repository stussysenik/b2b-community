// Mock data — realistic B2B startup directory, jobs, and community posts

export interface Project {
  readonly id: string;
  readonly name: string;
  readonly tagline: string;
  readonly description: string;
  readonly category: Category;
  readonly website: string;
  readonly logo: string; // initials placeholder
  readonly votes: number;
  readonly mrr?: number; // monthly recurring revenue (public)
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

export const CATEGORIES: ReadonlyArray<CategoryInfo> = [
  { id: 'all', label: 'All Projects', icon: '◈' },
  { id: 'developer-tools', label: 'Developer Tools', icon: '⌘' },
  { id: 'saas', label: 'SaaS', icon: '◆' },
  { id: 'fintech', label: 'Fintech', icon: '◉' },
  { id: 'ai-ml', label: 'AI & ML', icon: '◇' },
  { id: 'ecommerce', label: 'E-Commerce', icon: '⬡' },
  { id: 'productivity', label: 'Productivity', icon: '◫' },
  { id: 'analytics', label: 'Analytics', icon: '◢' },
  { id: 'marketing', label: 'Marketing', icon: '◎' },
  { id: 'devops', label: 'DevOps', icon: '⬢' },
  { id: 'no-code', label: 'No-Code', icon: '⬟' },
];

export const PROJECTS: ReadonlyArray<Project> = [
  {
    id: 'p1',
    name: 'Supabase',
    tagline: 'The open-source Firebase alternative',
    description: 'PostgreSQL-based backend-as-a-service with auth, realtime, and storage. Built for developers who want full SQL power.',
    category: 'developer-tools',
    website: 'supabase.com',
    logo: 'SB',
    votes: 4283,
    mrr: 480000,
    users: 85000,
    founded: '2020',
    founder: 'Paul Copplestone',
    featured: true,
  },
  {
    id: 'p2',
    name: 'Resend',
    tagline: 'Email for developers',
    description: 'The email API that developers love. Deliver transactional emails with React Email templates and 99.9% uptime.',
    category: 'developer-tools',
    website: 'resend.com',
    logo: 'RS',
    votes: 3156,
    mrr: 120000,
    users: 12000,
    founded: '2022',
    founder: 'Zeno Rocha',
    featured: true,
  },
  {
    id: 'p3',
    name: 'Polar',
    tagline: 'The modern payment stack for open source',
    description: 'Accept donations, sponsorships, and subscriptions for your open-source project. GitHub-native integration.',
    category: 'fintech',
    website: 'polar.sh',
    logo: 'PL',
    votes: 2104,
    mrr: 45000,
    users: 3200,
    founded: '2023',
    founder: 'Birk Jernström',
  },
  {
    id: 'p4',
    name: 'Helicone',
    tagline: 'LLM observability for developers',
    description: 'Open-source LLM monitoring. Track costs, latency, and usage across OpenAI, Anthropic, and self-hosted models.',
    category: 'ai-ml',
    website: 'helicone.ai',
    logo: 'HC',
    votes: 1876,
    mrr: 65000,
    users: 4500,
    founded: '2023',
    founder: 'Cole Stites',
  },
  {
    id: 'p5',
    name: 'Trigger.dev',
    tagline: 'Background jobs made simple',
    description: 'Create long-running SSR jobs with retries, delays, queues, and observability. No infrastructure to manage.',
    category: 'devops',
    website: 'trigger.dev',
    logo: 'TD',
    votes: 1654,
    mrr: 38000,
    users: 2800,
    founded: '2022',
    founder: 'Eric Allam',
  },
  {
    id: 'p6',
    name: 'Plain',
    tagline: 'Customer support tooling for developers',
    description: 'Modern helpdesk with API-first design. Threads, tickets, and customer timelines that your whole team can use.',
    category: 'developer-tools',
    website: 'plain.com',
    logo: 'PN',
    votes: 1432,
    mrr: 52000,
    users: 1900,
    founded: '2022',
    founder: 'Matt Wensing',
  },
  {
    id: 'p7',
    name: 'Mito',
    tagline: 'Spreadsheets that generate Python',
    description: 'Edit a spreadsheet, get Python code. Built for data teams who want to transition from Excel to Python without the learning curve.',
    category: 'analytics',
    website: 'trymito.io',
    logo: 'MT',
    votes: 1298,
    mrr: 28000,
    users: 8500,
    founded: '2021',
    founder: 'Nate Cibic',
  },
  {
    id: 'p8',
    name: 'Dripos',
    tagline: 'Modern point-of-service for hospitality',
    description: 'Full POS stack for coffee shops and restaurants. Online ordering, payments, and team management in one platform.',
    category: 'saas',
    website: 'dripos.com',
    logo: 'DP',
    votes: 1187,
    mrr: 95000,
    users: 4200,
    founded: '2021',
    founder: 'Kashif Jasmeen',
  },
  {
    id: 'p9',
    name: 'Talentdrop',
    tagline: 'Hire from the best, not the loudest',
    description: 'Talent marketplace that matches companies with vetted independent developers and designers. No recruiters.',
    category: 'remote-work',
    website: 'talentdrop.io',
    logo: 'TL',
    votes: 987,
    mrr: 42000,
    users: 3100,
    founded: '2023',
    founder: 'Sarah Chen',
  },
  {
    id: 'p10',
    name: 'Basepilot',
    tagline: 'AI agent that talks to your tools',
    description: 'Connect Slack, Notion, GitHub, and Linear to an autonomous AI agent. Automate standups, PR reviews, and issue triage.',
    category: 'productivity',
    website: 'basepilot.com',
    logo: 'BP',
    votes: 876,
    mrr: 18000,
    users: 1200,
    founded: '2024',
    founder: 'Alex Rivera',
  },
  {
    id: 'p11',
    name: 'BankOps',
    tagline: 'Banking APIs for fintech builders',
    description: 'Issue cards, manage accounts, and move money programmatically. Compliance and ledger infrastructure included.',
    category: 'fintech',
    website: 'bankops.dev',
    logo: 'BO',
    votes: 765,
    mrr: 156000,
    users: 890,
    founded: '2022',
    founder: 'Marcus Wei',
  },
  {
    id: 'p12',
    name: 'SprintPad',
    tagline: 'Async standups that actually work',
    description: 'Daily async check-ins that replace status meetings. AI-powered summaries and block detection.',
    category: 'productivity',
    website: 'sprintpad.io',
    logo: 'SP',
    votes: 654,
    mrr: 12000,
    users: 2400,
    founded: '2023',
    founder: 'Jordan Park',
  },
];

export const JOBS: ReadonlyArray<Job> = [
  {
    id: 'j1',
    title: 'Founding Full-Stack Engineer',
    company: 'Supabase',
    companyLogo: 'SB',
    location: 'San Francisco, CA',
    remote: true,
    salaryMin: 180000,
    salaryMax: 250000,
    equity: '0.1–0.5%',
    tags: ['PostgreSQL', 'TypeScript', 'Rust', 'Remote'],
    posted: '2 days ago',
    type: 'full-time',
  },
  {
    id: 'j2',
    title: 'Head of Growth',
    company: 'Resend',
    companyLogo: 'RS',
    location: 'Remote (US)',
    remote: true,
    salaryMin: 160000,
    salaryMax: 210000,
    equity: '0.2–0.4%',
    tags: ['B2B SaaS', 'Email', 'PLG', 'Remote'],
    posted: '1 day ago',
    type: 'full-time',
  },
  {
    id: 'j3',
    title: 'Senior Backend Engineer (Rust)',
    company: 'Helicone',
    companyLogo: 'HC',
    location: 'New York, NY',
    remote: true,
    salaryMin: 190000,
    salaryMax: 260000,
    tags: ['Rust', 'LLM', 'Observability', 'Remote'],
    posted: '3 days ago',
    type: 'full-time',
  },
  {
    id: 'j4',
    title: 'Product Designer',
    company: 'Plain',
    companyLogo: 'PN',
    location: 'London, UK',
    remote: true,
    salaryMin: 120000,
    salaryMax: 160000,
    tags: ['Developer Tools', 'Design Systems', 'API Design'],
    posted: '5 days ago',
    type: 'full-time',
  },
  {
    id: 'j5',
    title: 'Founding Engineer (Next.js + AI)',
    company: 'Basepilot',
    companyLogo: 'BP',
    location: 'Remote (Global)',
    remote: true,
    salaryMin: 140000,
    salaryMax: 190000,
    equity: '0.5–1.0%',
    tags: ['Next.js', 'AI Agents', 'TypeScript', 'Remote'],
    posted: '1 day ago',
    type: 'full-time',
  },
  {
    id: 'j6',
    title: 'DevRel Lead',
    company: 'Trigger.dev',
    companyLogo: 'TD',
    location: 'Remote (US/EU)',
    remote: true,
    salaryMin: 150000,
    salaryMax: 190000,
    tags: ['Developer Relations', 'Background Jobs', 'Content'],
    posted: '4 days ago',
    type: 'full-time',
  },
  {
    id: 'j7',
    title: 'Contract: Data Pipeline Engineer',
    company: 'Mito',
    companyLogo: 'MT',
    location: 'Remote',
    remote: true,
    salaryMin: 120,
    salaryMax: 180,
    tags: ['Python', 'Data Engineering', 'Contract'],
    posted: '1 week ago',
    type: 'contract',
  },
  {
    id: 'j8',
    title: 'VP of Engineering',
    company: 'BankOps',
    companyLogo: 'BO',
    location: 'New York, NY',
    remote: false,
    salaryMin: 250000,
    salaryMax: 320000,
    equity: '0.5–1.0%',
    tags: ['Fintech', 'Banking APIs', 'Leadership'],
    posted: '6 days ago',
    type: 'full-time',
  },
];

export const COMMUNITY_POSTS: ReadonlyArray<CommunityPost> = [
  {
    id: 'c1',
    title: 'How I grew my SaaS from $0 to $40k MRR in 14 months (no VC, no ads)',
    author: 'Paul C. Plestone',
    authorAvatar: 'PC',
    category: 'case-study',
    excerpt: 'Bootstrapped to $40k MRR with a PLG motion, a single developer, and a lot of shipping. Here is the exact playbook: pricing page that converts, the free-to-paid funnel, and why I ignored investor meetings for 12 months.',
    replies: 87,
    likes: 342,
    readTime: '8 min',
    posted: '2 days ago',
    tags: ['bootstrapping', 'PLG', 'SaaS metrics'],
  },
  {
    id: 'c2',
    title: 'From side project to $120k MRR: The Resend story',
    author: 'Zeno Rocha',
    authorAvatar: 'ZR',
    category: 'case-study',
    excerpt: 'We launched on Product Hunt, got 1,000 developers in the first month, and compounded from here. The full breakdown of our distribution strategy, pricing evolution, and team growth.',
    replies: 124,
    likes: 567,
    readTime: '12 min',
    posted: '1 week ago',
    tags: ['launch', 'developer-tools', 'email'],
  },
  {
    id: 'c3',
    title: 'Show my numbers: $65k MRR LLM observability, 18 months in',
    author: 'Cole Stites',
    authorAvatar: 'CS',
    category: 'metrics',
    excerpt: 'Revenue, costs, churn, growth rate, team size, and the metrics that actually matter. Full transparency on Helicone economics.',
    replies: 56,
    likes: 234,
    readTime: '6 min',
    posted: '3 days ago',
    tags: ['metrics', 'AI', 'observability'],
  },
  {
    id: 'c4',
    title: 'AMA: I sold my SaaS for $4.2M after 3 years of bootstrapping',
    author: 'Marcus Wei',
    authorAvatar: 'MW',
    category: 'ama',
    excerpt: 'Ask me anything about the exit process. How I found the buyer, negotiated the deal, handled the team transition, and what I would do differently.',
    replies: 203,
    likes: 891,
    readTime: '15 min',
    posted: '4 days ago',
    tags: ['exit', 'acquisition', 'AMA'],
  },
  {
    id: 'c5',
    title: 'The cold email strategy that got 200 beta signups in 7 days',
    author: 'Sarah Chen',
    authorAvatar: 'SC',
    category: 'discussion',
    excerpt: 'My exact email templates, the list-building process, and why personalization at scale works better than any paid channel for B2B.',
    replies: 45,
    likes: 178,
    readTime: '5 min',
    posted: '5 days ago',
    tags: ['cold-email', 'beta', 'distribution'],
  },
  {
    id: 'c6',
    title: 'Why I killed my free tier and grew revenue 3x',
    author: 'Jordan Park',
    authorAvatar: 'JP',
    category: 'case-study',
    excerpt: 'Free users were costing $4k/month and converting at 0.3%. Removing the free tier felt risky but transformed the business. The data and the backlash.',
    replies: 92,
    likes: 445,
    readTime: '7 min',
    posted: '1 week ago',
    tags: ['pricing', 'conversion', 'freemium'],
  },
  {
    id: 'c7',
    title: 'How we built a PLG motion that converted 12% of signups to paid',
    author: 'Alex Rivera',
    authorAvatar: 'AR',
    category: 'metrics',
    excerpt: 'The exact onboarding flow, time-to-value optimization, and activation milestones that drive conversion at Basepilot.',
    replies: 38,
    likes: 156,
    readTime: '9 min',
    posted: '6 days ago',
    tags: ['PLG', 'onboarding', 'conversion'],
  },
  {
    id: 'c8',
    title: 'From agency to product: My $95k MRR hospitality SaaS',
    author: 'Kashif Jasmeen',
    authorAvatar: 'KJ',
    category: 'case-study',
    excerpt: 'Started as a custom POS for one coffee shop. Now powering 4,200 locations. The journey from services to SaaS and why hospitality was the right wedge.',
    replies: 71,
    likes: 289,
    readTime: '10 min',
    posted: '2 weeks ago',
    tags: ['agency-to-SaaS', 'hospitality', 'vertical-SaaS'],
  },
];
