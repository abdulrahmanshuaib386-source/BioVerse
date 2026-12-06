import { AlertTriangle, CheckCircle2, X } from "lucide-react";

import "../styles/confirmation-modal.css";

export default function ConfirmationModal({
  isOpen = false,
  title = "Confirm Action",
  message = "Are you sure you want to continue?",
  confirmText = "Confirm",
  cancelText = "Cancel",
  variant = "danger",
  loading = false,
  onConfirm,
  onCancel,
}) {
  if (!isOpen) return null;

  const isDanger = variant === "danger";

  return (
    <div
      className="confirmation-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !loading) {
          onCancel?.();
        }
      }}
    >
      <section
        className="confirmation-modal"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirmation-title"
        aria-describedby="confirmation-message"
      >
        <button
          type="button"
          className="confirmation-close"
          onClick={onCancel}
          disabled={loading}
          aria-label="Close dialog"
        >
          <X size={19} />
        </button>

        <div
          className={`confirmation-icon ${
            isDanger ? "confirmation-danger" : "confirmation-success"
          }`}
        >
          {isDanger ? (
            <AlertTriangle size={27} />
          ) : (
            <CheckCircle2 size={27} />
          )}
        </div>

        <h2 id="confirmation-title">{title}</h2>

        <p id="confirmation-message">{message}</p>

        <div className="confirmation-actions">
          <button
            type="button"
            className="confirmation-cancel"
            onClick={onCancel}
            disabled={loading}
          >
            {cancelText}
          </button>

          <button
            type="button"
            className={`confirmation-submit ${
              isDanger ? "submit-danger" : "submit-success"
            }`}
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? "Please wait..." : confirmText}
          </button>
        </div>
      </section>
    </div>
  );
}