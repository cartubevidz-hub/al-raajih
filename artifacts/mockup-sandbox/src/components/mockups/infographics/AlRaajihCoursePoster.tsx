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