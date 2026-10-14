import { useEffect } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { Link } from "wouter";
import { PublicSiteShell, usePublicPageMeta } from "@/components/public-site-shell";
import "@/styles/institute-home-angular.css";

const scholars = [
  {
    index: "01",
    field: "QUR’ANIC SCIENCES",
    name: "Sheikh Dr Mustafa al Asar",
    arabic: "الشيخ د. مصطفى الأعصر",
    image: "scholar-portraits/mustafa-al-asaar.png",
    description:
      "Professor at Al-Azhar University in Tanta, specialising in Qur’anic and Islamic sciences and Arabic. He holds ijazah in the minor and major ways, supervises postgraduate research, and is an author.",
  },
  {
    index: "02",
    field: "QIRAA’AAT",
    name: "Sheikh Yunus Ghalbaan",
    arabic: "الشيخ محمد يونس غلبان الدسوقي",
    image: "scholar-portraits/muhammad-yunus-al-ghalban.png",
    description:
      "Known for a short chain of transmission, ijazah in seven qira’at and a high isnad. A student of Sheikh Al-Fadili Abu Layla, he has granted ijazah to notable reciters.",
  },
  {
    index: "03",
    field: "ARABIC & BALAGHAH",
    name: "Dr Abdulrahmaan Fuudah",
    arabic: "الشيخ د. عبدالرحمن فودة",
    image: "scholar-portraits/abdulrahman-fooda.png",
    description:
      "A scholar of Qur’anic and general balaghah, and professor of Arabic, Literary Criticism and Comparative Literature at Dar El Ulum, Cairo University. He authored Bustan El Huda and an index to Fath Al-Bari.",
  },
];

const courses = [
  {
    number: "01",
    title: "Tuhfatul Atfaal",
    teacher: "Ustadh Ibrahim",
    detail: "Live weekly lessons · Begins 17 October",
    image: "course-covers/tuhfatul-atfaal.webp",
    href: "/courses/tuhfatul-atfaal",
    theme: "feature",
  },
  {
    number: "02",
    title: "Jazariyyah",
    teacher: "Ustadh Abdul-Rahman",
    detail: "Further course details forthcoming",
    image: "course-covers/jazariyyah.webp",
    href: "/courses/jazariyyah",
    theme: "dark",
  },
  {
    number: "03",
    title: "Shatibiyya + Durrah",
    teacher: "Shaykh Yusuf",
    detail: "Further course details forthcoming",
    image: "course-covers/shatibiyya-durrah.webp",
    href: "/courses/shatibiyya-durrah",
    theme: "dark",
  },
];

const publicImage = (fileName: string) => `${import.meta.env.BASE_URL}images/${fileName}`;

export default function InstituteHomePage() {
  useEffect(() => {
    const main = document.querySelector<HTMLElement>(".av-home");
    if (!main || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -5% 0px" });
    main.querySelectorAll<HTMLElement>("[data-reveal]").forEach((item) => observer.observe(item));
    main.classList.add("av-motion-ready");
    return () => {
      observer.disconnect();
      main.classList.remove("av-motion-ready");
    };
  }, []);

  usePublicPageMeta(
    "Al-Raajih Institute | Qur’anic and Arabic Study",
    "Study Qur’an and Arabic with Al-Raajih Institute, a London learning community guided by scholarship, tradition and care.",
  );

  return (
    <PublicSiteShell tone="light">
      <main id="public-main" className="av-home">
        <section className="av-hero" aria-labelledby="av-title">
          <div className="av-hero-grid" aria-hidden="true" />
          <div className="av-hero-copy">
            <p className="av-eyebrow">
              <span /> AL-RAAJIH INSTITUTE
              <Link className="av-eyebrow-read-more" href="/about">
                Read more <ArrowRight size={12} aria-hidden="true" />
              </Link>
            </p>
            <h1 id="av-title">Nurturing<br /><span>Quranic Heritage</span></h1>
            <p className="av-lede">
              Authentic Quranic education, where traditional systems meet modern learning methods.
            </p>
            <div className="av-actions">
              <Link className="av-button" href="/contact">Begin Your Journey <ArrowUpRight size={17} aria-hidden="true" /></Link>
              <Link className="av-text-link" href="/courses">Explore Programs <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
            <div className="av-hero-foot">
              <span>AL-RAAJIH INSTITUTE</span><i /><span>ESTABLISHED IN TRADITION</span>
            </div>
          </div>
          <figure className="av-video" data-reveal>
            <div className="av-video-label"><span className="av-video-play"><Play size={12} fill="currentColor" /></span> A NOTE FROM THE INSTITUTE</div>
            <div className="av-video-frame">
              <iframe
                src="https://www.youtube-nocookie.com/embed/YMDcV2ccw-U?rel=0&playsinline=1"
                title="Introduction to Al-Raajih Institute"
                loading="lazy"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
            <figcaption><span>Learning with purpose</span><span>01 / 03</span></figcaption>
            <span className="av-video-stamp" aria-hidden="true">AR</span>
          </figure>
          <a className="av-scroll" href="#courses"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} aria-hidden="true" /></a>
          <div className="av-hero-side" aria-hidden="true">AN INSTITUTE FOR QUR’ANIC LEARNING · LONDON</div>
        </section>

        <div className="av-marquee" aria-label="A tradition of learning, a path for every student">
          <div className="av-marquee-track" aria-hidden="true">
            {Array.from({ length: 4 }, (_, index) => (
              <span className="av-marquee-line" key={index}>A tradition of learning <b>×</b> A path for every student <b>×</b> Qur’an · Arabic · Recitation <b>×</b></span>
            ))}
          </div>
        </div>

        <section className="av-course-announcement" data-reveal aria-labelledby="av-course-announcement-title">
          <p className="av-course-announcement-kicker"><span aria-hidden="true" /> UPCOMING STUDY</p>
          <div className="av-course-announcement-copy">
            <h2 id="av-course-announcement-title">Tuhfatul Atfaal</h2>
            <p>Live weekly lessons with Ustadh Ibrahim begin 17 October.</p>
          </div>
          <Link className="av-course-announcement-link" href="/courses/tuhfatul-atfaal">
            Course details <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </section>

        <section className="av-offerings" id="courses" aria-labelledby="av-offerings-title">
          <div className="av-offerings-head" data-reveal>
            <div>
              <p className="av-section-label"><span>01</span> THE COURSE LIBRARY</p>
              <h2 id="av-offerings-title">Study that<br /><em>stays with you.</em></h2>
            </div>
            <div className="av-offerings-aside">
              <p>Selected courses &amp; explorations</p>
              <span>Traditional texts. Guided study.<br />A living relationship with knowledge.</span>
              <Link className="av-inline-link" href="/courses">View all courses <ArrowUpRight size={15} aria-hidden="true" /></Link>
            </div>
          </div>
          <div className="av-course-grid">
            {courses.map((course) => (
              <Link className={`av-course-card av-course-card-${course.theme}`} href={course.href} key={course.number} data-reveal>
                <div className="av-course-image-wrap">
                  <img src={publicImage(course.image)} alt="" loading="eager" decoding="sync" />
                  <span className="av-course-number">{course.number} / 03</span>
                  <span className="av-course-card-arrow"><ArrowUpRight size={20} aria-hidden="true" /></span>
                </div>
                <div className="av-course-card-copy">
                  <div><span className="av-course-teacher">{course.teacher}</span><span className="av-course-detail">{course.detail}</span></div>
                  <h3>{course.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="av-pathways" aria-labelledby="av-pathways-title">
          <div className="av-pathway-top" data-reveal>
            <div>
              <p className="av-section-label"><span>02</span> YOUR STUDY, MADE VISIBLE</p>
              <h2 id="av-pathways-title">A clear path.<br /><em>Step by step.</em></h2>
            </div>
            <p>Our roadmaps bring the traditional study journey into focus — a guide to what comes next, from first foundations to advanced study.</p>
          </div>
          <div className="av-pathway-grid">
            <Link className="av-pathway av-pathway-quran" href="/roadmap#quran" data-reveal>
              <span className="av-pathway-index">QUR’AN STUDIES <i /> 07 STAGES</span>
              <span className="av-pathway-count" aria-hidden="true">07</span>
              <span className="av-pathway-name">The Qur’an<br /><em>pathway</em></span>
              <span className="av-pathway-detail">From Qaaidah Essentials through the Complete Ijazah Program.</span>
              <span className="av-pathway-link">Explore the seven stages <ArrowUpRight size={16} aria-hidden="true" /></span>
            </Link>
            <Link className="av-pathway av-pathway-arabic" href="/roadmap#arabic" data-reveal>
              <span className="av-pathway-index">ARABIC LANGUAGE <i /> 03 STAGES</span>
              <span className="av-pathway-count" aria-hidden="true">03</span>
              <span className="av-pathway-name">Arabic<br /><em>pathway</em></span>
              <span className="av-pathway-detail">A three step journey to mastery.</span>
              <span className="av-pathway-link">Explore the three stages <ArrowUpRight size={16} aria-hidden="true" /></span>
            </Link>
          </div>
          <Link className="av-all-roadmap" data-reveal href="/roadmap">View the complete study roadmap <ArrowRight size={15} aria-hidden="true" /></Link>
        </section>

        <section className="av-scholars" aria-labelledby="av-scholars-title">
          <div className="av-scholars-heading" data-reveal>
            <p className="av-section-label av-section-label-dark"><span>03</span> KNOWLEDGE &amp; TRANSMISSION</p>
            <h2 id="av-scholars-title">Key facts<span>.</span></h2>
            <p>A snapshot of the scholarship and guidance behind our learning community.</p>
          </div>
          <div className="av-scholar-showcase">
            <article className="av-scholar av-scholar-primary" data-reveal>
              <img className="av-scholar-photo" src={publicImage(scholars[0].image)} alt="" loading="eager" decoding="sync" />
              <span className="av-scholar-field">{scholars[0].index} <i />{scholars[0].field}</span>
              <div className="av-scholar-name"><h3>{scholars[0].name}</h3><p lang="ar" dir="rtl">{scholars[0].arabic}</p></div>
              <p className="av-scholar-description">{scholars[0].description}</p>
              <span className="av-scholar-watermark" aria-hidden="true">01</span>
            </article>
            <div className="av-fact-card" data-reveal>
              <span className="av-fact-overline">GUIDED BY SCHOLARSHIP</span>
              <div className="av-fact-number">03</div>
              <h3>scholar endorsements</h3>
              <p>Specialists in Qur’anic sciences, qiraa’aat, Arabic and balaghah.</p>
              <div className="av-fact-rule" />
              <span className="av-fact-bottom">LEARN THROUGH A LIVING TRADITION</span>
            </div>
            <article className="av-scholar av-scholar-secondary" data-reveal>
              <img className="av-scholar-photo" src={publicImage(scholars[1].image)} alt="" loading="eager" decoding="sync" />
              <span className="av-scholar-field">{scholars[1].index} <i />{scholars[1].field}</span>
              <div className="av-scholar-name"><h3>{scholars[1].name}</h3><p lang="ar" dir="rtl">{scholars[1].arabic}</p></div>
              <p className="av-scholar-description">{scholars[1].description}</p>
              <span className="av-scholar-watermark" aria-hidden="true">02</span>
            </article>
          </div>
          <article className="av-scholar-third" data-reveal>
            <img src={publicImage(scholars[2].image)} alt="" loading="eager" decoding="sync" />
            <div className="av-scholar-third-meta"><span>{scholars[2].index} / {scholars[2].field}</span><h3>{scholars[2].name}</h3><p lang="ar" dir="rtl">{scholars[2].arabic}</p></div>
            <p>{scholars[2].description}</p>
            <Link href="/about" aria-label="Meet our scholars and advisors"><ArrowUpRight size={19} aria-hidden="true" /></Link>
          </article>
          <div className="av-scholar-note" data-reveal>
            <span className="av-note-mark">“</span>
            <p>Our curriculum is designed and verified by specialists.</p>
            <Link className="av-inline-link" href="/about">Meet our scholars and advisors <ArrowUpRight size={15} aria-hidden="true" /></Link>
          </div>
        </section>

        <section className="av-closing" data-reveal aria-labelledby="av-closing-title">
          <p className="av-section-label"><span>04</span> BEGIN WHERE YOU ARE</p>
          <h2 id="av-closing-title">The next step<br />starts <em>here.</em></h2>
          <div className="av-closing-actions">
            <Link className="av-button" href="/contact">Begin your journey <ArrowUpRight size={16} aria-hidden="true" /></Link>
            <Link className="av-closing-link" href="/sign-in">Learner portal <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
          <span className="av-closing-orbit" aria-hidden="true">AL-RAAJIH · LONDON · QUR’AN · ARABIC</span>
        </section>
      </main>
    </PublicSiteShell>
  );
}
