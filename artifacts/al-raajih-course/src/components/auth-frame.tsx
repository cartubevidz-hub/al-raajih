import { useEffect, useState, type ReactNode } from "react";
import { Link } from "wouter";
import { INSTITUTE_LOGO_URL } from "@/lib/brand";
import { AUTH_HADITHS } from "@/components/auth-hadith";

const HADITH_ROTATION_MS = 9000;

export function AuthFrame({
  children,
  title,
  courseTitle,
}: {
  children: ReactNode;
  title: string;
  courseTitle?: string;
}) {
  const [activeHadithIndex, setActiveHadithIndex] = useState(0);
  const hadith = AUTH_HADITHS[activeHadithIndex];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const interval = window.setInterval(() => {
      setActiveHadithIndex((current) => (current + 1) % AUTH_HADITHS.length);
    }, HADITH_ROTATION_MS);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <main className="auth-page">
      <header className="auth-header">
        <Link className="raajih-brand" href="/courses" aria-label="Al-Raajih Institute course home">
          <img className="raajih-logo" src={INSTITUTE_LOGO_URL} alt="Al-Raajih Institute" />
        </Link>
        <Link className="auth-back-link" href="/courses">Back to courses <span aria-hidden="true">↗</span></Link>
      </header>
      <section className="auth-layout" aria-label="Account access">
        <aside
          className="auth-hadith"
          data-hadith-id={hadith.id}
          aria-label="A rotating reminder from authentic hadith"
        >
          <div className="auth-hadith-entry" key={hadith.id}>
            <p className="auth-hadith-arabic" lang="ar" dir="rtl">{hadith.arabic}</p>
            <blockquote className="auth-hadith-translation">“{hadith.translation}”</blockquote>
            <div className="auth-hadith-citation">
              <span>{hadith.topic}</span>
              <a href={hadith.href} target="_blank" rel="noreferrer noopener">
                {hadith.citation}
                <svg
                  className="auth-citation-external-icon"
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M9 3h4v4M13 3 7 9m4 0v4H3V5h4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              </a>
            </div>
          </div>
        </aside>
        <div className="auth-signin-layout">
          <div className="auth-introduction">
            <h1 id="auth-title">{title}</h1>
            <p className="auth-copy">
              {courseTitle
                ? `A quiet place to continue your guided study of ${courseTitle}.`
                : "A quiet place for your learning at Al-Raajih Institute."}
            </p>
          </div>
          <div className="auth-form-wrap">{children}</div>
        </div>
      </section>
      <footer className="auth-footer"><span>AL-RAAJIH INSTITUTE</span><i /><span>{courseTitle ? `A GUIDED STUDY · ${courseTitle.toUpperCase()}` : "YOUR AL-RAAJIH LEARNING SPACE"}</span></footer>
    </main>
  );
}