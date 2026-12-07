import { useEffect } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  Microscope,
  Route,
  FlaskConical,
  Dna,
  Search,
  Calculator,
  ClipboardCheck,
  Library,
  BrainCircuit,
  Trophy,
  Bell,
  UserRound,
  Settings,
  Atom,
  X,
} from "lucide-react";

import { navigation } from "../data/navigation";
import "../styles/sidebar.css";

const iconMap = {
  LayoutDashboard,
  BookOpen,
  Microscope,
  Route,
  FlaskConical,
  Dna,
  Search,
  Calculator,
  ClipboardCheck,
  Library,
  BrainCircuit,
  Trophy,
  Bell,
  UserRound,
  Settings,
};

export default function Sidebar({ isOpen = false, onClose }) {
  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose?.();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <>
      <button
        type="button"
        className={`sidebar-overlay ${isOpen ? "visible" : ""}`}
        onClick={onClose}
        aria-label="Close navigation"
        tabIndex={isOpen ? 0 : -1}
      />

      <aside
        className={`bioverse-sidebar ${isOpen ? "sidebar-open" : ""}`}
        aria-label="Main navigation"
      >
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
          {navigation.map((section) => (
            <div className="sidebar-section" key={section.id}>
              <h3>{section.title}</h3>

              <nav aria-label={section.title}>
                {section.items.map((item) => {
                  const Icon = iconMap[item.icon];

                  if (!Icon) return null;

                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `sidebar-link ${isActive ? "active" : ""}`
                      }
                    >
                      <Icon size={18} strokeWidth={1.8} />
                      <span>{item.label}</span>
                    </NavLink>
                  );
                })}
              </nav>
            </div>
          ))}
        </div>

        <div className="sidebar-footer">
          <div className="sidebar-footer-icon">
            <Atom size={19} />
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