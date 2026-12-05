import { useState } from "react";
import {
  Atom,
  ArrowRight,
  Eye,
  EyeOff,
  Microscope,
  ShieldCheck,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

const educationLevels = [
  "Secondary School",
  "WAEC / JAMB Candidate",
  "University 100 Level",
  "University 200 Level",
  "University 300 Level",
  "University 400 Level",
  "Postgraduate",
  "Researcher",
  "Other",
];

const disciplines = [
  "Microbiology",
  "Biochemistry",
  "Anatomy",
  "Physiology",
  "Genetics",
  "Biotechnology",
  "Botany",
  "Zoology",
  "Immunology",
  "Virology",
  "Pharmacology",
  "Bioinformatics",
  "Other",
];

export default function Auth() {
  const { signUp, signIn, isSupabaseConfigured } = useAuth();

  const [mode, setMode] = useState("signup");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    educationLevel: "",
    interests: [],
  });

  const isSignup = mode === "signup";

  function updateField(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function toggleInterest(interest) {
    setForm((previous) => ({
      ...previous,
      interests: previous.interests.includes(interest)
        ? previous.interests.filter((item) => item !== interest)
        : [...previous.interests, interest],
    }));
  }

  function switchMode(newMode) {
    setMode(newMode);
    setMessage("");
    setErrorMessage("");
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setMessage("");
    setErrorMessage("");

    if (!isSupabaseConfigured) {
      setErrorMessage(
        "BIOVERSE authentication is not connected yet. Please try again later."
      );
      return;
    }

    if (form.password.length < 8) {
      setErrorMessage(
        "Your password must contain at least 8 characters."
      );
      return;
    }

    if (
      isSignup &&
      (!form.fullName.trim() || !form.educationLevel)
    ) {
      setErrorMessage(
        "Please provide your full name and education level."
      );
      return;
    }

    setLoading(true);

    try {
      if (isSignup) {
        const { data, error } = await signUp({
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          password: form.password,
          educationLevel: form.educationLevel,
          interests: form.interests,
        });

        if (error) throw error;

        if (data?.session) {
          setMessage(
            "Your BIOVERSE account has been created successfully!"
          );
        } else {
          setMessage(
            "Account created! Please check your email for a verification link before signing in."
          );
        }
      } else {
        const { error } = await signIn(
          form.email.trim(),
          form.password
        );

        if (error) throw error;

        setMessage("Welcome back to BIOVERSE!");
      }
    } catch (error) {
      setErrorMessage(
        error.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-visual">
        <div className="auth-brand">
          <div className="auth-brand-icon">
            <Atom size={25} />
          </div>

          <span>BIOVERSE</span>
        </div>

        <div className="auth-visual-content">
          <div className="auth-eyebrow">
            <Microscope size={15} />
            THE WORLD OF LIFE SCIENCES
          </div>

          <h1>
            Explore Life.
            <br />
            Understand Science.
            <br />
            <span>Discover Possibilities.</span>
          </h1>

          <p>
            Your learning journey into the fascinating
            world of biological and life sciences starts here.
          </p>

          <div className="auth-benefits">
            <div>
              <ShieldCheck size={19} />
              <span>Your learning progress stays with you.</span>
            </div>

            <div>
              <Microscope size={19} />
              <span>Explore practical and scientific learning.</span>
            </div>

            <div>
              <Atom size={19} />
              <span>Learn across 23 scientific disciplines.</span>
            </div>
          </div>
        </div>

        <div className="auth-visual-footer">
          BIOVERSE · Explore. Learn. Discover.
        </div>
      </section>

      <section className="auth-form-section">
        <div className="auth-form-container">
          <div className="auth-mobile-brand">
            <div className="auth-brand-icon">
              <Atom size={23} />
            </div>
            <span>BIOVERSE</span>
          </div>

          <div className="auth-heading">
            <span className="auth-small-label">
              YOUR SCIENTIFIC JOURNEY
            </span>

            <h2>
              {isSignup
                ? "Create your account"
                : "Welcome back"}
            </h2>

            <p>
              {isSignup
                ? "Join BIOVERSE and begin exploring."
                : "Sign in to continue your learning journey."}
            </p>
          </div>

          <div className="auth-tabs">
            <button
              type="button"
              className={isSignup ? "active" : ""}
              onClick={() => switchMode("signup")}
            >
              Create account
            </button>

            <button
              type="button"
              className={!isSignup ? "active" : ""}
              onClick={() => switchMode("signin")}
            >
              Sign in
            </button>
          </div>

          {!isSupabaseConfigured && (
            <div className="auth-notice">
              Account services are being configured.
            </div>
          )}

          {message && (
            <div className="auth-success">
              {message}
            </div>
          )}

          {errorMessage && (
            <div className="auth-error">
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {isSignup && (
              <>
                <label htmlFor="fullName">Full name</label>

                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  placeholder="Enter your full name"
                  value={form.fullName}
                  onChange={updateField}
                  required
                />

                <label htmlFor="educationLevel">
                  Educational level
                </label>

                <select
                  id="educationLevel"
                  name="educationLevel"
                  value={form.educationLevel}
                  onChange={updateField}
                  required
                >
                  <option value="">
                    Select your educational level
                  </option>

                  {educationLevels.map((level) => (
                    <option key={level} value={level}>
                      {level}
                    </option>
                  ))}
                </select>

                <label>Areas of interest</label>

                <p className="auth-interest-hint">
                  Select the scientific fields you are interested in.
                </p>

                <div className="auth-interests">
                  {disciplines.map((interest) => (
                    <button
                      type="button"
                      key={interest}
                      className={
                        form.interests.includes(interest)
                          ? "selected"
                          : ""
                      }
                      onClick={() => toggleInterest(interest)}
                    >
                      {interest}
                    </button>
                  ))}
                </div>
              </>
            )}

            <label htmlFor="email">Email address</label>

            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={updateField}
              autoComplete="email"
              required
            />

            <label htmlFor="password">Password</label>

            <div className="auth-password-wrapper">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="At least 8 characters"
                value={form.password}
                onChange={updateField}
                autoComplete={
                  isSignup ? "new-password" : "current-password"
                }
                required
              />

              <button
                type="button"
                className="auth-password-toggle"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
                aria-label={
                  showPassword ? "Hide password" : "Show password"
                }
              >
                {showPassword ? (
                  <EyeOff size={19} />
                ) : (
                  <Eye size={19} />
                )}
              </button>
            </div>

            <button
              type="submit"
              className="auth-submit"
              disabled={loading || !isSupabaseConfigured}
            >
              {loading
                ? "Please wait..."
                : isSignup
                  ? "Create BIOVERSE account"
                  : "Sign in to BIOVERSE"}

              {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          <p className="auth-terms">
            By using BIOVERSE, you agree to use the platform
            responsibly for educational and scientific learning.
          </p>

          <div className="auth-bottom">
            BIOVERSE © 2026. All rights reserved.
          </div>
        </div>
      </section>
    </main>
  );
}