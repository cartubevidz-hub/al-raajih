import { Link } from "wouter";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { PublicCourseNav } from "@/components/public-course-nav";
import "@/styles/course-hub.css";

const courses = [
  {
    number: "01",
    slug: "tuhfatul-atfaal",
    title: "Tuhfatul Atfaal",
    teacher: "Ustadh Ibrahim",
    detail: "Twice weekly · Begins 15 October · £45",
    href: "/courses/tuhfatul-atfaal",
    palette: "olive",
    action: "View course and enrol",
  },
  {
    number: "02",
    slug: "jazariyyah",
    title: "Jazariyyah",
    teacher: "Ustadh Abdul-Rahman",
    detail: "Further course details forthcoming",
    href: "/courses/jazariyyah",
    palette: "blue",
    action: "Ask about this course",
  },
  {
    number: "03",
    slug: "shatibiyya-durrah",
    title: "Shatibiyya + Durrah",
    teacher: "Shaykh Yusuf",
    detail: "Further course details forthcoming",
    href: "/courses/shatibiyya-durrah",
    palette: "sage",
    action: "Ask about this course",
  },
];

export default function CourseHubPage() {
  return (
    <div className="course-hub">
      <PublicCourseNav active="/" />
      <main>
        <div className="raajih-catalog">
          <header className="catalog-heading" id="home">
            <div>
              <p className="catalog-eyebrow">Al-Raajih Institute <span>/</span> Courses</p>
              <h1 data-testid="text-course-library-title">Explore courses</h1>
              <p className="catalog-intro">Choose a course to meet its teacher and see the information currently available.</p>
            </div>
            <span className="catalog-count"><strong>03</strong><span>courses<br />to explore</span></span>
          </header>

          <section className="catalog-library" id="courses" aria-labelledby="courses-title">
            <header className="catalog-library-heading">
              <h2 id="courses-title">The course library</h2>
              <span>Al-Raajih Institute</span>
            </header>
            <div className="catalog-course-grid">
              {courses.map((course) => (
                <article className={`catalog-course-card tone-${course.palette}`} key={course.href} data-testid={`card-course-${course.slug}`}>
                  <div className="catalog-course-art" aria-hidden="true">
                    <span>COURSE {course.number}</span>
                    <BookOpen size={30} strokeWidth={1.3} />
                    <span>AL-RAAJIH</span>
                  </div>
                  <div className="catalog-course-copy">
                    <p className="catalog-course-label">Al-Raajih course</p>
                    <h3 data-testid={`text-course-title-${course.slug}`}>{course.title}</h3>
                    <p className="catalog-course-teacher">{course.teacher}</p>
                  </div>
                  <div className="catalog-course-footer">
                    <p className="catalog-course-detail">{course.detail}</p>
                    <Link className="catalog-course-action" href={course.href} data-testid={`link-open-${course.slug}`}>
                      <span>{course.action}</span><ArrowUpRight size={16} strokeWidth={1.7} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>
      <footer className="hub-footer" id="portal">
        <span>Al-Raajih Institute</span>
        <Link href="/sign-in" data-testid="link-footer-portal">Learner portal <ArrowUpRight size={14} aria-hidden="true" /></Link>
      </footer>
    </div>
  );
}
