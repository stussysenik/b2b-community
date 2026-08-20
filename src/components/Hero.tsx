export function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <h1>Where <span>B2B startups</span> launch & grow</h1>
        <p>The community platform for SaaS founders. Discover startups, find jobs, share metrics, and learn from real case studies.</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 12 }}>
          <button className="btn btn-primary" style={{ padding: '12px 28px', fontSize: 15 }}>Explore Projects</button>
          <button className="btn btn-secondary" style={{ padding: '12px 28px', fontSize: 15 }}>Join Community</button>
        </div>
        <div className="hero-stats">
          <div>
            <div className="hero-stat-value">1,247</div>
            <div className="hero-stat-label">Projects Launched</div>
          </div>
          <div>
            <div className="hero-stat-value">384</div>
            <div className="hero-stat-label">Active Jobs</div>
          </div>
          <div>
            <div className="hero-stat-value">12.4k</div>
            <div className="hero-stat-label">Founders</div>
          </div>
        </div>
      </div>
    </section>
  );
}
