import { Link } from "react-router-dom";
import {
  Atom,
  BookOpen,
  Microscope,
  Mail,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";

import "../styles/footer.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bioverse-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <div className="footer-logo">
            <Atom size={27} />
          </div>

          <h2>BIOVERSE</h2>

          <p className="footer-tagline">
            Explore Life. Understand Science. Discover Possibilities.
          </p>

          <p className="footer-description">
            An interactive learning and scientific exploration
            platform built to make Life Sciences more accessible,
            engaging and practical.
          </p>
        </div>

        <div className="footer-column">
          <h3>Explore</h3>
          <Link to="/disciplines">
            <BookOpen size={15} /> Disciplines
          </Link>
          <Link to="/courses">Courses</Link>
          <Link to="/laboratory">
            <Microscope size={15} /> Virtual Laboratory
          </Link>
          <Link to="/library">Digital Library</Link>
        </div>

        <div className="footer-column">
          <h3>Platform</h3>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/pathways">Learning Pathways</Link>
          <Link to="/calculators">Scientific Calculators</Link>
          <Link to="/ai-tutor">AI Science Tutor</Link>
        </div>

        <div className="footer-column">
          <h3>Information</h3>
          <Link to="/about">About BIOVERSE</Link>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms of Use</Link>
          <a href="mailto:support@bioverse.com">
            <Mail size={15} /> Contact Support
          </a>
        </div>
      </div>

      <div className="footer-disclaimer">
        <ShieldCheck size={17} />
        <p>
          BIOVERSE supports scientific learning and exploration.
          Its educational content does not replace professional
          laboratory supervision, verified academic instruction
          or professional advice.
        </p>
      </div>

      <div className="footer-bottom">
        <p>
          © {currentYear} BIOVERSE. All rights reserved.
        </p>

        <a href="#top" className="footer-back-to-top">
          Back to top <ArrowUpRight size={15} />
        </a>
      </div>
    </footer>
  );
}