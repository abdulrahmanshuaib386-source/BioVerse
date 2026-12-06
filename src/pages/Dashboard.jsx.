import { Link } from "react-router-dom";

import {
  BookOpen,
  BrainCircuit,
  Calculator,
  ClipboardCheck,
  Dna,
  FlaskConical,
  GraduationCap,
  Library,
  Microscope,
  Search,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";

import "../styles/dashboard.css";

const learningAreas = [
  {
    title: "Explore Disciplines",
    description:
      "Discover the different fields and branches of life sciences.",
    icon: Microscope,
    path: "/disciplines",
    label: "Explore",
  },
  {
    title: "My Courses",
    description:
      "Access structured courses and develop your scientific knowledge.",
    icon: BookOpen,
    path: "/courses",
    label: "View courses",
  },
  {
    title: "Learning Pathways",
    description:
      "Follow guided learning journeys designed to build your expertise.",
    icon: TrendingUp,
    path: "/pathways",
    label: "Explore pathways",
  },
  {
    title: "Virtual Laboratory",
    description:
      "Explore laboratory concepts, practical knowledge and techniques.",
    icon: FlaskConical,
    path: "/laboratory",
    label: "Enter laboratory",
  },
  {
    title: "Scientific Calculators",
    description:
      "Access useful tools for scientific calculations and problem-solving.",
    icon: Calculator,
    path: "/calculators",
    label: "Open tools",
  },
  {
    title: "Assessments",
    description:
      "Test your understanding and evaluate what you have learned.",
    icon: ClipboardCheck,
    path: "/assessments",
    label: "Start learning",
  },
  {
    title: "Research Workspace",
    description:
      "Explore scientific research, literature and academic resources.",
    icon: Search,
    path: "/research",
    label: "Explore research",
  },
  {
    title: "BIOVERSE Library",
    description:
      "Discover learning materials and scientific reference resources.",
    icon: Library,
    path: "/library",
    label: "Visit library",
  },
];

const quickAccess = [
  {
    title: "AI Science Tutor",
    description: "Get guided explanations and learning assistance.",
    icon: BrainCircuit,
    path: "/ai-tutor",
  },
  {
    title: "Scientific Identification",
    description: "Explore organisms, specimens and identification concepts.",
    icon: Dna,
    path: "/identification",
  },
  {
    title: "My Achievements",
    description: "Keep track of your learning milestones.",
    icon: Target,
    path: "/achievements",
  },
];

export default function Dashboard() {
  const { user } = useAuth();

  const fullName =
    user?.user_metadata?.full_name ||
    user?.user_metadata?.name ||
    user?.email?.split("@")[0] ||
    "Learner";

  const firstName = fullName.trim().split(/\s+/)[0];

  return (
    <main className="dashboard-page">
      <section className="dashboard-welcome">
        <div className="dashboard-welcome-content">
          <span className="dashboard-eyebrow">
            <Sparkles size={15} />
            YOUR SCIENTIFIC JOURNEY
          </span>

          <h1>
            Welcome back, {firstName}.
          </h1>

          <p>
            Every discovery begins with curiosity.
            Continue exploring, learning and building
            your understanding of the life sciences.
          </p>

          <div className="dashboard-welcome-actions">
            <Link
              to="/disciplines"
              className="dashboard-primary-button"
            >
              Explore BIOVERSE
              <GraduationCap size={18} />
            </Link>

            <Link
              to="/courses"
              className="dashboard-secondary-button"
            >
              Browse courses
            </Link>
          </div>
        </div>

        <div className="dashboard-welcome-visual">
          <div className="dashboard-visual-orbit orbit-one"></div>
          <div className="dashboard-visual-orbit orbit-two"></div>

          <div className="dashboard-visual-core">
            <Dna size={76} strokeWidth={1.2} />
          </div>

          <span className="dashboard-visual-dot dot-one"></span>
          <span className="dashboard-visual-dot dot-two"></span>
          <span className="dashboard-visual-dot dot-three"></span>
        </div>
      </section>

      <PageHeader
        eyebrow="YOUR LEARNING OVERVIEW"
        title="Your Dashboard"
        description="A central space for your scientific learning journey."
      />

      <section className="dashboard-stats">
        <StatCard
          title="Enrolled Courses"
          value="—"
          description="Your registered courses"
          icon="graduation"
        />

        <StatCard
          title="Completed Lessons"
          value="—"
          description="Lessons completed"
          icon="book"
        />

        <StatCard
          title="Learning Progress"
          value="—"
          description="Your overall progress"
          icon="trending"
        />

        <StatCard
          title="Achievements"
          value="—"
          description="Milestones unlocked"
          icon="trophy"
        />
      </section>

      <section className="dashboard-section">
        <div className="dashboard-section-heading">
          <div>
            <span className="dashboard-section-eyebrow">
              DISCOVER
            </span>

            <h2>Explore Your Learning Universe</h2>

            <p>
              Everything you need to study, practise
              and explore life sciences.
            </p>
          </div>
        </div>

        <div className="dashboard-learning-grid">
          {learningAreas.map((area) => {
            const Icon = area.icon;

            return (
              <Link
                to={area.path}
                className="dashboard-learning-card"
                key={area.title}
              >
                <div className="dashboard-card-icon">
                  <Icon size={23} strokeWidth={1.8} />
                </div>

                <div className="dashboard-card-content">
                  <h3>{area.title}</h3>

                  <p>{area.description}</p>

                  <span className="dashboard-card-link">
                    {area.label}
                    <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="dashboard-section dashboard-quick-section">
        <div className="dashboard-section-heading">
          <div>
            <span className="dashboard-section-eyebrow">
              YOUR PERSONAL SPACE
            </span>

            <h2>Quick Access</h2>

            <p>
              Reach important BIOVERSE tools and features.
            </p>
          </div>
        </div>

        <div className="dashboard-quick-grid">
          {quickAccess.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                to={item.path}
                className="dashboard-quick-card"
                key={item.title}
              >
                <div className="dashboard-quick-icon">
                  <Icon size={22} />
                </div>

                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>

                <span aria-hidden="true">↗</span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="dashboard-bottom-banner">
        <div className="dashboard-bottom-icon">
          <BrainCircuit size={27} />
        </div>

        <div>
          <h2>Curiosity is the beginning of discovery.</h2>

          <p>
            Keep asking questions. Keep exploring.
            Keep building your scientific understanding.
          </p>
        </div>

        <Link to="/ai-tutor">
          Meet your AI Tutor
          <span aria-hidden="true">→</span>
        </Link>
      </section>
    </main>
  );
}