import { TrendingUp, BookOpen, CheckCircle2, Clock } from "lucide-react";
import "../styles/progress.css";

export default function ProgressCard({
  progress = 0,
  completedCourses = 0,
  completedLessons = 0,
  learningHours = 0,
  title = "Your Learning Progress",
}) {
  const percentage = Math.min(
    100,
    Math.max(0, Number(progress) || 0)
  );

  const stats = [
    {
      label: "Completed Courses",
      value: completedCourses,
      icon: BookOpen,
    },
    {
      label: "Completed Lessons",
      value: completedLessons,
      icon: CheckCircle2,
    },
    {
      label: "Learning Hours",
      value: learningHours,
      icon: Clock,
    },
  ];

  return (
    <section className="progress-card">
      <div className="progress-card-header">
        <div>
          <h3>{title}</h3>
          <p>Keep building your scientific knowledge.</p>
        </div>

        <span className="progress-trend-icon">
          <TrendingUp size={19} />
        </span>
      </div>

      <div className="progress-overview">
        <div className="progress-percentage">
          <strong>{percentage}%</strong>
          <span>Overall Progress</span>
        </div>

        <div
          className="progress-circle"
          style={{
            background: `conic-gradient(#15966d ${percentage}%, #e8f1ec ${percentage}% 100%)`,
          }}
          role="progressbar"
          aria-valuenow={percentage}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Overall learning progress"
        >
          <div className="progress-circle-inner">
            <span>{percentage}%</span>
          </div>
        </div>
      </div>

      <div className="progress-bar-track">
        <div
          className="progress-bar-fill"
          style={{ width: `${percentage}%` }}
        />
      </div>

      <div className="progress-stat-grid">
        {stats.map(({ label, value, icon: Icon }) => (
          <div className="progress-stat" key={label}>
            <span className="progress-stat-icon">
              <Icon size={17} />
            </span>

            <div>
              <strong>{value}</strong>
              <small>{label}</small>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}