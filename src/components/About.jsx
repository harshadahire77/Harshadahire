const row1 = [
  { name: "TypeScript", icon: "typescript", color: "3178C6" },
  { name: "GitHub", icon: "github", color: "FFFFFF" },
  { name: "Postman", icon: "postman", color: "FF6C37" },
  { name: "Linear", icon: "linear", color: "FFFFFF" },
  { name: "MCP", custom: "◆" },
  { name: "Algolia", icon: "algolia", color: "5468FF" },
  { name: "Resend", icon: "resend", color: "FFFFFF" },
  { name: "PostHog", icon: "posthog", color: "F9BD2B" },
  { name: "Figma", icon: "figma", color: "F24E1E" },
];

const row2 = [
  { name: "Python", icon: "python", color: "3776AB" },
  { name: "Go", icon: "go", color: "00ADD8" },
  { name: "React", icon: "react", color: "61DAFB" },
  { name: "Next.js", icon: "nextdotjs", color: "FFFFFF" },
  { name: "Astro", icon: "astro", color: "FFFFFF" },
  { name: "Postman", icon: "postman", color: "FF6C37" },
  { name: "Linear", icon: "linear", color: "FFFFFF" },
  { name: "MCP", custom: "◆" },
  { name: "Algolia", icon: "algolia", color: "5468FF" },
];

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

/* =========================================================
   TOOL ICON
========================================================= */

function ToolIcon({ tool }) {
  if (tool.custom) {
    return (
      <span className="about-custom-tool-icon">
        {tool.custom}
      </span>
    );
  }

  return (
    <img
      src={`https://cdn.simpleicons.org/${tool.icon}/${tool.color}`}
      alt=""
      className="about-tool-icon"
      loading="lazy"
    />
  );
}

/* =========================================================
   TOOL PILL
========================================================= */

function ToolPill({ tool }) {
  return (
    <div className="about-tool-pill">
      <ToolIcon tool={tool} />

      <span>{tool.name}</span>
    </div>
  );
}

/* =========================================================
   TOOLBOX MOVING ROW
========================================================= */

function MarqueeRow({ tools, second = false }) {
  return (
    <div className="about-marquee">
      <div
        className={`about-marquee-inner ${
          second ? "about-marquee-second" : ""
        }`}
      >
        {/* FIRST COPY */}

        <div className="about-tool-set">
          {tools.map((tool, index) => (
            <ToolPill
              tool={tool}
              key={`first-${tool.name}-${index}`}
            />
          ))}
        </div>

        {/* DUPLICATE FOR INFINITE SCROLL */}

        <div
          className="about-tool-set"
          aria-hidden="true"
        >
          {tools.map((tool, index) => (
            <ToolPill
              tool={tool}
              key={`second-${tool.name}-${index}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   ABOUT COMPONENT
========================================================= */

export default function About() {
  return (
    <section
      className="video-about-section"
      id="about"
      aria-labelledby="about-title"
    >
      <div className="video-about-container">

        {/* =================================================
            MAIN ABOUT HEADING
        ================================================= */}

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


        {/* =================================================
            FIRST ROW
            PIXEL PERFECT + TOOLBOX
        ================================================= */}

        <div className="video-about-grid">

          {/* ===============================================
              PIXEL PERFECT
          =============================================== */}

          <article className="video-pixel-card">

            <div className="video-card-heading">

              <span className="video-spark">
                ✦
              </span>

              <h3>
                Pixel Perfect
              </h3>

            </div>


            <p className="video-card-subtitle">
              From headshots to checkmates.
            </p>


            <div className="pixel-stage">

              {/* GLOW */}

              <div className="pixel-glow" />


              {/* GAMING ICON 1 */}

              <div className="gaming-icon gaming-icon-1">

                <span className="valorant-symbol">
                  V
                </span>

              </div>


              {/* GAMING ICON 2 */}

              <div className="gaming-icon gaming-icon-2">

                <span className="chess-symbol">
                  ♟
                </span>

              </div>


              {/* GAMING ICON 3 */}

              <div className="gaming-icon gaming-icon-3">

                <span className="cs-symbol">
                  CS
                </span>

              </div>


              {/* GAMING ICON 4 */}

              <div className="gaming-icon gaming-icon-4">

                <span className="game-symbol">
                  ✥
                </span>

              </div>


              {/* CHARACTER */}

              <img
                src="/images/pixel-character.png"
                alt="Gaming character"
                className="pixel-character-img"
              />

            </div>

          </article>


          {/* ===============================================
              MY TOOLBOX
          =============================================== */}

          <article className="video-toolbox-card">

            <div className="video-toolbox-copy">

              <div className="video-card-heading">

                <span className="video-spark">
                  ✦
                </span>

                <h3>
                  My Toolbox
                </h3>

              </div>


              <p className="video-card-subtitle">
                Explore the technologies I use to build
                exceptional digital experiences.
              </p>

            </div>


            {/* TOOLBOX MOVING AREA */}

            <div className="about-tools-area">

              {/* LEFT FADE */}

              <div className="about-tools-left-fade" />

              {/* RIGHT FADE */}

              <div className="about-tools-right-fade" />


              {/* ROW 1 */}

              <MarqueeRow
                tools={row1}
              />


              {/* ROW 2 */}

              <MarqueeRow
                tools={row2}
                second
              />

            </div>

          </article>

        </div>


        {/* =================================================
            SECOND ROW
            BEYOND THE CODE + LOCATION
        ================================================= */}

        <div className="beyond-grid">

          {/* ===============================================
              BEYOND THE CODE
          =============================================== */}

          <article className="beyond-card">

            <div className="beyond-heading">

              <div className="beyond-title">

                <span className="beyond-spark">
                  ✦
                </span>

                <h3>
                  Beyond the Code
                </h3>

              </div>


              <p>
                Explore my interests and hobbies beyond
                the digital realm.
              </p>

            </div>


            {/* HOBBIES */}

            <div className="hobbies-grid">

              {hobbies.map((hobby) => (

                <div
                  className="hobby-pill"
                  key={hobby.name}
                >

                  <span>
                    {hobby.name}
                  </span>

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


          {/* ===============================================
              LOCATION MAP CARD
          =============================================== */}

          <article className="location-card">

            {/* MAP */}

            <img
              src="/images/nashik-map.png"
              alt="Nashik location map"
              className="location-map"
            />


            {/* LOCATION CIRCLES */}

            <div className="location-overlay">

              <div className="location-ring ring-three" />

              <div className="location-ring ring-two" />

              <div className="location-ring ring-one" />


              {/* AVATAR */}

              <div className="location-avatar">

                <img
                  src="/images/avatar.png"
                  alt="Harshad Ahire"
                />

              </div>

            </div>

          </article>

        </div>

      </div>
    </section>
  );
}