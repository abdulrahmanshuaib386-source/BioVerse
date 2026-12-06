import { AlertTriangle, RefreshCw, ArrowLeft } from "lucide-react";
import "../styles/error-state.css";

export default function ErrorState({
  title = "Something went wrong",
  message = "We couldn't load this content. Please try again.",
  onRetry,
  onBack,
  retryLabel = "Try again",
}) {
  return (
    <section className="bio-error-state" role="alert">
      <div className="error-state-icon">
        <AlertTriangle size={32} strokeWidth={1.7} />
      </div>

      <h3>{title}</h3>

      <p>{message}</p>

      <div className="error-state-actions">
        {onRetry && (
          <button
            type="button"
            className="error-retry-button"
            onClick={onRetry}
          >
            <RefreshCw size={16} />
            {retryLabel}
          </button>
        )}

        {onBack && (
          <button
            type="button"
            className="error-back-button"
            onClick={onBack}
          >
            <ArrowLeft size={16} />
            Go back
          </button>
        )}
      </div>
    </section>
  );
}