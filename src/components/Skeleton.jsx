import "../styles/skeleton.css";

export function Skeleton({
  width = "100%",
  height = "18px",
  radius = "8px",
  className = "",
}) {
  return (
    <div
      className={`bio-skeleton ${className}`}
      style={{
        width,
        height,
        borderRadius: radius,
      }}
      aria-hidden="true"
    />
  );
}

export function CourseSkeleton() {
  return (
    <div className="skeleton-course-card">
      <Skeleton height="150px" radius="12px" />
      <div className="skeleton-course-content">
        <Skeleton width="35%" height="12px" />
        <Skeleton width="80%" height="22px" />
        <Skeleton width="100%" height="12px" />
        <Skeleton width="65%" height="12px" />
        <Skeleton width="100%" height="8px" />
        <Skeleton width="30%" height="36px" radius="8px" />
      </div>
    </div>
  );
}

export function ProfileSkeleton() {
  return (
    <div className="skeleton-profile">
      <Skeleton width="76px" height="76px" radius="50%" />
      <div className="skeleton-profile-content">
        <Skeleton width="170px" height="20px" />
        <Skeleton width="120px" height="13px" />
      </div>
    </div>
  );
}

export default Skeleton;