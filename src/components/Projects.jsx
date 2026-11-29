import { useRef, useState } from "react";
import "./Projects.css";

/* =========================================
   PROJECT DATA
========================================= */

const projects = [
  {
    id: 1,
    label: "AGENTIC AI",
    year: "2026",
    title: "DataFix AI",

    features: [
      "Autonomous data quality investigation and repair",
      "Gemini-powered planning and LangGraph multi-agent orchestration",
      "Human approval, automated verification and CSV export",
    ],

    stack: [
      "Python",
      "Gemini",
      "LangChain",
      "LangGraph",
      "Pandas",
      "SQLite",
      "Streamlit",
      "Plotly",
    ],

    image: "/projects/datafix.png",
    gallery: ["/projects/datafix.png"],

    demo: "https://datafix-ai.streamlit.app/",
    github: "https://github.com/harshadahire77/DataFix-AI",

    note: "Public demo uses synthetic datasets and offline planning. Full Gemini-powered investigations are available locally.",
  },

  /* =========================================
     LIFEOS AI
  ========================================= */

  {
    id: 2,
    label: "AI & FULL STACK",
    year: "",
    title: "LifeOS AI",

    features: [
      "AI-powered personal life management system",
      "Manage tasks, schedules, expenses and reminders",
      "Authentication and automated reminder notifications",
    ],

    stack: [
      "React.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
    ],

    image: "/projects/lifeos.png",
    gallery: ["/projects/lifeos.png"],

    demo: "https://lifeos-ai-mu.vercel.app/",
    github: "https://github.com/harshadahire77/LifeOS-AI",
  },

  /* =========================================
     KRUSHIAI
  ========================================= */

  {
    id: 3,
    label: "MACHINE LEARNING",
    year: "",
    title: "KrushiAI",

    features: [
      "Machine learning-based crop recommendations",
      "Weather insights and agricultural risk assessment",
      "RESTful API integration using FastAPI",
    ],

    stack: [
      "Python",
      "FastAPI",
      "React.js",
      "Scikit-learn",
    ],

    image: "/projects/krushiai.png",
    gallery: ["/projects/krushiai.png"],

    demo: "",
    github: "", // Add KrushiAI repository URL here
  },

  /* =========================================
     SANJIVANI RESOLVEX
  ========================================= */

  {
    id: 4,
    label: "CAMPUS MANAGEMENT",
    year: "",
    title: "Sanjivani ResolveX",

    features: [
      "Campus issue reporting and management platform",
      "Structured complaint-management workflows",
      "Issue resolution and status tracking",
    ],

    stack: [],

    image: "/projects/resolvex.png",
    gallery: ["/projects/resolvex.png"],

    demo: "https://sanjivani-resolve-x.vercel.app/",
    github: "https://github.com/harshadahire77/Sanjivani-ResolveX",
  },

  /* =========================================
     FINSTOCK
  ========================================= */

  {
    id: 5,
    label: "FINTECH APPLICATION",
    year: "2026",
    title: "FinStock",

    features: [
      "Smart expense tracking with receipt OCR",
      "Interactive dashboards and stock market analysis",
      "SIP tracking and financial calculators",
    ],

    stack: [
      "React.js",
      "JavaScript",
      "Recharts",
    ],

    image: "/projects/finstock.png",
    gallery: ["/projects/finstock.png"],

    demo: "https://expense-manager-teal-xi.vercel.app/",
    github: "https://github.com/harshadahire77/FINSTOCK",
  },

  /* =========================================
     SHARVIX TECHNOLOGIES
  ========================================= */

  {
    id: 6,
    label: "BUSINESS WEBSITE",
    year: "",
    title: "Sharvix Technologies",

    features: [
      "Professional technology services website",
      "Comprehensive services and solutions showcase",
      "Responsive and modern business presentation",
    ],

    stack: [],

    image: "/projects/sharvix.png",
    gallery: ["/projects/sharvix.png"],

    demo: "https://sharvix-technologies.vercel.app/",
    github: "",
  },
];

/* =========================================
   SVG ICONS
========================================= */

function Icon({ name }) {
  const paths = {
    check: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="m8 12 2.5 2.5L16 9" />
      </>
    ),

    arrow: (
      <path d="M7 17L17 7M9 7H17V15" />
    ),

    code: (
      <path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16" />
    ),

    expand: (
      <path d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3" />
    ),
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

/* =========================================
   SAFE IMAGE COMPONENT
========================================= */

function SafeImage({ src, alt, lazy = true }) {
  const [failed, setFailed] = useState(false);

  return failed ? (
    <div className="sp-placeholder">
      <Icon name="code" />
      <span>Preview unavailable</span>
    </div>
  ) : (
    <img
      src={src}
      alt={alt}
      loading={lazy ? "lazy" : "eager"}
      decoding="async"
      onError={() => setFailed(true)}
      draggable={false}
    />
  );
}

/* =========================================
   PROJECT ACTION BUTTONS
========================================= */

function ProjectActions({ project }) {
  // Hide the action container if no links are available.
  if (!project.demo && !project.github) {
    return null;
  }

  return (
    <div className="sp-actions">

      {/* LIVE SITE - SHOW ONLY WHEN URL EXISTS */}

      {project.demo && (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="sp-live"
          aria-label={`Open ${project.title} live site`}
        >
          Live Site
          <Icon name="arrow" />
        </a>
      )}

      {/* CODE - SHOW ONLY WHEN URL EXISTS */}

      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="sp-code"
          aria-label={`View ${project.title} source code`}
        >
          Code
          <Icon name="code" />
        </a>
      )}

    </div>
  );
}

/* =========================================
   PROJECT CARD
========================================= */

function ProjectCard({ project, index }) {
  const dialogRef = useRef(null);

  const [currentImage, setCurrentImage] = useState(0);

  const images = project.gallery?.length
    ? project.gallery
    : [project.image];

  function changeImage(direction) {
    setCurrentImage(
      (current) =>
        (current + direction + images.length) %
        images.length
    );
  }

  function openGallery() {
    setCurrentImage(0);
    dialogRef.current?.showModal();
  }

  function closeGallery() {
    dialogRef.current?.close();
  }

  return (
    <article
      className="sp-card"
      style={{
        "--card-index": index,
        zIndex: index + 1,
      }}
    >

      {/* =====================================
          LEFT SIDE: PROJECT INFORMATION
      ===================================== */}

      <div className="sp-info">

        {/* CATEGORY AND YEAR */}

        <div className="sp-meta">
          <span>{project.label}</span>

          {project.year && (
            <>
              <span>•</span>
              <span>{project.year}</span>
            </>
          )}
        </div>

        {/* PROJECT TITLE */}

        <h3>{project.title}</h3>

        <div className="sp-divider" />

        {/* PROJECT FEATURES */}

        <ul className="sp-features">
          {project.features.map((feature) => (
            <li key={feature}>
              <Icon name="check" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {/* TECHNOLOGY STACK */}

        {project.stack.length > 0 && (
          <div className="sp-stack">
            {project.stack.map((tech) => (
              <span key={tech}>
                {tech}
              </span>
            ))}
          </div>
        )}

        {/* CONDITIONAL PROJECT BUTTONS */}

        <ProjectActions project={project} />

        {/* OPTIONAL PROJECT NOTE */}

        {project.note && (
          <p className="sp-note">
            {project.note}
          </p>
        )}

      </div>

      {/* =====================================
          RIGHT SIDE: PROJECT PREVIEW
      ===================================== */}

      <div className="sp-preview">
        <div className="sp-browser">

          {/* BROWSER TOP BAR */}

          <div className="sp-browser-bar">
            <span />
            <span />
            <span />
          </div>

          {/* PROJECT SCREENSHOT */}

          <button
            className="sp-screen"
            type="button"
            onClick={openGallery}
            aria-label={`View ${project.title} screenshots`}
          >
            <SafeImage
              key={project.image}
              src={project.image}
              alt={`${project.title} preview`}
            />

            {/* SCREENSHOT HOVER EFFECT */}

            <span className="sp-overlay">
              <span className="sp-gallery-label">
                <Icon name="expand" />

                {images.length > 1
                  ? `View Gallery (${images.length})`
                  : "View Preview"}
              </span>
            </span>

          </button>

        </div>
      </div>

      {/* =====================================
          PROJECT SCREENSHOT MODAL
      ===================================== */}

      <dialog
        ref={dialogRef}
        className="sp-dialog"
        aria-labelledby={`gallery-${project.id}`}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeGallery();
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            changeImage(1);
          }

          if (event.key === "ArrowLeft") {
            event.preventDefault();
            changeImage(-1);
          }
        }}
      >

        <div className="sp-dialog-content">

          {/* MODAL HEADER */}

          <div className="sp-dialog-header">
            <h3 id={`gallery-${project.id}`}>
              {project.title}
            </h3>

            <button
              type="button"
              onClick={closeGallery}
              aria-label="Close preview"
            >
              ×
            </button>
          </div>

          {/* MODAL IMAGE */}

          <div className="sp-dialog-image">
            <SafeImage
              key={images[currentImage]}
              src={images[currentImage]}
              alt={`${project.title} screenshot ${currentImage + 1}`}
              lazy={false}
            />
          </div>

          {/* GALLERY NAVIGATION */}

          {images.length > 1 && (
            <div className="sp-gallery-controls">

              <button
                type="button"
                onClick={() => changeImage(-1)}
              >
                ‹ Previous
              </button>

              <span aria-live="polite">
                {currentImage + 1} / {images.length}
              </span>

              <button
                type="button"
                onClick={() => changeImage(1)}
              >
                Next ›
              </button>

            </div>
          )}

        </div>

      </dialog>

    </article>
  );
}

/* =========================================
   MAIN PROJECT SECTION
========================================= */

export default function Projects() {
  return (
    <section
      id="projects"
      className="sp-section"
      aria-labelledby="projects-title"
    >
      <div className="sp-container">

        {/* SECTION HEADING */}

        <header className="sp-heading">

          <p className="sp-eyebrow">
            REAL-WORLD RESULTS
          </p>

          <h2 id="projects-title">
            Featured Projects
          </h2>

          <p className="sp-description">
            See how I transform concepts into engaging
            digital experiences.
          </p>

        </header>

        {/* STICKY STACKING PROJECT CARDS */}

        <div className="sp-list">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </div>

      </div>
    </section>
  );
}