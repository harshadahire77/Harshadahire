const words = [
  "INTELLIGENT",
  "RESPONSIVE",
  "AUTOMATED",
  "MAINTAINABLE",
  "IMPACTFUL",
  "INTERACTIVE",
  "SCALABLE",
  "OPTIMIZED",
  "SECURE",
  "EFFICIENT",
  "INNOVATIVE",
];

export default function Marquee() {
  return (
    <div
      className="developer-marquee"
      aria-label={words.join(", ")}
    >
      <div className="marquee-strip">
        <div className="marquee-track" aria-hidden="true">

          {[0, 1].map((group) => (
            <div
              className="marquee-group"
              key={group}
            >
              {words.map((word) => (
                <div
                  className="marquee-item"
                  key={word}
                >
                  <span>{word}</span>
                  <span className="marquee-star">✦</span>
                </div>
              ))}
            </div>
          ))}

        </div>
      </div>
    </div>
  );
}