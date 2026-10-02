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
        .raajih-main{position:relative;flex:1;display:flex;flex-direction:column;justify-content:center;padding:54px clamp(24px,8vw,124px) 174px}
        .raajih-grain{position:absolute;inset:0;z-index:-1;opacity:.2;pointer-events:none;background-image:linear-gradient(rgba(203,189,145,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(203,189,145,.035) 1px,transparent 1px);background-size:72px 72px;mask-image:linear-gradient(90deg,black,transparent 96%)}
        .raajih-layout{position:relative;width:100%;max-width:1440px;margin:0 auto;display:grid;grid-template-columns:minmax(0,1.12fr) minmax(360px,.88fr);align-items:center;gap:clamp(38px,7vw,110px)}
        .raajih-copy{position:relative;z-index:2;max-width:760px}
        .raajih-eyebrow{display:flex;align-items:center;gap:12px;margin:0 0 27px;color:var(--gold);font-size:9px;font-weight:600;letter-spacing:.25em;text-transform:uppercase}
        .raajih-eyebrow:before{content:"";width:34px;height:1px;background:var(--gold)}
        .raajih-title{margin:0;color:var(--ivory);font-family:'Playfair Display',Georgia,serif;font-weight:500;font-size:clamp(56px,7vw,100px);line-height:.91;letter-spacing:-.052em}
        .raajih-title em{display:block;margin-top:.06em;color:var(--gold);font-weight:400}
        .raajih-description{max-width:500px;margin:32px 0 30px;color:#c3bfb3;font-size:14px;line-height:1.85}
        .raajih-actions{display:flex;align-items:center;gap:27px;flex-wrap:wrap}
        .raajih-textlink{display:inline-flex;align-items:center;gap:11px;padding:11px 0;border-bottom:1px solid rgba(203,189,145,.5);color:var(--ivory);font-size:9px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;text-decoration:none;transition:color .2s,border-color .2s}
        .raajih-textlink:hover{color:var(--gold);border-color:var(--gold)}
        .raajih-art-wrap{position:relative;display:grid;place-items:center;min-height:490px}
        .raajih-art-glow{position:absolute;width:82%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,rgba(203,189,145,.12),rgba(203,189,145,.025) 45%,transparent 70%);filter:blur(2px)}
        .raajih-art{position:relative;width:min(100%,410px);aspect-ratio:.82;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:48px 34px;background:linear-gradient(150deg,rgba(34,33,27,.96),rgba(19,19,16,.97));border:1px solid rgba(203,189,145,.65);box-shadow:0 30px 90px rgba(0,0,0,.4),0 0 0 8px rgba(203,189,145,.035),0 0 0 16px rgba(203,189,145,.018);transform:rotate(1deg)}
        .raajih-art:before,.raajih-art:after{content:"";position:absolute;inset:10px;border:1px solid rgba(203,189,145,.22);pointer-events:none}
        .raajih-art:after{inset:19px;border-color:rgba(203,189,145,.11)}
        .raajih-corner{position:absolute;width:20px;height:20px;border-color:var(--gold);opacity:.72}
        .raajih-corner-tl{top:5px;left:5px;border-top:1px solid;border-left:1px solid}
        .raajih-corner-br{right:5px;bottom:5px;border-right:1px solid;border-bottom:1px solid}
        .raajih-art-kicker{position:absolute;top:34px;color:#b8ad8c;font-size:8px;letter-spacing:.23em;text-transform:uppercase}
        .raajih-arabic{position:relative;z-index:1;margin:0;color:var(--gold);font-family:serif;font-size:clamp(54px,6.3vw,82px);line-height:1.26;text-shadow:0 3px 32px rgba(203,189,145,.15)}
        .raajih-ornament{display:flex;align-items:center;gap:13px;margin:20px 0 17px;color:var(--gold);font-size:9px}
        .raajih-ornament:before,.raajih-ornament:after{content:"";width:31px;height:1px;background:rgba(203,189,145,.58)}
        .raajih-art-title{margin:0;color:var(--ivory);font-family:'Playfair Display',Georgia,serif;font-size:clamp(24px,2.8vw,34px);font-style:italic;font-weight:400}
        .raajih-art-copy{max-width:235px;margin:12px 0 0;color:#bcb7a8;font-size:10px;line-height:1.8}
        .raajih-art-foot{position:absolute;bottom:35px;left:16%;right:16%;padding-top:14px;border-top:1px solid rgba(203,189,145,.25);color:#b8ad8c;font-size:8px;letter-spacing:.18em;text-transform:uppercase}
        .raajih-seal{position:absolute;right:-32px;bottom:65px;z-index:2;width:104px;height:104px;display:flex;flex-direction:column;align-items:center;justify-content:center;border:1px solid rgba(203,189,145,.55);border-radius:50%;background:#171713;color:var(--gold);text-align:center;box-shadow:0 10px 35px rgba(0,0,0,.35)}
        .raajih-seal strong{font-family:'Playfair Display',serif;font-size:25px;font-weight:500;line-height:1}
        .raajih-seal span{margin-top:5px;font-size:7px;letter-spacing:.13em;text-transform:uppercase}
        .raajih-info{position:absolute;bottom:0;left:clamp(24px,8vw,124px);right:clamp(24px,8vw,124px);height:120px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr)) 1.15fr;align-items:center;border-top:1px solid var(--rule)}
        .raajih-detail{height:54px;display:flex;flex-direction:column;justify-content:center;gap:8px;padding:0 25px;border-right:1px solid var(--rule)}
        .raajih-detail:first-child{padding-left:0}.raajih-detail:last-of-type{border:0}
        .raajih-detail-label{color:#b8ad8c;font-size:8px;letter-spacing:.18em;text-transform:uppercase}
        .raajih-detail-value{color:#eee9dc;font-size:11px}
        .raajih-info-note{justify-self:end;color:#a59e8b;font-size:8px;letter-spacing:.16em;text-align:right;text-transform:uppercase}
        @media(max-width:900px){
          .raajih-header{height:82px;padding:0 30px}.raajih-logo{width:250px}.raajih-nav{gap:20px;margin-right:18px}.raajih-nav a{font-size:10px}
          .raajih-main{padding:60px 38px 155px}.raajih-layout{grid-template-columns:minmax(0,1fr) minmax(270px,.8fr);gap:28px}
          .raajih-title{font-size:clamp(55px,7.4vw,76px)}.raajih-description{font-size:13px}.raajih-art-wrap{min-height:400px}.raajih-art{width:min(100%,330px)}
          .raajih-seal{right:-18px;bottom:34px;width:82px;height:82px}.raajih-seal strong{font-size:21px}
          .raajih-info{left:38px;right:38px;height:105px;grid-template-columns:repeat(3,minmax(0,1fr))}.raajih-info-note{display:none}
        }
        @media(max-width:640px){
          .raajih-header{height:75px;padding:0 21px}.raajih-brand{min-width:0}.raajih-logo{width:220px}.raajih-nav{display:none}.raajih-topcta{min-height:41px;padding:0 12px;font-size:8px}
          .raajih-main{justify-content:flex-start;padding:56px 23px 248px}.raajih-layout{display:flex;flex-direction:column;align-items:stretch;gap:32px}
          .raajih-eyebrow{margin-bottom:21px;font-size:8px}.raajih-title{font-size:clamp(54px,12.7vw,76px)}.raajih-description{max-width:470px;margin:22px 0 23px;font-size:12px;line-height:1.75}
          .raajih-actions{gap:17px}.raajih-cta{min-height:48px;padding:0 15px;font-size:8px}.raajih-textlink{font-size:8px}
          .raajih-art-wrap{position:absolute;right:-7px;top:370px;width:48%;min-height:0;opacity:.42;pointer-events:none}
          .raajih-art{width:100%;min-width:0;padding:20px 10px;transform:rotate(2deg)}.raajih-art-kicker,.raajih-art-foot{display:none}.raajih-arabic{font-size:clamp(29px,9vw,46px)}.raajih-art-title{font-size:16px}.raajih-art-copy{font-size:8px;margin-top:6px}.raajih-ornament{margin:9px 0}
          .raajih-seal{right:4px;bottom:-20px;width:68px;height:68px}.raajih-seal strong{font-size:18px}.raajih-seal span{font-size:6px}
          .raajih-info{left:23px;right:23px;height:103px;grid-template-columns:repeat(3,minmax(0,1fr))}
          .raajih-detail{height:47px;padding:0 10px;gap:6px}.raajih-detail:first-child{padding-left:0}.raajih-detail-label{font-size:7px;letter-spacing:.12em}.raajih-detail-value{font-size:9px}
        }
        @media(max-width:390px){.raajih-logo{width:178px}.raajih-topcta{padding:0 9px}.raajih-main{padding-left:19px;padding-right:19px}.raajih-title{font-size:53px}.raajih-info{left:19px;right:19px}.raajih-detail{padding:0 7px}.raajih-detail-value{font-size:8px}}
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
            <p className="raajih-eyebrow">A focused tajweed course <span>·</span> Al-Raajih</p>
            <h1 className="raajih-title" id="course-title">
              Explanation of
              <em>Tuhfatul Atfaal.</em>
            </h1>
            <p className="raajih-description">
              Study the celebrated poem and the foundational rules of tajweed, with a clear explanation designed to deepen your understanding of Qur’anic recitation.
            </p>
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
            <aside className="raajih-art" aria-label="Tuhfatul Atfaal course artwork">
              <span className="raajih-corner raajih-corner-tl" aria-hidden="true" />
              <span className="raajih-corner raajih-corner-br" aria-hidden="true" />
              <span className="raajih-art-kicker">A study in tajweed</span>
              <p className="raajih-arabic" lang="ar" dir="rtl">تُحْفَةُ<br />الأَطْفَال</p>
              <div className="raajih-ornament" aria-hidden="true">✦</div>
              <p className="raajih-art-title">A poem, explained</p>
              <p className="raajih-art-copy">A guided study of the text and its essential principles for recitation.</p>
              <div className="raajih-art-foot">Classical knowledge · clearly taught</div>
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
          <span className="raajih-info-note">Al-Raajih Institute · explanation of Tuhfatul Atfaal</span>
        </section>
      </main>
    </div>
  );
}