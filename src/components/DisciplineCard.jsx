import {
  Microscope,
  Dna,
  Leaf,
  Bug,
  FlaskConical,
  ArrowUpRight,
} from "lucide-react";

import "../styles/discipline-card.css";

const disciplineIcons = {
  microbiology: Microscope,
  genetics: Dna,
  botany: Leaf,
  zoology: Bug,
  biochemistry: FlaskConical,
};

export default function DisciplineCard({
  id,
  name = "Microbiology",
  description = "Explore microorganisms and their impact on life.",
  courses = 0,
  level = "Undergraduate",
  icon = "microbiology",
  color = "green",
  path,
  onClick,
}) {
  const Icon = disciplineIcons[icon] || Microscope;

  function handleClick() {
    if (onClick) {
      onClick({ id, name, path });
    }
  }

  return (
    <article
      className={`discipline-card discipline-${color}`}
      onClick={handleClick}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          handleClick();
        }
      }}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      <div className="discipline-card-top">
        <div className="discipline-icon">
          <Icon size={26} />
        </div>

        <ArrowUpRight size={20} className="discipline-arrow" />
      </div>

      <div className="discipline-card-content">
        <span className="discipline-level">{level}</span>

        <h3>{name}</h3>

        <p>{description}</p>
      </div>

      <div className="discipline-card-footer">
        <span>{courses} Courses</span>
        <span>Explore discipline</span>
      </div>
    </article>
  );
}