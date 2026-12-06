import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  GraduationCap,
  Route,
  FlaskConical,
  Microscope,
  ScanSearch,
  Calculator,
  ClipboardCheck,
  Library,
  BrainCircuit,
  Trophy,
  Bell,
  Settings,
  ShieldCheck,
  Atom,
  X,
} from "lucide-react";

import "../styles/sidebar.css";

const sidebarSections = [
  {
    title: "OVERVIEW",
    links: [
      { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
      { label: "My Learning", path: "/courses", icon: BookOpen },
      { label: "Disciplines", path: "/disciplines", icon: GraduationCap },
      { label: "Learning Pathways", path: "/pathways", icon: Route },
    ],
  },
  {
    title: "SCIENCE TOOLS",
    links: [
      { label: "Virtual Laboratory", path: "/laboratory", icon: FlaskConical },
      { label: "Sample Identification", path: "/identification", icon: ScanSearch },
      { label: "Scientific Calculators", path: "/calculators", icon: Calculator },
      { label: "Assessments", path: "/assessments", icon: ClipboardCheck },
    ],
  },
  {
    title: "RESEARCH & DISCOVERY",
    links: [
      { label: "Research Centre", path: "/research", icon: Microscope },
      { label: "Digital Library", path: "/library", icon: Library },
      { label: "AI Science Tutor", path: "/ai-tutor", icon: BrainCircuit },
    ],
  },
  {
    title: "MY ACCOUNT",
    links: [
      { label: "Achievements", path: "/achievements", icon: Trophy },
      { label: "Notifications", path: "/notifications", icon: Bell },
      { label: "Settings", path: "/settings", icon: Settings },
    ],
  },
];

export default function Sidebar({ isOpen = false, onClose }) {
  return (
    <>
      <div
        className={`sidebar-overlay ${isOpen ? "visible" : ""}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className={`bioverse-sidebar ${isOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-heading">
          <div className="sidebar-brand">
            <span className="sidebar-brand-icon">
              <Atom size={23} />
            </span>

            <div>
              <h2>BIOVERSE</h2>
              <p>Learning Universe</p>
            </div>
          </div>

          <button
            type="button"
            className="sidebar-close"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <X size={21} />
          </button>
        </div>

        <div className="sidebar-content">
          {sidebarSections.map((section) => (
            <div className="sidebar-section" key={section.title}>
              <h3>{section.title}</h3>

              <nav aria-label={section.title}>
                {section.links.map(({ label, path, icon: Icon }) => (
                  <NavLink
                    key={path}
                    to={path}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `sidebar-link ${isActive ? "active" : ""}`
                    }
                  >
                    <Icon size={18} strokeWidth={1.8} />
                    <span>{label}</span>
                  </NavLink>
                ))}
              </nav>
            </div>
          ))}
        </div>

        <div className="sidebar-footer">
          <div className="sidebar-footer-icon">
            <ShieldCheck size={19} />
          </div>

          <div>
            <strong>Keep Exploring</strong>
            <p>Your journey in science continues.</p>
          </div>
        </div>
      </aside>
    </>
  );
}