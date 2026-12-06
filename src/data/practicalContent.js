to// src/data/practicalContent.js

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
}// --------------------------------------------------
// 8. ADDITIONAL DISCIPLINE PRACTICALS
// --------------------------------------------------

export const advancedPracticals = [

  createPractical({
    id: "animal-cell-observation",
    title: "Observation of Animal Cells",
    discipline: "Cell Biology",
    category: PRACTICAL_CATEGORIES.ZOOLOGY,
    level: "foundation",
    overview: "Study of animal cell structure using approved prepared teaching slides.",
    aim: "To observe and identify selected structures of animal cells.",
    objectives: [
      "Recognise the general structure of an animal cell.",
      "Identify visible cellular boundaries and components.",
      "Compare animal and plant cells."
    ],
    scientificPrinciple:
      "Animal cells are eukaryotic cells containing membrane-bound organelles and lacking a cellulose cell wall.",
    materials: ["Prepared animal cell slide", "Drawing paper", "Pencil"],
    equipment: ["Compound light microscope"],
    specimens: ["Approved prepared animal cell teaching slide"],
    safetyRequirements: [
      "Use prepared teaching slides.",
      "Handle glass slides carefully.",
      "Follow microscope safety instructions."
    ],
    procedure: [
      "Obtain an approved prepared animal cell slide.",
      "Place it correctly on the microscope stage.",
      "Observe under low magnification.",
      "Adjust focus and illumination.",
      "Record visible features.",
      "Draw and label the observed structures."
    ],
    observations: [
      "Cell shape and arrangement.",
      "Visible cell boundaries.",
      "Differences between observed animal cells."
    ],
    expectedResults: [
      "Identification of selected animal cell features.",
      "A labelled scientific drawing."
    ],
    interpretation: [
      "Explain why animal cells do not possess cellulose cell walls.",
      "Compare the observed animal cells with plant cells."
    ],
    discussionQuestions: [
      "What is the function of the cell membrane?",
      "Why may some organelles not be visible under a light microscope?",
      "State two differences between plant and animal cells."
    ],
    estimatedDuration: 60,
    supervisionRequired: true
  }),

  createPractical({
    id: "osmosis-demonstration",
    title: "Demonstration of Osmosis",
    discipline: "Cell Biology",
    category: PRACTICAL_CATEGORIES.BIOCHEMISTRY,
    level: "100L",
    overview: "Investigation of water movement across a selectively permeable membrane using an approved classroom demonstration.",
    aim: "To demonstrate the principle of osmosis.",
    objectives: [
      "Define osmosis.",
      "Explain water movement across selectively permeable membranes.",
      "Compare observations under different solution conditions.",
      "Relate osmosis to biological systems."
    ],
    scientificPrinciple:
      "Osmosis is the net movement of water across a selectively permeable membrane from a region of higher water potential to a region of lower water potential.",
    materials: [
      "Approved demonstration materials",
      "Labelled solution containers",
      "Observation sheet"
    ],
    equipment: [
      "Measuring cylinder",
      "Balance where appropriate",
      "Timer"
    ],
    specimens: ["Approved plant tissue demonstration material"],
    safetyRequirements: [
      "Use only instructor-approved solutions.",
      "Do not taste experimental materials.",
      "Dispose of materials according to laboratory instructions."
    ],
    procedure: [
      "Observe the demonstration setup.",
      "Record the initial appearance or measurement of the specimen.",
      "Observe the specimen under the assigned solution conditions.",
      "Record the changes shown during the demonstration.",
      "Compare the observations.",
      "Explain the results using water potential."
    ],
    observations: [
      "Changes in specimen appearance.",
      "Differences between solution conditions.",
      "Changes in recorded measurements."
    ],
    expectedResults: [
      "Recognition that water movement depends on differences in water potential."
    ],
    interpretation: [
      "Relate the observations to hypotonic, isotonic and hypertonic conditions."
    ],
    discussionQuestions: [
      "What is osmosis?",
      "What is a selectively permeable membrane?",
      "How does osmosis help maintain plant cell turgidity?"
    ],
    estimatedDuration: 60,
    supervisionRequired: true
  }),

  createPractical({
    id: "enzyme-activity-demonstration",
    title: "Demonstration of Enzyme Activity",
    discipline: "Biochemistry",
    category: PRACTICAL_CATEGORIES.BIOCHEMISTRY,
    level: "100L",
    overview: "Study of how enzymes influence biological reactions through an instructor-approved demonstration.",
    aim: "To understand the basic principles of enzyme activity.",
    objectives: [
      "Explain enzyme function.",
      "Describe substrate specificity.",
      "Identify factors affecting enzyme activity.",
      "Interpret demonstration results."
    ],
    scientificPrinciple:
      "Enzymes are biological catalysts that increase reaction rates by lowering activation energy without being consumed in the reaction.",
    materials: [
      "Approved enzyme demonstration materials",
      "Observation sheet"
    ],
    equipment: [
      "Thermometer",
      "Timer",
      "Measuring equipment"
    ],
    safetyRequirements: [
      "Use only approved demonstration materials.",
      "Avoid contact with unknown biological materials.",
      "Follow instructor guidance."
    ],
    procedure: [
      "Review the demonstration variables.",
      "Observe the control condition.",
      "Observe the instructor's comparison of selected conditions.",
      "Record the visible or measured outcomes.",
      "Compare the results.",
      "Explain the influence of the tested variable."
    ],
    observations: [
      "Differences between demonstration conditions.",
      "Changes in reaction indicators.",
      "Recorded observations."
    ],
    expectedResults: [
      "Understanding that enzyme activity can be influenced by environmental conditions."
    ],
    interpretation: [
      "Explain the effects of temperature, pH and substrate concentration on enzyme activity."
    ],
    discussionQuestions: [
      "What is an enzyme?",
      "What is an active site?",
      "Why can extreme temperatures affect enzyme activity?"
    ],
    estimatedDuration: 60,
    supervisionRequired: true
  }),

  createPractical({
    id: "dna-structure-model",
    title: "Study of DNA Structure",
    discipline: "Genetics",
    category: PRACTICAL_CATEGORIES.GENETICS,
    level: "100L",
    overview: "Study of DNA organisation and complementary base pairing using educational models.",
    aim: "To understand the structural organisation of DNA.",
    objectives: [
      "Identify the components of a nucleotide.",
      "Describe the DNA double helix.",
      "Explain complementary base pairing.",
      "Relate DNA structure to genetic information."
    ],
    scientificPrinciple:
      "DNA consists of two antiparallel nucleotide strands held together by complementary base pairing between nitrogenous bases.",
    materials: [
      "DNA educational model",
      "DNA structure diagram",
      "Recording sheet"
    ],
    equipment: ["Molecular model kit where available"],
    safetyRequirements: [
      "Use educational models only.",
      "Follow normal classroom and laboratory handling rules."
    ],
    procedure: [
      "Observe the DNA model.",
      "Identify the sugar-phosphate backbone.",
      "Identify the four nitrogenous bases.",
      "Examine complementary base pairing.",
      "Draw and label a simplified DNA structure."
    ],
    observations: [
      "Nucleotide arrangement.",
      "Complementary base pairs.",
      "Double-stranded organisation."
    ],
    expectedResults: [
      "A correctly labelled representation of DNA structure."
    ],
    interpretation: [
      "Explain how complementary base pairing supports DNA replication."
    ],
    discussionQuestions: [
      "What are the components of a nucleotide?",
      "Which bases pair together in DNA?",
      "Why is DNA described as antiparallel?"
    ],
    estimatedDuration: 45,
    supervisionRequired: false
  }),

  createPractical({
    id: "bioinformatics-sequence-exploration",
    title: "Introduction to Biological Sequence Analysis",
    discipline: "Bioinformatics",
    category: PRACTICAL_CATEGORIES.BIOINFORMATICS,
    level: "200L",
    overview: "Introduction to examining biological sequence data using approved public educational datasets and software.",
    aim: "To understand the basic organisation and interpretation of biological sequences.",
    objectives: [
      "Recognise DNA and protein sequence formats.",
      "Identify sequence characters.",
      "Understand sequence length and composition.",
      "Interpret a basic sequence comparison."
    ],
    scientificPrinciple:
      "Bioinformatics applies computational methods to biological data, allowing researchers to organise, compare and interpret biological sequences.",
    materials: [
      "Sample educational sequence dataset",
      "Computer or approved mobile device",
      "Observation sheet"
    ],
    equipment: [
      "Approved sequence analysis software or educational platform"
    ],
    safetyRequirements: [
      "Use trusted educational data sources.",
      "Do not upload private or identifiable human genetic data.",
      "Follow software and institutional data policies."
    ],
    procedure: [
      "Open the approved educational sequence dataset.",
      "Identify the sequence type.",
      "Observe the sequence length.",
      "Examine the nucleotide or amino acid composition.",
      "Compare the provided educational sequences.",
      "Record similarities and differences."
    ],
    observations: [
      "Sequence length.",
      "Sequence composition.",
      "Observed similarities and differences."
    ],
    expectedResults: [
      "A basic sequence comparison report."
    ],
    interpretation: [
      "Explain what sequence similarity may indicate and why it does not automatically prove identical biological function."
    ],
    discussionQuestions: [
      "What is a biological sequence?",
      "What is sequence alignment?",
      "Why is biological context important when interpreting sequence similarity?"
    ],
    estimatedDuration: 90,
    supervisionRequired: false
  })

];
// --------------------------------------------------
// 9. COMBINE PRACTICAL COLLECTIONS
// --------------------------------------------------

export const ALL_PRACTICALS = [
  ...foundationalPracticals,
  ...advancedPracticals
];

// --------------------------------------------------
// 10. PRACTICAL ACCESS FUNCTIONS
// --------------------------------------------------

export function getAllPracticals() {
  return ALL_PRACTICALS;
}

export function getPracticalById(id) {
  return ALL_PRACTICALS.find(
    (practical) => practical.id === id
  ) || null;
}

export function getPracticalsByDiscipline(discipline) {
  return ALL_PRACTICALS.filter(
    (practical) =>
      practical.discipline.toLowerCase() === discipline.toLowerCase()
  );
}

export function getPracticalsByCategory(category) {
  return ALL_PRACTICALS.filter(
    (practical) => practical.category === category
  );
}

export function getPracticalsByLevel(level) {
  return ALL_PRACTICALS.filter(
    (practical) => practical.level === level
  );
}

// --------------------------------------------------
// 11. PRACTICAL SEARCH
// --------------------------------------------------

export function searchPracticals(query) {
  const term = query?.trim().toLowerCase();

  if (!term) return ALL_PRACTICALS;

  return ALL_PRACTICALS.filter((practical) => {
    const searchable = [
      practical.title,
      practical.discipline,
      practical.category,
      practical.level,
      practical.overview,
      practical.aim,
      ...practical.objectives
    ];

    return searchable
      .filter(Boolean)
      .some((value) => value.toLowerCase().includes(term));
  });
}

// --------------------------------------------------
// 12. PRACTICAL STATISTICS
// --------------------------------------------------

export function getPracticalStatistics() {
  const categories = [
    ...new Set(ALL_PRACTICALS.map((item) => item.category))
  ];

  const levels = [
    ...new Set(ALL_PRACTICALS.map((item) => item.level))
  ];

  return {
    totalPracticals: ALL_PRACTICALS.length,

    totalDisciplines: [
      ...new Set(ALL_PRACTICALS.map((item) => item.discipline))
    ].length,

    totalCategories: categories.length,

    practicalsByCategory: Object.fromEntries(
      categories.map((category) => [
        category,
        ALL_PRACTICALS.filter(
          (item) => item.category === category
        ).length
      ])
    ),

    practicalsByLevel: Object.fromEntries(
      levels.map((level) => [
        level,
        ALL_PRACTICALS.filter(
          (item) => item.level === level
        ).length
      ])
    )
  };
}

// --------------------------------------------------
// 13. PRACTICAL VALIDATION
// --------------------------------------------------

export function validatePracticals() {
  const errors = [];
  const ids = new Set();

  ALL_PRACTICALS.forEach((practical) => {
    if (!practical.id) {
      errors.push("A practical is missing its ID.");
    } else if (ids.has(practical.id)) {
      errors.push(`Duplicate practical ID: ${practical.id}`);
    } else {
      ids.add(practical.id);
    }

    if (!practical.title) {
      errors.push(`Practical ${practical.id} has no title.`);
    }

    if (!practical.aim) {
      errors.push(`${practical.title} has no aim.`);
    }

    if (!Array.isArray(practical.procedure)) {
      errors.push(`${practical.title} has an invalid procedure.`);
    }

    if (!Array.isArray(practical.safetyRequirements)) {
      errors.push(`${practical.title} has no valid safety guidance.`);
    }
  });

  return {
    valid: errors.length === 0,
    errors,
    totalPracticals: ALL_PRACTICALS.length
  };
}

// --------------------------------------------------
// 14. DEFAULT EXPORT
// --------------------------------------------------

export default {
  PRACTICAL_CATEGORIES,
  PRACTICAL_LEVELS,
  STANDARD_PRACTICAL_STRUCTURE,
  GENERAL_LABORATORY_SAFETY,
  foundationalPracticals,
  advancedPracticals,
  ALL_PRACTICALS,
  createPractical,
  getAllPracticals,
  getPracticalById,
  getPracticalsByDiscipline,
  getPracticalsByCategory,
  getPracticalsByLevel,
  searchPracticals,
  getPracticalStatistics,
  validatePracticals
};