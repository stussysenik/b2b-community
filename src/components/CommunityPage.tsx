import { COMMUNITY_POSTS } from '../data/mock.ts';
import type { CommunityPost } from '../types/index.js';

const LOGO_CLASSES = ['lb', 'pink', 'green', 'amber', 'purple', 'red', 'teal', 'orange'];

function logoClass(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) hash = seed.charCodeAt(i) + ((hash << 5) - hash);
  return LOGO_CLASSES[Math.abs(hash) % LOGO_CLASSES.length] ?? 'lb';
}

function catLabel(cat: string): string {
  return cat.split('-').map(w => w[0]?.toUpperCase() + w.slice(1)).join(' ');
}

export function CommunityPage() {
  return (
    <div>
      <div className="sort-row">
        <h2>Latest Discussions</h2>
        <select className="sort-select" defaultValue="all">
          <option value="all">All Posts</option>
          <option value="case-study">Case Studies</option>
          <option value="metrics">Metrics</option>
          <option value="ama">AMAs</option>
          <option value="discussion">Discussions</option>
        </select>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, paddingBottom: 64 }}>
        {COMMUNITY_POSTS.map((post: CommunityPost) => (
          <article key={post.id} className="post-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span className={`cat-badge cat-${post.category}`}>{catLabel(post.category)}</span>
              <span style={{ fontSize: 12, color: 'var(--muted-2)' }}>{post.posted}</span>
            </div>
            <h3 className="post-title">{post.title}</h3>
            <p className="post-excerpt">{post.excerpt}</p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {post.tags.map((tag) => (
                <span key={tag} className="tag"># {tag}</span>
              ))}
            </div>
            <div className="post-footer">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div className={`logo-box ${logoClass(post.author)}`} style={{ width: 24, height: 24, fontSize: 9, borderRadius: 6 }}>{post.authorAvatar}</div>
                <span style={{ fontWeight: 600, color: 'var(--ink-2)' }}>{post.author}</span>
              </div>
              <span className="post-stat">♥ {post.likes}</span>
              <span className="post-stat">💬 {post.replies}</span>
              <span style={{ marginLeft: 'auto', fontSize: 11 }}>{post.readTime} read</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
