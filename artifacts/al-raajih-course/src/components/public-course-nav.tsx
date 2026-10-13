import { INSTITUTE_LOGO_URL } from "@/lib/brand";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Link } from "wouter";
import "@/styles/course-hub.css";

export function PublicCourseNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pages = [
    ["/", "Home"],
    ["/about", "About"],
    ["/roadmap", "Roadmap"],
    ["/courses", "Courses"],
    ["/plans", "Plans"],
    ["/contact", "Contact"],
  ];

  return (
    <header className="public-course-header">
      <Link className="public-course-brand" href="/" aria-label="Al-Raajih Institute home" data-testid="link-institute-home">
        <img src={INSTITUTE_LOGO_URL} alt="Al-Raajih Institute" />
      </Link>
      <button
        className="course-public-menu-button"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="course-public-navigation"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => setMenuOpen((open) => !open)}
        data-testid="button-course-public-menu"
      >
        {menuOpen ? <X size={19} /> : <Menu size={19} />}
      </button>
      <nav className={`course-public-navigation${menuOpen ? " is-open" : ""}`} id="course-public-navigation" aria-label="Institute navigation">
        {pages.map(([href, label]) => (
          <Link href={href} key={href} onClick={() => setMenuOpen(false)}>{label}</Link>
        ))}
      </nav>
      <Link className="public-portal-link" href="/sign-in" data-testid="link-learner-portal">
        Learner portal <ArrowUpRight size={14} aria-hidden="true" />
      </Link>
    </header>
  );
}
