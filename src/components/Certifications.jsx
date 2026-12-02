import { useEffect, useMemo, useState } from "react";
import "./Certifications.css";

// LinkedIn post URLs supplied by the portfolio owner.
// Add more entries here as you publish additional certificate posts.
const linkedInPosts = {
  "oracle-agentic": "https://lnkd.in/p/gxEPUcxn",
  "ibm-ai": "https://lnkd.in/p/gupP6qzT",
  "google-genai": "https://lnkd.in/p/gG7nmYvh",
  "google-llm": "https://lnkd.in/p/gaNSKNgc",
  "google-agents": "https://lnkd.in/p/ghkNQZRi",
  "ai-bootcamp": "https://lnkd.in/p/gQpT8p3Y",
};

// Add an official credential URL to `credential` only when you have it.
const certifications = [
  { id: "oracle-agentic", title: "Agentic AI Certified Foundations Associate", issuer: "Oracle University", date: "October 2026", category: "AI & Agents", brand: "oracle", credential: "" },
  { id: "ibm-ai", title: "Artificial Intelligence Fundamentals", issuer: "IBM SkillsBuild", date: "October 2026", category: "AI Fundamentals", brand: "ibm", credential: "" },
  ...[
    ["google-genai", "Introduction to Generative AI", "Generative AI"],
    ["google-llm", "Introduction to Large Language Models", "Generative AI"],
    ["google-agents", "Introduction to AI Agents", "AI & Agents"],
  ].map(([id, title, category]) => ({ id, title, category, issuer: "Google", date: "October 2026", brand: "google", credential: "" })),
];

const achievements = [
  { id: "ai-bootcamp", title: "Build with AI Bootcamp", issuer: "Pune, Maharashtra", date: "October 2026", category: "Participation", description: "Participated in a bootcamp focused on building with artificial intelligence." },
];

const entries = [
  ...certifications.map((item) => ({ ...item, type: "certification" })),
  ...achievements.map((item) => ({ ...item, type: "achievement" })),
];
const filters = [
  { id: "all", title: "All" },
  { id: "certification", title: "Certifications" },
  { id: "achievement", title: "Achievements" },
];

function Icon({ name, ...props }) {
  const paths = {
    award: <><circle cx="12" cy="8" r="5"/><path d="m9 12-2 9 5-3 5 3-2-9"/></>,
    arrow: <path d="M7 17 17 7M7 7h10v10"/>,
    back: <path d="m12 19-7-7 7-7M5 12h14"/>,
    search: <><circle cx="11" cy="11" r="7"/><path d="m16 16 4 4"/></>,
    linkedin: <><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7h.01M12 17v-7M12 13a3 3 0 0 1 6 0v4"/></>,
    trophy: <><path d="M8 3h8v7a4 4 0 0 1-8 0V3ZM8 5H4v2a4 4 0 0 0 4 4M16 5h4v2a4 4 0 0 1-4 4M12 14v5M8 21h8"/></>,
  };
  return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name]}</svg>;
}

function CredentialCard({ item }) {
  const isCert = item.type === "certification";
  const linkedIn = linkedInPosts[item.id];
  const url = linkedIn || (isCert ? item.credential : item.link);
  const label = linkedIn ? "View LinkedIn Post" : isCert ? "View credential" : item.linkLabel || "View details";
  const Card = url ? "a" : "article";
  const linkProps = url ? {
    href: url,
    target: "_blank",
    rel: "noopener noreferrer",
    "aria-label": `${item.title} — ${label} (opens in a new tab)`,
  } : {};

  return (
    <Card className={`ha-cert-card${url ? " ha-cert-card-link" : ""}`} {...linkProps}>
      <div className="ha-cert-card-top">
        <div className={`ha-cert-symbol ha-cert-${item.brand || "achievement"}`} aria-hidden="true">
          {isCert ? ({ oracle: "O", ibm: "IBM", google: "G" }[item.brand] || <Icon name="award" />) : <Icon name="trophy" />}
        </div>
        <span className="ha-cert-kind">{item.category}</span>
      </div>
      <p className="ha-cert-issuer">{item.issuer}</p>
      <h2>{item.title}</h2>
      {item.description && <p className="ha-cert-copy">{item.description}</p>}
      <div className="ha-cert-card-bottom">
        <span>{item.date}</span>
        {url && (
          <span className="ha-cert-card-cta">
            {linkedIn && <Icon name="linkedin" />}
            {label}<Icon name="arrow" />
          </span>
        )}
      </div>
    </Card>
  );
}

export default function Certifications() {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  useEffect(() => {
    const previous = document.title;
    document.title = "Certifications & Achievements | Harshad Ahire";
    return () => { document.title = previous; };
  }, []);
  const results = useMemo(() => {
    const q = search.trim().toLowerCase();
    return entries.filter((item) => (filter === "all" || item.type === filter) &&
      [item.title, item.issuer, item.category, item.date, item.description || ""].join(" ").toLowerCase().includes(q));
  }, [filter, search]);
  const issuers = new Set(certifications.map((item) => item.issuer)).size;
  return (
    <main className="ha-cert-page">
      <div className="ha-cert-wrap">
        <div className="ha-cert-topbar">
          <a className="ha-cert-back" href="/"><Icon name="back" /> Back to Portfolio</a>
          <a className="ha-cert-profile" href="https://www.linkedin.com/in/harshad-ahire/" target="_blank" rel="noopener noreferrer">LinkedIn <Icon name="arrow" /></a>
        </div>
        <header className="ha-cert-hero">
          <span className="ha-cert-eyebrow"><Icon name="award" /> PROFESSIONAL DEVELOPMENT</span>
          <h1>Certifications <span>&amp; Achievements</span></h1>
          <p>Selected highlights from my journey of continuous learning, technical growth and practical innovation.</p>
        </header>
        <div className="ha-cert-stats" aria-label="Credential summary">
          {[ [certifications.length, "Certifications"], [issuers, "Credential issuers"], [achievements.length, "Achievement entries"] ].map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}
        </div>
        <div className="ha-cert-tools">
          <div className="ha-cert-filters" role="group" aria-label="Filter credentials">
            {filters.map((item) => <button type="button" key={item.id} aria-pressed={filter === item.id} onClick={() => setFilter(item.id)}>{item.title}</button>)}
          </div>
          <label className="ha-cert-search"><Icon name="search" /><input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search credentials..." aria-label="Search credentials" /></label>
        </div>
        <p className="ha-cert-count" role="status">Showing {results.length} of {entries.length} entries</p>
        {results.length ? <div className="ha-cert-grid">{results.map((item) => <CredentialCard key={item.id} item={item} />)}</div> : <div className="ha-cert-empty"><h2>No matching entries</h2><p>Try another keyword or filter.</p><button type="button" onClick={() => { setSearch(""); setFilter("all"); }}>Reset filters</button></div>}
        <section className="ha-cert-more" aria-labelledby="ha-cert-more-title">
          <div className="ha-cert-more-icon"><Icon name="linkedin" /></div>
          <div className="ha-cert-more-content">
            <span className="ha-cert-more-kicker">CONTINUOUS LEARNING</span>
            <h2 id="ha-cert-more-title">There's More to My Learning Journey.</h2>
            <p>These are selected highlights of my professional development. Explore my LinkedIn profile for more certifications, achievements and learning updates.</p>
          </div>
          <a className="ha-cert-more-link" href="https://www.linkedin.com/in/harshad-ahire/" target="_blank" rel="noopener noreferrer">
            <Icon name="linkedin" /> Explore More on LinkedIn <Icon name="arrow" />
          </a>
        </section>
        <footer className="ha-cert-bottom"><p>© {new Date().getFullYear()} All rights reserved.</p><a href="/">Back to Portfolio <Icon name="arrow" /></a></footer>
      </div>
    </main>
  );
}
