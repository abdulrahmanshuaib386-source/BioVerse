import { Atom } from "lucide-react";
import "../styles/loading.css";

export default function LoadingScreen() {
  return (
    <main
      className="bioverse-loading"
      role="status"
      aria-live="polite"
      aria-label="Loading BIOVERSE"
    >
      <div className="loading-content">
        <div className="loading-symbol">
          <Atom size={42} strokeWidth={1.6} />
        </div>

        <h1>BIOVERSE</h1>

        <p className="loading-tagline">
          Explore Life. Understand Science.
        </p>

        <div className="loading-spinner">
          <span></span>
        </div>

        <p className="loading-caption">
          Preparing your scientific universe...
        </p>
      </div>
    </main>
  );
}