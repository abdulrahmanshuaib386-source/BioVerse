
import { createCourse, COURSE_LEVELS } from "./courseStructure.js";

export const specialisedDisciplines = [
  {
    id: "parasitology",
    name: "Parasitology",
    description:
      "The study of parasites, their hosts, life cycles, transmission, pathogenicity, diagnosis and control.",
    category: "Specialised Life Sciences",
    courses: [
      {
        id: "parasitology-foundation",
        title: "Introduction to Parasitology",
        level: "foundation",
        topics: [
          "Introduction to Parasites",
          "Types and Classification of Parasites",
          "Parasite-Host Relationships",
          "Basic Parasite Life Cycles",
          "Transmission of Parasitic Diseases",
          "Importance of Parasitology"
        ]
      },
      {
        id: "parasitology-100",
        title: "Parasitology I",
        level: "100L",
        topics: [
          "General Principles of Parasitology",
          "Protozoan Parasites",
          "Helminth Parasites",
          "Arthropod Parasites",
          "Parasite Morphology",
          "Introduction to Parasitic Diseases"
        ]
      },
      {
        id: "parasitology-200",
        title: "Parasitology II",
        level: "200L",
        topics: [
          "Protozoan Biology",
          "Nematodes",
          "Cestodes and Trematodes",
          "Parasite Life Cycles",
          "Host Immune Responses",
          "Epidemiology of Parasitic Infections"
        ]
      },
      {
        id: "parasitology-300",
        title: "Parasitology III",
        level: "300L",
        topics: [
          "Medical Parasitology",
          "Veterinary Parasitology",
          "Vector Biology",
          "Parasite Pathogenesis",
          "Laboratory Diagnosis",
          "Antiparasitic Drug Principles"
        ]
      },
      {
        id: "parasitology-400",
        title: "Parasitology IV",
        level: "400L",
        topics: [
          "Advanced Medical Parasitology",
          "Molecular Parasitology",
          "Parasite Immunology",
          "Parasite Control Strategies",
          "Drug Resistance in Parasites",
          "Parasitological Research Methods"
        ]
      },
      {
        id: "parasitology-postgraduate",
        title: "Advanced Parasitology",
        level: "postgraduate",
        topics: [
          "Advanced Parasite Molecular Biology",
          "Parasite Genomics",
          "Host-Parasite Coevolution",
          "Advanced Diagnostic Parasitology",
          "Parasite Epidemiological Modelling",
          "Emerging Parasitic Diseases"
        ]
      },
      {
        id: "parasitology-research",
        title: "Parasitology Research",
        level: "research",
        topics: [
          "Parasitology Research Design",
          "Parasite Sampling and Preservation",
          "Microscopic Identification",
          "Molecular Parasite Identification",
          "Parasitological Data Analysis",
          "Scientific Writing and Publication"
        ]
      }
    ]
  },
  {
    id: "virology",
    name: "Virology",
    description:
      "The study of viruses, their structures, replication, genetics, evolution, interactions with hosts and prevention of viral diseases.",
    category: "Specialised Life Sciences",
    courses: [
      {
        id: "virology-foundation",
        title: "Introduction to Virology",
        level: "foundation",
        topics: [
          "Introduction to Viruses",
          "History of Virology",
          "Viral Structure",
          "Viral Classification",
          "Basic Viral Replication",
          "Viruses and Living Organisms"
        ]
      },
      {
        id: "virology-100",
        title: "Virology I",
        level: "100L",
        topics: [
          "General Characteristics of Viruses",
          "Viral Morphology",
          "Viral Genomes",
          "DNA and RNA Viruses",
          "Viral Replication Cycles",
          "Introduction to Viral Diseases"
        ]
      },
      {
        id: "virology-200",
        title: "Virology II",
        level: "200L",
        topics: [
          "Viral Attachment and Entry",
          "Viral Genome Replication",
          "Viral Protein Synthesis",
          "Viral Assembly and Release",
          "Bacteriophages",
          "Plant and Animal Viruses"
        ]
      },
      {
        id: "virology-300",
        title: "Virology III",
        level: "300L",
        topics: [
          "Medical Virology",
          "Viral Pathogenesis",
          "Viral Immunology",
          "Antiviral Immunity",
          "Viral Epidemiology",
          "Laboratory Diagnosis of Viral Infections"
        ]
      },
      {
        id: "virology-400",
        title: "Virology IV",
        level: "400L",
        topics: [
          "Molecular Virology",
          "Viral Genetics and Evolution",
          "Emerging and Re-emerging Viruses",
          "Antiviral Drugs and Resistance",
          "Vaccine Development Principles",
          "Advanced Virological Research"
        ]
      },
      {
        id: "virology-postgraduate",
        title: "Advanced Virology",
        level: "postgraduate",
        topics: [
          "Advanced Viral Molecular Biology",
          "Viral Genomics",
          "Host-Virus Interactions",
          "Viral Evolutionary Dynamics",
          "Advanced Viral Diagnostics",
          "Contemporary Virology Research"
        ]
      },
      {
        id: "virology-research",
        title: "Virology Research",
        level: "research",
        topics: [
          "Virology Research Design",
          "Viral Sample Management",
          "Molecular Diagnostic Methods",
          "Viral Sequence Analysis",
          "Virological Data Interpretation",
          "Scientific Writing and Publication"
        ]
      }
    ]
  },  {
    id: "entomology",
    name: "Entomology",
    description:
      "The scientific study of insects, including their classification, anatomy, physiology, behaviour, ecology and economic importance.",
    category: "Specialised Life Sciences",
    courses: [
      {
        id: "entomology-foundation",
        title: "Introduction to Entomology",
        level: "foundation",
        topics: [
          "Introduction to Insects",
          "Insect Classification",
          "Basic Insect Anatomy",
          "Insect Life Cycles",
          "Insect Habitats",
          "Importance of Insects"
        ]
      },
      {
        id: "entomology-100",
        title: "Entomology I",
        level: "100L",
        topics: [
          "General Characteristics of Insects",
          "Insect Morphology",
          "Insect Taxonomy",
          "Insect Development",
          "Insect Reproduction",
          "Introduction to Insect Ecology"
        ]
      },
      {
        id: "entomology-200",
        title: "Entomology II",
        level: "200L",
        topics: [
          "Insect Anatomy and Physiology",
          "Insect Nutrition and Digestion",
          "Insect Nervous and Sensory Systems",
          "Insect Behaviour",
          "Insect Genetics",
          "Insect Population Ecology"
        ]
      },
      {
        id: "entomology-300",
        title: "Entomology III",
        level: "300L",
        topics: [
          "Medical Entomology",
          "Agricultural Entomology",
          "Insect-Plant Interactions",
          "Insect-Vector Relationships",
          "Integrated Pest Management",
          "Economic Importance of Insects"
        ]
      },
      {
        id: "entomology-400",
        title: "Entomology IV",
        level: "400L",
        topics: [
          "Advanced Insect Systematics",
          "Insect Molecular Biology",
          "Insect Toxicology",
          "Biological Pest Control",
          "Insect Conservation",
          "Entomological Research Methods"
        ]
      },
      {
        id: "entomology-postgraduate",
        title: "Advanced Entomology",
        level: "postgraduate",
        topics: [
          "Advanced Insect Physiology",
          "Insect Genomics",
          "Insect Population Modelling",
          "Advanced Vector Biology",
          "Insect Chemical Ecology",
          "Contemporary Entomological Research"
        ]
      },
      {
        id: "entomology-research",
        title: "Entomology Research",
        level: "research",
        topics: [
          "Entomological Research Design",
          "Insect Collection and Preservation",
          "Insect Identification",
          "Field Sampling Methods",
          "Insect Data Analysis",
          "Scientific Writing and Publication"
        ]
      }
    ]
  },
  {
    id: "bioinformatics",
    name: "Bioinformatics",
    description:
      "The application of computing, mathematics and statistics to the storage, analysis and interpretation of biological data.",
    category: "Specialised Life Sciences",
    courses: [
      {
        id: "bioinformatics-foundation",
        title: "Introduction to Bioinformatics",
        level: "foundation",
        topics: [
          "Introduction to Bioinformatics",
          "Biological Data and Databases",
          "Introduction to Biological Sequences",
          "Basic Computer Skills for Biology",
          "Introduction to Biological Data Analysis",
          "Applications of Bioinformatics"
        ]
      },
      {
        id: "bioinformatics-100",
        title: "Bioinformatics I",
        level: "100L",
        topics: [
          "Computational Biology Fundamentals",
          "DNA and RNA Sequence Concepts",
          "Protein Sequence Concepts",
          "Biological Databases",
          "Introduction to Algorithms",
          "Basic Statistics for Bioinformatics"
        ]
      },
      {
        id: "bioinformatics-200",
        title: "Bioinformatics II",
        level: "200L",
        topics: [
          "Sequence Alignment",
          "Pairwise Sequence Comparison",
          "Multiple Sequence Alignment",
          "Biological Database Searching",
          "Protein Structure Databases",
          "Introduction to Programming for Biology"
        ]
      },
      {
        id: "bioinformatics-300",
        title: "Bioinformatics III",
        level: "300L",
        topics: [
          "Genomics and Genome Annotation",
          "Transcriptomics",
          "Proteomics",
          "Phylogenetic Analysis",
          "Biological Data Visualisation",
          "Statistical Computing"
        ]
      },
      {
        id: "bioinformatics-400",
        title: "Bioinformatics IV",
        level: "400L",
        topics: [
          "Next-Generation Sequencing Analysis",
          "Comparative Genomics",
          "Molecular Modelling",
          "Systems Biology",
          "Machine Learning in Biology",
          "Bioinformatics Research Project"
        ]
      },
      {
        id: "bioinformatics-postgraduate",
        title: "Advanced Bioinformatics",
        level: "postgraduate",
        topics: [
          "Advanced Genome Analysis",
          "Structural Bioinformatics",
          "Computational Genomics",
          "Advanced Phylogenetics",
          "Biological Network Analysis",
          "AI Applications in Biological Research"
        ]
      },
      {
        id: "bioinformatics-research",
        title: "Bioinformatics Research",
        level: "research",
        topics: [
          "Computational Research Design",
          "Biological Data Acquisition",
          "Reproducible Computational Workflows",
          "Sequence and Genome Analysis",
          "Statistical Interpretation",
          "Research Publication and Data Sharing"
        ]
      }
    ]
  },  {
    id: "forensic-biology",
    name: "Forensic Biology",
    description:
      "The application of biological sciences to criminal investigations, identification, evidence analysis and legal proceedings.",
    category: "Specialised Life Sciences",
    courses: [
      {
        id: "forensic-biology-foundation",
        title: "Introduction to Forensic Biology",
        level: "foundation",
        topics: [
          "Introduction to Forensic Biology",
          "History of Forensic Science",
          "Biological Evidence",
          "Introduction to DNA",
          "Crime Scene Biology",
          "Ethics in Forensic Science"
        ]
      },
      {
        id: "forensic-biology-100",
        title: "Forensic Biology I",
        level: "100L",
        topics: [
          "Principles of Forensic Biology",
          "Human Biological Materials",
          "Blood and Body Fluid Evidence",
          "Hair and Fibre Evidence",
          "Biological Evidence Collection",
          "Evidence Preservation"
        ]
      },
      {
        id: "forensic-biology-200",
        title: "Forensic Biology II",
        level: "200L",
        topics: [
          "Forensic Genetics",
          "DNA Structure and Variation",
          "Blood Group Analysis",
          "Serological Principles",
          "Forensic Microscopy",
          "Laboratory Quality Assurance"
        ]
      },
      {
        id: "forensic-biology-300",
        title: "Forensic Biology III",
        level: "300L",
        topics: [
          "Forensic DNA Profiling Principles",
          "Polymerase Chain Reaction Applications",
          "DNA Analysis and Interpretation",
          "Forensic Anthropology",
          "Wildlife Forensics",
          "Forensic Microbiology"
        ]
      },
      {
        id: "forensic-biology-400",
        title: "Forensic Biology IV",
        level: "400L",
        topics: [
          "Advanced Forensic Genetics",
          "Forensic DNA Database Principles",
          "Biological Evidence Interpretation",
          "Contamination Prevention",
          "Expert Witness and Courtroom Practice",
          "Forensic Research Methods"
        ]
      },
      {
        id: "forensic-biology-postgraduate",
        title: "Advanced Forensic Biology",
        level: "postgraduate",
        topics: [
          "Advanced Forensic Genomics",
          "Complex DNA Mixture Interpretation",
          "Forensic Population Genetics",
          "Advanced Biological Evidence Analysis",
          "Forensic Laboratory Management",
          "Contemporary Forensic Research"
        ]
      },
      {
        id: "forensic-biology-research",
        title: "Forensic Biology Research",
        level: "research",
        topics: [
          "Forensic Research Design",
          "Biological Evidence Documentation",
          "Forensic DNA Data Analysis",
          "Research Ethics and Legal Standards",
          "Statistical Evidence Interpretation",
          "Scientific Writing and Publication"
        ]
      }
    ]
  }
];

export const specialisedDisciplineCount = specialisedDisciplines.length;

export function getSpecialisedDiscipline(id) {
  return specialisedDisciplines.find(
    (discipline) => discipline.id === id
  ) || null;
}

export function getSpecialisedCourses(id) {
  return getSpecialisedDiscipline(id)?.courses || [];
}

export function getSpecialisedCoursesByLevel(id, level) {
  return getSpecialisedCourses(id).filter(
    (course) => course.level === level
  );
}

export function getSpecialisedCourse(disciplineId, courseId) {
  return getSpecialisedCourses(disciplineId).find(
    (course) => course.id === courseId
  ) || null;
}

export function buildSpecialisedCourse(disciplineId, courseId) {
  const discipline = getSpecialisedDiscipline(disciplineId);
  const course = getSpecialisedCourse(disciplineId, courseId);

  if (!discipline || !course) return null;

  return createCourse({
    id: course.id,
    title: course.title,
    description:
      course.description || `${course.title} in ${discipline.name}.`,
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

export default specialisedDisciplines;