import { JOBS } from '../data/mock.ts';
import type { Job } from '../types/index.js';

const LOGO_CLASSES = ['lb', 'pink', 'green', 'amber', 'purple', 'red', 'teal', 'orange'];

function logoClass(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) hash = seed.charCodeAt(i) + ((hash << 5) - hash);
  return LOGO_CLASSES[Math.abs(hash) % LOGO_CLASSES.length] ?? 'lb';
}

function formatSalary(min: number, max: number, type: string): string {
  const fmt = (n: number) => n >= 1000 ? `$${(n / 1000).toFixed(0)}k` : `$${n}`;
  if (type === 'contract') return `${fmt(min)}–${fmt(max)}/hr`;
  return `${fmt(min)}–${fmt(max)}`;
}

export function JobsPage() {
  return (
    <div>
      <div className="sort-row">
        <h2>{JOBS.length} Open Positions</h2>
        <select className="sort-select" defaultValue="all">
          <option value="all">All Types</option>
          <option value="full-time">Full-time</option>
          <option value="contract">Contract</option>
        </select>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, paddingBottom: 64 }}>
        {JOBS.map((job: Job) => {
          return (
            <article key={job.id} className="job-card">
              <div className="job-info">
                <div className={`logo-box ${logoClass(job.company)}`} style={{ width: 40, height: 40, fontSize: 13 }}>{job.companyLogo}</div>
                <div>
                  <div className="job-title">{job.title}</div>
                  <div className="job-company">{job.company}</div>
                </div>
              </div>
              <div className="job-meta">
                {job.remote && <span className="remote-badge">Remote</span>}
                <span className="type-badge">{job.type}</span>
                <span className="job-salary">{formatSalary(job.salaryMin, job.salaryMax, job.type)}</span>
                <span style={{ color: 'var(--muted-2)' }}>{job.posted}</span>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
