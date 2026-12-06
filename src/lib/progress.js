import { supabase } from "./supabase";

function getClient() {
  if (!supabase) {
    throw new Error("BIOVERSE database is not configured.");
  }

  return supabase;
}

export async function getUserLessonProgress(userId) {
  try {
    if (!userId) {
      throw new Error("User ID is required.");
    }

    const { data, error } = await getClient()
      .from("lesson_progress")
      .select("*")
      .eq("user_id", userId)
      .order("last_opened_at", { ascending: false });

    if (error) throw error;

    return {
      data: data || [],
      error: null,
    };
  } catch (error) {
    return {
      data: [],
      error: error.message,
    };
  }
}

export async function getUserCourseEnrolments(userId) {
  try {
    if (!userId) {
      throw new Error("User ID is required.");
    }

    const { data, error } = await getClient()
      .from("course_enrollments")
      .select("*")
      .eq("user_id", userId)
      .order("enrolled_at", { ascending: false });

    if (error) throw error;

    return {
      data: data || [],
      error: null,
    };
  } catch (error) {
    return {
      data: [],
      error: error.message,
    };
  }
}

export async function saveLessonProgress({
  userId,
  lessonId,
  courseId,
  progressPercentage = 0,
  lastPosition = 0,
  completed = false,
} = {}) {
  try {
    if (!userId || !lessonId) {
      throw new Error("User and lesson IDs are required.");
    }

    const percentage = Math.min(
      100,
      Math.max(0, Number(progressPercentage) || 0)
    );

    const progressRecord = {
      user_id: userId,
      lesson_id: lessonId,
      completed: completed || percentage >= 100,
      progress_percentage: completed
        ? 100
        : percentage,
      last_position: Math.max(0, Number(lastPosition) || 0),
      last_opened_at: new Date().toISOString(),
    };

    if (courseId) {
      progressRecord.course_id = courseId;
    }

    const client = getClient();

    const { data: existing, error: lookupError } = await client
      .from("lesson_progress")
      .select("id")
      .eq("user_id", userId)
      .eq("lesson_id", lessonId)
      .maybeSingle();

    if (lookupError) throw lookupError;

    let result;

    if (existing?.id) {
      result = await client
        .from("lesson_progress")
        .update(progressRecord)
        .eq("id", existing.id)
        .select()
        .single();
    } else {
      result = await client
        .from("lesson_progress")
        .insert(progressRecord)
        .select()
        .single();
    }

    if (result.error) throw result.error;

    return {
      data: result.data,
      error: null,
    };
  } catch (error) {
    return {
      data: null,
      error: error.message,
    };
  }
}

export async function markLessonCompleted({
  userId,
  lessonId,
  courseId,
  lastPosition = 0,
} = {}) {
  return saveLessonProgress({
    userId,
    lessonId,
    courseId,
    progressPercentage: 100,
    lastPosition,
    completed: true,
  });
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
      return {
        progress: 0,
        error: null,
      };
    }

    const { data, error } = await getClient()
      .from("lesson_progress")
      .select("completed")
      .eq("user_id", userId)
      .eq("course_id", courseId);

    if (error) throw error;

    const completedCount = (data || []).filter(
      (lesson) => lesson.completed === true
    ).length;

    return {
      progress: Math.min(
        100,
        Math.round((completedCount / totalLessons) * 100)
      ),
      error: null,
    };
  } catch (error) {
    return {
      progress: 0,
      error: error.message,
    };
  }
}