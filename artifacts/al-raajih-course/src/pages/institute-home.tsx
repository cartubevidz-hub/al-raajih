import { ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { Link } from "wouter";
import { PublicSiteShell, usePublicPageMeta } from "@/components/public-site-shell";
import "@/styles/institute-refresh.css";

const scholars = [
  {
    index: "01",
    field: "QUR’ANIC SCIENCES",
    name: "Sheikh Mustafa Al-Asaar",
    arabic: "الشيخ د. مصطفى الأعصر",
    description: "Professor at Al-Azhar University in Tanta, specialising in Qur’anic and Islamic sciences and Arabic. He holds ijazah in the minor and major ways, supervises postgraduate research, and is an author.",
  },
  {
    index: "02",
    field: "QIRAA’AAT",
    name: "Sheikh Muhammad Yunus Al-Ghalban",
    arabic: "الشيخ محمد يونس غلبان الدسوقي",
    description: "Known for a short chain of transmission, ijazah in seven qira’at and a high isnad. A student of Sheikh Al-Fadili Abu Layla, he has granted ijazah to notable reciters.",
  },
  {
    index: "03",
    field: "ARABIC & BALAGHAH",
    name: "Sheikh Abdulrahman Fooda",
    arabic: "الشيخ د. عبدالرحمن فودة",
    description: "A scholar of Qur’anic and general balaghah, and professor of Arabic, Literary Criticism and Comparative Literature at Dar El Ulum, Cairo University. He authored Bustan El Huda and an index to Fath Al-Bari.",
  },
];

export default function InstituteHomePage() {
  usePublicPageMeta(
    "Al-Raajih Institute | Qur’anic and Arabic Study",
    "Study Qur’an and Arabic with Al-Raajih Institute, a London learning community guided by scholarship, tradition and care.",
  );

  return (
    <PublicSiteShell>
      <main id="public-main" className="institute-home institute-refresh">
        <section className="home-hero refresh-hero" aria-labelledby="home-title">
          <div
            className="home-hero-image"
            role="img"
            aria-label="An illuminated Qur’anic manuscript resting open on a traditional book stand"
            style={{ backgroundImage: `url("${import.meta.env.BASE_URL}images/atelier-ustadh-ibrahim-manuscript.png")` }}
          />
          <div className="home-hero-shade" />
          <div className="home-hero-content">
            <p className="home-kicker"><span /> AL-RAAJIH INSTITUTE <span>·</span> LONDON</p>
            <h1 id="home-title">A tradition of learning.<br /><em>A place to belong.</em></h1>
            <p className="home-hero-lede">Traditional Qur’anic and Arabic study, guided by qualified teachers and a community that values every step.</p>
            <div className="home-hero-actions">
              <Link className="gold-button" href="/roadmap">Explore the pathways <ArrowUpRight size={16} aria-hidden="true" /></Link>
              <Link className="text-button" href="/courses">Browse courses <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
          </div>
          <div className="home-hero-caption"><span>AL-RAAJIH INSTITUTE</span><span>Knowledge, carried with care</span></div>
        </section>

        <section className="refresh-film" aria-labelledby="film-title">
          <div className="refresh-film-copy">
            <p className="public-kicker">A welcome from Al-Raajih</p>
            <h2 id="film-title">Meet the institute.</h2>
            <p>Discover the learning community, its approach and the tradition that informs our work.</p>
            <a className="refresh-film-link" href="https://www.youtube.com/watch?v=YMDcV2ccw-U" target="_blank" rel="noopener noreferrer">
              <Play size={14} aria-hidden="true" />
              Open video on YouTube
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
          <div className="refresh-video-frame">
            <iframe
              src="https://www.youtube-nocookie.com/embed/YMDcV2ccw-U?rel=0&playsinline=1"
              title="Introduction to Al-Raajih Institute"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </section>

        <section className="home-pathways public-section refresh-pathways" aria-labelledby="pathways-title">
          <div className="refresh-pathway-heading">
            <div>
              <p className="public-kicker">A guided progression</p>
              <h2 id="pathways-title">Two pathways.<br /><em>Study with direction.</em></h2>
            </div>
            <p>Published study guides set out the stages of learning. They describe progression, not current enrolment.</p>
          </div>
          <div className="refresh-pathway-list">
            <Link className="refresh-pathway" href="/roadmap#quran">
              <span className="refresh-pathway-number">01</span>
              <span className="refresh-pathway-main">
                <span className="refresh-pathway-title">Qur’an studies</span>
                <span className="refresh-pathway-detail">Seven stages · From Qaaidah essentials to the recitation traditions</span>
              </span>
              <span className="refresh-pathway-action">View pathway <ArrowUpRight size={16} aria-hidden="true" /></span>
            </Link>
            <Link className="refresh-pathway" href="/roadmap#arabic">
              <span className="refresh-pathway-number">02</span>
              <span className="refresh-pathway-main">
                <span className="refresh-pathway-title">Arabic studies</span>
                <span className="refresh-pathway-detail">Three stages · From foundational essentials to advanced study</span>
              </span>
              <span className="refresh-pathway-action">View pathway <ArrowUpRight size={16} aria-hidden="true" /></span>
            </Link>
          </div>
          <Link className="refresh-all-pathways" href="/roadmap">See the full learning roadmap <ArrowRight size={15} aria-hidden="true" /></Link>
        </section>

        <section className="refresh-scholars" aria-labelledby="scholars-title">
          <div className="refresh-scholars-intro">
            <p className="public-kicker">Scholarship & guidance</p>
            <h2 id="scholars-title">Endorsed by<br /><em>leading scholars.</em></h2>
            <p>Our learning is informed by scholars whose expertise spans Qur’anic sciences, recitation and Arabic.</p>
            <Link className="underlined-link" href="/about">More about the institute <ArrowUpRight size={15} aria-hidden="true" /></Link>
          </div>
          <div className="refresh-scholar-list">
            {scholars.map((scholar) => (
              <article className="refresh-scholar" key={scholar.index}>
                <span className="refresh-scholar-field">{scholar.index} <i /> {scholar.field}</span>
                <div className="refresh-scholar-name">
                  <h3>{scholar.name}</h3>
                  <p lang="ar" dir="rtl">{scholar.arabic}</p>
                </div>
                <p className="refresh-scholar-description">{scholar.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="home-course-feature refresh-course">
          <div className="feature-copy">
            <p className="public-kicker">In the course library</p>
            <span className="feature-number">TAJWĪD · POEM STUDY</span>
            <h2>Tuhfatul<br /><em>Atfaal</em></h2>
            <p>Explore a guided sharḥ of the poem’s core tajwīd rules with Ustadh Ibrahim. Weekly lessons begin 17 October.</p>
            <Link className="gold-button" href="/courses/tuhfatul-atfaal">View course · £45 <ArrowUpRight size={15} aria-hidden="true" /></Link>
          </div>
          <div className="feature-art">
            <img src={`${import.meta.env.BASE_URL}images/atelier-ustadh-ibrahim-manuscript.png`} alt="Illuminated Arabic manuscript open on a wooden book stand" loading="lazy" />
            <span>THE RECITATION ARTS <i /> AL-RAAJIH</span>
          </div>
        </section>

      </main>
    </PublicSiteShell>
  );
}
