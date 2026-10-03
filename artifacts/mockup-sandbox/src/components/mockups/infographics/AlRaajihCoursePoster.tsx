import "./AlRaajihCoursePoster.css";

const assetBase = `${import.meta.env.BASE_URL.replace(/\/$/, "")}/infographics/assets/`;

export function AlRaajihCoursePoster() {
  return (
    <div className="raajih-poster-preview">
      <article className="raajih-poster" aria-label="Al-Raajih Institute Tuhfatul Atfaal course poster">
        <div className="raajih-poster-frame" aria-hidden="true" />

        <header className="raajih-poster-header">
          <img
            className="raajih-poster-logo"
            src={`${assetBase}al-raajih-logo.png`}
            alt="Al-Raajih Institute"
          />
          <span className="raajih-poster-edition">LIVE STUDY · TAJWĪD</span>
        </header>

        <main className="raajih-poster-main">
          <p className="raajih-poster-kicker">
            <span aria-hidden="true" />
            AL-RAAJIH INSTITUTE
            <span aria-hidden="true" />
          </p>

          <h1 className="raajih-poster-title">
            <span>Tuhfatul</span>
            <em>Atfaal</em>
          </h1>

          <p className="raajih-poster-description">
            Study the poem’s core tajwīd rules
            <br />
            in a guided sharḥ.
          </p>

          <figure className="raajih-poster-art">
            <img
              src={`${assetBase}manuscript.png`}
              alt="An illuminated manuscript open on a wooden book stand"
            />
            <div className="raajih-poster-art-shade" aria-hidden="true" />
            <figcaption>
              <span lang="ar" dir="rtl">شَرْح</span>
              <span lang="ar" dir="rtl">تُحْفَةُ الأَطْفَال</span>
            </figcaption>
            <div className="raajih-poster-art-caption">A GUIDED STUDY OF THE POEM</div>
          </figure>

          <section className="raajih-poster-details" aria-label="Course details">
            <div className="raajih-poster-detail">
              <span>INSTRUCTOR</span>
              <strong>Ustadh Ibrahim</strong>
            </div>
            <div className="raajih-poster-detail">
              <span>LESSONS</span>
              <strong>Every two weeks</strong>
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

          <footer className="raajih-poster-footer">
            <span className="raajih-poster-footer-rule" aria-hidden="true" />
            <strong>ASK ABOUT THE COURSE</strong>
            <span className="raajih-poster-footer-rule" aria-hidden="true" />
          </footer>
        </main>
      </article>
    </div>
  );
}