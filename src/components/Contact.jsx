import { useEffect, useState } from "react";
import emailjs from "@emailjs/browser";
import { getCalApi } from "@calcom/embed-react";

/* =====================================================
   ICONS
===================================================== */

function MailIcon() {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 11h18" />
      <path d="M8 15h.01M12 15h.01M16 15h.01M8 18h.01M12 18h.01" />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 2 11 13" />
      <path d="m22 2-7 20-4-9-9-4Z" />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .7a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.1c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.11-.77.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23A11.5 11.5 0 0 1 12 6.64c1.02 0 2.05.14 3.01.4 2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.49 5.92.43.37.81 1.1.81 2.22v3.17c0 .32.22.69.82.58A12 12 0 0 0 12 .7Z" />
    </svg>
  );
}

/* =====================================================
   CONTACT DETAILS
===================================================== */

const email = "harshadahire77@gmail.com";

const github =
  "https://github.com/harshadahire77";

/*
  Your Cal.com event:
  https://cal.com/harshad-ahire/harshad-ahire01

  For Cal popup we only use:
  harshad-ahire/harshad-ahire01
*/
const calEvent = "harshad-ahire/harshad-ahire01";

/* =====================================================
   CONTACT COMPONENT
===================================================== */

export default function Contact() {
  const [showModal, setShowModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  /* ===================================================
     CAL.COM POPUP
  =================================================== */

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

  /* ===================================================
     CLOSE CONTACT POPUP WITH ESC
  =================================================== */

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setShowModal(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  /* ===================================================
     DISABLE BACKGROUND SCROLL
  =================================================== */

  useEffect(() => {
    document.body.style.overflow =
      showModal ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [showModal]);

  /* ===================================================
     COPY EMAIL
  =================================================== */

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 1800);
    } catch (error) {
      console.error("Copy failed:", error);
    }
  };

  /* ===================================================
     EMAILJS SEND MESSAGE
  =================================================== */

  const handleSubmit = async (event) => {
    event.preventDefault();

    setIsSending(true);
    setStatus("");
    setErrorMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const templateParams = {
      from_name: formData.get("name"),
      from_email: formData.get("email"),
      subject: formData.get("subject"),
      message: formData.get("message"),
    };

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        templateParams,
        {
          publicKey:
            import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      );

      setStatus("success");

      form.reset();
    } catch (error) {
      console.error("EmailJS Error:", error);

      setErrorMessage(
        error?.text ||
          error?.message ||
          "Unable to send message."
      );

      setStatus("error");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <>
      {/* =================================================
          CONTACT SECTION
      ================================================= */}

      <section
        className="hx-contact-section"
        id="contact"
        aria-labelledby="hx-contact-title"
      >
        <div className="hx-contact-container">
          <div className="hx-contact-card">

            {/* LEFT */}

            <div className="hx-contact-copy">
              <h2 id="hx-contact-title">
                Got an idea? Let&apos;s team up and make it real.
              </h2>

              <p>
                Ready to bring your next project to life?
                Let&apos;s connect and discuss how I can help
                you achieve your goals.
              </p>
            </div>

            {/* RIGHT BUTTONS */}

            <div className="hx-contact-actions">

              {/* CONTACT ME */}

              <button
                type="button"
                className="hx-contact-primary"
                onClick={() => {
                  setStatus("");
                  setErrorMessage("");
                  setShowModal(true);
                }}
              >
                Contact me
                <MailIcon />
              </button>

              {/* =========================================
                  BOOK A CALL - CAL.COM POPUP
              ========================================= */}

              <button
                type="button"
                className="hx-contact-secondary"
                data-cal-namespace="book-a-call"
                data-cal-link={calEvent}
                data-cal-config='{"layout":"month_view"}'
              >
                <CalendarIcon />

                Book a Call
              </button>

            </div>
          </div>
        </div>
      </section>

      {/* =================================================
          CONTACT POPUP
      ================================================= */}

      {showModal && (
        <div
          className="hx-modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setShowModal(false);
            }
          }}
        >
          <div
            className="hx-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="hx-modal-title"
          >

            {/* CLOSE */}

            <button
              type="button"
              className="hx-modal-close"
              aria-label="Close contact form"
              onClick={() => setShowModal(false)}
            >
              ×
            </button>

            {/* HEADER */}

            <div className="hx-modal-header">
              <h2 id="hx-modal-title">
                Get in Touch
              </h2>

              <p>
                I&apos;m currently open to new opportunities.
                Send a message or choose another way to connect.
              </p>
            </div>

            {/* =================================================
                MODAL GRID
            ================================================= */}

            <div className="hx-modal-grid">

              {/* =================================================
                  LEFT FORM
              ================================================= */}

              <form
                className="hx-contact-form"
                onSubmit={handleSubmit}
              >
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  required
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  required
                />

                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  required
                />

                <textarea
                  name="message"
                  rows="6"
                  placeholder="Your Message"
                  required
                />

                {/* SEND */}

                <button
                  type="submit"
                  className="hx-send-button"
                  disabled={isSending}
                >
                  <SendIcon />

                  {isSending
                    ? "Sending..."
                    : "Send Message"}
                </button>

                {/* SUCCESS */}

                {status === "success" && (
                  <p className="hx-form-success">
                    ✓ Message sent successfully!
                  </p>
                )}

                {/* ERROR */}

                {status === "error" && (
                  <p className="hx-form-error">
                    Failed to send: {errorMessage}
                  </p>
                )}
              </form>

              {/* =================================================
                  RIGHT SIDE
              ================================================= */}

              <div className="hx-contact-direct">

                {/* EMAIL */}

                <div>
                  <h3>
                    Or reach out directly
                  </h3>

                  <div className="hx-email-box">
                    <span>
                      {email}
                    </span>

                    <button
                      type="button"
                      onClick={handleCopy}
                    >
                      {copied ? (
                        <>
                          ✓ Copied
                        </>
                      ) : (
                        <>
                          <CopyIcon />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* SOCIAL */}

                <div className="hx-social-area">
                  <h3>
                    Find me on social media
                  </h3>

                  <div className="hx-social-links">
                    <a
                      href={github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                    >
                      <GithubIcon />
                    </a>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      )}
    </>
  );
}