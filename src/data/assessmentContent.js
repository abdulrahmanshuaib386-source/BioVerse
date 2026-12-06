// src/data/assessmentContent.js

/* =========================================
   BIOVERSE ASSESSMENT CONTENT SYSTEM
   PART 1 OF 2
========================================= */

export const ASSESSMENT_TYPES = {
  QUIZ: "quiz",
  PRACTICE: "practice",
  ASSIGNMENT: "assignment",
  TEST: "test",
  EXAMINATION: "examination",
  REVISION: "revision",
  MOCK_EXAM: "mock_exam",
  SELF_ASSESSMENT: "self_assessment",
};

export const QUESTION_TYPES = {
  MULTIPLE_CHOICE: "multiple_choice",
  MULTIPLE_SELECT: "multiple_select",
  TRUE_FALSE: "true_false",
  SHORT_ANSWER: "short_answer",
  FILL_BLANK: "fill_blank",
  MATCHING: "matching",
  CALCULATION: "calculation",
  ESSAY: "essay",
  CASE_STUDY: "case_study",
  IMAGE_IDENTIFICATION: "image_identification",
};

export const DIFFICULTY_LEVELS = {
  BEGINNER: "beginner",
  EASY: "easy",
  INTERMEDIATE: "intermediate",
  ADVANCED: "advanced",
  EXPERT: "expert",
};

export const ASSESSMENT_STATUS = {
  DRAFT: "draft",
  PUBLISHED: "published",
  ARCHIVED: "archived",
};

export const GRADING_SETTINGS = {
  PASS_PERCENTAGE: 50,
  DEFAULT_DURATION_MINUTES: 30,
  DEFAULT_ATTEMPTS: 2,
  SHOW_EXPLANATIONS: true,
  RANDOMIZE_QUESTIONS: false,
  RANDOMIZE_OPTIONS: false,
};

/* =========================================
   STANDARD QUESTION STRUCTURE
========================================= */

export const STANDARD_QUESTION_STRUCTURE = {
  id: "",
  disciplineId: "",
  courseId: "",
  moduleId: "",
  lessonId: "",

  type: QUESTION_TYPES.MULTIPLE_CHOICE,

  topic: "",
  difficulty: DIFFICULTY_LEVELS.INTERMEDIATE,

  question: "",
  instructions: "",

  options: [],

  correctAnswer: null,
  acceptedAnswers: [],

  explanation: "",
  hint: "",

  marks: 1,

  imageUrl: null,
  imageDescription: "",

  calculationData: null,
  matchingPairs: [],
  caseStudy: null,

  tags: [],

  status: ASSESSMENT_STATUS.DRAFT,

  createdAt: null,
  updatedAt: null,
};

/* =========================================
   STANDARD ASSESSMENT STRUCTURE
========================================= */

export const STANDARD_ASSESSMENT_STRUCTURE = {
  id: "",
  title: "",
  description: "",

  disciplineId: "",
  courseId: "",
  moduleId: "",
  lessonId: "",

  type: ASSESSMENT_TYPES.QUIZ,

  level: "100L",

  difficulty: DIFFICULTY_LEVELS.INTERMEDIATE,

  instructions: "",

  questionIds: [],
  questions: [],

  durationMinutes: GRADING_SETTINGS.DEFAULT_DURATION_MINUTES,

  totalMarks: 0,
  passPercentage: GRADING_SETTINGS.PASS_PERCENTAGE,

  attemptsAllowed: GRADING_SETTINGS.DEFAULT_ATTEMPTS,

  randomizeQuestions: false,
  randomizeOptions: false,

  showExplanations: true,
  allowReview: true,

  status: ASSESSMENT_STATUS.DRAFT,

  createdAt: null,
  updatedAt: null,
};

/* =========================================
   QUESTION FACTORY
========================================= */

export function createQuestion(data = {}) {
  const now = new Date().toISOString();

  return {
    ...STANDARD_QUESTION_STRUCTURE,
    ...data,

    id:
      data.id ||
      `question-${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 8)}`,

    options: Array.isArray(data.options)
      ? [...data.options]
      : [],

    acceptedAnswers: Array.isArray(data.acceptedAnswers)
      ? [...data.acceptedAnswers]
      : [],

    matchingPairs: Array.isArray(data.matchingPairs)
      ? [...data.matchingPairs]
      : [],

    tags: Array.isArray(data.tags)
      ? [...data.tags]
      : [],

    createdAt: data.createdAt || now,
    updatedAt: now,
  };
}

/* =========================================
   ASSESSMENT FACTORY
========================================= */

export function createAssessment(data = {}) {
  const now = new Date().toISOString();

  const questions = Array.isArray(data.questions)
    ? data.questions
    : [];

  const totalMarks = questions.reduce(
    (total, question) => total + (Number(question.marks) || 0),
    0
  );

  return {
    ...STANDARD_ASSESSMENT_STRUCTURE,
    ...data,

    id:
      data.id ||
      `assessment-${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 8)}`,

    questions,

    questionIds: questions.map((question) => question.id),

    totalMarks: data.totalMarks ?? totalMarks,

    createdAt: data.createdAt || now,
    updatedAt: now,
  };
}

/* =========================================
   ANSWER VALIDATION
========================================= */

export function normalizeAnswer(answer) {
  if (typeof answer === "string") {
    return answer.trim().toLowerCase();
  }

  if (Array.isArray(answer)) {
    return answer
      .map((item) => normalizeAnswer(item))
      .sort();
  }

  return answer;
}

export function checkAnswer(question, userAnswer) {
  if (!question) {
    return {
      correct: false,
      message: "Question not found.",
      marksAwarded: 0,
    };
  }

  const correctAnswer = normalizeAnswer(
    question.correctAnswer
  );

  const submittedAnswer = normalizeAnswer(userAnswer);

  const correct =
    JSON.stringify(correctAnswer) ===
    JSON.stringify(submittedAnswer);

  return {
    correct,
    marksAwarded: correct
      ? Number(question.marks) || 0
      : 0,
    explanation: question.explanation || "",
  };
}

/* =========================================
   ASSESSMENT SCORING
========================================= */

export function calculateAssessmentScore(
  questions = [],
  answers = {}
) {
  let totalMarks = 0;
  let marksAwarded = 0;
  let answeredQuestions = 0;

  const results = questions.map((question) => {
    totalMarks += Number(question.marks) || 0;

    const hasAnswer = Object.prototype.hasOwnProperty.call(
      answers,
      question.id
    );

    if (hasAnswer) {
      answeredQuestions += 1;
    }

    const result = checkAnswer(
      question,
      answers[question.id]
    );

    marksAwarded += result.marksAwarded;

    return {
      questionId: question.id,
      ...result,
    };
  });

  const percentage =
    totalMarks > 0
      ? (marksAwarded / totalMarks) * 100
      : 0;

  return {
    totalMarks,
    marksAwarded,
    percentage: Number(percentage.toFixed(2)),
    answeredQuestions,
    unansweredQuestions: questions.length - answeredQuestions,
    passed: percentage >= GRADING_SETTINGS.PASS_PERCENTAGE,
    results,
  };
}/* =========================================
   STARTER QUESTION BANK
========================================= */

export const starterQuestionBank = [

  // MICROBIOLOGY

  createQuestion({
    id: "micro-q001",
    disciplineId: "microbiology",
    courseId: "microbiology-foundation",
    topic: "Introduction to Microbiology",
    type: QUESTION_TYPES.MULTIPLE_CHOICE,
    difficulty: DIFFICULTY_LEVELS.BEGINNER,
    question: "Which scientist is widely associated with the development of the germ theory of disease?",
    options: [
      "Louis Pasteur",
      "Gregor Mendel",
      "Charles Darwin",
      "Robert Hooke",
    ],
    correctAnswer: "Louis Pasteur",
    explanation:
      "Louis Pasteur's experiments and research helped establish the germ theory of disease.",
    marks: 1,
    status: ASSESSMENT_STATUS.PUBLISHED,
  }),

  createQuestion({
    id: "micro-q002",
    disciplineId: "microbiology",
    topic: "Bacterial Cell Structure",
    type: QUESTION_TYPES.TRUE_FALSE,
    difficulty: DIFFICULTY_LEVELS.BEGINNER,
    question: "Bacteria are prokaryotic organisms.",
    options: ["True", "False"],
    correctAnswer: "True",
    explanation:
      "Bacteria are prokaryotes because they lack a membrane-bound nucleus.",
    marks: 1,
    status: ASSESSMENT_STATUS.PUBLISHED,
  }),

  createQuestion({
    id: "micro-q003",
    disciplineId: "microbiology",
    topic: "Microbial Growth",
    type: QUESTION_TYPES.MULTIPLE_CHOICE,
    difficulty: DIFFICULTY_LEVELS.INTERMEDIATE,
    question: "Which phase of the bacterial growth curve is characterized by rapid cell division?",
    options: [
      "Lag phase",
      "Log phase",
      "Stationary phase",
      "Death phase",
    ],
    correctAnswer: "Log phase",
    explanation:
      "During the log or exponential phase, bacteria divide rapidly under favourable conditions.",
    marks: 2,
    status: ASSESSMENT_STATUS.PUBLISHED,
  }),

  // BIOCHEMISTRY

  createQuestion({
    id: "biochem-q001",
    disciplineId: "biochemistry",
    topic: "Biological Molecules",
    type: QUESTION_TYPES.MULTIPLE_CHOICE,
    difficulty: DIFFICULTY_LEVELS.BEGINNER,
    question: "Which of the following is the basic monomer of proteins?",
    options: [
      "Fatty acid",
      "Amino acid",
      "Nucleotide",
      "Monosaccharide",
    ],
    correctAnswer: "Amino acid",
    explanation:
      "Proteins are polymers made up of amino acid units joined by peptide bonds.",
    marks: 1,
    status: ASSESSMENT_STATUS.PUBLISHED,
  }),

  createQuestion({
    id: "biochem-q002",
    disciplineId: "biochemistry",
    topic: "Enzymes",
    type: QUESTION_TYPES.TRUE_FALSE,
    difficulty: DIFFICULTY_LEVELS.BEGINNER,
    question: "Enzymes generally increase the activation energy of biochemical reactions.",
    options: ["True", "False"],
    correctAnswer: "False",
    explanation:
      "Enzymes lower the activation energy required for a reaction to occur.",
    marks: 1,
    status: ASSESSMENT_STATUS.PUBLISHED,
  }),

  // BOTANY

  createQuestion({
    id: "botany-q001",
    disciplineId: "botany",
    topic: "Plant Biology",
    type: QUESTION_TYPES.MULTIPLE_CHOICE,
    difficulty: DIFFICULTY_LEVELS.BEGINNER,
    question: "Which organelle is primarily responsible for photosynthesis in plants?",
    options: [
      "Mitochondrion",
      "Chloroplast",
      "Ribosome",
      "Golgi apparatus",
    ],
    correctAnswer: "Chloroplast",
    explanation:
      "Chloroplasts contain chlorophyll and are the main sites of photosynthesis in plants.",
    marks: 1,
    status: ASSESSMENT_STATUS.PUBLISHED,
  }),

  // ZOOLOGY

  createQuestion({
    id: "zoology-q001",
    disciplineId: "zoology",
    topic: "Animal Classification",
    type: QUESTION_TYPES.MULTIPLE_CHOICE,
    difficulty: DIFFICULTY_LEVELS.BEGINNER,
    question: "Which feature is characteristic of mammals?",
    options: [
      "Presence of feathers",
      "Presence of mammary glands",
      "Presence of gills throughout life",
      "Absence of a backbone",
    ],
    correctAnswer: "Presence of mammary glands",
    explanation:
      "Mammary glands are a defining characteristic of mammals.",
    marks: 1,
    status: ASSESSMENT_STATUS.PUBLISHED,
  }),

  // GENETICS

  createQuestion({
    id: "genetics-q001",
    disciplineId: "genetics",
    topic: "Basic Genetics",
    type: QUESTION_TYPES.MULTIPLE_CHOICE,
    difficulty: DIFFICULTY_LEVELS.BEGINNER,
    question: "What is the basic unit of heredity?",
    options: [
      "Cell",
      "Gene",
      "Tissue",
      "Organ",
    ],
    correctAnswer: "Gene",
    explanation:
      "A gene is a sequence of DNA that contributes to inherited biological information.",
    marks: 1,
    status: ASSESSMENT_STATUS.PUBLISHED,
  }),

  // CELL BIOLOGY

  createQuestion({
    id: "cell-biology-q001",
    disciplineId: "cell-biology",
    topic: "Cell Structure",
    type: QUESTION_TYPES.MULTIPLE_CHOICE,
    difficulty: DIFFICULTY_LEVELS.BEGINNER,
    question: "Which organelle is commonly described as the main site of ATP production in eukaryotic cells?",
    options: [
      "Lysosome",
      "Mitochondrion",
      "Nucleus",
      "Ribosome",
    ],
    correctAnswer: "Mitochondrion",
    explanation:
      "Mitochondria generate much of the ATP used by eukaryotic cells through cellular respiration.",
    marks: 1,
    status: ASSESSMENT_STATUS.PUBLISHED,
  }),
];

/* =========================================
   QUESTION BANK ACCESS
========================================= */

export function getAllQuestions() {
  return [...starterQuestionBank];
}

export function getQuestionById(questionId) {
  return (
    starterQuestionBank.find(
      (question) => question.id === questionId
    ) || null
  );
}

export function getQuestionsByDiscipline(disciplineId) {
  return starterQuestionBank.filter(
    (question) => question.disciplineId === disciplineId
  );
}

export function getQuestionsByCourse(courseId) {
  return starterQuestionBank.filter(
    (question) => question.courseId === courseId
  );
}

export function getQuestionsByTopic(topic) {
  const normalizedTopic = topic.toLowerCase();

  return starterQuestionBank.filter(
    (question) =>
      question.topic.toLowerCase() === normalizedTopic
  );
}

export function getQuestionsByDifficulty(difficulty) {
  return starterQuestionBank.filter(
    (question) => question.difficulty === difficulty
  );
}

export function getQuestionsByType(type) {
  return starterQuestionBank.filter(
    (question) => question.type === type
  );
}

export function searchQuestions(searchTerm) {
  const term = searchTerm.trim().toLowerCase();

  if (!term) return [];

  return starterQuestionBank.filter((question) => {
    const searchableText = [
      question.question,
      question.topic,
      question.disciplineId,
      question.explanation,
      ...question.tags,
    ]
      .join(" ")
      .toLowerCase();

    return searchableText.includes(term);
  });
}

/* =========================================
   ASSESSMENT GENERATION
========================================= */

export function generateAssessment({
  title = "Practice Assessment",
  description = "",
  disciplineId = "",
  courseId = "",
  topic = "",
  difficulty = "",
  questionType = "",
  questionCount = 10,
  type = ASSESSMENT_TYPES.PRACTICE,
  durationMinutes = 30,
} = {}) {
  let questions = [...starterQuestionBank];

  if (disciplineId) {
    questions = questions.filter(
      (question) => question.disciplineId === disciplineId
    );
  }

  if (courseId) {
    questions = questions.filter(
      (question) => question.courseId === courseId
    );
  }

  if (topic) {
    questions = questions.filter(
      (question) =>
        question.topic.toLowerCase() === topic.toLowerCase()
    );
  }

  if (difficulty) {
    questions = questions.filter(
      (question) => question.difficulty === difficulty
    );
  }

  if (questionType) {
    questions = questions.filter(
      (question) => question.type === questionType
    );
  }

  const selectedQuestions = questions
    .sort(() => Math.random() - 0.5)
    .slice(0, Math.max(0, questionCount));

  return createAssessment({
    title,
    description,
    disciplineId,
    courseId,
    type,
    durationMinutes,
    questions: selectedQuestions,
    status: ASSESSMENT_STATUS.PUBLISHED,
  });
}

/* =========================================
   ASSESSMENT STATISTICS
========================================= */

export function getAssessmentStatistics() {
  const questions = starterQuestionBank;

  const byDiscipline = {};
  const byDifficulty = {};
  const byType = {};

  questions.forEach((question) => {
    byDiscipline[question.disciplineId] =
      (byDiscipline[question.disciplineId] || 0) + 1;

    byDifficulty[question.difficulty] =
      (byDifficulty[question.difficulty] || 0) + 1;

    byType[question.type] =
      (byType[question.type] || 0) + 1;
  });

  return {
    totalQuestions: questions.length,
    totalDisciplines: Object.keys(byDiscipline).length,
    byDiscipline,
    byDifficulty,
    byType,
  };
}

/* =========================================
   VALIDATION
========================================= */

export function validateQuestion(question) {
  const errors = [];

  if (!question.id) errors.push("Question ID is required.");
  if (!question.question) errors.push("Question text is required.");
  if (!question.type) errors.push("Question type is required.");

  if (
    question.type === QUESTION_TYPES.MULTIPLE_CHOICE &&
    (!Array.isArray(question.options) || question.options.length < 2)
  ) {
    errors.push("Multiple-choice questions need at least two options.");
  }

  if (
    question.type === QUESTION_TYPES.MULTIPLE_CHOICE &&
    question.correctAnswer == null
  ) {
    errors.push("A correct answer is required.");
  }

  if (
    question.type === QUESTION_TYPES.MULTIPLE_SELECT &&
    !Array.isArray(question.correctAnswer)
  ) {
    errors.push("Multiple-select questions need an array of correct answers.");
  }

  if (Number(question.marks) <= 0) {
    errors.push("Question marks must be greater than zero.");
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

export function validateAssessment(assessment) {
  const errors = [];

  if (!assessment.title) {
    errors.push("Assessment title is required.");
  }

  if (!Array.isArray(assessment.questions) || !assessment.questions.length) {
    errors.push("At least one question is required.");
  }

  (assessment.questions || []).forEach((question, index) => {
    const result = validateQuestion(question);

    result.errors.forEach((error) => {
      errors.push(`Question ${index + 1}: ${error}`);
    });
  });

  return {
    valid: errors.length === 0,
    errors,
  };
}

/* =========================================
   EXPORTS
========================================= */

export const ASSESSMENT_CONSTANTS = {
  ASSESSMENT_TYPES,
  QUESTION_TYPES,
  DIFFICULTY_LEVELS,
  ASSESSMENT_STATUS,
  GRADING_SETTINGS,
};

export default {
  ASSESSMENT_TYPES,
  QUESTION_TYPES,
  DIFFICULTY_LEVELS,
  ASSESSMENT_STATUS,
  GRADING_SETTINGS,
  createQuestion,
  createAssessment,
  checkAnswer,
  calculateAssessmentScore,
  getAllQuestions,
  getQuestionById,
  getQuestionsByDiscipline,
  getQuestionsByCourse,
  getQuestionsByTopic,
  getQuestionsByDifficulty,
  getQuestionsByType,
  searchQuestions,
  generateAssessment,
  getAssessmentStatistics,
  validateQuestion,
  validateAssessment,
};