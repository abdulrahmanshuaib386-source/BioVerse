import React, {
  Suspense,
  lazy,
  useState,
} from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Link,
} from "react-router-dom";

import { Menu } from "lucide-react";

import { useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import LoadingScreen from "./components/LoadingScreen";
import Sidebar from "./components/Sidebar";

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
  const [sidebarOpen, setSidebarOpen] = useState(false);

  async function handleSignOut() {
    const { error } = await signOut();

    if (error) {
      console.error("BIOVERSE sign-out error:", error.message);
    }
  }

  function closeSidebar() {
    setSidebarOpen(false);
  }

  return (
    <div style={styles.app}>
      <Sidebar
        isOpen={sidebarOpen}
        onClose={closeSidebar}
      />

      <main style={styles.main}>
        <header style={styles.header}>
          <div style={styles.headerLeft}>
            <button
              type="button"
              className="dashboard-menu-toggle"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={sidebarOpen}
            >
              <Menu size={23} />
            </button>

            <div>
              <strong>BIOVERSE Learning Platform</strong>

              <p style={styles.subtitle}>
                Explore. Learn. Discover.
              </p>
            </div>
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

      <style>
        {`
          .dashboard-menu-toggle {
            display: none;
            align-items: center;
            justify-content: center;
            width: 42px;
            height: 42px;
            border: 1px solid #e2eae5;
            border-radius: 9px;
            background: #ffffff;
            color: #174b3e;
            cursor: pointer;
          }

          @media (max-width: 850px) {
            .dashboard-menu-toggle {
              display: flex;
            }
          }
        `}
      </style>
    </div>
  );
}

function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Suspense fallback={<AppLoading />}>
            <LandingPage />
          </Suspense>
        }
      />

      <Route
        path="/auth"
        element={
          <Suspense fallback={<AppLoading />}>
            <AuthPage />
          </Suspense>
        }
      />

      <Route
        path="/landing"
        element={<Navigate to="/" replace />}
      />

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
    minHeight: "100dvh",
    background: "#f7faf8",
    color: "#25332e",
    fontFamily: '"DM Sans", sans-serif',
  },

  main: {
    flex: 1,
    minWidth: 0,
    display: "flex",
    flexDirection: "column",
  },

  header: {
    minHeight: "76px",
    padding: "15px 25px",
    background: "#ffffff",
    borderBottom: "1px solid #e2eae5",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "15px",
    flexWrap: "wrap",
  },

  headerLeft: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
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
    minWidth: 0,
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