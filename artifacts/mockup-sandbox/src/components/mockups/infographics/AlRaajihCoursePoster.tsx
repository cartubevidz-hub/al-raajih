import "./AlRaajihCoursePoster.css";

const assetBase = `${import.meta.env.BASE_URL.replace(/\/$/, "")}/infographics/assets/`;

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
          <div className="raajih-poster-seal" aria-hidden="true">
            <svg viewBox="0 0 40 40" focusable="false">
              <circle cx="20" cy="20" r="14.5" />
              <circle cx="20" cy="20" r="9.5" />
              <path d="M20 3.5 23.2 16.8 36.5 20 23.2 23.2 20 36.5 16.8 23.2 3.5 20 16.8 16.8Z" />
              <path d="M8.4 8.4 16.6 16.6m15 15-8.2-8.2m0-6.8 8.2-8.2m-15 15-8.2 8.2" />
            </svg>
          </div>
          <h1 className="raajih-poster-title">
            <span>Tuhfatul</span>
            <em>Atfaal</em>
          </h1>

          <p className="raajih-poster-description">
            Guided sharḥ of the poem’s
            <br />
            core tajwīd rules.
          </p>
          <div className="raajih-poster-divider" aria-hidden="true">
            <span />
            <i />
            <span />
          </div>

          <figure className="raajih-poster-art">
            <img
              src={`${assetBase}manuscript.png`}
              alt="An illuminated manuscript open on a wooden book stand"
            />
            <span className="raajih-poster-art-corners" aria-hidden="true" />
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
              <span>COURSE FEE</span>
              <strong>£45</strong>
            </div>
          </section>
        </main>
        <div className="raajih-poster-frame" aria-hidden="true" />
      </article>
    </div>
  );
}