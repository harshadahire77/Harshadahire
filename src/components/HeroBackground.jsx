const particles = [
  { size: 620, duration: 32, angle: 220, type: "star", scale: 34 },
  { size: 860, duration: 43, angle: 190, type: "star", scale: 72 },
  { size: 860, duration: 53, angle: 40, type: "star", scale: 30 },
  { size: 1120, duration: 63, angle: 285, type: "star", scale: 46 },
  { size: 620, duration: 47, angle: 125, type: "dot", scale: 9 },
  { size: 1120, duration: 73, angle: 350, type: "dot", scale: 12 },
];

export default function HeroBackground() {
  return (
    <div className="orbital-background" aria-hidden="true">
      <div className="orbital-center">
        {[620, 860, 1120, 1380].map((size) => (
          <div
            className="orbital-ring"
            key={size}
            style={{ "--diameter": `${size}px` }}
          />
        ))}

        {particles.map((particle, index) => (
          <div
            className="orbital-track"
            key={index}
            style={{
              "--diameter": `${particle.size}px`,
              "--duration": `${particle.duration}s`,
              "--start-angle": `${particle.angle}deg`,
              "--particle-size": `${particle.scale}px`,
            }}
          >
            <div className="orbital-position">
              {particle.type === "star" ? (
                <svg
                  className="orbital-star"
                  viewBox="0 0 100 100"
                  fill="currentColor"
                  focusable="false"
                >
                  <path d="M50 0C58 33 67 42 100 50C67 58 58 67 50 100C42 67 33 58 0 50C33 42 42 33 50 0Z" />
                </svg>
              ) : (
                <span className="orbital-dot" />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}