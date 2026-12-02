import { useEffect, useRef, useState } from "react";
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
  const carouselRef = useRef(null);
  const lastInteractionRef = useRef(0);
  const touchingRef = useRef(false);

  /* Review visibility */

  const reviews = testimonials.filter(
    (item) => import.meta.env.DEV || item.approved
  );

  const animated = reviews.length >= 3;

  /* =======================================
     MOBILE AUTOMATIC SCROLLING
  ======================================= */

  useEffect(() => {
    if (reviews.length < 2) return;

    const interval = window.setInterval(() => {
      const carousel = carouselRef.current;

      if (!carousel || document.hidden) return;

      const mobile = window.matchMedia(
        "(max-width: 768px), (hover: none)"
      ).matches;

      if (!mobile) return;

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reducedMotion) return;

      if (touchingRef.current) return;

      if (carousel.querySelector(":focus-visible")) {
        return;
      }

      if (
        Date.now() - lastInteractionRef.current < 6000
      ) {
        return;
      }

      const cards = Array.from(
        carousel.querySelectorAll(
          ".testimonials-group:not(.testimonials-duplicate) .testimonial-card"
        )
      );

      if (cards.length < 2) return;

      const carouselLeft =
        carousel.getBoundingClientRect().left;

      const positions = cards.map(
        (card) =>
          card.getBoundingClientRect().left -
          carouselLeft +
          carousel.scrollLeft
      );

      const maxScroll =
        carousel.scrollWidth - carousel.clientWidth;

      if (maxScroll <= 2) return;

      const nextPosition = positions.find(
        (position) =>
          position > carousel.scrollLeft + 10
      );

      if (
        carousel.scrollLeft >= maxScroll - 5 ||
        nextPosition === undefined
      ) {
        carousel.scrollTo({
          left: 0,
          behavior: "smooth",
        });
      } else {
        carousel.scrollTo({
          left: Math.min(nextPosition, maxScroll),
          behavior: "smooth",
        });
      }
    }, 6000);

    return () => {
      window.clearInterval(interval);
    };
  }, [reviews.length]);

  /* =======================================
     TOUCH INTERACTIONS
  ======================================= */

  function handleInteraction() {
    lastInteractionRef.current = Date.now();
  }

  function handleTouchStart() {
    touchingRef.current = true;
    handleInteraction();
  }

  function handleTouchEnd() {
    touchingRef.current = false;
    handleInteraction();
  }

  /* =======================================
     SECTION RENDER
  ======================================= */

  return (
    <section
      id="testimonials"
      className="testimonials-section"
      aria-labelledby="testimonials-title"
    >
      {/* Mobile Animation Fix */}

      <style>{`
        .testimonials-section {
          scroll-margin-top: 110px;
        }

        .testimonials-empty {
          max-width: 650px;
          margin: 30px auto 0;
          padding: 28px 24px;
          text-align: center;
          color: #a6afbd;
          font-size: 16px;
          line-height: 1.7;
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 24px;
          background: #141e2d;
        }

        @media (max-width: 768px), (hover: none) {

          .testimonials-section {
            scroll-margin-top: 90px;
          }

          .testimonials-section .testimonials-mask {
            display: block;
            width: 100%;
            overflow-x: auto;
            overflow-y: hidden;
            scroll-snap-type: x mandatory;
            scroll-padding-inline: 16px;
            scrollbar-width: none;
            -webkit-overflow-scrolling: touch;
            overscroll-behavior-x: contain;
            touch-action: pan-x pan-y;
            mask-image: none;
            -webkit-mask-image: none;
          }

          .testimonials-section
          .testimonials-mask::-webkit-scrollbar {
            display: none;
          }

          .testimonials-section .testimonials-track {
            display: flex;
            width: max-content;
            max-width: none;
            padding: 16px;
            margin: 0;
            animation: none !important;
            transform: none !important;
          }

          .testimonials-section .testimonials-group {
            display: flex;
            flex-wrap: nowrap;
            flex-shrink: 0;
            gap: 20px;
            width: max-content;
            margin: 0;
          }

          .testimonials-section .testimonials-duplicate {
            display: none !important;
          }

          .testimonials-section .testimonial-card {
            flex: 0 0 min(520px, calc(100vw - 32px));
            width: min(520px, calc(100vw - 32px));
            max-width: min(520px, calc(100vw - 32px));
            min-width: 0;
            min-height: 320px;
            height: auto;
            box-sizing: border-box;
            padding: 24px;
            scroll-snap-align: start;
            transform: none;
          }

          .testimonials-section .testimonial-card:hover {
            transform: none;
          }

          .testimonials-section .testimonial-person {
            display: flex;
            align-items: center;
            gap: 14px;
          }

          .testimonials-section .testimonial-avatar {
            width: 54px;
            height: 54px;
            flex-shrink: 0;
          }

          .testimonials-section .testimonial-person-info {
            min-width: 0;
          }

          .testimonials-section .testimonial-person-info h3 {
            font-size: 16px;
            overflow-wrap: anywhere;
          }

          .testimonials-section .testimonial-person-info p {
            font-size: 12px;
            line-height: 1.5;
          }

          .testimonials-section .testimonial-feedback {
            font-size: 15px;
            line-height: 1.75;
            overflow-wrap: anywhere;
          }
        }

        @media (prefers-reduced-motion: reduce) {

          .testimonials-section .testimonials-track {
            animation: none !important;
            transform: none !important;
          }

          .testimonials-section .testimonials-mask {
            overflow-x: auto;
            scroll-behavior: auto;
          }

          .testimonials-section .testimonials-duplicate {
            display: none !important;
          }

          .testimonials-section .testimonial-card {
            transition: none;
          }

          .testimonials-section .testimonial-card:hover {
            transform: none;
          }
        }
      `}</style>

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

      {reviews.length > 0 ? (
        <div
          ref={carouselRef}
          className={`testimonials-mask ${
            animated ? "is-animated" : "is-static"
          }`}
          aria-label="Testimonials carousel"
          tabIndex={0}
          onTouchStart={handleTouchStart}
          onTouchMove={handleInteraction}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchEnd}
          onWheel={handleInteraction}
          onPointerDown={handleInteraction}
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

            {/* Duplicate for Desktop Seamless Loop */}

            {animated && (
              <TestimonialGroup
                reviews={reviews}
                duplicate
              />
            )}
          </div>
        </div>
      ) : (
        <div className="testimonials-empty">
          Feedback and recommendations coming soon.
        </div>
      )}
    </section>
  );
}