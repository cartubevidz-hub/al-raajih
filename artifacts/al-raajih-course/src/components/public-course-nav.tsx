import { INSTITUTE_LOGO_URL } from "@/lib/brand";
import { Link } from "wouter";
import "@/styles/course-hub.css";

const courses = [
  { label: "Course hub", href: "/courses" },
  { label: "Tuhfatul Atfaal", href: "/courses/tuhfatul-atfaal" },
  { label: "Jazariyyah", href: "/courses/jazariyyah" },
  { label: "Shatibiyya + Durrah", href: "/courses/shatibiyya-durrah" },
];

export function PublicCourseNav({ active }: { active?: string }) {
  return (
    <header className="public-course-header">
      <Link className="public-course-brand" href="/courses" aria-label="Al-Raajih Institute course hub" data-testid="link-institute-home">
        <img src={INSTITUTE_LOGO_URL} alt="Al-Raajih Institute" />
      </Link>
      <nav className="public-course-links" aria-label="Course navigation">
        {courses.map((course) => (
          <Link
            key={course.href}
            href={course.href}
            className={`public-course-link${active === course.href ? " is-active" : ""}`}
            aria-current={active === course.href ? "page" : undefined}
            data-testid={`link-course-${course.href === "/" ? "hub" : course.href.split("/").pop()}`}
          >
            {course.label}
          </Link>
        ))}
      </nav>
      <Link className="public-portal-link" href="/sign-in" data-testid="link-learner-portal">
        Learner portal
      </Link>
    </header>
  );
}
