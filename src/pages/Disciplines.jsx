import { Link } from "react-router-dom";

import {
  Microscope,
  Dna,
  Leaf,
  Bug,
  FlaskConical,
  HeartPulse,
  Fish,
  Sprout,
  ArrowUpRight,
  Atom,
  Network,
} from "lucide-react";

import PageHeader from "../components/PageHeader";

import "../styles/disciplines.css";

const disciplines = [
  {
    id: "microbiology",
    name: "Microbiology",
    category: "Core Life Science",
    description:
      "Explore microorganisms, including bacteria, viruses, fungi and protozoa, and understand their roles in health, disease and the environment.",
    icon: Microscope,
    color: "green",
    focus: [
      "Bacteriology",
      "Virology",
      "Mycology",
      "Parasitology",
    ],
  },
  {
    id: "genetics",
    name: "Genetics",
    category: "Molecular Life Science",
    description:
      "Understand heredity, genes, DNA, genetic variation and how biological information is passed from one generation to another.",
    icon: Dna,
    color: "blue",
    focus: [
      "Molecular Genetics",
      "Human Genetics",
      "Genomics",
      "Population Genetics",
    ],
  },
  {
    id: "botany",
    name: "Botany",
    category: "Plant Science",
    description:
      "Study plants, their structures, functions, reproduction, classification and relationships with the environment.",
    icon: Leaf,
    color: "emerald",
    focus: [
      "Plant Anatomy",
      "Plant Physiology",
      "Plant Taxonomy",
      "Plant Ecology",
    ],
  },
  {
    id: "zoology",
    name: "Zoology",
    category: "Animal Science",
    description:
      "Explore animal life, from microscopic organisms to complex vertebrates, including their behaviour, physiology and evolution.",
    icon: Bug,
    color: "orange",
    focus: [
      "Animal Physiology",
      "Entomology",
      "Animal Ecology",
      "Evolution",
    ],
  },
  {
    id: "biochemistry",
    name: "Biochemistry",
    category: "Molecular Life Science",
    description:
      "Discover the chemical processes that sustain life, including metabolism, proteins, enzymes and cellular reactions.",
    icon: FlaskConical,
    color: "purple",
    focus: [
      "Metabolism",
      "Enzymology",
      "Protein Chemistry",
      "Molecular Biology",
    ],
  },
  {
    id: "human-biology",
    name: "Human Biology",
    category: "Human Life Science",
    description:
      "Study the structure and functions of the human body, its systems, development and mechanisms of maintaining life.",
    icon: HeartPulse,
    color: "red",
    focus: [
      "Human Anatomy",
      "Human Physiology",
      "Cell Biology",
      "Developmental Biology",
    ],
  },
  {
    id: "marine-biology",
    name: "Marine Biology",
    category: "Environmental Life Science",
    description:
      "Investigate organisms that inhabit marine environments and their interactions with aquatic ecosystems.",
    icon: Fish,
    color: "teal",
    focus: [
      "Marine Ecology",
      "Aquatic Organisms",
      "Ocean Biodiversity",
      "Marine Conservation",
    ],
  },
  {
    id: "plant-biotechnology",
    name: "Plant Biotechnology",
    category: "Applied Life Science",
    description:
      "Explore the application of biological techniques to improve plants, agricultural productivity and plant-based research.",
    icon: Sprout,
    color: "lime",
    focus: [
      "Plant Tissue Culture",
      "Genetic Engineering",
      "Crop Improvement",
      "Plant Molecular Biology",
    ],
  },
];

const additionalFields = [
  "Cell Biology",
  "Molecular Biology",
  "Ecology",
  "Evolutionary Biology",
  "Immunology",
  "Parasitology",
  "Bioinformatics",
  "Biotechnology",
];

export default function Disciplines() {
  return (
    <main className="disciplines-page">
      <PageHeader
        eyebrow="EXPLORE THE SCIENCES OF LIFE"
        title="Life Science Disciplines"
        description="Discover the scientific fields dedicated to understanding living organisms, biological systems and the natural world."
        breadcrumbs={[
          { label: "Dashboard", path: "/dashboard" },
          { label: "Disciplines" },
        ]}
      />

      <section className="disciplines-intro">
        <div className="disciplines-intro-icon">
          <Atom size={31} />
        </div>

        <div>
          <span>THE WORLD OF LIFE SCIENCES</span>

          <h2>One universe. Many scientific perspectives.</h2>

          <p>
            Life sciences bring together several interconnected
            disciplines. Each field provides a different way
            to investigate, explain and understand life.
          </p>
        </div>
      </section>

      <section className="disciplines-content">
        <div className="disciplines-section-heading">
          <div>
            <span>DISCIPLINE DIRECTORY</span>
            <h2>Explore Major Fields</h2>
            <p>
              Select a field to discover its scientific areas
              and learning opportunities.
            </p>
          </div>

          <div className="disciplines-count">
            <Network size={17} />
            {disciplines.length} Fields
          </div>
        </div>

        <div className="disciplines-grid">
          {disciplines.map((discipline) => {
            const Icon = discipline.icon;

            return (
              <article
                className={`discipline-explore-card discipline-${discipline.color}`}
                key={discipline.id}
              >
                <div className="discipline-explore-top">
                  <div className="discipline-explore-icon">
                    <Icon size={27} strokeWidth={1.7} />
                  </div>

                  <span className="discipline-category">
                    {discipline.category}
                  </span>
                </div>

                <div className="discipline-explore-body">
                  <h3>{discipline.name}</h3>

                  <p>{discipline.description}</p>
                </div>

                <div className="discipline-focus">
                  <span>AREAS OF STUDY</span>

                  <div className="discipline-focus-list">
                    {discipline.focus.map((area) => (
                      <span key={area}>{area}</span>
                    ))}
                  </div>
                </div>

                <Link
                  to={`/courses?discipline=${discipline.id}`}
                  className="discipline-explore-link"
                >
                  Explore related courses
                  <ArrowUpRight size={17} />
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <section className="disciplines-additional">
        <div className="disciplines-additional-heading">
          <span>BEYOND THE MAJOR FIELDS</span>
          <h2>More Areas of Life Science</h2>
          <p>
            Explore other specialised and interdisciplinary
            fields that contribute to modern biological research.
          </p>
        </div>

        <div className="disciplines-tags">
          {additionalFields.map((field) => (
            <span key={field}>{field}</span>
          ))}
        </div>
      </section>

      <section className="disciplines-footer-banner">
        <div>
          <span>YOUR NEXT DISCOVERY STARTS HERE</span>

          <h2>Turn curiosity into scientific understanding.</h2>

          <p>
            Build your knowledge one discipline at a time.
          </p>
        </div>

        <Link to="/courses">
          Browse Courses
          <ArrowUpRight size={18} />
        </Link>
      </section>
    </main>
  );
}