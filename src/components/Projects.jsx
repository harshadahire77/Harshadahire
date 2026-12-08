import { useEffect, useRef, useState } from "react";
import "./Projects.css";

const projects = [
  /* =========================================
     NAAP BOL - HACKATHON PROJECT
  ========================================= */

  {
    id: 7,
    label: "HACKATHON · VOICE AI",
    year: "2026",
    title: "Naap Bol",
    detailTitle: "Naap Bol — Voice-First Tailoring Assistant",
    tagline: "Speak. Save. Sew.",
    description:
      "Naap Bol helps neighbourhood tailors in India record alteration orders by voice while their hands are busy pinning fabric. Tailors can speak in Marathi, Hindi, or English, review garment details and pickup dates, and correct measurements before saving.",

    features: [
      "Marathi, Hindi and English voice orders using Sarvam AI",
      "Editable measurements, spoken confirmation and a digital measurement book",
      "Upcoming pickup search and WhatsApp order receipts",
    ],

    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Sarvam AI",
      "Clerk",
      "Dexie.js",
      "IndexedDB",
    ],


    demo: "https://naap-bol.vercel.app/",
    github: "https://github.com/harshadahire77/naap-bol",

    note: "Hackathon theme: Livelihoods and Small Business",

    details: [
      "During a fitting, a tailor can say, ‘Pink top, shorten both sleeves by two inches, pickup Friday.’ Naap Bol uses Sarvam AI to transcribe the instruction and turn it into an editable order card.",
      "If the customer asks for one inch instead, the tailor can update the measurement and hear the corrected order aloud before confirming it.",
      "A digital measurement book keeps previous fittings available for future visits. A saved sleeve length of 18 inches stays separate from a one-time instruction like ‘shorten by one inch.’",
      "Tailors can also search upcoming pickups and share order receipts through WhatsApp.",
    ],
  },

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


    demo: "https://datafix-ai.streamlit.app/",
    github: "https://github.com/harshadahire77/DataFix-AI",

    note: "Public demo uses synthetic datasets and offline planning. Full Gemini-powered investigations are available locally.",
  },

  /* =========================================
     CURRENCYFLOW
  ========================================= */

  {
    id: 8,
    label: "FINTECH · FULL STACK",
    year: "2026",
    title: "CurrencyFlow",
    detailTitle: "CurrencyFlow — Currency Exchange & Analytics Platform",
    tagline: "Currency Exchange & Analytics Platform",
    description:
      "A full-stack currency exchange and analytics platform for converting currencies, exploring exchange-rate trends, tracking conversion activity and managing personalized rate alerts.",

    features: [
      "Currency conversion and interactive exchange-rate trend charts",
      "Saved currency pairs, conversion history and personalized rate alerts",
      "Clerk authentication, analytics dashboard and CSV export",
    ],

    stack: [
      "Java",
      "Maven",
      "JavaScript",
      "HTML",
      "CSS",
      "Clerk",
      "PostgreSQL",
      "REST APIs",
      "Docker",
      "GitHub Actions",
    ],

    demo: "https://currencyflow01.vercel.app/",
    github: "https://github.com/harshadahire77/CurrencyFlow",

    details: [
      "Explore exchange-rate trends across 7-day, 30-day, 90-day and 365-day periods.",
      "Save preferred currency pairs, review conversion history, view statistics and export data as CSV.",
      "The responsive dashboard supports light and dark themes, with Clerk-based authentication and a Java backend connected through REST APIs.",
      "Frontend hosted on Vercel; backend hosted on Render.",
    ],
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


    demo: "https://sharvix-technologies.vercel.app/",
    github: "",
  },
];

function Icon({ name }) {
  const paths = {
    folder: <><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" /><path d="m9 12-2 2 2 2m6-4 2 2-2 2m-2-5-2 6" /></>,
    check: <><circle cx="12" cy="12" r="9" /><path d="m8 12 3 3 5-6" /></>,
    arrow: <path d="M7 17 17 7M7 7h10v10" />,
    code: <path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16" />,
  };
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

function ProjectCard({ project, index }) {
  const dialogRef = useRef(null);
  

  return (
    <article className="pt-card" style={{ "--card-index": index }} aria-labelledby={`pt-title-${project.id}`}>
      <div className="pt-top">
        <span className="pt-folder"><Icon name="folder" /></span>
        <span className="pt-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <div className="pt-meta">{project.label}{project.year && ` · ${project.year}`}</div>
      <h3 id={`pt-title-${project.id}`}>{project.title}</h3>
      {project.tagline && <p className="pt-tagline">{project.tagline}</p>}
      <ul className="pt-features">
        {project.features.map((feature) => (
          <li key={feature}><Icon name="check" /><span>{feature}</span></li>
        ))}
      </ul>
      {project.stack.length > 0 && (
        <div className="pt-tech">
          <p>TECH STACK</p>
          <ul className="pt-stack" aria-label="Technology stack">
            {project.stack.map((tech) => <li key={tech}>{tech}</li>)}
          </ul>
        </div>
      )}
      {project.note && <p className="pt-note">{project.note}</p>}
      <div className="pt-actions">
        {project.demo && <a className="pt-live" href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} live site`}>Live Site <Icon name="arrow" /></a>}
        {project.github && <a className="pt-secondary" href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} source code`}>Code <Icon name="code" /></a>}
        <button type="button" className="pt-secondary" onClick={() => dialogRef.current?.showModal()}>View Details</button>
      </div>
      {
        <dialog ref={dialogRef} className="pt-dialog" aria-labelledby={`pt-detail-${project.id}`} onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}>
          <div className="pt-dialog-inner">
            <header className="pt-dialog-header">
              <h3 id={`pt-detail-${project.id}`}>{project.detailTitle || project.title}</h3>
              <button type="button" className="pt-close" aria-label="Close project details" onClick={() => dialogRef.current?.close()}>×</button>
            </header>
            {project.tagline && <p className="pt-tagline">{project.tagline}</p>}
            {project.description && <p>{project.description}</p>}
            <ul className="pt-dialog-features">{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
            {(project.details || []).map((paragraph, i) => <p key={i}>{paragraph}</p>)}
            {project.stack.length > 0 && <div className="pt-tech">
              <p>TECH STACK</p>
              <ul className="pt-stack">{project.stack.map((tech) => <li key={tech}>{tech}</li>)}</ul>
            </div>}
            {project.note && <p className="pt-note">{project.note}</p>}
          </div>
        </dialog>
      }
    </article>
  );
}

export default function Projects() {
  const gridRef = useRef(null);
  const [stackMode, setStackMode] = useState("");

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const mobile = window.matchMedia("(max-width: 960px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      const cards = Array.from(grid.children);
      const navbar = document.querySelector(".ha-navbar, .floating-nav");
      const navBottom = navbar?.getBoundingClientRect().bottom;
      const top = Math.ceil(navBottom > 0 ? navBottom + 12 : (mobile.matches ? 80 : 110));
      const step = mobile.matches ? 3 : 6;
      grid.style.setProperty("--stack-top", `${top}px`);
      grid.style.setProperty("--stack-step", `${step}px`);
      const height = Math.max(0, ...cards.map(card => card.offsetHeight));
      // Keep the entire card and all actions accessible at every screen size.
      const viewport = Math.min(window.innerHeight, window.visualViewport?.height || window.innerHeight);
      const fits = height > 0 && height + top + (cards.length - 1) * step + 12 <= viewport;
      setStackMode(!reduced.matches && fits ? "is-stacked" : "");
    };
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(update) : null;
    observer?.observe(grid);
    const navbar = document.querySelector(".ha-navbar, .floating-nav");
    if (navbar) observer?.observe(navbar);
    Array.from(grid.children).forEach(card => observer?.observe(card));
    window.addEventListener("resize", update);
    window.visualViewport?.addEventListener("resize", update);
    mobile.addEventListener("change", update);
    reduced.addEventListener("change", update);
    update();
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", update);
      window.visualViewport?.removeEventListener("resize", update);
      mobile.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
    };
  }, []);

  return (
    <section id="projects" className="pt-section" aria-labelledby="projects-title">
      <div className="pt-container">
        <header className="pt-heading">
          <p className="pt-eyebrow">REAL-WORLD RESULTS</p>
          <h2 id="projects-title">Featured Projects</h2>
          <p className="pt-description">See how I transform concepts into engaging digital experiences.</p>
        </header>
        <div ref={gridRef} className={`pt-grid${stackMode ? ` ${stackMode}` : ""}`}>
          {projects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}
        </div>
      </div>
    </section>
  );
}
