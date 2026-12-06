import { supabase } from "./supabase";

function getClient() {
  if (!supabase) {
    throw new Error("BIOVERSE database is not configured.");
  }

  return supabase;
}

export async function getUserLessonProgress(userId) {
  try {
    if (!userId) throw new Error("User ID is required.");

    const { data, error } = await getClient()
      .from("lesson_progress")
      .select("*")
      .eq("user_id", userId)
      .order("updated_at", { ascending: false });

    if (error) throw error;

    return { data: data || [], error: null };
  } catch (error) {
    return { data: [], error: error.message };
  }
}

export async function getUserCourseEnrolments(userId) {
  try {
    if (!userId) throw new Error("User ID is required.");

    const { data, error } = await getClient()
      .from("course_enrolments")
      .select("*")
      .eq("user_id", userId);

    if (error) throw error;

    return { data: data || [], error: null };
  } catch (error) {
    return { data: [], error: error.message };
  }
}

export async function markLessonCompleted({
  userId,
  lessonId,
  courseId,
}) {
  try {
    if (!userId || !lessonId) {
      throw new Error("User and lesson IDs are required.");
    }

    const progressRecord = {
      user_id: userId,
      lesson_id: lessonId,
      is_completed: true,
      completed_at: new Date().toISOString(),
    };

    if (courseId) {
      progressRecord.course_id = courseId;
    }

    const { data, error } = await getClient()
      .from("lesson_progress")
      .upsert(progressRecord, {
        onConflict: "user_id,lesson_id",
      })
      .select()
      .single();

    if (error) throw error;

    return { data, error: null };
  } catch (error) {
    return { data: null, error: error.message };
  }
}

export async function calculateCourseProgress(
  userId,
  courseId,
  totalLessons
) {
  try {
    if (!userId || !courseId) {
      throw new Error("User and course IDs are required.");
    }

    if (!totalLessons || totalLessons < 1) {
      return { progress: 0, error: null };
    }

    const { count, error } = await getClient()
      .from("lesson_progress")
      .select("id", { count: "exact", head: true })
      .eq("user_id", userId)
      .eq("course_id", courseId)
      .eq("is_completed", true);

    if (error) throw error;

    const progress = Math.min(
      100,
      Math.round(((count || 0) / totalLessons) * 100)
    );

    return { progress, error: null };
  } catch (error) {
    return { progress: 0, error: error.message };
  }
}