
import { createCourse, COURSE_LEVELS } from "./courseStructure.js";

export const appliedDisciplines = [
  {
    id: "biotechnology",
    name: "Biotechnology",
    description:
      "The application of biological systems, organisms and molecular processes to develop useful products and technologies.",
    category: "Applied Science",
    courses: [
      {
        id: "biotechnology-foundation",
        title: "Introduction to Biotechnology",
        level: COURSE_LEVELS.FOUNDATION,
        topics: [
          "History and scope of biotechnology",
          "Branches of biotechnology",
          "Microbial biotechnology",
          "Plant and animal biotechnology",
          "Basic genetic engineering",
          "Biotechnology laboratory safety",
          "Biotechnology in medicine",
          "Industrial and environmental applications",
        ],
      },
      {
        id: "btc-101",
        title: "Principles of Biotechnology",
        level: COURSE_LEVELS.FIRST_YEAR,
        topics: [
          "Fundamentals of biotechnology",
          "Biological systems and applications",
          "Microbial culture techniques",
          "Biotechnology laboratory methods",
          "Enzymes in biotechnology",
          "Introduction to molecular biology",
          "Fermentation principles",
          "Biotechnology ethics",
        ],
      },
      {
        id: "btc-201",
        title: "Molecular Biotechnology",
        level: COURSE_LEVELS.SECOND_YEAR,
        topics: [
          "Recombinant DNA technology",
          "Restriction enzymes and ligases",
          "DNA cloning",
          "Polymerase chain reaction",
          "Gene expression systems",
          "DNA sequencing principles",
          "Genetic transformation",
          "Molecular diagnostics",
        ],
      },
      {
        id: "btc-301",
        title: "Applied Biotechnology",
        level: COURSE_LEVELS.THIRD_YEAR,
        topics: [
          "Medical biotechnology",
          "Agricultural biotechnology",
          "Industrial biotechnology",
          "Environmental biotechnology",
          "Biopharmaceutical production",
          "Tissue culture technology",
          "Bioprocess engineering",
          "Biotechnology quality control",
        ],
      },
      {
        id: "btc-401",
        title: "Advanced Biotechnology",
        level: COURSE_LEVELS.FOURTH_YEAR,
        topics: [
          "Advanced genetic engineering",
          "Genome editing principles",
          "Synthetic biology",
          "Bioreactor design",
          "Advanced fermentation technology",
          "Biotechnology product development",
          "Biotechnology regulation",
          "Advanced biotechnological research",
        ],
      },
      {
        id: "btc-pg",
        title: "Advanced Biotechnology Research",
        level: COURSE_LEVELS.POSTGRADUATE,
        topics: [
          "Advanced molecular biotechnology",
          "Synthetic biology research",
          "Bioprocess optimisation",
          "Advanced genome engineering",
          "Biopharmaceutical biotechnology",
          "Translational biotechnology",
        ],
      },
      {
        id: "btc-research",
        title: "Biotechnology Research Methods",
        level: COURSE_LEVELS.RESEARCH,
        topics: [
          "Biotechnology research design",
          "Molecular laboratory methods",
          "Bioprocess experimental design",
          "Biotechnology data analysis",
          "Research reproducibility",
          "Scientific publication",
        ],
      },
    ],
  },

  {
    id: "molecular-biology",
    name: "Molecular Biology",
    description:
      "The study of biological processes at the molecular level, particularly DNA, RNA, proteins and their interactions.",
    category: "Applied Science",
    courses: [
      {
        id: "molecular-biology-foundation",
        title: "Introduction to Molecular Biology",
        level: COURSE_LEVELS.FOUNDATION,
        topics: [
          "Introduction to molecular biology",
          "DNA and RNA structure",
          "Genes and chromosomes",
          "Central dogma of molecular biology",
          "DNA replication",
          "Transcription",
          "Translation",
          "Protein structure",
        ],
      },
      {
        id: "mol-101",
        title: "Principles of Molecular Biology",
        level: COURSE_LEVELS.FIRST_YEAR,
        topics: [
          "Molecular organisation of cells",
          "Nucleic acid structure",
          "DNA replication mechanisms",
          "RNA synthesis",
          "Protein synthesis",
          "Gene organisation",
          "Gene expression",
          "Molecular interactions",
        ],
      },
      {
        id: "mol-201",
        title: "Molecular Genetics",
        level: COURSE_LEVELS.SECOND_YEAR,
        topics: [
          "Gene regulation",
          "Operon systems",
          "DNA mutations and repair",
          "Recombination",
          "Chromatin organisation",
          "RNA processing",
          "Protein synthesis regulation",
          "Molecular genetic techniques",
        ],
      },
      {
        id: "mol-301",
        title: "Advanced Molecular Biology",
        level: COURSE_LEVELS.THIRD_YEAR,
        topics: [
          "Molecular signalling",
          "Gene expression regulation",
          "Epigenetic mechanisms",
          "Molecular interactions",
          "Protein targeting",
          "Molecular disease mechanisms",
          "Genomics",
          "Transcriptomics",
        ],
      },
      {
        id: "mol-401",
        title: "Molecular Biology Applications",
        level: COURSE_LEVELS.FOURTH_YEAR,
        topics: [
          "Molecular diagnostics",
          "DNA sequencing technologies",
          "Molecular cloning",
          "Gene editing",
          "Molecular cancer biology",
          "Molecular virology",
          "Molecular biotechnology",
          "Advanced molecular research methods",
        ],
      },
      {
        id: "mol-pg",
        title: "Advanced Molecular Research",
        level: COURSE_LEVELS.POSTGRADUATE,
        topics: [
          "Advanced gene regulation",
          "Functional genomics",
          "Molecular systems biology",
          "Advanced genome editing",
          "RNA biology",
          "Molecular disease research",
        ],
      },
      {
        id: "mol-research",
        title: "Molecular Biology Research Methods",
        level: COURSE_LEVELS.RESEARCH,
        topics: [
          "Molecular experimental design",
          "Nucleic acid extraction",
          "PCR and sequencing",
          "Molecular data analysis",
          "Gene expression analysis",
          "Scientific research reporting",
        ],
      },
    ],
  },
];  {
    id: "biomedical-science",
    name: "Biomedical Science",
    description:
      "The study of human biology, disease mechanisms, laboratory diagnosis and scientific approaches to healthcare.",
    category: "Medical Science",
    courses: [
      {
        id: "biomedical-foundation",
        title: "Introduction to Biomedical Science",
        level: COURSE_LEVELS.FOUNDATION,
        topics: [
          "Introduction to biomedical science",
          "Organisation of the human body",
          "Human cells and tissues",
          "Basic human physiology",
          "Introduction to disease",
          "Microorganisms and human health",
          "Clinical laboratory science",
          "Medical research principles",
        ],
      },
      {
        id: "bms-101",
        title: "Foundations of Biomedical Science",
        level: COURSE_LEVELS.FIRST_YEAR,
        topics: [
          "Human biology",
          "Basic medical microbiology",
          "Introduction to human anatomy",
          "Introduction to human physiology",
          "Biochemistry for biomedical science",
          "Cell and tissue biology",
          "Medical terminology",
          "Laboratory safety and quality",
        ],
      },
      {
        id: "bms-201",
        title: "Human Disease and Laboratory Science",
        level: COURSE_LEVELS.SECOND_YEAR,
        topics: [
          "General pathology",
          "Clinical biochemistry",
          "Haematology principles",
          "Medical microbiology",
          "Immunology",
          "Clinical specimen handling",
          "Laboratory diagnostic methods",
          "Quality assurance",
        ],
      },
      {
        id: "bms-301",
        title: "Clinical Biomedical Science",
        level: COURSE_LEVELS.THIRD_YEAR,
        topics: [
          "Clinical haematology",
          "Clinical immunology",
          "Clinical microbiology",
          "Clinical biochemistry",
          "Histopathology",
          "Molecular diagnostics",
          "Diagnostic interpretation",
          "Laboratory management",
        ],
      },
      {
        id: "bms-401",
        title: "Advanced Biomedical Science",
        level: COURSE_LEVELS.FOURTH_YEAR,
        topics: [
          "Advanced clinical diagnostics",
          "Molecular pathology",
          "Advanced haematological investigations",
          "Medical laboratory research",
          "Clinical genomics",
          "Translational medicine",
          "Biomedical data interpretation",
          "Research project development",
        ],
      },
      {
        id: "bms-pg",
        title: "Advanced Biomedical Research",
        level: COURSE_LEVELS.POSTGRADUATE,
        topics: [
          "Advanced disease mechanisms",
          "Clinical molecular biology",
          "Advanced diagnostic technologies",
          "Translational biomedical research",
          "Clinical research methodology",
          "Advanced laboratory quality systems",
        ],
      },
      {
        id: "bms-research",
        title: "Biomedical Research Methods",
        level: COURSE_LEVELS.RESEARCH,
        topics: [
          "Clinical research design",
          "Laboratory investigation methods",
          "Diagnostic test evaluation",
          "Biomedical statistics",
          "Research ethics",
          "Scientific communication",
        ],
      },
    ],
  },

  {
    id: "anatomy",
    name: "Anatomy",
    description:
      "The scientific study of the structure and organisation of the human body and its systems.",
    category: "Medical Science",
    courses: [
      {
        id: "anatomy-foundation",
        title: "Introduction to Human Anatomy",
        level: COURSE_LEVELS.FOUNDATION,
        topics: [
          "Introduction to anatomy",
          "Anatomical terminology",
          "Body organisation",
          "Anatomical positions and planes",
          "Cells and tissues",
          "Skeletal system",
          "Muscular system",
          "Major body organs",
        ],
      },
      {
        id: "ant-101",
        title: "General Human Anatomy",
        level: COURSE_LEVELS.FIRST_YEAR,
        topics: [
          "Anatomical terminology",
          "Basic histology",
          "Skeletal anatomy",
          "Muscular anatomy",
          "Introduction to neuroanatomy",
          "Cardiovascular anatomy",
          "Respiratory anatomy",
          "Digestive anatomy",
        ],
      },
      {
        id: "ant-201",
        title: "Regional Anatomy",
        level: COURSE_LEVELS.SECOND_YEAR,
        topics: [
          "Upper limb anatomy",
          "Lower limb anatomy",
          "Thoracic anatomy",
          "Abdominal anatomy",
          "Pelvic anatomy",
          "Head and neck anatomy",
          "Spinal anatomy",
          "Regional neurovascular structures",
        ],
      },
      {
        id: "ant-301",
        title: "Systemic and Neuroanatomy",
        level: COURSE_LEVELS.THIRD_YEAR,
        topics: [
          "Central nervous system",
          "Peripheral nervous system",
          "Autonomic nervous system",
          "Cardiovascular system",
          "Respiratory system",
          "Digestive system",
          "Urinary and reproductive systems",
          "Endocrine anatomy",
        ],
      },
      {
        id: "ant-401",
        title: "Advanced Human Anatomy",
        level: COURSE_LEVELS.FOURTH_YEAR,
        topics: [
          "Advanced neuroanatomy",
          "Developmental anatomy",
          "Comparative anatomy",
          "Clinical anatomy",
          "Radiological anatomy",
          "Advanced histology",
          "Anatomical variations",
          "Anatomical research methods",
        ],
      },
      {
        id: "ant-pg",
        title: "Advanced Anatomical Sciences",
        level: COURSE_LEVELS.POSTGRADUATE,
        topics: [
          "Advanced neuroanatomy",
          "Clinical and applied anatomy",
          "Developmental anatomy research",
          "Advanced histological methods",
          "Anatomical imaging",
          "Anatomical variation research",
        ],
      },
      {
        id: "ant-research",
        title: "Anatomical Research Methods",
        level: COURSE_LEVELS.RESEARCH,
        topics: [
          "Anatomical research design",
          "Histological preparation",
          "Microscopic tissue analysis",
          "Anatomical imaging methods",
          "Morphometric analysis",
          "Research ethics and reporting",
        ],
      },
    ],
  },  {
    id: "physiology",
    name: "Physiology",
    description:
      "The scientific study of how living organisms and their organs, tissues and cells function.",
    category: "Medical Science",
    courses: [
      {
        id: "physiology-foundation",
        title: "Introduction to Human Physiology",
        level: COURSE_LEVELS.FOUNDATION,
        topics: [
          "Introduction to physiology",
          "Homeostasis",
          "Cellular physiology",
          "Blood and body fluids",
          "Nerve and muscle function",
          "Cardiovascular physiology",
          "Respiratory physiology",
          "Digestive physiology",
        ],
      },
      {
        id: "phy-101",
        title: "General Human Physiology",
        level: COURSE_LEVELS.FIRST_YEAR,
        topics: [
          "Principles of human physiology",
          "Cell membrane physiology",
          "Homeostatic regulation",
          "Blood physiology",
          "Muscle physiology",
          "Nerve physiology",
          "Cardiovascular physiology",
          "Introduction to endocrine physiology",
        ],
      },
      {
        id: "phy-201",
        title: "Systemic Physiology",
        level: COURSE_LEVELS.SECOND_YEAR,
        topics: [
          "Cardiac cycle",
          "Blood pressure regulation",
          "Respiratory mechanics",
          "Gas exchange",
          "Renal filtration",
          "Fluid and electrolyte balance",
          "Gastrointestinal function",
          "Endocrine regulation",
        ],
      },
      {
        id: "phy-301",
        title: "Advanced Human Physiology",
        level: COURSE_LEVELS.THIRD_YEAR,
        topics: [
          "Neurophysiology",
          "Advanced cardiovascular physiology",
          "Exercise physiology",
          "Reproductive physiology",
          "Renal physiology",
          "Metabolic regulation",
          "Thermoregulation",
          "Integrated organ-system physiology",
        ],
      },
      {
        id: "phy-401",
        title: "Applied and Clinical Physiology",
        level: COURSE_LEVELS.FOURTH_YEAR,
        topics: [
          "Clinical cardiovascular physiology",
          "Clinical respiratory physiology",
          "Neuroendocrine regulation",
          "Pathophysiology",
          "Exercise and sports physiology",
          "Environmental physiology",
          "Physiological measurement",
          "Advanced physiological research",
        ],
      },
      {
        id: "phy-pg",
        title: "Advanced Physiological Sciences",
        level: COURSE_LEVELS.POSTGRADUATE,
        topics: [
          "Advanced neurophysiology",
          "Integrative physiology",
          "Molecular physiology",
          "Advanced cardiovascular regulation",
          "Clinical pathophysiology",
          "Experimental physiology",
        ],
      },
      {
        id: "phy-research",
        title: "Physiology Research Methods",
        level: COURSE_LEVELS.RESEARCH,
        topics: [
          "Physiological experimental design",
          "Physiological measurements",
          "Biological signal analysis",
          "Human research ethics",
          "Physiological data analysis",
          "Scientific research reporting",
        ],
      },
    ],
  },

  {
    id: "immunology",
    name: "Immunology",
    description:
      "The study of the immune system, immune responses, host defence and immune-related disorders.",
    category: "Medical Science",
    courses: [
      {
        id: "immunology-foundation",
        title: "Introduction to Immunology",
        level: COURSE_LEVELS.FOUNDATION,
        topics: [
          "Introduction to the immune system",
          "Innate immunity",
          "Adaptive immunity",
          "White blood cells",
          "Antigens and antibodies",
          "Lymphatic system",
          "Immune memory",
          "Vaccination principles",
        ],
      },
      {
        id: "imm-101",
        title: "Principles of Immunology",
        level: COURSE_LEVELS.FIRST_YEAR,
        topics: [
          "History of immunology",
          "Immune system organisation",
          "Cells of the immune system",
          "Primary and secondary lymphoid organs",
          "Antigens and immunogens",
          "Antibody structure",
          "Innate immune responses",
          "Adaptive immune responses",
        ],
      },
      {
        id: "imm-201",
        title: "Cellular and Molecular Immunology",
        level: COURSE_LEVELS.SECOND_YEAR,
        topics: [
          "Antigen recognition",
          "B-cell development",
          "T-cell development",
          "Major histocompatibility complex",
          "Antigen presentation",
          "Cytokines and chemokines",
          "Complement system",
          "Immune signalling",
        ],
      },
      {
        id: "imm-301",
        title: "Clinical Immunology",
        level: COURSE_LEVELS.THIRD_YEAR,
        topics: [
          "Hypersensitivity reactions",
          "Autoimmune disorders",
          "Immunodeficiency",
          "Transplantation immunology",
          "Tumour immunology",
          "Immunological diagnosis",
          "Vaccine immunology",
          "Host-pathogen interactions",
        ],
      },
      {
        id: "imm-401",
        title: "Advanced Immunology",
        level: COURSE_LEVELS.FOURTH_YEAR,
        topics: [
          "Advanced cellular immunology",
          "Mucosal immunity",
          "Molecular immunology",
          "Immunotherapy",
          "Cancer immunology",
          "Advanced vaccine development",
          "Immunological research methods",
          "Emerging immunological technologies",
        ],
      },
      {
        id: "imm-pg",
        title: "Advanced Immunological Research",
        level: COURSE_LEVELS.POSTGRADUATE,
        topics: [
          "Advanced immune regulation",
          "Immunogenomics",
          "Systems immunology",
          "Advanced immunotherapy",
          "Translational immunology",
          "Advanced vaccine research",
        ],
      },
      {
        id: "imm-research",
        title: "Immunology Research Methods",
        level: COURSE_LEVELS.RESEARCH,
        topics: [
          "Immunological experimental design",
          "ELISA principles",
          "Flow cytometry principles",
          "Antibody detection methods",
          "Immune response analysis",
          "Immunological data interpretation",
        ],
      },
    ],
  },
];

/**
 * Number of disciplines in this dataset.
 */
export const appliedDisciplineCount = appliedDisciplines.length;

/**
 * Retrieve an applied discipline.
 */
export function getAppliedDiscipline(disciplineId) {
  return (
    appliedDisciplines.find(
      (discipline) => discipline.id === disciplineId
    ) || null
  );
}

/**
 * Retrieve all courses in a discipline.
 */
export function getAppliedCourses(disciplineId) {
  return getAppliedDiscipline(disciplineId)?.courses || [];
}

/**
 * Retrieve courses by academic level.
 */
export function getAppliedCoursesByLevel(level) {
  return appliedDisciplines.flatMap((discipline) =>
    discipline.courses
      .filter((course) => course.level === level)
      .map((course) => ({
        ...course,
        disciplineId: discipline.id,
        disciplineName: discipline.name,
      }))
  );
}

/**
 * Retrieve an individual course.
 */
export function getAppliedCourse(courseId) {
  for (const discipline of appliedDisciplines) {
    const course = discipline.courses.find(
      (item) => item.id === courseId
    );

    if (course) {
      return {
        ...course,
        disciplineId: discipline.id,
        disciplineName: discipline.name,
      };
    }
  }

  return null;
}

/**
 * Generate a standard BIOVERSE course outline.
 */
export function buildAppliedCourse(courseId) {
  const course = getAppliedCourse(courseId);

  if (!course) return null;

  return createCourse({
    metadata: {
      id: course.id,
      title: course.title,
      disciplineId: course.disciplineId,
      level: course.level,
      category: "Applied Science",
      status: "draft",
    },

    introduction: {
      overview: course.description || course.title,
    },

    learningObjectives: course.topics.map(
      (topic) =>
        `Understand and explain ${topic.toLowerCase()}.`
    ),

    modules: course.topics.map((topic, index) => ({
      id: `${course.id}-module-${index + 1}`,
      title: topic,
      description: `Study of ${topic.toLowerCase()}.`,
      order: index + 1,
      estimatedHours: 2,

      objectives: [
        `Explain the principles of ${topic.toLowerCase()}.`,
        `Apply scientific knowledge of ${topic.toLowerCase()}.`,
      ],

      lessons: [
        {
          id: `${course.id}-lesson-${index + 1}`,
          title: topic,
          description: `An introduction to ${topic.toLowerCase()}.`,
          order: 1,
          type: "lecture",
          durationMinutes: 45,

          learningObjectives: [
            `Understand ${topic.toLowerCase()}.`,
          ],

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
    })),
  });
}

export default appliedDisciplines;