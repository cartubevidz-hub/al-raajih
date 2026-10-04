import { ArrowRight, BookOpen, Check, Clock3, Play, Search } from 'lucide-react';
import './_group.css';
import './student-dashboard-refresh.css';

const image = '/__mockup/images/course-lesson-still.png';
const sampleLessons = [
  { unit: 'Nūn sākinah & tanwīn', title: 'Iẓhār: the clear pronunciation', duration: '16 min', complete: false },
  { unit: 'Nūn sākinah & tanwīn', title: 'Idghām and its two forms', duration: '19 min', complete: false },
  { unit: 'Mīm sākinah', title: 'The rule of ikhfāʾ shafawī', duration: '14 min', complete: true },
];

export default function StudyWorkspace() {
  return <main className="student-refresh">
    <header className="sr-header"><div className="sr-wordmark">AL-RAAJIH <span>INSTITUTE</span></div><div className="sr-header-label">STUDENT SPACE <i /> TUHFATUL ATFAAL</div><span className="sr-preview-badge">PREVIEW ONLY · SAMPLE DATA</span></header>
    <div className="sr-workspace">
      <div className="sr-intro"><div><small className="sr-kicker"><i /> YOUR STUDY SPACE <span>·</span> TUHFATUL ATFAAL</small><h1>Return to your<br /><em>study.</em></h1><p>A guided study of tajweed with Ustadh Ibrahim. Pick up where you left off, or revisit any published lesson.</p></div><div className="sr-teacher"><span>I</span><div><small>YOUR TEACHER</small><strong>Ustadh Ibrahim</strong></div></div></div>
      <div className="sr-work-grid">
        <section className="sr-study-main">
          <div className="sr-feature">
            <div className="sr-stage"><img src={image} alt="Open Arabic manuscript on a teacher’s reading desk" /><span className="sr-stage-label"><i /> TUHFATUL ATFAAL · STUDY ROOM</span><span className="sr-stage-arabic" lang="ar" dir="rtl">تُحْفَةُ الأَطْفَال</span><button aria-label="Play preview lesson"><Play size={18} fill="currentColor" /></button><span className="sr-stage-caption">WITH USTADH IBRAHIM</span></div>
            <div className="sr-feature-copy"><div className="sr-feature-meta"><span>UP NEXT</span><i /> VIDEO <i /> 16 MIN</div><h2>{sampleLessons[0].title}</h2><p>{sampleLessons[0].unit} · Continue with the next published lesson.</p><button className="sr-primary">Open first lesson <ArrowRight size={15} /></button></div>
          </div>
          <section className="sr-lesson-catalog"><div className="sr-catalog-heading"><div><small>YOUR COURSE</small><h2>Published lessons <sup>03</sup></h2></div><label><Search size={14}/><span>Search lessons</span></label></div>
            <div className="sr-lesson-list">{sampleLessons.map((lesson,index)=><div key={lesson.title}><small>{String(index+1).padStart(2,'0')}</small><span className={lesson.complete?'done':''}>{lesson.complete?<Check size={14}/>:<Play size={12}/>}</span><div><small>{lesson.unit} · video</small><strong>{lesson.title}</strong></div><time><Clock3 size={12}/>{lesson.duration}</time><ArrowRight size={14}/></div>)}</div>
          </section>
        </section>
        <aside className="sr-side">
          <section className="sr-progress"><div className="sr-progress-head"><div><small>YOUR PROGRESS</small><strong>33<i>%</i></strong></div><span>01<i> / 03</i></span></div><div className="sr-track"><span /></div><p>1 of 3 lessons complete</p></section>
          <section className="sr-path"><small>THE STUDY PATH</small><div className="sr-path-mark" lang="ar" dir="rtl">ط</div><h2>Tuhfatul<br />Atfaal</h2><p>A poem in the foundations of tajweed, studied one lesson at a time.</p><div><span>COURSE</span><strong>3 published lessons</strong></div></section>
          <section className="sr-index"><div><small>COURSE INDEX</small><span>03 LESSONS</span></div><div><i>01</i><strong>Nūn sākinah & tanwīn</strong><small>0/2</small></div><div><i>02</i><strong>Mīm sākinah</strong><small>1/1</small></div><p>Choose any lesson below to begin.</p></section>
        </aside>
      </div>
      <p className="sr-preview-notice">PREVIEW ONLY — sample lesson titles and progress shown for layout exploration. The live workspace uses only published lesson data.</p>
      <footer className="sr-footer">AL-RAAJIH INSTITUTE <i /> A STUDY IN THE FOUNDATIONS OF TAJWEED</footer>
    </div>
  </main>;
}