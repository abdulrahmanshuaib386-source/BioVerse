// src/data/scienceResources.js

/* =====================================
   BIOVERSE ACADEMIC RESOURCE SYSTEM
===================================== */

export const RESOURCE_TYPES = {
  TEXTBOOK: "textbook",
  JOURNAL: "journal",
  RESEARCH_PAPER: "research_paper",
  REFERENCE: "reference",
  ARTICLE: "article",
  WEBSITE: "website",
  VIDEO: "video",
  DATABASE: "database",
  COURSE_MATERIAL: "course_material",
};

export const RESOURCE_CATEGORIES = {
  BIOLOGY: "biology",
  MICROBIOLOGY: "microbiology",
  BIOCHEMISTRY: "biochemistry",
  BOTANY: "botany",
  ZOOLOGY: "zoology",
  GENETICS: "genetics",
  BIOTECHNOLOGY: "biotechnology",
  MEDICAL_SCIENCES: "medical_sciences",
  ENVIRONMENTAL_SCIENCES: "environmental_sciences",
  MOLECULAR_SCIENCES: "molecular_sciences",
  GENERAL: "general",
};

export const RESOURCE_ACCESS = {
  FREE: "free",
  OPEN_ACCESS: "open_access",
  SUBSCRIPTION: "subscription",
  INSTITUTIONAL: "institutional",
};

export const RESOURCE_LEVELS = [
  "Foundation",
  "100L",
  "200L",
  "300L",
  "400L",
  "Postgraduate",
  "Research",
];

/* =====================================
   STANDARD RESOURCE STRUCTURE
===================================== */

export const STANDARD_RESOURCE = {
  id: "",
  title: "",
  description: "",

  type: RESOURCE_TYPES.REFERENCE,
  category: RESOURCE_CATEGORIES.GENERAL,

  disciplineIds: [],
  topics: [],
  levels: ["100L"],

  authors: [],
  publisher: "",
  publicationYear: null,

  doi: "",
  isbn: "",
  issn: "",

  url: "",
  downloadUrl: "",

  access: RESOURCE_ACCESS.FREE,

  language: "English",

  keywords: [],

  verified: false,
  featured: false,

  citation: "",
  notes: "",

  createdAt: null,
  updatedAt: null,
};

/* =====================================
   RESOURCE FACTORY
===================================== */

export function createResource(data = {}) {
  const now = new Date().toISOString();

  return {
    ...STANDARD_RESOURCE,
    ...data,

    id:
      data.id ||
      `resource-${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 8)}`,

    authors: [...(data.authors || [])],
    disciplineIds: [...(data.disciplineIds || [])],
    topics: [...(data.topics || [])],
    levels: [...(data.levels || ["100L"])],
    keywords: [...(data.keywords || [])],

    createdAt: data.createdAt || now,
    updatedAt: now,
  };
}

/* =====================================
   STARTER ACADEMIC RESOURCES
===================================== */

export const scienceResources = [

  createResource({
    id: "resource-biology-001",
    title: "Molecular Biology of the Cell",
    description:
      "A major reference covering cell structure, molecular processes, cellular communication and biological organisation.",
    type: RESOURCE_TYPES.TEXTBOOK,
    category: RESOURCE_CATEGORIES.BIOLOGY,
    disciplineIds: ["cell-biology", "molecular-biology"],
    levels: ["200L", "300L", "400L", "Postgraduate"],
    authors: ["Bruce Alberts and colleagues"],
    publisher: "W. W. Norton & Company",
    access: RESOURCE_ACCESS.SUBSCRIPTION,
    keywords: ["cells", "DNA", "proteins", "cellular processes"],
  }),

  createResource({
    id: "resource-micro-001",
    title: "Brock Biology of Microorganisms",
    description:
      "A widely used microbiology textbook covering microbial diversity, physiology, genetics and ecology.",
    type: RESOURCE_TYPES.TEXTBOOK,
    category: RESOURCE_CATEGORIES.MICROBIOLOGY,
    disciplineIds: ["microbiology"],
    levels: ["100L", "200L", "300L", "400L"],
    authors: ["Michael T. Madigan and colleagues"],
    publisher: "Pearson",
    access: RESOURCE_ACCESS.SUBSCRIPTION,
    keywords: ["microorganisms", "bacteria", "microbial ecology"],
  }),

  createResource({
    id: "resource-biochem-001",
    title: "Lehninger Principles of Biochemistry",
    description:
      "A comprehensive introduction to biochemical structures, metabolism, enzymes and molecular biology.",
    type: RESOURCE_TYPES.TEXTBOOK,
    category: RESOURCE_CATEGORIES.BIOCHEMISTRY,
    disciplineIds: ["biochemistry"],
    levels: ["100L", "200L", "300L", "400L", "Postgraduate"],
    authors: ["David L. Nelson", "Michael M. Cox"],
    publisher: "Macmillan Learning",
    access: RESOURCE_ACCESS.SUBSCRIPTION,
    keywords: ["enzymes", "metabolism", "proteins", "biomolecules"],
  }),

  createResource({
    id: "resource-genetics-001",
    title: "An Introduction to Genetic Analysis",
    description:
      "A genetics reference covering inheritance, gene expression, genetic variation and molecular genetics.",
    type: RESOURCE_TYPES.TEXTBOOK,
    category: RESOURCE_CATEGORIES.GENETICS,
    disciplineIds: ["genetics"],
    levels: ["100L", "200L", "300L", "400L"],
    authors: ["Anthony J. F. Griffiths and colleagues"],
    publisher: "Macmillan Learning",
    access: RESOURCE_ACCESS.SUBSCRIPTION,
    keywords: ["inheritance", "genes", "DNA", "genetic variation"],
  }),

  createResource({
    id: "resource-botany-001",
    title: "Raven Biology of Plants",
    description:
      "A reference covering plant structure, physiology, evolution, diversity and ecological relationships.",
    type: RESOURCE_TYPES.TEXTBOOK,
    category: RESOURCE_CATEGORIES.BOTANY,
    disciplineIds: ["botany"],
    levels: ["100L", "200L", "300L", "400L"],
    authors: ["Peter H. Raven and colleagues"],
    publisher: "Macmillan Learning",
    access: RESOURCE_ACCESS.SUBSCRIPTION,
    keywords: ["plants", "photosynthesis", "plant physiology"],
  }),

  createResource({
    id: "resource-zoology-001",
    title: "Integrated Principles of Zoology",
    description:
      "An introduction to animal diversity, structure, function, evolution and classification.",
    type: RESOURCE_TYPES.TEXTBOOK,
    category: RESOURCE_CATEGORIES.ZOOLOGY,
    disciplineIds: ["zoology"],
    levels: ["100L", "200L", "300L"],
    authors: ["Cleveland P. Hickman and colleagues"],
    publisher: "McGraw Hill",
    access: RESOURCE_ACCESS.SUBSCRIPTION,
    keywords: ["animals", "classification", "evolution"],
  }),

  createResource({
    id: "resource-biotech-001",
    title: "Principles of Gene Manipulation and Genomics",
    description:
      "A reference introducing genetic engineering, recombinant DNA technology and genomics.",
    type: RESOURCE_TYPES.TEXTBOOK,
    category: RESOURCE_CATEGORIES.BIOTECHNOLOGY,
    disciplineIds: ["biotechnology", "molecular-biology"],
    levels: ["300L", "400L", "Postgraduate"],
    authors: ["S. B. Primrose", "R. M. Twyman"],
    publisher: "Wiley",
    access: RESOURCE_ACCESS.SUBSCRIPTION,
    keywords: ["genetic engineering", "genomics", "DNA technology"],
  }),

  createResource({
    id: "resource-research-001",
    title: "PubMed",
    description:
      "A biomedical literature database for discovering scientific publications and research.",
    type: RESOURCE_TYPES.DATABASE,
    category: RESOURCE_CATEGORIES.MEDICAL_SCIENCES,
    disciplineIds: ["biomedical-science", "microbiology", "immunology"],
    levels: ["300L", "400L", "Postgraduate", "Research"],
    url: "https://pubmed.ncbi.nlm.nih.gov/",
    access: RESOURCE_ACCESS.FREE,
    keywords: ["biomedical literature", "research", "scientific publications"],
  }),

  createResource({
    id: "resource-research-002",
    title: "Directory of Open Access Journals",
    description:
      "A directory for discovering peer-reviewed open-access journals across scientific disciplines.",
    type: RESOURCE_TYPES.DATABASE,
    category: RESOURCE_CATEGORIES.GENERAL,
    disciplineIds: [],
    levels: ["200L", "300L", "400L", "Postgraduate", "Research"],
    url: "https://doaj.org/",
    access: RESOURCE_ACCESS.FREE,
    keywords: ["open access", "journals", "research"],
  }),

  createResource({
    id: "resource-research-003",
    title: "Europe PMC",
    description:
      "A platform for searching biomedical and life sciences literature, including full-text articles where available.",
    type: RESOURCE_TYPES.DATABASE,
    category: RESOURCE_CATEGORIES.MEDICAL_SCIENCES,
    disciplineIds: ["microbiology", "genetics", "biochemistry", "biomedical-science"],
    levels: ["200L", "300L", "400L", "Postgraduate", "Research"],
    url: "https://europepmc.org/",
    access: RESOURCE_ACCESS.FREE,
    keywords: ["biomedical research", "literature", "life sciences"],
  }),

];/* =====================================
   RESOURCE ACCESS FUNCTIONS
===================================== */

export function getAllResources() {
  return [...scienceResources];
}

export function getResourceById(id) {
  return (
    scienceResources.find((resource) => resource.id === id) ||
    null
  );
}

export function getResourcesByType(type) {
  return scienceResources.filter(
    (resource) => resource.type === type
  );
}

export function getResourcesByCategory(category) {
  return scienceResources.filter(
    (resource) => resource.category === category
  );
}

export function getResourcesByDiscipline(disciplineId) {
  return scienceResources.filter(
    (resource) =>
      resource.disciplineIds.includes(disciplineId)
  );
}

export function getResourcesByLevel(level) {
  return scienceResources.filter(
    (resource) => resource.levels.includes(level)
  );
}

export function getFreeResources() {
  return scienceResources.filter(
    (resource) =>
      resource.access === RESOURCE_ACCESS.FREE ||
      resource.access === RESOURCE_ACCESS.OPEN_ACCESS
  );
}

export function getFeaturedResources() {
  return scienceResources.filter(
    (resource) => resource.featured
  );
}

/* =====================================
   RESOURCE SEARCH
===================================== */

export function searchResources(searchTerm) {
  const term = String(searchTerm || "")
    .trim()
    .toLowerCase();

  if (!term) return [];

  return scienceResources.filter((resource) => {
    const searchableContent = [
      resource.title,
      resource.description,
      resource.publisher,
      resource.category,
      resource.type,
      ...resource.authors,
      ...resource.disciplineIds,
      ...resource.topics,
      ...resource.keywords,
    ]
      .join(" ")
      .toLowerCase();

    return searchableContent.includes(term);
  });
}

/* =====================================
   ADVANCED RESOURCE FILTER
===================================== */

export function filterResources({
  type = "",
  category = "",
  disciplineId = "",
  level = "",
  access = "",
  keyword = "",
} = {}) {
  return scienceResources.filter((resource) => {
    if (type && resource.type !== type) return false;

    if (category && resource.category !== category) {
      return false;
    }

    if (
      disciplineId &&
      !resource.disciplineIds.includes(disciplineId)
    ) {
      return false;
    }

    if (level && !resource.levels.includes(level)) {
      return false;
    }

    if (access && resource.access !== access) {
      return false;
    }

    if (keyword) {
      const normalizedKeyword = keyword.toLowerCase();

      const matches = resource.keywords.some((item) =>
        item.toLowerCase().includes(normalizedKeyword)
      );

      if (!matches) return false;
    }

    return true;
  });
}

/* =====================================
   RELATED RESOURCE DISCOVERY
===================================== */

export function getRelatedResources(resourceId, limit = 5) {
  const resource = getResourceById(resourceId);

  if (!resource) return [];

  return scienceResources
    .filter((item) => item.id !== resourceId)
    .map((item) => {
      let score = 0;

      resource.disciplineIds.forEach((discipline) => {
        if (item.disciplineIds.includes(discipline)) {
          score += 3;
        }
      });

      resource.topics.forEach((topic) => {
        if (item.topics.includes(topic)) {
          score += 2;
        }
      });

      if (resource.category === item.category) {
        score += 1;
      }

      return { ...item, relevanceScore: score };
    })
    .filter((item) => item.relevanceScore > 0)
    .sort(
      (a, b) => b.relevanceScore - a.relevanceScore
    )
    .slice(0, limit);
}

/* =====================================
   RESOURCE STATISTICS
===================================== */

export function getResourceStatistics() {
  const statistics = {
    total: scienceResources.length,
    byType: {},
    byCategory: {},
    byAccess: {},
    byDiscipline: {},
  };

  scienceResources.forEach((resource) => {
    statistics.byType[resource.type] =
      (statistics.byType[resource.type] || 0) + 1;

    statistics.byCategory[resource.category] =
      (statistics.byCategory[resource.category] || 0) + 1;

    statistics.byAccess[resource.access] =
      (statistics.byAccess[resource.access] || 0) + 1;

    resource.disciplineIds.forEach((discipline) => {
      statistics.byDiscipline[discipline] =
        (statistics.byDiscipline[discipline] || 0) + 1;
    });
  });

  statistics.freeResources =
    scienceResources.filter(
      (resource) =>
        resource.access === RESOURCE_ACCESS.FREE ||
        resource.access === RESOURCE_ACCESS.OPEN_ACCESS
    ).length;

  statistics.verifiedResources =
    scienceResources.filter(
      (resource) => resource.verified
    ).length;

  return statistics;
}

/* =====================================
   RESOURCE VALIDATION
===================================== */

export function validateResource(resource) {
  const errors = [];

  if (!resource.id) {
    errors.push("Resource ID is required.");
  }

  if (!resource.title) {
    errors.push("Resource title is required.");
  }

  if (!resource.type) {
    errors.push("Resource type is required.");
  }

  if (!resource.description) {
    errors.push("Resource description is required.");
  }

  if (
    resource.url &&
    !/^https?:\/\/.+/i.test(resource.url)
  ) {
    errors.push("Resource URL must be a valid HTTP or HTTPS URL.");
  }

  if (
    resource.publicationYear &&
    (
      !Number.isInteger(Number(resource.publicationYear)) ||
      Number(resource.publicationYear) < 1000 ||
      Number(resource.publicationYear) > new Date().getFullYear()
    )
  ) {
    errors.push("Publication year is invalid.");
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

export function validateAllResources() {
  return scienceResources.map((resource) => ({
    id: resource.id,
    ...validateResource(resource),
  }));
}

/* =====================================
   EXPORTS
===================================== */

export const SCIENCE_RESOURCE_CONSTANTS = {
  RESOURCE_TYPES,
  RESOURCE_CATEGORIES,
  RESOURCE_ACCESS,
  RESOURCE_LEVELS,
};

export default {
  RESOURCE_TYPES,
  RESOURCE_CATEGORIES,
  RESOURCE_ACCESS,
  RESOURCE_LEVELS,
  scienceResources,
  createResource,
  getAllResources,
  getResourceById,
  getResourcesByType,
  getResourcesByCategory,
  getResourcesByDiscipline,
  getResourcesByLevel,
  getFreeResources,
  getFeaturedResources,
  searchResources,
  filterResources,
  getRelatedResources,
  getResourceStatistics,
  validateResource,
  validateAllResources,
};