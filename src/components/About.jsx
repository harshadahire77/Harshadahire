import { useState } from "react";

/* ==========================================
   TOOLBOX ROW 1
========================================== */

const row1 = [
  // Programming Languages
  { name: "Java", icon: "openjdk", color: "ED8B00" },
  { name: "Python", icon: "python", color: "3776AB" },
  { name: "SQL", custom: "SQL", color: "60A5FA" },
  { name: "JavaScript (ES6+)", icon: "javascript", color: "F7DF1E" },
  { name: "TypeScript", icon: "typescript", color: "3178C6" },

  // Frontend
  { name: "React.js", icon: "react", color: "61DAFB" },
  { name: "Next.js", icon: "nextdotjs", color: "FFFFFF" },
  { name: "HTML5", icon: "html5", color: "E34F26" },
  { name: "CSS3", custom: "CSS", color: "1572B6" },
  { name: "Tailwind CSS", icon: "tailwindcss", color: "06B6D4" },

  // Backend & APIs
  { name: "Node.js", icon: "nodedotjs", color: "339933" },
  { name: "Express.js", icon: "express", color: "FFFFFF" },
  { name: "FastAPI", icon: "fastapi", color: "009688" },
  { name: "REST APIs", custom: "API", color: "5EEAD4" },
  { name: "Swagger", icon: "swagger", color: "85EA2D" },
  { name: "JWT Authentication", custom: "JWT", color: "C084FC" },

  // Databases
  { name: "MongoDB", icon: "mongodb", color: "47A248" },
  { name: "MySQL", icon: "mysql", color: "4479A1" },
  { name: "PostgreSQL", icon: "postgresql", color: "4169E1" },
  { name: "Supabase", icon: "supabase", color: "3ECF8E" },
];

/* ==========================================
   TOOLBOX ROW 2
========================================== */

const row2 = [
  // AI & Machine Learning
  { name: "NumPy", icon: "numpy", color: "4DABCF" },
  { name: "Pandas", icon: "pandas", color: "A78BFA" },
  { name: "Scikit-learn", icon: "scikitlearn", color: "F7931E" },
  { name: "TensorFlow", icon: "tensorflow", color: "FF6F00" },
  { name: "PyTorch", icon: "pytorch", color: "EE4C2C" },
  { name: "OpenCV", icon: "opencv", color: "5C3EE8" },

  { name: "Machine Learning", custom: "ML", color: "5EEAD4" },
  { name: "Deep Learning", custom: "DL", color: "A78BFA" },
  { name: "Natural Language Processing", custom: "NLP", color: "38BDF8" },
  { name: "Artificial Intelligence", custom: "AI", color: "6EE7B7" },

  // Data Analytics
  { name: "Exploratory Data Analysis (EDA)", custom: "EDA", color: "60A5FA" },
  { name: "Data Cleaning", custom: "✦", color: "5EEAD4" },
  { name: "Data Transformation", custom: "⇄", color: "C084FC" },
  { name: "Statistical Analysis", custom: "Σ", color: "FBBF24" },

  // Data Visualization & BI
  { name: "Power BI", custom: "BI", color: "F2C811" },
  { name: "Microsoft Excel", custom: "XL", color: "21A366" },
  { name: "Matplotlib", custom: "▥", color: "60A5FA" },
  { name: "Seaborn", custom: "≈", color: "38BDF8" },

  // Tools & Platforms
  { name: "Git", icon: "git", color: "F05032" },
  { name: "GitHub", icon: "github", color: "FFFFFF" },
  { name: "Vercel", icon: "vercel", color: "FFFFFF" },
  { name: "Render", icon: "render", color: "FFFFFF" },
  { name: "Jupyter Notebook", icon: "jupyter", color: "F37626" },
  { name: "Google Colab", icon: "googlecolab", color: "F9AB00" },
  { name: "Postman", icon: "postman", color: "FF6C37" },
];

/* ==========================================
   HOBBIES & INTERESTS
========================================== */

const hobbies = [
  { name: "Gaming", icon: "🎮" },
  { name: "Tinkering", icon: "💻" },
  { name: "Traveling", icon: "🌍" },
  { name: "Chess", icon: "♟️" },
  { name: "Reading", icon: "📚" },
  { name: "Photography", icon: "📷" },
  { name: "Meditation", icon: "🧘" },
  { name: "Coffee", icon: "☕" },
  { name: "Music", icon: "🎧" },
  { name: "Hiking", icon: "🥾" },
  { name: "Cooking", icon: "🍳" },
  { name: "Fitness", icon: "🏋️" },
];

/* ==========================================
   PIXEL PERFECT GAME DATA
========================================== */

const games = [
  {
    name: "Valorant",
    image: "/images/games/valorant.png",
    className: "pixel-game-valorant",
    fallback: "V",
    color: "#FF4655",
  },
  {
    name: "Chess",
    image: "/images/games/chess.png",
    className: "pixel-game-chess",
    fallback: "♟",
    color: "#81B64C",
  },
  {
    name: "CS:GO",
    image: "/images/games/csgo.png",
    className: "pixel-game-csgo",
    fallback: "CS",
    color: "#FFB72B",
  },
  {
    name: "GTA V",
    image: "/images/games/gta5.png",
    className: "pixel-game-gta",
    fallback: "V",
    color: "#79B36A",
  },
];

/* ==========================================
   TECHNOLOGY ICON
========================================== */

function ToolIcon({ tool }) {
  const [failed, setFailed] = useState(false);

  if (tool.custom || !tool.icon || failed) {
    return (
      <span
        className="about-custom-tool-icon"
        style={{
          color: `#${tool.color || "FFFFFF"}`,
        }}
        aria-hidden="true"
      >
        {tool.custom ||
          tool.name.slice(0, 2).toUpperCase()}
      </span>
    );
  }

  return (
    <img
      src={`https://cdn.simpleicons.org/${tool.icon}/${tool.color}`}
      alt=""
      className="about-tool-icon"
      decoding="async"
      draggable={false}
      onError={() => setFailed(true)}
    />
  );
}

/* ==========================================
   TECHNOLOGY PILL
========================================== */

function ToolPill({ tool }) {
  return (
    <div
      className="about-tool-pill"
      title={tool.name}
    >
      <ToolIcon tool={tool} />
      <span>{tool.name}</span>
    </div>
  );
}

/* ==========================================
   INFINITE SCROLLING TOOLBOX
========================================== */

function MarqueeRow({ tools, second = false }) {
  return (
    <div
      className="about-marquee"
      tabIndex={0}
      aria-label={
        second
          ? "AI, data science and developer tools"
          : "Programming and full-stack technologies"
      }
    >
      <div
        className={`about-marquee-inner ${
          second ? "about-marquee-second" : ""
        }`}
        style={{
          "--toolbox-duration": `${tools.length * 1.8}s`,
        }}
      >
        {/* Original Row */}

        <div className="about-tool-set">
          {tools.map((tool) => (
            <ToolPill
              key={`first-${tool.name}`}
              tool={tool}
            />
          ))}
        </div>

        {/* Duplicate Row for Infinite Scrolling */}

        <div
          className="about-tool-set"
          aria-hidden="true"
        >
          {tools.map((tool) => (
            <ToolPill
              key={`second-${tool.name}`}
              tool={tool}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ==========================================
   GAMING ICON WITH GAME NAME TOOLTIP
========================================== */

function GameIcon({ game }) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`pixel-game-icon ${game.className}`}
      tabIndex={0}
      role="img"
      aria-label={game.name}
    >
      {/* Gaming Logo */}

      {!failed ? (
        <img
          src={game.image}
          alt=""
          draggable={false}
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        <span
          className="pixel-game-fallback"
          style={{
            color: game.color,
            fontSize: "30px",
            fontWeight: 800,
            lineHeight: 1,
          }}
          aria-hidden="true"
        >
          {game.fallback}
        </span>
      )}

      {/* Game Name - Appears on Hover */}

      <span
        className="pixel-game-tooltip"
        aria-hidden="true"
      >
        {game.name}
      </span>
    </div>
  );
}

/* ==========================================
   PIXEL PERFECT CARD
========================================== */

function PixelPerfectCard() {
  const [characterFailed, setCharacterFailed] =
    useState(false);

  return (
    <article className="video-pixel-card">

      {/* Heading */}

      <div className="video-card-heading">
        <span
          className="video-spark"
          aria-hidden="true"
        >
          ✦
        </span>

        <h3>Pixel Perfect</h3>
      </div>

      <p className="video-card-subtitle">
        From headshots to checkmates.
      </p>

      {/* Interactive Character Stage */}

      <div
        className="pixel-stage"
        tabIndex={0}
        aria-label="Explore my favorite games"
      >
        {/* Background Glow */}

        <div
          className="pixel-glow"
          aria-hidden="true"
        />

        {/* Cypher Character */}

        {!characterFailed ? (
          <img
            src="/images/pixel-character.png"
            alt="Cypher from Valorant"
            className="pixel-character-img"
            loading="lazy"
            decoding="async"
            draggable={false}
            onError={() => setCharacterFailed(true)}
          />
        ) : (
          <span
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              fontSize: "64px",
            }}
            aria-hidden="true"
          >
            🎮
          </span>
        )}

        {/* Four Animated Gaming Icons */}

        {games.map((game) => (
          <GameIcon
            key={game.name}
            game={game}
          />
        ))}
      </div>
    </article>
  );
}

/* ==========================================
   MY TOOLBOX CARD
========================================== */

function ToolboxCard() {
  return (
    <article className="video-toolbox-card">

      <div className="video-toolbox-copy">

        <div className="video-card-heading">
          <span
            className="video-spark"
            aria-hidden="true"
          >
            ✦
          </span>

          <h3>My Toolbox</h3>
        </div>

        <p className="video-card-subtitle">
          Explore the technologies I use to build
          exceptional digital experiences.
        </p>

      </div>

      {/* Animated Technologies */}

      <div className="about-tools-area">

        <div
          className="about-tools-left-fade"
          aria-hidden="true"
        />

        <div
          className="about-tools-right-fade"
          aria-hidden="true"
        />

        {/* Right to Left */}

        <MarqueeRow tools={row1} />

        {/* Left to Right */}

        <MarqueeRow tools={row2} second />

      </div>
    </article>
  );
}

/* ==========================================
   BEYOND THE CODE CARD
========================================== */

function BeyondCodeCard() {
  return (
    <article className="beyond-card">

      <div className="beyond-heading">

        <div className="beyond-title">
          <span
            className="beyond-spark"
            aria-hidden="true"
          >
            ✦
          </span>

          <h3>Beyond the Code</h3>
        </div>

        <p>
          Explore my interests and hobbies beyond
          the digital realm.
        </p>

      </div>

      {/* Hobbies Grid */}

      <div className="hobbies-grid">
        {hobbies.map((hobby) => (
          <div
            key={hobby.name}
            className="hobby-pill"
          >
            <span>{hobby.name}</span>

            <span
              className="hobby-icon"
              aria-hidden="true"
            >
              {hobby.icon}
            </span>
          </div>
        ))}
      </div>
    </article>
  );
}

/* ==========================================
   ANIMATED NASHIK LOCATION MAP
========================================== */

function LocationCard() {
  const [mapFailed, setMapFailed] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);

  return (
    <article
      className="location-card"
      aria-label="Based in Nashik, Maharashtra"
      tabIndex={0}
    >

      {/* Map Background */}

      {!mapFailed ? (
        <img
          src="/images/nashik-map.png"
          alt="Map of Nashik, Maharashtra"
          className="location-map"
          loading="lazy"
          decoding="async"
          draggable={false}
          onError={() => setMapFailed(true)}
        />
      ) : (
        <div
          className="location-map location-map-fallback"
          aria-hidden="true"
        />
      )}

      {/* Animated Location Overlay */}

      <div
        className="location-overlay"
        aria-hidden="true"
      >

        {/* Expanding Teal Pulse Rings */}

        <div className="location-pulse pulse-one" />
        <div className="location-pulse pulse-two" />
        <div className="location-pulse pulse-three" />

        {/* Headphone Profile Avatar */}

        <div className="location-avatar">

          {!avatarFailed ? (
            <img
              src="/images/avatar.png"
              alt=""
              className="location-profile-image"
              loading="lazy"
              decoding="async"
              draggable={false}
              onError={() => setAvatarFailed(true)}
            />
          ) : (
            <span>HA</span>
          )}

        </div>
      </div>

      {/* Location Text on Hover */}

      <div
        className={`location-caption ${
          mapFailed ? "location-caption-visible" : ""
        }`}
      >
        <p>Based in Nashik, Maharashtra</p>
      </div>

    </article>
  );
}

/* ==========================================
   MAIN ABOUT COMPONENT
========================================== */

export default function About() {
  return (
    <section
      id="about"
      className="video-about-section"
      aria-labelledby="about-title"
    >
      <div className="video-about-container">

        {/* About Me Heading */}

        <header className="video-about-heading">

          <p className="video-about-eyebrow">
            ABOUT ME
          </p>

          <h2 id="about-title">
            A Glimpse Into My World
          </h2>

          <p>
            Learn more about who I am, what I do, and
            <br />
            what inspires me.
          </p>

        </header>

        {/* First Row */}

        <div className="video-about-grid">
          <PixelPerfectCard />
          <ToolboxCard />
        </div>

        {/* Second Row */}

        <div className="beyond-grid">
          <BeyondCodeCard />
          <LocationCard />
        </div>

      </div>
    </section>
  );
}