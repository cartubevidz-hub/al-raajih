import { useEffect } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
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

const offerings = [
  {
    index: "01",
    title: "Beginners Course",
    description:
      "Master the fundamentals of Qur'anic recitation through our comprehensive Qaaidah program.",
  },
  {
    index: "02",
    title: "Tajweed Course",
    description:
      "Perfect your recitation with theoretical knowledge and practical application.",
  },
  {
    index: "03",
    title: "Hifdh Course",
    description:
      "Structured program for memorising the entire Qur'an with proper techniques.",
  },
  {
    index: "04",
    title: "Arabic Course",
    description:
      "Learn Arabic to understand the divine words in their original form.",
  },
  {
    index: "05",
    title: "Qiraa'aat Al-Ashr",
    description:
      "Advanced study of the ten authentic modes of recitation.",
  },
  {
    index: "06",
    title: "Ijazah Program",
    description:
      "Earn traditional certification with an authentic chain of transmission.",
  },
];

const publicImage = (fileName: string) => `${import.meta.env.BASE_URL}images/${fileName}`;

export default function InstituteHomePage() {
  useEffect(() => {
    const main = document.querySelector<HTMLElement>(".av-home");
    if (!main || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    if (!("IntersectionObserver" in window)) return undefined;

    try {
      const targets = Array.from(main.querySelectorAll<HTMLElement>("[data-reveal]"));
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -7% 0px" });
      targets.forEach((target) => observer.observe(target));
      main.classList.add("av-motion-ready");
      return () => {
        observer.disconnect();
        main.classList.remove("av-motion-ready");
      };
    } catch {
      main.classList.remove("av-motion-ready");
      main.querySelectorAll("[data-reveal]").forEach((target) => target.classList.add("is-revealed"));
    }
    return undefined;
  }, []);

  usePublicPageMeta(
    "Al-Raajih Institute | Qur’anic and Arabic Study",
    "Study Qur’an and Arabic with Al-Raajih Institute, a London learning community guided by scholarship, tradition and care.",
  );

  return (
    <PublicSiteShell tone="light">
      <main id="public-main" className="av-home">
        <section className="av-hero" aria-labelledby="av-title">
          <div className="av-hero-copy">
            <p className="av-eyebrow"><span /> AL-RAAJIH INSTITUTE <i /> LONDON</p>
            <h1 id="av-title">Nurturing<br />Quranic<br /><em>Heritage</em></h1>
            <p className="av-lede">
              Authentic Quranic education, where traditional systems meet modern learning methods
            </p>
            <div className="av-actions">
              <Link className="av-button" href="/contact">Begin Your Journey <ArrowUpRight size={16} aria-hidden="true" /></Link>
              <Link className="av-text-link" href="/courses">Explore Programs <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
          </div>
          <figure className="av-video">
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
            <figcaption>
              <span>AL-RAAJIH INSTITUTE</span>
              <span>QUR’AN &amp; ARABIC · LONDON</span>
            </figcaption>
            <span className="av-video-index" aria-hidden="true">01</span>
          </figure>
          <a className="av-scroll" href="#courses">
            <span>Our Courses</span><span aria-hidden="true">↓</span>
          </a>
        </section>

        <section className="av-course-announcement" data-reveal aria-labelledby="av-course-announcement-title">
          <p className="av-course-announcement-kicker"><span aria-hidden="true" /> NEW COURSE</p>
          <div className="av-course-announcement-copy">
            <h2 id="av-course-announcement-title">Tuhfatul Atfaal</h2>
            <p>Weekly lessons with Ustadh Ibrahim begin 17 October.</p>
          </div>
          <Link className="av-course-announcement-link" href="/courses/tuhfatul-atfaal">
            Explore course <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </section>

        <section className="av-offerings" id="courses" aria-labelledby="av-offerings-title">
          <div className="av-offerings-intro" data-reveal>
            <p className="public-kicker">QUR’AN · ARABIC · RECITATION</p>
            <h2 id="av-offerings-title">Our<br /><em>Courses</em></h2>
            <p>Comprehensive study of the Islamic Sciences: Qur'an and Arabic</p>
            <Link className="av-inline-link" href="/courses">Explore all courses <ArrowUpRight size={15} aria-hidden="true" /></Link>
          </div>
          <div className="av-offering-list" data-reveal>
            {offerings.map((offering) => (
              <article className="av-offering" data-reveal key={offering.index}>
                <span className="av-offering-index">{offering.index}</span>
                <div>
                  <h3>{offering.title}</h3>
                  <p>{offering.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="refresh-pathways av-pathways" aria-labelledby="av-pathways-title">
          <div className="av-pathway-top" data-reveal>
            <div>
              <p className="public-kicker">STUDY ROADMAPS</p>
              <h2 id="av-pathways-title">Your Path To<br /><em>Quranic Excellence</em></h2>
            </div>
            <p>A seven step journey to mastery.<br /><span className="av-pathway-note">Study pathways are guides; current course availability may vary.</span></p>
          </div>
          <div className="av-pathway-grid" data-reveal>
            <Link className="av-pathway av-pathway-quran" href="/roadmap#quran">
              <span className="av-pathway-index">QUR’AN · 07 STAGES</span>
              <span className="av-pathway-count" aria-hidden="true">07</span>
              <span className="av-pathway-name">Qur’an<br /><em>studies</em></span>
              <span className="av-pathway-detail">From Qaaidah Essentials through the Complete Ijazah Program.</span>
              <span className="av-pathway-link">Explore all seven stages <ArrowUpRight size={15} aria-hidden="true" /></span>
            </Link>
            <Link className="av-pathway av-pathway-arabic" href="/roadmap#arabic">
              <span className="av-pathway-index">ARABIC · 03 STAGES</span>
              <span className="av-pathway-count" aria-hidden="true">03</span>
              <span className="av-pathway-name">Arabic<br /><em>language</em></span>
              <span className="av-pathway-detail">A three step journey to mastery.</span>
              <span className="av-pathway-link">Explore all three stages <ArrowUpRight size={15} aria-hidden="true" /></span>
            </Link>
          </div>
          <Link className="av-all-roadmap" data-reveal href="/roadmap">See the full learning roadmap <ArrowRight size={15} aria-hidden="true" /></Link>
        </section>

        <section className="av-scholars" aria-labelledby="av-scholars-title">
          <div className="av-scholars-intro" data-reveal>
            <p className="public-kicker">AL-RAAJIH INSTITUTE</p>
            <h2 id="av-scholars-title">Endorsed by<br /><em>Leading Scholars</em></h2>
            <p>A curriculum that's designed and verified by specialists.</p>
            <Link className="av-inline-link" href="/about">Meet our scholars and advisors <ArrowUpRight size={15} aria-hidden="true" /></Link>
          </div>
          <div className="av-scholar-list" data-reveal>
            {scholars.map((scholar) => (
              <article className="av-scholar" data-reveal key={scholar.index}>
                <img
                  className="av-scholar-photo"
                  src={publicImage(scholar.image)}
                  alt=""
                  loading="lazy"
                  decoding="sync"
                />
                <span className="av-scholar-field">{scholar.index}<i />{scholar.field}</span>
                <div className="av-scholar-name">
                  <h3>{scholar.name}</h3>
                  <p lang="ar" dir="rtl">{scholar.arabic}</p>
                </div>
                <p className="av-scholar-description">{scholar.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="av-closing" data-reveal aria-labelledby="av-closing-title">
          <p className="public-kicker">AL-RAAJIH INSTITUTE · LONDON</p>
          <h2 id="av-closing-title">Begin your journey.</h2>
          <div>
            <Link className="av-button av-button-forest" href="/contact">Begin Your Journey <ArrowUpRight size={15} aria-hidden="true" /></Link>
            <Link className="av-closing-link" href="/sign-in">Learner portal <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
        </section>
      </main>
    </PublicSiteShell>
  );
}
