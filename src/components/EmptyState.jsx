import { SearchX, BookOpen, Plus, ArrowRight } from "lucide-react";
import "../styles/empty-state.css";

const iconMap = {
  search: SearchX,
  book: BookOpen,
  create: Plus,
  default: SearchX,
};

export default function EmptyState({
  icon = "default",
  title = "Nothing here yet",
  description = "Content will appear here when it becomes available.",
  actionLabel,
  onAction,
  secondaryLabel,
  onSecondaryAction,
}) {
  const Icon = iconMap[icon] || iconMap.default;

  return (
    <section className="bio-empty-state">
      <div className="empty-state-icon">
        <Icon size={34} strokeWidth={1.6} />
      </div>

      <h3>{title}</h3>

      <p>{description}</p>

      {(actionLabel || secondaryLabel) && (
        <div className="empty-state-actions">
          {actionLabel && (
            <button
              type="button"
              className="empty-state-primary"
              onClick={onAction}
              disabled={!onAction}
            >
              {actionLabel}
              <ArrowRight size={16} />
            </button>
          )}

          {secondaryLabel && (
            <button
              type="button"
              className="empty-state-secondary"
              onClick={onSecondaryAction}
              disabled={!onSecondaryAction}
            >
              {secondaryLabel}
            </button>
          )}
        </div>
      )}
    </section>
  );
}