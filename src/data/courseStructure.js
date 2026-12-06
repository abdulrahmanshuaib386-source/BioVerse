

export const COURSE_LEVELS = {
  FOUNDATION: "foundation",
  FIRST_YEAR: "100L",
  SECOND_YEAR: "200L",
  THIRD_YEAR: "300L",
  FOURTH_YEAR: "400L",
  POSTGRADUATE: "postgraduate",
  RESEARCH: "research",
};

export const COURSE_CATEGORIES = [
  "Core Science",
  "Applied Science",
  "Laboratory Science",
  "Medical Science",
  "Environmental Science",
  "Computational Science",
  "Research Science",
];

export const COURSE_STATUS = {
  DRAFT: "draft",
  REVIEW: "under_review",
  PUBLISHED: "published",
  ARCHIVED: "archived",
};

export const LESSON_TYPES = [
  "lecture",
  "reading",
  "video",
  "practical",
  "simulation",
  "case_study",
  "calculation",
  "revision",
];

export const LESSON_COMPONENT_TYPES = [
  "text",
  "heading",
  "image",
  "video",
  "diagram",
  "equation",
  "list",
  "table",
  "callout",
  "interactive",
  "download",
];

export const STANDARD_COURSE_STRUCTURE = {
  metadata: {
    id: "",
    title: "",
    subtitle: "",
    description: "",
    disciplineId: "",
    category: "Core Science",
    level: COURSE_LEVELS.FOUNDATION,
    educationLevel: "",
    creditUnits: 0,
    durationWeeks: 0,
    estimatedHours: 0,
    language: "English",
    status: COURSE_STATUS.DRAFT,
    version: "1.0.0",
    instructor: "",
    lastUpdated: null,
  },

  introduction: {
    overview: "",
    background: "",
    importance: "",
    realWorldApplications: [],
  },

  learningObjectives: [],

  prerequisites: [],

  learningOutcomes: [],

  modules: [
    {
      id: "",
      title: "",
      description: "",
      order: 1,
      estimatedHours: 0,

      objectives: [],

      lessons: [
        {
          id: "",
          title: "",
          description: "",
          order: 1,
          type: "lecture",
          durationMinutes: 0,

          learningObjectives: [],

          content: {
            introduction: "",
            sections: [],
            summary: "",
            keyTerms: [],
            importantPoints: [],
          },

          components: [],

          learningActivities: [],

          resources: [],

          assessment: {
            enabled: false,
            type: "",
            questions: [],
          },

          completionRequirements: {
            minimumReadingProgress: 100,
            requireAssessment: false,
            requirePractical: false,
          },
        },
      ],

      practical: {
        available: false,
        practicalIds: [],
      },

      moduleAssessment: {
        available: false,
        assessmentIds: [],
      },
    },
  ],

  practicals: [],

  assessments: {
    formative: [],
    summative: [],
    examinations: [],
    revisionExercises: [],
  },

  grading: {
    courseworkPercentage: 40,
    examinationPercentage: 60,
    passMark: 50,
  },

  resources: {
    textbooks: [],
    academicPapers: [],
    websites: [],
    videos: [],
    downloadableMaterials: [],
  },

  completion: {
    requiredLessons: 0,
    requiredPracticals: 0,
    minimumAssessmentScore: 50,
    certificateEligible: true,
  },

  tags: [],
};

/**
 * Creates a new course using the standard structure.
 * Supplied values override the default values.
 */
export function createCourse(courseData = {}) {
  return {
    ...structuredClone(STANDARD_COURSE_STRUCTURE),
    ...courseData,

    metadata: {
      ...STANDARD_COURSE_STRUCTURE.metadata,
      ...(courseData.metadata || {}),
    },

    introduction: {
      ...STANDARD_COURSE_STRUCTURE.introduction,
      ...(courseData.introduction || {}),
    },

    assessments: {
      ...STANDARD_COURSE_STRUCTURE.assessments,
      ...(courseData.assessments || {}),
    },

    grading: {
      ...STANDARD_COURSE_STRUCTURE.grading,
      ...(courseData.grading || {}),
    },

    resources: {
      ...STANDARD_COURSE_STRUCTURE.resources,
      ...(courseData.resources || {}),
    },

    completion: {
      ...STANDARD_COURSE_STRUCTURE.completion,
      ...(courseData.completion || {}),
    },
  };
}

/**
 * Retrieves a course module.
 */
export function getCourseModule(course, moduleId) {
  return course?.modules?.find(
    (module) => module.id === moduleId
  ) || null;
}

/**
 * Retrieves a lesson from a course.
 */
export function getCourseLesson(course, lessonId) {
  for (const module of course?.modules || []) {
    const lesson = module.lessons?.find(
      (item) => item.id === lessonId
    );

    if (lesson) return lesson;
  }

  return null;
}

/**
 * Returns all lessons in a course.
 */
export function getAllCourseLessons(course) {
  return (course?.modules || []).flatMap(
    (module) => module.lessons || []
  );
}

/**
 * Counts modules and lessons.
 */
export function getCourseStatistics(course) {
  const lessons = getAllCourseLessons(course);

  return {
    modules: course?.modules?.length || 0,
    lessons: lessons.length,
    practicals: course?.practicals?.length || 0,
    assessments:
      (course?.assessments?.formative?.length || 0) +
      (course?.assessments?.summative?.length || 0) +
      (course?.assessments?.examinations?.length || 0),
    estimatedHours: course?.metadata?.estimatedHours || 0,
  };
}

/**
 * Checks whether a course has its essential information.
 */
export function validateCourse(course) {
  const errors = [];

  if (!course?.metadata?.id) {
    errors.push("Course ID is required.");
  }

  if (!course?.metadata?.title) {
    errors.push("Course title is required.");
  }

  if (!course?.metadata?.disciplineId) {
    errors.push("Course discipline is required.");
  }

  if (!course?.introduction?.overview) {
    errors.push("Course overview is required.");
  }

  if (!course?.learningObjectives?.length) {
    errors.push("At least one learning objective is required.");
  }

  if (!course?.modules?.length) {
    errors.push("At least one course module is required.");
  }

  for (const module of course?.modules || []) {
    if (!module.title) {
      errors.push(`Module ${module.id || "unknown"} needs a title.`);
    }

    if (!module.lessons?.length) {
      errors.push(`Module "${module.title}" needs at least one lesson.`);
    }

    for (const lesson of module.lessons || []) {
      if (!lesson.title) {
        errors.push(`A lesson in "${module.title}" needs a title.`);
      }
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

export default STANDARD_COURSE_STRUCTURE;