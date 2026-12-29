
import BrevoForm from "./BrevoForm";

function Star() {
  return (
    <span className="logo-star" aria-hidden="true">
      ✦
    </span>
  );
}

function SectionLabel({ children }) {
  return <p className="eyebrow">{children}</p>;
}

export default function Home() {
  return (
    <main>
      {/* HEADER */}
      <header className="container header">
        <a href="#top" className="logo">
          KOLD WRLD<Star />
        </a>

        <nav className="nav" aria-label="Main navigation">
          <a href="#story">STORY</a>
          <a href="#archive">ARCHIVE</a>
          <a href="#join">RELEASE</a>
          <a href="#contact">CONTACT</a>
        </nav>
      </header>

      {/* HERO */}
      <section className="hero" id="top">
        <div className="hero-image">
          <img
            src="/kold-wrld-campaign.jpg.JPG"
            alt="KOLD WRLD — an editorial study of a frozen world"
          />
        </div>

        <div className="hero-content">
          <SectionLabel>
            INDEPENDENT FASHION LABEL · LAGOS, NIGERIA
          </SectionLabel>

          <div className="hero-mark">
            <Star />
          </div>

          <p className="hero-kicker">
            AN ARCHIVE OF A FROZEN WORLD
          </p>

          <h1>KOLD WRLD</h1>

          <h2 className="hero-campaign">
            YOU'RE EARLY.
            <br />
            <span>THAT'S THE POINT.</span>
          </h2>

          <p className="hero-description">
            A world built from survival.
            <br />
            An identity shaped by experience.
          </p>

          <a href="#story" className="hero-link">
            ENTER THE WORLD <span>↘</span>
          </a>
        </div>

        <div className="hero-bottom">
          <span>EST. BELOW ZERO</span>
          <span>LAGOS — GLOBAL</span>
          <span>001 / THE BEGINNING</span>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="statement">
        <div className="container statement-inner">
          <SectionLabel>
            THE BRAND PHILOSOPHY
          </SectionLabel>

          <h2>
            THE WORLD DOESN'T
            <br />
            OWE YOU <span>WARMTH.</span>
          </h2>

          <p className="statement-note">
            So we learned to make our own.
          </p>

          <div className="statement-footer">
            RESILIENCE. &nbsp; SURVIVAL. &nbsp; EVOLUTION.
          </div>
        </div>
      </section>

      {/* STORY */}
      <section className="section" id="story">
        <div className="container">
          <div className="section-heading">
            <SectionLabel>01 — THE ORIGIN</SectionLabel>
            <span className="section-index">KW / 001</span>
          </div>

          <h2 className="story-title">
            KIDS WHO HAD
            <br />
            TO GROW UP COLD.
          </h2>

          <div className="story-grid">
            <p className="section-copy story-lead">
              Not everyone grows up in warmth.
              Some grow through circumstances
              that demand strength before
              they're ready.
            </p>

            <div className="story-body">
              <p className="section-copy">
                KOLD WRLD takes its name from
                Kids Who Had To Grow Up Cold.
              </p>

              <p className="section-copy">
                It represents a generation shaped
                by realities they didn't choose.
                Learning to adapt, endure and evolve
                in a world that offers no guarantees.
              </p>

              <p className="section-copy">
                We see clothing as more than
                something to wear. It is a record
                of identity, experience and survival.
              </p>

              <p className="story-signature">
                DESIGNED IN LAGOS.
                <br />
                CREATED FOR THE WORLD.
              </p>
            </div>
          </div>

          <div className="story-closing">
            <SectionLabel>
              WHAT WE STAND FOR
            </SectionLabel>

            <h3>
              WE ARE NOT DEFINED BY THE COLD.
              <br />
              <span>WE ARE DEFINED BY WHAT WE BECOME.</span>
            </h3>
          </div>
        </div>
      </section>

      {/* ARCHIVE */}
      <section className="section archive-section" id="archive">
        <div className="container">
          <div className="section-heading">
            <SectionLabel>02 — THE ARCHIVE</SectionLabel>
            <span className="section-index">OBJECTS / 001</span>
          </div>

          <div className="archive-intro">
            <h2>
              OBJECTS OF
              <br />
              A FROZEN WORLD.
            </h2>

            <p className="section-copy">
              An evolving collection of garments
              and objects documenting identity,
              experience and survival.
            </p>
          </div>

          <article className="archive-piece">
            <div className="archive-topline">
              <span>KOLD WRLD — ARCHIVE SERIES</span>
              <span>ARCHIVE 001</span>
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

          <div className="archive-end">
            <SectionLabel>
              THE FIRST COLLECTION IS IN DEVELOPMENT.
            </SectionLabel>
            <p>MORE TO BE DOCUMENTED.</p>
          </div>
        </div>
      </section>

      {/* FIRST RELEASE */}
      <section className="release-section" id="join">
        <div className="container release-inner">
          <SectionLabel>
            03 — FIRST RELEASE
          </SectionLabel>

          <h2>
            BE PART OF
            <br />
            <span>THE ARCHIVE.</span>
          </h2>

          <p className="release-copy">
            The beginning of KOLD WRLD.
            Receive first-release announcements
            and follow the evolution of the archive.
          </p>

          <div className="release-form">
            <BrevoForm />
          </div>

          <p className="release-note">
            FIRST RELEASE · LAGOS, NIGERIA
          </p>

          <p className="release-status">
            ANNOUNCEMENT TO FOLLOW.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section className="section contact-section" id="contact">
        <div className="container">
          <div className="section-heading">
            <SectionLabel>04 — CONTACT</SectionLabel>
            <span className="section-index">OPEN CHANNEL</span>
          </div>

          <h2>
            THE WORLD
            <br />
            IS STILL FORMING.
          </h2>

          <p className="section-copy">
            For enquiries, creative collaborations
            and brand-related communication.
          </p>

          <p className="contact-note">
            OFFICIAL CONTACT DETAILS COMING SOON.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-main">
          <a href="#top" className="logo">
            KOLD WRLD<Star />
          </a>

          <p>AN ARCHIVE OF A FROZEN WORLD.</p>

          <div className="footer-cold-room">
            <span>THE COLD ROOM</span>
            <span>LAGOS, NIGERIA</span>
          </div>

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
