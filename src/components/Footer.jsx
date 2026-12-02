const socialLinks = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/harshad-ahire/" },
  { name: "Twitter", href: "https://x.com/Harshadahire05" },
  { name: "GitHub", href: "https://github.com/harshadahire77" },
];

export default function Footer() {
  return (
    <footer className="connect-footer">
      <div className="container">
        <div className="connect-footer-row">
          <p className="footer-copyright">© {new Date().getFullYear()} All rights reserved.</p>
          <nav className="connect-socials" aria-label="Social profiles and portfolio pages">
            {socialLinks.map((link) => (
              <a key={link.name} href={link.href} target="_blank" rel="noopener noreferrer">
                {link.name}<span aria-hidden="true">↗</span>
              </a>
            ))}
            <a href="/certifications" className="footer-lab-link" aria-label="View certifications and achievements">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="5"/><path d="m9 12-2 9 5-3 5 3-2-9"/></svg>
              Certifications <span aria-hidden="true">↗</span>
            </a>
            <a href="/lab" className="footer-lab-link" aria-label="Explore HA-Shell developer lab">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="m7 9 3 3-3 3M13 15h4"/></svg>
              The Lab <span aria-hidden="true">↗</span>
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
