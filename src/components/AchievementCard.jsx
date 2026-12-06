import {
  Award,
  BookOpen,
  Trophy,
  Star,
  Target,
  Flame,
  Lock,
} from "lucide-react";
import "../styles/achievement.css";

const achievementIcons = {
  award: Award,
  book: BookOpen,
  trophy: Trophy,
  star: Star,
  target: Target,
  flame: Flame,
};

export default function AchievementCard({
  title = "First Steps",
  description = "Complete your first learning activity.",
  icon = "award",
  earned = false,
  date = null,
  points = 10,
}) {
  const Icon = achievementIcons[icon] || Award;

  return (
    <article
      className={`achievement-card ${earned ? "earned" : "locked"}`}
      aria-label={`${title}: ${earned ? "Unlocked" : "Locked"}`}
    >
      <div className="achievement-icon">
        {earned ? <Icon size={27} /> : <Lock size={23} />}
      </div>

      <div className="achievement-content">
        <div className="achievement-heading">
          <h3>{title}</h3>
          <span className="achievement-points">
            {points} XP
          </span>
        </div>

        <p>{description}</p>

        <div className="achievement-footer">
          <span className={`achievement-status ${earned ? "unlocked" : ""}`}>
            {earned ? "Unlocked" : "Not yet unlocked"}
          </span>

          {earned && date && (
            <time dateTime={date}>
              {new Date(date).toLocaleDateString()}
            </time>
          )}
        </div>
      </div>
    </article>
  );
}