import { useState, useMemo } from 'react';
import { PROJECTS, CATEGORIES } from '../data/mock.ts';
import type { Category, SortMode } from '../types/index.js';
import { ProjectCard } from './ProjectCard.tsx';

export function ProjectsPage() {
  const [category, setCategory] = useState<Category>('all');
  const [sort, setSort] = useState<SortMode>('votes');

  const filtered = useMemo(() => {
    let list = [...PROJECTS];
    if (category !== 'all') list = list.filter((p) => p.category === category);
    if (sort === 'votes') list.sort((a, b) => b.votes - a.votes);
    else if (sort === 'newest') list.sort((a, b) => parseInt(b.founded) - parseInt(a.founded));
    else if (sort === 'mrr') list.sort((a, b) => (b.mrr ?? 0) - (a.mrr ?? 0));
    return list;
  }, [category, sort]);

  return (
    <div style={{ paddingTop: 8 }}>
      <div className="filter-bar">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            className={`filter-chip${category === c.id ? ' active' : ''}`}
            onClick={() => setCategory(c.id)}
          >
            <span style={{ marginRight: 4 }}>{c.icon}</span> {c.label}
          </button>
        ))}
      </div>

      <div className="sort-row">
        <h2>{filtered.length} Projects</h2>
        <select className="sort-select" value={sort} onChange={(e) => setSort(e.target.value as SortMode)}>
          <option value="votes">Most Voted</option>
          <option value="newest">Newest First</option>
          <option value="mrr">Highest MRR</option>
        </select>
      </div>

      <div className="project-grid">
        {filtered.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
