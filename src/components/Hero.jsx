import { useEffect, useState } from "react";
import { getCalApi } from "@calcom/embed-react";
import HeroBackground from "./HeroBackground";

export default function Hero() {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    (async function () {
      const cal = await getCalApi({
        namespace: "book-a-call",
      });

      cal("ui", {
        hideEventTypeDetails: false,
        layout: "month_view",
      });
    })();
  }, []);

  return (
    <section
      className="hero"
      id="home"
      aria-labelledby="hero-title"
    >
      <HeroBackground />

      <div className="hero-content">
        {/* Avatar */}
        <div className="hero-avatar-wrapper">
          {imageFailed ? (
            <div
              className="avatar-fallback"
              role="img"
              aria-label="Harshad Ahire"
            >
              HA
            </div>
          ) : (
            <img
              className="hero-avatar"
              src="/avatar.png"
              alt="Harshad's developer avatar"
              width="120"
              height="120"
              onError={() => setImageFailed(true)}
            />
          )}
        </div>

        {/* Available for Work */}
        <div className="availability-badge">
          <span
            className="availability-dot-wrap"
            aria-hidden="true"
          >
            <span className="availability-dot"></span>
          </span>

          <span>Available for Work</span>
        </div>

        {/* Heading */}
        <h1 id="hero-title">
          Hey there, I’m{" "}
          <span className="gradient-text">
            Harshad Ahire
          </span>
        </h1>

        {/* Role */}
        <p className="hero-role">
          Web Developer & AI Enthusiast
        </p>

        {/* Description */}
        <p className="hero-description">
          I’m an AI and Data Science student building web applications
          and exploring intelligent solutions. I enjoy turning ideas
          into useful digital experiences.
        </p>

        {/* Buttons */}
        <div className="hero-actions">
          {/* Check Resume */}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hero-btn resume-btn"
          >
            <span>Check Resume</span>

            <svg
              className="arrow-icon"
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

          {/* Book a Call */}
          <button
            type="button"
            className="hero-btn call-btn"
            data-cal-namespace="book-a-call"
            data-cal-link="harshad-ahire/15min"
            data-cal-config='{"layout":"month_view"}'
          >
            <svg
              className="calendar-icon"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="3"
                y="5"
                width="18"
                height="16"
                rx="2"
                stroke="currentColor"
                strokeWidth="2"
              />

              <path
                d="M16 3V7"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />

              <path
                d="M8 3V7"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />

              <path
                d="M3 10H21"
                stroke="currentColor"
                strokeWidth="2"
              />

              <circle
                cx="8"
                cy="14"
                r="1"
                fill="currentColor"
              />

              <circle
                cx="12"
                cy="14"
                r="1"
                fill="currentColor"
              />

              <circle
                cx="16"
                cy="14"
                r="1"
                fill="currentColor"
              />

              <circle
                cx="8"
                cy="18"
                r="1"
                fill="currentColor"
              />

              <circle
                cx="12"
                cy="18"
                r="1"
                fill="currentColor"
              />
            </svg>

            <span>Book a Call</span>
          </button>
        </div>
      </div>
    </section>
  );
}