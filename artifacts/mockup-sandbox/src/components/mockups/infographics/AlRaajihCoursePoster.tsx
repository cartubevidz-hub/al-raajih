import "./AlRaajihCoursePoster.css";

const assetBase = `${import.meta.env.BASE_URL.replace(/\/$/, "")}/infographics/assets/`;
const COURSE_WHATSAPP_NUMBER = "447300031267";
const COURSE_WHATSAPP_DISPLAY = "07300 031267 (+44)";
const courseWhatsAppUrl = new URL(`https://wa.me/${COURSE_WHATSAPP_NUMBER}`);
courseWhatsAppUrl.searchParams.set(
  "text",
  "Assalamu alaikum, I'm interested in enrolling in Tuhfatul Atfaal.",
);

export function AlRaajihCoursePoster() {
  return (
    <div className="raajih-poster-preview">
      <article className="raajih-poster" aria-label="Al-Raajih Institute Tuhfatul Atfaal course poster">
        <header className="raajih-poster-header">
          <img
            className="raajih-poster-logo"
            src={`${assetBase}al-raajih-logo.png`}
            alt="Al-Raajih Institute"
          />
          <div className="raajih-poster-mode" aria-label="Live online study">
            <span className="raajih-poster-mode-mark" aria-hidden="true" />
            <span>LIVE ONLINE STUDY</span>
          </div>
        </header>

        <main className="raajih-poster-main">
          <h1 className="raajih-poster-title">
            <span>Tuhfatul</span>
            <em>Atfaal</em>
          </h1>

          <p className="raajih-poster-description">
            Guided sharḥ of the poem’s
            <br />
            core tajwīd rules.
          </p>

          <figure className="raajih-poster-art">
            <img
              src={`${assetBase}manuscript.png`}
              alt="An illuminated manuscript open on a wooden book stand"
            />
          </figure>

          <section className="raajih-poster-details" aria-label="Course details">
            <div className="raajih-poster-detail">
              <span>INSTRUCTOR</span>
              <strong>Ustadh Ibrahim</strong>
            </div>
            <div className="raajih-poster-detail">
              <span>LESSONS</span>
              <strong>Twice weekly</strong>
            </div>
            <div className="raajih-poster-detail">
              <span>BEGINS</span>
              <strong>15 October</strong>
            </div>
            <div className="raajih-poster-detail raajih-poster-fee">
              <span>ONE-TIME FEE</span>
              <strong>£45</strong>
            </div>
          </section>

          <section className="raajih-poster-topics" aria-labelledby="raajih-poster-topics-title">
            <div className="raajih-poster-topics-heading">
              <span>IN THE SHARḤ</span>
              <h2 id="raajih-poster-topics-title">
                Topics
                <br />
                of study
              </h2>
            </div>
            <div className="raajih-poster-topic-list">
              <article className="raajih-poster-topic">
                <span className="raajih-poster-topic-number">01</span>
                <div className="raajih-poster-topic-copy">
                  <h3>Nūn sākinah &amp; tanwīn</h3>
                  <p>Iẓhār · idghām · iqlāb · ikhfāʾ</p>
                </div>
              </article>
              <article className="raajih-poster-topic">
                <span className="raajih-poster-topic-number">02</span>
                <div className="raajih-poster-topic-copy">
                  <h3>Mīm sākinah</h3>
                </div>
              </article>
              <article className="raajih-poster-topic">
                <span className="raajih-poster-topic-number">03</span>
                <div className="raajih-poster-topic-copy">
                  <h3>The letters of madd</h3>
                </div>
              </article>
            </div>
          </section>

          <footer className="raajih-poster-enrol">
            <span className="raajih-poster-enrol-label">ENROLMENT</span>
            <a
              className="raajih-poster-enrol-link"
              href={courseWhatsAppUrl.toString()}
              target="_blank"
              rel="noreferrer"
              aria-label={`Message Al-Raajih Institute on WhatsApp at ${COURSE_WHATSAPP_DISPLAY}`}
            >
              <strong>Message us on WhatsApp</strong>
              <span>{COURSE_WHATSAPP_DISPLAY}</span>
            </a>
            <span className="raajih-poster-enrol-mark" aria-hidden="true">↗</span>
          </footer>
        </main>
        <div className="raajih-poster-frame" aria-hidden="true" />
      </article>
    </div>
  );
}