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
  useLocation,
} from "react-router-dom";

import ProtectedRoute from "./components/ProtectedRoute";
import LoadingScreen from "./components/LoadingScreen";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

import { navigation } from "./data/navigation";

const AuthPage = lazy(() => import("./pages/Auth.jsx"));
const LandingPage = lazy(() => import("./pages/Landing.jsx"));

const pageFiles = import.meta.glob("./pages/**/*.jsx");

const toSlug = (segment) =>
  segment
    .replace(/\.jsx$/i, "")
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/_/g, "-")
    .toLowerCase();

const pages = Object.entries(pageFiles)
  .filter(
    ([path]) =>
      path !== "./pages/Auth.jsx" &&
      path !== "./pages/Landing.jsx"
  )
  .map(([path, loader]) => {
    const relativePath = path
      .replace("./pages/", "")
      .replace(/\.jsx$/i, "");

    const routePath = relativePath
      .split("/")
      .map(toSlug)
      .join("/");

    return {
      path: `/${routePath}`,
      Component: lazy(loader),
    };
  });

function AppLoading() {
  return <LoadingScreen />;
}

function NotFound() {
  return (
    <div className="bioverse-not-found">
      <span className="not-found-code">404</span>

      <h1>Page not found</h1>

      <p>
        The page you are looking for does not exist
        or may have been moved.
      </p>

      <Link to="/" className="not-found-button">
        Return Home
      </Link>
    </div>
  );
}

function DashboardLayout({ PageComponent }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const location = useLocation();

  const currentNavigation = navigation
    .flatMap((section) => section.items)
    .find((item) => item.path === location.pathname);

  const pageTitle =
    currentNavigation?.label ||
    location.pathname
      .split("/")
      .filter(Boolean)
      .pop()
      ?.replace(/-/g, " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase()) ||
    "Dashboard";

  function closeSidebar() {
    setSidebarOpen(false);
  }

  return (
    <div className="bioverse-app">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={closeSidebar}
      />

      <main className="bioverse-main">
        <Topbar
          title={pageTitle}
          onMenuClick={() => setSidebarOpen(true)}
        />

        <section className="bioverse-content">
          <Suspense fallback={<AppLoading />}>
            {PageComponent ? (
              <PageComponent />
            ) : (
              <NotFound />
            )}
          </Suspense>
        </section>

        <footer className="bioverse-footer">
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