import {
  COURSE_LEVELS,
} from "../data/courseStructure.js";

import {
  getAllCourses,
  getCourseById,
  getCoursesByDiscipline,
  getDisciplineById,
  getAllDisciplines,
  getCurriculumStatistics,
  validateCurriculum,
} from "./curriculumService.js";

import {
  loadCourseContent,
  getAllLessons,
  getCourseContentStatistics,
  validateCourseContent,
} from "./contentService.js";

/* =========================================
   LEARNING ENGINE CONSTANTS
========================================= */

export const LEARNING_LEVELS = [
  COURSE_LEVELS.FOUNDATION,
  COURSE_LEVELS.FIRST_YEAR,
  COURSE_LEVELS.SECOND_YEAR,
  COURSE_LEVELS.THIRD_YEAR,
  COURSE_LEVELS.FOURTH_YEAR,
  COURSE_LEVELS.POSTGRADUATE,
  COURSE_LEVELS.RESEARCH,
];

export const LEARNING_MODES = {
  SELF_PACED: "self_paced",
  GUIDED: "guided",
  REVISION: "revision",
  PRACTICE: "practice",
};

export const LEARNING_STATUS = {
  NOT_STARTED: "not_started",
  IN_PROGRESS: "in_progress",
  COMPLETED: "completed",
};

/* =========================================
   LEARNING CATALOGUE
========================================= */

export function getLearningCatalogue() {
  return getAllCourses();
}

export function getLearningDiscipline(disciplineId) {
  return getDisciplineById(disciplineId);
}

export function getLearningCourses(disciplineId = "") {
  return disciplineId
    ? getCoursesByDiscipline(disciplineId)
    : getAllCourses();
}

export function getLearningCourse(courseId) {
  return getCourseById(courseId);
}

/* =========================================
   COURSE ACCESS
========================================= */

export function openLearningCourse(courseId) {
  const course = getCourseById(courseId);

  if (!course) {
    return null;
  }

  const content = loadCourseContent(courseId);

  if (!content) {
    return {
      course,
      content: null,
      lessons: [],
      validation: {
        valid: false,
        errors: ["Course content could not be loaded."],
      },
    };
  }

  return {
    course,
    content,
    lessons: getAllLessons(content),
    validation: validateCourseContent(content),
  };
}

export function inspectLearningCourse(courseId) {
  const result = openLearningCourse(courseId);

  if (!result) {
    return null;
  }

  return {
    course: result.course,
    disciplineId: result.course.disciplineId,
    disciplineName: result.course.disciplineName,
    level: result.course.level,
    statistics: result.content
      ? getCourseContentStatistics(result.content)
      : {
          totalModules: 0,
          totalLessons: 0,
          totalComponents: 0,
          totalResources: 0,
          totalDuration: 0,
        },
    validation: result.validation,
  };
}

/* =========================================
   LESSON SEARCH
========================================= */

export function findLearningLessons(query = "") {
  const term = String(query).trim().toLowerCase();

  if (!term) {
    return [];
  }

  const results = [];

  getAllCourses().forEach((course) => {
    const content = loadCourseContent(course.id);

    if (!content) return;

    getAllLessons(content).forEach((lesson) => {
      const searchableText = [
        lesson.title,
        lesson.description,
        lesson.type,
        lesson.moduleTitle,
        ...(lesson.objectives || []),
        ...(lesson.components || []).map((component) =>
          [
            component.title,
            component.content,
            component.description,
          ]
            .filter(Boolean)
            .join(" ")
        ),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      if (searchableText.includes(term)) {
        results.push({
          ...lesson,
          courseId: course.id,
          courseTitle: course.title,
          disciplineId: course.disciplineId,
          disciplineName: course.disciplineName,
        });
      }
    });
  });

  return results;
}

/* =========================================
   LESSON NAVIGATION
========================================= */

export function getCourseLessons(courseId) {
  const content = loadCourseContent(courseId);

  if (!content) return [];

  return getAllLessons(content);
}

export function getNextLesson(courseId, currentLessonId) {
  const lessons = getCourseLessons(courseId);

  const index = lessons.findIndex(
    (lesson) => lesson.id === currentLessonId
  );

  if (index === -1 || index >= lessons.length - 1) {
    return null;
  }

  return lessons[index + 1];
}

export function getPreviousLesson(courseId, currentLessonId) {
  const lessons = getCourseLessons(courseId);

  const index = lessons.findIndex(
    (lesson) => lesson.id === currentLessonId
  );

  if (index <= 0) return null;

  return lessons[index - 1];
}

export function getLessonPosition(courseId, lessonId) {
  const lessons = getCourseLessons(courseId);

  const index = lessons.findIndex(
    (lesson) => lesson.id === lessonId
  );

  if (index === -1) return null;

  return {
    current: index + 1,
    total: lessons.length,
    percentage: Math.round(
      ((index + 1) / lessons.length) * 100
    ),
  };
}

/* =========================================
   LEARNING SESSION HELPERS
========================================= */

export function createLearningSession({
  userId,
  courseId,
  lessonId = null,
  mode = LEARNING_MODES.SELF_PACED,
} = {}) {
  if (!userId || !courseId) {
    throw new Error("User ID and course ID are required.");
  }

  if (!getCourseById(courseId)) {
    throw new Error("The requested course does not exist.");
  }

  if (!Object.values(LEARNING_MODES).includes(mode)) {
    throw new Error("Invalid learning mode.");
  }

  if (lessonId) {
    const lessons = getCourseLessons(courseId);

    if (!lessons.some((lesson) => lesson.id === lessonId)) {
      throw new Error("The requested lesson does not exist.");
    }
  }

  return {
    id: `session-${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 8)}`,
    userId,
    courseId,
    lessonId,
    mode,
    status: LEARNING_STATUS.IN_PROGRESS,
    startedAt: new Date().toISOString(),
    completedAt: null,
    durationSeconds: 0,
  };
}

export function finishLearningSession(session) {
  if (!session?.id) {
    throw new Error("A valid learning session is required.");
  }

  return {
    ...session,
    status: LEARNING_STATUS.COMPLETED,
    completedAt: new Date().toISOString(),
    durationSeconds: calculateSessionDuration(
      session.startedAt
    ),
  };
}

export function calculateSessionDuration(
  startedAt,
  endedAt = new Date()
) {
  const start = new Date(startedAt).getTime();
  const end = new Date(endedAt).getTime();

  if (!Number.isFinite(start) || !Number.isFinite(end)) {
    return 0;
  }

  return Math.max(
    0,
    Math.floor((end - start) / 1000)
  );
}

/* =========================================
   PROGRESS SUMMARIES
========================================= */

export function calculateLearningProgress({
  totalLessons = 0,
  completedLessons = 0,
  totalCourses = 0,
  completedCourses = 0,
} = {}) {
  const safeTotalLessons = Math.max(0, Number(totalLessons) || 0);
  const safeCompletedLessons = Math.min(
    safeTotalLessons,
    Math.max(0, Number(completedLessons) || 0)
  );

  const safeTotalCourses = Math.max(0, Number(totalCourses) || 0);
  const safeCompletedCourses = Math.min(
    safeTotalCourses,
    Math.max(0, Number(completedCourses) || 0)
  );

  return {
    totalLessons: safeTotalLessons,
    completedLessons: safeCompletedLessons,
    remainingLessons:
      safeTotalLessons - safeCompletedLessons,
    lessonPercentage:
      safeTotalLessons > 0
        ? Math.round(
            (safeCompletedLessons / safeTotalLessons) * 100
          )
        : 0,

    totalCourses: safeTotalCourses,
    completedCourses: safeCompletedCourses,
    remainingCourses:
      safeTotalCourses - safeCompletedCourses,
    coursePercentage:
      safeTotalCourses > 0
        ? Math.round(
            (safeCompletedCourses / safeTotalCourses) * 100
          )
        : 0,
  };
}

export function summarizeLearningActivity(activities = []) {
  const summary = {
    totalActivities: activities.length,
    completed: 0,
    inProgress: 0,
    notStarted: 0,
    totalDurationSeconds: 0,
  };

  activities.forEach((activity) => {
    if (activity.status === LEARNING_STATUS.COMPLETED) {
      summary.completed += 1;
    } else if (
      activity.status === LEARNING_STATUS.IN_PROGRESS
    ) {
      summary.inProgress += 1;
    } else {
      summary.notStarted += 1;
    }

    summary.totalDurationSeconds +=
      Number(activity.durationSeconds) || 0;
  });

  return summary;
}

/* =========================================
   LEARNING PATHWAY PROGRESSION
========================================= */

export function evaluatePathwayProgress({
  requiredCourseIds = [],
  completedCourseIds = [],
} = {}) {
  const completed = new Set(completedCourseIds);

  const completedRequired = requiredCourseIds.filter(
    (courseId) => completed.has(courseId)
  );

  const remaining = requiredCourseIds.filter(
    (courseId) => !completed.has(courseId)
  );

  const percentage =
    requiredCourseIds.length > 0
      ? (completedRequired.length / requiredCourseIds.length) * 100
      : 0;

  return {
    totalRequired: requiredCourseIds.length,
    completedCount: completedRequired.length,
    remainingCount: remaining.length,
    completedCourseIds: completedRequired,
    remainingCourseIds: remaining,
    percentage: Math.round(percentage),
    completed: remaining.length === 0,
  };
}

/* =========================================
   LEARNING RECOMMENDATIONS
========================================= */

export function getRecommendedNextCourses({
  disciplineId,
  currentLevel,
  completedCourseIds = [],
  limit = 5,
} = {}) {
  const levelIndex = LEARNING_LEVELS.indexOf(currentLevel);

  const courses = disciplineId
    ? getCoursesByDiscipline(disciplineId)
    : getAllCourses();

  const completed = new Set(completedCourseIds);

  return courses
    .filter((course) => !completed.has(course.id))
    .filter((course) => {
      if (levelIndex === -1) return true;

      const courseLevel = LEARNING_LEVELS.indexOf(
        course.level
      );

      return (
        courseLevel === -1 ||
        courseLevel <= levelIndex + 1
      );
    })
    .slice(0, Math.max(0, limit));
}

/* =========================================
   LEARNING ENGINE STATISTICS
========================================= */

export function getLearningEngineStatistics() {
  const curriculum = getCurriculumStatistics();

  const totalLessons = getAllCourses().reduce(
    (total, course) => {
      const content = loadCourseContent(course.id);

      return total + (
        content ? getAllLessons(content).length : 0
      );
    },
    0
  );

  return {
    ...curriculum,
    totalLessons,
    totalLearningLevels: LEARNING_LEVELS.length,
    totalDisciplines: getAllDisciplines().length,
    curriculumValidation: validateCurriculum(),
  };
}

/* =========================================
   LEARNING ENGINE VALIDATION
========================================= */

export function validateLearningSession(session) {
  const errors = [];

  if (!session?.userId) {
    errors.push("User ID is required.");
  }

  if (!session?.courseId) {
    errors.push("Course ID is required.");
  } else if (!getCourseById(session.courseId)) {
    errors.push("The selected course does not exist.");
  }

  if (
    session?.mode &&
    !Object.values(LEARNING_MODES).includes(session.mode)
  ) {
    errors.push("Invalid learning mode.");
  }

  if (
    session?.status &&
    !Object.values(LEARNING_STATUS).includes(session.status)
  ) {
    errors.push("Invalid learning status.");
  }

  if (
    session?.lessonId &&
    session?.courseId &&
    !getCourseLessons(session.courseId).some(
      (lesson) => lesson.id === session.lessonId
    )
  ) {
    errors.push("The selected lesson does not exist.");
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

/* =========================================
   LEARNING ENGINE CONSTANTS
========================================= */

export const LEARNING_ENGINE_CONSTANTS = {
  LEARNING_LEVELS,
  LEARNING_MODES,
  LEARNING_STATUS,
};

/* =========================================
   DEFAULT EXPORT
========================================= */

export default {
  LEARNING_LEVELS,
  LEARNING_MODES,
  LEARNING_STATUS,

  getLearningCatalogue,
  getLearningDiscipline,
  getLearningCourses,
  getLearningCourse,
  openLearningCourse,
  findLearningLessons,
  inspectLearningCourse,
  getLearningEngineStatistics,

  getCourseLessons,
  getNextLesson,
  getPreviousLesson,
  getLessonPosition,

  createLearningSession,
  finishLearningSession,
  calculateSessionDuration,

  calculateLearningProgress,
  summarizeLearningActivity,
  evaluatePathwayProgress,
  getRecommendedNextCourses,

  validateLearningSession,
};