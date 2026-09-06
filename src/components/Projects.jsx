import { useState } from "react";

const projects = [
  {
    id: 1,
    label: "FINSTOCK",
    year: "2026",
    title: "FinStock",

    features: [
      "Smart expense tracking with receipt OCR",
      "Real-time stock market analysis",
      "SIP tracking & financial calculators",
    ],

    image: "/projects/finstock.png",

    demo: "https://expense-manager-teal-xi.vercel.app/",
  },

  {
    id: 2,
    label: "TRAVELGUIDE AI",
    year: "2026",
    title: "TravelGuide AI",

    features: [
      "Explore destinations with detailed travel information",
      "Personalized AI-powered trip planning",
      "Integrated AI chatbot for travel assistance",
    ],

    image: "/projects/travelguide.png",

    // Add your TravelGuide deployed website link here
    demo: "",
  },
];

/* =====================================================
   PROJECT PREVIEW
===================================================== */

function ProjectPreview({ project }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="fp-preview-side">
      <div className="fp-browser">
        {/* Browser Top Bar */}
        <div className="fp-browser-bar">
          <div className="fp-browser-dots">
            <span className="fp-dot-red"></span>
            <span className="fp-dot-yellow"></span>
            <span className="fp-dot-green"></span>
          </div>
        </div>

        {/* Screenshot */}
        <div className="fp-browser-screen">
          {imageFailed ? (
            <div className="fp-placeholder">
              <span className="fp-placeholder-icon">
                &lt;/&gt;
              </span>

              <strong>{project.title}</strong>

              <small>
                Add screenshot in public/projects
              </small>
            </div>
          ) : project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} live website`}
            >
              <img
                src={project.image}
                alt={`${project.title} project preview`}
                onError={() => setImageFailed(true)}
              />
            </a>
          ) : (
            <img
              src={project.image}
              alt={`${project.title} project preview`}
              onError={() => setImageFailed(true)}
            />
          )}
        </div>
      </div>
    </div>
  );
}

/* =====================================================
   LIVE SITE BUTTON
===================================================== */

function ProjectActions({ project }) {
  return (
    <div className="fp-actions">
      {project.demo ? (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="fp-live-btn"
          aria-label={`Open ${project.title} live site`}
        >
          <span>Live Site</span>

          <svg
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M7 17L17 7M9 7H17V15"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      ) : (
        <button
          type="button"
          className="fp-live-btn fp-disabled-btn"
          disabled
          title="Live site coming soon"
        >
          <span>Live Site</span>

          <svg
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M7 17L17 7M9 7H17V15"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      )}
    </div>
  );
}

/* =====================================================
   PROJECTS COMPONENT
===================================================== */

export default function Projects() {
  return (
    <section
      className="fp-section"
      id="projects"
      aria-labelledby="projects-title"
    >
      <div className="fp-container">
        {/* =============================
            SECTION HEADING
        ============================== */}

        <header className="fp-heading">
          <p className="fp-eyebrow">
            IDEAS INTO EXPERIENCES
          </p>

          <h2 id="projects-title">
            Featured <span>Projects</span>
          </h2>

          <p className="fp-heading-description">
            A selection of projects I&apos;m building as I explore
            web development, AI, and practical problem solving.
          </p>
        </header>

        {/* =============================
            PROJECT LIST
        ============================== */}

        <div className="fp-list">
          {projects.map((project) => (
            <article
              className="fp-card"
              key={project.id}
            >
              {/* =========================
                  LEFT SIDE
              ========================== */}

              <div className="fp-info">
                {/* Project Label */}

                <div className="fp-meta">
                  <span>{project.label}</span>

                  <span className="fp-meta-dot">
                    •
                  </span>

                  <span>{project.year}</span>
                </div>

                {/* Project Title */}

                <h3>{project.title}</h3>

                {/* Divider */}

                <div className="fp-divider"></div>

                {/* Features */}

                <div className="fp-features">
                  {project.features.map(
                    (feature, index) => (
                      <div
                        className="fp-feature"
                        key={index}
                      >
                        <span
                          className="fp-check"
                          aria-hidden="true"
                        >
                          ✓
                        </span>

                        <p>{feature}</p>
                      </div>
                    )
                  )}
                </div>

                {/* LIVE SITE ONLY */}

                <ProjectActions project={project} />
              </div>

              {/* =========================
                  RIGHT SIDE
              ========================== */}

              <ProjectPreview project={project} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}