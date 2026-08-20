import type { Project } from '../types/index.js';

const LOGO_CLASSES = ['lb', 'pink', 'green', 'amber', 'purple', 'red', 'teal', 'orange'];

function logoClass(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) hash = seed.charCodeAt(i) + ((hash << 5) - hash);
  return LOGO_CLASSES[Math.abs(hash) % LOGO_CLASSES.length] ?? 'lb';
}

function formatMrr(mrr?: number): string {
  if (!mrr) return '';
  if (mrr >= 1000000) return `$${(mrr / 1000000).toFixed(1)}M MRR`;
  if (mrr >= 1000) return `$${(mrr / 1000).toFixed(0)}k MRR`;
  return `$${mrr} MRR`;
}

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className={`card${project.featured ? ' featured' : ''}`}>
      <div className="card-header">
        <div className={`logo-box ${logoClass(project.name)}`}>{project.logo}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="card-title">{project.name}</div>
          <div className="card-tagline">{project.tagline}</div>
        </div>
      </div>
      <p className="card-tagline" style={{ color: '#a8aab4', fontSize: 12 }}>{project.description}</p>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto' }}>
        <div className="card-meta">
          <span>{project.founded}</span>
          {project.mrr && <span><strong>{formatMrr(project.mrr)}</strong></span>}
          {project.users && <span>{(project.users / 1000).toFixed(1)}k users</span>}
        </div>
        <button className="vote-btn">▲ {project.votes}</button>
      </div>
    </article>
  );
}
