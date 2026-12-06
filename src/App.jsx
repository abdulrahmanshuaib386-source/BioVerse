import React, { Suspense, lazy, useMemo } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  NavLink,
  useLocation,
} from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import LoadingScreen from "./components/LoadingScreen";

const pageFiles = import.meta.glob("./pages/**/*.jsx");

const toSlug = (filename) =>
  filename
    .replace(/\.jsx$/i, "")
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/_/g, "-")
    .toLowerCase();

const pages = Object.entries(pageFiles)
  .filter(([path]) => !path.endsWith("/Auth.jsx"))
  .map(([path, loader]) => {
    const filename = path.split("/").pop();
    const slug = toSlug(filename);

    return {
      path: `/${slug}`,
      name: filename.replace(/\.jsx$/i, "").replace(/([a-z])([A-Z])/g, "$1 $2"),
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
  { label: "Settings", path: "/settings" },
];

function AppLoading() {
  return <LoadingScreen />;
}

function NotFound() {
  return (
    <div style={styles.message}>
      <h2>Page not found</h2>
      <p>The requested BIOVERSE page does not exist.</p>
      <NavLink to="/dashboard">Return to Dashboard</NavLink>
    </div>
  );
}

function DashboardLayout() {
  const { user, signOut } = useAuth();
  const location = useLocation();

  const availablePages = useMemo(() => {
    const existing = new Set(pages.map((page) => page.path));

    return navigation.filter((item) => existing.has(item.path));
  }, []);

  const activePage = pages.find(
    (page) => page.path === location.pathname
  );

  return (
    <div style={styles.app}>
      <aside style={styles.sidebar}>
        <div style={styles.brand}>
          <h2>BIOVERSE</h2>
          <small>Explore Life. Understand Science.</small>
        </div>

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
          onClick={signOut}
          style={styles.logout}
        >
          Sign Out
        </button>
      </aside>

      <main style={styles.main}>
        <header style={styles.header}>
          <div>
            <strong>BIOVERSE Learning Platform</strong>
            <p style={styles.email}>
              {user?.email || "Welcome to BIOVERSE"}
            </p>
          </div>
        </header>

        <section style={styles.content}>
          {activePage ? (
            <Suspense fallback={<AppLoading />}>
              <activePage.Component />
            </Suspense>
          ) : (
            <NotFound />
          )}
        </section>

        <footer style={styles.footer}>
          BIOVERSE © {new Date().getFullYear()}.
          Explore Life. Understand Science. Discover Possibilities.
        </footer>
      </main>
    </div>
  );
}

function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/auth"
        element={
          <Suspense fallback={<AppLoading />}>
            {React.createElement(
              lazy(() => import("./pages/Auth.jsx"))
            )}
          </Suspense>
        }
      />

      <Route
        path="/"
        element={<Navigate to="/dashboard" replace />}
      />

      {pages.map(({ path, Component }) => (
        <Route
          key={path}
          path={path}
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <Component />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
      ))}

      <Route path="*" element={<NotFound />} />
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
    background: "#f5f8f6",
    color: "#19352b",
    fontFamily: "Arial, sans-serif",
  },
  sidebar: {
    width: "250px",
    minWidth: "250px",
    background: "#123d32",
    color: "#fff",
    padding: "24px 16px",
    display: "flex",
    flexDirection: "column",
  },
  brand: {
    marginBottom: "30px",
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
    fontSize: "14px",
  },
  activeLink: {
    background: "#247b60",
    color: "#fff",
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
    background: "#fff",
    borderBottom: "1px solid #e2eae5",
  },
  email: {
    margin: "6px 0 0",
    fontSize: "13px",
    color: "#718078",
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
  message: {
    padding: "30px",
    background: "#fff",
    borderRadius: "10px",
  },
};const styles = {
  app: {
    display: "flex",
    minHeight: "100vh",
    background: "#f5f8f6",
    color: "#19352b",
    fontFamily: "Arial, sans-serif",
  },
  sidebar: {
    width: "250px",
    minWidth: "250px",
    background: "#123d32",
    color: "#fff",
    padding: "24px 16px",
    display: "flex",
    flexDirection: "column",
  },
  brand: {
    marginBottom: "30px",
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
    fontSize: "14px",
  },
  activeLink: {
    background: "#247b60",
    color: "#fff",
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
    background: "#fff",
    borderBottom: "1px solid #e2eae5",
  },
  email: {
    margin: "6px 0 0",
    fontSize: "13px",
    color: "#718078",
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
};

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;