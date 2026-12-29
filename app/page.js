
import BrevoForm from "./BrevoForm";

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 18 18"
      width="14"
      height="14"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3.5 14.5L14 4M5 4h9v9"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SectionLabel({ children }) {
  return <p className="eyebrow">{children}</p>;
}

export default function Home() {
  return (
    <main>
      {/* HEADER */}
      <header className="header">
        <a href="#top" className="logo" aria-label="KOLD WRLD home">
          KOLD WRLD
        </a>

        <nav className="nav" aria-label="Main navigation">
          <a href="#story">STORY</a>
          <a href="#archive">ARCHIVE</a>
          <a href="#join">RELEASE</a>
        </nav>
      </header>

      {/* CAMPAIGN HERO */}
      <section className="hero" id="top">
        <div className="hero-image">
          <img
            src="/kold-wrld-campaign.jpg%20.JPG"
            alt="KOLD WRLD campaign — an editorial study of a frozen world"
          />
        </div>

        <div className="hero-caption">
          <p>
            INDEPENDENT FASHION LABEL
            <span> LAGOS, NIGERIA</span>
          </p>

          <a href="#story" className="hero-link">
            ENTER THE WORLD
            <span className="hero-arrow">
              <ArrowIcon />
            </span>
          </a>
        </div>
      </section>

      {/* STORY */}
      <section className="section story-section" id="story">
        <div className="container">
          <div className="section-heading">
            <SectionLabel>THE ORIGIN</SectionLabel>
            <span className="section-index">LAGOS, NIGERIA</span>
          </div>

          <h2 className="story-title">
            KIDS WHO HAD
            <br />
            TO GROW UP COLD.
          </h2>

          <div className="story-grid">
            <p className="section-copy story-lead">
              Some experiences make you grow up
              before you're ready.
            </p>

            <div className="story-body">
              <p className="section-copy">
                KOLD WRLD takes its name from
                Kids Who Had To Grow Up Cold.
              </p>

              <p className="section-copy">
                Founded in Lagos, Nigeria, the label
                explores the experiences that shape
                identity, the circumstances that test
                us and the strength developed along
                the way.
              </p>

              <p className="section-copy">
                Clothing becomes a record of those
                experiences — something personal,
                considered and lasting.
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
            <SectionLabel>THE ARCHIVE</SectionLabel>
            <span className="section-index">OBJECT 001</span>
          </div>

          <div className="archive-intro">
            <h2>
              A RECORD OF
              <br />
              WHAT WE BECOME.
            </h2>

            <p className="section-copy">
              An evolving record of garments and
              objects documenting the identity,
              ideas and experiences behind KOLD WRLD.
            </p>
          </div>

          <article className="archive-piece">
            <div className="archive-topline">
              <span>KOLD WRLD</span>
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
                  <span>FRONT VIEW</span>
                  <span>GARMENT STUDY</span>
                </figcaption>
              </figure>

              <figure>
                <img
                  src="/warmth-tee-back.png.jpg"
                  alt="KOLD WRLD Warmth Tee back concept"
                />
                <figcaption>
                  <span>BACK VIEW</span>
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

          <div className="archive-end">
            <SectionLabel>
              THE FIRST RELEASE IS IN DEVELOPMENT.
            </SectionLabel>
            <p>THE ARCHIVE CONTINUES.</p>
          </div>
        </div>
      </section>

      {/* FIRST RELEASE */}
      <section className="release-section" id="join">
        <div className="container release-inner">
          <SectionLabel>FIRST RELEASE</SectionLabel>

          <h2>
            BE PART OF
            <br />
            <span>THE ARCHIVE.</span>
          </h2>

          <p className="release-copy">
            Get early access to first-release
            announcements and follow the evolution
            of KOLD WRLD.
          </p>

          <div className="release-form">
            <BrevoForm />
          </div>

          <p className="release-note">
            INDEPENDENT FASHION LABEL · LAGOS, NIGERIA
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-main">
          <a href="#top" className="logo">
            KOLD WRLD
          </a>

          <p>AN ARCHIVE OF A FROZEN WORLD.</p>

          <a href="#top" className="back-to-top">
            BACK TO TOP ↑
          </a>
        </div>

        <div className="container footer-bottom">
          <span>INDEPENDENT FASHION LABEL</span>
          <span>LAGOS, NIGERIA</span>
          <span>© {new Date().getFullYear()} KOLD WRLD</span>
        </div>
      </footer>
    </main>
  );
}
