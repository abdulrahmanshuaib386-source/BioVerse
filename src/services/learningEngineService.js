/* =========================================
   LESSON NAVIGATION
========================================= */

export function getCourseLessons(courseId) {
  const course = getCourseById(courseId);

  if (!course) return [];

  const content = loadCourseContent(courseId);

  return content?.lessons || [];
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
  };
}

export function calculateSessionDuration(startedAt, endedAt = new Date()) {
  const start = new Date(startedAt).getTime();
  const end = new Date(endedAt).getTime();

  if (!Number.isFinite(start) || !Number.isFinite(end)) {
    return 0;
  }

  return Math.max(0, Math.floor((end - start) / 1000));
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
  const lessonPercentage =
    totalLessons > 0
      ? (completedLessons / totalLessons) * 100
      : 0;

  const coursePercentage =
    totalCourses > 0
      ? (completedCourses / totalCourses) * 100
      : 0;

  return {
    totalLessons,
    completedLessons,
    remainingLessons: Math.max(
      0,
      totalLessons - completedLessons
    ),
    lessonPercentage: Math.round(lessonPercentage),

    totalCourses,
    completedCourses,
    remainingCourses: Math.max(
      0,
      totalCourses - completedCourses
    ),
    coursePercentage: Math.round(coursePercentage),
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

      return courseLevel === -1 || courseLevel <= levelIndex + 1;
    })
    .slice(0, Math.max(0, limit));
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

  return {
    valid: errors.length === 0,
    errors,
  };
}

/* =========================================
   LEARNING ENGINE EXPORTS
========================================= */

export const LEARNING_ENGINE_CONSTANTS = {
  LEARNING_LEVELS,
  LEARNING_MODES,
  LEARNING_STATUS,
};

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
};import {
  getAllPracticals,
  getPracticalById,
  getPracticalsByDiscipline,
  getPracticalsByCategory,
  getPracticalsByLevel,
  searchPracticals,
  getPracticalStatistics,
  validatePracticals,
} from "../data/practicalContent.js";

import {
  ASSESSMENT_TYPES,
  QUESTION_TYPES,
  DIFFICULTY_LEVELS,
  createAssessment,
  generateAssessment,
  getAllQuestions,
  getQuestionById,
  getQuestionsByDiscipline,
  getQuestionsByCourse,
  getQuestionsByDifficulty,
  getQuestionsByType,
  searchQuestions,
  calculateAssessmentScore,
  validateAssessment,
} from "../data/assessmentContent.js";

export const PRACTICAL_STATUS = {
  NOT_STARTED: "not_started",
  IN_PROGRESS: "in_progress",
  COMPLETED: "completed",
};

export const ASSESSMENT_ATTEMPT_STATUS = {
  NOT_STARTED: "not_started",
  IN_PROGRESS: "in_progress",
  SUBMITTED: "submitted",
  GRADED: "graded",
};

/* PRACTICAL DISCOVERY */

export function getPracticalLibrary() {
  return getAllPracticals();
}

export function findPractical(practicalId) {
  return getPracticalById(practicalId);
}

export function browsePracticals({
  disciplineId = "",
  category = "",
  level = "",
  search = "",
} = {}) {
  let results = getAllPracticals();

  if (disciplineId) {
    results = results.filter(
      (item) =>
        item.disciplineId === disciplineId ||
        item.disciplineIds?.includes(disciplineId)
    );
  }

  if (category) {
    results = results.filter(
      (item) => item.category === category
    );
  }

  if (level) {
    results = results.filter(
      (item) =>
        item.level === level ||
        item.levels?.includes(level)
    );
  }

  if (search.trim()) {
    const matches = new Set(
      searchPracticals(search).map((item) => item.id)
    );

    results = results.filter(
      (item) => matches.has(item.id)
    );
  }

  return results;
}

export function getPracticalOverview() {
  return {
    total: getAllPracticals().length,
    statistics: getPracticalStatistics(),
    validation: validatePracticals(),
  };
}

/* PRACTICAL SESSION MANAGEMENT */

export function createPracticalSession({
  userId,
  practicalId,
} = {}) {
  if (!userId || !practicalId) {
    throw new Error(
      "User ID and practical ID are required."
    );
  }

  const practical = getPracticalById(practicalId);

  if (!practical) {
    throw new Error("Practical guide not found.");
  }

  return {
    id: `practical-session-${Date.now()}`,
    userId,
    practicalId,
    status: PRACTICAL_STATUS.IN_PROGRESS,
    startedAt: new Date().toISOString(),
    completedAt: null,
    observations: "",
    notes: "",
    reflection: "",
  };
}

export function updatePracticalSession(
  session,
  updates = {}
) {
  if (!session?.id) {
    throw new Error("A valid practical session is required.");
  }

  const allowedFields = [
    "observations",
    "notes",
    "reflection",
  ];

  const safeUpdates = {};

  allowedFields.forEach((field) => {
    if (Object.prototype.hasOwnProperty.call(updates, field)) {
      safeUpdates[field] = updates[field];
    }
  });

  return {
    ...session,
    ...safeUpdates,
    updatedAt: new Date().toISOString(),
  };
}

export function completePracticalSession(session) {
  if (!session?.id) {
    throw new Error("A valid practical session is required.");
  }

  return {
    ...session,
    status: PRACTICAL_STATUS.COMPLETED,
    completedAt: new Date().toISOString(),
  };
}

/* ASSESSMENT DISCOVERY */

export function getAssessmentLibrary() {
  return getAllQuestions();
}

export function findAssessmentQuestion(questionId) {
  return getQuestionById(questionId);
}

export function browseAssessmentQuestions({
  disciplineId = "",
  courseId = "",
  difficulty = "",
  type = "",
  search = "",
} = {}) {
  let results = getAllQuestions();

  if (disciplineId) {
    results = results.filter(
      (question) =>
        question.disciplineId === disciplineId
    );
  }

  if (courseId) {
    results = results.filter(
      (question) => question.courseId === courseId
    );
  }

  if (difficulty) {
    results = results.filter(
      (question) => question.difficulty === difficulty
    );
  }

  if (type) {
    results = results.filter(
      (question) => question.type === type
    );
  }

  if (search.trim()) {
    const matches = new Set(
      searchQuestions(search).map((question) => question.id)
    );

    results = results.filter(
      (question) => matches.has(question.id)
    );
  }

  return results;
}

/* ASSESSMENT CREATION */

export function buildPracticeAssessment(options = {}) {
  const assessment = generateAssessment({
    ...options,
    type: options.type || ASSESSMENT_TYPES.PRACTICE,
  });

  const validation = validateAssessment(assessment);

  return {
    assessment,
    validation,
  };
}

export function getAssessmentQuestions(assessmentId, assessments = []) {
  const assessment = assessments.find(
    (item) => item.id === assessmentId
  );

  return assessment?.questions || [];
}