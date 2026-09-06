import { useEffect, useState } from "react";

const navLinks = [
  {
    name: "Home",
    id: "home",
  },
  {
    name: "Projects",
    id: "projects",
  },
  {
    name: "Education",
    id: "education",
  },
  {
    name: "Experience",
    id: "experience",
  },
  {
    name: "About",
    id: "about",
  },
  {
    name: "Contact",
    id: "contact",
  },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [avatarError, setAvatarError] = useState(false);

  /* =========================================
     DETECT ACTIVE SECTION
  ========================================= */

  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks
        .map((link) => document.getElementById(link.id))
        .filter(Boolean);

      const scrollPosition = window.scrollY + 180;

      let currentSection = "home";

      sections.forEach((section) => {
        if (scrollPosition >= section.offsetTop) {
          currentSection = section.id;
        }
      });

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

  /* =========================================
     SMOOTH SCROLL
  ========================================= */

  const handleNavigation = (event, id) => {
    event.preventDefault();

    const section = document.getElementById(id);

    if (section) {
      const navbarOffset = window.innerWidth <= 700 ? 90 : 110;

      const sectionTop =
        section.getBoundingClientRect().top +
        window.scrollY -
        navbarOffset;

      window.scrollTo({
        top: Math.max(sectionTop, 0),
        behavior: "smooth",
      });
    }

    setActiveSection(id);
    setMenuOpen(false);
  };

  return (
    <header className="floating-header">
      <nav
        className="floating-nav"
        aria-label="Main navigation"
      >
        {/* AVATAR */}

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
              onError={() => setAvatarError(true)}
            />
          ) : (
            <span>HA</span>
          )}
        </a>

        {/* DESKTOP NAVIGATION */}

        <div className="floating-links">
          {navLinks.map((link) => {
            const isContact = link.id === "contact";

            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={[
                  "floating-link",
                  activeSection === link.id
                    ? "is-active"
                    : "",
                  isContact
                    ? "contact-pill"
                    : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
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
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={
                  activeSection === link.id
                    ? "is-active"
                    : ""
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