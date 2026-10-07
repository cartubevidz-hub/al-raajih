import { useMemo, useState, type FormEvent } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  CircleAlert,
  Clock3,
  GraduationCap,
  LogOut,
  Mail,
  Search,
  ShieldCheck,
  UserRound,
  UsersRound,
  X,
} from "lucide-react";
import {
  getListAdminUsersQueryKey,
  useCreateTeacherInvitation,
  useListAdminUsers,
  useUpdateAdminUser,
  type AdminUser,
} from "@workspace/api-client-react";
import "./AdminPortal.css";
import { useAppAuth } from "@/hooks/auth-context";

type AccountFilter = "all" | "student" | "teacher" | "inactive";

function errorText(error: unknown, fallback: string) {
  if (error && typeof error === "object" && "message" in error && typeof error.message === "string") {
    return error.message;
  }
  return fallback;
}

function initials(name: string) {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase() ?? "").join("");
}

function displayDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(date);
}

function AccountRow({
  user,
  updating,
  onRoleChange,
  onDeactivate,
  onRestore,
}: {
  user: AdminUser;
  updating: boolean;
  onRoleChange: (user: AdminUser, role: "student" | "teacher") => void;
  onDeactivate: (user: AdminUser) => void;
  onRestore: (user: AdminUser) => void;
}) {
  const inactive = Boolean(user.deactivatedAt);
  const verified = Boolean(user.emailVerifiedAt);
  const isAdmin = user.role === "admin";

  return (
    <article className={`admin-account-row${inactive ? " is-inactive" : ""}`} role="row" data-testid={`row-account-${user.id}`}>
      <div className="admin-person" role="cell">
        <span className={`admin-avatar ${user.role}`} aria-hidden="true">{initials(user.fullName) || <UserRound size={17} />}</span>
        <div className="admin-person-copy">
          <strong data-testid={`text-account-name-${user.id}`}>{user.fullName || "Unnamed account"}</strong>
          <span data-testid={`text-account-email-${user.id}`}>{user.email}</span>
        </div>
      </div>
      <div className="admin-role-cell" role="cell">
        {isAdmin ? (
          <span className="admin-role admin-role-admin"><ShieldCheck size={14} /> Administrator</span>
        ) : (
          <label className="admin-role-control">
            <span className={`admin-role admin-role-${user.role}`}><span className="role-dot" />{user.role}</span>
            <span className="admin-select-wrap">
              <select
                aria-label={`Change ${user.fullName || user.email} role`}
                value={user.role}
                disabled={updating || inactive}
                onChange={(event) => onRoleChange(user, event.target.value as "student" | "teacher")}
                data-testid={`select-role-${user.id}`}
              >
                <option value="student">Student</option>
                <option value="teacher">Teacher</option>
              </select>
              <ChevronDown size={13} aria-hidden="true" />
            </span>
          </label>
        )}
      </div>
      <div className="admin-status-cell" role="cell">
        <span className={`admin-state ${inactive ? "state-inactive" : "state-active"}`} data-testid={`status-account-${user.id}`}>
          <span className="state-dot" />{inactive ? "Inactive" : "Active"}
        </span>
        <span className={`admin-verification ${verified ? "verified" : ""}`} data-testid={`text-verification-${user.id}`}>
          {verified ? <><Check size={13} /> Verified</> : <><Clock3 size={13} /> Pending</>}
        </span>
      </div>
      <div className="admin-date-cell" role="cell" data-testid={`text-created-${user.id}`}>{displayDate(user.createdAt)}</div>
      <div className="admin-actions" role="cell">
        {isAdmin ? (
          <span className="admin-protected">Protected</span>
        ) : inactive ? (
          <button className="admin-action-button restore" onClick={() => onRestore(user)} disabled={updating} data-testid={`button-restore-${user.id}`}>
            {updating ? "Restoring…" : "Restore"}
          </button>
        ) : (
          <button className="admin-action-button" onClick={() => onDeactivate(user)} disabled={updating} data-testid={`button-deactivate-${user.id}`}>
            {updating ? "Saving…" : "Deactivate"}
          </button>
        )}
      </div>
    </article>
  );
}

export default function AdminPortal() {
  const { signOut } = useAppAuth();
  const queryClient = useQueryClient();
  const usersQuery = useListAdminUsers();
  const updateUser = useUpdateAdminUser();
  const createInvitation = useCreateTeacherInvitation();
  const [activePage, setActivePage] = useState<"accounts" | "teaching">("accounts");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<AccountFilter>("all");
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteError, setInviteError] = useState("");
  const [inviteReceipt, setInviteReceipt] = useState("");
  const invitationUrl = inviteReceipt.match(/https?:\/\/\S+/)?.[0];
  const inviteReceiptMessage = invitationUrl
    ? inviteReceipt.replace(invitationUrl, "").trim()
    : inviteReceipt;
  const [mutationError, setMutationError] = useState("");
  const [pendingDeactivate, setPendingDeactivate] = useState<AdminUser | null>(null);
  const users = usersQuery.data ?? [];

  const counts = useMemo(() => ({
    all: users.length,
    students: users.filter((user) => user.role === "student").length,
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
    setMutationError("");
    updateUser.mutate({ id: user.id, data }, {
      onSuccess: () => {
        void queryClient.invalidateQueries({ queryKey: getListAdminUsersQueryKey() });
      },
      onError: (error) => setMutationError(errorText(error, "We could not update this account. Please try again.")),
    });
  }

  function inviteTeacher(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = inviteEmail.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setInviteError("Enter a valid email address to create an invitation.");
      setInviteReceipt("");
      return;
    }
    setInviteError("");
    setInviteReceipt("");
    createInvitation.mutate({ data: { email } }, {
      onSuccess: (receipt) => {
        setInviteReceipt(receipt.message || `Invitation sent to ${receipt.email}.`);
        setInviteEmail("");
        void queryClient.invalidateQueries({ queryKey: getListAdminUsersQueryKey() });
      },
      onError: (error) => setInviteError(errorText(error, "The invitation could not be sent. Please try again.")),
    });
  }

  const queryError = usersQuery.error ? errorText(usersQuery.error, "We could not load the account directory.") : "";

  return (
    <main className="admin-portal" data-admin-page={activePage} data-testid="admin-portal">
      <header className="admin-topbar">
        <a className="admin-brand" href="/admin" aria-label="Al-Raajih Institute admin home" data-testid="link-admin-home">
          <span className="admin-brand-mark"><BookOpen size={20} strokeWidth={1.6} /></span>
          <span><strong>Al-Raajih</strong><small>INSTITUTE · TAJWEED</small></span>
        </a>
        <div className="admin-topbar-right">
          <nav className="admin-page-switcher" aria-label="Admin pages">
            <button
              type="button"
              className={activePage === "accounts" ? "is-current" : ""}
              aria-pressed={activePage === "accounts"}
              onClick={() => setActivePage("accounts")}
              data-testid="nav-accounts"
            >
              Accounts
            </button>
            <button
              type="button"
              className={activePage === "teaching" ? "is-current" : ""}
              aria-pressed={activePage === "teaching"}
              onClick={() => setActivePage("teaching")}
              data-testid="nav-teacher-studio"
            >
              Teaching
            </button>
          </nav>
          <button className="admin-signout" type="button" onClick={() => void signOut()} data-testid="button-admin-signout">
            <LogOut size={14} /> Sign out
          </button>
        </div>
      </header>

      <div className="admin-layout" data-admin-page={activePage}>
        <section className="admin-main">
          <div className="admin-heading-row">
            <div>
              <p className="admin-eyebrow">COURSE ADMINISTRATION <span>／</span> {activePage === "accounts" ? "ACCESS" : "TEACHING"}</p>
              <h1>
                {activePage === "accounts" ? <>Accounts <span className="title-period">.</span></> : "Teaching circle"}
              </h1>
              <p className="admin-intro">
                {activePage === "accounts"
                  ? "A considered view of everyone learning and teaching with us."
                  : "Invite teachers and keep their access in one place."}
              </p>
            </div>
            {activePage === "accounts" && (
              <div className="admin-date-stamp"><span>COURSE SPACE</span><strong>Tuhfatul Atfaal</strong><small>AL-RAAJIH INSTITUTE</small></div>
            )}
          </div>

          {activePage === "accounts" && (
            <div className="admin-overview" aria-label="Account totals">
              <div className="overview-item primary-total" data-testid="total-accounts">
                <span className="overview-label">ALL ACCOUNTS</span><strong>{usersQuery.isLoading ? "—" : counts.all}</strong>
                <span className="overview-foot">In the course space</span>
              </div>
              <div className="overview-item" data-testid="total-students">
                <span className="overview-label"><span className="mini-dot student-dot" /> STUDENTS</span><strong>{usersQuery.isLoading ? "—" : counts.students}</strong>
                <span className="overview-foot">Learning the text</span>
              </div>
              <div className="overview-item" data-testid="total-teachers">
                <span className="overview-label"><span className="mini-dot teacher-dot" /> TEACHERS</span><strong>{usersQuery.isLoading ? "—" : counts.teachers}</strong>
                <span className="overview-foot">Guiding the study</span>
              </div>
              <div className="overview-item" data-testid="total-inactive">
                <span className="overview-label"><span className="mini-dot inactive-dot" /> INACTIVE</span><strong>{usersQuery.isLoading ? "—" : counts.inactive}</strong>
                <span className="overview-foot">Access paused</span>
              </div>
            </div>
          )}

          <div className="admin-content-grid">
            {activePage === "accounts" && (
            <section className="directory-panel" aria-labelledby="directory-title">
              <div className="panel-heading">
                <div><p className="panel-kicker">PEOPLE & ACCESS</p><h2 id="directory-title">Account directory</h2></div>
                <span className="directory-count" data-testid="text-filtered-count">{filteredUsers.length} <span>shown</span></span>
              </div>
              <div className="directory-toolbar">
                <label className="admin-search">
                  <Search size={17} aria-hidden="true" />
                  <input
                    type="search"
                    placeholder="Search name or email"
                    aria-label="Search accounts by name or email"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    data-testid="input-account-search"
                  />
                  {search && <button type="button" onClick={() => setSearch("")} aria-label="Clear search" data-testid="button-clear-search"><X size={15} /></button>}
                </label>
                <div className="filter-tabs" role="group" aria-label="Filter accounts by role or status">
                  {([
                    ["all", "Everyone"],
                    ["student", "Students"],
                    ["teacher", "Teachers"],
                    ["inactive", "Inactive"],
                  ] as const).map(([value, label]) => (
                    <button
                      key={value}
                      type="button"
                      className={filter === value ? "selected" : ""}
                      aria-pressed={filter === value}
                      onClick={() => setFilter(value)}
                      data-testid={`filter-${value}`}
                    >{label}</button>
                  ))}
                </div>
              </div>

              {mutationError && <div className="admin-alert error-alert" role="alert" data-testid="status-update-error"><CircleAlert size={16} />{mutationError}<button type="button" onClick={() => setMutationError("")} aria-label="Dismiss error"><X size={15} /></button></div>}
              {usersQuery.isLoading ? (
                <div className="admin-loading-list" role="status" aria-label="Loading accounts" data-testid="loading-accounts">
                  {[0, 1, 2, 3].map((item) => <div className="admin-skeleton-row" key={item}><i /><span><b /><em /></span><i /><i /><i /></div>)}
                </div>
              ) : usersQuery.isError ? (
                <div className="admin-state-panel error-state" role="alert" data-testid="status-list-error">
                  <span className="state-panel-icon"><CircleAlert size={20} /></span><h3>Directory unavailable</h3>
                  <p>{queryError}</p>
                  <button type="button" className="admin-button secondary" onClick={() => void usersQuery.refetch()} data-testid="button-retry-accounts">Try again</button>
                </div>
              ) : filteredUsers.length === 0 ? (
                <div className="admin-state-panel" data-testid="empty-accounts">
                  <span className="state-panel-icon"><UsersRound size={20} /></span>
                  <h3>{users.length ? "No accounts match" : "The directory is quiet"}</h3>
                  <p>{users.length ? "Try another name or choose a different filter." : "When learners and teachers join, their access will appear here."}</p>
                  {users.length > 0 && (search || filter !== "all") && <button type="button" className="admin-text-button" onClick={() => { setSearch(""); setFilter("all"); }} data-testid="button-reset-filters">Clear filters</button>}
                </div>
              ) : (
                <div className="admin-directory" role="table" aria-label="Course accounts">
                  <div className="admin-table-head" role="row">
                    <span role="columnheader">ACCOUNT</span><span role="columnheader">ROLE</span><span role="columnheader">ACCESS</span><span role="columnheader">JOINED</span><span role="columnheader">MANAGE</span>
                  </div>
                  <div className="admin-account-list" role="rowgroup">
                    {filteredUsers.map((user) => (
                      <AccountRow
                        key={user.id}
                        user={user}
                        updating={updateUser.isPending && updateUser.variables?.id === user.id}
                        onRoleChange={(account, role) => updateAccount(account, { role })}
                        onDeactivate={setPendingDeactivate}
                        onRestore={(account) => updateAccount(account, { isActive: true })}
                      />
                    ))}
                  </div>
                </div>
              )}
              <div className="directory-footnote"><ShieldCheck size={15} /><span>Administrator accounts are protected from role and status changes.</span></div>
            </section>
            )}

            {activePage === "teaching" && (
            <aside className="admin-side-column">
              <section className="invite-panel" aria-labelledby="invite-title">
                <div className="invite-icon"><Mail size={18} /></div>
                <p className="panel-kicker">GROW THE TEACHING CIRCLE</p>
                <h2 id="invite-title">Invite a teacher</h2>
                <p className="invite-description">Create a private invitation for someone who will guide the next lesson.</p>
                <form onSubmit={inviteTeacher} noValidate>
                  <label htmlFor="teacher-invite-email">Email address</label>
                  <div className="invite-input-wrap"><input
                    id="teacher-invite-email"
                    type="email"
                    autoComplete="email"
                    placeholder="teacher@example.com"
                    value={inviteEmail}
                    onChange={(event) => { setInviteEmail(event.target.value); setInviteError(""); }}
                    aria-invalid={!!inviteError}
                    aria-describedby={inviteError ? "invite-error" : undefined}
                    data-testid="input-teacher-invite-email"
                  /></div>
                  {inviteError && <p className="invite-feedback invite-error" id="invite-error" role="alert" data-testid="status-invite-error">{inviteError}</p>}
                  {inviteReceipt && (
                    <p className="invite-feedback invite-success" role="status" data-testid="status-invite-success">
                      <Check size={15} />
                      <span>{inviteReceiptMessage}</span>
                      {invitationUrl && <a className="invite-link" href={invitationUrl} target="_blank" rel="noreferrer">Open invitation link</a>}
                    </p>
                  )}
                  <button className="admin-button invite-submit" type="submit" disabled={createInvitation.isPending} data-testid="button-send-invitation">
                    {createInvitation.isPending ? <><span className="button-loader" />Creating invitation…</> : <>Create invitation <ArrowUpRight size={15} /> </>}
                  </button>
                </form>
                <div className="invite-note"><ShieldCheck size={14} /><span>Teacher access is granted through this invitation only.</span></div>
              </section>
              <section className="studio-card" aria-labelledby="studio-title">
                <div className="studio-card-top"><span className="studio-emblem"><GraduationCap size={19} /></span><span className="studio-tag">TEACHING</span></div>
                <h3 id="studio-title">The teacher studio</h3>
                <p>Manage lessons and support the people learning the text.</p>
                <a href="/teacher" data-testid="link-open-teacher-studio">Open studio <ArrowUpRight size={15} /></a>
                <span className="studio-decoration" aria-hidden="true">ط</span>
              </section>
            </aside>
            )}
          </div>
          <footer className="admin-footer"><span>AL-RAAJIH INSTITUTE</span><span>Learn with care. Teach with clarity.</span><span>TAHFATUL ATFAAL · ADMIN</span></footer>
        </section>
      </div>

      {pendingDeactivate && (
        <div className="admin-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setPendingDeactivate(null); }}>
          <section className="admin-confirm-dialog" role="alertdialog" aria-modal="true" aria-labelledby="deactivate-title" aria-describedby="deactivate-copy" data-testid="dialog-deactivate-confirm">
            <button className="dialog-close" type="button" onClick={() => setPendingDeactivate(null)} aria-label="Close confirmation" data-testid="button-close-deactivate-dialog"><X size={17} /></button>
            <span className="dialog-symbol"><CircleAlert size={21} /></span>
            <p className="panel-kicker">ACCESS CHANGE</p>
            <h2 id="deactivate-title">Pause this account?</h2>
            <p id="deactivate-copy"> <strong>{pendingDeactivate.fullName || pendingDeactivate.email}</strong> will no longer be able to access the course. You can restore access at any time.</p>
            <div className="dialog-actions">
              <button type="button" className="admin-button secondary" onClick={() => setPendingDeactivate(null)} data-testid="button-cancel-deactivate">Keep account active</button>
              <button
                type="button"
                className="admin-button danger"
                disabled={updateUser.isPending}
                onClick={() => {
                  const account = pendingDeactivate;
                  setPendingDeactivate(null);
                  updateAccount(account, { isActive: false });
                }}
                data-testid="button-confirm-deactivate"
              >{updateUser.isPending ? "Saving…" : "Deactivate account"}</button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}