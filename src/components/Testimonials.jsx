import { useState } from "react";
import "./Testimonials.css";

/* =========================================
   TESTIMONIAL DATA
========================================= */

const testimonials = [
  {
    id: 1,
    name: "Chetana Ahire",
    role: "Electrical Engineer",
    image: "/testimonials/chetana.png",
    text: "Watching his journey in technology has been truly inspiring. From exploring programming concepts to building intelligent applications, his progress reflects curiosity, patience, and determination. What stands out most is his enthusiasm for learning something new and turning creative ideas into practical solutions.",
    approved: false,
  },

  {
    id: 2,
    name: "Lokhande Mangesh",
    role: "Operations & Team Oversight @ JSW Steel",
    image: "/testimonials/mangesh.png",
    text: "Discipline, adaptability, and ownership are qualities that make a professional stand out. I appreciate his willingness to take on challenges and continuously improve his abilities. His approach towards learning and problem-solving reflects a positive attitude and a promising professional mindset.",
    approved: false,
  },

  {
    id: 3,
    name: "G. B. Katkade",
    role: "HOD, Comp. Dept. @ K. K. Wagh Polytechnic, Nashik",
    image: "/testimonials/katkade.png",
    text: "It is always encouraging to see students explore technology beyond the academic curriculum. His interest in software engineering, artificial intelligence, and practical project development reflects a strong desire to learn. I look forward to seeing him continue developing his technical abilities and growing as an engineer.",
    approved: false,
  },

  {
    id: 4,
    name: "M. N. Jadhav",
    role: "Project Mentor",
    image: "/testimonials/jadhav.png",
    text: "What impressed me most was his approach to transforming ideas into working projects. Rather than simply following conventional solutions, he shows an interest in exploring alternatives and understanding the underlying technology. His openness to feedback and enthusiasm for improving his work are valuable strengths.",
    approved: false,
  },

  {
    id: 5,
    name: "Jewellery Website Client",
    role: "Website Development Client",
    image: "/testimonials/client.png",
    text: "A business website needs more than just an attractive appearance. Understanding customer expectations, presenting products effectively, and creating a smooth browsing experience are equally important. His approach to website development reflects attention to these details and an understanding of how technology can support business needs.",
    approved: false,
  },

  {
    id: 6,
    name: "Yash Ahirrao",
    role: "Project Teammate",
    image: "/testimonials/yash.png",
    text: "Working together on projects is a great opportunity to exchange ideas and learn from each other. Harshad brings curiosity, energy, and a problem-solving attitude to technical discussions. His willingness to explore different approaches and tackle challenging problems makes him an enthusiastic teammate.",
    approved: false,
  },

  {
    id: 7,
    name: "Sushant More",
    role: "Data Engineer",
    image: "/testimonials/sushant.png",
    text: "DataFix AI is an interesting example of applying Agentic AI to a practical data engineering challenge. Combining intelligent repair planning, multi-agent orchestration, and data verification shows an appreciation of real-world data quality problems. Exploring projects like this is a valuable way to build practical AI engineering expertise.",
    approved: false,
  },
];

/* =========================================
   REVIEWER AVATAR
========================================= */

function ReviewerAvatar({ name, image }) {
  const [failed, setFailed] = useState(false);

  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <div className="testimonial-avatar">
      {image && !failed ? (
        <img
          src={image}
          alt=""
          loading="lazy"
          decoding="async"
          draggable={false}
          onError={() => setFailed(true)}
        />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  );
}

/* =========================================
   INDIVIDUAL TESTIMONIAL CARD
========================================= */

function TestimonialCard({
  testimonial,
  duplicate = false,
}) {
  return (
    <article
      className="testimonial-card"
      tabIndex={duplicate ? -1 : 0}
    >
      {/* Reviewer Profile */}

      <div className="testimonial-person">
        <ReviewerAvatar
          name={testimonial.name}
          image={testimonial.image}
        />

        <div className="testimonial-person-info">
          <h3>{testimonial.name}</h3>
          <p>{testimonial.role}</p>
        </div>
      </div>

      {/* Reviewer Feedback */}

      <blockquote className="testimonial-feedback">
        {testimonial.text}
      </blockquote>
    </article>
  );
}

/* =========================================
   TESTIMONIAL GROUP
========================================= */

function TestimonialGroup({
  reviews,
  duplicate = false,
}) {
  return (
    <div
      className={`testimonials-group ${
        duplicate ? "testimonials-duplicate" : ""
      }`}
      aria-hidden={duplicate ? true : undefined}
    >
      {reviews.map((testimonial) => (
        <TestimonialCard
          key={testimonial.id}
          testimonial={testimonial}
          duplicate={duplicate}
        />
      ))}
    </div>
  );
}

/* =========================================
   MAIN TESTIMONIALS SECTION
========================================= */

export default function Testimonials() {
  const reviews = testimonials.filter(
    (item) => import.meta.env.DEV || item.approved
  );

  if (reviews.length === 0) {
    return null;
  }

  const animated = reviews.length >= 3;

  return (
    <section
      id="testimonials"
      className="testimonials-section"
      aria-labelledby="testimonials-title"
    >
      {/* SECTION HEADING */}

      <header className="testimonials-heading">
        <p className="testimonials-eyebrow">
          TESTIMONIALS
        </p>

        <h2 id="testimonials-title">
          What people say about my work
        </h2>

        <p className="testimonials-description">
          Feedback from people I've worked with.
        </p>
      </header>

      {/* INFINITE SCROLLING TESTIMONIALS */}

      <div
        className={`testimonials-mask ${
          animated ? "is-animated" : "is-static"
        }`}
      >
        <div
          className="testimonials-track"
          style={{
            "--testimonial-duration":
              `${reviews.length * 6}s`,
          }}
        >
          {/* Original Testimonials */}

          <TestimonialGroup reviews={reviews} />

          {/* Duplicate for Seamless Loop */}

          {animated && (
            <TestimonialGroup
              reviews={reviews}
              duplicate
            />
          )}
        </div>
      </div>
    </section>
  );
}