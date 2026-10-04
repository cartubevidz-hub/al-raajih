import { EnrollmentSection } from "@/components/enrollment-section";
import { INSTITUTE_LOGO_URL } from "@/lib/brand";
import "@/styles/course.css";
import "@/styles/course-home-polished.css";
import "@/styles/course-home-light-editorial.css";
import "@/styles/course-study-section.css";
import "@/styles/course-home-berry.css";
import { Link } from "wouter";

const IMG = `${import.meta.env.BASE_URL}images/atelier-ustadh-ibrahim-manuscript.png`;

export default function CoursePage() {
  return (
    <div className="polished-course">
      <div className="raajih-page">
      <header className="raajih-header">
        <a className="raajih-brand" href="#top" aria-label="Al-Raajih Institute, top of page">
          <img className="raajih-logo" src={INSTITUTE_LOGO_URL} alt="Al-Raajih Institute" />
        </a>
        <div className="raajih-header-actions">
          <Link className="raajih-cta raajih-topcta" href="/sign-in">Portal</Link>
        </div>
      </header>
      <main id="top">
        <section className="raajih-hero" aria-labelledby="course-title">
          <div className="raajih-layout">
            <div className="raajih-copy">
              <p className="raajih-eyebrow">Live tajwīd study <span>·</span> Al-Raajih Institute</p>
              <h1 className="raajih-title" id="course-title">Tuhfatul <em>Atfaal</em></h1>
              <p className="raajih-description">
                Study the poem’s core tajwīd rules in a guided sharḥ.
              </p>
              <div className="raajih-hero-details">
                <div className="raajih-guide">
                  <span className="raajih-guide-mark" aria-hidden="true">I</span>
                  <span className="raajih-guide-copy">
                    <span className="raajih-guide-label">Instructor</span>
                    <span className="raajih-guide-name">Ustadh Ibrahim</span>
                  </span>
                </div>
                <div className="raajih-hero-meta" aria-label="Course details">
                  <div>
                    <span>Lessons</span>
                    <strong>Twice weekly</strong>
                  </div>
                  <div>
                    <span>Begins</span>
                    <strong>15 October</strong>
                  </div>
                  <div>
                    <span>Course fee</span>
                    <strong>£45</strong>
                  </div>
                </div>
              </div>
              <a className="raajih-scroll" href="#enrol">Enrol by bank transfer <span aria-hidden="true">↓</span></a>
            </div>
            <figure className="raajih-art-wrap">
              <div className="raajih-art">
                <img className="raajih-art-image" src={IMG} alt="An illuminated Arabic manuscript open on a wooden book stand" />
                <div className="raajih-art-content">
                  <p className="raajih-arabic-subtitle" lang="ar" dir="rtl">شَرْح</p>
                  <div className="raajih-art-rule" aria-hidden="true" />
                  <p className="raajih-arabic" lang="ar" dir="rtl">
                    <span>تُحْفَةُ</span>{" "}
                    <span>الأَطْفَال</span>
                  </p>
                </div>
              </div>
            </figure>
          </div>
        </section>

        <section className="raajih-study" id="details" aria-labelledby="study-title">
          <div className="raajih-study-inner">
            <div className="raajih-study-heading">
              <div className="raajih-study-title">
                <p className="raajih-study-eyebrow">A sharḥ of the poem</p>
                <h2 id="study-title">
                  What you’ll <em>study.</em>
                </h2>
              </div>
              <div className="raajih-study-intro">
                <p className="raajih-study-arabic" lang="ar" dir="rtl">
                  تُحْفَةُ الأَطْفَال
                </p>
                <p>
                  A guided explanation of Tuhfatul Atfaal and its central tajwīd
                  rulings, taught live with Ustadh Ibrahim.
                </p>
              </div>
            </div>

            <div className="raajih-study-topics">
              <aside className="raajih-study-folio" aria-hidden="true">
                <span className="raajih-study-folio-label">01—03</span>
                <span className="raajih-study-folio-rule" />
              </aside>
              <article className="raajih-study-topic">
                <div className="raajih-study-topic-meta">
                  <span>01</span>
                  <span>The poem</span>
                </div>
                <h3>Tuhfatul Atfaal</h3>
                <p>
                  A teacher-led sharḥ of the poem and the rulings it sets out.
                </p>
              </article>
              <article className="raajih-study-topic">
                <div className="raajih-study-topic-meta">
                  <span>02</span>
                  <span>Nūn sākinah &amp; tanwīn</span>
                </div>
                <h3>Four key rulings</h3>
                <p>
                  Iẓhār, idghām, iqlāb and ikhfāʾ, explained through the text.
                </p>
              </article>
              <article className="raajih-study-topic">
                <div className="raajih-study-topic-meta">
                  <span>03</span>
                  <span>Mīm sākinah &amp; madd</span>
                </div>
                <h3>Continue the study</h3>
                <p>The rulings of mīm sākinah and the letters of madd.</p>
              </article>
            </div>
          </div>
        </section>

        <EnrollmentSection />
      </main>
      </div>
    </div>
  );
}
