const educationData = [
  {
    id: "01",
    logo: "/education/sanjivani-logo.png",
    degree: "B.Tech in Artificial Intelligence & Data Science",
    college: "Sanjivani University",
    location: "Kopargaon, Maharashtra",
    duration: "2026 — Present",
    status: "Currently Pursuing",
    type: "Undergraduate Degree",
    description:
      "Pursuing B.Tech in Artificial Intelligence & Data Science with a focus on AI, Machine Learning, Data Science, Software Development and modern web technologies.",
    subjects: ["AI & ML", "Data Science", "Web Development"],
  },
  {
    id: "02",
    logo: "/education/kkwagh-logo.png",
    degree: "Diploma in Computer Technology",
    college: "K.K. Wagh Polytechnic",
    location: "Nashik, Maharashtra",
    duration: "2023 — 2026",
    status: "81.71%",
    type: "Diploma",
    description:
      "Completed Diploma in Computer Technology with strong foundations in programming, databases, web development, computer networks and software engineering.",
    subjects: ["Programming", "Database", "Computer Networks"],
  },
];

export default function Education() {
  return (
    <section id="education" className="premium-education">
      {/* Background */}
      <div className="edu-bg-grid" />
      <div className="edu-glow edu-glow-one" />
      <div className="edu-glow edu-glow-two" />

      <div className="premium-edu-container">
        {/* Heading */}
        <div className="premium-edu-heading">
          <div className="edu-eyebrow">
            <span className="edu-eyebrow-dot" />
            MY ACADEMIC JOURNEY
          </div>

          <h2>
            Education <span>& Qualification</span>
          </h2>

          <p>
            A journey of continuous learning, technical growth and building
            strong foundations in computer science and artificial intelligence.
          </p>
        </div>

        {/* Education Timeline */}
        <div className="premium-edu-timeline">
          {educationData.map((education) => (
            <article className="premium-edu-card" key={education.id}>
              {/* Timeline Number */}
              <div className="edu-timeline-side">
                <div className="edu-number">
                  {education.id}
                </div>

                <div className="edu-line">
                  <span />
                </div>
              </div>

              {/* Card */}
              <div className="edu-card-inner">
                <div className="edu-card-top">
                  {/* College Details */}
                  <div className="edu-brand">
                    <div className="edu-logo-wrapper">
                      <img
                        src={education.logo}
                        alt={`${education.college} logo`}
                        className={`edu-logo-image ${
                          education.id === "01"
                            ? "edu-logo-sanjivani"
                            : "edu-logo-kkwagh"
                        }`}
                      />
                    </div>

                    <div className="edu-college-info">
                      <span className="edu-type">
                        {education.type}
                      </span>

                      <h3>
                        {education.degree}
                      </h3>

                      <h4>
                        {education.college}
                      </h4>

                      <div className="edu-location">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"
                            stroke="currentColor"
                            strokeWidth="1.8"
                          />

                          <circle
                            cx="12"
                            cy="10"
                            r="2.5"
                            stroke="currentColor"
                            strokeWidth="1.8"
                          />
                        </svg>

                        <span>
                          {education.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Duration */}
                  <div className="edu-duration">
                    <span className="edu-calendar-icon">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                      >
                        <rect
                          x="3"
                          y="5"
                          width="18"
                          height="16"
                          rx="3"
                          stroke="currentColor"
                          strokeWidth="1.7"
                        />

                        <path
                          d="M7 3v4M17 3v4M3 10h18"
                          stroke="currentColor"
                          strokeWidth="1.7"
                        />
                      </svg>
                    </span>

                    {education.duration}
                  </div>
                </div>

                {/* Divider */}
                <div className="edu-divider" />

                {/* Description */}
                <p className="edu-description">
                  {education.description}
                </p>

                {/* Bottom */}
                <div className="edu-card-bottom">
                  <div className="edu-tags">
                    {education.subjects.map((subject) => (
                      <span key={subject}>
                        {subject}
                      </span>
                    ))}
                  </div>

                  <div className="edu-result">
                    <span className="edu-result-dot" />

                    {education.status}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}