import { useMemo, useState, type FormEvent } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  getListTeacherLessonsQueryKey, useListTeacherLessons, useCreateLesson, useUpdateLesson,
  useDeleteLesson, useCreateTeacherInvitation,
  type LessonInput, type TeacherLesson, type TeacherQuizQuestion, type LessonType,
} from "@workspace/api-client-react";
import { useAppAuth } from "@/hooks/auth-context";
import {
  ArrowUpRight, BookOpen, Check, ChevronDown, CircleHelp, Clock3, Edit3, ExternalLink,
  Eye, FileText, FileVideo2, Link2, LogOut, Menu, Plus, Search, ShieldCheck, Trash2,
  UserPlus, X, Youtube,
} from "lucide-react";
import "./TeacherMaterials.css";

const unitNames: LessonInput["unit"][] = ["Begin here", "Nūn sākinah & tanwīn", "Mīm sākinah", "Madd & completion"];
const lessonTypes: { value: LessonType; label: string }[] = [
  { value: "video", label: "Video lesson" }, { value: "reading", label: "Reading" },
  { value: "resource", label: "Resource link" }, { value: "practice", label: "Guided practice" },
  { value: "quiz", label: "Quiz" },
];
type DraftQuestion = {
  id: string; type: "multiple_choice" | "short_answer"; prompt: string; options: string[];
  correctOptionIndex: number; acceptedAnswers: string; explanation: string;
};
type EditForm = { title: string; unit: LessonInput["unit"]; duration: string; url: string; type: LessonType; body: string; linkLabel: string; questions: DraftQuestion[] };
const blankQuestion = (): DraftQuestion => ({ id: `q-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, type: "multiple_choice", prompt: "", options: ["", ""], correctOptionIndex: 0, acceptedAnswers: "", explanation: "" });
const blankForm = (): EditForm => ({ title: "", unit: unitNames[1], duration: "", url: "", type: "video", body: "", linkLabel: "", questions: [] });
const formFromLesson = (lesson: TeacherLesson): EditForm => ({
  title: lesson.title, unit: lesson.unit as LessonInput["unit"], duration: lesson.duration, url: lesson.url, type: lesson.type,
  body: lesson.content.body ?? "", linkLabel: lesson.content.linkLabel ?? "",
  questions: (lesson.content.questions ?? []).map(question => ({
    id: question.id, type: question.type, prompt: question.prompt,
    options: question.type === "multiple_choice" ? [...(question.options ?? ["", ""])] : ["", ""],
    correctOptionIndex: question.correctOptionIndex ?? 0, acceptedAnswers: question.acceptedAnswers?.join("\n") ?? "",
    explanation: question.explanation ?? "",
  })),
});
const typeIcon = (type: LessonType) => type === "video" ? <FileVideo2 size={16} /> : type === "quiz" ? <CircleHelp size={16} /> : type === "resource" ? <Link2 size={16} /> : <FileText size={16} />;

export default function TeacherMaterials() {
  const queryClient = useQueryClient();
  const { user, signOut } = useAppAuth();
  const list = useListTeacherLessons();
  const create = useCreateLesson();
  const update = useUpdateLesson();
  const remove = useDeleteLesson();
  const invite = useCreateTeacherInvitation();
  const lessons = list.data ?? [];
  const [page, setPage] = useState<"overview" | "library">("overview");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"All lessons" | "Published" | "Draft">("All lessons");
  const [sortOldest, setSortOldest] = useState(false);
  const [modal, setModal] = useState(false);
  const [invitation, setInvitation] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [editing, setEditing] = useState<TeacherLesson | null>(null);
  const [form, setForm] = useState<EditForm>(blankForm);
  const [errorMessage, setErrorMessage] = useState("");
  const [notice, setNotice] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const busy = create.isPending || update.isPending || remove.isPending;
  const filtered = useMemo(() => lessons.filter(lesson =>
    (filter === "All lessons" || lesson.status === filter) &&
    `${lesson.title} ${lesson.unit} ${lesson.type}`.toLowerCase().includes(query.toLowerCase()),
  ).sort((a, b) => sortOldest ? Date.parse(a.updated) - Date.parse(b.updated) : Date.parse(b.updated) - Date.parse(a.updated)), [lessons, filter, query, sortOldest]);
  const refresh = () => queryClient.invalidateQueries({ queryKey: getListTeacherLessonsQueryKey() });
  const flash = (text: string) => { setNotice(text); window.setTimeout(() => setNotice(""), 3000); };
  const openCreate = () => { setEditing(null); setForm(blankForm()); setErrorMessage(""); setModal(true); };
  const openEdit = (lesson: TeacherLesson) => { setEditing(lesson); setForm(formFromLesson(lesson)); setErrorMessage(""); setModal(true); };
  const mutateStatus = async (lesson: TeacherLesson) => {
    const data: LessonInput = { title: lesson.title, unit: lesson.unit as LessonInput["unit"], duration: lesson.duration, url: lesson.url, type: lesson.type, content: lesson.content, status: lesson.status === "Published" ? "Draft" : "Published" };
    try { await update.mutateAsync({ id: lesson.id, data }); await refresh(); flash(data.status === "Published" ? "Lesson is live for students." : "Lesson returned to drafts."); }
    catch (error) { setErrorMessage(error instanceof Error ? error.message : "Unable to update lesson."); }
  };
  const submitLesson = async (status: "Draft" | "Published") => {
    if (!form.title.trim()) { setErrorMessage("Add a lesson title to continue."); return; }
    if (form.type === "resource" && form.url && !/^https:\/\//i.test(form.url)) { setErrorMessage("Resource links must use HTTPS."); return; }
    if (form.type === "quiz" && form.questions.some(question => !question.prompt.trim() || (question.type === "multiple_choice" && (question.options.filter(option => option.trim()).length < 2 || question.correctOptionIndex >= question.options.length)) || (question.type === "short_answer" && !question.acceptedAnswers.trim()))) {
      setErrorMessage("Complete each question, its options, and the answer key before saving."); return;
    }
    const questions: TeacherQuizQuestion[] = form.questions.map(question => question.type === "multiple_choice"
      ? { id: question.id, type: question.type, prompt: question.prompt.trim(), options: question.options.map(option => option.trim()).filter(Boolean), correctOptionIndex: question.correctOptionIndex, ...(question.explanation.trim() ? { explanation: question.explanation.trim() } : {}) }
      : { id: question.id, type: question.type, prompt: question.prompt.trim(), acceptedAnswers: question.acceptedAnswers.split("\n").map(answer => answer.trim()).filter(Boolean), ...(question.explanation.trim() ? { explanation: question.explanation.trim() } : {}) });
    const data: LessonInput = {
      title: form.title.trim(), unit: form.unit, duration: form.duration.trim(), url: form.url.trim(), type: form.type,
      status, content: {
        ...(form.body.trim() ? { body: form.body.trim() } : {}),
        ...(form.linkLabel.trim() ? { linkLabel: form.linkLabel.trim() } : {}),
        ...(form.type === "quiz" ? { questions } : {}),
      },
    };
    setErrorMessage("");
    try {
      if (editing) await update.mutateAsync({ id: editing.id, data });
      else await create.mutateAsync({ data });
      await refresh(); setModal(false); setPage("library"); flash(status === "Published" ? "Lesson published to your students." : "Draft saved.");
    } catch (error) { setErrorMessage(error instanceof Error ? error.message : "Could not save this lesson."); }
  };
  const deleteLesson = async (lesson: TeacherLesson) => {
    if (!window.confirm(`Remove “${lesson.title}” from the course?`)) return;
    try { await remove.mutateAsync({ id: lesson.id }); await refresh(); flash("Lesson removed from the course."); }
    catch (error) { setErrorMessage(error instanceof Error ? error.message : "Could not remove this lesson."); }
  };
  const submitInvite = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try { const receipt = await invite.mutateAsync({ data: { email: inviteEmail.trim() } }); setInvitation(false); setInviteEmail(""); flash(`Invitation sent to ${receipt.email}.`); }
    catch (error) { setErrorMessage(error instanceof Error ? error.message : "Could not send the invitation."); }
  };
  const updateQuestion = (index: number, patch: Partial<DraftQuestion>) => setForm(current => ({ ...current, questions: current.questions.map((question, itemIndex) => itemIndex === index ? { ...question, ...patch } : question) }));

  if (list.isLoading) return <main className="tm-state"><div><span className="tm-kicker">AL-RAAJIH · INSTRUCTOR SPACE</span><h1>Opening your studio</h1><p>Loading your lesson library.</p><i /><i /><i /></div></main>;
  if (list.error) return <main className="tm-state"><div role="alert"><span className="tm-kicker">TEACHER STUDIO</span><h1>The library is resting.</h1><p>{list.error.message}</p><button className="tm-primary" onClick={() => void list.refetch()}>Try again</button></div></main>;

  return <main className="teacher-materials">
    <aside className={`tm-sidebar ${mobileMenu ? "is-open" : ""}`}>
      <div className="tm-brand"><span className="tm-seal">A</span><span><strong>Al-Raajih Institute</strong><small>TEACHER STUDIO</small></span><button className="tm-icon tm-mobile-close" aria-label="Close menu" onClick={() => setMobileMenu(false)}><X size={18} /></button></div>
      <div className="tm-course-intro"><small>YOUR COURSE</small><h1>Tuhfatul<br /><em>Atfaal.</em></h1><p>A focused study in the foundations of tajweed.</p><span>{lessons.length} authored lessons</span></div>
      <nav aria-label="Teacher workspace" className="tm-nav"><small>WORKSPACE</small>
        <button className={page === "overview" ? "active" : ""} onClick={() => { setPage("overview"); setMobileMenu(false); }}><BookOpen size={16} /> Course overview</button>
        <button className={page === "library" ? "active" : ""} onClick={() => { setPage("library"); setMobileMenu(false); }}><FileVideo2 size={16} /> Lesson library <span>{lessons.length}</span></button>
        <small className="tm-nav-extra">COURSE LINKS</small>
        <button onClick={() => window.open(`${import.meta.env.BASE_URL}learn`, "_blank", "noopener,noreferrer")}><Eye size={16} /> Student preview <ExternalLink size={13} className="end" /></button>
        <button onClick={() => void signOut()}><LogOut size={16} /> Sign out</button>
      </nav>
      <div className="tm-sidebar-foot"><div className="tm-help"><CircleHelp size={16} /><span><strong>Build a clear lesson</strong><small>Video, reading, resource, practice or quiz</small></span></div><div className="tm-profile"><span>{user?.fullName?.slice(0, 1) || "T"}</span><div><strong>{user?.fullName || "Course teacher"}</strong><small>Course instructor</small></div></div></div>
    </aside>
    {mobileMenu && <button className="tm-scrim" aria-label="Close menu" onClick={() => setMobileMenu(false)} />}
    <section className="tm-main">
      <header className="tm-topbar"><div><button className="tm-icon tm-menu" aria-label="Open menu" onClick={() => setMobileMenu(true)}><Menu size={19} /></button><span>My courses</span><b>/</b><strong>Tuhfatul Atfaal</strong></div><span className="tm-save"><i />{busy ? "Saving changes…" : "Studio ready"}</span></header>
      <div className="tm-scroll"><div className="tm-content">
        {errorMessage && <p role="alert" className="tm-error">{errorMessage}</p>}
        <div className="tm-heading"><div><span className="tm-kicker">COURSE MANAGEMENT <i /> INSTRUCTOR VIEW</span><h2>{page === "overview" ? "As-salāmu ʿalaykum, Ustadh." : "Your course lessons."}</h2><p>{page === "overview" ? "Shape the next clear step in your students’ study." : "Author, refine, and publish the materials in your course."}</p></div><div className="tm-actions"><button className="tm-secondary" onClick={() => { setErrorMessage(""); setInvitation(true); }}><UserPlus size={15} /> Invite a teacher</button><button className="tm-primary" onClick={openCreate}><Plus size={16} /> Add a lesson</button></div></div>
        <div className="tm-banner"><div><span lang="ar" dir="rtl">تُحْفَةُ الأَطْفَال</span><small>A GUIDED STUDY IN TAJWEED</small></div><section><small>YOUR FEATURED COURSE</small><h3>Tuhfatul Atfaal</h3><p>Give students a thoughtful path through tajweed, one lesson at a time.</p><button onClick={() => window.open(`${import.meta.env.BASE_URL}learn`, "_blank", "noopener,noreferrer")}>Preview the student space <ArrowUpRight size={14} /></button></section></div>
        {page === "overview" ? <><div className="tm-overview-stats"><article><small>AUTHORED LESSONS</small><strong>{String(lessons.length).padStart(2, "0")}</strong><span>Across {unitNames.length} course units</span></article><article><small>LIVE FOR STUDENTS</small><strong>{String(lessons.filter(x => x.status === "Published").length).padStart(2, "0")}</strong><span>Visible in the learning space</span></article><article><small>STILL IN DRAFTS</small><strong>{String(lessons.filter(x => x.status === "Draft").length).padStart(2, "0")}</strong><span>Ready when you are</span></article></div><div className="tm-section-title"><div><small>RECENTLY TOUCHED</small><h3>Lessons in progress</h3></div><button onClick={() => setPage("library")}>Open lesson library <ArrowUpRight size={14} /></button></div><LessonRows lessons={[...lessons].slice(0, 4)} onEdit={openEdit} onPublish={mutateStatus} onDelete={deleteLesson} /></> :
          <><div className="tm-library-tools"><div><small>COURSE CONTENT</small><h3>Lesson library <sup>{lessons.length}</sup></h3></div><label><Search size={15} /><input aria-label="Search lessons" value={query} onChange={event => setQuery(event.target.value)} placeholder="Find a lesson" /></label></div><div className="tm-filters">{(["All lessons", "Published", "Draft"] as const).map(item => <button key={item} className={filter === item ? "active" : ""} onClick={() => setFilter(item)}>{item} <span>{item === "All lessons" ? lessons.length : lessons.filter(lesson => lesson.status === item).length}</span></button>)}<button className="tm-sort" onClick={() => setSortOldest(value => !value)}>{sortOldest ? "Oldest edited" : "Recently edited"} <ChevronDown size={14} /></button></div><LessonRows lessons={filtered} onEdit={openEdit} onPublish={mutateStatus} onDelete={deleteLesson} emptyText={query ? `No lesson matches “${query}”.` : "Your lesson library is ready when you are."} /><div className="tm-student-note"><ShieldCheck size={16} /><span><strong>Only published lessons are visible to students.</strong> Drafts remain here while you refine them.</span></div></>}
        <footer className="tm-footer">AL-RAAJIH INSTITUTE <i /> TEACHING WITH CARE, LEARNING WITH PURPOSE</footer>
      </div></div>
    </section>
    {modal && <div className="tm-overlay" onMouseDown={event => { if (!busy && event.target === event.currentTarget) setModal(false); }}><section className="tm-dialog" role="dialog" aria-modal="true" aria-labelledby="tm-edit-title">
      <header><div><span className="tm-kicker">{editing ? "REFINE YOUR COURSE" : "ADD TO YOUR COURSE"}</span><h2 id="tm-edit-title">{editing ? "Edit lesson" : "A new lesson."}</h2><p>Build a purposeful step in the learning journey.</p></div><button className="tm-icon" aria-label="Close editor" onClick={() => setModal(false)}><X size={18} /></button></header>
      <div className="tm-dialog-body">
        <label className="tm-field">Lesson title<input autoFocus maxLength={200} value={form.title} onChange={event => setForm({ ...form, title: event.target.value })} placeholder="e.g. The four clear openings" /></label>
        <div className="tm-form-row"><label className="tm-field">Course unit<select value={form.unit} onChange={event => setForm({ ...form, unit: event.target.value as LessonInput["unit"] })}>{unitNames.map(unit => <option key={unit}>{unit}</option>)}</select></label><label className="tm-field">Length <small>OPTIONAL</small><input maxLength={20} value={form.duration} onChange={event => setForm({ ...form, duration: event.target.value })} placeholder="12 minutes" /></label></div>
        <label className="tm-field">Material type<select value={form.type} onChange={event => setForm({ ...form, type: event.target.value as LessonType, ...(event.target.value === "quiz" && !form.questions.length ? { questions: [blankQuestion()] } : {}) })}>{lessonTypes.map(type => <option key={type.value} value={type.value}>{type.label}</option>)}</select></label>
        {form.type === "video" && <><label className="tm-field">YouTube video link <small>PUBLIC OR UNLISTED</small><span className="tm-input-icon"><Youtube size={17} /><input value={form.url} onChange={event => setForm({ ...form, url: event.target.value })} placeholder="https://youtube.com/watch?v=…" /></span></label><p className="tm-helper">Students can watch the video directly in their course workspace.</p></>}
        {form.type === "reading" && <label className="tm-field">Reading text<textarea rows={7} maxLength={30000} value={form.body} onChange={event => setForm({ ...form, body: event.target.value })} placeholder="Write the lesson text for students…" /></label>}
        {form.type === "resource" && <><label className="tm-field">Secure resource URL <small>HTTPS REQUIRED</small><input type="url" value={form.url} onChange={event => setForm({ ...form, url: event.target.value })} placeholder="https://…" /></label><label className="tm-field">Link label<input maxLength={120} value={form.linkLabel} onChange={event => setForm({ ...form, linkLabel: event.target.value })} placeholder="Open the illustrated rule sheet" /></label><label className="tm-field">Student guidance<textarea rows={3} value={form.body} onChange={event => setForm({ ...form, body: event.target.value })} placeholder="What should students look for in this resource?" /></label></>}
        {form.type === "practice" && <label className="tm-field">Guided-practice instructions<textarea rows={7} maxLength={30000} value={form.body} onChange={event => setForm({ ...form, body: event.target.value })} placeholder="Describe the practice steps, what to listen for, and how students should work through them…" /></label>}
        {form.type === "quiz" && <div className="tm-question-editor"><div className="tm-question-title"><span>QUIZ QUESTIONS <small>Answer keys remain private</small></span><button onClick={() => setForm(current => ({ ...current, questions: [...current.questions, blankQuestion()] }))}><Plus size={14} /> Add question</button></div>
          {form.questions.map((question, index) => <article className="tm-question-card" key={question.id}><div className="tm-question-head"><strong>Question {index + 1}</strong><button aria-label={`Remove question ${index + 1}`} onClick={() => setForm(current => ({ ...current, questions: current.questions.filter((_, itemIndex) => itemIndex !== index) }))}><Trash2 size={14} /></button></div>
            <label className="tm-field">Prompt<textarea rows={2} value={question.prompt} onChange={event => updateQuestion(index, { prompt: event.target.value })} placeholder="Write the question students will answer" /></label>
            <label className="tm-field">Response format<select value={question.type} onChange={event => updateQuestion(index, { type: event.target.value as DraftQuestion["type"] })}><option value="multiple_choice">Multiple choice</option><option value="short_answer">Short answer</option></select></label>
            {question.type === "multiple_choice" ? <div className="tm-options-editor"><span>Options <small>Choose the correct answer</small></span>{question.options.map((option, optionIndex) => <div className="tm-option-row" key={`${question.id}-option-${optionIndex}`}><input type="radio" name={`correct-${question.id}`} aria-label={`Mark option ${optionIndex + 1} correct`} checked={question.correctOptionIndex === optionIndex} onChange={() => updateQuestion(index, { correctOptionIndex: optionIndex })} /><input aria-label={`Answer option ${optionIndex + 1}`} value={option} onChange={event => updateQuestion(index, { options: question.options.map((value, i) => i === optionIndex ? event.target.value : value) })} placeholder={`Option ${optionIndex + 1}`} />{question.options.length > 2 && <button aria-label={`Remove option ${optionIndex + 1}`} onClick={() => updateQuestion(index, { options: question.options.filter((_, i) => i !== optionIndex), correctOptionIndex: question.correctOptionIndex >= optionIndex ? Math.max(0, question.correctOptionIndex - 1) : question.correctOptionIndex })}><X size={13} /></button>}</div>)}<button className="tm-text-action" onClick={() => updateQuestion(index, { options: [...question.options, ""] })}>+ Add option</button></div> : <label className="tm-field">Accepted answers <small>ONE PER LINE</small><textarea rows={3} value={question.acceptedAnswers} onChange={event => updateQuestion(index, { acceptedAnswers: event.target.value })} placeholder={"e.g.\nIkhfa\nالإخفاء"} /></label>}
            <label className="tm-field">Explanation <small>OPTIONAL</small><textarea rows={2} value={question.explanation} onChange={event => updateQuestion(index, { explanation: event.target.value })} placeholder="A short explanation shown after checking" /></label>
          </article>)}
          {!form.questions.length && <div className="tm-no-questions">Add at least one question for this quiz.</div>}
        </div>}
        {errorMessage && <p className="tm-error" role="alert">{errorMessage}</p>}
      </div>
      <footer><button className="tm-cancel" onClick={() => setModal(false)}>Cancel</button><button className="tm-draft" disabled={busy} onClick={() => void submitLesson("Draft")}>{busy ? "Saving…" : "Save draft"}</button><button className="tm-primary" disabled={busy || !form.title.trim()} onClick={() => void submitLesson("Published")}><Check size={15} /> Publish</button></footer>
    </section></div>}
    {invitation && <div className="tm-overlay" onMouseDown={event => { if (!invite.isPending && event.target === event.currentTarget) setInvitation(false); }}><form className="tm-dialog tm-invite" onSubmit={submitInvite} role="dialog" aria-modal="true" aria-labelledby="tm-invite-title"><header><div><span className="tm-kicker">GROW THE TEACHING TEAM</span><h2 id="tm-invite-title">Invite a teacher.</h2><p>They’ll receive a secure link to join the course.</p></div><button type="button" className="tm-icon" aria-label="Close invitation" onClick={() => setInvitation(false)}><X size={18} /></button></header><label className="tm-field">Teacher’s email<input type="email" required maxLength={254} autoComplete="email" value={inviteEmail} onChange={event => setInviteEmail(event.target.value)} placeholder="name@example.com" /></label>{invite.isError && <p role="alert" className="tm-error">{invite.error instanceof Error ? invite.error.message : "Invitation could not be sent."}</p>}<footer><button type="button" className="tm-cancel" onClick={() => setInvitation(false)}>Cancel</button><button className="tm-primary" disabled={invite.isPending || !inviteEmail.trim()}><UserPlus size={14} />{invite.isPending ? "Sending…" : "Send invitation"}</button></footer></form></div>}
    {notice && <div className="tm-toast" role="status">{notice}</div>}
  </main>;
}

function LessonRows({ lessons, onEdit, onPublish, onDelete, emptyText }: { lessons: TeacherLesson[]; onEdit: (lesson: TeacherLesson) => void; onPublish: (lesson: TeacherLesson) => void; onDelete: (lesson: TeacherLesson) => void; emptyText?: string }) {
  if (!lessons.length) return <div className="tm-empty"><BookOpen size={22} /><strong>{emptyText ?? "No lessons have been added yet."}</strong><p>Build a video, reading, resource, guided practice, or quiz for your students.</p></div>;
  return <div className="tm-table"><div className="tm-table-head"><span>LESSON</span><span>COURSE UNIT</span><span>STATUS</span><span>LAST EDITED</span><span /></div>{lessons.map(lesson => <article className="tm-row" key={lesson.id}><div className="tm-lesson-cell"><span className="tm-row-icon">{typeIcon(lesson.type)}</span><span><strong>{lesson.title}</strong><small>{lesson.type} <i /> <Clock3 size={11} /> {lesson.duration || "No duration"}</small></span></div><span className="tm-unit">{lesson.unit}</span><button className={`tm-status ${lesson.status === "Published" ? "live" : ""}`} onClick={() => onPublish(lesson)} aria-label={`${lesson.status === "Published" ? "Move to drafts" : "Publish"}: ${lesson.title}`}><i />{lesson.status}</button><time>{new Date(lesson.updated).toLocaleDateString()}</time><div className="tm-row-actions"><button aria-label={`Edit ${lesson.title}`} onClick={() => onEdit(lesson)}><Edit3 size={14} /></button><button aria-label={`Delete ${lesson.title}`} onClick={() => onDelete(lesson)}><Trash2 size={14} /></button></div></article>)}</div>;
}