import { useMemo } from "react";
import {
  getGetPrivateLessonHomeQueryKey,
  useGetPrivateLessonHome,
  type PrivateLesson,
} from "@workspace/api-client-react";
import { ArrowUpRight, CalendarDays, Clock3, MessageCircle, ShieldCheck, Video } from "lucide-react";
import ClassMessages from "../class-messages/ClassMessages";
import "./PrivateStudentSpace.css";

const dateTime = (value: string, timeZone: string) => new Intl.DateTimeFormat(undefined, {
  weekday: "long",
  month: "long",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
  timeZone,
}).format(new Date(value));

const dateParts = (value: string, timeZone: string) => {
  const date = new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric", timeZone }).format(new Date(value));
  const time = new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit", timeZone }).format(new Date(value));
  return { date, time };
};

function SessionCard({ session, index }: { session: PrivateLesson; index: number }) {
  const parts = dateParts(session.startsAt, session.timeZone);
  return (
    <article className="pss-session" data-testid={`private-session-${session.id}`}>
      <div className="pss-date-block" aria-label={dateTime(session.startsAt, session.timeZone)}>
        <span>{parts.date}</span>
        <strong>{parts.time}</strong>
      </div>
      <div className="pss-session-copy">
        <span className="pss-kicker">ONE-TO-ONE · SESSION {String(index + 1).padStart(2, "0")}</span>
        <h3>{session.title}</h3>
        {session.details && <p>{session.details}</p>}
        <div className="pss-session-meta">
          <span><Clock3 size={14} aria-hidden="true" /> {session.durationMinutes} minutes</span>
          <span>{session.timeZone}</span>
        </div>
      </div>
      <a className="pss-join" href={session.meetingUrl} target="_blank" rel="noreferrer" data-testid={`link-join-private-session-${session.id}`}>
        Join session <ArrowUpRight size={15} aria-hidden="true" />
      </a>
    </article>
  );
}

export default function PrivateStudentSpace() {
  const home = useGetPrivateLessonHome({
    query: { queryKey: getGetPrivateLessonHomeQueryKey(), refetchOnWindowFocus: true },
  });
  const sessions = useMemo(
    () => (home.data?.sessions ?? []).filter(session => Date.parse(session.startsAt) >= Date.now()).sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt)),
    [home.data?.sessions],
  );
  const teacher = home.data?.teacher ?? null;

  return (
    <main className="pss-page">
      <div className="pss-shell">
        <header className="pss-topbar">
          <a className="pss-brand" href="/learn" aria-label="Al-Raajih Institute learning home">
            <span className="pss-brand-mark" aria-hidden="true">ر</span>
            <span><strong>AL-RAAJIH INSTITUTE</strong><small>PRIVATE LEARNING</small></span>
          </a>
          <span className="pss-top-note"><ShieldCheck size={15} aria-hidden="true" /> Your private study space</span>
        </header>

        {home.isLoading ? (
          <section className="pss-loading" role="status" aria-label="Loading your private learning space">
            <div className="pss-skeleton pss-skeleton-title" />
            <div className="pss-skeleton pss-skeleton-line" />
            <div className="pss-skeleton pss-skeleton-card" />
          </section>
        ) : home.error ? (
          <section className="pss-state pss-error" role="alert">
            <span className="pss-kicker">PRIVATE LEARNING</span>
            <h1>Your study space could not load.</h1>
            <p>{home.error.message || "Please try again in a moment."}</p>
            <button type="button" onClick={() => void home.refetch()} disabled={home.isFetching} data-testid="button-retry-private-home">
              {home.isFetching ? "Checking…" : "Try again"}
            </button>
          </section>
        ) : (
          <>
            <section className="pss-welcome">
              <div className="pss-welcome-copy">
                <span className="pss-eyebrow"><i /> ONE-TO-ONE STUDY <i /></span>
                <h1>A learning space<br /><em>of your own.</em></h1>
                <p>Your private lessons, meeting details, and a direct line to your teacher — all gathered here.</p>
              </div>
              <div className="pss-welcome-aside" aria-label={`${sessions.length} upcoming private ${sessions.length === 1 ? "session" : "sessions"}`}>
                <CalendarDays size={21} aria-hidden="true" />
                <strong>{String(sessions.length).padStart(2, "0")}</strong>
                <span>UPCOMING<br />SESSIONS</span>
              </div>
            </section>

            <section className="pss-teacher-card" aria-label="Assigned private teacher">
              <div className="pss-teacher-avatar" aria-hidden="true">{teacher?.fullName.trim().slice(0, 1).toUpperCase() || "—"}</div>
              <div className="pss-teacher-copy">
                <span className="pss-kicker">YOUR PRIVATE TEACHER</span>
                {teacher ? <h2>{teacher.fullName}</h2> : <h2>No teacher assigned yet</h2>}
                <p>{teacher ? "Your one-to-one learning is arranged directly with your teacher." : "An institute administrator will connect a teacher to your account. Your space is ready when they do."}</p>
              </div>
              <span className={`pss-assignment-status${teacher ? " is-assigned" : ""}`}><i />{teacher ? "ASSIGNED" : "AWAITING ASSIGNMENT"}</span>
            </section>

            <section className="pss-schedule" aria-labelledby="pss-schedule-title">
              <div className="pss-section-head">
                <div><span className="pss-kicker">YOUR PRIVATE SCHEDULE</span><h2 id="pss-schedule-title">Upcoming sessions</h2></div>
                <span className="pss-count">{sessions.length} {sessions.length === 1 ? "SESSION" : "SESSIONS"}</span>
              </div>
              {sessions.length ? (
                <div className="pss-session-list">
                  {sessions.map((session, index) => <SessionCard key={session.id} session={session} index={index} />)}
                </div>
              ) : (
                <div className="pss-empty">
                  <span className="pss-empty-icon"><CalendarDays size={20} aria-hidden="true" /></span>
                  <strong>No sessions scheduled</strong>
                  <p>{teacher ? "When your teacher schedules a private lesson, its time and join link will appear here." : "Upcoming lessons will appear here after a teacher is assigned and a session is scheduled."}</p>
                </div>
              )}
            </section>

            <section className="pss-messages" aria-label="Private messages with your teacher">
              <div className="pss-message-heading">
                <span className="pss-message-icon"><MessageCircle size={18} aria-hidden="true" /></span>
                <div><span className="pss-kicker">A DIRECT LINE</span><h2>Messages</h2></div>
              </div>
              {teacher ? <ClassMessages mode="student" privateOnly /> : (
                <div className="pss-message-unassigned">
                  <p>Private messaging will be available here once your teacher has been assigned.</p>
                </div>
              )}
            </section>
            <footer className="pss-footer"><span>AL-RAAJIH INSTITUTE</span><i /><span>LEARN WITH CARE · TEACH WITH CLARITY</span></footer>
          </>
        )}
      </div>
    </main>
  );
}
