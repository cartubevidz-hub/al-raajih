import { useState, type AnchorHTMLAttributes, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Compass,
  Feather,
  GraduationCap,
  Menu,
  X,
} from "lucide-react";
import "./_group.css";

const areas = [
  "Beginners / Qaaidah",
  "Tajweed",
  "Hifdh",
  "Arabic",
  "Qiraa’aat Al-Ashr",
  "Ijazah",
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

function PublicSiteFooter({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <footer className={`public-footer public-footer--${tone}`}>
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

function PublicSiteShell({ children, tone = "dark" }: { children: ReactNode; tone?: "dark" | "light" }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className={`public-site public-site--${tone}`}>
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
          data-testid="button-public-menu"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav
          className={`public-navigation${menuOpen ? " is-open" : ""}`}
          id="public-navigation"
          aria-label="Main navigation"
        >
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
      <PublicSiteFooter tone={tone} />
    </div>
  );
}

function usePublicPageMeta(title: string, description: string) {
  document.title = `${title} · Al-Raajih Institute`;
  const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
  if (meta) meta.content = description;
  const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
  if (ogTitle) ogTitle.content = `${title} · Al-Raajih Institute`;
  const ogDescription = document.querySelector<HTMLMetaElement>('meta[property="og:description"]');
  if (ogDescription) ogDescription.content = description;
}

export default function Current() {
  usePublicPageMeta(
    "Nurturing Qur’anic Heritage",
    "Authentic Qur’anic education where traditional systems meet modern learning methods. Explore guided Qur’an and Arabic studies at Al-Raajih Institute.",
  );

  return (
    <PublicSiteShell>
      <main id="public-main" className="institute-home">
        <section className="home-hero">
          <div
            className="home-hero-image"
            role="img"
            aria-label="A carefully illuminated Qur’anic manuscript on a traditional book stand"
            style={{ backgroundImage: `url("/__mockup/images/atelier-ustadh-ibrahim-manuscript.png")` }}
          />
          <div className="home-hero-shade" />
          <div className="home-hero-content">
            <p className="home-kicker"><span /> AL-RAAJIH INSTITUTE <span>·</span> LONDON</p>
            <h1>Nurturing<br /><em>Qur’anic</em> heritage.</h1>
            <p className="home-hero-lede">Authentic Qur’anic education where traditional systems meet modern learning methods.</p>
            <div className="home-hero-actions">
              <Link className="gold-button" href="/roadmap">Explore the pathways <ArrowUpRight size={16} /></Link>
              <Link className="text-button" href="/courses">Browse courses <ArrowRight size={16} /></Link>
            </div>
          </div>
          <div className="home-hero-caption"><span>01 / 03</span><span>Knowledge, carried with care</span></div>
          <a className="home-scroll-cue" href="#approach" aria-label="Scroll to discover"><ArrowDown size={17} /></a>
        </section>

        <section className="home-introduction public-section" id="approach">
          <div className="home-section-marker"><span>THE INSTITUTE</span><i /></div>
          <div className="home-intro-copy">
            <p className="public-kicker">A considered way to learn</p>
            <h2>Preserving a tradition.<br /><em>Opening its doors.</em></h2>
            <p>We nurture a profound relationship with the Qur’an through recitation and memorisation. Guided by qualified teachers, students study with clarity, continuity and care.</p>
            <Link className="underlined-link" href="/about">Our mission and scholars <ArrowUpRight size={15} /></Link>
          </div>
          <div className="home-statement">
            <span className="statement-mark" aria-hidden="true">“</span>
            <p>Rooted in the recognised methods of transmission. Made accessible through thoughtful, guided learning.</p>
            <span className="statement-rule" />
            <small>OUR APPROACH</small>
          </div>
        </section>

        <section className="home-disciplines">
          <div className="disciplines-inner">
            <div className="disciplines-heading">
              <p className="public-kicker">Areas of study</p>
              <h2>Knowledge grows<br />one discipline at a time.</h2>
              <p>Build a strong foundation, deepen your recitation, or pursue advanced study with teachers who know the path.</p>
            </div>
            <div className="discipline-list">
              {areas.map((area, index) => (
                <Link className="discipline-row" href="/roadmap" key={area}>
                  <span className="discipline-number">0{index + 1}</span>
                  <span>{area}</span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="home-pathways public-section">
          <div className="pathways-topline">
            <p className="public-kicker">A guided progression</p>
            <span>Two paths, one enduring purpose</span>
          </div>
          <h2>Start where you are.<br /><em>Go deeper, at your pace.</em></h2>
          <div className="pathway-cards">
            <article className="pathway-card pathway-card--quran">
              <span className="pathway-index">PATHWAY 01</span>
              <BookOpen size={24} strokeWidth={1.4} aria-hidden="true" />
              <h3>Qur’an studies</h3>
              <p>From Qaaidah essentials through tajweed, memorisation and the recitation traditions.</p>
              <Link href="/roadmap">See the seven stages <ArrowUpRight size={15} /></Link>
            </article>
            <article className="pathway-card pathway-card--arabic">
              <span className="pathway-index">PATHWAY 02</span>
              <Feather size={24} strokeWidth={1.4} aria-hidden="true" />
              <h3>Arabic studies</h3>
              <p>A published three-stage path through foundations, linguistics and advanced study.</p>
              <Link href="/roadmap#arabic">Explore Arabic study <ArrowUpRight size={15} /></Link>
            </article>
          </div>
        </section>

        <section className="home-course-feature">
          <div className="feature-copy">
            <p className="public-kicker">In the course library</p>
            <span className="feature-number">01 — TAJWEED</span>
            <h2>Tuhfatul<br /><em>Atfaal</em></h2>
            <p>A guided sharḥ of the poem’s core tajwīd rules with Ustadh Ibrahim. Weekly lessons begin 17 October.</p>
            <Link className="gold-button" href="/courses/tuhfatul-atfaal">View course · £45 <ArrowUpRight size={15} /></Link>
          </div>
          <div className="feature-art">
            <img src="/__mockup/images/atelier-ustadh-ibrahim-manuscript.png" alt="Illuminated Arabic manuscript open on a wooden book stand" loading="lazy" />
            <span>THE RECITATION ARTS <i /> AL-RAAJIH</span>
          </div>
        </section>

        <section className="home-closing">
          <div className="closing-icon"><Compass size={25} strokeWidth={1.3} /></div>
          <p className="public-kicker">A place to begin</p>
          <h2>Let your study<br /><em>find its direction.</em></h2>
          <p>Tell us what you hope to learn. We’ll help you find the right next step.</p>
          <div>
            <Link className="gold-button" href="/contact">Speak with the institute <ArrowUpRight size={15} /></Link>
            <Link className="quiet-link" href="/study"><GraduationCap size={16} /> Choose a study path</Link>
          </div>
        </section>
      </main>
    </PublicSiteShell>
  );
}
