import { useMemo, useState, type FormEvent } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  ArrowRight, ArrowUpRight, BookOpen, Check, CheckCircle2, ChevronDown, CircleAlert,
  Clock3, GraduationCap, LogOut, Mail, Search, ShieldCheck, SlidersHorizontal, UsersRound, X,
} from "lucide-react";
import {
  getListAdminUsersQueryKey, getListCoursesQueryKey, useCreateAccountInvitation,
  useListAdminUsers, useListCourses, useUpdateAdminUser, useUpdateAdminUserCourseAccess,
  type AdminUser, type Course, type CourseId,
} from "@workspace/api-client-react";
import "./AdminPortal.css";
import { useAppAuth } from "@/hooks/auth-context";
import { INSTITUTE_LOGO_URL } from "@/lib/brand";

type AccountFilter = "all" | "student" | "teacher" | "inactive";
type Page = "accounts" | "teaching";

function errorText(error: unknown, fallback: string) {
  if (error && typeof error === "object") {
    const value = error as { data?: { error?: unknown }; message?: unknown };
    if (typeof value.data?.error === "string" && value.data.error.trim()) return value.data.error;
    if (typeof value.message === "string" && value.message.trim()) return value.message;
  }
  return fallback;
}

function initials(name: string) {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase() ?? "").join("");
}

function displayDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : new Intl.DateTimeFormat("en", {
    month: "short", day: "numeric", year: "numeric",
  }).format(date);
}

function AccountRow({
  user, courses, updating, accessUpdating, onRoleChange, onDeactivate, onRestore, onManageCourses,
}: {
  user: AdminUser;
  courses: Course[];
  updating: boolean;
  accessUpdating: boolean;
  onRoleChange: (user: AdminUser, role: "student" | "teacher") => void;
  onDeactivate: (user: AdminUser) => void;
  onRestore: (user: AdminUser) => void;
  onManageCourses: (user: AdminUser) => void;
}) {
  const inactive = Boolean(user.deactivatedAt);
  const isAdmin = user.role === "admin";
  const assigned = user.role === "teacher" ? user.teachingCourseIds : user.courseIds;
  const assignedNames = courses.filter((course) => assigned.includes(course.id));
  return (
    <article className={`admin-account-row${inactive ? " is-inactive" : ""}`} role="row" data-testid={`row-account-${user.id}`}>
      <div className="admin-person" role="cell">
        <span className={`admin-avatar ${user.role}`} aria-hidden="true">{initials(user.fullName) || "?"}</span>
        <div className="admin-person-copy">
          <strong data-testid={`text-account-name-${user.id}`}>{user.fullName || "Unnamed account"}</strong>
          <span data-testid={`text-account-email-${user.id}`}>{user.email}</span>
        </div>
      </div>
      <div className="admin-role-cell" role="cell">
        {isAdmin ? <span className="admin-role admin-role-admin"><ShieldCheck size={14} /> Administrator</span> : (
          <label className="admin-role-control">
            <span className={`admin-role admin-role-${user.role}`}><span className="role-dot" />{user.role}</span>
            <span className="admin-select-wrap">
              <select aria-label={`Change ${user.fullName || user.email} role`} value={user.role} disabled={updating || inactive}
                onChange={(event) => onRoleChange(user, event.target.value as "student" | "teacher")} data-testid={`select-role-${user.id}`}>
                <option value="student">Student</option><option value="teacher">Teacher</option>
              </select><ChevronDown size={13} aria-hidden="true" />
            </span>
          </label>
        )}
      </div>
      <div className="admin-status-cell" role="cell">
        <span className={`admin-state ${inactive ? "state-inactive" : "state-active"}`} data-testid={`status-account-${user.id}`}>
          <span className="state-dot" />{inactive ? "Inactive" : "Active"}
        </span>
        <span className={`admin-verification ${user.emailVerifiedAt ? "verified" : ""}`} data-testid={`text-verification-${user.id}`}>
          {user.emailVerifiedAt ? <><Check size={13} /> Verified</> : <><Clock3 size={13} /> Pending</>}
        </span>
      </div>
      <div className="admin-course-cell" role="cell">
        <button className="course-access-button" type="button" onClick={() => onManageCourses(user)} disabled={isAdmin || accessUpdating}
          aria-label={`Manage courses for ${user.fullName || user.email}`} data-testid={`button-manage-courses-${user.id}`}>
          <BookOpen size={14} /><span>{isAdmin ? "Protected" : assignedNames.length ? `${assignedNames.length} ${assignedNames.length === 1 ? "course" : "courses"}` : "Assign courses"}</span>
          {!isAdmin && <ArrowRight size={13} />}
        </button>
        {assignedNames.length > 0 && <small>{assignedNames.map((course) => course.title).join(", ")}</small>}
      </div>
      <div className="admin-date-cell" role="cell" data-testid={`text-created-${user.id}`}>{displayDate(user.createdAt)}</div>
      <div className="admin-actions" role="cell">
        {isAdmin ? <span className="admin-protected">Protected</span> : inactive ? (
          <button className="admin-action-button restore" onClick={() => onRestore(user)} disabled={updating} data-testid={`button-restore-${user.id}`}>{updating ? "Restoring…" : "Restore"}</button>
        ) : (
          <button className="admin-action-button" onClick={() => onDeactivate(user)} disabled={updating} data-testid={`button-deactivate-${user.id}`}>{updating ? "Saving…" : "Deactivate"}</button>
        )}
      </div>
    </article>
  );
}

export default function AdminPortal() {
  const { signOut } = useAppAuth();
  const queryClient = useQueryClient();
  const usersQuery = useListAdminUsers();
  const coursesQuery = useListCourses();
  const updateUser = useUpdateAdminUser();
  const updateCourseAccess = useUpdateAdminUserCourseAccess();
  const createInvitation = useCreateAccountInvitation();
  const [activePage, setActivePage] = useState<Page>("accounts");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<AccountFilter>("all");
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState<"student" | "teacher">("student");
  const [inviteCourses, setInviteCourses] = useState<CourseId[]>([]);
  const [inviteError, setInviteError] = useState("");
  const [inviteSuccess, setInviteSuccess] = useState("");
  const [mutationError, setMutationError] = useState("");
  const [mutationSuccess, setMutationSuccess] = useState("");
  const [pendingDeactivate, setPendingDeactivate] = useState<AdminUser | null>(null);
  const [courseEditor, setCourseEditor] = useState<AdminUser | null>(null);
  const [editingCourseIds, setEditingCourseIds] = useState<CourseId[]>([]);
  const users = usersQuery.data ?? [];
  const courses = coursesQuery.data ?? [];

  const counts = useMemo(() => ({
    all: users.length, students: users.filter((user) => user.role === "student").length,
    teachers: users.filter((user) => user.role === "teacher").length,
    inactive: users.filter((user) => Boolean(user.deactivatedAt)).length,
  }), [users]);
  const filteredUsers = useMemo(() => {
    const normalized = search.trim().toLowerCase();
    return users.filter((user) => {
      if (filter === "student" && user.role !== "student") return false;
      if (filter === "teacher" && user.role !== "teacher") return false;
      if (filter === "inactive" && !user.deactivatedAt) return false;
      return !normalized || `${user.fullName} ${user.email}`.toLowerCase().includes(normalized);
    });
  }, [users, search, filter]);

  function updateAccount(user: AdminUser, data: { role?: "student" | "teacher"; isActive?: boolean }) {
    setMutationError(""); setMutationSuccess("");
    updateUser.mutate({ id: user.id, data }, {
      onSuccess: () => {
        void queryClient.invalidateQueries({ queryKey: getListAdminUsersQueryKey() });
        setMutationSuccess("Account details updated.");
      },
      onError: (error) => setMutationError(errorText(error, "We could not update this account. Please try again.")),
    });
  }

  function inviteAccount(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = inviteEmail.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setInviteError("Enter a valid email address."); setInviteSuccess(""); return;
    }
    if (!inviteCourses.length) {
      setInviteError("Choose at least one course for this invitation."); setInviteSuccess(""); return;
    }
    setInviteError(""); setInviteSuccess("");
    createInvitation.mutate({ data: { email, role: inviteRole, courseIds: inviteCourses } }, {
      onSuccess: (receipt) => {
        setInviteSuccess(receipt.message || `Invitation sent to ${receipt.email}.`);
        setInviteEmail(""); setInviteCourses([]);
        void queryClient.invalidateQueries({ queryKey: getListAdminUsersQueryKey() });
      },
      onError: (error) => setInviteError(errorText(error, "The invitation could not be sent. Please try again.")),
    });
  }

  function saveCourseAccess() {
    if (!courseEditor) return;
    setMutationError(""); setMutationSuccess("");
    updateCourseAccess.mutate({ id: courseEditor.id, data: { courseIds: editingCourseIds } }, {
      onSuccess: () => {
        void queryClient.invalidateQueries({ queryKey: getListAdminUsersQueryKey() });
        setMutationSuccess(`Course access updated for ${courseEditor.fullName || courseEditor.email}.`);
        setCourseEditor(null);
      },
      onError: (error) => setMutationError(errorText(error, "We could not update course access. Please try again.")),
    });
  }

  const queryError = usersQuery.error ? errorText(usersQuery.error, "We could not load the account directory.") : "";
  const coursesError = coursesQuery.error ? errorText(coursesQuery.error, "We could not load courses.") : "";
  const toggleCourse = (id: CourseId, list: CourseId[], setList: (next: CourseId[]) => void) =>
    setList(list.includes(id) ? list.filter((item) => item !== id) : [...list, id]);

  return (
    <main className="admin-portal" data-admin-page={activePage} data-testid="admin-portal">
      <header className="admin-topbar">
        <a className="admin-brand" href="/admin" aria-label="Al-Raajih Institute admin home" data-testid="link-admin-home">
          <span className="admin-brand-emblem"><img src={INSTITUTE_LOGO_URL} alt="" /></span>
          <span className="admin-brand-caption">INSTITUTE OPERATIONS</span>
        </a>
        <div className="admin-topbar-right">
          <span className="admin-topbar-context"><span className="admin-live-dot" /> ADMINISTRATOR SPACE</span>
          <nav className="admin-page-switcher" aria-label="Admin pages">
            <button type="button" className={activePage === "accounts" ? "is-current" : ""} aria-pressed={activePage === "accounts"}
              onClick={() => setActivePage("accounts")} data-testid="nav-accounts">Accounts</button>
            <button type="button" className={activePage === "teaching" ? "is-current" : ""} aria-pressed={activePage === "teaching"}
              onClick={() => setActivePage("teaching")} data-testid="nav-teacher-studio">Invite people</button>
          </nav>
          <button className="admin-signout" type="button" onClick={() => void signOut()} data-testid="button-admin-signout"><LogOut size={15} /> <span>Sign out</span></button>
        </div>
      </header>

      <div className="admin-layout">
        <aside className="admin-rail" aria-label="Administration navigation">
          <p className="admin-rail-caption">WORKSPACE</p>
          <button className={`admin-rail-item${activePage === "accounts" ? " active" : ""}`} type="button" onClick={() => setActivePage("accounts")} aria-current={activePage === "accounts" ? "page" : undefined}>
            <UsersRound size={17} /><span>People & access</span><span className="rail-count">{usersQuery.isLoading ? "—" : counts.all}</span>
          </button>
          <button className={`admin-rail-item${activePage === "teaching" ? " active" : ""}`} type="button" onClick={() => setActivePage("teaching")} aria-current={activePage === "teaching" ? "page" : undefined}>
            <GraduationCap size={17} /><span>Invite people</span><ArrowUpRight size={13} className="rail-external" />
          </button>
          <div className="admin-rail-note"><span className="rail-note-mark" /><p>Good learning begins with a clear welcome.</p><small>AL-RAAJIH PRINCIPLE 01</small></div>
          <div className="admin-rail-foot">TAHFATUL ATFAAL<br /><span>ADMINISTRATION</span></div>
        </aside>

        <section className="admin-main">
          <div className="admin-heading-row">
            <div>
              <p className="admin-eyebrow">INSTITUTE OPERATIONS <span>/</span> {activePage === "accounts" ? "PEOPLE & ACCESS" : "INVITATIONS"}</p>
              <h1>{activePage === "accounts" ? <>People & access<span className="title-period">.</span></> : <>Invite <span className="title-period">people.</span></>}</h1>
              <p className="admin-intro">{activePage === "accounts"
                ? "Manage who learns, who teaches, and where each person belongs."
                : "Welcome new teachers and learners into the right course."}</p>
            </div>
            <div className="admin-heading-aside"><span className="heading-aside-icon"><ShieldCheck size={17} /></span><span><small>ACCESS CONTROL</small><strong>Thoughtful by design</strong></span></div>
          </div>

          <div className="admin-overview" aria-label="Account totals">
            <div className="overview-item primary-total" data-testid="total-accounts"><span className="overview-label">REGISTERED ACCOUNTS</span><strong>{usersQuery.isLoading ? "—" : counts.all}</strong><span className="overview-foot">Across the institute</span></div>
            <div className="overview-item" data-testid="total-students"><span className="overview-label"><span className="mini-dot student-dot" /> STUDENTS</span><strong>{usersQuery.isLoading ? "—" : counts.students}</strong><span className="overview-foot">Learning with us</span></div>
            <div className="overview-item" data-testid="total-teachers"><span className="overview-label"><span className="mini-dot teacher-dot" /> TEACHERS</span><strong>{usersQuery.isLoading ? "—" : counts.teachers}</strong><span className="overview-foot">Guiding the study</span></div>
            <div className="overview-item" data-testid="total-inactive"><span className="overview-label"><span className="mini-dot inactive-dot" /> PAUSED</span><strong>{usersQuery.isLoading ? "—" : counts.inactive}</strong><span className="overview-foot">Inactive accounts</span></div>
          </div>

          {(mutationError || mutationSuccess) && <div className={`admin-alert ${mutationError ? "error-alert" : "success-alert"}`} role={mutationError ? "alert" : "status"} data-testid={mutationError ? "status-update-error" : "status-update-success"}>
            {mutationError ? <CircleAlert size={16} /> : <CheckCircle2 size={16} />}{mutationError || mutationSuccess}
            <button type="button" onClick={() => { setMutationError(""); setMutationSuccess(""); }} aria-label="Dismiss notification"><X size={15} /></button>
          </div>}

          {activePage === "accounts" ? (
            <section className="directory-panel" aria-labelledby="directory-title">
              <div className="panel-heading">
                <div><p className="panel-kicker">DIRECTORY <span className="panel-kicker-line" /></p><h2 id="directory-title">Account directory</h2><p className="panel-subtitle">A clear view of each person’s status and course access.</p></div>
                <span className="directory-count" data-testid="text-filtered-count"><strong>{filteredUsers.length}</strong> <span>shown</span></span>
              </div>
              <div className="directory-toolbar">
                <label className="admin-search"><Search size={17} aria-hidden="true" />
                  <input type="search" placeholder="Search name or email" aria-label="Search accounts by name or email" value={search}
                    onChange={(event) => setSearch(event.target.value)} data-testid="input-account-search" />
                  {search && <button type="button" onClick={() => setSearch("")} aria-label="Clear search" data-testid="button-clear-search"><X size={15} /></button>}
                </label>
                <div className="filter-tabs" role="group" aria-label="Filter accounts by role or status"><SlidersHorizontal size={14} aria-hidden="true" />
                  {([["all", "Everyone"], ["student", "Students"], ["teacher", "Teachers"], ["inactive", "Paused"]] as const).map(([value, label]) => (
                    <button key={value} type="button" className={filter === value ? "selected" : ""} aria-pressed={filter === value}
                      onClick={() => setFilter(value)} data-testid={`filter-${value}`}>{label}</button>
                  ))}
                </div>
              </div>
              {usersQuery.isLoading ? <div className="admin-loading-list" role="status" aria-label="Loading accounts" data-testid="loading-accounts">
                {[0, 1, 2, 3, 4].map((item) => <div className="admin-skeleton-row" key={item}><i /><span><b /><em /></span><i /><i /><i /></div>)}
              </div> : usersQuery.isError ? <div className="admin-state-panel error-state" role="alert" data-testid="status-list-error">
                <span className="state-panel-icon"><CircleAlert size={20} /></span><h3>Directory unavailable</h3><p>{queryError}</p>
                <button type="button" className="admin-button secondary" onClick={() => void usersQuery.refetch()} data-testid="button-retry-accounts">Try again</button>
              </div> : filteredUsers.length === 0 ? <div className="admin-state-panel" data-testid="empty-accounts">
                <span className="state-panel-icon"><UsersRound size={20} /></span><h3>{users.length ? "No accounts match" : "The directory is quiet"}</h3>
                <p>{users.length ? "Try another name or choose a different filter." : "As learners and teachers join, their access will appear here."}</p>
                {users.length > 0 && (search || filter !== "all") && <button type="button" className="admin-text-button" onClick={() => { setSearch(""); setFilter("all"); }} data-testid="button-reset-filters">Clear filters</button>}
              </div> : (
                <div className="admin-directory" role="table" aria-label="Course accounts">
                  <div className="admin-table-head" role="row"><span role="columnheader">ACCOUNT</span><span role="columnheader">ROLE</span><span role="columnheader">STATUS</span><span role="columnheader">COURSE ACCESS</span><span role="columnheader">JOINED</span><span role="columnheader">MANAGE</span></div>
                  <div className="admin-account-list" role="rowgroup">{filteredUsers.map((user) => <AccountRow key={user.id} user={user} courses={courses}
                    updating={updateUser.isPending && updateUser.variables?.id === user.id}
                    accessUpdating={updateCourseAccess.isPending && updateCourseAccess.variables?.id === user.id}
                    onRoleChange={(account, role) => updateAccount(account, { role })} onDeactivate={setPendingDeactivate}
                    onRestore={(account) => updateAccount(account, { isActive: true })}
                    onManageCourses={(account) => { setCourseEditor(account); setEditingCourseIds(account.role === "teacher" ? account.teachingCourseIds : account.courseIds); }} />)}</div>
                </div>
              )}
              {coursesQuery.isError && <div className="admin-alert error-alert course-load-alert" role="alert"><CircleAlert size={15} />{coursesError}</div>}
              <div className="directory-footnote"><ShieldCheck size={15} /><span>Administrator access is protected. Course assignments are editable for learner and teacher accounts.</span></div>
            </section>
          ) : (
            <div className="teaching-layout">
              <section className="invite-panel" aria-labelledby="invite-title">
                <div className="invite-panel-heading"><span className="invite-icon"><Mail size={19} /></span><span className="invite-step">01 <i /> INVITATION</span></div>
                <p className="panel-kicker">A CONSIDERED FIRST STEP</p><h2 id="invite-title">Invite someone in</h2>
                <p className="invite-description">Send a secure signup link. They’ll choose their own name and password, then verify their email.</p>
                <form onSubmit={inviteAccount} noValidate>
                  <label htmlFor="invite-email">Email address</label>
                  <div className="invite-input-wrap"><Mail size={15} /><input id="invite-email" type="email" autoComplete="email" placeholder="name@example.com"
                    value={inviteEmail} onChange={(event) => { setInviteEmail(event.target.value); setInviteError(""); }}
                    aria-invalid={!!inviteError && !inviteCourses.length} aria-describedby={inviteError ? "invite-error" : undefined} data-testid="input-invitation-email" /></div>
                  <label htmlFor="invite-role">Account role</label>
                  <div className="invite-role-wrap"><select id="invite-role" value={inviteRole} onChange={(event) => setInviteRole(event.target.value as "student" | "teacher")} data-testid="select-invitation-role">
                    <option value="student">Student</option><option value="teacher">Teacher</option>
                  </select><ChevronDown size={15} aria-hidden="true" /></div>
                  <fieldset className="course-choice">
                    <legend>Course access <span>Choose one or more</span></legend>
                    {coursesQuery.isLoading ? <div className="course-loading" role="status">Loading available courses…</div> : coursesQuery.isError ? <p className="course-inline-error" role="alert">{coursesError}</p> : courses.length === 0 ? <p className="course-inline-error">No courses are currently available.</p> : (
                      <div className="course-check-list">{courses.map((course) => <label className="course-check" key={course.id}>
                        <input type="checkbox" checked={inviteCourses.includes(course.id)} onChange={() => toggleCourse(course.id, inviteCourses, setInviteCourses)} data-testid={`checkbox-invite-course-${course.id}`} />
                        <span className="custom-check"><Check size={12} /></span><span className="course-check-copy"><strong>{course.title}</strong><small>{course.instructorName}</small></span><BookOpen size={15} className="course-check-icon" />
                      </label>)}</div>
                    )}
                  </fieldset>
                  {inviteError && <p className="invite-feedback invite-error" id="invite-error" role="alert" data-testid="status-invite-error">{inviteError}</p>}
                  {inviteSuccess && <p className="invite-feedback invite-success" role="status" data-testid="status-invite-success"><CheckCircle2 size={16} /><span>{inviteSuccess}</span></p>}
                  <button className="admin-button invite-submit" type="submit" disabled={createInvitation.isPending || coursesQuery.isLoading || courses.length === 0} data-testid="button-send-invitation">
                    {createInvitation.isPending ? <><span className="button-loader" />Sending invitation…</> : <>Send secure invitation <ArrowUpRight size={16} /></>}
                  </button>
                </form>
                <div className="invite-note"><ShieldCheck size={15} /><span>Only assigned courses will be visible to this account.</span></div>
              </section>
              <aside className="teaching-aside">
                <div className="invite-explainer"><span className="explainer-index">HOW IT WORKS</span><div className="explainer-step"><span>1</span><p><strong>Choose a role and course</strong><small>Access is scoped from the start.</small></p></div><div className="explainer-step"><span>2</span><p><strong>Send their secure link</strong><small>The invitation goes straight to their inbox.</small></p></div><div className="explainer-step"><span>3</span><p><strong>They complete signup</strong><small>Name, password, and email verification are theirs.</small></p></div></div>
                <div className="studio-card"><div className="studio-card-top"><span className="studio-emblem"><GraduationCap size={20} /></span><span className="studio-tag">TEACHING SPACE</span></div><h3>Support the people who teach.</h3><p>Open the teacher studio to manage lessons and guide the learning journey.</p><a href="/teacher" data-testid="link-open-teacher-studio">Open teacher studio <ArrowUpRight size={15} /></a><span className="studio-decoration" aria-hidden="true">ط</span></div>
              </aside>
            </div>
          )}
          <footer className="admin-footer"><span>AL-RAAJIH INSTITUTE</span><span>Learn with care. Teach with clarity.</span><span>TAHFATUL ATFAAL · ADMIN</span></footer>
        </section>
      </div>

      {courseEditor && <div className="admin-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setCourseEditor(null); }}>
        <section className="admin-confirm-dialog course-dialog" role="dialog" aria-modal="true" aria-labelledby="course-dialog-title" data-testid="dialog-course-access">
          <button className="dialog-close" type="button" onClick={() => setCourseEditor(null)} aria-label="Close course access editor" data-testid="button-close-course-dialog"><X size={17} /></button>
          <span className="dialog-symbol access-symbol"><BookOpen size={21} /></span><p className="panel-kicker">COURSE ASSIGNMENT</p><h2 id="course-dialog-title">Manage access</h2>
          <p className="course-dialog-person">{courseEditor.fullName || courseEditor.email}<span>{courseEditor.role === "teacher" ? "Teaching access" : "Learner access"}</span></p>
          {coursesQuery.isLoading ? <div className="course-loading" role="status">Loading available courses…</div> : coursesQuery.isError ? <p className="course-inline-error" role="alert">{coursesError}</p> : (
            <fieldset className="course-choice dialog-course-choice"><legend>Assigned courses</legend>
              {courses.map((course) => <label className="course-check" key={course.id}>
                <input type="checkbox" checked={editingCourseIds.includes(course.id)} onChange={() => toggleCourse(course.id, editingCourseIds, setEditingCourseIds)} data-testid={`checkbox-assigned-course-${course.id}`} />
                <span className="custom-check"><Check size={12} /></span><span className="course-check-copy"><strong>{course.title}</strong><small>{course.instructorName}</small></span><BookOpen size={15} className="course-check-icon" />
              </label>)}
            </fieldset>
          )}
          <div className="dialog-actions"><button type="button" className="admin-button secondary" onClick={() => setCourseEditor(null)} data-testid="button-cancel-course-access">Cancel</button>
            <button type="button" className="admin-button primary-action" disabled={updateCourseAccess.isPending || coursesQuery.isLoading || coursesQuery.isError}
              onClick={saveCourseAccess} data-testid="button-save-course-access">{updateCourseAccess.isPending ? "Saving access…" : "Save course access"}</button></div>
        </section>
      </div>}

      {pendingDeactivate && <div className="admin-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setPendingDeactivate(null); }}>
        <section className="admin-confirm-dialog" role="alertdialog" aria-modal="true" aria-labelledby="deactivate-title" aria-describedby="deactivate-copy" data-testid="dialog-deactivate-confirm">
          <button className="dialog-close" type="button" onClick={() => setPendingDeactivate(null)} aria-label="Close confirmation" data-testid="button-close-deactivate-dialog"><X size={17} /></button>
          <span className="dialog-symbol"><CircleAlert size={21} /></span><p className="panel-kicker">ACCESS CHANGE</p><h2 id="deactivate-title">Pause this account?</h2>
          <p id="deactivate-copy"><strong>{pendingDeactivate.fullName || pendingDeactivate.email}</strong> will no longer be able to access assigned courses. You can restore access at any time.</p>
          <div className="dialog-actions"><button type="button" className="admin-button secondary" onClick={() => setPendingDeactivate(null)} data-testid="button-cancel-deactivate">Keep account active</button>
            <button type="button" className="admin-button danger" disabled={updateUser.isPending} onClick={() => { const account = pendingDeactivate; setPendingDeactivate(null); updateAccount(account, { isActive: false }); }} data-testid="button-confirm-deactivate">{updateUser.isPending ? "Saving…" : "Deactivate account"}</button></div>
        </section>
      </div>}
    </main>
  );
}
