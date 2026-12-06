import {
  BookOpen,
  Clock,
  BarChart3,
  ArrowUpRight,
} from "lucide-react";

import "../styles/course-card.css";

export default function CourseCard({
  id,
  title = "Introduction to Microbiology",
  description = "Explore the fascinating world of microorganisms.",
  discipline = "Microbiology",
  level = "100 Level",
  duration = "6 Weeks",
  lessons = 12,
  progress = 0,
  instructor = "BIOVERSE Learning Team",
  onClick,
}) {
  const safeProgress = Math.min(
    100,
    Math.max(0, Number(progress) || 0)
  );

  function handleClick() {
    onClick?.({ id, title });
  }

  return (
    <article
      className="course-card"
      onClick={handleClick}
      onKeyDown={(event) => {
        if (onClick && (event.key === "Enter" || event.key === " ")) {
          event.preventDefault();
          handleClick();
        }
      }}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      <div className="course-card-header">
        <span className="course-discipline">{discipline}</span>
        <ArrowUpRight size={19} className="course-arrow" />
      </div>

      <div className="course-card-body">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>

      <div className="course-card-meta">
        <span>
          <BarChart3 size={15} />
          {level}
        </span>

        <span>
          <Clock size={15} />
          {duration}
        </span>

        <span>
          <BookOpen size={15} />
          {lessons} Lessons
        </span>
      </div>

      <div className="course-card-instructor">
        <span>Instructor</span>
        <strong>{instructor}</strong>
      </div>

      <div className="course-progress-section">
        <div className="course-progress-label">
          <span>Your progress</span>
          <strong>{safeProgress}%</strong>
        </div>

        <div
          className="course-progress-track"
          role="progressbar"
          aria-valuenow={safeProgress}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="course-progress-fill"
            style={{ width: `${safeProgress}%` }}
          />
        </div>
      </div>
    </article>
  );
}