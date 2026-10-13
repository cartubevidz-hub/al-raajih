import { useState, type AnchorHTMLAttributes, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, BookOpen, Menu, X } from "lucide-react";
import "./_group.css";
import "./public-site.css";
import "./institute-refresh.css";
import "./angular-video.css";

const scholars = [
  {
    index: "01",
    field: "QUR’ANIC SCIENCES",
    name: "Sheikh Mustafa Al-Asaar",
    arabic: "الشيخ د. مصطفى الأعصر",
    description:
      "Professor at Al-Azhar University in Tanta, specialising in Qur’anic and Islamic sciences and Arabic. He holds ijazah in the minor and major ways, supervises postgraduate research, and is an author.",
  },
  {
    index: "02",
    field: "QIRAA’AAT",
    name: "Sheikh Muhammad Yunus Al-Ghalban",
    arabic: "الشيخ محمد يونس غلبان الدسوقي",
    description:
      "Known for a short chain of transmission, ijazah in seven qira’at and a high isnad. A student of Sheikh Al-Fadili Abu Layla, he has granted ijazah to notable reciters.",
  },
  {
    index: "03",
    field: "ARABIC & BALAGHAH",
    name: "Sheikh Abdulrahman Fooda",
    arabic: "الشيخ د. عبدالرحمن فودة",
    description:
      "A scholar of Qur’anic and general balaghah, and professor of Arabic, Literary Criticism and Comparative Literature at Dar El Ulum, Cairo University. He authored Bustan El Huda and an index to Fath Al-Bari.",
  },
];

type PreviewLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

function Link({ href, children, onClick, ...props }: PreviewLinkProps) {
  return (
    <a
      href={href}
      {...props}
      onClick={(event) => {
        event.preventDefault();
        onClick?.(event);
      }}
    >
      {children}
    </a>
  );
}

const navigationLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/roadmap", label: "Roadmap" },
  { href: "/courses", label: "Courses" },
  { href: "/plans", label: "Plans" },
  { href: "/contact", label: "Contact" },
];

function PublicSiteFooter() {
  return (
    <footer className="public-footer public-footer--light">
      <div className="public-footer-brand">
        <img src="/__mockup/images/al-raajih-logo.png" alt="Al-Raajih Institute" />
        <p>Authentic Qur’anic education, guided by tradition.</p>
      </div>
      <nav className="public-footer-links" aria-label="Footer navigation">
        {navigationLinks.slice(1).map((link) => (
          <Link href={link.href} key={link.href}>{link.label}</Link>
        ))}
        <Link href="/study"><BookOpen size={14} aria-hidden="true" /> Choose a study path</Link>
      </nav>
      <p className="public-footer-note">© Al-Raajih Institute</p>
    </footer>
  );
}

function PublicSiteShell({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="public-site public-site--light">
      <a className="public-skip-link" href="#public-main">Skip to content</a>
      <header className="public-header">
        <Link className="public-brand" href="/" aria-label="Al-Raajih Institute home">
          <img src="/__mockup/images/al-raajih-logo.png" alt="Al-Raajih Institute" />
        </Link>
        <button
          className="public-menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="public-navigation"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
        </button>
        <nav className={`public-navigation${menuOpen ? " is-open" : ""}`} id="public-navigation" aria-label="Main navigation">
          {navigationLinks.map((link) => (
            <Link
              className={`public-nav-link${link.href === "/" ? " is-current" : ""}`}
              href={link.href}
              key={link.href}
              aria-current={link.href === "/" ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link className="public-portal-cta" href="/sign-in" onClick={() => setMenuOpen(false)}>
            Learner portal <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </nav>
      </header>
      {children}
      <PublicSiteFooter />
    </div>
  );
}

export default function AngularVideo() {
  return (
    <PublicSiteShell>
      <main id="public-main" className="av-home">
        <section className="av-hero" aria-labelledby="av-title">
          <div className="av-hero-copy">
            <p className="av-eyebrow"><span /> AL-RAAJIH INSTITUTE <i /> LONDON</p>
            <h1 id="av-title">A tradition<br />of learning.<br /><em>A place to<br />belong.</em></h1>
            <p className="av-lede">
              Traditional Qur’anic and Arabic study, guided by qualified teachers and a community that values every step.
            </p>
            <div className="av-actions">
              <Link className="av-button" href="/roadmap">Explore the pathways <ArrowUpRight size={16} aria-hidden="true" /></Link>
              <Link className="av-text-link" href="/courses">Browse courses <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
            <p className="av-signoff"><i /> Knowledge, carried with care</p>
          </div>
          <figure className="av-video">
            <div className="av-video-frame">
              <iframe
                src="https://www.youtube-nocookie.com/embed/YMDcV2ccw-U?rel=0&playsinline=1"
                title="Introduction to Al-Raajih Institute"
                loading="lazy"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
            <figcaption>
              <span>AL-RAAJIH INSTITUTE</span>
              <span>QUR’AN &amp; ARABIC · LONDON</span>
            </figcaption>
            <span className="av-video-index" aria-hidden="true">01</span>
          </figure>
          <a className="av-scroll" href="#welcome">
            <span>Discover the institute</span><span aria-hidden="true">↓</span>
          </a>
        </section>

        <section className="av-welcome" id="welcome" aria-labelledby="av-welcome-title">
          <div className="av-section-marker"><span>01</span><i /> A WELCOME FROM AL-RAAJIH</div>
          <div className="av-welcome-copy">
            <p className="public-kicker">Learning, held in community</p>
            <h2 id="av-welcome-title">Study with care.<br /><em>Grow with purpose.</em></h2>
            <p>Discover the learning community, its approach and the tradition that informs our work.</p>
            <Link className="av-inline-link" href="/about">Get to know the institute <ArrowUpRight size={15} aria-hidden="true" /></Link>
          </div>
          <div className="av-welcome-note">
            <p>Traditional Qur’anic and Arabic study, guided by qualified teachers.</p>
            <small>AL-RAAJIH INSTITUTE · LONDON</small>
          </div>
        </section>

        <section className="refresh-pathways av-pathways" aria-labelledby="av-pathways-title">
          <div className="av-pathway-top">
            <div>
              <p className="public-kicker">A guided progression</p>
              <h2 id="av-pathways-title">Two pathways.<br /><em>Study with direction.</em></h2>
            </div>
            <p>Published study guides set out the stages of learning. They describe progression, not current enrolment.</p>
          </div>
          <div className="av-pathway-grid">
            <Link className="av-pathway av-pathway-quran" href="/roadmap#quran">
              <span className="av-pathway-index">01 / QUR’AN</span>
              <span className="av-pathway-count" aria-hidden="true">07</span>
              <span className="av-pathway-name">Qur’an<br /><em>studies</em></span>
              <span className="av-pathway-detail">Seven stages · From Qaaidah essentials to the recitation traditions</span>
              <span className="av-pathway-link">View the seven stages <ArrowUpRight size={15} aria-hidden="true" /></span>
            </Link>
            <Link className="av-pathway av-pathway-arabic" href="/roadmap#arabic">
              <span className="av-pathway-index">02 / ARABIC</span>
              <span className="av-pathway-count" aria-hidden="true">03</span>
              <span className="av-pathway-name">Arabic<br /><em>studies</em></span>
              <span className="av-pathway-detail">Three stages · From foundational essentials to advanced study</span>
              <span className="av-pathway-link">View the three stages <ArrowUpRight size={15} aria-hidden="true" /></span>
            </Link>
          </div>
          <Link className="av-all-roadmap" href="/roadmap">See the full learning roadmap <ArrowRight size={15} aria-hidden="true" /></Link>
        </section>

        <section className="av-scholars" aria-labelledby="av-scholars-title">
          <div className="av-scholars-intro">
            <p className="public-kicker">Scholarship &amp; guidance</p>
            <h2 id="av-scholars-title">Endorsed by<br /><em>leading scholars.</em></h2>
            <p>Our learning is informed by scholars whose expertise spans Qur’anic sciences, recitation and Arabic.</p>
            <Link className="av-inline-link" href="/about">More about the institute <ArrowUpRight size={15} aria-hidden="true" /></Link>
          </div>
          <div className="av-scholar-list">
            {scholars.map((scholar) => (
              <article className="av-scholar" key={scholar.index}>
                <span className="av-scholar-field">{scholar.index}<i />{scholar.field}</span>
                <div className="av-scholar-name">
                  <h3>{scholar.name}</h3>
                  <p lang="ar" dir="rtl">{scholar.arabic}</p>
                </div>
                <p className="av-scholar-description">{scholar.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="av-course" aria-labelledby="av-course-title">
          <div className="av-course-copy">
            <p className="av-course-kicker">04 <i /> IN THE COURSE LIBRARY</p>
            <p className="av-course-class">TAJWĪD · POEM STUDY</p>
            <h2 id="av-course-title">Tuhfatul<br /><em>Atfaal</em></h2>
            <p className="av-course-description">Explore a guided sharḥ of the poem’s core tajwīd rules with Ustadh Ibrahim. Weekly lessons begin 17 October.</p>
            <Link className="av-course-button" href="/courses/tuhfatul-atfaal">View course · £45 <ArrowUpRight size={15} aria-hidden="true" /></Link>
            <Link className="av-course-more" href="/courses">Discover all courses <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
          <figure className="av-course-art">
            <img src="/__mockup/images/atelier-ustadh-ibrahim-manuscript.png" alt="Illuminated Arabic manuscript open on a wooden book stand" loading="lazy" />
            <figcaption>THE RECITATION ARTS <i /> AL-RAAJIH</figcaption>
          </figure>
        </section>

        <section className="av-closing" aria-labelledby="av-closing-title">
          <p className="public-kicker">A place to begin, and keep going</p>
          <h2 id="av-closing-title">Make room for<br /><em>meaningful study.</em></h2>
          <div>
            <Link className="av-button av-button-forest" href="/courses">Explore courses <ArrowUpRight size={15} aria-hidden="true" /></Link>
            <Link className="av-closing-link" href="/sign-in">Learner portal <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
        </section>
      </main>
    </PublicSiteShell>
  );
}
