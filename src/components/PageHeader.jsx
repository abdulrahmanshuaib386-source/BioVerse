import { ChevronRight } from "lucide-react";
import "../styles/page-header.css";

export default function PageHeader({
  title,
  description,
  breadcrumbs = [],
  actions,
  eyebrow,
}) {
  return (
    <header className="bio-page-header">
      {breadcrumbs.length > 0 && (
        <nav className="page-breadcrumbs" aria-label="Breadcrumb">
          {breadcrumbs.map((item, index) => (
            <span className="breadcrumb-item" key={`${item.label}-${index}`}>
              {item.path ? (
                <a href={item.path}>{item.label}</a>
              ) : (
                <span aria-current="page">{item.label}</span>
              )}

              {index < breadcrumbs.length - 1 && (
                <ChevronRight size={14} />
              )}
            </span>
          ))}
        </nav>
      )}

      <div className="page-header-content">
        <div className="page-header-text">
          {eyebrow && (
            <span className="page-header-eyebrow">{eyebrow}</span>
          )}

          <h1>{title}</h1>

          {description && <p>{description}</p>}
        </div>

        {actions && (
          <div className="page-header-actions">
            {actions}
          </div>
        )}
      </div>
    </header>
  );
}