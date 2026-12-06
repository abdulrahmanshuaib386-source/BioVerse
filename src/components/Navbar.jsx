import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  Atom,
  Menu,
  X,
  LayoutDashboard,
  BookOpen,
  FlaskConical,
  Calculator,
  Microscope,
  BrainCircuit,
  LogOut,
  UserRound,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import "../styles/navbar.css";

const navigationLinks = [
  { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { label: "Disciplines", path: "/disciplines", icon: BookOpen },
  { label: "Laboratory", path: "/laboratory", icon: FlaskConical },
  { label: "Calculators", path: "/calculators", icon: Calculator },
  { label: "Research", path: "/research", icon: Microscope },
  { label: "AI Tutor", path: "/ai-tutor", icon: BrainCircuit },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    const { error } = await signOut();

    if (error) {
      console.error("Sign-out failed:", error.message);
      return;
    }

    setMenuOpen(false);
    navigate("/auth", { replace: true });
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="bioverse-navbar">
      <NavLink
        to="/dashboard"
        className="navbar-brand"
        onClick={closeMenu}
      >
        <span className="navbar-logo">
          <Atom size={25} />
        </span>

        <span className="navbar-brand-text">
          BIOVERSE
          <small>Explore Life. Understand Science.</small>
        </span>
      </NavLink>

      <button
        className="navbar-menu-toggle"
        type="button"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={23} /> : <Menu size={23} />}
      </button>

      <nav className={`navbar-links ${menuOpen ? "open" : ""}`}>
        {navigationLinks.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            onClick={closeMenu}
            className={({ isActive }) =>
              `navbar-link ${isActive ? "active" : ""}`
            }
          >
            <Icon size={17} />
            <span>{label}</span>
          </NavLink>
        ))}

        <div className="navbar-mobile-account">
          <span className="navbar-user">
            <UserRound size={17} />
            {user?.user_metadata?.full_name || user?.email || "My Account"}
          </span>

          <button
            type="button"
            className="navbar-logout"
            onClick={handleLogout}
          >
            <LogOut size={17} />
            Sign out
          </button>
        </div>
      </nav>

      <div className="navbar-account">
        <span className="navbar-user">
          <UserRound size={17} />
          {user?.user_metadata?.full_name || "My Account"}
        </span>

        <button
          type="button"
          className="navbar-logout"
          onClick={handleLogout}
          title="Sign out"
        >
          <LogOut size={17} />
          <span>Sign out</span>
        </button>
      </div>
    </header>
  );
}