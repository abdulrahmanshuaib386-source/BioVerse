import { useState } from "react";

import {
  Activity,
  Atom,
  BookOpen,
  Brain,
  Calculator,
  ChartNoAxesCombined,
  ChevronRight,
  FlaskConical,
  GraduationCap,
  Home,
  Leaf,
  Microscope,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Target,
  Users,
} from "lucide-react";

const disciplines = [
  "Microbiology",
  "Biochemistry",
  "Molecular Biology & Genetics",
  "Anatomy",
  "Physiology",
  "Immunology",
  "Pharmacology",
  "Pathology & Medical Laboratory Science",
  "Botany & Plant Science",
  "Zoology & Animal Science",
  "Cell Biology",
  "Virology",
  "Mycology",
  "Parasitology",
  "Biotechnology",
  "Bioinformatics",
  "Environmental Science & Ecology",
  "Food Science & Nutrition",
  "Agricultural Science",
  "Marine Biology",
  "Forensic Science",
  "Public Health & Epidemiology",
  "Human Biology & Nursing Science",
];

const navigation = [
  { name: "Dashboard", icon: Home },
  { name: "Disciplines", icon: Microscope },
  { name: "Courses", icon: BookOpen },
  { name: "Laboratory", icon: FlaskConical },
  { name: "Calculators", icon: Calculator },
  { name: "Analysis Tools", icon: ChartNoAxesCombined },
  { name: "Research Centre", icon: Brain },
  { name: "Assessments", icon: Target },
];

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [search, setSearch] = useState("");

  const filteredDisciplines = disciplines.filter((discipline) =>
    discipline.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app-shell">

      <aside className="sidebar">

        <div className="brand">
          <div className="brand-icon">
            <Atom size={25} />
          </div>

          <div>
            <h1>BIOVERSE</h1>
            <span>SCIENCE & DISCOVERY</span>
          </div>
        </div>

        <div className="sidebar-label">WORKSPACE</div>

        <nav className="navigation">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={
                  activePage === item.name
                    ? "nav-item active"
                    : "nav-item"
                }
                onClick={() => setActivePage(item.name)}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <button className="nav-item">
            <Settings size={19} />
            <span>Settings</span>
          </button>

          <div className="sidebar-note">
            <Sparkles size={20} />

            <h3>Discover More</h3>

            <p>
              Explore the science of life, from fundamental
              principles to advanced research.
            </p>
          </div>

          <div className="sidebar-footer">
            BIOVERSE © 2026
          </div>
        </div>

      </aside>

      <main className="main-content">

        <header className="topbar">

          <div className="mobile-brand">
            <Atom size={23} />
            <strong>BIOVERSE</strong>
          </div>

          <div className="breadcrumb">
            Learning Environment / {activePage}
          </div>

          <div className="topbar-right">
            <span className="free-badge">FREE ACCESS</span>

            <div className="avatar">
              <Users size={19} />
            </div>
          </div>

        </header>

        <div className="page-content">

          {activePage === "Dashboard" && (
            <>
              <section className="welcome-section">

                <div>
                  <span className="eyebrow">
                    YOUR SCIENTIFIC JOURNEY STARTS HERE
                  </span>

                  <h2>
                    Explore the world
                    <br />
                    <span>of Life Sciences.</span>
                  </h2>

                  <p>
                    Learn, investigate, calculate and discover
                    the science behind living systems.
                  </p>

                  <button
                    className="primary-button"
                    onClick={() => setActivePage("Disciplines")}
                  >
                    Explore Disciplines
                    <ChevronRight size={18} />
                  </button>
                </div>

                <div className="hero-illustration">
                  <div className="hero-circle">
                    <Microscope size={76} />
                  </div>

                  <div className="floating-icon icon-one">
                    <Atom size={25} />
                  </div>

                  <div className="floating-icon icon-two">
                    <Leaf size={25} />
                  </div>

                  <div className="floating-icon icon-three">
                    <Activity size={25} />
                  </div>
                </div>

              </section>

              <section className="stats-grid">

                <div className="stat-card">
                  <div className="stat-icon green">
                    <Microscope size={22} />
                  </div>

                  <div>
                    <h3>23</h3>
                    <p>Scientific disciplines</p>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon blue">
                    <GraduationCap size={22} />
                  </div>

                  <div>
                    <h3>6</h3>
                    <p>Learning pathways</p>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon orange">
                    <Calculator size={22} />
                  </div>

                  <div>
                    <h3>Tools</h3>
                    <p>Scientific calculators</p>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon purple">
                    <ShieldCheck size={22} />
                  </div>

                  <div>
                    <h3>Learn</h3>
                    <p>At your own pace</p>
                  </div>
                </div>

              </section>

              <section className="section-block">

                <div className="section-heading">
                  <div>
                    <span className="eyebrow">GET STARTED</span>
                    <h2>Explore Life Sciences</h2>
                  </div>

                  <button
                    className="text-button"
                    onClick={() => setActivePage("Disciplines")}
                  >
                    View all <ChevronRight size={16} />
                  </button>
                </div>

                <div className="discipline-preview">
                  {disciplines.slice(0, 6).map((discipline, index) => (
                    <button
                      className="discipline-card"
                      key={discipline}
                      onClick={() => setActivePage("Disciplines")}
                    >
                      <div className={`discipline-icon color-${index + 1}`}>
                        {index === 0 && <Microscope size={25} />}
                        {index === 1 && <Atom size={25} />}
                        {index === 2 && <Activity size={25} />}
                        {index === 3 && <Stethoscope size={25} />}
                        {index === 4 && <Brain size={25} />}
                        {index === 5 && <ShieldCheck size={25} />}
                      </div>

                      <h3>{discipline}</h3>

                      <span>
                        Explore discipline
                        <ChevronRight size={14} />
                      </span>
                    </button>
                  ))}
                </div>

              </section>

              <section className="section-block">

                <div className="section-heading">
                  <div>
                    <span className="eyebrow">YOUR TOOLKIT</span>
                    <h2>Scientific Toolbox</h2>
                  </div>
                </div>

                <div className="tool-grid">

                  <button
                    className="tool-card"
                    onClick={() => setActivePage("Calculators")}
                  >
                    <Calculator size={25} />
                    <h3>Calculators</h3>
                    <p>Scientific formulas and calculations.</p>
                  </button>

                  <button
                    className="tool-card"
                    onClick={() => setActivePage("Laboratory")}
                  >
                    <FlaskConical size={25} />
                    <h3>Virtual Laboratory</h3>
                    <p>Explore experiments and practical learning.</p>
                  </button>

                  <button
                    className="tool-card"
                    onClick={() => setActivePage("Analysis Tools")}
                  >
                    <ChartNoAxesCombined size={25} />
                    <h3>Analysis Tools</h3>
                    <p>Explore scientific data and analysis.</p>
                  </button>

                  <button
                    className="tool-card"
                    onClick={() => setActivePage("Research Centre")}
                  >
                    <Brain size={25} />
                    <h3>Research Centre</h3>
                    <p>Discover scientific literature and research.</p>
                  </button>

                </div>

              </section>
            </>
          )}

          {activePage === "Disciplines" && (
            <section className="section-block">

              <span className="eyebrow">DISCOVER SCIENCE</span>

              <h2>Explore 23 Disciplines</h2>

              <p className="page-description">
                Discover the different branches of Life Sciences
                and find an area you want to explore.
              </p>

              <div className="search-box">
                <Search size={20} />

                <input
                  type="search"
                  placeholder="Search scientific disciplines..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <div className="all-disciplines">
                {filteredDisciplines.map((discipline) => (
                  <button className="discipline-card" key={discipline}>
                    <div className="discipline-icon color-1">
                      <Leaf size={25} />
                    </div>

                    <h3>{discipline}</h3>

                    <span>
                      Explore discipline
                      <ChevronRight size={14} />
                    </span>
                  </button>
                ))}
              </div>

              {filteredDisciplines.length === 0 && (
                <p>No matching discipline found.</p>
              )}

            </section>
          )}

          {activePage !== "Dashboard" &&
            activePage !== "Disciplines" && (
              <section className="coming-soon">

                <div className="coming-icon">
                  <Sparkles size={35} />
                </div>

                <span className="eyebrow">BIOVERSE DEVELOPMENT</span>

                <h2>{activePage}</h2>

                <p>
                  This section is part of the BIOVERSE development
                  roadmap. Its learning features and interactive
                  tools will be developed in upcoming stages.
                </p>

                <button
                  className="primary-button"
                  onClick={() => setActivePage("Dashboard")}
                >
                  Back to Dashboard
                  <ChevronRight size={18} />
                </button>

              </section>
            )}

          <footer className="main-footer">
            <div>
              <strong>BIOVERSE</strong>
              <p>Explore Life. Understand Science. Discover Possibilities.</p>
            </div>

            <span>Building a world of scientific discovery.</span>
          </footer>

        </div>

      </main>

    </div>
  );
}

export default App;