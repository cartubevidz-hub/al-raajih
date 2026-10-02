import { EnquirySection } from "@/components/enquiry-section";
import "@/styles/course.css";
import { Link } from "wouter";

const IMG = `${import.meta.env.BASE_URL}images/atelier-ustadh-ibrahim-manuscript.png`;

export default function CoursePage() {
  return (
    <div className="raajih-page">
      <header className="raajih-header">
        <a className="raajih-brand" href="#top" aria-label="Al-Raajih Institute, top of page">
          <span className="raajih-wordmark"><b>Al-Raajih Institute</b><small>Tuhfatul Atfaal</small></span>
        </a>
        <nav className="raajih-nav" aria-label="Course navigation">
          <a href="#approach">The approach</a>
          <a href="#investment">Fee</a>
        </nav>
        <div className="raajih-header-actions">
          <details className="raajih-menu">
            <summary>Menu</summary>
            <div>
              <a href="#approach">The approach</a>
              <a href="#investment">Fee</a>
              <a href="#enquire">Enquire</a>
              <Link href="/sign-in">Student sign in</Link>
            </div>
          </details>
          <a className="raajih-cta raajih-topcta" href="#enquire">Enquire <span aria-hidden="true">↗</span></a>
          <Link className="raajih-student-link" href="/sign-in">Student sign in</Link>
        </div>
      </header>

      <main id="top">
        <section className="raajih-hero" aria-labelledby="course-title">
          <div className="raajih-layout">
            <div className="raajih-copy">
              <p className="raajih-eyebrow">A guided study <span>·</span> Al-Raajih Institute</p>
              <h1 className="raajih-title" id="course-title">Tuhfatul<em>Atfaal.</em></h1>
              <p className="raajih-description">
                A considered reading of the celebrated poem, with the essential rules of tajweed brought into focus.
              </p>
              <div className="raajih-guide">
                <span className="raajih-guide-mark" aria-hidden="true">I</span>
                <span className="raajih-guide-copy">
                  <span className="raajih-guide-label">Your guide through the text</span>
                  <span className="raajih-guide-name">Ustadh Ibrahim</span>
                </span>
              </div>
              <a className="raajih-scroll" href="#approach">Discover the course <span aria-hidden="true">↓</span></a>
            </div>
            <figure className="raajih-art-wrap">
              <div className="raajih-art">
                <img className="raajih-art-image" src={IMG} alt="An illuminated Arabic manuscript open on a wooden book stand" />
                <span className="raajih-art-kicker">A classical poem · a guided reading</span>
                <div className="raajih-art-content">
                  <div className="raajih-art-rule" aria-hidden="true" />
                  <p className="raajih-arabic" lang="ar" dir="rtl">تُحْفَةُ الأَطْفَال</p>
                </div>
              </div>
              <div className="raajih-seal" id="investment" role="group" aria-label="One-off course fee, £45">
                <strong>£45</strong>
                <span>one-off fee</span>
              </div>
              <figcaption className="raajih-figure-note">A study in the foundations of tajweed</figcaption>
            </figure>
          </div>
        </section>

        <section className="raajih-path" id="approach" aria-labelledby="approach-title">
          <div className="raajih-path-inner">
            <div className="raajih-path-head">
              <div>
                <p className="raajih-path-kicker">Inside the study</p>
                <h2 className="raajih-path-title" id="approach-title">A poem, read with purpose.</h2>
              </div>
              <p className="raajih-path-intro">
                Follow the text closely and make space for the rules it carries—one guided reading at a time.
              </p>
            </div>
            <div className="raajih-steps">
              <article className="raajih-step">
                <span className="raajih-step-no">01</span>
                <h3 className="raajih-step-title">Meet the poem</h3>
                <p className="raajih-step-copy">Begin with Tuhfatul Atfaal, a celebrated text in the study of tajweed.</p>
              </article>
              <article className="raajih-step">
                <span className="raajih-step-no">02</span>
                <h3 className="raajih-step-title">Trace the rules</h3>
                <p className="raajih-step-copy">Bring the essential principles of tajweed into clearer focus through the text.</p>
              </article>
              <article className="raajih-step">
                <span className="raajih-step-no">03</span>
                <h3 className="raajih-step-title">Study together</h3>
                <p className="raajih-step-copy">A guided reading with Ustadh Ibrahim, grounded in the words of the poem.</p>
              </article>
            </div>
          </div>
        </section>

        <EnquirySection />
      </main>
    </div>
  );
}
