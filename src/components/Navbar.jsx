import { useEffect, useState } from "react";

const navLinks = [
  { name: "Home", id: "home" },
  { name: "Projects", id: "projects" },
  { name: "Education", id: "education" },
  { name: "Experience", id: "experience" },
  { name: "Testimonials", id: "testimonials" },
  { name: "About", id: "about" },
  { name: "Contact", id: "contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [avatarError, setAvatarError] = useState(false);
  const [visibleLinks, setVisibleLinks] = useState(navLinks);

  /* ACTIVE SECTION DETECTION */

  useEffect(() => {
    const availableLinks = navLinks.filter(
      (link) => document.getElementById(link.id)
    );

    setVisibleLinks(availableLinks);

    const handleScroll = () => {
      const sections = availableLinks
        .map((link) => document.getElementById(link.id))
        .filter(Boolean);

      const scrollPosition = window.scrollY + 180;

      let currentSection = "home";

      sections.forEach((section) => {
        const sectionTop =
          section.getBoundingClientRect().top + window.scrollY;

        if (scrollPosition >= sectionTop) {
          currentSection = section.id;
        }
      });

      if (
        window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - 30 &&
        document.getElementById("contact")
      ) {
        currentSection = "contact";
      }

      setActiveSection(currentSection);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  /* SMOOTH NAVIGATION */

  const handleNavigation = (event, id) => {
    event.preventDefault();

    const section = document.getElementById(id);

    if (!section) return;

    const navbarOffset =
      window.innerWidth <= 700 ? 90 : 110;

    const sectionTop =
      section.getBoundingClientRect().top +
      window.scrollY -
      navbarOffset;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: Math.max(sectionTop, 0),
      behavior: reducedMotion ? "instant" : "smooth",
    });

    setActiveSection(id);
    setMenuOpen(false);
  };

  /* CLOSE MOBILE MENU */

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header className="floating-header">
      <nav
        className="floating-nav"
        aria-label="Main navigation"
      >

        {/* NEW PROFILE AVATAR */}

        <a
          href="#home"
          className="floating-avatar"
          onClick={(event) =>
            handleNavigation(event, "home")
          }
          aria-label="Go to home"
        >
          {!avatarError ? (
            <img
              src="/images/avatar.png"
              alt="Harshad Ahire"
              className="navbar-profile-image"
              draggable={false}
              onError={() => setAvatarError(true)}
            />
          ) : (
            <span>HA</span>
          )}
        </a>

        {/* DESKTOP NAVIGATION */}

        <div className="floating-links">
          {visibleLinks.map((link) => {
            const isContact = link.id === "contact";
            const isActive = activeSection === link.id;

            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={[
                  "floating-link",
                  isActive ? "is-active" : "",
                  isContact ? "contact-pill" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                aria-current={
                  isActive ? "location" : undefined
                }
                onClick={(event) =>
                  handleNavigation(event, link.id)
                }
              >
                {link.name}
              </a>
            );
          })}
        </div>

        {/* MOBILE MENU BUTTON */}

        <button
          className="floating-toggle"
          type="button"
          aria-label={
            menuOpen
              ? "Close navigation menu"
              : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          onClick={() =>
            setMenuOpen((current) => !current)
          }
        >
          {menuOpen ? "×" : "☰"}
        </button>

        {/* MOBILE NAVIGATION */}

        {menuOpen && (
          <div className="floating-mobile">
            {visibleLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={
                  activeSection === link.id
                    ? "is-active"
                    : ""
                }
                aria-current={
                  activeSection === link.id
                    ? "location"
                    : undefined
                }
                onClick={(event) =>
                  handleNavigation(event, link.id)
                }
              >
                {link.name}
              </a>
            ))}
          </div>
        )}

      </nav>
    </header>
  );
}