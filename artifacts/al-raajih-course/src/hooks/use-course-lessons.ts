import { useAuth } from "@clerk/react";
import { useQuery } from "@tanstack/react-query";
import type { CourseLesson } from "@workspace/api-client-react";

export type SavedLesson = CourseLesson;
export function useCourseLessons(teacher = false) {
  const { getToken, userId } = useAuth();
  async function request<T = unknown>(path: string, method = "GET", body?: unknown): Promise<T> {
    const token = await getToken();
    const response = await fetch(`${import.meta.env.BASE_URL}api/${path}`, {
      method, headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      ...(body ? { body: JSON.stringify(body) } : {}),
    });
    if (!response.ok) {
      const error = await response.json().catch(() => null);
      throw new Error(error?.error || "Unable to save course changes. Please try again.");
    }
    return response.status === 204 ? null as T : response.json() as Promise<T>;
  }
  const query = useQuery<SavedLesson[]>({
    queryKey: ["course-lessons", userId, teacher],
    queryFn: () => request<SavedLesson[]>(teacher ? "teacher/lessons" : "lessons"),
    enabled: !!userId, refetchInterval: 30000, staleTime: 0,
  });
  return { ...query, request };
}