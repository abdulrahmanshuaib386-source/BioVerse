// src/data/practicalContent.js

// --------------------------------------------------
// 1. PRACTICAL CATEGORIES
// --------------------------------------------------

export const PRACTICAL_CATEGORIES = {
  MICROSCOPY: "Microscopy",
  MICROBIOLOGY: "Microbiology",
  BIOCHEMISTRY: "Biochemistry",
  BOTANY: "Botany",
  ZOOLOGY: "Zoology",
  ANATOMY: "Anatomy and Physiology",
  GENETICS: "Genetics and Molecular Biology",
  ECOLOGY: "Ecology and Environmental Biology",
  BIOTECHNOLOGY: "Biotechnology",
  BIOINFORMATICS: "Bioinformatics",
  GENERAL: "General Laboratory Skills"
};

// --------------------------------------------------
// 2. PRACTICAL DIFFICULTY LEVELS
// --------------------------------------------------

export const PRACTICAL_LEVELS = [
  "foundation",
  "100L",
  "200L",
  "300L",
  "400L",
  "postgraduate",
  "research"
];

// --------------------------------------------------
// 3. STANDARD PRACTICAL STRUCTURE
// --------------------------------------------------

export const STANDARD_PRACTICAL_STRUCTURE = {
  id: "",
  title: "",
  discipline: "",
  category: PRACTICAL_CATEGORIES.GENERAL,
  level: "foundation",

  overview: "",
  aim: "",
  objectives: [],

  scientificPrinciple: "",

  materials: [],
  equipment: [],
  specimens: [],

  safetyRequirements: [],

  procedure: [],

  observations: [],

  expectedResults: [],

  interpretation: [],

  discussionQuestions: [],

  conclusion: "",

  limitations: [],

  references: [],

  estimatedDuration: 0,

  supervisionRequired: true,

  riskLevel: "low",

  status: "draft"
};

// --------------------------------------------------
// 4. PRACTICAL BUILDER
// --------------------------------------------------

export function createPractical(data = {}) {
  return {
    ...STANDARD_PRACTICAL_STRUCTURE,
    ...data,

    objectives: [...(data.objectives || [])],
    materials: [...(data.materials || [])],
    equipment: [...(data.equipment || [])],
    specimens: [...(data.specimens || [])],
    safetyRequirements: [...(data.safetyRequirements || [])],
    procedure: [...(data.procedure || [])],
    observations: [...(data.observations || [])],
    expectedResults: [...(data.expectedResults || [])],
    interpretation: [...(data.interpretation || [])],
    discussionQuestions: [...(data.discussionQuestions || [])],
    limitations: [...(data.limitations || [])],
    references: [...(data.references || [])]
  };
}

// --------------------------------------------------
// 5. GENERAL LABORATORY SAFETY
// --------------------------------------------------

export const GENERAL_LABORATORY_SAFETY = [
  {
    id: "lab-safety-001",
    title: "Personal Protective Equipment",
    guidance:
      "Use appropriate laboratory coats, gloves and eye protection according to the activity and institutional rules."
  },
  {
    id: "lab-safety-002",
    title: "Hand Hygiene",
    guidance:
      "Wash hands before and after laboratory activities and whenever contamination may have occurred."
  },
  {
    id: "lab-safety-003",
    title: "Specimen Handling",
    guidance:
      "Treat biological specimens as potentially hazardous. Follow approved handling, labelling and disposal procedures."
  },
  {
    id: "lab-safety-004",
    title: "Chemical Safety",
    guidance:
      "Read chemical labels and safety data sheets. Use chemicals only with appropriate training and supervision."
  },
  {
    id: "lab-safety-005",
    title: "Laboratory Equipment",
    guidance:
      "Inspect equipment before use and follow the manufacturer's instructions and laboratory procedures."
  },
  {
    id: "lab-safety-006",
    title: "Waste Disposal",
    guidance:
      "Separate biological, chemical, sharps and general waste according to institutional disposal requirements."
  },
  {
    id: "lab-safety-007",
    title: "Incident Reporting",
    guidance:
      "Report spills, injuries, equipment failures and suspected exposure immediately to the laboratory supervisor."
  },
  {
    id: "lab-safety-008",
    title: "Food and Drinks",
    guidance:
      "Do not eat, drink or store food in laboratory work areas."
  }
];

// --------------------------------------------------
// 6. FOUNDATIONAL PRACTICAL GUIDES
// --------------------------------------------------

export const foundationalPracticals = [

  createPractical({
    id: "microscope-introduction",
    title: "Introduction to the Light Microscope",
    discipline: "Cell Biology",
    category: PRACTICAL_CATEGORIES.MICROSCOPY,
    level: "foundation",

    overview:
      "An introduction to the parts, functions and basic operation of a compound light microscope.",

    aim:
      "To understand the structure and basic operation of a compound light microscope.",

    objectives: [
      "Identify the major microscope components.",
      "Explain the functions of the different components.",
      "Understand magnification.",
      "Demonstrate appropriate microscope handling.",
      "Recognise the importance of focusing and illumination."
    ],

    scientificPrinciple:
      "A compound light microscope uses visible light and a system of lenses to produce an enlarged image of a specimen.",

    materials: [
      "Prepared teaching slide",
      "Lens tissue",
      "Microscope cleaning solution approved by the laboratory"
    ],

    equipment: [
      "Compound light microscope"
    ],

    specimens: [
      "Prepared non-hazardous teaching specimen"
    ],

    safetyRequirements: [
      "Carry the microscope with both hands.",
      "Place the microscope on a stable surface.",
      "Avoid touching optical surfaces with bare fingers.",
      "Follow the instructor's equipment-handling instructions."
    ],

    procedure: [
      "Identify the eyepiece, objective lenses and revolving nosepiece.",
      "Identify the stage, stage clips and mechanical controls.",
      "Locate the illumination system and focusing controls.",
      "Observe a prepared teaching slide under instructor guidance.",
      "Practise focusing using the appropriate objective.",
      "Record the observations."
    ],

    observations: [
      "Names and positions of microscope components.",
      "Changes in image size at different magnifications.",
      "Differences in image clarity during focusing."
    ],

    expectedResults: [
      "Correct identification of major microscope parts.",
      "Understanding of basic magnification and focusing."
    ],

    interpretation: [
      "Explain how objective and eyepiece magnification combine.",
      "Describe why correct illumination and focusing matter."
    ],

    discussionQuestions: [
      "What is the function of the objective lens?",
      "What is the difference between magnification and resolution?",
      "Why should optical lenses be cleaned with lens tissue?"
    ],

    estimatedDuration: 60,
    supervisionRequired: true
  }),

  createPractical({
    id: "plant-cell-observation",
    title: "Observation of Plant Cells",
    discipline: "Botany",
    category: PRACTICAL_CATEGORIES.BOTANY,
    level: "foundation",

    overview:
      "Observation of plant cell structures using prepared teaching slides or approved classroom specimens.",

    aim:
      "To observe and identify selected structures of plant cells.",

    objectives: [
      "Describe the general structure of a plant cell.",
      "Identify visible cell boundaries.",
      "Recognise the arrangement of cells in plant tissue.",
      "Produce a labelled biological drawing."
    ],

    scientificPrinciple:
      "Plant cells possess characteristic structures, including a cellulose cell wall, plasma membrane, cytoplasm and, in many cells, a large central vacuole and plastids.",

    materials: [
      "Prepared plant tissue slide",
      "Biological drawing sheet",
      "Pencil"
    ],

    equipment: [
      "Compound light microscope"
    ],

    specimens: [
      "Prepared non-hazardous plant tissue slide"
    ],

    safetyRequirements: [
      "Handle glass slides carefully.",
      "Use only approved teaching specimens.",
      "Follow microscope safety instructions."
    ],

    procedure: [
      "Obtain an approved prepared plant tissue slide.",
      "Place the slide correctly on the microscope stage.",
      "Observe the specimen under low magnification.",
      "Adjust focus and illumination.",
      "Observe visible cellular structures.",
      "Produce a neat labelled biological drawing."
    ],

    observations: [
      "Cell arrangement.",
      "Visible cell boundaries.",
      "Differences in shape and size among observed cells."
    ],

    expectedResults: [
      "Recognition of characteristic plant cell features.",
      "A correctly labelled biological drawing."
    ],

    interpretation: [
      "Relate the observed cell structures to their functions.",
      "Explain how plant cell structure differs from animal cell structure."
    ],

    discussionQuestions: [
      "What is the function of the plant cell wall?",
      "Why do plant cells often have a more regular outline?",
      "Which structures may not be visible using a basic light microscope?"
    ],

    estimatedDuration: 60,
    supervisionRequired: true
  }),

  createPractical({
    id: "biological-drawing",
    title: "Biological Drawing and Specimen Observation",
    discipline: "General Biology",
    category: PRACTICAL_CATEGORIES.GENERAL,
    level: "foundation",

    overview:
      "Learning how to observe biological specimens and represent their structures accurately using scientific drawings.",

    aim:
      "To develop accurate biological observation and scientific drawing skills.",

    objectives: [
      "Observe specimens systematically.",
      "Produce clear scientific drawings.",
      "Use appropriate biological labels.",
      "Apply scientific drawing conventions."
    ],

    scientificPrinciple:
      "Scientific drawings communicate observable biological structures clearly and accurately without unnecessary artistic decoration.",

    materials: [
      "Drawing paper",
      "HB pencil",
      "Ruler",
      "Eraser"
    ],

    equipment: [
      "Approved biological specimen",
      "Light microscope where required"
    ],

    specimens: [
      "Approved plant or animal teaching specimen"
    ],

    safetyRequirements: [
      "Handle specimens according to laboratory instructions.",
      "Use appropriate protective equipment.",
      "Do not handle unknown specimens without supervision."
    ],

    procedure: [
      "Observe the specimen carefully.",
      "Identify its major visible structures.",
      "Sketch the overall outline using clear continuous lines.",
      "Add labels using straight ruled lines.",
      "Include a suitable title.",
      "Add magnification or scale information when provided."
    ],

    observations: [
      "Overall shape and structure.",
      "Relative sizes of visible parts.",
      "Distinctive anatomical features."
    ],

    expectedResults: [
      "A clear, proportionate and correctly labelled scientific drawing."
    ],

    interpretation: [
      "Explain the relationship between observed structures and their biological functions."
    ],

    discussionQuestions: [
      "Why should biological drawings avoid unnecessary shading?",
      "Why should label lines not cross one another?",
      "When should a scale bar be included?"
    ],

    estimatedDuration: 45,
    supervisionRequired: false
  }),

  createPractical({
    id: "measurement-and-laboratory-units",
    title: "Scientific Measurement and Laboratory Units",
    discipline: "General Biology",
    category: PRACTICAL_CATEGORIES.GENERAL,
    level: "foundation",

    overview:
      "Introduction to scientific measurement, laboratory units, instrument reading and recording observations.",

    aim:
      "To develop accurate measurement and data-recording skills.",

    objectives: [
      "Recognise common SI units.",
      "Read basic measuring instruments.",
      "Convert selected laboratory units.",
      "Record measurements with appropriate precision.",
      "Distinguish accuracy from precision."
    ],

    scientificPrinciple:
      "Scientific measurements use standard units and appropriate instrument precision to make observations reproducible and comparable.",

    materials: [
      "Measurement recording sheet",
      "Calculator",
      "Laboratory notebook"
    ],

    equipment: [
      "Measuring cylinder",
      "Laboratory balance",
      "Thermometer",
      "Ruler"
    ],

    safetyRequirements: [
      "Use instruments only for their intended purposes.",
      "Keep measuring equipment clean and dry where required.",
      "Follow equipment-specific safety instructions."
    ],

    procedure: [
      "Identify the measurement range and units of each instrument.",
      "Observe the correct reading position.",
      "Record measurements with appropriate units.",
      "Perform assigned unit conversions.",
      "Compare repeated measurements.",
      "Discuss possible sources of measurement error."
    ],

    observations: [
      "Instrument readings.",
      "Differences between repeated measurements.",
      "Appropriate measurement units."
    ],

    expectedResults: [
      "Correctly recorded measurements.",
      "Appropriate use of scientific units.",
      "Recognition of possible measurement errors."
    ],

    interpretation: [
      "Explain the difference between accuracy and precision.",
      "Identify possible sources of systematic and random error."
    ],

    discussionQuestions: [
      "Why are standard units important in science?",
      "What is the difference between mass and weight?",
      "How can instrument precision affect experimental results?"
    ],

    estimatedDuration: 60,
    supervisionRequired: true
  })

];

// --------------------------------------------------
// 7. PRACTICAL COLLECTION STATISTICS
// --------------------------------------------------

export function getFoundationalPracticalCount() {
  return foundationalPracticals.length;
}