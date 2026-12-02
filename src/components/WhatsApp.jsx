import "./WhatsApp.css";

export default function WhatsApp() {
  const phoneNumber = "918657873118";

  const message = encodeURIComponent(
    "Hi Harshad! 👋\n\n" +
    "I recently came across your portfolio and was impressed by your projects, technical skills, and innovative approach to AI and software development.\n\n" +
    "I'm interested in connecting with you to discuss a potential opportunity, project collaboration, or working together on an exciting idea.\n\n" +
    "I'd love to discuss the details and explore how we can collaborate.\n\n" +
    "Looking forward to hearing from you!"
  );

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      className="whatsapp-floating"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Connect with me on WhatsApp"
    >
      {/* WhatsApp Logo */}

      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.149-.67.15-.197.297-.767.966-.94 1.164-.174.199-.347.224-.644.075-.297-.15-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.693.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12.04 2a9.94 9.94 0 0 0-8.6 14.94L2 22l5.19-1.36A9.94 9.94 0 1 0 12.04 2zm0 18.15a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.08.81.82-3-.2-.31a8.22 8.22 0 1 1 6.94 3.83z" />
      </svg>

      {/* Hover Tooltip */}

      <span className="whatsapp-tooltip">
        Let's Work Together!
      </span>
    </a>
  );
}