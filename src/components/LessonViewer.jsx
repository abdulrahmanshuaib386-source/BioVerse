import {
  BookOpen,
  CheckCircle2,
  Clock,
  ChevronLeft,
  ChevronRight,
  PlayCircle,
} from "lucide-react";

import "../styles/lesson-viewer.css";

export default function LessonViewer({
  title = "Introduction to the Lesson",
  description = "",
  content = [],
  duration = "15 minutes",
  lessonNumber = 1,
  totalLessons = 1,
  completed = false,
  onComplete,
  onPrevious,
  onNext,
}) {
  function handleComplete() {
    onComplete?.();
  }

  return (
    <main className="lesson-viewer">
      <header className="lesson-header">
        <div className="lesson-breadcrumb">
          <BookOpen size={16} />
          <span>Learning Centre</span>
          <span>/</span>
          <span>Lesson {lessonNumber}</span>
        </div>

        <div className="lesson-heading">
          <div>
            <span className="lesson-label">LESSON {lessonNumber}</span>
            <h1>{title}</h1>
            {description && <p>{description}</p>}
          </div>

          <div className="lesson-duration">
            <Clock size={16} />
            <span>{duration}</span>
          </div>
        </div>

        <div className="lesson-progress">
          <div>
            <span>Lesson progress</span>
            <strong>
              {lessonNumber} of {totalLessons}
            </strong>
          </div>

          <div className="lesson-progress-track">
            <div
              className="lesson-progress-fill"
              style={{
                width: `${
                  totalLessons > 0
                    ? Math.min(100, (lessonNumber / totalLessons) * 100)
                    : 0
                }%`,
              }}
            />
          </div>
        </div>
      </header>

      <section className="lesson-content">
        {content.length > 0 ? (
          content.map((section, index) => (
            <article className="lesson-section" key={section.id || index}>
              {section.heading && <h2>{section.heading}</h2>}

              {section.type === "video" && section.url ? (
                <div className="lesson-video">
                  <video controls preload="metadata">
                    <source src={section.url} type="video/mp4" />
                    Your browser does not support video playback.
                  </video>
                </div>
              ) : section.type === "image" && section.url ? (
                <img
                  className="lesson-image"
                  src={section.url}
                  alt={section.alt || section.heading || "Lesson illustration"}
                  loading="lazy"
                />
              ) : section.type === "list" ? (
                <ul>
                  {(section.items || []).map((item, itemIndex) => (
                    <li key={itemIndex}>{item}</li>
                  ))}
                </ul>
              ) : (
                section.text && <p>{section.text}</p>
              )}
            </article>
          ))
        ) : (
          <div className="lesson-empty">
            <PlayCircle size={38} />
            <h2>Lesson content coming soon</h2>
            <p>
              Learning materials for this lesson have not been published yet.
            </p>
          </div>
        )}
      </section>

      <footer className="lesson-actions">
        <button
          type="button"
          className="lesson-previous"
          onClick={onPrevious}
          disabled={!onPrevious}
        >
          <ChevronLeft size={18} />
          Previous
        </button>

        <button
          type="button"
          className={`lesson-complete ${completed ? "is-complete" : ""}`}
          onClick={handleComplete}
          disabled={completed || content.length === 0}
        >
          <CheckCircle2 size={18} />
          {completed ? "Completed" : "Mark as complete"}
        </button>

        <button
          type="button"
          className="lesson-next"
          onClick={onNext}
          disabled={!onNext}
        >
          Next
          <ChevronRight size={18} />
        </button>
      </footer>
    </main>
  );
}