const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/harshad-ahire/",
  },
  {
    name: "Twitter",
    href: "https://x.com/Harshadahire05",
  },
  {
    name: "GitHub",
    href: "https://github.com/harshadahire77",
  },
];

export default function Footer() {
  return (
    <footer className="connect-footer">
      <div className="container">
        <div className="connect-footer-row">
          <p>
            © {new Date().getFullYear()}
            All rights reserved.
          </p>

          <nav
            className="connect-socials"
            aria-label="Social profiles"
          >
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.name}
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}