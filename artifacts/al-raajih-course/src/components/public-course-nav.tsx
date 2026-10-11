import { INSTITUTE_LOGO_URL } from "@/lib/brand";
import { Link } from "wouter";
import "@/styles/course-hub.css";

export function PublicCourseNav() {
  return (
    <header className="public-course-header">
      <Link className="public-course-brand" href="/courses" aria-label="Al-Raajih Institute course hub" data-testid="link-institute-home">
        <img src={INSTITUTE_LOGO_URL} alt="Al-Raajih Institute" />
      </Link>
      <Link className="public-portal-link" href="/sign-in" data-testid="link-learner-portal">
        Learner portal
      </Link>
    </header>
  );
}
