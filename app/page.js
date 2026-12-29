
import BrevoForm from "./BrevoForm";

function SectionLabel({ children }) {
  return <p className="eyebrow">{children}</p>;
}

function ArrowIcon() {
  return (
    <svg
      className="arrow-icon"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 3L13 13M5 13H13V5"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="square"
      />
    </svg>
  );
}

export default function Home() {
  return (
    <main>
      {/* HEADER */}
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="logo" aria-label="KOLD WRLD home">
            KOLD WRLD
          </a>

          <nav className="nav" aria-label="Main navigation">
            <a href="#story">STORY</a>
            <a href="#archive">ARCHIVE</a>
            <a href="#join">RELEASE</a>
          </nav>
        </div>
      </header>

      {/* CAMPAIGN HERO */}
      <section className="hero" id="top">
        <div className="hero-image">
          <img
            src="/kold-wrld-campaign.jpg%20.JPG"
            alt="KOLD WRLD original campaign artwork"
          />
        </div>

        <div className="container hero-caption">
          <p className="hero-location">
            INDEPENDENT FASHION LABEL
            <span> · </span>
            LAGOS, NIGERIA
          </p>

          <a href="#story" className="hero-link">
            ENTER THE WORLD
            <ArrowIcon />
          </a>
        </div>
      </section>

      {/* STORY */}
      <section className="section story-section" id="story">
        <div className="container">
          <div className="section-heading">
            <SectionLabel>01 — THE ORIGIN</SectionLabel>
            <span className="section-index">LAGOS, NIGERIA</span>
          </div>

          <h2 className="story-title">
            KIDS WHO HAD
            <br />
            TO GROW UP COLD.
          </h2>

          <div className="story-grid">
            <p className="section-copy story-lead">
              In Lagos, cold isn't a climate.
              It's a metaphor for the circumstances
              that shape us.
            </p>

            <div className="story-body">
              <p className="section-copy">
                KOLD WRLD takes its name from
                Kids Who Had To Grow Up Cold.
              </p>

              <p className="section-copy">
                Born in a city defined by heat,
                movement and contrast, the label
                uses cold to speak about the
                experiences that shape who we become.
              </p>

              <p className="section-copy">
                Pressure. Uncertainty. Adaptation.
                The instinct to endure and evolve.
              </p>

              <p className="section-copy">
                We approach clothing as more than
                something to wear. Each garment is
                part of an ongoing record of identity
                and experience.
              </p>

              <p className="story-signature">
                DESIGNED IN LAGOS.
                <br />
                CREATED FOR THE WORLD.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ARCHIVE */}
      <section className="section archive-section" id="archive">
        <div className="container">
          <div className="section-heading">
            <SectionLabel>02 — THE ARCHIVE</SectionLabel>
            <span className="section-index">OBJECT 001</span>
          </div>

          <div className="archive-intro">
            <h2>
              THE FIRST
              <br />
              OBJECT.
            </h2>

            <p className="section-copy">
              An evolving record of garments
              and ideas, beginning with the
              first KOLD WRLD garment.
            </p>
          </div>

          <article className="archive-piece">
            <div className="archive-topline">
              <span>GARMENT STUDY</span>
              <span>OBJECT 001</span>
            </div>

            <div className="archive-title-row">
              <h3>THE WARMTH TEE</h3>

              <span className="archive-status">
                IN DEVELOPMENT
              </span>
            </div>

            <div className="archive-views">
              <figure>
                <img
                  src="/warmth-tee-front.png.jpg"
                  alt="KOLD WRLD Warmth Tee front concept"
                />
                <figcaption>
                  <span>01 / FRONT</span>
                  <span>GARMENT STUDY</span>
                </figcaption>
              </figure>

              <figure>
                <img
                  src="/warmth-tee-back.png.jpg"
                  alt="KOLD WRLD Warmth Tee back concept"
                />
                <figcaption>
                  <span>02 / BACK</span>
                  <span>GARMENT STUDY</span>
                </figcaption>
              </figure>
            </div>

            <div className="archive-description">
              <span>WHITE / CAMO</span>
              <span>280 GSM HEAVYWEIGHT COTTON</span>
              <span>FIRST RELEASE</span>
            </div>

            <p className="archive-disclaimer">
              CONCEPT PRESENTATION — FINAL SAMPLE AND
              PRODUCTION DETAILS SUBJECT TO APPROVAL.
            </p>
          </article>
        </div>
      </section>

      {/* FIRST RELEASE */}
      <section className="release-section" id="join">
        <div className="container release-inner">
          <SectionLabel>03 — FIRST RELEASE</SectionLabel>

          <h2>
            THE FIRST
            <br />
            <span>RELEASE.</span>
          </h2>

          <p className="release-copy">
            Join the list for first-release updates
            and be among the first to hear when
            the Warmth Tee is ready.
          </p>

          <div className="release-form">
            <BrevoForm />
          </div>

          <p className="release-note">
            FIRST RELEASE · LAGOS, NIGERIA
          </p>

          <p className="release-status">
            RELEASE UPDATES AND EARLY ACCESS INFORMATION
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-main">
          <a href="#top" className="footer-logo">
            KOLD WRLD
          </a>

          <p className="footer-location">
            INDEPENDENT FASHION LABEL · LAGOS, NIGERIA
          </p>

          <a href="#top" className="back-to-top">
            BACK TO TOP ↑
          </a>
        </div>

        <div className="container footer-cold-room">
          <span>THE COLD ROOM</span>
          <span>AN ARCHIVE OF A FROZEN WORLD.</span>
        </div>

        <div className="container footer-bottom">
          <span>EST. BELOW ZERO</span>
          <span>© {new Date().getFullYear()} KOLD WRLD</span>
        </div>
      </footer>
    </main>
  );
}
