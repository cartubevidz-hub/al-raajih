import { EnquirySection } from "@/components/enquiry-section";
import { INSTITUTE_LOGO_URL } from "@/lib/brand";
import "@/styles/course.css";
import { Link } from "wouter";

const IMG = `${import.meta.env.BASE_URL}images/atelier-ustadh-ibrahim-manuscript.png`;

export default function CoursePage() {
  return (
    <div className="raajih-page">
      <header className="raajih-header">
        <a className="raajih-brand" href="#top" aria-label="Al-Raajih Institute, top of page">
          <img className="raajih-logo" src={INSTITUTE_LOGO_URL} alt="Al-Raajih Institute" />
        </a>
        <div className="raajih-header-actions">
          <Link className="raajih-cta raajih-topcta" href="/sign-in">Student portal <span aria-hidden="true">↗</span></Link>
        </div>
      </header>

      <main id="top">
        <section className="raajih-hero" aria-labelledby="course-title">
          <div className="raajih-layout">
            <div className="raajih-copy">
              <p className="raajih-eyebrow">Sharḥ of <span>·</span> Al-Raajih Institute</p>
              <h1 className="raajih-title" id="course-title">Tuhfatul<em>Atfaal.</em></h1>
              <p className="raajih-description">
                Live lessons every two weeks, beginning 15 October.
              </p>
              <div className="raajih-guide">
                <span className="raajih-guide-mark" aria-hidden="true">I</span>
                <span className="raajih-guide-copy">
                  <span className="raajih-guide-label">Instructor</span>
                  <span className="raajih-guide-name">Ustadh Ibrahim</span>
                </span>
              </div>
              <a className="raajih-scroll" href="#enquire">Enquire about the course <span aria-hidden="true">↓</span></a>
            </div>
            <figure className="raajih-art-wrap">
              <div className="raajih-art">
                <img className="raajih-art-image" src={IMG} alt="An illuminated Arabic manuscript open on a wooden book stand" />
                <span className="raajih-art-kicker">Live lessons · Begins 15 October</span>
                <div className="raajih-art-content">
                  <div className="raajih-art-rule" aria-hidden="true" />
                  <p className="raajih-arabic" lang="ar" dir="rtl">تُحْفَةُ الأَطْفَال</p>
                </div>
              </div>
              <div className="raajih-seal" id="investment" role="group" aria-label="Course fee, £45">
                <strong>£45</strong>
                <span>course fee</span>
              </div>
              <figcaption className="raajih-figure-note">Every two weeks</figcaption>
            </figure>
          </div>
        </section>

        <section className="raajih-path" id="details" aria-labelledby="details-title">
          <div className="raajih-path-inner">
            <div className="raajih-path-head">
              <div>
                <p className="raajih-path-kicker">Course details</p>
                <h2 className="raajih-path-title" id="details-title">Tuhfatul Atfaal</h2>
              </div>
              <p className="raajih-path-intro">Sharḥ with Ustadh Ibrahim.</p>
            </div>
            <div className="raajih-steps">
              <article className="raajih-step">
                <span className="raajih-step-no">01</span>
                <h3 className="raajih-step-title">Format</h3>
                <p className="raajih-step-copy">Live lessons every two weeks.</p>
              </article>
              <article className="raajih-step">
                <span className="raajih-step-no">02</span>
                <h3 className="raajih-step-title">Begins</h3>
                <p className="raajih-step-copy">15 October.</p>
              </article>
              <article className="raajih-step">
                <span className="raajih-step-no">03</span>
                <h3 className="raajih-step-title">Fee</h3>
                <p className="raajih-step-copy">£45.</p>
              </article>
            </div>
          </div>
        </section>

        <EnquirySection />
      </main>
    </div>
  );
}
