import { type ReactNode } from "react";
import { Link } from "wouter";
import "@/styles/track-selection.css";

const instituteLogo = `${import.meta.env.BASE_URL}images/al-raajih-logo.png`;

function GatewayFrame({ children }: { children: ReactNode }) {
  return (
    <div className="raajih-gateway">
      <header className="raajih-gateway__header">
        <Link className="raajih-gateway__brand" href="/" aria-label="Al-Raajih Institute home">
          <img src={instituteLogo} alt="Al-Raajih Institute" />
        </Link>
        <p className="raajih-gateway__header-note">A place to begin</p>
      </header>
      {children}
      <footer className="raajih-gateway__footer">
        <span>Al-Raajih Institute</span>
        <span>Learning pathways</span>
      </footer>
    </div>
  );
}

export default function TrackSelectionPage() {
  return (
    <GatewayFrame>
      <main className="raajih-gateway__main">
        <section className="raajih-gateway__intro" aria-labelledby="track-selection-title">
          <p className="raajih-gateway__eyebrow">Your studies begin here</p>
          <h1 className="raajih-gateway__title" id="track-selection-title">
            Choose a <em>path</em>
          </h1>
          <p className="raajih-gateway__description">
            Begin with the area of study you would like to explore.
          </p>
        </section>

        <nav className="raajih-gateway__tracks" aria-label="Choose a study track">
          <Link className="raajih-gateway__track" href="/courses" aria-label="Explore Qur’an studies">
            <div className="raajih-gateway__track-top">
              <span className="raajih-gateway__track-index">01 / STUDY PATH</span>
              <span className="raajih-gateway__track-mark" aria-hidden="true">القرآن</span>
            </div>
            <h2 className="raajih-gateway__track-name">Qur’an</h2>
            <div className="raajih-gateway__track-bottom">
              <span>Explore Qur’an studies</span>
              <span className="raajih-gateway__arrow" aria-hidden="true">↗</span>
            </div>
          </Link>

          <Link className="raajih-gateway__track" href="/courses/arabic" aria-label="Explore Arabic studies">
            <div className="raajih-gateway__track-top">
              <span className="raajih-gateway__track-index">02 / STUDY PATH</span>
              <span className="raajih-gateway__track-mark" aria-hidden="true">العربية</span>
            </div>
            <h2 className="raajih-gateway__track-name">Arabic</h2>
            <div className="raajih-gateway__track-bottom">
              <span>Explore Arabic studies</span>
              <span className="raajih-gateway__arrow" aria-hidden="true">↗</span>
            </div>
          </Link>
        </nav>
      </main>
    </GatewayFrame>
  );
}

export function ArabicComingSoonPage() {
  return (
    <GatewayFrame>
      <main className="raajih-gateway__main">
        <section className="raajih-gateway__soon" aria-labelledby="arabic-coming-soon-title">
          <p className="raajih-gateway__eyebrow">Arabic studies</p>
          <h1 className="raajih-gateway__title" id="arabic-coming-soon-title">
            Arabic courses <em>coming soon</em>
          </h1>
          <p className="raajih-gateway__soon-copy">
            Arabic courses are on their way. In the meantime, you can return to the study paths.
          </p>
          <Link className="raajih-gateway__return" href="/">
            <span aria-hidden="true">←</span>
            Back to study paths
          </Link>
        </section>
      </main>
    </GatewayFrame>
  );
}
