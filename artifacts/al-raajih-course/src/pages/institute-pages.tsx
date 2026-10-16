import { useState, type FormEvent } from "react";
import { ArrowRight, ArrowUpRight, Check, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Link } from "wouter";
import { PublicSiteShell, usePublicPageMeta } from "@/components/public-site-shell";
import "@/styles/institute-refresh.css";
import "@/styles/about-page.css";

export function AboutPage() {
  usePublicPageMeta(
    "About Al-Raajih Institute",
    "A London institute for Qur’an and Arabic study. Meet our teachers and scholars, and explore our learning pathways.",
  );
  const scholars = [
    {
      index: "01",
      field: "QUR’ANIC SCIENCES",
      name: "Sheikh Mustafa Al-Asaar",
      arabic: "الشيخ د. مصطفى الأعصر",
      image: `${import.meta.env.BASE_URL}images/scholar-portraits/mustafa-al-asaar.png`,
      description: "Professor at Al-Azhar University in Tanta, specialising in Qur’anic and Islamic sciences and Arabic. He holds ijazah in the minor and major ways and supervises postgraduate research.",
    },
    {
      index: "02",
      field: "QIRAA’AAT",
      name: "Sheikh Muhammad Yunus Al-Ghalban",
      arabic: "الشيخ محمد يونس غلبان الدسوقي",
      image: `${import.meta.env.BASE_URL}images/scholar-portraits/muhammad-yunus-al-ghalban.png`,
      description: "A student of Sheikh Al-Fadili Abu Layla, known for a short chain of transmission, ijazah in seven qira’at and a high isnad.",
    },
    {
      index: "03",
      field: "ARABIC & BALAGHAH",
      name: "Sheikh Abdulrahman Fooda",
      arabic: "الشيخ د. عبدالرحمن فودة",
      image: `${import.meta.env.BASE_URL}images/scholar-portraits/abdulrahman-fooda.png`,
      description: "Professor of Arabic, Literary Criticism and Comparative Literature at Dar El Ulum, Cairo University, and a scholar of Qur’anic and general balaghah.",
    },
  ];
  const arabicTeachers = [
    {
      name: "Ustadh Ahmed Sameer",
      image: `${import.meta.env.BASE_URL}images/arabic-teachers/ahmed-sameer.webp`,
    },
    {
      name: "Ustadh Mohammad Ridwaan",
      image: `${import.meta.env.BASE_URL}images/arabic-teachers/mohammad-ridwaan.webp`,
    },
    {
      name: "Ustadh Muhammad Mahmoud",
      image: `${import.meta.env.BASE_URL}images/arabic-teachers/muhammad-mahmoud.webp`,
    },
    {
      name: "Sheikh Muhammad Lebeeb",
      image: `${import.meta.env.BASE_URL}images/arabic-teachers/muhammad-lebeeb.webp`,
    },
  ];
  const quranTeachers = [
    { name: "Shaykh Yusuf N", initials: "YN" },
    { name: "Abdul-Rahman H", initials: "AH" },
    { name: "Musa Q", initials: "MQ" },
    { name: "Ibrahim Q", initials: "IQ" },
  ];
  return (
    <PublicSiteShell tone="dark">
      <main id="public-main" className="institution-page about-page">
        <section className="editorial-hero">
          <p className="public-kicker">Al-Raajih Institute <span>/</span> Our purpose</p>
          <h1>Learning rooted<br />in the <em>tradition.</em></h1>
          <p>A London institute for Qur’anic and Arabic study, rooted in established traditions of learning.</p>
          <span className="editorial-hero-index">QUR’AN · ARABIC · GUIDED STUDY</span>
        </section>
        <section className="mission-section">
          <div className="section-number">01 <i /></div>
          <div className="mission-copy">
            <p className="public-kicker">Our mission</p>
            <h2>Clear guidance.<br /><em>Sound learning.</em></h2>
            <p>Study Qur’anic recitation, Tajweed, Qiraa’aat, memorisation and Arabic through structured courses.</p>
            <Link className="underlined-link" href="/roadmap">Explore the learning pathways <ArrowRight size={15} /></Link>
          </div>
        </section>
        <section className="about-teachers-section about-arabic-teachers-section" aria-labelledby="about-arabic-teachers-title">
          <div className="about-teachers-heading">
            <p className="public-kicker">Arabic studies</p>
            <h2 id="about-arabic-teachers-title">Meet our <em>Arabic teachers.</em></h2>
            <p className="about-teacher-swipe-hint"><span>Swipe to meet Arabic teachers</span><i /></p>
          </div>
          <div className="about-teacher-rail" role="region" aria-label="Arabic teachers" tabIndex={0}>
            <div className="about-teacher-grid">
              {arabicTeachers.map((teacher, index) => (
                <article className="about-teacher-card about-arabic-teacher-card" key={teacher.name}>
                  <img src={teacher.image} alt={`Portrait of ${teacher.name}`} loading="eager" decoding="sync" />
                  <p>Arabic teacher <span>0{index + 1}</span></p>
                  <h3>{teacher.name}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="about-teachers-section about-quran-teachers-section" aria-labelledby="about-quran-teachers-title">
          <div className="about-teachers-heading">
            <p className="public-kicker">Qur’an studies</p>
            <h2 id="about-quran-teachers-title">Meet our <em>Qur’an teachers.</em></h2>
            <p className="about-teacher-swipe-hint"><span>Swipe to meet Qur’an teachers</span><i /></p>
          </div>
          <div className="about-teacher-rail" role="region" aria-label="Qur’an teachers" tabIndex={0}>
            <div className="about-teacher-grid">
              {quranTeachers.map((teacher, index) => (
                <article className="about-teacher-card" key={teacher.name}>
                  <span className="about-teacher-monogram" aria-hidden="true">{teacher.initials}</span>
                  <p>Qur’an teacher <span>0{index + 1}</span></p>
                  <h3>{teacher.name}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="scholars-section">
          <div className="scholars-heading">
            <p className="public-kicker">Scholar endorsements</p>
            <h2>Leading<br /><em>scholars.</em></h2>
            <p>Experts in Qur’anic sciences, recitation and Arabic.</p>
            <p className="about-swipe-hint"><span>Swipe to meet the scholars</span><i /></p>
          </div>
          <div className="about-scholar-rail" role="region" aria-label="Scholars and advisors" tabIndex={0}>
            <div className="about-scholar-grid">
              {scholars.map((scholar) => (
                <article className={`about-scholar-card about-scholar-card-${scholar.index}`} key={scholar.index}>
                  <figure className="about-scholar-portrait">
                    <img src={scholar.image} alt={`Portrait of ${scholar.name}`} loading="eager" decoding="sync" />
                    <figcaption><span>{scholar.index}</span><i />{scholar.field}</figcaption>
                  </figure>
                  <div className="about-scholar-copy">
                    <h3>{scholar.name}</h3>
                    <p className="about-scholar-arabic" lang="ar" dir="rtl">{scholar.arabic}</p>
                    <p>{scholar.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="about-next">
          <span className="public-kicker">Study with purpose</span>
          <h2>Find your next step.</h2>
          <Link className="light-button" href="/courses">Explore current courses <ArrowUpRight size={15} /></Link>
        </section>
      </main>
    </PublicSiteShell>
  );
}

export { RoadmapPage } from "@/pages/roadmap";

export function PlansPage() {
  usePublicPageMeta("Study Plans & Fees", "Explore enquiry-led study plans at Al-Raajih Institute. Published hourly rates range from £7 to £15, subject to course, package and level.");
  const planDetails = [
    { title: "Essential", pace: "2 sessions / week", points: ["Grouped study and 1-1", "Progress tracking"] },
    { title: "Engaged", pace: "2–3 sessions / week", points: ["1-1 available", "Flexible scheduling"] },
    { title: "Committed", pace: "3–5 sessions / week", points: ["Personalised roadmap", "1-1 available", "Flexible scheduling"] },
  ];
  return (
    <PublicSiteShell tone="light">
      <main id="public-main" className="institution-page plans-page">
        <section className="editorial-hero editorial-hero--plans">
          <p className="public-kicker">Flexible study <span>/</span> Plans & fees</p>
          <h1>A pace that fits<br /><em>your season of study.</em></h1>
          <p>Tell us what you hope to learn and how often you can study. We’ll help you understand the options available to you.</p>
        </section>
        <section className="plans-range">
          <div className="plans-range-main"><span className="track-tag">PUBLISHED HOURLY RANGE</span><p>£7 <span>—</span> £15 <small>per hour</small></p></div>
          <p className="plans-disclaimer">Rates are subject to change by course, package and level. This range is for enquiry and planning; it is not a guaranteed quote.</p>
        </section>
        <section className="plan-list" aria-label="Study plan options">
          {planDetails.map((plan, index) => (
            <article className={`plan-entry${index === 1 ? " plan-entry--featured" : ""}`} key={plan.title}>
              <div className="plan-index">0{index + 1}</div>
              <div className="plan-main">
                <div className="plan-title-row"><h2>{plan.title}</h2><span>{plan.pace}</span></div>
                <ul>{plan.points.map((point) => <li key={point}><Check size={15} aria-hidden="true" />{point}</li>)}</ul>
              </div>
              <Link className="plan-enquire" href="/contact" aria-label={`Enquire about the ${plan.title} plan`}>Discuss this plan <ArrowUpRight size={15} /></Link>
            </article>
          ))}
        </section>
        <p className="plans-footnote">The right plan depends on your course, level and availability. Contact the institute for current details before making a decision.</p>
      </main>
    </PublicSiteShell>
  );
}

export function ContactPage() {
  usePublicPageMeta("Contact Al-Raajih Institute", "Enquire about Qur’an and Arabic study at Al-Raajih Institute. Contact us by WhatsApp, email or in person at Wembley High Road, London.");
  const [fallbackHref, setFallbackHref] = useState("");
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const course = String(form.get("course") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();
    const text = `Assalamu alaikum, I would like to enquire with Al-Raajih Institute.\n\nName: ${name}\nEmail: ${email}\nArea of study: ${course}\nMessage: ${message}`;
    const href = `https://wa.me/447300031267?text=${encodeURIComponent(text)}`;
    setFallbackHref(href);
    const opened = window.open(href, "_blank", "noopener,noreferrer");
    setStatus(opened ? "WhatsApp is open with your message ready to review and send. It has not been sent by this form." : "Your message is ready. Pop-ups may be blocked; use the link below to open WhatsApp and review it.");
  }

  return (
    <PublicSiteShell tone="dark">
      <main id="public-main" className="institution-page contact-page">
        <section className="editorial-hero editorial-hero--contact">
          <p className="public-kicker">Al-Raajih Institute <span>/</span> Contact</p>
          <h1>Let’s begin<br /><em>with a question.</em></h1>
          <p>Ask us about Qur’an or Arabic study. We’ll help you find the right next step.</p>
        </section>
        <div className="contact-layout">
          <section className="contact-form-panel">
            <div className="contact-form-heading">
              <div>
                <p className="public-kicker">01 <span>/</span> Your enquiry</p>
                <h2>What would you like to study?</h2>
              </div>
              <p className="contact-required-note"><span aria-hidden="true">*</span> Required fields</p>
            </div>
            <form className="institute-contact-form" onSubmit={handleSubmit}>
              <div className="contact-field-grid">
                <div className="contact-field">
                  <label htmlFor="contact-name">Your name <span aria-hidden="true">*</span></label>
                  <input id="contact-name" name="name" autoComplete="name" required data-testid="input-contact-name" />
                </div>
                <div className="contact-field">
                  <label htmlFor="contact-email">Email address <span aria-hidden="true">*</span></label>
                  <input id="contact-email" name="email" type="email" autoComplete="email" required data-testid="input-contact-email" />
                </div>
              </div>
              <div className="contact-field">
                <label htmlFor="contact-course">Course or area of study <span aria-hidden="true">*</span></label>
                <select id="contact-course" name="course" defaultValue="" required data-testid="select-contact-course">
                  <option value="" disabled>Select an area</option>
                  <option>Qur’an studies</option>
                  <option>Arabic studies</option>
                  <option>Tuhfatul Atfaal</option>
                  <option>Jazariyyah</option>
                  <option>Shatibiyya + Durrah</option>
                  <option>Study plans and fees</option>
                  <option>Other enquiry</option>
                </select>
              </div>
              <div className="contact-field">
                <label htmlFor="contact-message">Your message <span aria-hidden="true">*</span></label>
                <textarea id="contact-message" name="message" rows={5} required data-testid="textarea-contact-message" />
              </div>
              <button className="light-button contact-submit" type="submit" data-testid="button-contact-submit">Prepare WhatsApp message <ArrowUpRight size={16} /></button>
            </form>
            {status && <p className="contact-status" role="status" data-testid="status-contact-submit">{status}</p>}
            {fallbackHref && <a className="contact-fallback" href={fallbackHref} target="_blank" rel="noopener noreferrer" data-testid="link-whatsapp-fallback"><MessageCircle size={16} /> Open your prepared message in WhatsApp <ArrowUpRight size={15} /></a>}
            <p className="contact-privacy-note">WhatsApp opens with your message prepared. Review and send it there; this form does not send it.</p>
          </section>
          <aside className="contact-details">
            <p className="public-kicker">02 <span>/</span> Direct contact</p>
            <h2>Speak with<br /><em>the institute.</em></h2>
            <a href="https://wa.me/447300031267" target="_blank" rel="noopener noreferrer"><Phone size={17} /> +44 7300 031267 <ArrowUpRight size={14} /></a>
            <a href="mailto:info@al-raajih.com"><Mail size={17} /> info@al-raajih.com <ArrowUpRight size={14} /></a>
            <p className="contact-address"><MapPin size={17} /><span>519–521 Wembley High Road<br />London HA0 2DH</span></p>
            <p className="contact-detail-note">For course questions, mention the course name in your message.</p>
          </aside>
        </div>
      </main>
    </PublicSiteShell>
  );
}
