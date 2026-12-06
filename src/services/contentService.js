// src/services/contentService.js

import {
  LESSON_TYPES,
  LESSON_COMPONENT_TYPES
} from "../data/courseStructure.js";

import {
  getCourseById,
  buildCourse
} from "./curriculumService.js";

// --------------------------------------------------
// 1. CONTENT TYPES
// --------------------------------------------------

export const CONTENT_TYPES = {
  TEXT: "text",
  HEADING: "heading",
  IMAGE: "image",
  VIDEO: "video",
  AUDIO: "audio",
  FILE: "file",
  CALLOUT: "callout",
  FORMULA: "formula",
  TABLE: "table",
  CODE: "code",
  QUESTION: "question",
  EMBED: "embed"
};

// --------------------------------------------------
// 2. NORMALISE CONTENT COMPONENTS
// --------------------------------------------------

export function createContentComponent({
  id,
  type = CONTENT_TYPES.TEXT,
  title = "",
  content = "",
  description = "",
  url = "",
  caption = "",
  order = 1,
  metadata = {}
}) {
  return {
    id: id || `component-${Date.now()}-${order}`,
    type,
    title,
    content,
    description,
    url,
    caption,
    order,
    metadata
  };
}

// --------------------------------------------------
// 3. NORMALISE LESSONS
// --------------------------------------------------

export function createLesson({
  id,
  title,
  description = "",
  type = "lecture",
  duration = 0,
  objectives = [],
  components = [],
  resources = [],
  order = 1,
  isPreview = false
}) {
  return {
    id: id || `lesson-${Date.now()}`,
    title: title || "Untitled Lesson",
    description,
    type,
    duration,
    objectives,
    components: components.map((component, index) =>
      createContentComponent({
        ...component,
        order: component.order || index + 1
      })
    ),
    resources,
    order,
    isPreview,
    status: "published"
  };
}

// --------------------------------------------------
// 4. NORMALISE MODULES
// --------------------------------------------------

export function createModule({
  id,
  title,
  description = "",
  lessons = [],
  order = 1,
  learningObjectives = []
}) {
  return {
    id: id || `module-${Date.now()}`,
    title: title || "Untitled Module",
    description,
    order,
    learningObjectives,
    lessons: lessons.map((lesson, index) =>
      createLesson({
        ...lesson,
        order: lesson.order || index + 1
      })
    )
  };
}

// --------------------------------------------------
// 5. COURSE MODULE ACCESS
// --------------------------------------------------

export function getCourseModules(course) {
  if (!course || !Array.isArray(course.modules)) return [];

  return [...course.modules].sort(
    (a, b) => (a.order || 0) - (b.order || 0)
  );
}

export function getModuleById(course, moduleId) {
  return getCourseModules(course).find(
    (module) => module.id === moduleId
  ) || null;
}

export function getModuleLessons(course, moduleId) {
  return getModuleById(course, moduleId)?.lessons || [];
}

// --------------------------------------------------
// 6. LESSON ACCESS
// --------------------------------------------------

export function getLessonById(course, lessonId) {
  for (const module of getCourseModules(course)) {
    const lesson = (module.lessons || []).find(
      (item) => item.id === lessonId
    );

    if (lesson) {
      return {
        ...lesson,
        moduleId: module.id,
        moduleTitle: module.title
      };
    }
  }

  return null;
}

export function getAllLessons(course) {
  return getCourseModules(course).flatMap((module) =>
    (module.lessons || []).map((lesson) => ({
      ...lesson,
      moduleId: module.id,
      moduleTitle: module.title
    }))
  );
}

// --------------------------------------------------
// 7. LESSON CONTENT ACCESS
// --------------------------------------------------

export function getLessonComponents(course, lessonId) {
  const lesson = getLessonById(course, lessonId);

  if (!lesson || !Array.isArray(lesson.components)) return [];

  return [...lesson.components].sort(
    (a, b) => (a.order || 0) - (b.order || 0)
  );
}

export function getComponentsByType(course, lessonId, type) {
  return getLessonComponents(course, lessonId).filter(
    (component) => component.type === type
  );
}

export function getLessonResources(course, lessonId) {
  return getLessonById(course, lessonId)?.resources || [];
}

// --------------------------------------------------
// 8. COURSE SEARCH
// --------------------------------------------------

export function searchLessons(course, query) {
  const term = query?.trim().toLowerCase();

  if (!term) return getAllLessons(course);

  return getAllLessons(course).filter((lesson) => {
    const searchableContent = [
      lesson.title,
      lesson.description,
      lesson.type,
      ...(lesson.objectives || []),
      ...(lesson.components || []).map(
        (component) =>
          `${component.title} ${component.content} ${component.description}`
      )
    ];

    return searchableContent
      .filter(Boolean)
      .some((value) => String(value).toLowerCase().includes(term));
  });
}

// --------------------------------------------------
// 9. CONTENT STATISTICS
// --------------------------------------------------

export function getCourseContentStatistics(course) {
  const modules = getCourseModules(course);
  const lessons = getAllLessons(course);

  const components = lessons.flatMap(
    (lesson) => lesson.components || []
  );

  return {
    totalModules: modules.length,
    totalLessons: lessons.length,
    totalComponents: components.length,
    totalResources: lessons.reduce(
      (total, lesson) => total + (lesson.resources?.length || 0),
      0
    ),
    totalDuration: lessons.reduce(
      (total, lesson) => total + (Number(lesson.duration) || 0),
      0
    ),
    lessonsByType: Object.fromEntries(
      [...new Set(lessons.map((lesson) => lesson.type))]
        .map((type) => [
          type,
          lessons.filter((lesson) => lesson.type === type).length
        ])
    ),
    componentsByType: Object.fromEntries(
      [...new Set(components.map((component) => component.type))]
        .map((type) => [
          type,
          components.filter((component) => component.type === type).length
        ])
    )
  };
}

// --------------------------------------------------
// 10. CONTENT VALIDATION
// --------------------------------------------------

export function validateCourseContent(course) {
  const errors = [];

  if (!course) {
    return {
      valid: false,
      errors: ["Course does not exist."]
    };
  }

  if (!course.id) errors.push("Course is missing an ID.");
  if (!course.title) errors.push("Course is missing a title.");

  const modules = getCourseModules(course);
  const moduleIds = new Set();
  const lessonIds = new Set();

  modules.forEach((module) => {
    if (!module.id) {
      errors.push("A module is missing an ID.");
    } else if (moduleIds.has(module.id)) {
      errors.push(`Duplicate module ID: ${module.id}`);
    } else {
      moduleIds.add(module.id);
    }

    if (!module.title) {
      errors.push(`Module ${module.id || "unknown"} has no title.`);
    }

    (module.lessons || []).forEach((lesson) => {
      if (!lesson.id) {
        errors.push(`A lesson in ${module.title} is missing an ID.`);
      } else if (lessonIds.has(lesson.id)) {
        errors.push(`Duplicate lesson ID: ${lesson.id}`);
      } else {
        lessonIds.add(lesson.id);
      }

      if (!lesson.title) {
        errors.push(`A lesson in ${module.title} has no title.`);
      }

      if (!Array.isArray(lesson.components)) {
        errors.push(`${lesson.title} has an invalid components list.`);
      }
    });
  });

  return {
    valid: errors.length === 0,
    errors,
    totalModules: modules.length,
    totalLessons: lessonIds.size
  };
}

// --------------------------------------------------
// 11. CURRICULUM COURSE CONTENT LOADER
// --------------------------------------------------

export function loadCourseContent(courseId) {
  const courseOutline = getCourseById(courseId);

  if (!courseOutline) return null;

  const course = buildCourse(courseId);

  if (!course) return null;

  return {
    ...course,
    contentStatistics: getCourseContentStatistics(course),
    validation: validateCourseContent(course)
  };
}

// --------------------------------------------------
// 12. CONSTANTS ACCESS
// --------------------------------------------------

export const CONTENT_CONSTANTS = {
  contentTypes: CONTENT_TYPES,
  lessonTypes: LESSON_TYPES,
  lessonComponentTypes: LESSON_COMPONENT_TYPES
};

// --------------------------------------------------
// 13. DEFAULT EXPORT
// --------------------------------------------------

export default {
  CONTENT_TYPES,
  CONTENT_CONSTANTS,
  createContentComponent,
  createLesson,
  createModule,
  getCourseModules,
  getModuleById,
  getModuleLessons,
  getLessonById,
  getAllLessons,
  getLessonComponents,
  getComponentsByType,
  getLessonResources,
  searchLessons,
  getCourseContentStatistics,
  validateCourseContent,
  loadCourseContent
};