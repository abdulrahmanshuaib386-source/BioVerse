import App from "./App.jsx";
import Auth from "./pages/Auth.jsx";
import { useAuth } from "./context/AuthContext.jsx";

export default function AppRoot() {
  const {
    user,
    loading,
    isSupabaseConfigured,
  } = useAuth();

  if (loading) {
    return (
      <div className="app-loading">
        <div className="loading-spinner"></div>
        <h2>BIOVERSE</h2>
        <p>Preparing your learning environment...</p>
      </div>
    );
  }

  if (!isSupabaseConfigured || !user) {
    return <Auth />;
  }

  return <App />;
}