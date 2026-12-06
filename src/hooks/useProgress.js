import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import { supabase } from "../lib/supabase";
import { useAuth } from "../context/AuthContext";

export default function useProgress() {
  const { user, isAuthenticated } = useAuth();

  const [lessonProgress, setLessonProgress] = useState([]);
  const [courseEnrolments, setCourseEnrolments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProgress = useCallback(async () => {
    if (!supabase || !user?.id || !isAuthenticated) {
      setLessonProgress([]);
      setCourseEnrolments([]);
      setError(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const [lessonsResult, coursesResult] = await Promise.all([
        supabase
          .from("lesson_progress")
          .select("*")
          .eq("user_id", user.id),

        supabase
          .from("course_enrollments")
          .select("*")
          .eq("user_id", user.id),
      ]);

      if (lessonsResult.error) {
        throw lessonsResult.error;
      }

      if (coursesResult.error) {
        throw coursesResult.error;
      }

      setLessonProgress(lessonsResult.data || []);
      setCourseEnrolments(coursesResult.data || []);
    } catch (err) {
      setError(
        err.message || "Unable to retrieve learning progress."
      );
    } finally {
      setLoading(false);
    }
  }, [user?.id, isAuthenticated]);

  useEffect(() => {
    fetchProgress();
  }, [fetchProgress]);

  const completedLessons = useMemo(
    () =>
      lessonProgress.filter(
        (lesson) => lesson.completed === true
      ).length,
    [lessonProgress]
  );

  const totalLessonsTracked = lessonProgress.length;

  const overallProgress = useMemo(() => {
    if (totalLessonsTracked === 0) return 0;

    return Math.round(
      (completedLessons / totalLessonsTracked) * 100
    );
  }, [completedLessons, totalLessonsTracked]);

  const getLessonStatus = useCallback(
    (lessonId) => {
      const lesson = lessonProgress.find(
        (item) => item.lesson_id === lessonId
      );

      return lesson?.completed ? "completed" : "not_started";
    },
    [lessonProgress]
  );

  const getLessonProgress = useCallback(
    (lessonId) => {
      const lesson = lessonProgress.find(
        (item) => item.lesson_id === lessonId
      );

      return lesson?.progress_percentage || 0;
    },
    [lessonProgress]
  );

  const getCourseEnrolment = useCallback(
    (courseId) =>
      courseEnrolments.find(
        (item) => item.course_id === courseId
      ) || null,
    [courseEnrolments]
  );

  return {
    lessonProgress,
    courseEnrolments,
    completedLessons,
    totalLessonsTracked,
    overallProgress,
    loading,
    error,
    fetchProgress,
    getLessonStatus,
    getLessonProgress,
    getCourseEnrolment,
  };
}