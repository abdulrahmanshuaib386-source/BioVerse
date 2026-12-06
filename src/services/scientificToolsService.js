export function calculateHardyWeinberg({ p, q }) {
  const alleleP = nonNegativeNumber(p, "Allele frequency p");
  const alleleQ = nonNegativeNumber(q, "Allele frequency q");

  if (alleleP > 1 || alleleQ > 1) {
    throw new Error("Allele frequencies must be between 0 and 1.");
  }

  if (Math.abs(alleleP + alleleQ - 1) > 0.000001) {
    throw new Error("The sum of p and q must equal 1.");
  }

  const homozygousDominant = alleleP ** 2;
  const heterozygous = 2 * alleleP * alleleQ;
  const homozygousRecessive = alleleQ ** 2;

  return {
    toolId: "hardy-weinberg",
    alleleFrequencies: {
      p: alleleP,
      q: alleleQ,
    },
    genotypeFrequencies: {
      p2: Number(homozygousDominant.toFixed(6)),
      twoPQ: Number(heterozygous.toFixed(6)),
      q2: Number(homozygousRecessive.toFixed(6)),
    },
    percentages: {
      homozygousDominant: Number((homozygousDominant * 100).toFixed(4)),
      heterozygous: Number((heterozygous * 100).toFixed(4)),
      homozygousRecessive: Number((homozygousRecessive * 100).toFixed(4)),
    },
    formula: "p² + 2pq + q² = 1",
    explanation:
      "These are expected genotype frequencies under Hardy-Weinberg equilibrium assumptions.",
    calculatedAt: new Date().toISOString(),
  };
}

export function calculatePopulationDensity({ population, area }) {
  const organisms = nonNegativeNumber(population, "Population");
  const measuredArea = positiveNumber(area, "Area");

  return createCalculationResult({
    toolId: "population-density",
    value: organisms / measuredArea,
    unit: "organisms per unit area",
    formula: "Density = Population / Area",
    working: {
      population: organisms,
      area: measuredArea,
      substitution: `${organisms} / ${measuredArea}`,
    },
    explanation:
      "Population density is the number of organisms divided by the measured area or volume. Keep the area or volume unit consistent.",
  });
}

export function calculateGrowthRate({ initialValue, finalValue }) {
  const initial = positiveNumber(initialValue, "Initial value");
  const final = nonNegativeNumber(finalValue, "Final value");

  const growthRate = ((final - initial) / initial) * 100;

  return createCalculationResult({
    toolId: "growth-rate",
    value: growthRate,
    unit: "%",
    formula: "((Final value - Initial value) / Initial value) × 100",
    working: {
      initialValue: initial,
      finalValue: final,
      difference: final - initial,
      substitution: `((${final} - ${initial}) / ${initial}) × 100`,
    },
    explanation:
      "A positive result indicates growth; a negative result indicates a decrease.",
  });
}

export function calculateScientificTool(toolId, inputs = {}) {
  const calculators = {
    molarity: calculateMolarity,
    dilution: calculateDilution,
    concentration: calculateMassConcentration,
    percentage: calculatePercentage,
    ph: calculatePH,
    "serial-dilution": calculateSerialDilution,
    magnification: calculateMicroscopeMagnification,
    "hardy-weinberg": calculateHardyWeinberg,
    "population-density": calculatePopulationDensity,
    "growth-rate": calculateGrowthRate,
  };

  const calculator = calculators[toolId];

  if (!calculator) {
    throw new Error(`Scientific tool "${toolId}" is not available.`);
  }

  return calculator(inputs);
}

export function getScientificToolById(toolId) {
  return SCIENTIFIC_TOOLS.find((tool) => tool.id === toolId) || null;
}

export function getAllScientificTools() {
  return [...SCIENTIFIC_TOOLS];
}

export function getScientificToolsByCategory(category) {
  return SCIENTIFIC_TOOLS.filter(
    (tool) => tool.category === category
  );
}

export function searchScientificTools(searchTerm = "") {
  const query = String(searchTerm).trim().toLowerCase();

  if (!query) return getAllScientificTools();

  return SCIENTIFIC_TOOLS.filter((tool) =>
    [
      tool.name,
      tool.description,
      tool.category,
      tool.formula,
      tool.id,
    ]
      .join(" ")
      .toLowerCase()
      .includes(query)
  );
}

export function getScientificToolsOverview() {
  const categories = Object.values(SCIENTIFIC_TOOL_CATEGORIES);

  return {
    total: SCIENTIFIC_TOOLS.length,
    categories: categories.map((category) => ({
      category,
      count: SCIENTIFIC_TOOLS.filter(
        (tool) => tool.category === category
      ).length,
    })),
    tools: getAllScientificTools(),
  };
}

export function validateScientificTools() {
  const errors = [];
  const ids = new Set();

  SCIENTIFIC_TOOLS.forEach((tool) => {
    if (!tool.id || !tool.name || !tool.formula) {
      errors.push("Every scientific tool must have an ID, name and formula.");
    }

    if (ids.has(tool.id)) {
      errors.push(`Duplicate scientific tool ID: ${tool.id}`);
    }

    ids.add(tool.id);

    if (!Object.values(SCIENTIFIC_TOOL_CATEGORIES).includes(tool.category)) {
      errors.push(`Invalid category for tool: ${tool.id}`);
    }
  });

  return {
    valid: errors.length === 0,
    errors,
    total: SCIENTIFIC_TOOLS.length,
  };
}

export default {
  SCIENTIFIC_TOOL_CATEGORIES,
  SCIENTIFIC_TOOL_STATUS,
  SCIENTIFIC_TOOLS,
  calculateMolarity,
  calculateDilution,
  calculateMassConcentration,
  calculatePercentage,
  calculatePH,
  calculateSerialDilution,
  calculateMicroscopeMagnification,
  calculateHardyWeinberg,
  calculatePopulationDensity,
  calculateGrowthRate,
  calculateScientificTool,
  getScientificToolById,
  getAllScientificTools,
  getScientificToolsByCategory,
  searchScientificTools,
  getScientificToolsOverview,
  validateScientificTools,
};import { supabase } from "../lib/supabase.js";

export const SAMPLE_CATEGORIES = {
  BACTERIA: "bacteria",
  FUNGI: "fungi",
  PARASITES: "parasites",
  PLANTS: "plants",
  ANIMALS: "animals",
  TISSUES: "human-tissues",
  ORGANS: "human-organs",
  MICROSCOPY: "microscopy",
  LAB_EQUIPMENT: "laboratory-equipment",
};

export const IDENTIFICATION_STATUS = {
  PENDING: "pending",
  PROCESSING: "processing",
  COMPLETED: "completed",
  FAILED: "failed",
  REVIEW_REQUIRED: "review-required",
};

export const IDENTIFICATION_IMAGE_RULES = {
  MAX_SIZE: 5 * 1024 * 1024,
  ALLOWED_TYPES: ["image/jpeg", "image/png", "image/webp"],
};

export const SAMPLE_IDENTIFICATION_GUIDANCE = {
  bacteria: [
    "Observe cell shape and arrangement.",
    "Consider Gram-staining characteristics where available.",
    "Compare colony morphology and relevant biochemical tests.",
    "Use microscopy and confirmatory laboratory methods.",
  ],
  fungi: [
    "Observe hyphae, spores and reproductive structures.",
    "Record colony appearance and growth characteristics.",
    "Compare microscopic structures with reference materials.",
    "Use appropriate confirmatory identification methods.",
  ],
  parasites: [
    "Observe visible morphology and developmental stage.",
    "Record distinguishing structural features.",
    "Compare findings with recognised parasitology references.",
    "Seek expert confirmation before reporting an identification.",
  ],
  plants: [
    "Observe leaf arrangement, venation and shape.",
    "Record flower, fruit and stem characteristics where available.",
    "Compare visible features with botanical references.",
    "Use taxonomic keys for further identification.",
  ],
  animals: [
    "Observe body structure and symmetry.",
    "Record appendages, segmentation and other visible features.",
    "Compare characteristics with zoological classification references.",
    "Seek specialist confirmation for uncertain specimens.",
  ],
  "human-tissues": [
    "Observe tissue organisation and cellular arrangement.",
    "Consider staining method and magnification.",
    "Compare structures with approved histology references.",
    "Do not use automated suggestions as a medical diagnosis.",
  ],
  "human-organs": [
    "Observe visible anatomical landmarks.",
    "Consider orientation and surrounding structures.",
    "Compare with established anatomical references.",
    "Do not use automated suggestions for clinical decisions.",
  ],
  microscopy: [
    "Record the microscope type and magnification.",
    "Describe visible structures and their arrangement.",
    "Consider image quality and staining conditions.",
    "Compare observations with appropriate microscopy references.",
  ],
  "laboratory-equipment": [
    "Observe the equipment's shape and construction.",
    "Identify visible labels and measurement markings.",
    "Compare with laboratory equipment references.",
    "Follow institutional safety instructions before use.",
  ],
};

export function validateIdentificationImage(file) {
  const errors = [];

  if (!file) {
    errors.push("Select an image to continue.");
    return { valid: false, errors };
  }

  if (
    !IDENTIFICATION_IMAGE_RULES.ALLOWED_TYPES.includes(file.type)
  ) {
    errors.push("Only JPEG, PNG and WebP images are supported.");
  }

  if (file.size > IDENTIFICATION_IMAGE_RULES.MAX_SIZE) {
    errors.push("Image size must not exceed 5 MB.");
  }

  if (file.size === 0) {
    errors.push("The selected image is empty.");
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

export function createIdentificationRequest({
  category,
  image,
  notes = "",
  specimenLabel = "",
}) {
  if (!Object.values(SAMPLE_CATEGORIES).includes(category)) {
    throw new Error("Select a valid sample category.");
  }

  const imageValidation = validateIdentificationImage(image);

  if (!imageValidation.valid) {
    throw new Error(imageValidation.errors.join(" "));
  }

  return {
    id: crypto.randomUUID(),
    category,
    image,
    notes: String(notes).trim().slice(0, 2000),
    specimenLabel: String(specimenLabel).trim().slice(0, 120),
    status: IDENTIFICATION_STATUS.PENDING,
    createdAt: new Date().toISOString(),
  };
}

export function getIdentificationGuidance(category) {
  return SAMPLE_IDENTIFICATION_GUIDANCE[category] || [
    "Observe the specimen carefully.",
    "Record its distinguishing characteristics.",
    "Compare observations with reliable scientific references.",
    "Seek expert confirmation where necessary.",
  ];
}

export function interpretIdentificationConfidence(confidence) {
  const value = Number(confidence);

  if (!Number.isFinite(value) || value < 0 || value > 100) {
    return {
      level: "unknown",
      message: "No reliable confidence estimate is available.",
    };
  }

  if (value >= 85) {
    return {
      level: "high",
      message:
        "The system found a strong match. Independent verification is still required.",
    };
  }

  if (value >= 60) {
    return {
      level: "moderate",
      message:
        "The suggested identification needs further comparison and verification.",
    };
  }

  return {
    level: "low",
    message:
      "The identification is uncertain. Additional observations or expert review are recommended.",
  };
}

export function normalizeIdentificationResult(result = {}) {
  const confidence = Number(result.confidence);

  return {
    suggestedName: String(result.suggestedName || "Unknown specimen"),
    scientificName: String(result.scientificName || ""),
    category: String(result.category || ""),
    confidence:
      Number.isFinite(confidence) && confidence >= 0 && confidence <= 100
        ? confidence
        : null,
    confidenceAssessment: interpretIdentificationConfidence(confidence),
    visibleFeatures: Array.isArray(result.visibleFeatures)
      ? result.visibleFeatures.map(String)
      : [],
    alternativeMatches: Array.isArray(result.alternativeMatches)
      ? result.alternativeMatches
      : [],
    explanation: String(result.explanation || ""),
    recommendedChecks: Array.isArray(result.recommendedChecks)
      ? result.recommendedChecks.map(String)
      : [],
    limitations: String(
      result.limitations ||
        "This is an educational suggestion, not a definitive scientific or medical identification."
    ),
    requiresExpertReview: true,
    identifiedAt: new Date().toISOString(),
  };
}

export function createIdentificationHistoryItem({
  request,
  result,
  userId,
}) {
  if (!request?.id || !result) {
    throw new Error("A valid request and identification result are required.");
  }

  return {
    id: request.id,
    userId: userId || null,
    category: request.category,
    specimenLabel: request.specimenLabel || "",
    notes: request.notes || "",
    result: normalizeIdentificationResult(result),
    status: IDENTIFICATION_STATUS.COMPLETED,
    createdAt: request.createdAt || new Date().toISOString(),
  };
}

export function getIdentificationCategories() {
  return Object.entries(SAMPLE_CATEGORIES).map(([key, value]) => ({
    id: value,
    name: key
      .toLowerCase()
      .replace(/-/g, " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase()),
    guidance: getIdentificationGuidance(value),
  }));
}

export function validateIdentificationResult(result) {
  const errors = [];

  if (!result || typeof result !== "object") {
    return {
      valid: false,
      errors: ["Identification result is required."],
    };
  }

  if (
    result.confidence !== undefined &&
    result.confidence !== null &&
    (!Number.isFinite(Number(result.confidence)) ||
      Number(result.confidence) < 0 ||
      Number(result.confidence) > 100)
  ) {
    errors.push("Confidence must be between 0 and 100.");
  }

  if (
    result.visibleFeatures !== undefined &&
    !Array.isArray(result.visibleFeatures)
  ) {
    errors.push("Visible features must be provided as a list.");
  }

  if (
    result.alternativeMatches !== undefined &&
    !Array.isArray(result.alternativeMatches)
  ) {
    errors.push("Alternative matches must be provided as a list.");
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

export default {
  SAMPLE_CATEGORIES,
  IDENTIFICATION_STATUS,
  IDENTIFICATION_IMAGE_RULES,
  SAMPLE_IDENTIFICATION_GUIDANCE,
  validateIdentificationImage,
  createIdentificationRequest,
  getIdentificationGuidance,
  interpretIdentificationConfidence,
  normalizeIdentificationResult,
  createIdentificationHistoryItem,
  getIdentificationCategories,
  validateIdentificationResult,
};