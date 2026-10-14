import "./_group.css";
import "./Compact.css";

export function Compact() {
  return (
    <div className="scholar-mobile-preview scholar-mobile-preview--compact">
      <section className="av-scholars" aria-labelledby="compact-scholar-title">
        <div className="av-scholars-heading">
          <p className="av-section-label">
            <span>01</span> KNOWLEDGE &amp; TRANSMISSION
          </p>
          <h2 id="compact-scholar-title">Endorsed by leading scholars<span>.</span></h2>
        </div>
        <article className="scholar-compact-card">
          <div className="scholar-compact-identity">
            <img
              className="scholar-compact-photo"
              src="/__mockup/images/scholar-mobile-refresh/mustafa-al-asaar-corrected.png"
              alt=""
            />
            <div className="scholar-compact-profile">
              <span className="scholar-compact-field">
                <span>01</span>
                <i />
                QUR’ANIC SCIENCES
              </span>
              <h3>Sheikh Dr Mustafa al Asar</h3>
              <p lang="ar" dir="rtl">الشيخ د. مصطفى الأعصر</p>
            </div>
          </div>
          <p className="scholar-compact-description">
            Professor at Al-Azhar University in Tanta, specialising in Qur’anic and Islamic
            sciences and Arabic. He holds ijazah in the minor and major ways, supervises
            postgraduate research, and is an author.
          </p>
          <div className="scholar-compact-footer" aria-hidden="true">
            <span>AL-RAAJIH INSTITUTE</span>
            <span>01 / 03</span>
          </div>
        </article>
      </section>
    </div>
  );
}
