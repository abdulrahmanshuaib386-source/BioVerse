import { createCourse, COURSE_LEVELS } from "./courseStructure.js";

export const coreDisciplines = [
  {
    id: "microbiology",
    name: "Microbiology",
    description:
      "The study of microorganisms, their biology, diversity, interactions and applications.",
    category: "Core Science",
    courses: [
      {
        id: "microbiology-foundation",
        title: "Introduction to Microbiology",
        level: COURSE_LEVELS.FOUNDATION,
        description: "Fundamentals of microorganisms and microbial life.",
        topics: [
          "History and scope of microbiology",
          "Classification of microorganisms",
          "Bacteria, archaea, fungi and protozoa",
          "Viruses and other acellular agents",
          "Microbial cell structure",
          "Microbial habitats and diversity",
          "Introduction to microscopy",
          "Microbiology laboratory safety",
        ],
      },
      {
        id: "mcb-101",
        title: "General Microbiology",
        level: COURSE_LEVELS.FIRST_YEAR,
        topics: [
          "Introduction to microbial science",
          "Microbial classification and taxonomy",
          "Bacterial morphology",
          "Microbial cell structures",
          "Microscopy and staining techniques",
          "Microbial nutrition",
          "Microbial growth and reproduction",
          "Culture media and cultivation",
        ],
      },
      {
        id: "mcb-201",
        title: "Microbial Physiology",
        level: COURSE_LEVELS.SECOND_YEAR,
        topics: [
          "Microbial metabolism",
          "Enzyme systems",
          "Energy generation",
          "Aerobic and anaerobic respiration",
          "Microbial growth kinetics",
          "Environmental effects on growth",
          "Microbial genetics",
          "Antimicrobial susceptibility",
        ],
      },
      {
        id: "mcb-301",
        title: "Medical and Pathogenic Microbiology",
        level: COURSE_LEVELS.THIRD_YEAR,
        topics: [
          "Host-microorganism relationships",
          "Mechanisms of pathogenicity",
          "Bacterial infections",
          "Viral infections",
          "Fungal infections",
          "Microbial toxins",
          "Host immune responses",
          "Clinical specimen processing",
        ],
      },
      {
        id: "mcb-401",
        title: "Advanced Microbiology",
        level: COURSE_LEVELS.FOURTH_YEAR,
        topics: [
          "Advanced microbial genetics",
          "Molecular microbial identification",
          "Microbial biotechnology",
          "Industrial microbiology",
          "Environmental microbiology",
          "Microbial ecology",
          "Microbial genomics",
          "Advanced laboratory methods",
        ],
      },
      {
        id: "mcb-pg",
        title: "Advanced and Applied Microbiology",
        level: COURSE_LEVELS.POSTGRADUATE,
        topics: [
          "Advanced microbial physiology",
          "Microbial genomics and metagenomics",
          "Microbial pathogenesis research",
          "Advanced antimicrobial resistance",
          "Microbial biotechnology",
          "Emerging infectious diseases",
        ],
      },
      {
        id: "mcb-research",
        title: "Microbiology Research Methods",
        level: COURSE_LEVELS.RESEARCH,
        topics: [
          "Research design in microbiology",
          "Microbial isolation and identification",
          "Molecular research techniques",
          "Experimental design and controls",
          "Microbiological data analysis",
          "Scientific writing and publication",
        ],
      },
    ],
  },
  {
    id: "biochemistry",
    name: "Biochemistry",
    description:
      "The study of chemical substances and molecular processes in living organisms.",
    category: "Core Science",
    courses: [
      {
        id: "biochemistry-foundation",
        title: "Introduction to Biochemistry",
        level: COURSE_LEVELS.FOUNDATION,
        topics: [
          "Introduction to biochemical science",
          "Water and biological systems",
          "Biological molecules",
          "Carbohydrates",
          "Proteins",
          "Lipids",
          "Nucleic acids",
          "Enzymes",
        ],
      },
      {
        id: "bch-101",
        title: "General Biochemistry",
        level: COURSE_LEVELS.FIRST_YEAR,
        topics: [
          "Chemical foundations of life",
          "Amino acids and proteins",
          "Carbohydrate chemistry",
          "Lipid chemistry",
          "Nucleotide chemistry",
          "Enzyme classification",
          "Vitamins and coenzymes",
          "Biological membranes",
        ],
      },
      {
        id: "bch-201",
        title: "Metabolic Biochemistry",
        level: COURSE_LEVELS.SECOND_YEAR,
        topics: [
          "Glycolysis",
          "Citric acid cycle",
          "Oxidative phosphorylation",
          "Gluconeogenesis",
          "Glycogen metabolism",
          "Fatty acid metabolism",
          "Amino acid metabolism",
          "Metabolic regulation",
        ],
      },
      {
        id: "bch-301",
        title: "Clinical and Molecular Biochemistry",
        level: COURSE_LEVELS.THIRD_YEAR,
        topics: [
          "Clinical enzymology",
          "Hormonal regulation",
          "Blood biochemistry",
          "Liver function markers",
          "Kidney function markers",
          "Molecular signalling",
          "Biochemical disorders",
          "Diagnostic biochemistry",
        ],
      },
      {
        id: "bch-401",
        title: "Advanced Biochemistry",
        level: COURSE_LEVELS.FOURTH_YEAR,
        topics: [
          "Advanced metabolic integration",
          "Molecular endocrinology",
          "Protein structure and function",
          "Advanced enzyme kinetics",
          "Biochemical genetics",
          "Molecular biotechnology",
          "Advanced biochemical analysis",
          "Research applications",
        ],
      },
      {
        id: "bch-pg",
        title: "Advanced Biochemical Research",
        level: COURSE_LEVELS.POSTGRADUATE,
        topics: [
          "Structural biochemistry",
          "Proteomics",
          "Metabolomics",
          "Advanced molecular signalling",
          "Computational biochemistry",
          "Advanced biochemical methods",
        ],
      },
      {
        id: "bch-research",
        title: "Biochemistry Research Methods",
        level: COURSE_LEVELS.RESEARCH,
        topics: [
          "Biochemical experimental design",
          "Spectrophotometry",
          "Chromatography",
          "Electrophoresis",
          "Molecular analysis",
          "Biochemical statistics",
        ],
      },
    ],
  },
  {
    id: "botany",
    name: "Botany",
    description:
      "The scientific study of plants, their structure, function, diversity, evolution and ecological importance.",
    category: "Core Science",
    courses: [
      {
        id: "botany-foundation",
        title: "Introduction to Plant Science",
        level: COURSE_LEVELS.FOUNDATION,
        topics: [
          "Introduction to botany",
          "Plant diversity",
          "Plant cells and tissues",
          "Plant organs",
          "Photosynthesis",
          "Plant nutrition",
          "Plant reproduction",
          "Plant ecology",
        ],
      },
      {
        id: "bot-101",
        title: "General Botany",
        level: COURSE_LEVELS.FIRST_YEAR,
        topics: [
          "Plant classification",
          "Plant morphology",
          "Plant anatomy",
          "Plant tissues",
          "Plant physiology",
          "Photosynthesis and respiration",
          "Plant reproduction",
          "Introduction to plant taxonomy",
        ],
      },
      {
        id: "bot-201",
        title: "Plant Structure and Function",
        level: COURSE_LEVELS.SECOND_YEAR,
        topics: [
          "Root structure and function",
          "Stem anatomy",
          "Leaf anatomy",
          "Water transport",
          "Mineral nutrition",
          "Plant hormones",
          "Transpiration",
          "Plant growth and development",
        ],
      },
      {
        id: "bot-301",
        title: "Plant Diversity and Systematics",
        level: COURSE_LEVELS.THIRD_YEAR,
        topics: [
          "Algae",
          "Bryophytes",
          "Pteridophytes",
          "Gymnosperms",
          "Angiosperms",
          "Plant evolution",
          "Plant classification systems",
          "Economic botany",
        ],
      },
      {
        id: "bot-401",
        title: "Advanced Plant Biology",
        level: COURSE_LEVELS.FOURTH_YEAR,
        topics: [
          "Advanced plant physiology",
          "Plant molecular biology",
          "Plant biotechnology",
          "Plant pathology",
          "Plant breeding",
          "Plant stress responses",
          "Conservation botany",
          "Advanced plant research methods",
        ],
      },
      {
        id: "bot-pg",
        title: "Advanced Botanical Sciences",
        level: COURSE_LEVELS.POSTGRADUATE,
        topics: [
          "Plant genomics",
          "Advanced plant biotechnology",
          "Plant molecular genetics",
          "Plant-environment interactions",
          "Advanced plant pathology",
          "Plant conservation research",
        ],
      },
      {
        id: "bot-research",
        title: "Botanical Research Methods",
        level: COURSE_LEVELS.RESEARCH,
        topics: [
          "Plant sampling methods",
          "Herbarium techniques",
          "Plant identification",
          "Experimental plant physiology",
          "Plant molecular analysis",
          "Botanical data interpretation",
        ],
      },
    ],
  },
  {
    id: "zoology",
    name: "Zoology",
    description:
      "The scientific study of animals, including their diversity, anatomy, physiology, behaviour and evolution.",
    category: "Core Science",
    courses: [
      {
        id: "zoology-foundation",
        title: "Introduction to Animal Biology",
        level: COURSE_LEVELS.FOUNDATION,
        topics: [
          "Introduction to zoology",
          "Animal characteristics",
          "Animal classification",
          "Animal cells and tissues",
          "Animal body organisation",
          "Animal nutrition",
          "Animal reproduction",
          "Animal ecology",
        ],
      },
      {
        id: "zoo-101",
        title: "General Zoology",
        level: COURSE_LEVELS.FIRST_YEAR,
        topics: [
          "Principles of animal biology",
          "Animal diversity",
          "Animal taxonomy",
          "Animal morphology",
          "Animal anatomy",
          "Animal physiology",
          "Animal reproduction",
          "Evolutionary relationships",
        ],
      },
      {
        id: "zoo-201",
        title: "Animal Diversity and Organisation",
        level: COURSE_LEVELS.SECOND_YEAR,
        topics: [
          "Protozoan diversity",
          "Porifera and Cnidaria",
          "Platyhelminthes and Nematoda",
          "Annelida",
          "Mollusca",
          "Arthropoda",
          "Echinodermata",
          "Chordate diversity",
        ],
      },
      {
        id: "zoo-301",
        title: "Animal Physiology and Behaviour",
        level: COURSE_LEVELS.THIRD_YEAR,
        topics: [
          "Animal nutrition and digestion",
          "Respiration and gas exchange",
          "Circulation",
          "Excretion and osmoregulation",
          "Nervous coordination",
          "Endocrine regulation",
          "Animal behaviour",
          "Reproductive physiology",
        ],
      },
      {
        id: "zoo-401",
        title: "Advanced Zoology",
        level: COURSE_LEVELS.FOURTH_YEAR,
        topics: [
          "Comparative animal anatomy",
          "Evolutionary zoology",
          "Animal ecology",
          "Wildlife management",
          "Conservation biology",
          "Animal developmental biology",
          "Parasitic relationships",
          "Advanced zoological techniques",
        ],
      },
      {
        id: "zoo-pg",
        title: "Advanced Animal Biology",
        level: COURSE_LEVELS.POSTGRADUATE,
        topics: [
          "Advanced animal physiology",
          "Comparative evolutionary biology",
          "Animal molecular biology",
          "Wildlife conservation research",
          "Advanced animal behaviour",
          "Applied zoological research",
        ],
      },
      {
        id: "zoo-research",
        title: "Zoological Research Methods",
        level: COURSE_LEVELS.RESEARCH,
        topics: [
          "Animal sampling techniques",
          "Field research methods",
          "Animal identification",
          "Behavioural observation",
          "Comparative anatomy methods",
          "Zoological data analysis",
        ],
      },
    ],
  },
  {
    id: "genetics",
    name: "Genetics",
    description:
      "The study of heredity, genes, genetic variation, inheritance and biological information.",
    category: "Core Science",
    courses: [
      {
        id: "genetics-foundation",
        title: "Introduction to Genetics",
        level: COURSE_LEVELS.FOUNDATION,
        topics: [
          "Introduction to heredity",
          "Genes and chromosomes",
          "DNA and RNA",
          "Mendelian inheritance",
          "Genetic variation",
          "Dominant and recessive traits",
          "Sex determination",
          "Introduction to mutations",
        ],
      },
      {
        id: "gen-101",
        title: "Principles of Genetics",
        level: COURSE_LEVELS.FIRST_YEAR,
        topics: [
          "History of genetics",
          "Mendel's experiments",
          "Monohybrid inheritance",
          "Dihybrid inheritance",
          "Chromosome theory",
          "Cell division and inheritance",
          "Sex-linked inheritance",
          "Introduction to population genetics",
        ],
      },
      {
        id: "gen-201",
        title: "Molecular and Classical Genetics",
        level: COURSE_LEVELS.SECOND_YEAR,
        topics: [
          "DNA replication",
          "Transcription",
          "Translation",
          "Gene expression",
          "Chromosomal mutations",
          "Gene interactions",
          "Linkage and crossing over",
          "Genetic mapping",
        ],
      },
      {
        id: "gen-301",
        title: "Population and Evolutionary Genetics",
        level: COURSE_LEVELS.THIRD_YEAR,
        topics: [
          "Hardy-Weinberg equilibrium",
          "Allele and genotype frequencies",
          "Natural selection",
          "Genetic drift",
          "Gene flow",
          "Mutation and variation",
          "Quantitative genetics",
          "Evolutionary genetics",
        ],
      },
      {
        id: "gen-401",
        title: "Advanced Genetics and Genomics",
        level: COURSE_LEVELS.FOURTH_YEAR,
        topics: [
          "Genome organisation",
          "Epigenetics",
          "Genomics",
          "Transcriptomics",
          "Molecular genetic techniques",
          "Human genetic disorders",
          "Genetic engineering",
          "Advanced genetic analysis",
        ],
      },
      {
        id: "gen-pg",
        title: "Advanced Genetic Research",
        level: COURSE_LEVELS.POSTGRADUATE,
        topics: [
          "Functional genomics",
          "Comparative genomics",
          "Advanced population genetics",
          "Epigenomic regulation",
          "Genome-wide association studies",
          "Advanced molecular genetics",
        ],
      },
      {
        id: "gen-research",
        title: "Genetics Research Methods",
        level: COURSE_LEVELS.RESEARCH,
        topics: [
          "Genetic experimental design",
          "DNA extraction and analysis",
          "PCR and sequencing principles",
          "Genetic data interpretation",
          "Genomic research methods",
          "Scientific reporting",
        ],
      },
    ],
  },
  {
    id: "cell-biology",
    name: "Cell Biology",
    description:
      "The study of cellular structure, organisation, functions, communication and division.",
    category: "Core Science",
    courses: [
      {
        id: "cell-foundation",
        title: "Introduction to Cell Biology",
        level: COURSE_LEVELS.FOUNDATION,
        topics: [
          "Introduction to cells",
          "Cell theory",
          "Prokaryotic and eukaryotic cells",
          "Cell organelles",
          "Cell membranes",
          "Cellular transport",
          "Cell growth",
          "Cell division",
        ],
      },
      {
        id: "cby-101",
        title: "General Cell Biology",
        level: COURSE_LEVELS.FIRST_YEAR,
        topics: [
          "History of cell biology",
          "Cell structure and organisation",
          "Plasma membrane",
          "Nucleus and chromosomes",
          "Mitochondria and chloroplasts",
          "Endoplasmic reticulum and Golgi apparatus",
          "Lysosomes and peroxisomes",
          "Introduction to cell signalling",
        ],
      },
      {
        id: "cby-201",
        title: "Cellular Processes",
        level: COURSE_LEVELS.SECOND_YEAR,
        topics: [
          "Membrane transport",
          "Cellular respiration",
          "Protein synthesis",
          "Intracellular trafficking",
          "Cytoskeleton",
          "Cell cycle",
          "Mitosis and meiosis",
          "Cellular communication",
        ],
      },
      {
        id: "cby-301",
        title: "Molecular Cell Biology",
        level: COURSE_LEVELS.THIRD_YEAR,
        topics: [
          "Molecular mechanisms of cell function",
          "Cell signalling pathways",
          "Gene regulation",
          "Cell differentiation",
          "Apoptosis",
          "Cellular stress responses",
          "Cancer cell biology",
          "Cellular interactions",
        ],
      },
      {
        id: "cby-401",
        title: "Advanced Cell Biology",
        level: COURSE_LEVELS.FOURTH_YEAR,
        topics: [
          "Advanced cell signalling",
          "Stem cell biology",
          "Cancer biology",
          "Organelle dynamics",
          "Cellular biotechnology",
          "Advanced microscopy",
          "Cellular imaging",
          "Experimental cell biology",
        ],
      },
      {
        id: "cby-pg",
        title: "Advanced Cellular Research",
        level: COURSE_LEVELS.POSTGRADUATE,
        topics: [
          "Advanced molecular cell biology",
          "Stem cell research",
          "Cellular systems biology",
          "Advanced microscopy and imaging",
          "Cellular disease mechanisms",
          "Cellular engineering",
        ],
      },
      {
        id: "cby-research",
        title: "Cell Biology Research Methods",
        level: COURSE_LEVELS.RESEARCH,
        topics: [
          "Cell culture principles",
          "Microscopy and imaging methods",
          "Cellular staining techniques",
          "Flow cytometry principles",
          "Cellular experimental design",
          "Quantitative image analysis",
        ],
      },
    ],
  },
];

/**
 * All six core disciplines.
 */
export const coreDisciplineCount = coreDisciplines.length;

/**
 * Find a core discipline by its ID.
 */
export function getCoreDiscipline(disciplineId) {
  return (
    coreDisciplines.find(
      (discipline) => discipline.id === disciplineId
    ) || null
  );
}

/**
 * Get all courses belonging to a core discipline.
 */
export function getCoreCourses(disciplineId) {
  const discipline = getCoreDiscipline(disciplineId);
  return discipline?.courses || [];
}

/**
 * Get courses at a particular academic level.
 */
export function getCoreCoursesByLevel(level) {
  return coreDisciplines.flatMap((discipline) =>
    discipline.courses
      .filter((course) => course.level  {
    id: "zoology",
    name: "Zoology",
    description:
      "The scientific study of animals, including their structure, physiology, behaviour, classification and evolution.",
    category: "Core Science",
    courses: [
      {
        id: "zoology-foundation",
        title: "Introduction to Zoology",
        level: COURSE_LEVELS.FOUNDATION,
        topics: [
          "Introduction to animal biology",
          "Animal classification",
          "Animal cell structure",
          "Animal tissues",
          "Animal body systems",
          "Animal reproduction",
          "Animal development",
          "Animal ecology",
        ],
      },
      {
        id: "zoo-101",
        title: "General Zoology",
        level: COURSE_LEVELS.FIRST_YEAR,
        topics: [
          "Principles of zoology",
          "Animal diversity",
          "Animal classification",
          "Animal morphology",
          "Animal anatomy",
          "Animal physiology",
          "Animal reproduction",
          "Evolutionary principles",
        ],
      },
      {
        id: "zoo-201",
        title: "Animal Physiology",
        level: COURSE_LEVELS.SECOND_YEAR,
        topics: [
          "Nutrition and digestion",
          "Respiration",
          "Circulation",
          "Excretion and osmoregulation",
          "Nervous coordination",
          "Endocrine regulation",
          "Movement and locomotion",
          "Homeostasis",
        ],
      },
      {
        id: "zoo-301",
        title: "Animal Diversity and Evolution",
        level: COURSE_LEVELS.THIRD_YEAR,
        topics: [
          "Invertebrate zoology",
          "Vertebrate zoology",
          "Comparative anatomy",
          "Animal evolution",
          "Animal behaviour",
          "Population biology",
          "Animal adaptation",
          "Biodiversity conservation",
        ],
      },
      {
        id: "zoo-401",
        title: "Advanced Zoology",
        level: COURSE_LEVELS.FOURTH_YEAR,
        topics: [
          "Advanced animal physiology",
          "Developmental zoology",
          "Molecular zoology",
          "Animal genetics",
          "Parasitic relationships",
          "Wildlife management",
          "Conservation biology",
          "Advanced zoological research",
        ],
      },
      {
        id: "zoo-pg",
        title: "Advanced Zoological Sciences",
        level: COURSE_LEVELS.POSTGRADUATE,
        topics: [
          "Advanced animal physiology",
          "Evolutionary developmental biology",
          "Animal molecular genetics",
          "Wildlife ecology",
          "Advanced animal behaviour",
          "Zoological research methods",
        ],
      },
      {
        id: "zoo-research",
        title: "Zoological Research Methods",
        level: COURSE_LEVELS.RESEARCH,
        topics: [
          "Animal sampling techniques",
          "Field research methods",
          "Animal identification",
          "Comparative anatomy techniques",
          "Animal behaviour observation",
          "Zoological data analysis",
        ],
      },
    ],
  },
  {
    id: "genetics",
    name: "Genetics",
    description:
      "The study of heredity, genes, genetic variation and how biological information is transmitted.",
    category: "Core Science",
    courses: [
      {
        id: "genetics-foundation",
        title: "Introduction to Genetics",
        level: COURSE_LEVELS.FOUNDATION,
        topics: [
          "Introduction to heredity",
          "Genes and chromosomes",
          "DNA and RNA",
          "Mendelian inheritance",
          "Genetic variation",
          "Cell division",
          "Mutations",
          "Introduction to genetic disorders",
        ],
      },
      {
        id: "gen-101",
        title: "General Genetics",
        level: COURSE_LEVELS.FIRST_YEAR,
        topics: [
          "Principles of inheritance",
          "Mendel's laws",
          "Chromosome structure",
          "Mitosis and meiosis",
          "Genotype and phenotype",
          "Dominance and recessiveness",
          "Sex-linked inheritance",
          "Genetic variation",
        ],
      },
      {
        id: "gen-201",
        title: "Molecular and Classical Genetics",
        level: COURSE_LEVELS.SECOND_YEAR,
        topics: [
          "DNA replication",
          "Transcription",
          "Translation",
          "Gene expression",
          "Chromosomal mutations",
          "Gene linkage and mapping",
          "Population genetics",
          "Genetic recombination",
        ],
      },
      {
        id: "gen-301",
        title: "Advanced Genetics",
        level: COURSE_LEVELS.THIRD_YEAR,
        topics: [
          "Molecular genetics",
          "Human genetics",
          "Microbial genetics",
          "Quantitative genetics",
          "Epigenetics",
          "Genetic engineering",
          "Gene regulation",
          "Genetic disorders",
        ],
      },
      {
        id: "gen-401",
        title: "Genomics and Genetic Biotechnology",
        level: COURSE_LEVELS.FOURTH_YEAR,
        topics: [
          "Genome organization",
          "Genome sequencing",
          "Functional genomics",
          "Genetic engineering applications",
          "CRISPR and genome editing",
          "Molecular diagnostics",
          "Genetic counselling principles",
          "Genomics research",
        ],
      },
      {
        id: "gen-pg",
        title: "Advanced Genomics",
        level: COURSE_LEVELS.POSTGRADUATE,
        topics: [
          "Comparative genomics",
          "Population genomics",
          "Functional genomics",
          "Epigenomic analysis",
          "Advanced gene regulation",
          "Computational genetics",
        ],
      },
      {
        id: "gen-research",
        title: "Genetics Research Methods",
        level: COURSE_LEVELS.RESEARCH,
        topics: [
          "Genetic experimental design",
          "DNA extraction and analysis",
          "PCR techniques",
          "Gel electrophoresis",
          "Genetic data interpretation",
          "Sequence analysis",
        ],
      },
    ],
  },
  {
    id: "cell-biology",
    name: "Cell Biology",
    description:
      "The study of cells, their structures, functions, interactions and molecular processes.",
    category: "Core Science",
    courses: [
      {
        id: "cell-biology-foundation",
        title: "Introduction to Cell Biology",
        level: COURSE_LEVELS.FOUNDATION,
        topics: [
          "Introduction to cell biology",
          "Cell theory",
          "Prokaryotic and eukaryotic cells",
          "Cell organelles",
          "Cell membranes",
          "Cell division",
          "Cellular metabolism",
          "Cell specialization",
        ],
      },
      {
        id: "cell-101",
        title: "General Cell Biology",
        level: COURSE_LEVELS.FIRST_YEAR,
        topics: [
          "Cell theory and history",
          "Cell structure and organization",
          "Cell membrane structure",
          "Membrane transport",
          "Cytoplasm and organelles",
          "Nucleus and chromosomes",
          "Mitosis and meiosis",
          "Cellular communication",
        ],
      },
      {
        id: "cell-201",
        title: "Cellular Structure and Function",
        level: COURSE_LEVELS.SECOND_YEAR,
        topics: [
          "Membrane dynamics",
          "Mitochondrial function",
          "Protein synthesis",
          "Intracellular transport",
          "Cell signalling",
          "Cytoskeleton",
          "Cell cycle regulation",
          "Cellular energy metabolism",
        ],
      },
      {
        id: "cell-301",
        title: "Molecular Cell Biology",
        level: COURSE_LEVELS.THIRD_YEAR,
        topics: [
          "Molecular organization of cells",
          "Gene expression and regulation",
          "Cell signalling pathways",
          "Cell differentiation",
          "Apoptosis",
          "Cellular stress responses",
          "Cancer cell biology",
          "Molecular mechanisms of disease",
        ],
      },
      {
        id: "cell-401",
        title: "Advanced Cell Biology",
        level: COURSE_LEVELS.FOURTH_YEAR,
        topics: [
          "Advanced cellular signalling",
          "Stem cell biology",
          "Cellular biotechnology",
          "Advanced microscopy",
          "Cellular ageing",
          "Cancer biology",
          "Cellular interactions",
          "Advanced molecular techniques",
        ],
      },
      {
        id: "cell-pg",
        title: "Advanced Cellular and Molecular Biology",
        level: COURSE_LEVELS.POSTGRADUATE,
        topics: [
          "Advanced cell signalling",
          "Molecular mechanisms of disease",
          "Stem cell research",
          "Cellular genomics",
          "Advanced microscopy",
          "Cellular systems biology",
        ],
      },
      {
        id: "cell-research",
        title: "Cell Biology Research Methods",
        level: COURSE_LEVELS.RESEARCH,
        topics: [
          "Cell culture techniques",
          "Microscopy and imaging",
          "Cell viability assays",
          "Cell fractionation",
          "Molecular cell analysis",
          "Cell biology data interpretation",
        ],
      },
    ],
  },
];

export const coreDisciplineCount = coreDisciplines.length;

export function getCoreDiscipline(disciplineId) {
  return coreDisciplines.find(
    (discipline) => discipline.id === disciplineId
  );
}

export function getCoreCourses() {
  return coreDisciplines.flatMap((discipline) =>
    discipline.courses.map((course) => ({
      ...course,
      disciplineId: discipline.id,
      disciplineName: discipline.name,
    }))
  );
}

export function getCoreCoursesByLevel(level) {
  return coreDisciplines.flatMap((discipline) =>
    discipline.courses
      .filter((course) => course.level === level)
      .map((course) => ({
        ...course,
        disciplineId: discipline.id,
        disciplineName: discipline.name,
      }))
  );
}

export function getCoreCourse(courseId) {
  for (const discipline of coreDisciplines) {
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

export function buildCoreCourse(course, discipline) {
  return createCourse({
    ...course,
    disciplineId: discipline.id,
    disciplineName: discipline.name,
  });
}

export default coreDisciplines;