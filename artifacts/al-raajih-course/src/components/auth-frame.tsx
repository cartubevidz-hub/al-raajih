import { useEffect, useState, type ReactNode, type FocusEvent } from "react";
import { Link } from "wouter";
import { INSTITUTE_LOGO_URL } from "@/lib/brand";
import { AUTH_HADITHS } from "@/components/auth-hadith";

const HADITH_ROTATION_MS = 9000;

export function AuthFrame({
  children,
  eyebrow,
  title,
}: {
  children: ReactNode;
  eyebrow: string;
  title: string;
}) {
  const [activeHadithIndex, setActiveHadithIndex] = useState(0);
  const [rotationPaused, setRotationPaused] = useState(false);
  const [focusWithinHadith, setFocusWithinHadith] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const hadith = AUTH_HADITHS[activeHadithIndex];

  useEffect(() => {
    if (
      rotationPaused ||
      focusWithinHadith ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;
    const interval = window.setInterval(() => {
      setActiveHadithIndex((current) => (current + 1) % AUTH_HADITHS.length);
    }, HADITH_ROTATION_MS);
    return () => window.clearInterval(interval);
  }, [activeHadithIndex, focusWithinHadith, rotationPaused]);

  function selectHadith(index: number) {
    const nextIndex = (index + AUTH_HADITHS.length) % AUTH_HADITHS.length;
    const nextHadith = AUTH_HADITHS[nextIndex];
    setActiveHadithIndex(nextIndex);
    setAnnouncement(`${nextHadith.translation} ${nextHadith.citation}.`);
  }

  function handleHadithBlur(event: FocusEvent<HTMLElement>) {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setFocusWithinHadith(false);
    }
  }

  return (
    <main className="auth-page">
      <header className="auth-header">
        <Link className="raajih-brand" href="/" aria-label="Al-Raajih Institute course home">
          <img className="raajih-logo" src={INSTITUTE_LOGO_URL} alt="Al-Raajih Institute" />
        </Link>
        <Link className="auth-back-link" href="/">Back to course <span aria-hidden="true">↗</span></Link>
      </header>
      <section className="auth-layout" aria-label="Account access">
        <aside
          className="auth-hadith"
          aria-label="A rotating reminder from authentic hadith"
          onFocusCapture={() => setFocusWithinHadith(true)}
          onBlurCapture={handleHadithBlur}
        >
          <div className="auth-hadith-header">
            <p className="auth-hadith-kicker">A REMINDER FOR THE SEEKER</p>
          </div>
          <div className="auth-hadith-entry" key={hadith.id}>
            <p className="auth-hadith-arabic" lang="ar" dir="rtl">{hadith.arabic}</p>
            <blockquote className="auth-hadith-translation">“{hadith.translation}”</blockquote>
            <div className="auth-hadith-meta">
              <div className="auth-hadith-citation">
                <span>{hadith.topic}</span>
                <a href={hadith.href} target="_blank" rel="noreferrer noopener">
                  {hadith.citation}<span aria-hidden="true"> ↗</span>
                </a>
              </div>
              <div className="auth-hadith-controls" role="group" aria-label="Hadith controls">
                <button
                  className="auth-hadith-arrow"
                  type="button"
                  aria-label="Previous hadith"
                  onClick={() => selectHadith(activeHadithIndex - 1)}
                >
                  <span aria-hidden="true">←</span>
                </button>
                <span className="auth-hadith-count" aria-live="off">
                  {String(activeHadithIndex + 1).padStart(2, "0")} <i aria-hidden="true">/</i> {String(AUTH_HADITHS.length).padStart(2, "0")}
                </span>
                <button
                  className="auth-hadith-arrow"
                  type="button"
                  aria-label="Next hadith"
                  onClick={() => selectHadith(activeHadithIndex + 1)}
                >
                  <span aria-hidden="true">→</span>
                </button>
                <button
                  className="auth-hadith-toggle"
                  type="button"
                  aria-label={rotationPaused ? "Resume hadith rotation" : "Pause hadith rotation"}
                  aria-pressed={rotationPaused}
                  onClick={() => setRotationPaused((paused) => !paused)}
                >
                  {rotationPaused ? "Resume" : "Pause"}
                </button>
              </div>
            </div>
          </div>
          <span className="auth-sr-only" aria-live="polite" aria-atomic="true">{announcement}</span>
        </aside>
        <div className="auth-signin-layout">
          <div className="auth-introduction">
            <p className="auth-eyebrow">{eyebrow}</p>
            <h1 id="auth-title">{title}</h1>
            <p className="auth-copy">
              A quiet place to continue your guided reading of Tuhfatul Atfaal with Ustadh Ibrahim.
            </p>
          </div>
          <div className="auth-form-wrap">{children}</div>
        </div>
      </section>
      <footer className="auth-footer"><span>AL-RAAJIH INSTITUTE</span><i /><span>A GUIDED STUDY · TUHFATUL ATFAAL</span></footer>
    </main>
  );
}