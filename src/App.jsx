import React, { Suspense, lazy } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  NavLink,
  Link,
} from "react-router-dom";

import { useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import LoadingScreen from "./components/LoadingScreen";

const AuthPage = lazy(() => import("./pages/Auth.jsx"));
const LandingPage = lazy(() => import("./pages/Landing.jsx"));

const pageFiles = import.meta.glob("./pages/**/*.jsx");

const toSlug = (filename) =>
  filename
    .replace(/\.jsx$/i, "")
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/_/g, "-")
    .toLowerCase();

const pages = Object.entries(pageFiles)
  .filter(
    ([path]) =>
      !path.endsWith("/Auth.jsx") &&
      !path.endsWith("/Landing.jsx")
  )
  .map(([path, loader]) => {
    const filename = path.split("/").pop();

    return {
      path: `/${toSlug(filename)}`,
      Component: lazy(loader),
    };
  });

const navigation = [
  { label: "Dashboard", path: "/dashboard" },
  { label: "Disciplines", path: "/disciplines" },
  { label: "Courses", path: "/courses" },
  { label: "Learning Pathways", path: "/pathways" },
  { label: "Laboratory", path: "/laboratory" },
  { label: "Sample Identification", path: "/identification" },
  { label: "Scientific Calculators", path: "/calculators" },
  { label: "Assessments", path: "/assessments" },
  { label: "Research Workspace", path: "/research" },
  { label: "Research Library", path: "/library" },
  { label: "AI Science Tutor", path: "/ai-tutor" },
  { label: "Achievements", path: "/achievements" },
  { label: "Notifications", path: "/notifications" },
  { label: "My Profile", path: "/profile" },
  { label: "Settings", path: "/settings" },
];

function AppLoading() {
  return <LoadingScreen />;
}

function NotFound() {
  return (
    <div style={styles.notFound}>
      <span style={styles.notFoundCode}>404</span>

      <h1>Page not found</h1>

      <p>
        The page you are looking for does not exist
        or may have been moved.
      </p>

      <Link to="/" style={styles.homeButton}>
        Return Home
      </Link>
    </div>
  );
}

function DashboardLayout({ PageComponent }) {
  const { user, signOut } = useAuth();

  const availablePages = navigation.filter((item) =>
    pages.some((page) => page.path === item.path)
  );

  async function handleSignOut() {
    await signOut();
  }

  return (
    <div style={styles.app}>
      <aside style={styles.sidebar}>
        <Link to="/dashboard" style={styles.brand}>
          <h2>BIOVERSE</h2>

          <small>
            Explore Life. Understand Science.
          </small>
        </Link>

        <nav style={styles.navigation}>
          {availablePages.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              style={({ isActive }) => ({
                ...styles.navLink,
                ...(isActive ? styles.activeLink : {}),
              })}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          onClick={handleSignOut}
          style={styles.logout}
        >
          Sign Out
        </button>
      </aside>

      <main style={styles.main}>
        <header style={styles.header}>
          <div>
            <strong>BIOVERSE Learning Platform</strong>

            <p style={styles.subtitle}>
              Explore. Learn. Discover.
            </p>
          </div>

          <div style={styles.userInfo}>
            {user?.email || "Welcome to BIOVERSE"}
          </div>
        </header>

        <section style={styles.content}>
          <Suspense fallback={<AppLoading />}>
            {PageComponent ? (
              <PageComponent />
            ) : (
              <NotFound />
            )}
          </Suspense>
        </section>

        <footer style={styles.footer}>
          BIOVERSE © {new Date().getFullYear()}.
          Explore Life. Understand Science.
        </footer>
      </main>
    </div>
  );
}

function AppRoutes() {
  return (
    <Routes>
      {/* Public landing page */}
      <Route
        path="/"
        element={
          <Suspense fallback={<AppLoading />}>
            <LandingPage />
          </Suspense>
        }
      />

      {/* Authentication */}
      <Route
        path="/auth"
        element={
          <Suspense fallback={<AppLoading />}>
            <AuthPage />
          </Suspense>
        }
      />

      {/* Backward-compatible landing URL */}
      <Route
        path="/landing"
        element={<Navigate to="/" replace />}
      />

      {/* Protected application pages */}
      {pages.map(({ path, Component }) => (
        <Route
          key={path}
          path={path}
          element={
            <ProtectedRoute>
              <DashboardLayout
                PageComponent={Component}
              />
            </ProtectedRoute>
          }
        />
      ))}

      {/* Unknown routes */}
      <Route
        path="*"
        element={<NotFound />}
      />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

const styles = {
  app: {
    display: "flex",
    minHeight: "100vh",
    background: "#f7faf8",
    color: "#25332e",
    fontFamily: '"DM Sans", sans-serif',
  },

  sidebar: {
    width: "250px",
    minWidth: "250px",
    background: "#123d32",
    color: "#ffffff",
    padding: "24px 16px",
    display: "flex",
    flexDirection: "column",
  },

  brand: {
    marginBottom: "30px",
    color: "#ffffff",
    textDecoration: "none",
  },

  navigation: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },

  navLink: {
    color: "#d9e9e1",
    textDecoration: "none",
    padding: "12px",
    borderRadius: "7px",
    fontSize: "13px",
    transition: "background 0.2s",
  },

  activeLink: {
    background: "#247b60",
    color: "#ffffff",
    fontWeight: "bold",
  },

  logout: {
    marginTop: "auto",
    padding: "12px",
    border: "none",
    borderRadius: "7px",
    background: "#e5f2eb",
    color: "#123d32",
    cursor: "pointer",
    fontWeight: "bold",
  },

  main: {
    flex: 1,
    minWidth: 0,
    display: "flex",
    flexDirection: "column",
  },

  header: {
    padding: "20px 25px",
    background: "#ffffff",
    borderBottom: "1px solid #e2eae5",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "15px",
    flexWrap: "wrap",
  },

  subtitle: {
    margin: "5px 0 0",
    fontSize: "12px",
    color: "#718078",
  },

  userInfo: {
    fontSize: "13px",
    color: "#718078",
    overflowWrap: "anywhere",
  },

  content: {
    flex: 1,
    padding: "25px",
    overflowX: "auto",
  },

  footer: {
    padding: "18px",
    textAlign: "center",
    fontSize: "12px",
    color: "#718078",
  },

  notFound: {
    minHeight: "75vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    padding: "25px",
  },

  notFoundCode: {
    fontSize: "65px",
    fontWeight: "800",
    color: "#247b60",
  },

  homeButton: {
    display: "inline-block",
    marginTop: "15px",
    padding: "12px 22px",
    borderRadius: "8px",
    background: "#123d32",
    color: "#ffffff",
    textDecoration: "none",
  },
};