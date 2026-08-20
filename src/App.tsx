import { useState } from 'react';
import type { TabName } from './types/index.js';
import { Header } from './components/Header.tsx';
import { Hero } from './components/Hero.tsx';
import { ProjectsPage } from './components/ProjectsPage.tsx';
import { JobsPage } from './components/JobsPage.tsx';
import { CommunityPage } from './components/CommunityPage.tsx';
import { Footer } from './components/Footer.tsx';

export function App() {
  const [tab, setTab] = useState<TabName>('projects');

  return (
    <div className="app">
      <Header activeTab={tab} onTabChange={setTab} />
      <main style={{ flex: 1 }}>
        {tab === 'projects' && (
          <>
            <Hero />
            <div className="container">
              <ProjectsPage />
            </div>
          </>
        )}
        {tab === 'jobs' && (
          <div className="container" style={{ paddingTop: 40 }}>
            <JobsPage />
          </div>
        )}
        {tab === 'community' && (
          <div className="container" style={{ paddingTop: 40 }}>
            <CommunityPage />
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
