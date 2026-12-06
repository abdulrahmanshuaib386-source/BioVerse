import "../styles/auth.css";
import { useEffect, useState } from "react";

import {
  Atom,
  ArrowRight,
  Eye,
  EyeOff,
  Microscope,
  ShieldCheck,
  ArrowLeft,
  LockKeyhole,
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
  "Molecular Biology & Genetics",
  "Anatomy",
  "Physiology",
  "Immunology",
  "Pharmacology",
  "Pathology",
  "Botany",
  "Zoology",
  "Cell Biology",
  "Virology",
  "Mycology",
  "Parasitology",
  "Biotechnology",
  "Bioinformatics",
  "Environmental Science",
  "Food Science",
  "Agricultural Science",
  "Marine Biology",
  "Forensic Science",
  "Public Health",
  "Human Biology",
  "Other",
];

export default function Auth() {
  const {
    signUp,
    signIn,
    resetPassword,
    updatePassword,
    isSupabaseConfigured,
  } = useAuth();

  const [mode, setMode] = useState("signup");

  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    educationLevel: "",
    interests: [],
  });

  const isSignup = mode === "signup";

  useEffect(() => {
    const hash = window.location.hash;
    const params = new URLSearchParams(
      window.location.search
    );

    if (
      hash.includes("type=recovery") ||
      params.get("type") === "recovery"
    ) {
      setMode("reset");
    }
  }, []);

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
        ? previous.interests.filter(
            (item) => item !== interest
          )
        : [...previous.interests, interest],
    }));
  }

  function switchMode(newMode) {
    setMode(newMode);
    setMessage("");
    setErrorMessage("");
    setShowPassword(false);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setMessage("");
    setErrorMessage("");

    if (!isSupabaseConfigured) {
      setErrorMessage(
        "BIOVERSE authentication is not connected yet."
      );
      return;
    }

    setLoading(true);

    try {
      // ACCOUNT REGISTRATION
      if (mode === "signup") {
        if (!form.fullName.trim()) {
          throw new Error("Please enter your full name.");
        }

        if (!form.educationLevel) {
          throw new Error(
            "Please select your educational level."
          );
        }

        if (form.password.length < 8) {
          throw new Error(
            "Password must contain at least 8 characters."
          );
        }

        const { data, error } = await signUp({
          fullName: form.fullName,
          email: form.email,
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
            "Account created! Check your email if verification is required."
          );
        }
      }

      // LOGIN
      else if (mode === "signin") {
        if (!form.email || !form.password) {
          throw new Error(
            "Please enter your email and password."
          );
        }

        const { error } = await signIn(
          form.email,
          form.password
        );

        if (error) throw error;

        setMessage("Welcome back to BIOVERSE!");
      }

      // FORGOT PASSWORD
      else if (mode === "forgot") {
        if (!form.email) {
          throw new Error(
            "Please enter your registered email address."
          );
        }

        const { error } = await resetPassword(
          form.email
        );

        if (error) throw error;

        setMessage(
          "If an account exists with that email, a password recovery link will be sent."
        );
      }

      // UPDATE PASSWORD
      else if (mode === "reset") {
        if (form.password.length < 8) {
          throw new Error(
            "Your new password must contain at least 8 characters."
          );
        }

        if (
          form.password !== form.confirmPassword
        ) {
          throw new Error(
            "Your passwords do not match."
          );
        }

        const { error } = await updatePassword(
          form.password
        );

        if (error) throw error;

        setMessage(
          "Your password has been updated successfully. You can now sign in."
        );

        setForm((previous) => ({
          ...previous,
          password: "",
          confirmPassword: "",
        }));
      }
    } catch (error) {
      setErrorMessage(
        error.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">

      {/* LEFT BRANDING PANEL */}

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
              <span>
                Your learning progress stays with you.
              </span>
            </div>

            <div>
              <Microscope size={19} />
              <span>
                Explore practical and scientific learning.
              </span>
            </div>

            <div>
              <Atom size={19} />
              <span>
                Learn across 23 scientific disciplines.
              </span>
            </div>

          </div>
        </div>

        <div className="auth-visual-footer">
          BIOVERSE · Explore. Learn. Discover.
        </div>

      </section>

      {/* AUTHENTICATION PANEL */}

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
              {mode === "signup" && "Create your account"}
              {mode === "signin" && "Welcome back"}
              {mode === "forgot" && "Reset your password"}
              {mode === "reset" && "Create a new password"}
            </h2>

            <p>
              {mode === "signup" &&
                "Join BIOVERSE and begin exploring."}

              {mode === "signin" &&
                "Sign in to continue your learning journey."}

              {mode === "forgot" &&
                "Enter your email address to receive a recovery link."}

              {mode === "reset" &&
                "Choose a secure new password for your account."}
            </p>

          </div>

          {/* AUTH TABS */}

          {(mode === "signup" || mode === "signin") && (
            <div className="auth-tabs">

              <button
                type="button"
                className={
                  isSignup ? "active" : ""
                }
                onClick={() => switchMode("signup")}
              >
                Create account
              </button>

              <button
                type="button"
                className={
                  !isSignup ? "active" : ""
                }
                onClick={() => switchMode("signin")}
              >
                Sign in
              </button>

            </div>
          )}

          {!isSupabaseConfigured && (
            <div className="auth-notice">
              Account services are currently unavailable.
            </div>
          )}

          {message && (
            <div className="auth-success" role="status">
              {message}
            </div>
          )}

          {errorMessage && (
            <div className="auth-error" role="alert">
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            {/* REGISTRATION FIELDS */}

            {isSignup && (
              <>
                <label htmlFor="fullName">
                  Full name
                </label>

                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  placeholder="Enter your full name"
                  value={form.fullName}
                  onChange={updateField}
                  autoComplete="name"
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

                <label>
                  Areas of interest
                </label>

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
                      onClick={() =>
                        toggleInterest(interest)
                      }
                    >
                      {interest}
                    </button>
                  ))}
                </div>
              </>
            )}

            {/* EMAIL FIELD */}

            {mode !== "reset" && (
              <>
                <label htmlFor="email">
                  Email address
                </label>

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
              </>
            )}

            {/* PASSWORD FIELD */}

            {(
              mode === "signup" ||
              mode === "signin" ||
              mode === "reset"
            ) && (
              <>
                <label htmlFor="password">
                  {mode === "reset"
                    ? "New password"
                    : "Password"}
                </label>

                <div className="auth-password-wrapper">

                  <input
                    id="password"
                    name="password"
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    placeholder="At least 8 characters"
                    value={form.password}
                    onChange={updateField}
                    autoComplete={
                      mode === "signin"
                        ? "current-password"
                        : "new-password"
                    }
                    minLength={8}
                    required
                  />

                  <button
                    type="button"
                    className="auth-password-toggle"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                    aria-label={
                      showPassword
                        ? "Hide password"
                        : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>

                </div>
              </>
            )}

            {/* CONFIRM NEW PASSWORD */}

            {mode === "reset" && (
              <>
                <label htmlFor="confirmPassword">
                  Confirm new password
                </label>

                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  placeholder="Enter your new password again"
                  value={form.confirmPassword}
                  onChange={updateField}
                  minLength={8}
                  required
                />
              </>
            )}

            {/* FORGOT PASSWORD LINK */}

            {mode === "signin" && (
              <button
                type="button"
                className="auth-forgot-link"
                onClick={() => switchMode("forgot")}
              >
                Forgot password?
              </button>
            )}

            {/* SUBMIT BUTTON */}

            <button
              type="submit"
              className="auth-submit"
              disabled={
                loading || !isSupabaseConfigured
              }
            >
              {loading
                ? "Please wait..."
                : mode === "signup"
                  ? "Create BIOVERSE account"
                  : mode === "signin"
                    ? "Sign in to BIOVERSE"
                    : mode === "forgot"
                      ? "Send recovery link"
                      : "Update password"}

              {!loading && <ArrowRight size={18} />}
            </button>

          </form>

          {/* BACK BUTTON */}

          {(mode === "forgot" || mode === "reset") && (
            <button
              type="button"
              className="auth-back-button"
              onClick={() => switchMode("signin")}
            >
              <ArrowLeft size={16} />
              Back to sign in
            </button>
          )}

          <div className="auth-security-note">
            <LockKeyhole size={16} />
            Your account information is protected.
          </div>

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