import { useEffect, useRef, useState } from "react";
import "./Navbar.css";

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

  const linksRef = useRef(null);
  const indicatorRef = useRef(null);
  const navbarRef = useRef(null);
  const toggleRef = useRef(null);

  /* ========================================
     ACTIVE SECTION DETECTION
  ======================================== */

  useEffect(() => {
    const availableLinks = navLinks.filter((link) =>
      document.getElementById(link.id)
    );

    setVisibleLinks(availableLinks);

    function handleScroll() {
      const scrollPosition =
        window.scrollY + window.innerHeight * 0.25;

      let currentSection = "home";

      availableLinks.forEach((link) => {
        const section = document.getElementById(link.id);

        if (!section) return;

        const sectionTop =
          section.getBoundingClientRect().top +
          window.scrollY;

        if (scrollPosition >= sectionTop) {
          currentSection = link.id;
        }
      });

      if (
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - 30 &&
        document.getElementById("contact")
      ) {
        currentSection = "contact";
      }

      setActiveSection(currentSection);
    }

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  /* ========================================
     SLIDING ACTIVE TAB INDICATOR
  ======================================== */

  useEffect(() => {
    function updateIndicator() {
      const container = linksRef.current;
      const indicator = indicatorRef.current;

      if (!container || !indicator) return;

      const activeLink = container.querySelector(
        `[data-section="${activeSection}"]`
      );

      if (!activeLink || !container.clientWidth) {
        indicator.style.opacity = "0";
        return;
      }

      indicator.style.width =
        `${activeLink.offsetWidth}px`;

      indicator.style.height =
        `${activeLink.offsetHeight}px`;

      indicator.style.transform =
        `translateX(${activeLink.offsetLeft}px)`;

      indicator.style.opacity = "1";
    }

    updateIndicator();

    const observer = new ResizeObserver(updateIndicator);

    if (linksRef.current) {
      observer.observe(linksRef.current);
    }

    window.addEventListener("resize", updateIndicator);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateIndicator);
    };
  }, [activeSection, visibleLinks]);

  /* ========================================
     SMOOTH NAVIGATION
  ======================================== */

  function navigate(event, id) {
    event.preventDefault();

    const section = document.getElementById(id);

    if (!section) return;

    const offset =
      (navbarRef.current?.getBoundingClientRect().bottom ||
        90) + 18;

    const position =
      section.getBoundingClientRect().top +
      window.scrollY -
      offset;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    setActiveSection(id);
    setMenuOpen(false);

    window.scrollTo({
      top: id === "home" ? 0 : Math.max(position, 0),
      behavior: reducedMotion ? "instant" : "smooth",
    });
  }

  /* ========================================
     MOBILE MENU CONTROLS
  ======================================== */

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    function handleEscape(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    }

    function handleResize() {
      if (window.innerWidth > 960) {
        setMenuOpen(false);
      }
    }

    window.addEventListener("keydown", handleEscape);
    window.addEventListener("resize", handleResize);

    return () => {
      document.body.style.overflow = previousOverflow;

      window.removeEventListener("keydown", handleEscape);
      window.removeEventListener("resize", handleResize);
    };
  }, [menuOpen]);

  const activeLink =
    visibleLinks.find((link) => link.id === activeSection) ||
    navLinks[0];

  const desktopLinks = visibleLinks.filter(
    (link) => link.id !== "contact"
  );

  const hasContact = visibleLinks.some(
    (link) => link.id === "contact"
  );

  return (
    <>
      {/* ======================================
          FULL-SCREEN MOBILE MENU
      ====================================== */}

      {menuOpen && (
        <div
          id="ha-mobile-menu"
          className="ha-mobile-menu"
        >
          <nav aria-label="Mobile navigation">
            {visibleLinks.map((link, index) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={
                  activeSection === link.id
                    ? "ha-menu-active"
                    : ""
                }
                style={{
                  "--menu-delay": `${index * 45}ms`,
                }}
                aria-current={
                  activeSection === link.id
                    ? "location"
                    : undefined
                }
                onClick={(event) =>
                  navigate(event, link.id)
                }
              >
                {link.name}

                {activeSection === link.id && (
                  <span aria-hidden="true">✦</span>
                )}
              </a>
            ))}
          </nav>

          <p>EXPLORE MY PORTFOLIO</p>
        </div>
      )}

      {/* ======================================
          PREMIUM FLOATING NAVBAR
      ====================================== */}

      <header className="ha-nav-header">
        <nav
          ref={navbarRef}
          className="ha-navbar"
          aria-label="Main navigation"
        >
          {/* PROFILE AVATAR */}

          <a
            href="#home"
            className="ha-nav-avatar"
            aria-label="Go to home"
            onClick={(event) => navigate(event, "home")}
          >
            {!avatarError ? (
              <img
                src="/images/avatar.png"
                alt="Harshad Ahire"
                draggable={false}
                onError={() => setAvatarError(true)}
              />
            ) : (
              <span>HA</span>
            )}
          </a>

          {/* DESKTOP NAVIGATION */}

          <div
            className="ha-desktop-links"
            ref={linksRef}
          >
            <span
              ref={indicatorRef}
              className="ha-nav-indicator"
              aria-hidden="true"
            />

            {desktopLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                data-section={link.id}
                className={`ha-nav-link ${
                  activeSection === link.id
                    ? "ha-active"
                    : ""
                }`}
                aria-current={
                  activeSection === link.id
                    ? "location"
                    : undefined
                }
                onClick={(event) =>
                  navigate(event, link.id)
                }
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* PREMIUM CONTACT BUTTON */}

          {hasContact && (
            <a
              href="#contact"
              className="ha-nav-contact"
              aria-current={
                activeSection === "contact"
                  ? "location"
                  : undefined
              }
              onClick={(event) =>
                navigate(event, "contact")
              }
            >
              Contact

              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 17 17 7M7 7h10v10" />
              </svg>
            </a>
          )}

          {/* MOBILE ACTIVE SECTION */}

          <div className="ha-mobile-controls">
            <a
              href={`#${activeLink.id}`}
              className="ha-mobile-section"
              aria-current="location"
              onClick={(event) =>
                navigate(event, activeLink.id)
              }
            >
              {activeLink.name}
            </a>

            {/* HAMBURGER BUTTON */}

            <button
              ref={toggleRef}
              type="button"
              className={`ha-menu-toggle ${
                menuOpen ? "ha-menu-open" : ""
              }`}
              aria-label={
                menuOpen ? "Close menu" : "Open menu"
              }
              aria-expanded={menuOpen}
              aria-controls={
                menuOpen ? "ha-mobile-menu" : undefined
              }
              onClick={() =>
                setMenuOpen((previous) => !previous)
              }
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </nav>
      </header>
    </>
  );
}