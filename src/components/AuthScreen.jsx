import React, { useState } from "react";
import {
  Dna,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  BookOpen,
  Microscope,
  LoaderCircle,
  User,
  Sparkles,
} from "lucide-react";

import { requireSupabase } from "../lib/supabaseClient";
import "./auth.css";

export default function AuthScreen({ onAuthSuccess }) {
  const [mode, setMode] = useState("signin");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const updateForm = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const changeMode = (newMode) => {
    setMode(newMode);
    setError("");
    setMessage("");
  };

  const formatError = (err) => {
    console.error("BIOVERSE AUTHENTICATION DIAGNOSTIC:", err);

    const details = [
      err?.message,
      err?.code ? `Error code: ${err.code}` : "",
      err?.status ? `HTTP status: ${err.status}` : "",
      err?.details ? `Details: ${err.details}` : "",
      err?.hint ? `Hint: ${err.hint}` : "",
    ].filter(Boolean);

    return details.join(" | ") ||
      "Unknown authentication error. Check the browser console.";
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);
    setError("");
    setMessage("");

    try {
      const supabase = requireSupabase();

      if (mode === "signup") {
        if (form.password.length < 8) {
          throw new Error(
            "Your password must contain at least 8 characters."
          );
        }

        const { data, error: authError } =
          await supabase.auth.signUp({
            email: form.email.trim(),
            password: form.password,
            options: {
              data: {
                full_name: form.name.trim(),
                display_name: form.name.trim(),
              },
            },
          });

        if (authError) throw authError;

        if (data.session) {
          onAuthSuccess?.(data.session);
        } else {
          setMessage(
            "Your account has been created. Check your email if confirmation is required, then sign in."
          );
        }
      } else {
        const { data, error: authError } =
          await supabase.auth.signInWithPassword({
            email: form.email.trim(),
            password: form.password,
          });

        if (authError) throw authError;

        if (data.session) {
          onAuthSuccess?.(data.session);
        }
      }
    } catch (err) {
      setError(formatError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!form.email.trim()) {
      setError("Enter your email address first.");
      return;
    }

    setLoading(true);
    setError("");
    setMessage("");

    try {
      const supabase = requireSupabase();

      const { error: resetError } =
        await supabase.auth.resetPasswordForEmail(
          form.email.trim(),
          {
            redirectTo: window.location.origin,
          }
        );

      if (resetError) throw resetError;

      setMessage(
        "If an account exists for this email, a password reset link will be sent."
      );
    } catch (err) {
      setError(formatError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-background-orb auth-orb-one" />
      <div className="auth-background-orb auth-orb-two" />

      <section className="auth-shell">
        <div className="auth-brand">
          <div className="auth-brand-icon">
            <Dna size={30} />
          </div>

          <div>
            <h1>BIOVERSE</h1>
            <p>EXPLORE LIFE. UNDERSTAND SCIENCE.</p>
          </div>
        </div>

        <div className="auth-card">
          <div className="auth-card-top">
            <div className="auth-welcome-icon">
              <Sparkles size={23} />
            </div>

            <span className="auth-eyebrow">
              YOUR SCIENCE LEARNING ECOSYSTEM
            </span>

            <h2>
              {mode === "signup"
                ? "Create your account"
                : "Welcome back"}
            </h2>

            <p>
              {mode === "signup"
                ? "Begin your journey into the world of life sciences."
                : "Sign in to continue your scientific learning journey."}
            </p>
          </div>

          <div className="auth-tabs">
            <button
              type="button"
              className={mode === "signin" ? "selected" : ""}
              onClick={() => changeMode("signin")}
            >
              Sign In
            </button>

            <button
              type="button"
              className={mode === "signup" ? "selected" : ""}
              onClick={() => changeMode("signup")}
            >
              Create Account
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            {mode === "signup" && (
              <label className="auth-field">
                <span>Full Name</span>

                <div className="auth-input-wrap">
                  <User size={18} />

                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={form.name}
                    onChange={updateForm}
                    required
                    autoComplete="name"
                  />
                </div>
              </label>
            )}

            <label className="auth-field">
              <span>Email Address</span>

              <div className="auth-input-wrap">
                <Mail size={18} />

                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={updateForm}
                  required
                  autoComplete="email"
                />
              </div>
            </label>

            <label className="auth-field">
              <span>Password</span>

              <div className="auth-input-wrap">
                <Lock size={18} />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={updateForm}
                  required
                  minLength={8}
                  autoComplete={
                    mode === "signup"
                      ? "new-password"
                      : "current-password"
                  }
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
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </label>

            {mode === "signin" && (
              <button
                type="button"
                className="auth-forgot"
                onClick={handleForgotPassword}
                disabled={loading}
              >
                Forgot password?
              </button>
            )}

            {error && (
              <div
                className="auth-message auth-error"
                style={{
                  overflowWrap: "anywhere",
                  lineHeight: 1.6,
                }}
              >
                {error}
              </div>
            )}

            {message && (
              <div className="auth-message auth-success">
                {message}
              </div>
            )}

            <button
              type="submit"
              className="auth-submit"
              disabled={loading}
            >
              {loading ? (
                <>
                  <LoaderCircle
                    size={19}
                    className="auth-spinner"
                  />
                  Please wait...
                </>
              ) : (
                <>
                  {mode === "signup"
                    ? "Create My Account"
                    : "Sign In to BIOVERSE"}

                  <ArrowRight size={19} />
                </>
              )}
            </button>
          </form>

          <div className="auth-divider">
            <span>BUILT FOR SCIENCE</span>
          </div>

          <div className="auth-features">
            <div>
              <BookOpen size={17} />
              <span>Structured Learning</span>
            </div>

            <div>
              <Microscope size={17} />
              <span>Scientific Exploration</span>
            </div>

            <div>
              <ShieldCheck size={17} />
              <span>Secure Accounts</span>
            </div>
          </div>
        </div>

        <footer className="auth-footer">
          <span>
            © {new Date().getFullYear()} BIOVERSE
          </span>

          <span>EXPLORE LIFE. UNDERSTAND SCIENCE.</span>
        </footer>
      </section>
    </main>
  );
}