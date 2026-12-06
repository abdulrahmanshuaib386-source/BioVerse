import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  BrainCircuit,
  Dna,
  FlaskConical,
  GraduationCap,
  Microscope,
  Search,
  Sparkles,
} from "lucide-react";

import "../styles/landing.css";

const features = [
  {
    icon: BookOpen,
    title: "Structured Learning",
    description:
      "Explore organised courses, lessons and learning pathways across the Life Sciences.",
  },
  {
    icon: FlaskConical,
    title: "Virtual Laboratory",
    description:
      "Develop scientific understanding through guided practical activities and laboratory simulations.",
  },
  {
    icon: BrainCircuit,
    title: "AI Science Tutor",
    description:
      "Get assistance with scientific concepts, revision, calculations and practice questions.",
  },
  {
    icon: Search,
    title: "Research & Discovery",
    description:
      "Explore scientific resources, organise research activities and develop academic skills.",
  },
];

const disciplines = [
  "Microbiology",
  "Biochemistry",
  "Genetics",
  "Botany",
  "Zoology",
  "Biotechnology",
  "Immunology",
  "Ecology",
];

export default function Landing() {
  return (
    <main className="bio-landing" id="top">
      <header className="landing-navbar">
        <Link to="/" className="landing-brand">
          <span className="landing-brand-icon">
            <Dna size={25} />
          </span>
          <span>BIOVERSE</span>
        </Link>

        <nav className="landing-nav-links">
          <a href="#about">About</a>
          <a href="#features">Features</a>
          <a href="#disciplines">Disciplines</a>
        </nav>

        <div className="landing-nav-actions">
          <Link to="/auth" className="landing-login">
            Sign in
          </Link>

          <Link to="/auth" className="landing-signup">
            Get started
            <ArrowRight size={16} />
          </Link>
        </div>
      </header>

      <section className="landing-hero">
        <div className="landing-hero-content">
          <span className="landing-eyebrow">
            <Sparkles size={15} />
            A New Way to Explore Science
          </span>

          <h1>
            Explore Life.
            <br />
            Understand <span>Science.</span>
            <br />
            Discover Possibilities.
          </h1>

          <p>
            Welcome to BIOVERSE, an interactive learning and scientific
            exploration platform designed to help you understand the
            living world, develop practical skills and grow as a scientist.
          </p>

          <div className="landing-hero-actions">
            <Link to="/auth" className="landing-primary-button">
              Start Learning
              <ArrowRight size={18} />
            </Link>

            <a href="#features" className="landing-secondary-button">
              Explore BIOVERSE
            </a>
          </div>

          <div className="landing-trust-note">
            <GraduationCap size={19} />
            <span>
              Built for curious minds, students and future scientists.
            </span>
          </div>
        </div>

        <div className="landing-hero-visual">
          <div className="landing-orbit landing-orbit-one"></div>
          <div className="landing-orbit landing-orbit-two"></div>

          <div className="landing-science-card">
            <div className="landing-science-symbol">
              <Dna size={100} strokeWidth={1.2} />
            </div>

            <span className="landing-card-label">
              THE SCIENCE OF LIFE
            </span>

            <h2>Discover the Living World</h2>

            <p>
              Learn, investigate, experiment and grow.
            </p>

            <div className="landing-card-decoration">
              <Microscope size={24} />
              <FlaskConical size={24} />
              <BrainCircuit size={24} />
            </div>
          </div>
        </div>
      </section>

      <section className="landing-about" id="about">
        <div className="landing-section-heading">
          <span>WELCOME TO BIOVERSE</span>
          <h2>Science should be explored, not just memorised.</h2>
          <p>
            BIOVERSE brings learning, practical exploration and
            scientific discovery into one connected environment.
          </p>
        </div>
      </section>

      <section className="landing-features" id="features">
        <div className="landing-section-heading">
          <span>THE BIOVERSE EXPERIENCE</span>
          <h2>Everything you need to explore science.</h2>
          <p>
            A connected environment for learning, practising and
            discovering the Life Sciences.
          </p>
        </div>

        <div className="landing-feature-grid">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article className="landing-feature-card" key={feature.title}>
                <div className="landing-feature-icon">
                  <Icon size={27} />
                </div>

                <h3>{feature.title}</h3>
                <p>{feature.description}</p>

                <Link to="/auth">
                  Explore feature
                  <ArrowRight size={15} />
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <section className="landing-disciplines" id="disciplines">
        <div className="landing-section-heading">
          <span>EXPLORE THE LIFE SCIENCES</span>
          <h2>One universe. Many scientific disciplines.</h2>
          <p>
            Discover different branches of science and build your
            understanding of the natural world.
          </p>
        </div>

        <div className="landing-discipline-list">
          {disciplines.map((discipline) => (
            <div className="landing-discipline-tag" key={discipline}>
              <Microscope size={16} />
              {discipline}
            </div>
          ))}
        </div>
      </section>

      <section className="landing-cta">
        <div>
          <span>YOUR SCIENTIFIC JOURNEY STARTS HERE</span>
          <h2>Take the next step in understanding life.</h2>
          <p>
            Create your BIOVERSE account and begin exploring.
          </p>
        </div>

        <Link to="/auth" className="landing-primary-button">
          Join BIOVERSE
          <ArrowRight size={18} />
        </Link>
      </section>

      <footer className="landing-footer">
        <Link to="/" className="landing-brand">
          <Dna size={23} />
          <span>BIOVERSE</span>
        </Link>

        <p>Explore Life. Understand Science. Discover Possibilities.</p>

        <span>© {new Date().getFullYear()} BIOVERSE. All rights reserved.</span>
      </footer>
    </main>
  );
}