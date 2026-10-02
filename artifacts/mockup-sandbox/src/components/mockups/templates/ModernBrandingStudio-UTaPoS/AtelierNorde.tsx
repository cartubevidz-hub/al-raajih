import React from "react";

export default function AtelierNorde() {
  return (
    <div className="raajih-hero">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap');
        .raajih-hero{--night:#10100e;--panel:#171713;--ivory:#f3efe3;--gold:#cbbd91;--muted:#aaa596;--rule:rgba(203,189,145,.25);position:relative;isolation:isolate;display:flex;flex-direction:column;width:100%;min-height:100vh;min-height:100dvh;overflow:hidden;background:var(--night);color:var(--ivory);font-family:'DM Sans',sans-serif}
        .raajih-hero:before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(ellipse at 77% 52%,rgba(203,189,145,.105),transparent 36%),radial-gradient(ellipse at 18% 15%,rgba(203,189,145,.045),transparent 32%)}
        .raajih-header{height:104px;flex:none;display:flex;align-items:center;justify-content:space-between;gap:24px;padding:0 clamp(24px,5.4vw,84px);border-bottom:1px solid var(--rule);background:rgba(16,16,14,.82)}
        .raajih-brand{display:flex;align-items:center;min-width:190px;text-decoration:none}
        .raajih-logo{display:block;width:290px;max-width:100%;height:auto;object-fit:contain;object-position:left center}
        .raajih-nav{display:flex;align-items:center;gap:clamp(18px,3.4vw,48px);margin-left:auto;margin-right:clamp(16px,3vw,42px)}
        .raajih-nav a{position:relative;color:#d0cbbd;text-decoration:none;font-size:11px;transition:color .2s}
        .raajih-nav a:after{content:"";position:absolute;left:0;right:100%;bottom:-8px;height:1px;background:var(--gold);transition:right .2s}
        .raajih-nav a:hover{color:var(--gold)}.raajih-nav a:hover:after{right:0}
        .raajih-cta{display:inline-flex;align-items:center;justify-content:center;gap:15px;min-height:47px;padding:0 19px;background:var(--gold);color:#161510;text-decoration:none;font-size:9px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;transition:transform .2s,background .2s}
        .raajih-cta:hover{background:#ddd0a9;transform:translateY(-2px)}
        .raajih-topcta{white-space:nowrap}
        .raajih-main{position:relative;flex:1;display:flex;flex-direction:column;justify-content:center;padding:48px clamp(24px,8vw,124px) 166px}
        .raajih-grain{position:absolute;inset:0;z-index:-1;opacity:.2;pointer-events:none;background-image:linear-gradient(rgba(203,189,145,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(203,189,145,.035) 1px,transparent 1px);background-size:72px 72px;mask-image:linear-gradient(90deg,black,transparent 96%)}
        .raajih-layout{position:relative;width:100%;max-width:1440px;margin:0 auto;display:grid;grid-template-columns:minmax(0,1fr) minmax(390px,.92fr);align-items:center;gap:clamp(42px,6vw,94px)}
        .raajih-copy{position:relative;z-index:2;max-width:740px}
        .raajih-eyebrow{display:flex;align-items:center;gap:12px;margin:0 0 24px;color:var(--gold);font-size:9px;font-weight:600;letter-spacing:.25em;text-transform:uppercase}
        .raajih-eyebrow:before{content:"";width:34px;height:1px;background:var(--gold)}
        .raajih-title{margin:0;color:var(--ivory);font-family:'Playfair Display',Georgia,serif;font-weight:500;font-size:clamp(58px,7.1vw,101px);line-height:.89;letter-spacing:-.055em}
        .raajih-title em{display:block;margin-top:.06em;color:var(--gold);font-weight:400}
        .raajih-description{max-width:480px;margin:26px 0 23px;color:#c3bfb3;font-size:14px;line-height:1.85}
        .raajih-teacher{display:flex;align-items:center;gap:13px;margin:0 0 28px;padding:0;color:#f3efe3}
        .raajih-teacher-mark{width:39px;height:39px;display:grid;place-items:center;border:1px solid rgba(203,189,145,.65);border-radius:50%;color:var(--gold);font-family:'Playfair Display',serif;font-size:17px;font-style:italic}
        .raajih-teacher-copy{display:flex;flex-direction:column;gap:4px}
        .raajih-teacher-label{color:#a9a391;font-size:7px;font-weight:600;letter-spacing:.2em;text-transform:uppercase}
        .raajih-teacher-name{font-family:'Playfair Display',serif;font-size:16px;letter-spacing:.01em}
        .raajih-actions{display:flex;align-items:center;gap:27px;flex-wrap:wrap}
        .raajih-textlink{display:inline-flex;align-items:center;gap:11px;padding:11px 0;border-bottom:1px solid rgba(203,189,145,.5);color:var(--ivory);font-size:9px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;text-decoration:none;transition:color .2s,border-color .2s}
        .raajih-textlink:hover{color:var(--gold);border-color:var(--gold)}
        .raajih-art-wrap{position:relative;display:grid;place-items:center;min-height:510px}
        .raajih-art-glow{position:absolute;width:92%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,rgba(203,189,145,.15),rgba(203,189,145,.025) 48%,transparent 72%);filter:blur(2px)}
        .raajih-art{position:relative;width:min(100%,510px);aspect-ratio:.92;overflow:hidden;border:1px solid rgba(203,189,145,.54);box-shadow:0 36px 110px rgba(0,0,0,.52),0 0 0 8px rgba(203,189,145,.035);background:#201e18}
        .raajih-art-image{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:55% center;opacity:.86}
        .raajih-art:before{content:"";position:absolute;inset:0;z-index:1;background:linear-gradient(180deg,rgba(10,10,8,.18) 0%,rgba(10,10,8,.05) 38%,rgba(10,10,8,.24) 57%,rgba(10,10,8,.94) 100%),linear-gradient(90deg,rgba(10,10,8,.22),transparent 70%);pointer-events:none}
        .raajih-art:after{content:"";position:absolute;inset:13px;z-index:2;border:1px solid rgba(235,221,177,.34);pointer-events:none}
        .raajih-art-kicker{position:absolute;z-index:3;top:31px;left:34px;color:#f0dfaa;font-size:8px;letter-spacing:.24em;text-transform:uppercase}
        .raajih-art-content{position:absolute;z-index:3;left:36px;right:34px;bottom:40px}
        .raajih-art-rule{width:38px;height:1px;margin-bottom:15px;background:var(--gold)}
        .raajih-arabic{margin:0;color:#f1e3b9;font-family:serif;font-size:clamp(39px,4.4vw,61px);line-height:1.2;text-shadow:0 3px 30px rgba(0,0,0,.4)}
        .raajih-art-title{margin:12px 0 0;color:var(--ivory);font-family:'Playfair Display',Georgia,serif;font-size:clamp(24px,2.5vw,34px);font-style:italic;font-weight:400}
        .raajih-art-copy{max-width:310px;margin:7px 0 0;color:#d1c9b4;font-size:10px;line-height:1.75}
        .raajih-seal{position:absolute;right:-17px;top:42px;z-index:4;width:96px;height:96px;display:flex;flex-direction:column;align-items:center;justify-content:center;border:1px solid rgba(203,189,145,.72);border-radius:50%;background:#171713;color:var(--gold);text-align:center;box-shadow:0 10px 35px rgba(0,0,0,.4)}
        .raajih-seal strong{font-family:'Playfair Display',serif;font-size:24px;font-weight:500;line-height:1}
        .raajih-seal span{margin-top:5px;font-size:7px;letter-spacing:.13em;text-transform:uppercase}
        .raajih-info{position:absolute;bottom:0;left:clamp(24px,8vw,124px);right:clamp(24px,8vw,124px);height:112px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr)) 1.15fr;align-items:center;border-top:1px solid var(--rule)}
        .raajih-detail{height:54px;display:flex;flex-direction:column;justify-content:center;gap:8px;padding:0 25px;border-right:1px solid var(--rule)}
        .raajih-detail:first-child{padding-left:0}.raajih-detail:last-of-type{border:0}
        .raajih-detail-label{color:#b8ad8c;font-size:8px;letter-spacing:.18em;text-transform:uppercase}
        .raajih-detail-value{color:#eee9dc;font-size:11px}
        .raajih-info-note{justify-self:end;color:#a59e8b;font-size:8px;letter-spacing:.16em;text-align:right;text-transform:uppercase}
        @media(max-width:900px){
          .raajih-header{height:82px;padding:0 30px}.raajih-logo{width:250px}.raajih-nav{gap:20px;margin-right:18px}.raajih-nav a{font-size:10px}
          .raajih-main{padding:60px 38px 145px}.raajih-layout{grid-template-columns:minmax(0,1fr) minmax(270px,.82fr);gap:28px}
          .raajih-title{font-size:clamp(55px,7.4vw,76px)}.raajih-description{font-size:13px}.raajih-art-wrap{min-height:390px}.raajih-art{width:min(100%,365px)}.raajih-art-content{left:28px;bottom:32px}.raajih-arabic{font-size:clamp(38px,5vw,54px)}
          .raajih-seal{right:-15px;top:36px;width:78px;height:78px}.raajih-seal strong{font-size:21px}
          .raajih-info{left:38px;right:38px;height:105px;grid-template-columns:repeat(3,minmax(0,1fr))}.raajih-info-note{display:none}
        }
        @media(max-width:640px){
          .raajih-header{height:75px;padding:0 21px}.raajih-brand{min-width:0}.raajih-logo{width:220px}.raajih-nav{display:none}.raajih-topcta{min-height:41px;padding:0 12px;font-size:8px}
          .raajih-header{height:75px;padding:0 18px}.raajih-brand{min-width:0}.raajih-logo{width:190px}.raajih-nav{display:none}.raajih-topcta{min-height:41px;padding:0 12px;font-size:8px}
          .raajih-main{justify-content:flex-start;padding:43px 23px 40px}.raajih-layout{display:flex;flex-direction:column;align-items:stretch;gap:27px}
          .raajih-eyebrow{margin-bottom:19px;font-size:8px}.raajih-title{font-size:clamp(52px,12vw,72px)}.raajih-description{max-width:470px;margin:21px 0 18px;font-size:12px;line-height:1.75}
          .raajih-teacher{margin-bottom:23px}.raajih-actions{gap:17px}.raajih-cta{min-height:48px;padding:0 15px;font-size:8px}.raajih-textlink{font-size:8px}
          .raajih-art-wrap{position:relative;right:auto;top:auto;width:100%;min-height:310px;opacity:1;pointer-events:auto}
          .raajih-art{width:100%;max-width:460px;aspect-ratio:1.12}.raajih-art-kicker{top:24px;left:27px}.raajih-art-content{left:28px;right:27px;bottom:29px}.raajih-arabic{font-size:clamp(37px,10vw,56px)}.raajih-art-title{font-size:23px}.raajih-art-copy{font-size:9px;margin-top:5px}
          .raajih-seal{right:9px;top:15px;width:72px;height:72px}.raajih-seal strong{font-size:19px}.raajih-seal span{font-size:6px}
          .raajih-info{position:relative;left:auto;right:auto;height:auto;min-height:89px;margin-top:29px;grid-template-columns:repeat(3,minmax(0,1fr))}
          .raajih-detail{height:47px;padding:0 10px;gap:6px}.raajih-detail:first-child{padding-left:0}.raajih-detail-label{font-size:7px;letter-spacing:.12em}.raajih-detail-value{font-size:9px}
        }
        @media(max-width:390px){.raajih-logo{width:158px}.raajih-topcta{padding:0 9px}.raajih-main{padding-left:19px;padding-right:19px}.raajih-title{font-size:52px}.raajih-info{left:19px;right:19px}.raajih-detail{padding:0 7px}.raajih-detail-value{font-size:8px}}
        @media(max-height:700px) and (min-width:901px){.raajih-header{height:76px}.raajih-main{padding-top:32px;padding-bottom:140px}.raajih-art-wrap{min-height:400px}.raajih-art{width:min(100%,335px)}.raajih-info{height:100px}}
      `}</style>
      <header className="raajih-header">
        <a className="raajih-brand" href="https://al-raajih.com" aria-label="Al-Raajih Institute home">
          <img className="raajih-logo" src="https://al-raajih.com/images/AR_LOGO.png" alt="Al-Raajih Institute — Arabic language and Qur’anic sciences" />
        </a>
        <nav className="raajih-nav" aria-label="Course navigation">
          <a href="#course">The course</a>
          <a href="#study">What you’ll study</a>
          <a href="#investment">Course fee</a>
        </nav>
        <a className="raajih-cta raajih-topcta" href="https://al-raajih.com/contact.html" target="_blank" rel="noreferrer">
          Enquire now <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main className="raajih-main" id="course">
        <div className="raajih-grain" aria-hidden="true" />
        <div className="raajih-layout">
          <section className="raajih-copy" aria-labelledby="course-title">
            <p className="raajih-eyebrow">A guided study <span>·</span> Al-Raajih Institute</p>
            <h1 className="raajih-title" id="course-title">
              Tuhfatul
              <em>Atfaal.</em>
            </h1>
            <p className="raajih-description">
              The celebrated poem, opened verse by verse. Study its essential tajweed principles with <strong>Ustadh Ibrahim</strong> and bring greater understanding to every recitation.
            </p>
            <div className="raajih-teacher">
              <span className="raajih-teacher-mark" aria-hidden="true">I</span>
              <span className="raajih-teacher-copy">
                <span className="raajih-teacher-label">Your guide through the text</span>
                <span className="raajih-teacher-name">Ustadh Ibrahim</span>
              </span>
            </div>
            <div className="raajih-actions">
              <a className="raajih-cta" href="https://al-raajih.com/contact.html" target="_blank" rel="noreferrer">
                Enquire about the course <span aria-hidden="true">→</span>
              </a>
              <a className="raajih-textlink" href="#study">
                Explore the course <span aria-hidden="true">↓</span>
              </a>
            </div>
          </section>

          <div className="raajih-art-wrap" id="study">
            <div className="raajih-art-glow" aria-hidden="true" />
            <aside className="raajih-art" aria-label="Illuminated tajweed manuscript">
              <img className="raajih-art-image" src="/__mockup/images/atelier-ustadh-ibrahim-manuscript.png" alt="An illuminated Arabic manuscript open on a wooden book stand" />
              <span className="raajih-art-kicker">The classical poem · explained</span>
              <div className="raajih-art-content">
                <div className="raajih-art-rule" aria-hidden="true" />
                <p className="raajih-arabic" lang="ar" dir="rtl">تُحْفَةُ الأَطْفَال</p>
                <p className="raajih-art-title">Knowledge passed on.</p>
                <p className="raajih-art-copy">A guided reading of the text and its essential principles for Qur’anic recitation.</p>
              </div>
            </aside>
            <div className="raajih-seal" aria-label="One-off course fee, £45">
              <strong>£45</strong>
              <span>one-off fee</span>
            </div>
          </div>
        </div>

        <section className="raajih-info" id="investment" aria-label="Course details">
          <div className="raajih-detail">
            <span className="raajih-detail-label">Subject</span>
            <span className="raajih-detail-value">Qur’anic recitation</span>
          </div>
          <div className="raajih-detail">
            <span className="raajih-detail-label">Classical text</span>
            <span className="raajih-detail-value">Tuhfatul Atfaal</span>
          </div>
          <div className="raajih-detail">
            <span className="raajih-detail-label">Course fee</span>
            <span className="raajih-detail-value">£45 · one-off</span>
          </div>
          <span className="raajih-info-note">Taught by Ustadh Ibrahim · Al-Raajih Institute</span>
        </section>
      </main>
    </div>
  );
}