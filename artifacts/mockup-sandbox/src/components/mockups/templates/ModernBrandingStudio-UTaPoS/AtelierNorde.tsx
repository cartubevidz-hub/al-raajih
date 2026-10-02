import React from "react";

export default function AtelierNorde() {
  return (
    <div className="raajih-hero">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap');
        .raajih-hero{--paper:#11110f;--ink:#f4f0e5;--sage:#c9bc92;--line:rgba(201,188,146,.25);position:relative;isolation:isolate;display:flex;flex-direction:column;width:100%;min-height:100vh;overflow:hidden;background:var(--paper);color:var(--ink);font-family:'DM Sans',sans-serif}
        .raajih-hero:before{content:"القرآن الكريم";position:absolute;inset:7% -10% auto;z-index:-1;overflow:hidden;white-space:nowrap;text-align:center;color:#d0c39b;font-family:serif;font-size:clamp(150px,28vw,410px);line-height:1;opacity:.035;pointer-events:none}
        .raajih-hero:after{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(ellipse at 50% 40%,rgba(196,179,124,.07),transparent 56%)}
        .raajih-header{height:92px;flex:none;display:flex;align-items:center;justify-content:space-between;padding:0 clamp(24px,6.2vw,92px);border-bottom:1px solid var(--line);background:rgba(17,17,15,.88)}
        .raajih-brand{display:flex;align-items:center;gap:12px;color:var(--ink);text-decoration:none}
        .raajih-mark{width:34px;height:34px;display:grid;place-items:center;border:1px solid rgba(201,188,146,.65);border-radius:50%;font-family:'Playfair Display',serif;font-size:20px;color:var(--sage)}
        .raajih-brandname{font-size:11px;letter-spacing:.19em;font-weight:700}
        .raajih-nav{display:flex;align-items:center;gap:clamp(18px,3.4vw,50px)}
        .raajih-nav a{font-size:11px;color:#d0cbbd;text-decoration:none;transition:color .2s}
        .raajih-nav a:hover{color:var(--sage)}
        .raajih-topcta,.raajih-button{display:inline-flex;align-items:center;justify-content:center;gap:12px;background:var(--sage);color:#171612;text-decoration:none;font-size:10px;font-weight:600;letter-spacing:.13em;text-transform:uppercase;transition:transform .2s,background .2s}
        .raajih-topcta{padding:14px 20px}
        .raajih-topcta:hover,.raajih-button:hover{background:#dfd3ac;transform:translateY(-2px)}
        .raajih-main{position:relative;flex:1;display:flex;align-items:center;padding:56px clamp(24px,6.2vw,92px) 190px}
        .raajih-copy{position:relative;z-index:2;width:min(58%,740px)}
        .raajih-eyebrow{display:flex;align-items:center;gap:13px;margin:0 0 27px;color:#c2b58a;font-size:9px;font-weight:600;letter-spacing:.25em;text-transform:uppercase}
        .raajih-eyebrow:before{content:"";width:32px;height:1px;background:var(--sage)}
        .raajih-title{margin:0;font-family:'Playfair Display',Georgia,serif;font-weight:600;font-size:clamp(58px,7.6vw,100px);line-height:.9;letter-spacing:-.045em}
        .raajih-title em{color:var(--sage);font-weight:500}
        .raajih-description{max-width:485px;margin:36px 0 28px;color:#c4c0b5;font-size:14px;line-height:1.85}
        .raajih-actions{display:flex;align-items:center;gap:27px;flex-wrap:wrap}
        .raajih-button{min-height:54px;padding:0 23px}
        .raajih-button span{font-size:17px}
        .raajih-textlink{display:inline-flex;align-items:center;gap:9px;padding:10px 0;border-bottom:1px solid rgba(201,188,146,.55);color:var(--ink);font-size:10px;letter-spacing:.15em;text-transform:uppercase;text-decoration:none}
        .raajih-textlink:hover{border-color:var(--sage);color:var(--sage)}
        .raajih-art{position:absolute;right:clamp(32px,9vw,142px);top:50%;transform:translateY(-52%);width:min(35vw,430px);aspect-ratio:.8;border:1px solid rgba(201,188,146,.56);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;background:linear-gradient(145deg,rgba(44,42,35,.92),rgba(23,23,20,.95));box-shadow:0 24px 90px rgba(0,0,0,.38),13px 13px 0 rgba(201,188,146,.07),-13px -13px 0 rgba(201,188,146,.035)}
        .raajih-art:before,.raajih-art:after{content:"";position:absolute;inset:9px;border:1px solid rgba(201,188,146,.2);pointer-events:none}
        .raajih-art:after{inset:20px}
        .raajih-art-kicker{position:absolute;top:31px;right:30px;color:#b8ad8c;font-size:8px;letter-spacing:.2em;text-transform:uppercase}
        .raajih-arabic{position:relative;z-index:1;margin:0;color:var(--sage);font-family:serif;font-size:clamp(46px,6vw,82px);line-height:1.22;text-shadow:0 3px 26px rgba(201,188,146,.12)}
        .raajih-ornament{display:flex;align-items:center;gap:12px;margin:22px 0;color:var(--sage)}
        .raajih-ornament:before,.raajih-ornament:after{content:"";width:30px;height:1px;background:rgba(201,188,146,.55)}
        .raajih-art-title{margin:0;color:#f1ecdf;font-family:'Playfair Display',Georgia,serif;font-size:clamp(22px,2.8vw,34px);font-style:italic}
        .raajih-art-copy{max-width:230px;margin:11px 20px 0;color:#bbb6a9;font-size:11px;line-height:1.7}
        .raajih-art-foot{position:absolute;bottom:34px;left:15%;right:15%;padding-top:14px;border-top:1px solid rgba(201,188,146,.25);color:#b8ad8c;font-size:8px;letter-spacing:.16em;text-transform:uppercase}
        .raajih-info{position:absolute;bottom:0;left:clamp(24px,6.2vw,92px);right:clamp(24px,6.2vw,92px);height:128px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr)) 1.45fr;align-items:center;border-top:1px solid var(--line)}
        .raajih-detail{height:54px;display:flex;flex-direction:column;justify-content:center;gap:8px;padding:0 26px;border-right:1px solid var(--line)}
        .raajih-detail:first-child{padding-left:0}
        .raajih-detail:last-of-type{border:0}
        .raajih-detail-label{color:#b8ad8c;font-size:8px;letter-spacing:.18em;text-transform:uppercase}
        .raajih-detail-value{color:#eee9dc;font-size:11px}
        .raajih-info-note{justify-self:end;color:#b8ad8c;font-size:8px;letter-spacing:.17em;text-align:right;text-transform:uppercase}
        @media(max-width:760px){
          .raajih-header{height:72px;padding:0 22px}.raajih-nav{gap:15px}.raajih-nav a{font-size:10px}.raajih-nav a:nth-child(2){display:none}.raajih-topcta{padding:12px 13px;font-size:9px}
          .raajih-main{min-height:calc(100vh - 72px);align-items:flex-start;padding:88px 24px 200px}.raajih-copy{width:100%}.raajih-title{font-size:clamp(62px,12vw,90px)}.raajih-description{max-width:460px;margin-top:24px}
          .raajih-art{right:23px;top:auto;bottom:185px;transform:none;width:190px;aspect-ratio:.83;opacity:.28}.raajih-art-kicker,.raajih-art-foot{display:none}.raajih-arabic{font-size:44px}.raajih-art-title{font-size:21px}.raajih-art-copy{font-size:9px}
          .raajih-info{left:24px;right:24px;height:112px;grid-template-columns:repeat(3,1fr)}.raajih-detail{padding:0 12px}.raajih-detail:first-child{padding-left:0}.raajih-detail-value{font-size:10px}.raajih-info-note{display:none}
        }
        @media(max-width:480px){
          .raajih-brandname{font-size:10px}.raajih-nav{display:none}.raajih-header{height:68px}
          .raajih-main{padding-top:68px;padding-bottom:178px}.raajih-eyebrow{margin-bottom:22px;font-size:8px}.raajih-title{font-size:clamp(56px,13vw,70px)}.raajih-description{font-size:12px;line-height:1.75;margin:23px 0}.raajih-actions{gap:17px}.raajih-button{min-height:48px;padding:0 15px;font-size:9px}.raajih-textlink{font-size:9px}
          .raajih-art{right:18px;bottom:163px;width:145px}.raajih-arabic{font-size:34px}.raajih-art-title{font-size:17px}.raajih-art-copy{font-size:8px;margin-top:6px}
          .raajih-info{left:22px;right:22px;height:100px}.raajih-detail{padding:0 9px;gap:6px}.raajih-detail-label{font-size:7px}.raajih-detail-value{font-size:9px}
        }
        @media(max-height:700px) and (min-width:761px){.raajih-main{padding-top:35px;padding-bottom:150px}.raajih-info{height:108px}.raajih-art{width:min(31vw,340px)}}
      `}</style>
      <header className="raajih-header">
        <a className="raajih-brand" href="#course" aria-label="Al-Raajih course home">
          <span className="raajih-mark" aria-hidden="true">ر</span>
          <span className="raajih-brandname">AL-RAAJIH</span>
        </a>
        <nav className="raajih-nav" aria-label="Course navigation">
          <a href="#course">The course</a>
          <a href="#study">What you’ll study</a>
          <a href="#investment">Course fee</a>
        </nav>
        <a className="raajih-topcta" href="https://al-raajih.com" target="_blank" rel="noreferrer">
          Enquire now <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main className="raajih-main" id="course">
        <section className="raajih-copy" aria-labelledby="course-title">
          <p className="raajih-eyebrow">Tajweed studies <span>·</span> Al-Raajih</p>
          <h1 className="raajih-title" id="course-title">
            Explanation of<br />
            <em>Tuhfatul Atfaal.</em>
          </h1>
          <p className="raajih-description">
            A considered study of the celebrated poem on the foundational rules of tajweed—explained with clarity, so its lessons can live in your recitation.
          </p>
          <div className="raajih-actions">
            <a className="raajih-button" href="https://al-raajih.com" target="_blank" rel="noreferrer">
              Enquire about the course <span aria-hidden="true">→</span>
            </a>
            <a className="raajih-textlink" href="#study">
              Discover the course <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>

        <aside className="raajih-art" id="study" aria-label="Tuhfatul Atfaal course overview">
          <span className="raajih-art-kicker">A study in tajweed</span>
          <p className="raajih-arabic" lang="ar" dir="rtl">تُحْفَةُ<br />الأَطْفَال</p>
          <div className="raajih-ornament" aria-hidden="true">•</div>
          <p className="raajih-art-title">A poem, explained</p>
          <p className="raajih-art-copy">Explore the text and its essential tajweed principles, with a clear path for learning.</p>
          <div className="raajih-art-foot">Classical knowledge · clearly taught</div>
        </aside>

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
          <span className="raajih-info-note">Explanation of Tuhfatul Atfaal · Tajweed course</span>
        </section>
      </main>
    </div>
  );
}