import { useState } from "react";
import StudentDashboard, {
  type StudentDashboardPage,
} from "../../../../../al-raajih-course/src/components/course-platform/StudentDashboard";
import "./_group.css";

const noOp = () => undefined;
const previewCourseId = "tuhfatul-atfaal" as never;
const emptyImage =
  "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";

export default function MobileDashboard() {
  const [activePage, setActivePage] = useState<StudentDashboardPage>("study");
  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
    <StudentDashboard
      activePage={activePage}
      onPageChange={setActivePage}
      lessons={[]}
      completed={[]}
      completedCount={0}
      progress={0}
      units={[]}
      nextStudyLesson={null}
      filteredLessons={[]}
      search=""
      onSearchChange={noOp}
      onOpenLesson={noOp}
      onOpenPrivateNotes={noOp}
      onSignOut={noOp}
      settingsOpen={settingsOpen}
      onSettingsToggle={() => setSettingsOpen((open) => !open)}
      liveSessions={[]}
      liveSessionsLoading={false}
      liveSessionsError={null}
      onRetryLiveSessions={noOp}
      courseId={previewCourseId}
      courseTitle="Tuhfatul Atfaal"
      courseDescription="A guided study of Tuhfatul Atfaal."
      instructorName="Ustadh Ibrahim"
      courseArt={emptyImage}
      courseMark="تُحْفَةُ الأَطْفَال"
    />
  );
}
