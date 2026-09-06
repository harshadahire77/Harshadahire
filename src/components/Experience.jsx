const experiences = [
  {
    id: "01",
    date: "Jun 2025 – Aug 2025",
    role: "Full Stack Java Intern",
    company: "Softcrowd Technologies",
    location: "Nashik, India",
    type: "MSBTE Industrial Training Program",

    certificate: "/certificates/softcrowd-certificate.png",

    points: [
      "Completed an MSBTE Industrial Training Program in Full Stack Java Programming, gaining practical exposure to full-stack application development.",
      "Gained hands-on experience in Java-based application development, frontend–backend integration, debugging and problem-solving.",
      "Worked with frontend and backend technologies while understanding complete application development workflows.",
      "Successfully completed the internship with Grade A for overall performance.",
    ],

    technologies: [
      "Java",
      "HTML",
      "CSS",
      "JavaScript",
      "MySQL",
      "Full Stack Development",
    ],
  },
];

function CertificateIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M7 3h7l4 4v14H7V3Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />

      <path
        d="M14 3v5h5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />

      <path
        d="M10 13h5M10 17h5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Experience() {
  return (
    <section
      id="experience"
      className="professional-experience"
    >
      <div className="professional-experience-container">

        {/* Heading */}
        <div className="professional-experience-heading">
          <p className="professional-experience-eyebrow">
            PROFESSIONAL JOURNEY
          </p>

          <h2>Experience</h2>

          <p>
            Practical experience that helped me strengthen my
            development, problem-solving and full-stack programming
            skills.
          </p>
        </div>

        {/* Timeline */}
        <div className="experience-timeline">
          <div className="experience-timeline-line" />

          {experiences.map((experience, index) => (
            <article
              key={experience.id}
              className={`timeline-item ${
                index % 2 === 0
                  ? "timeline-left"
                  : "timeline-right"
              }`}
            >
              <span className="timeline-dot" />

              <div className="experience-timeline-card">

                {/* Date */}
                <p className="experience-date">
                  {experience.date}
                </p>

                {/* Role */}
                <h3>{experience.role}</h3>

                {/* Company */}
                <div className="experience-company">
                  <strong>{experience.company}</strong>

                  <span>•</span>

                  <span>{experience.location}</span>
                </div>

                {/* Internship Type */}
                <p
                  style={{
                    margin: "12px 0 0",
                    color: "#5eead4",
                    fontSize: "13px",
                    fontWeight: "600",
                  }}
                >
                  {experience.type}
                </p>

                {/* Points */}
                <ul className="experience-points">
                  {experience.points.map((point) => (
                    <li key={point}>
                      {point}
                    </li>
                  ))}
                </ul>

                {/* Technologies */}
                <div className="experience-tech">
                  {experience.technologies.map(
                    (technology) => (
                      <span key={technology}>
                        {technology}
                      </span>
                    )
                  )}
                </div>

                {/* Certificate Button */}
                {experience.certificate && (
                  <a
                    href={experience.certificate}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="experience-certificate"
                  >
                    <CertificateIcon />

                    View Certificate

                    <span>↗</span>
                  </a>
                )}

                {/* Decoration */}
                <span
                  className="experience-decoration"
                  aria-hidden="true"
                >
                  ✦
                </span>

              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}