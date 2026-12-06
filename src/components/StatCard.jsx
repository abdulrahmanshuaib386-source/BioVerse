import {
  BookOpen,
  Clock,
  GraduationCap,
  Trophy,
  Microscope,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";

import "../styles/stat-card.css";

const iconMap = {
  book: BookOpen,
  clock: Clock,
  graduation: GraduationCap,
  trophy: Trophy,
  microscope: Microscope,
  target: Target,
  trending: TrendingUp,
  users: Users,
};

export default function StatCard({
  title,
  value = 0,
  description,
  icon = "book",
  trend,
  suffix = "",
}) {
  const Icon = iconMap[icon] || BookOpen;

  return (
    <article className="bio-stat-card">
      <div className="stat-card-top">
        <div className="stat-card-icon">
          <Icon size={21} strokeWidth={1.8} />
        </div>

        {trend && (
          <span className="stat-card-trend">
            <TrendingUp size={13} />
            {trend}
          </span>
        )}
      </div>

      <div className="stat-card-info">
        <p className="stat-card-title">{title}</p>

        <h3>
          {value}
          {suffix}
        </h3>

        {description && (
          <p className="stat-card-description">
            {description}
          </p>
        )}
      </div>
    </article>
  );
}