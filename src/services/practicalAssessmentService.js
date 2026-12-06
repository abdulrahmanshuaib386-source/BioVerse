/* =========================================
   ASSESSMENT ATTEMPT MANAGEMENT
========================================= */

export function createAssessmentAttempt({
  userId,
  assessment,
} = {}) {
  if (!userId || !assessment?.id) {
    throw new Error(
      "User ID and assessment are required."
    );
  }

  return {
    id: `attempt-${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 8)}`,
    userId,
    assessmentId: assessment.id,
    answers: {},
    status: ASSESSMENT_ATTEMPT_STATUS.IN_PROGRESS,
    startedAt: new Date().toISOString(),
    submittedAt: null,
    score: null,
  };
}

export function saveAttemptAnswer(
  attempt,
  questionId,
  answer
) {
  if (
    !attempt?.id ||
    !questionId ||
    attempt.status !== ASSESSMENT_ATTEMPT_STATUS.IN_PROGRESS
  ) {
    throw new Error("Invalid or inactive assessment attempt.");
  }

  return {
    ...attempt,
    answers: {
      ...attempt.answers,
      [questionId]: answer,
    },
    updatedAt: new Date().toISOString(),
  };
}

export function submitAssessmentAttempt(
  attempt,
  questions = []
) {
  if (!attempt?.id) {
    throw new Error("A valid assessment attempt is required.");
  }

  if (
    attempt.status !== ASSESSMENT_ATTEMPT_STATUS.IN_PROGRESS
  ) {
    throw new Error("This assessment attempt is no longer active.");
  }

  const result = calculateAssessmentScore(
    questions,
    attempt.answers
  );

  return {
    ...attempt,
    status: ASSESSMENT_ATTEMPT_STATUS.SUBMITTED,
    submittedAt: new Date().toISOString(),
    score: result,
  };
}

/* =========================================
   REVISION SUPPORT
========================================= */

export function createRevisionSet({
  disciplineId = "",
  courseId = "",
  difficulty = "",
  questionCount = 10,
} = {}) {
  let questions = getAllQuestions();

  if (disciplineId) {
    questions = getQuestionsByDiscipline(disciplineId);
  }

  if (courseId) {
    questions = questions.filter(
      (question) => question.courseId === courseId
    );
  }

  if (difficulty) {
    questions = questions.filter(
      (question) => question.difficulty === difficulty
    );
  }

  const selected = questions
    .slice()
    .sort(() => Math.random() - 0.5)
    .slice(0, Math.max(0, questionCount));

  return {
    id: `revision-${Date.now()}`,
    disciplineId,
    courseId,
    questions: selected,
    questionCount: selected.length,
    createdAt: new Date().toISOString(),
  };
}

/* =========================================
   LEARNING ENGINE SUMMARY
========================================= */

export function getPracticalAndAssessmentSummary() {
  return {
    practicals: getPracticalOverview(),
    assessmentQuestions: getAllQuestions().length,
    questionTypes: Object.values(QUESTION_TYPES),
    difficultyLevels: Object.values(DIFFICULTY_LEVELS),
  };
}

/* =========================================
   EXPORTS
========================================= */

export const PRACTICAL_ASSESSMENT_CONSTANTS = {
  PRACTICAL_STATUS,
  ASSESSMENT_ATTEMPT_STATUS,
  ASSESSMENT_TYPES,
  QUESTION_TYPES,
  DIFFICULTY_LEVELS,
};

export default {
  PRACTICAL_STATUS,
  ASSESSMENT_ATTEMPT_STATUS,

  getPracticalLibrary,
  findPractical,
  browsePracticals,
  getPracticalOverview,
  createPracticalSession,
  updatePracticalSession,
  completePracticalSession,

  getAssessmentLibrary,
  findAssessmentQuestion,
  browseAssessmentQuestions,
  buildPracticeAssessment,
  getAssessmentQuestions,

  createAssessmentAttempt,
  saveAttemptAnswer,
  submitAssessmentAttempt,
  createRevisionSet,
  getPracticalAndAssessmentSummary,
};export const SCIENTIFIC_TOOL_CATEGORIES = {
  CHEMISTRY: "chemistry",
  BIOLOGY: "biology",
  MICROBIOLOGY: "microbiology",
  GENETICS: "genetics",
  PHYSICS: "physics",
  GENERAL: "general",
};

export const SCIENTIFIC_TOOL_STATUS = {
  ACTIVE: "active",
  COMING_SOON: "coming-soon",
  DISABLED: "disabled",
};

export const SCIENTIFIC_TOOLS = [
  {
    id: "molarity",
    name: "Molarity Calculator",
    category: SCIENTIFIC_TOOL_CATEGORIES.CHEMISTRY,
    description: "Calculate solution concentration in mol/L.",
    formula: "M = n / V",
    inputs: ["moles", "volume"],
    unit: "mol/L",
  },
  {
    id: "dilution",
    name: "Dilution Calculator",
    category: SCIENTIFIC_TOOL_CATEGORIES.CHEMISTRY,
    description: "Calculate concentrations and volumes during dilution.",
    formula: "C₁V₁ = C₂V₂",
    inputs: ["initialConcentration", "initialVolume", "finalConcentration"],
    unit: "mL",
  },
  {
    id: "concentration",
    name: "Mass Concentration Calculator",
    category: SCIENTIFIC_TOOL_CATEGORIES.CHEMISTRY,
    description: "Calculate mass concentration of a solution.",
    formula: "Concentration = Mass / Volume",
    inputs: ["mass", "volume"],
    unit: "g/L",
  },
  {
    id: "percentage",
    name: "Percentage Calculator",
    category: SCIENTIFIC_TOOL_CATEGORIES.GENERAL,
    description: "Calculate percentage composition.",
    formula: "Percentage = (Part / Whole) × 100",
    inputs: ["part", "whole"],
    unit: "%",
  },
  {
    id: "ph",
    name: "pH Calculator",
    category: SCIENTIFIC_TOOL_CATEGORIES.CHEMISTRY,
    description: "Calculate pH from hydrogen ion concentration.",
    formula: "pH = -log₁₀[H⁺]",
    inputs: ["hydrogenIonConcentration"],
    unit: "pH",
  },
  {
    id: "serial-dilution",
    name: "Serial Dilution Calculator",
    category: SCIENTIFIC_TOOL_CATEGORIES.MICROBIOLOGY,
    description: "Calculate dilution factors across multiple steps.",
    formula: "Final dilution = Product of individual dilution factors",
    inputs: ["dilutionFactor", "numberOfSteps"],
    unit: "fold",
  },
  {
    id: "magnification",
    name: "Microscope Magnification",
    category: SCIENTIFIC_TOOL_CATEGORIES.BIOLOGY,
    description: "Calculate total microscope magnification.",
    formula: "Total magnification = Eyepiece × Objective",
    inputs: ["eyepiece", "objective"],
    unit: "×",
  },
  {
    id: "hardy-weinberg",
    name: "Hardy-Weinberg Calculator",
    category: SCIENTIFIC_TOOL_CATEGORIES.GENETICS,
    description: "Estimate allele and genotype frequencies.",
    formula: "p² + 2pq + q² = 1",
    inputs: ["p", "q"],
    unit: "frequency",
  },
  {
    id: "population-density",
    name: "Population Density Calculator",
    category: SCIENTIFIC_TOOL_CATEGORIES.BIOLOGY,
    description: "Calculate organisms per unit area or volume.",
    formula: "Density = Population / Area",
    inputs: ["population", "area"],
    unit: "organisms per unit",
  },
  {
    id: "growth-rate",
    name: "Growth Rate Calculator",
    category: SCIENTIFIC_TOOL_CATEGORIES.BIOLOGY,
    description: "Calculate percentage growth over time.",
    formula: "Growth rate = ((Final - Initial) / Initial) × 100",
    inputs: ["initialValue", "finalValue"],
    unit: "%",
  },
];

export function validateNumericInputs(inputs, requiredFields = []) {
  if (!inputs || typeof inputs !== "object") {
    return {
      valid: false,
      errors: ["Input values are required."],
    };
  }

  const errors = [];

  requiredFields.forEach((field) => {
    const value = inputs[field];

    if (
      value === undefined ||
      value === null ||
      value === "" ||
      !Number.isFinite(Number(value))
    ) {
      errors.push(`${field} must be a valid number.`);
    }
  });

  return {
    valid: errors.length === 0,
    errors,
  };
}

function positiveNumber(value, fieldName) {
  const number = Number(value);

  if (!Number.isFinite(number) || number <= 0) {
    throw new Error(`${fieldName} must be greater than zero.`);
  }

  return number;
}

function nonNegativeNumber(value, fieldName) {
  const number = Number(value);

  if (!Number.isFinite(number) || number < 0) {
    throw new Error(`${fieldName} cannot be negative.`);
  }

  return number;
}

function createCalculationResult({
  toolId,
  value,
  unit,
  formula,
  working = {},
  explanation = "",
  precision = 4,
}) {
  if (!Number.isFinite(value)) {
    throw new Error("The calculation produced an invalid result.");
  }

  return {
    toolId,
    value: Number(value.toFixed(precision)),
    rawValue: value,
    unit,
    formattedValue: `${Number(value.toFixed(precision))} ${unit}`.trim(),
    formula,
    working,
    explanation,
    calculatedAt: new Date().toISOString(),
  };
}

export function calculateMolarity({ moles, volume }) {
  const n = nonNegativeNumber(moles, "Moles");
  const v = positiveNumber(volume, "Volume");

  const result = n / v;

  return createCalculationResult({
    toolId: "molarity",
    value: result,
    unit: "mol/L",
    formula: "M = n / V",
    working: {
      moles: n,
      volume: v,
      substitution: `${n} / ${v}`,
    },
    explanation: "Molarity is the number of moles of solute per litre of solution.",
  });
}

export function calculateDilution({
  initialConcentration,
  initialVolume,
  finalConcentration,
}) {
  const c1 = positiveNumber(
    initialConcentration,
    "Initial concentration"
  );
  const v1 = positiveNumber(initialVolume, "Initial volume");
  const c2 = positiveNumber(
    finalConcentration,
    "Final concentration"
  );

  if (c2 > c1) {
    throw new Error(
      "Final concentration cannot exceed initial concentration in a dilution."
    );
  }

  const finalVolume = (c1 * v1) / c2;
  const solventVolume = finalVolume - v1;

  return createCalculationResult({
    toolId: "dilution",
    value: finalVolume,
    unit: "mL",
    formula: "C₁V₁ = C₂V₂",
    working: {
      initialConcentration: c1,
      initialVolume: v1,
      finalConcentration: c2,
      substitution: `(${c1} × ${v1}) / ${c2}`,
      solventVolume: Number(solventVolume.toFixed(4)),
    },
    explanation:
      "Add solvent until the solution reaches the calculated final volume.",
  });
}

export function calculateMassConcentration({ mass, volume }) {
  const m = nonNegativeNumber(mass, "Mass");
  const v = positiveNumber(volume, "Volume");

  return createCalculationResult({
    toolId: "concentration",
    value: m / v,
    unit: "g/L",
    formula: "Concentration = Mass / Volume",
    working: {
      mass: m,
      volume: v,
      substitution: `${m} / ${v}`,
    },
    explanation:
      "Mass concentration expresses the mass of solute in each litre of solution.",
  });
}

export function calculatePercentage({ part, whole }) {
  const p = nonNegativeNumber(part, "Part");
  const w = positiveNumber(whole, "Whole");

  return createCalculationResult({
    toolId: "percentage",
    value: (p / w) * 100,
    unit: "%",
    formula: "(Part / Whole) × 100",
    working: {
      part: p,
      whole: w,
      substitution: `(${p} / ${w}) × 100`,
    },
    explanation: "Percentage expresses a quantity as a fraction of 100.",
  });
}

export function calculatePH({ hydrogenIonConcentration }) {
  const concentration = positiveNumber(
    hydrogenIonConcentration,
    "Hydrogen ion concentration"
  );

  const ph = -Math.log10(concentration);

  return createCalculationResult({
    toolId: "ph",
    value: ph,
    unit: "pH",
    formula: "pH = -log₁₀[H⁺]",
    working: {
      hydrogenIonConcentration: concentration,
      substitution: `-log10(${concentration})`,
    },
    explanation:
      "This calculates pH from hydrogen ion concentration. It assumes concentration is expressed in mol/L.",
  });
}

export function calculateSerialDilution({
  dilutionFactor,
  numberOfSteps,
}) {
  const factor = positiveNumber(dilutionFactor, "Dilution factor");
  const steps = Number(numberOfSteps);

  if (!Number.isInteger(steps) || steps < 1 || steps > 30) {
    throw new Error("Number of steps must be an integer between 1 and 30.");
  }

  const totalDilution = Math.pow(factor, steps);
  const reciprocal = 1 / totalDilution;

  return createCalculationResult({
    toolId: "serial-dilution",
    value: reciprocal,
    unit: "final fraction",
    formula: "Final fraction = 1 / (Dilution factor ^ Number of steps)",
    working: {
      dilutionFactor: factor,
      numberOfSteps: steps,
      totalDilutionFactor: totalDilution,
      reciprocal: `1:${totalDilution}`,
    },
    explanation:
      "This assumes the same dilution factor is used at every step.",
    precision: 8,
  });
}

export function calculateMicroscopeMagnification({
  eyepiece,
  objective,
}) {
  const e = positiveNumber(eyepiece, "Eyepiece magnification");
  const o = positiveNumber(objective, "Objective magnification");

  return createCalculationResult({
    toolId: "magnification",
    value: e * o,
    unit: "×",
    formula: "Total magnification = Eyepiece × Objective",
    working: {
      eyepiece: e,
      objective: o,
      substitution: `${e} × ${o}`,
    },
    explanation:
      "Total magnification is the product of the eyepiece and objective lens magnifications.",
  });
}