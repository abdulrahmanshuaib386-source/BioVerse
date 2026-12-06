const IDENTIFICATION_BUCKET = "identification-images";
const IDENTIFICATION_TABLE = "sample_identifications";

export async function uploadIdentificationImage(file, userId) {
  if (!userId) {
    throw new Error("You must be signed in to upload an image.");
  }

  const validation = validateIdentificationImage(file);

  if (!validation.valid) {
    throw new Error(validation.errors.join(" "));
  }

  const extension = file.name.split(".").pop()?.toLowerCase() || "jpg";
  const filePath = `${userId}/${crypto.randomUUID()}.${extension}`;

  const { data, error } = await supabase.storage
    .from(IDENTIFICATION_BUCKET)
    .upload(filePath, file, {
      cacheControl: "3600",
      upsert: false,
      contentType: file.type,
    });

  if (error) {
    throw new Error(`Image upload failed: ${error.message}`);
  }

  return {
    path: data.path,
    bucket: IDENTIFICATION_BUCKET,
  };
}

export async function saveIdentificationRecord({
  userId,
  request,
  result,
  imagePath,
}) {
  if (!userId) {
    throw new Error("You must be signed in to save this identification.");
  }

  if (!request || !result || !imagePath) {
    throw new Error("Request, result and image path are required.");
  }

  const validation = validateIdentificationResult(result);

  if (!validation.valid) {
    throw new Error(validation.errors.join(" "));
  }

  const normalizedResult = normalizeIdentificationResult(result);

  const record = {
    user_id: userId,
    category: request.category,
    specimen_label: request.specimenLabel || "",
    notes: request.notes || "",
    image_path: imagePath,
    result: normalizedResult,
    status: IDENTIFICATION_STATUS.COMPLETED,
  };

  const { data, error } = await supabase
    .from(IDENTIFICATION_TABLE)
    .insert(record)
    .select()
    .single();

  if (error) {
    throw new Error(`Could not save identification: ${error.message}`);
  }

  return data;
}

export async function getIdentificationHistory({
  userId,
  category,
  limit = 30,
} = {}) {
  if (!userId) {
    throw new Error("You must be signed in to view identification history.");
  }

  let query = supabase
    .from(IDENTIFICATION_TABLE)
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(Math.min(Math.max(Number(limit) || 30, 1), 100));

  if (category) {
    query = query.eq("category", category);
  }

  const { data, error } = await query;

  if (error) {
    throw new Error(`Could not load identification history: ${error.message}`);
  }

  return data || [];
}

export async function getIdentificationRecord(recordId, userId) {
  if (!recordId || !userId) {
    throw new Error("Record ID and user ID are required.");
  }

  const { data, error } = await supabase
    .from(IDENTIFICATION_TABLE)
    .select("*")
    .eq("id", recordId)
    .eq("user_id", userId)
    .single();

  if (error) {
    throw new Error(`Could not retrieve identification: ${error.message}`);
  }

  return data;
}

export async function getIdentificationImageUrl(imagePath) {
  if (!imagePath) {
    throw new Error("Image path is required.");
  }

  const { data, error } = await supabase.storage
    .from(IDENTIFICATION_BUCKET)
    .createSignedUrl(imagePath, 300);

  if (error) {
    throw new Error(`Could not access image: ${error.message}`);
  }

  return data.signedUrl;
}

export async function deleteIdentificationRecord(recordId, userId) {
  if (!recordId || !userId) {
    throw new Error("Record ID and user ID are required.");
  }

  const { data: record, error: fetchError } = await supabase
    .from(IDENTIFICATION_TABLE)
    .select("id, image_path")
    .eq("id", recordId)
    .eq("user_id", userId)
    .single();

  if (fetchError) {
    throw new Error(`Could not find identification: ${fetchError.message}`);
  }

  const { error: deleteError } = await supabase
    .from(IDENTIFICATION_TABLE)
    .delete()
    .eq("id", recordId)
    .eq("user_id", userId);

  if (deleteError) {
    throw new Error(`Could not delete identification: ${deleteError.message}`);
  }

  if (record.image_path) {
    const { error: storageError } = await supabase.storage
      .from(IDENTIFICATION_BUCKET)
      .remove([record.image_path]);

    if (storageError) {
      console.error("Image cleanup failed:", storageError.message);
    }
  }

  return {
    success: true,
    deletedId: recordId,
  };
}

export async function getIdentificationStatistics(userId) {
  if (!userId) {
    throw new Error("You must be signed in to view statistics.");
  }

  const { data, error } = await supabase
    .from(IDENTIFICATION_TABLE)
    .select("category, status, created_at")
    .eq("user_id", userId);

  if (error) {
    throw new Error(`Could not load statistics: ${error.message}`);
  }

  const records = data || [];
  const byCategory = {};
  const byStatus = {};

  records.forEach((record) => {
    byCategory[record.category] =
      (byCategory[record.category] || 0) + 1;

    byStatus[record.status] =
      (byStatus[record.status] || 0) + 1;
  });

  return {
    total: records.length,
    byCategory,
    byStatus,
  };
}export const VIRTUAL_LAB_CATEGORIES = {
  MICROBIOLOGY: "microbiology",
  BIOCHEMISTRY: "biochemistry",
  CELL_BIOLOGY: "cell-biology",
  GENETICS: "genetics",
  BOTANY: "botany",
  ZOOLOGY: "zoology",
  GENERAL: "general",
};

export const VIRTUAL_LAB_STATUS = {
  AVAILABLE: "available",
  COMING_SOON: "coming-soon",
  DISABLED: "disabled",
};

export const EXPERIMENT_STATUS = {
  NOT_STARTED: "not-started",
  IN_PROGRESS: "in-progress",
  COMPLETED: "completed",
  ABANDONED: "abandoned",
};

export const VIRTUAL_EXPERIMENTS = [
  {
    id: "microscope-basics",
    title: "Introduction to Light Microscopy",
    category: VIRTUAL_LAB_CATEGORIES.MICROBIOLOGY,
    level: "beginner",
    durationMinutes: 20,
    objectives: [
      "Identify the major parts of a light microscope.",
      "Understand the relationship between eyepiece and objective magnification.",
      "Practise basic focusing concepts.",
    ],
    materials: [
      "Virtual compound microscope",
      "Prepared specimen image",
      "Observation worksheet",
    ],
    procedure: [
      "Identify the eyepiece, objective lenses, stage and light source.",
      "Select an objective lens.",
      "Calculate total magnification.",
      "Observe the specimen using the virtual viewing controls.",
      "Record visible structures.",
    ],
    safety: [
      "This is a digital simulation.",
      "Follow laboratory supervision and equipment instructions during real microscopy.",
    ],
    assessment: [
      {
        question: "Which component holds the objective lenses?",
        options: [
          "Revolving nosepiece",
          "Eyepiece",
          "Stage",
          "Condenser",
        ],
        answer: 0,
        explanation:
          "The revolving nosepiece holds the objective lenses and allows magnification changes.",
      },
      {
        question: "How is total magnification calculated?",
        options: [
          "Eyepiece + objective",
          "Eyepiece × objective",
          "Objective ÷ eyepiece",
          "Eyepiece − objective",
        ],
        answer: 1,
        explanation:
          "Total magnification is calculated by multiplying eyepiece magnification by objective magnification.",
      },
    ],
  },
  {
    id: "gram-staining-theory",
    title: "Understanding Gram Staining",
    category: VIRTUAL_LAB_CATEGORIES.MICROBIOLOGY,
    level: "intermediate",
    durationMinutes: 25,
    objectives: [
      "Understand the principle of Gram staining.",
      "Distinguish Gram-positive and Gram-negative staining outcomes.",
      "Explain the role of the bacterial cell wall.",
    ],
    materials: [
      "Virtual bacterial specimens",
      "Staining sequence illustration",
      "Microscopy observation worksheet",
    ],
    procedure: [
      "Review the purpose of differential staining.",
      "Study the staining sequence and the role of each reagent.",
      "Examine simulated Gram-positive and Gram-negative images.",
      "Compare the observed staining characteristics.",
      "Record the differences in a comparison table.",
    ],
    safety: [
      "This experiment is a theoretical digital simulation.",
      "Actual staining procedures require approved laboratory protocols and supervision.",
    ],
    assessment: [
      {
        question: "Which colour is commonly associated with Gram-positive bacteria?",
        options: ["Pink", "Purple", "Green", "Yellow"],
        answer: 1,
        explanation:
          "Gram-positive bacteria typically retain the crystal violet-iodine complex and appear purple.",
      },
      {
        question: "Which structure is primarily responsible for the difference in Gram-staining behaviour?",
        options: [
          "Ribosome",
          "Cell wall",
          "Flagellum",
          "Nucleoid",
        ],
        answer: 1,
        explanation:
          "Differences in cell-wall structure contribute to the different staining outcomes.",
      },
    ],
  },
  {
    id: "osmosis-simulation",
    title: "Investigating Osmosis",
    category: VIRTUAL_LAB_CATEGORIES.CELL_BIOLOGY,
    level: "beginner",
    durationMinutes: 20,
    objectives: [
      "Explain osmosis.",
      "Compare hypotonic, isotonic and hypertonic conditions.",
      "Predict the movement of water across a selectively permeable membrane.",
    ],
    materials: [
      "Virtual cell model",
      "Concentration controls",
      "Observation worksheet",
    ],
    procedure: [
      "Review the concept of a selectively permeable membrane.",
      "Select a surrounding solution concentration.",
      "Observe the predicted direction of water movement.",
      "Compare the effects of different solution conditions.",
      "Record the changes in the virtual cell model.",
    ],
    safety: [
      "This is a conceptual simulation and does not involve physical specimens.",
    ],
    assessment: [
      {
        question: "Osmosis involves the movement of:",
        options: [
          "Water across a selectively permeable membrane",
          "Proteins through a cell wall",
          "Ribosomes between cells",
          "DNA through a membrane",
        ],
        answer: 0,
        explanation:
          "Osmosis is the net movement of water across a selectively permeable membrane.",
      },
      {
        question: "What happens to a typical animal cell in a strongly hypertonic solution?",
        options: [
          "It swells",
          "It shrinks",
          "It divides immediately",
          "It becomes a plant cell",
        ],
        answer: 1,
        explanation:
          "Water moves out of the cell, causing it to shrink.",
      },
    ],
  },
  {
    id: "enzyme-activity",
    title: "Investigating Enzyme Activity",
    category: VIRTUAL_LAB_CATEGORIES.BIOCHEMISTRY,
    level: "intermediate",
    durationMinutes: 25,
    objectives: [
      "Explain enzyme-substrate interactions.",
      "Understand the effect of temperature on enzyme activity.",
      "Interpret a simple enzyme activity graph.",
    ],
    materials: [
      "Virtual enzyme model",
      "Temperature controls",
      "Activity graph",
    ],
    procedure: [
      "Review enzyme structure and function.",
      "Select a temperature in the simulation.",
      "Observe the predicted change in enzyme activity.",
      "Repeat using different temperature settings.",
      "Compare the results and interpret the graph.",
    ],
    safety: [
      "This is a digital learning simulation.",
      "Real biochemical experiments require appropriate supervision and safety procedures.",
    ],
    assessment: [
      {
        question: "What is the primary role of an enzyme?",
        options: [
          "Increase activation energy",
          "Lower activation energy",
          "Destroy all substrates",
          "Change the equilibrium constant",
        ],
        answer: 1,
        explanation:
          "Enzymes increase reaction rates by lowering activation energy.",
      },
      {
        question: "What can happen when an enzyme is exposed to extreme temperatures?",
        options: [
          "Denaturation",
          "Permanent activation",
          "Conversion into DNA",
          "Unlimited substrate production",
        ],
        answer: 0,
        explanation:
          "Extreme temperatures can disrupt the structure of an enzyme and reduce its activity.",
      },
    ],
  },
];

export function getAllVirtualExperiments() {
  return [...VIRTUAL_EXPERIMENTS];
}

export function getVirtualExperimentById(experimentId) {
  return (
    VIRTUAL_EXPERIMENTS.find(
      (experiment) => experiment.id === experimentId
    ) || null
  );
}

export function getVirtualExperimentsByCategory(category) {
  return VIRTUAL_EXPERIMENTS.filter(
    (experiment) => experiment.category === category
  );
}

export function getVirtualExperimentsByLevel(level) {
  return VIRTUAL_EXPERIMENTS.filter(
    (experiment) => experiment.level === level
  );
}

export function searchVirtualExperiments(searchTerm = "") {
  const query = String(searchTerm).trim().toLowerCase();

  if (!query) return getAllVirtualExperiments();

  return VIRTUAL_EXPERIMENTS.filter((experiment) => {
    const searchableText = [
      experiment.title,
      experiment.category,
      experiment.level,
      ...experiment.objectives,
      ...experiment.materials,
    ]
      .join(" ")
      .toLowerCase();

    return searchableText.includes(query);
  });
}

export function createExperimentSession({
  experimentId,
  userId = null,
}) {
  const experiment = getVirtualExperimentById(experimentId);

  if (!experiment) {
    throw new Error("The selected experiment does not exist.");
  }

  return {
    id: crypto.randomUUID(),
    experimentId,
    userId,
    status: EXPERIMENT_STATUS.IN_PROGRESS,
    currentStep: 0,
    observations: [],
    answers: {},
    startedAt: new Date().toISOString(),
    completedAt: null,
  };
}

export function updateExperimentStep(session, stepIndex) {
  if (!session || session.status !== EXPERIMENT_STATUS.IN_PROGRESS) {
    throw new Error("An active experiment session is required.");
  }

  const experiment = getVirtualExperimentById(session.experimentId);

  if (!experiment) {
    throw new Error("Experiment not found.");
  }

  if (
    !Number.isInteger(stepIndex) ||
    stepIndex < 0 ||
    stepIndex >= experiment.procedure.length
  ) {
    throw new Error("Invalid experiment step.");
  }

  return {
    ...session,
    currentStep: stepIndex,
  };
}

export function saveExperimentObservation(session, observation) {
  if (!session || session.status !== EXPERIMENT_STATUS.IN_PROGRESS) {
    throw new Error("An active experiment session is required.");
  }

  const text = String(observation || "").trim();

  if (!text) {
    throw new Error("Enter an observation before saving.");
  }

  return {
    ...session,
    observations: [
      ...session.observations,
      {
        id: crypto.randomUUID(),
        text: text.slice(0, 3000),
        step: session.currentStep,
        createdAt: new Date().toISOString(),
      },
    ],
  };
}

export function saveExperimentAnswer(session, questionIndex, answerIndex) {
  if (!session || session.status !== EXPERIMENT_STATUS.IN_PROGRESS) {
    throw new Error("An active experiment session is required.");
  }

  const experiment = getVirtualExperimentById(session.experimentId);

  if (!experiment || !experiment.assessment[questionIndex]) {
    throw new Error("Invalid assessment question.");
  }

  const question = experiment.assessment[questionIndex];

  if (
    !Number.isInteger(answerIndex) ||
    answerIndex < 0 ||
    answerIndex >= question.options.length
  ) {
    throw new Error("Select a valid answer.");
  }

  return {
    ...session,
    answers: {
      ...session.answers,
      [questionIndex]: answerIndex,
    },
  };
}

export function evaluateExperimentAssessment(session) {
  if (!session) {
    throw new Error("Experiment session is required.");
  }

  const experiment = getVirtualExperimentById(session.experimentId);

  if (!experiment) {
    throw new Error("Experiment not found.");
  }

  const questions = experiment.assessment;

  let correct = 0;

  const feedback = questions.map((question, index) => {
    const selectedAnswer = session.answers[index];
    const isCorrect = selectedAnswer === question.answer;

    if (isCorrect) correct += 1;

    return {
      question: question.question,
      selectedAnswer:
        selectedAnswer === undefined
          ? null
          : question.options[selectedAnswer],
      correctAnswer: question.options[question.answer],
      isCorrect,
      explanation: question.explanation,
    };
  });

  return {
    totalQuestions: questions.length,
    answeredQuestions: Object.keys(session.answers || {}).length,
    correctAnswers: correct,
    incorrectAnswers: questions.length - correct,
    score:
      questions.length > 0
        ? Number(((correct / questions.length) * 100).toFixed(2))
        : 0,
    feedback,
  };
}

export function completeExperimentSession(session) {
  if (!session || session.status !== EXPERIMENT_STATUS.IN_PROGRESS) {
    throw new Error("An active experiment session is required.");
  }

  const experiment = getVirtualExperimentById(session.experimentId);

  if (!experiment) {
    throw new Error("Experiment not found.");
  }

  const assessment = evaluateExperimentAssessment(session);

  return {
    ...session,
    status: EXPERIMENT_STATUS.COMPLETED,
    assessment,
    completedAt: new Date().toISOString(),
  };
}

export function getVirtualLabStatistics() {
  const experiments = getAllVirtualExperiments();

  return {
    totalExperiments: experiments.length,
    categories: Object.values(VIRTUAL_LAB_CATEGORIES).map((category) => ({
      category,
      count: experiments.filter(
        (experiment) => experiment.category === category
      ).length,
    })),
    levels: ["beginner", "intermediate", "advanced"].map((level) => ({
      level,
      count: experiments.filter(
        (experiment) => experiment.level === level
      ).length,
    })),
  };
}

export function validateVirtualExperiments() {
  const errors = [];
  const ids = new Set();

  VIRTUAL_EXPERIMENTS.forEach((experiment) => {
    if (!experiment.id || !experiment.title) {
      errors.push("Every experiment must have an ID and title.");
    }

    if (ids.has(experiment.id)) {
      errors.push(`Duplicate experiment ID: ${experiment.id}`);
    }

    ids.add(experiment.id);

    if (!Array.isArray(experiment.procedure) || !experiment.procedure.length) {
      errors.push(`Experiment ${experiment.id} has no procedure.`);
    }

    if (!Array.isArray(experiment.assessment)) {
      errors.push(`Experiment ${experiment.id} has no assessment.`);
    }
  });

  return {
    valid: errors.length === 0,
    errors,
    total: VIRTUAL_EXPERIMENTS.length,
  };
}

export default {
  VIRTUAL_LAB_CATEGORIES,
  VIRTUAL_LAB_STATUS,
  EXPERIMENT_STATUS,
  VIRTUAL_EXPERIMENTS,
  getAllVirtualExperiments,
  getVirtualExperimentById,
  getVirtualExperimentsByCategory,
  getVirtualExperimentsByLevel,
  searchVirtualExperiments,
  createExperimentSession,
  updateExperimentStep,
  saveExperimentObservation,
  saveExperimentAnswer,
  evaluateExperimentAssessment,
  completeExperimentSession,
  getVirtualLabStatistics,
  validateVirtualExperiments,
};