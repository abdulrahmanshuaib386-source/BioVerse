import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Menu,
  Search,
  Bell,
  UserRound,
  ChevronDown,
  LogOut,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import "../styles/topbar.css";

export default function Topbar({
  title = "Dashboard",
  onMenuClick,
  onSearch,
}) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [signingOut, setSigningOut] = useState(false);

  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  async function handleSearch(event) {
    event.preventDefault();

    const query = searchValue.trim();

    if (!query) return;

    if (onSearch) {
      onSearch(query);
    } else {
      navigate(`/search?q=${encodeURIComponent(query)}`);
    }

    setSearchOpen(false);
  }

  async function handleSignOut() {
    if (signingOut) return;

    setSigningOut(true);

    try {
      const { error } = await signOut();

      if (error) {
        console.error(
          "BIOVERSE sign-out error:",
          error.message
        );

        window.alert(
          "Unable to sign out. Please try again."
        );

        return;
      }

      navigate("/auth", { replace: true });
    } catch (error) {
      console.error(
        "BIOVERSE sign-out error:",
        error
      );

      window.alert(
        "Something went wrong while signing out."
      );
    } finally {
      setSigningOut(false);
    }
  }

  const displayName =
    user?.user_metadata?.full_name ||
    user?.email?.split("@")[0] ||
    "Student";

  return (
    <header className="bioverse-topbar">
      <div className="topbar-left">
        <button
          type="button"
          className="topbar-menu-button"
          onClick={onMenuClick}
          aria-label="Open sidebar"
        >
          <Menu size={22} />
        </button>

        <div className="topbar-page-title">
          <h1>{title}</h1>
          <p>Explore, learn and discover.</p>
        </div>
      </div>

      <div className="topbar-actions">
        <form
          className={`topbar-search ${
            searchOpen ? "search-open" : ""
          }`}
          onSubmit={handleSearch}
        >
          <Search size={18} />

          <input
            type="search"
            placeholder="Search BIOVERSE..."
            value={searchValue}
            onChange={(event) =>
              setSearchValue(event.target.value)
            }
            aria-label="Search BIOVERSE"
          />
        </form>

        <button
          type="button"
          className="topbar-mobile-search"
          onClick={() => setSearchOpen(!searchOpen)}
          aria-label="Toggle search"
          aria-expanded={searchOpen}
        >
          <Search size={20} />
        </button>

        <button
          type="button"
          className="topbar-icon-button"
          onClick={() => navigate("/notifications")}
          aria-label="Notifications"
        >
          <Bell size={20} />
        </button>

        <button
          type="button"
          className="topbar-profile"
          onClick={() => navigate("/profile")}
          aria-label="Open profile"
        >
          <span className="topbar-avatar">
            <UserRound size={19} />
          </span>

          <span className="topbar-profile-name">
            {displayName}
          </span>

          <ChevronDown size={15} />
        </button>

        <button
          type="button"
          className="topbar-signout"
          onClick={handleSignOut}
          disabled={signingOut}
          aria-label="Sign out"
          title="Sign out"
        >
          <LogOut size={19} />
        </button>
      </div>

      {searchOpen && (
        <form
          className="topbar-mobile-search-form"
          onSubmit={handleSearch}
        >
          <Search size={18} />

          <input
            type="search"
            placeholder="Search BIOVERSE..."
            value={searchValue}
            onChange={(event) =>
              setSearchValue(event.target.value)
            }
            autoFocus
            aria-label="Search BIOVERSE"
          />

          <button type="submit">
            Search
          </button>
        </form>
      )}
    </header>
  );
}