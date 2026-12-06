

import { createCourse, COURSE_LEVELS } from "./courseStructure.js";

export const environmentDisciplines = [
  {
    id: "ecology",
    name: "Ecology",
    description:
      "The study of interactions between organisms and their physical and biological environments.",
    category: "Environmental Science",
    courses: [
      {
        id: "ecology-foundation",
        title: "Introduction to Ecology",
        level: COURSE_LEVELS.FOUNDATION,
        topics: [
          "Introduction to ecological science",
          "Levels of ecological organisation",
          "Habitats and ecological niches",
          "Population and communities",
          "Ecosystems",
          "Food chains and food webs",
          "Energy flow",
          "Biodiversity",
        ],
      },
      {
        id: "eco-101",
        title: "Principles of Ecology",
        level: COURSE_LEVELS.FIRST_YEAR,
        topics: [
          "Scope and history of ecology",
          "Ecological factors",
          "Abiotic and biotic factors",
          "Population ecology",
          "Community ecology",
          "Ecosystem organisation",
          "Ecological succession",
          "Biogeochemical cycles",
        ],
      },
      {
        id: "eco-201",
        title: "Population and Community Ecology",
        level: COURSE_LEVELS.SECOND_YEAR,
        topics: [
          "Population growth models",
          "Population regulation",
          "Species interactions",
          "Competition and predation",
          "Mutualism and parasitism",
          "Community structure",
          "Biodiversity measurement",
          "Ecological sampling",
        ],
      },
      {
        id: "eco-301",
        title: "Ecosystem Ecology",
        level: COURSE_LEVELS.THIRD_YEAR,
        topics: [
          "Ecosystem productivity",
          "Energy transfer",
          "Carbon cycle",
          "Nitrogen cycle",
          "Phosphorus cycle",
          "Nutrient cycling",
          "Ecosystem stability",
          "Disturbance and recovery",
        ],
      },
      {
        id: "eco-401",
        title: "Advanced Ecology and Conservation",
        level: COURSE_LEVELS.FOURTH_YEAR,
        topics: [
          "Landscape ecology",
          "Conservation ecology",
          "Restoration ecology",
          "Climate change ecology",
          "Invasion ecology",
          "Applied ecological modelling",
          "Ecosystem management",
          "Advanced ecological research",
        ],
      },
      {
        id: "eco-pg",
        title: "Advanced Ecological Sciences",
        level: COURSE_LEVELS.POSTGRADUATE,
        topics: [
          "Theoretical ecology",
          "Advanced population modelling",
          "Landscape ecology research",
          "Conservation planning",
          "Ecosystem resilience",
          "Global change ecology",
        ],
      },
      {
        id: "eco-research",
        title: "Ecological Research Methods",
        level: COURSE_LEVELS.RESEARCH,
        topics: [
          "Ecological research design",
          "Field sampling methods",
          "Population data analysis",
          "Biodiversity assessment",
          "Ecological statistics",
          "Scientific reporting",
        ],
      },
    ],
  },

  {
    id: "environmental-biology",
    name: "Environmental Biology",
    description:
      "The study of biological processes in the environment, environmental change, pollution and conservation.",
    category: "Environmental Science",
    courses: [
      {
        id: "environment-foundation",
        title: "Introduction to Environmental Biology",
        level: COURSE_LEVELS.FOUNDATION,
        topics: [
          "Introduction to environmental biology",
          "Environmental components",
          "Natural resources",
          "Environmental ecosystems",
          "Biodiversity and conservation",
          "Pollution",
          "Climate and biological systems",
          "Human environmental impacts",
        ],
      },
      {
        id: "env-101",
        title: "Principles of Environmental Biology",
        level: COURSE_LEVELS.FIRST_YEAR,
        topics: [
          "Environmental systems",
          "Environmental organisms",
          "Natural resource management",
          "Environmental pollution",
          "Soil and water biology",
          "Biodiversity",
          "Conservation principles",
          "Environmental health",
        ],
      },
      {
        id: "env-201",
        title: "Environmental Pollution and Biology",
        level: COURSE_LEVELS.SECOND_YEAR,
        topics: [
          "Air pollution",
          "Water pollution",
          "Soil contamination",
          "Heavy metal pollution",
          "Microbial bioremediation",
          "Environmental toxicology",
          "Waste management",
          "Pollution monitoring",
        ],
      },
      {
        id: "env-301",
        title: "Environmental Management",
        level: COURSE_LEVELS.THIRD_YEAR,
        topics: [
          "Environmental impact assessment",
          "Conservation management",
          "Climate change biology",
          "Environmental monitoring",
          "Sustainable development",
          "Ecological restoration",
          "Environmental legislation",
          "Environmental risk assessment",
        ],
      },
      {
        id: "env-401",
        title: "Advanced Environmental Biology",
        level: COURSE_LEVELS.FOURTH_YEAR,
        topics: [
          "Advanced environmental toxicology",
          "Global environmental change",
          "Environmental biotechnology",
          "Ecosystem health assessment",
          "Conservation planning",
          "Environmental modelling",
          "Sustainable resource management",
          "Advanced environmental research",
        ],
      },
      {
        id: "env-pg",
        title: "Advanced Environmental Research",
        level: COURSE_LEVELS.POSTGRADUATE,
        topics: [
          "Environmental systems modelling",
          "Advanced environmental toxicology",
          "Climate change adaptation",
          "Environmental microbiology research",
          "Ecosystem restoration",
          "Environmental policy research",
        ],
      },
      {
        id: "env-research",
        title: "Environmental Research Methods",
        level: COURSE_LEVELS.RESEARCH,
        topics: [
          "Environmental sampling",
          "Environmental laboratory analysis",
          "Pollution measurement",
          "Environmental statistics",
          "Geospatial environmental analysis",
          "Research ethics and reporting",
        ],
      },
    ],
  },
];  {
    id: "marine-biology",
    name: "Marine Biology",
    description:
      "The study of marine organisms, ocean ecosystems, biodiversity, and the biological processes that sustain life in aquatic environments.",
    category: "Environmental and Ecological Sciences",
    courses: [
      {
        id: "marine-biology-foundation",
        title: "Introduction to Marine Biology",
        level: "foundation",
        description: "Foundational concepts of marine life and ocean environments.",
        topics: [
          "Introduction to Marine Biology",
          "Origin and Evolution of Marine Life",
          "Marine Habitats and Ecosystems",
          "Physical and Chemical Properties of Seawater",
          "Marine Biodiversity",
          "Marine Food Chains and Food Webs"
        ]
      },
      {
        id: "marine-biology-100",
        title: "Marine Biology I",
        level: "100L",
        description: "Basic principles of marine organisms and ocean environments.",
        topics: [
          "Introduction to Oceanography",
          "Marine Microorganisms",
          "Marine Algae and Seagrasses",
          "Marine Invertebrates",
          "Marine Vertebrates",
          "Adaptations to Marine Environments"
        ]
      },
      {
        id: "marine-biology-200",
        title: "Marine Biology II",
        level: "200L",
        description: "Marine organism diversity, physiology, and ecological interactions.",
        topics: [
          "Marine Animal Physiology",
          "Marine Plant Biology",
          "Plankton Biology",
          "Coral Reef Biology",
          "Estuarine Biology",
          "Marine Population Ecology"
        ]
      },
      {
        id: "marine-biology-300",
        title: "Marine Biology III",
        level: "300L",
        description: "Advanced study of marine ecosystems and biological processes.",
        topics: [
          "Marine Community Ecology",
          "Deep-Sea Biology",
          "Marine Reproductive Biology",
          "Marine Behaviour",
          "Marine Symbiosis",
          "Marine Conservation Biology"
        ]
      },
      {
        id: "marine-biology-400",
        title: "Marine Biology IV",
        level: "400L",
        description: "Specialised marine science, conservation, and applied research.",
        topics: [
          "Marine Resource Management",
          "Fisheries Biology",
          "Marine Pollution and Toxicology",
          "Climate Change and Ocean Biology",
          "Marine Biotechnology",
          "Marine Research Methods"
        ]
      },
      {
        id: "marine-biology-postgraduate",
        title: "Advanced Marine Biology",
        level: "postgraduate",
        description: "Advanced theories and specialised research in marine biology.",
        topics: [
          "Advanced Marine Ecosystem Dynamics",
          "Marine Molecular Ecology",
          "Ocean Change and Biological Responses",
          "Advanced Marine Conservation",
          "Marine Genomics",
          "Quantitative Marine Ecology"
        ]
      },
      {
        id: "marine-biology-research",
        title: "Marine Biology Research",
        level: "research",
        description: "Research-focused marine biology and scientific investigation.",
        topics: [
          "Marine Research Design",
          "Marine Field Sampling",
          "Marine Laboratory Techniques",
          "Marine Biodiversity Assessment",
          "Marine Data Analysis",
          "Scientific Writing and Publication"
        ]
      }
    ]
  },
  {
    id: "evolutionary-biology",
    name: "Evolutionary Biology",
    description:
      "The study of the origin, diversity, adaptation, and evolutionary relationships of living organisms across generations.",
    category: "Environmental and Ecological Sciences",
    courses: [
      {
        id: "evolutionary-biology-foundation",
        title: "Introduction to Evolutionary Biology",
        level: "foundation",
        description: "Fundamental concepts explaining biological evolution and diversity.",
        topics: [
          "Introduction to Evolution",
          "History of Evolutionary Thought",
          "Evidence for Evolution",
          "Variation and Heredity",
          "Natural Selection",
          "Adaptation and Survival"
        ]
      },
      {
        id: "evolutionary-biology-100",
        title: "Evolutionary Biology I",
        level: "100L",
        description: "Basic evolutionary mechanisms and biological relationships.",
        topics: [
          "Darwinian Evolution",
          "Natural and Artificial Selection",
          "Mutation and Genetic Variation",
          "Basic Population Genetics",
          "Evolutionary Evidence",
          "Introduction to Phylogeny"
        ]
      },
      {
        id: "evolutionary-biology-200",
        title: "Evolutionary Biology II",
        level: "200L",
        description: "Genetic foundations and mechanisms of evolutionary change.",
        topics: [
          "Mendelian Genetics and Evolution",
          "Hardy-Weinberg Equilibrium",
          "Genetic Drift",
          "Gene Flow",
          "Natural Selection Models",
          "Population Differentiation"
        ]
      },
      {
        id: "evolutionary-biology-300",
        title: "Evolutionary Biology III",
        level: "300L",
        description: "Evolutionary processes, speciation, and organismal adaptation.",
        topics: [
          "Speciation and Reproductive Isolation",
          "Molecular Evolution",
          "Coevolution",
          "Sexual Selection",
          "Evolutionary Developmental Biology",
          "Macroevolution"
        ]
      },
      {
        id: "evolutionary-biology-400",
        title: "Evolutionary Biology IV",
        level: "400L",
        description: "Advanced evolutionary theory and its applications.",
        topics: [
          "Phylogenetics and Systematics",
          "Evolutionary Genomics",
          "Human Evolution",
          "Evolution of Behaviour",
          "Evolutionary Ecology",
          "Applied Evolutionary Biology"
        ]
      },
      {
        id: "evolutionary-biology-postgraduate",
        title: "Advanced Evolutionary Biology",
        level: "postgraduate",
        description: "Advanced theoretical and analytical approaches to evolution.",
        topics: [
          "Advanced Population Genetics",
          "Quantitative Evolutionary Genetics",
          "Comparative Evolutionary Analysis",
          "Molecular Phylogenetics",
          "Evolutionary Modelling",
          "Contemporary Evolutionary Theory"
        ]
      },
      {
        id: "evolutionary-biology-research",
        title: "Evolutionary Biology Research",
        level: "research",
        description: "Research methods and investigation of evolutionary processes.",
        topics: [
          "Evolutionary Research Design",
          "Phylogenetic Reconstruction",
          "Genomic Data Analysis",
          "Experimental Evolution",
          "Evolutionary Statistics",
          "Research Publication and Scientific Communication"
        ]
      }
    ]
  },  {
    id: "developmental-biology",
    name: "Developmental Biology",
    description:
      "The study of how organisms grow and develop from fertilisation through embryonic development to maturity.",
    category: "Environmental and Ecological Sciences",
    courses: [
      {
        id: "developmental-biology-foundation",
        title: "Introduction to Developmental Biology",
        level: "foundation",
        topics: [
          "Introduction to Development",
          "Cell Division and Differentiation",
          "Fertilisation",
          "Embryonic Development",
          "Growth and Morphogenesis",
          "Basic Developmental Genetics"
        ]
      },
      {
        id: "developmental-biology-100",
        title: "Developmental Biology I",
        level: "100L",
        topics: [
          "Principles of Development",
          "Gamete Formation",
          "Fertilisation and Cleavage",
          "Gastrulation",
          "Germ Layers",
          "Early Embryonic Development"
        ]
      },
      {
        id: "developmental-biology-200",
        title: "Developmental Biology II",
        level: "200L",
        topics: [
          "Cell Differentiation",
          "Tissue Formation",
          "Organogenesis",
          "Developmental Signalling",
          "Stem Cell Biology",
          "Plant Development"
        ]
      },
      {
        id: "developmental-biology-300",
        title: "Developmental Biology III",
        level: "300L",
        topics: [
          "Molecular Control of Development",
          "Gene Expression in Development",
          "Developmental Pattern Formation",
          "Neural Development",
          "Regeneration and Repair",
          "Developmental Abnormalities"
        ]
      },
      {
        id: "developmental-biology-400",
        title: "Developmental Biology IV",
        level: "400L",
        topics: [
          "Advanced Embryology",
          "Evolutionary Developmental Biology",
          "Developmental Genetics",
          "Stem Cell Applications",
          "Experimental Developmental Biology",
          "Developmental Research Techniques"
        ]
      },
      {
        id: "developmental-biology-postgraduate",
        title: "Advanced Developmental Biology",
        level: "postgraduate",
        topics: [
          "Advanced Developmental Signalling",
          "Molecular Embryology",
          "Developmental Epigenetics",
          "Stem Cell Regulation",
          "Comparative Development",
          "Advanced Imaging Techniques"
        ]
      },
      {
        id: "developmental-biology-research",
        title: "Developmental Biology Research",
        level: "research",
        topics: [
          "Developmental Research Design",
          "Embryological Investigation",
          "Cell and Tissue Imaging",
          "Molecular Developmental Analysis",
          "Experimental Models",
          "Scientific Writing and Publication"
        ]
      }
    ]
  },
  {
    id: "mycology",
    name: "Mycology",
    description:
      "The study of fungi, including their diversity, structure, physiology, genetics, ecology, and applications.",
    category: "Environmental and Ecological Sciences",
    courses: [
      {
        id: "mycology-foundation",
        title: "Introduction to Mycology",
        level: "foundation",
        topics: [
          "Introduction to Fungi",
          "Fungal Classification",
          "Fungal Cell Structure",
          "Fungal Nutrition",
          "Fungal Reproduction",
          "Importance of Fungi"
        ]
      },
      {
        id: "mycology-100",
        title: "Mycology I",
        level: "100L",
        topics: [
          "General Characteristics of Fungi",
          "Fungal Morphology",
          "Fungal Taxonomy",
          "Yeasts and Moulds",
          "Fungal Growth and Nutrition",
          "Introduction to Fungal Ecology"
        ]
      },
      {
        id: "mycology-200",
        title: "Mycology II",
        level: "200L",
        topics: [
          "Fungal Physiology",
          "Fungal Genetics",
          "Fungal Reproductive Structures",
          "Fungal Life Cycles",
          "Fungal-Plant Interactions",
          "Fungal- Animal Interactions"
        ]
      },
      {
        id: "mycology-300",
        title: "Mycology III",
        level: "300L",
        topics: [
          "Medical Mycology",
          "Industrial Mycology",
          "Agricultural Mycology",
          "Fungal Pathogenicity",
          "Mycotoxins",
          "Fungal Identification"
        ]
      },
      {
        id: "mycology-400",
        title: "Mycology IV",
        level: "400L",
        topics: [
          "Advanced Fungal Taxonomy",
          "Molecular Mycology",
          "Fungal Biotechnology",
          "Fungal Disease Management",
          "Environmental Mycology",
          "Mycology Research Methods"
        ]
      },
      {
        id: "mycology-postgraduate",
        title: "Advanced Mycology",
        level: "postgraduate",
        topics: [
          "Advanced Fungal Molecular Biology",
          "Fungal Genomics",
          "Fungal Systematics",
          "Host-Pathogen Interactions",
          "Fungal Biotechnology Applications",
          "Advanced Mycological Research"
        ]
      },
      {
        id: "mycology-research",
        title: "Mycology Research",
        level: "research",
        topics: [
          "Mycological Research Design",
          "Fungal Isolation and Cultivation",
          "Microscopic Identification",
          "Molecular Identification",
          "Fungal Data Analysis",
          "Research Writing and Publication"
        ]
      }
    ]
  }
];

export const environmentDisciplineCount = environmentDisciplines.length;

export function getEnvironmentDiscipline(id) {
  return environmentDisciplines.find((discipline) => discipline.id === id) || null;
}

export function getEnvironmentCourses(id) {
  return getEnvironmentDiscipline(id)?.courses || [];
}

export function getEnvironmentCoursesByLevel(id, level) {
  return getEnvironmentCourses(id).filter((course) => course.level === level);
}

export function getEnvironmentCourse(disciplineId, courseId) {
  return getEnvironmentCourses(disciplineId).find(
    (course) => course.id === courseId
  ) || null;
}

export function buildEnvironmentCourse(disciplineId, courseId) {
  const discipline = getEnvironmentDiscipline(disciplineId);
  const course = getEnvironmentCourse(disciplineId, courseId);

  if (!discipline || !course) return null;

  return createCourse({
    id: course.id,
    title: course.title,
    description: course.description || `${course.title} in ${discipline.name}.`,
    disciplineId: discipline.id,
    disciplineName: discipline.name,
    level: course.level,
    category: discipline.category,
    modules: course.topics.map((topic, index) => ({
      id: `${course.id}-module-${index + 1}`,
      title: topic,
      description: `Study ${topic.toLowerCase()} in ${discipline.name}.`,
      order: index + 1,
      lessons: []
    }))
  });
}

export default environmentDisciplines;