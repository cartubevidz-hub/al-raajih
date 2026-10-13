import { useState, type FormEvent } from "react";
import { ArrowRight, ArrowUpRight, Check, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Link } from "wouter";
import { PublicSiteShell, usePublicPageMeta } from "@/components/public-site-shell";
import "@/styles/institute-refresh.css";

export function AboutPage() {
  usePublicPageMeta("About the Institute", "Learn about Al-Raajih Institute’s mission and the qualified scholars and advisors guiding our Qur’anic and Arabic studies.");
  return (
    <PublicSiteShell tone="light">
      <main id="public-main" className="institution-page about-page">
        <section className="editorial-hero">
          <p className="public-kicker">Al-Raajih Institute <span>/</span> Our purpose</p>
          <h1>A living relationship<br />with the <em>Qur’an.</em></h1>
          <p>We nurture a profound relationship with the Qur’an through recitation and memorisation—guided by qualified teachers and the recognised traditions of learning.</p>
          <span className="editorial-hero-index">EST. IN TRADITION · OPEN TO ALL WHO SEEK</span>
        </section>
        <section className="mission-section">
          <div className="section-number">01 <i /></div>
          <div className="mission-copy">
            <p className="public-kicker">Our mission</p>
            <h2>Sound knowledge.<br /><em>Lasting connection.</em></h2>
            <p>Our qualified teachers cover Tajweed, Qiraa’aat and memorisation. Tailored programs support lifelong learning and spiritual growth, helping students approach the Qur’an with understanding, discipline and reverence.</p>
            <p>Traditional systems of transmission sit alongside accessible, guided online learning—so students can take meaningful steps from wherever they begin.</p>
            <Link className="underlined-link" href="/roadmap">Explore the learning pathways <ArrowRight size={15} /></Link>
          </div>
        </section>
        <section className="scholars-section">
          <div className="scholars-heading">
            <p className="public-kicker">Scholars & advisors</p>
            <h2>Guidance shaped<br />by scholarship.</h2>
            <p>Our teaching is informed by the work and expertise of scholars whose studies span Qur’anic sciences, recitation and Arabic.</p>
          </div>
          <div className="scholar-list">
            <article className="scholar-entry">
              <span className="scholar-index">01 / QUR’ANIC SCIENCES</span>
              <h3>Sheikh Mustafa Al-Asaar</h3>
              <p>Professor at Al-Azhar University in Tanta, specialising in Qur’anic and Islamic sciences and Arabic. He holds ijazah in the minor and major ways, supervises postgraduate research, and is an author.</p>
            </article>
            <article className="scholar-entry">
              <span className="scholar-index">02 / QIRAA’AAT</span>
              <h3>Sheikh Muhammad Yunus Al-Ghalban</h3>
              <p>Known for a short chain of transmission, ijazah in seven qira’at and a high isnad. A student of Sheikh Al-Fadili Abu Layla, he has granted ijazah to notable reciters.</p>
            </article>
            <article className="scholar-entry">
              <span className="scholar-index">03 / ARABIC & BALAGHAH</span>
              <h3>Sheikh Abdulrahman Fooda</h3>
              <p>A scholar of Qur’anic and general balaghah, and professor of Arabic, Literary Criticism and Comparative Literature at Dar El Ulum, Cairo University. He authored Bustan El Huda and an index to Fath Al-Bari.</p>
            </article>
          </div>
        </section>
        <section className="about-next">
          <span className="public-kicker">Study with purpose</span>
          <h2>Begin with a clear next step.</h2>
          <Link className="light-button" href="/courses">Explore current courses <ArrowUpRight size={15} /></Link>
        </section>
      </main>
    </PublicSiteShell>
  );
}

const quranStages = [
  ["01", "Qaaidah Essentials", "Begin with the foundations of reading and pronunciation."],
  ["02", "Tajweed Foundations", "Develop the foundational rules and their application in recitation."],
  ["03", "Memorisation / Hifdh", "Build a guided practice in memorisation and revision."],
  ["04", "Advanced Tajweed", "Study the mutoon: Tuhfatul Atfaal, Salsabil Al-Shafi and Al-Jazariyyah."],
  ["05", "Ijaza Program [Hafs]", "A pathway in the Hafs recitation tradition."],
  ["06", "Qir’aat Ashr—Foundations", "Begin study of the ten recitations."],
  ["07", "Complete Ijazah Program", "Qiraa’aat Al-Ashr through the study of mutoon."],
];

const arabicStages = [
  ["01", "Foundational & Essentials", "Build a foundation in Arabic language study."],
  ["02", "Advanced Linguistics", "Progress to advanced linguistic study."],
  ["03", "Advanced Plus Study", "Continue into the advanced plus stage."],
];

export function RoadmapPage() {
  usePublicPageMeta("Study Roadmap", "Explore Al-Raajih Institute’s seven-stage Qur’an pathway and three-stage Arabic pathway, from foundational study to advanced recitation.");
  return (
    <PublicSiteShell tone="light">
      <main id="public-main" className="institution-page roadmap-page refresh-roadmap-page">
        <section className="editorial-hero editorial-hero--roadmap refresh-roadmap-hero">
          <p className="public-kicker">A guided progression <span>/</span> Learning pathways</p>
          <h1>Study with direction.<br /><em>Grow with purpose.</em></h1>
          <p>Use these pathways to understand how study may progress. Your next step depends on your experience and goals.</p>
          <a className="underlined-link" href="#quran">Explore the Qur’an pathway <ArrowRight size={15} /></a>
          <p className="refresh-roadmap-disclaimer">A pathway is a study guide and does not confirm current enrolment or course availability.</p>
        </section>
        <section className="roadmap-track refresh-roadmap-track" id="quran" aria-labelledby="quran-roadmap-title">
          <header className="roadmap-track-heading">
            <div><span className="track-tag">PATHWAY 01</span><h2 id="quran-roadmap-title">Qur’an studies</h2></div>
            <p>Seven stages from the essentials of reading through the recitation traditions.</p>
          </header>
          <div className="stage-list">
            {quranStages.map(([number, title, description]) => (
              <article className="stage-row" key={number}>
                <span className="stage-number">{number}</span>
                <div className="stage-content"><h3>{title}</h3><p>{description}</p></div>
                {number === "04" && <Link href="/courses/tuhfatul-atfaal" className="stage-related">Current course <ArrowUpRight size={14} /></Link>}
              </article>
            ))}
          </div>
        </section>
        <section className="roadmap-track roadmap-track--arabic refresh-roadmap-track" id="arabic" aria-labelledby="arabic-roadmap-title">
          <header className="roadmap-track-heading">
            <div><span className="track-tag">PATHWAY 02</span><h2 id="arabic-roadmap-title">Arabic studies</h2></div>
            <p>A published three-stage progression from foundational essentials to advanced study.</p>
          </header>
          <div className="stage-list">
            {arabicStages.map(([number, title, description]) => (
              <article className="stage-row" key={number}>
                <span className="stage-number">{number}</span>
                <div className="stage-content"><h3>{title}</h3><p>{description}</p></div>
              </article>
            ))}
          </div>
          <p className="roadmap-note">A pathway is a study guide and does not confirm current enrolment or course availability. Contact us to discuss your level and learning goals.</p>
        </section>
      </main>
    </PublicSiteShell>
  );
}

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
    <PublicSiteShell tone="light">
      <main id="public-main" className="institution-page contact-page">
        <section className="editorial-hero editorial-hero--contact">
          <p className="public-kicker">We’re here to help <span>/</span> Contact</p>
          <h1>Begin with<br /><em>a conversation.</em></h1>
          <p>Tell us about your interests, experience or questions. A member of the institute can help you consider a suitable next step.</p>
        </section>
        <div className="contact-layout">
          <section className="contact-form-panel">
            <p className="public-kicker">Your enquiry</p>
            <h2>What would you like to study?</h2>
            <form className="institute-contact-form" onSubmit={handleSubmit}>
              <label htmlFor="contact-name">Your name</label>
              <input id="contact-name" name="name" autoComplete="name" required data-testid="input-contact-name" />
              <label htmlFor="contact-email">Email address</label>
              <input id="contact-email" name="email" type="email" autoComplete="email" required data-testid="input-contact-email" />
              <label htmlFor="contact-course">Course or area of study</label>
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
              <label htmlFor="contact-message">Your message</label>
              <textarea id="contact-message" name="message" rows={5} required data-testid="textarea-contact-message" />
              <button className="light-button contact-submit" type="submit" data-testid="button-contact-submit">Prepare WhatsApp enquiry <ArrowUpRight size={16} /></button>
            </form>
            {status && <p className="contact-status" role="status" data-testid="status-contact-submit">{status}</p>}
            {fallbackHref && <a className="contact-fallback" href={fallbackHref} target="_blank" rel="noopener noreferrer" data-testid="link-whatsapp-fallback"><MessageCircle size={16} /> Open your prepared message in WhatsApp <ArrowUpRight size={15} /></a>}
            <p className="contact-privacy-note">Your browser will open WhatsApp so you can review and send the message yourself. This form does not send or confirm delivery.</p>
          </section>
          <aside className="contact-details">
            <p className="public-kicker">Visit or write</p>
            <h2>Al-Raajih<br /><em>Institute</em></h2>
            <a href="https://wa.me/447300031267" target="_blank" rel="noopener noreferrer"><Phone size={17} /> +44 7300 031267 <ArrowUpRight size={14} /></a>
            <a href="mailto:info@al-raajih.com"><Mail size={17} /> info@al-raajih.com <ArrowUpRight size={14} /></a>
            <p className="contact-address"><MapPin size={17} /><span>519–521 Wembley High Road<br />London HA0 2DH</span></p>
            <span className="contact-detail-rule" />
            <p>For course-specific questions, include the course name in your enquiry. Further details will be shared when confirmed.</p>
          </aside>
        </div>
      </main>
    </PublicSiteShell>
  );
}
