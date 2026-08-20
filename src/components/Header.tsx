import type { TabName } from '../types/index.js';

interface HeaderProps {
  activeTab: TabName;
  onTabChange: (tab: TabName) => void;
}

const TABS: ReadonlyArray<{ id: TabName; label: string }> = [
  { id: 'projects', label: 'Projects' },
  { id: 'jobs', label: 'Jobs' },
  { id: 'community', label: 'Community' },
];

export function Header({ activeTab, onTabChange }: HeaderProps) {
  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#" className="logo" onClick={(e) => { e.preventDefault(); onTabChange('projects'); }}>
          <div className="logo-mark">FP</div>
          FounderPad
        </a>

        <nav className="nav">
          {TABS.map((t) => (
            <button
              key={t.id}
              className={`nav-btn${activeTab === t.id ? ' active' : ''}`}
              onClick={() => onTabChange(t.id)}
            >
              {t.label}
            </button>
          ))}
        </nav>

        <div className="header-actions">
          <button className="btn btn-ghost">Sign In</button>
          <button className="btn btn-primary">Submit Project</button>
        </div>
      </div>
    </header>
  );
}
