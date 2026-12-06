import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { supabase } from "../lib/supabase";
import { useAuth } from "./AuthContext";

const LearningContext = createContext(null);

export function LearningProvider({ children }) {
  const { user, isAuthenticated } = useAuth();

  const [enrolments, setEnrolments] = useState([]);
  const [lessonProgress, setLessonProgress] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchLearningData = useCallback(async () => {
    if (!supabase || !user?.id || !isAuthenticated) {
      setEnrolments([]);
      setLessonProgress([]);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const [enrolmentResult, progressResult] = await Promise.all([
        supabase
          .from("course_enrolments")
          .select("*")
          .eq("user_id", user.id),

        supabase
          .from("lesson_progress")
          .select("*")
          .eq("user_id", user.id),
      ]);

      if (enrolmentResult.error) {
        throw enrolmentResult.error;
      }

      if (progressResult.error) {
        throw progressResult.error;
      }

      setEnrolments(enrolmentResult.data || []);
      setLessonProgress(progressResult.data || []);
    } catch (err) {
      setError(err.message || "Unable to load learning progress.");
    } finally {
      setLoading(false);
    }
  }, [user?.id, isAuthenticated]);

  useEffect(() => {
    fetchLearningData();
  }, [fetchLearningData]);

  const completedLessons = useMemo(
    () =>
      lessonProgress.filter(
        (item) => item.is_completed === true
      ),
    [lessonProgress]
  );

  const stats = useMemo(
    () => ({
      enrolledCourses: enrolments.length,
      completedLessons: completedLessons.length,
      totalTrackedLessons: lessonProgress.length,
    }),
    [enrolments, completedLessons, lessonProgress]
  );

  const getCourseProgress = useCallback(
    (courseId, courseLessonCount) => {
      if (!courseId || !courseLessonCount) return 0;

      const courseEnrolment = enrolments.find(
        (item) => item.course_id === courseId
      );

      const completedForCourse = lessonProgress.filter(
        (item) =>
          item.course_id === courseId &&
          item.is_completed === true
      ).length;

      const completedCount =
        courseEnrolment?.completed_lessons ??
        completedForCourse;

      return Math.min(
        100,
        Math.round((completedCount / courseLessonCount) * 100)
      );
    },
    [enrolments, lessonProgress]
  );

  const isLessonCompleted = useCallback(
    (lessonId) =>
      lessonProgress.some(
        (item) =>
          item.lesson_id === lessonId &&
          item.is_completed === true
      ),
    [lessonProgress]
  );

  const value = {
    enrolments,
    lessonProgress,
    completedLessons,
    stats,
    loading,
    error,
    fetchLearningData,
    getCourseProgress,
    isLessonCompleted,
  };

  return (
    <LearningContext.Provider value={value}>
      {children}
    </LearningContext.Provider>
  );
}

export function useLearning() {
  const context = useContext(LearningContext);

  if (!context) {
    throw new Error(
      "useLearning must be used inside LearningProvider"
    );
  }

  return context;
}