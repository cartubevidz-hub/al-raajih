import { Link } from "wouter";
import { PublicCourseNav } from "@/components/public-course-nav";
import { COURSE_WHATSAPP_NUMBER } from "@/lib/course-contact";
import "@/styles/course-announcement.css";

type CourseAnnouncementProps = {
  title: string;
  teacher: string;
  slug: string;
  accent: "jazariyyah" | "shatibiyya";
};

export default function CourseAnnouncement({ title, teacher, slug, accent }: CourseAnnouncementProps) {
  const message = `Assalamu alaikum, I would like to enquire about the ${title} course with Al-Raajih Institute. Please share details when available.`;
  const contactHref = `https://wa.me/${COURSE_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  return (
    <div className={`announcement-page theme-${accent}`}>
      <PublicCourseNav active={`/courses/${slug}`} />
      <main>
        <section className="announcement-hero">
          <div className="announcement-overline"><Link href="/" data-testid={`link-breadcrumb-courses-${slug}`}>Courses</Link><span aria-hidden="true">/</span><span>{title}</span></div>
          <div className="announcement-grid">
            <div className="announcement-copy">
              <p className="announcement-eyebrow">Al-Raajih Institute <span>—</span> Course information</p>
              <h1>{title}</h1>
              <p className="announcement-lead">A course with <strong>{teacher}</strong>.</p>
              <p className="announcement-context">Further course details are forthcoming. Contact the institute to ask about updates.</p>
              <a className="announcement-cta" href={contactHref} target="_blank" rel="noreferrer" data-testid={`link-enquire-${slug}`}>
                Enquire about this course <span aria-hidden="true">↗</span>
              </a>
              <p className="announcement-contact-note">Opens WhatsApp with a message ready to review and send.</p>
            </div>
            <aside className="announcement-facts" aria-label="Course information">
              <div className="announcement-facts-heading">
                <span>At a glance</span><span className="announcement-stamp">{accent === "jazariyyah" ? "J" : "SD"}</span>
              </div>
              <dl>
                <div><dt>Teacher</dt><dd>{teacher}</dd></div>
                <div><dt>Schedule</dt><dd>Forthcoming</dd></div>
                <div><dt>Start date</dt><dd>Forthcoming</dd></div>
                <div><dt>Course fee</dt><dd>Forthcoming</dd></div>
              </dl>
              <p className="announcement-facts-note">We’ll update this page when more information is confirmed.</p>
            </aside>
          </div>
          <div className="announcement-bottomline"><span>Study with Al-Raajih</span><span>Course details will be shared here</span></div>
        </section>
        <section className="announcement-next">
          <p className="announcement-eyebrow">Continue exploring</p>
          <h2>Another course<br /><em>may be your next step.</em></h2>
          <div className="announcement-next-links">
             <Link href="/" data-testid={`link-browse-courses-${slug}`}>Browse all courses <span aria-hidden="true">↗</span></Link>
             <Link href="/courses/tuhfatul-atfaal" data-testid={`link-tuhfatul-course-${slug}`}>Tuhfatul Atfaal <span aria-hidden="true">↗</span></Link>
             <Link href="/sign-in" data-testid={`link-portal-${slug}`}>Learner portal <span aria-hidden="true">↗</span></Link>
          </div>
        </section>
      </main>
      <footer className="announcement-footer"><Link href="/" data-testid={`link-institute-footer-${slug}`}>Al-Raajih Institute</Link><span>Course information</span><Link href="/sign-in" data-testid={`link-portal-footer-${slug}`}>Learner portal</Link></footer>
    </div>
  );
}
