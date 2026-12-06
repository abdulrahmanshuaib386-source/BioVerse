// src/services/curriculumService.js

import { createCourse } from "../data/courseStructure.js";

import { coreDisciplines } from "../data/lifeSciencesCore.js";
import { appliedDisciplines } from "../data/lifeSciencesApplied.js";
import { environmentDisciplines } from "../data/lifeSciencesEnvironment.js";
import { specialisedDisciplines } from "../data/lifeSciencesSpecialised.js";

// --------------------------------------------------
// 1. CENTRAL DISCIPLINE COLLECTION
// --------------------------------------------------

export const ALL_DISCIPLINES = [
  ...coreDisciplines,
  ...appliedDisciplines,
  ...environmentDisciplines,
  ...specialisedDisciplines
];

export const TOTAL_DISCIPLINES = ALL_DISCIPLINES.length;

// --------------------------------------------------
// 2. DISCIPLINE ACCESS
// --------------------------------------------------

export function getAllDisciplines() {
  return ALL_DISCIPLINES;
}

export function getDisciplineById(id) {
  return ALL_DISCIPLINES.find(
    (discipline) => discipline.id === id
  ) || null;
}

export function getDisciplinesByCategory(category) {
  return ALL_DISCIPLINES.filter(
    (discipline) => discipline.category === category
  );
}

export function searchDisciplines(query) {
  const term = query?.trim().toLowerCase();

  if (!term) return ALL_DISCIPLINES;

  return ALL_DISCIPLINES.filter((discipline) =>
    [
      discipline.name,
      discipline.description,
      discipline.category
    ]
      .filter(Boolean)
      .some((value) => value.toLowerCase().includes(term))
  );
}

// --------------------------------------------------
// 3. COURSE ACCESS
// --------------------------------------------------

export function getCoursesByDiscipline(disciplineId) {
  return getDisciplineById(disciplineId)?.courses || [];
}

export function getCourseById(courseId) {
  for (const discipline of ALL_DISCIPLINES) {
    const course = discipline.courses.find(
      (item) => item.id === courseId
    );

    if (course) {
      return {
        ...course,
        disciplineId: discipline.id,
        disciplineName: discipline.name,
        category: discipline.category
      };
    }
  }

  return null;
}

export function getCoursesByLevel(level) {
  return ALL_DISCIPLINES.flatMap((discipline) =>
    discipline.courses
      .filter((course) => course.level === level)
      .map((course) => ({
        ...course,
        disciplineId: discipline.id,
        disciplineName: discipline.name
      }))
  );
}

export function getAllCourses() {
  return ALL_DISCIPLINES.flatMap((discipline) =>
    discipline.courses.map((course) => ({
      ...course,
      disciplineId: discipline.id,
      disciplineName: discipline.name,
      category: discipline.category
    }))
  );
}

// --------------------------------------------------
// 4. COURSE SEARCH
// --------------------------------------------------

export function searchCourses(query) {
  const term = query?.trim().toLowerCase();

  if (!term) return getAllCourses();

  return getAllCourses().filter((course) =>
    [
      course.title,
      course.description,
      course.level,
      course.disciplineName,
      ...(course.topics || [])
    ]
      .filter(Boolean)
      .some((value) => value.toLowerCase().includes(term))
  );
}

// --------------------------------------------------
// 5. COURSE BUILDER
// --------------------------------------------------

export function buildCourse(courseId) {
  const course = getCourseById(courseId);

  if (!course) return null;

  return createCourse({
    id: course.id,
    title: course.title,
    description:
      course.description ||
      `${course.title} in ${course.disciplineName}.`,
    disciplineId: course.disciplineId,
    disciplineName: course.disciplineName,
    category: course.category,
    level: course.level,

    modules: (course.topics || []).map((topic, index) => ({
      id: `${course.id}-module-${index + 1}`,
      title: topic,
      description: `Study ${topic.toLowerCase()} in ${course.disciplineName}.`,
      order: index + 1,
      lessons: []
    }))
  });
}

// --------------------------------------------------
// 6. CURRICULUM STATISTICS
// --------------------------------------------------

export function getCurriculumStatistics() {
  const courses = getAllCourses();

  const levels = [
    "foundation",
    "100L",
    "200L",
    "300L",
    "400L",
    "postgraduate",
    "research"
  ];

  return {
    totalDisciplines: ALL_DISCIPLINES.length,
    totalCourses: courses.length,
    totalTopics: courses.reduce(
      (total, course) => total + (course.topics?.length || 0),
      0
    ),

    totalCategories: [
      ...new Set(ALL_DISCIPLINES.map((item) => item.category))
    ].length,

    disciplinesByCategory: Object.fromEntries(
      [...new Set(ALL_DISCIPLINES.map((item) => item.category))]
        .map((category) => [
          category,
          getDisciplinesByCategory(category).length
        ])
    ),

    coursesByLevel: Object.fromEntries(
      levels.map((level) => [
        level,
        courses.filter((course) => course.level === level).length
      ])
    )
  };
}

// --------------------------------------------------
// 7. CURRICULUM VALIDATION
// --------------------------------------------------

export function validateCurriculum() {
  const errors = [];
  const disciplineIds = new Set();
  const courseIds = new Set();

  for (const discipline of ALL_DISCIPLINES) {
    if (!discipline.id || !discipline.name) {
      errors.push("A discipline is missing its ID or name.");
      continue;
    }

    if (disciplineIds.has(discipline.id)) {
      errors.push(`Duplicate discipline ID: ${discipline.id}`);
    }

    disciplineIds.add(discipline.id);

    if (!Array.isArray(discipline.courses)) {
      errors.push(
        `${discipline.name} does not have a valid courses array.`
      );
      continue;
    }

    for (const course of discipline.courses) {
      if (!course.id || !course.title || !course.level) {
        errors.push(
          `${discipline.name} contains a course with missing information.`
        );
        continue;
      }

      if (courseIds.has(course.id)) {
        errors.push(`Duplicate course ID: ${course.id}`);
      }

      courseIds.add(course.id);

      if (!Array.isArray(course.topics) || course.topics.length === 0) {
        errors.push(`${course.title} has no curriculum topics.`);
      }
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    totalDisciplines: disciplineIds.size,
    totalCourses: courseIds.size
  };
}

// --------------------------------------------------
// 8. DEFAULT EXPORT
// --------------------------------------------------

export default {
  ALL_DISCIPLINES,
  TOTAL_DISCIPLINES,
  getAllDisciplines,
  getDisciplineById,
  getDisciplinesByCategory,
  searchDisciplines,
  getCoursesByDiscipline,
  getCourseById,
  getCoursesByLevel,
  getAllCourses,
  searchCourses,
  buildCourse,
  getCurriculumStatistics,
  validateCurriculum
};