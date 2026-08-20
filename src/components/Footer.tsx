export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div className="logo-mark" style={{ width: 20, height: 20, fontSize: 10 }}>FP</div>
          <span>© 2026 FounderPad. Built for founders.</span>
        </div>
        <div className="footer-links">
          <a href="#">About</a>
          <a href="#">Submit Project</a>
          <a href="#">RSS</a>
          <a href="#">Twitter</a>
          <a href="#">GitHub</a>
        </div>
      </div>
    </footer>
  );
}
