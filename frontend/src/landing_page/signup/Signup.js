import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:3002";
const DASHBOARD_URL =
  process.env.REACT_APP_DASHBOARD_URL || "http://localhost:3000";

function Signup() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const submitSignup = async (event) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      await axios.post(
        `${API_URL}/api/auth/signup`,
        form,
        { withCredentials: true }
      );
      window.location.assign(DASHBOARD_URL);
    } catch (requestError) {
      console.error("Signup failed:", requestError);
      setError(
        requestError.response?.data?.error ||
          "Could not create your account. Check that the backend is running."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="signup-title">
        <img
          className="auth-logo"
          src="/media/images/logo.svg"
          alt="TradeTrellis"
        />
        <h1 id="signup-title">Create your account</h1>
        <p className="auth-intro">
          Build a sandbox portfolio and practice the trading workflow.
        </p>

        <form className="auth-form" onSubmit={submitSignup}>
          <label htmlFor="signup-full-name">Full name</label>
          <input
            id="signup-full-name"
            name="fullName"
            type="text"
            autoComplete="name"
            value={form.fullName}
            onChange={updateField}
            maxLength="80"
            required
          />

          <label htmlFor="signup-email">Email address</label>
          <input
            id="signup-email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={updateField}
            required
          />

          <label htmlFor="signup-password">Password</label>
          <input
            id="signup-password"
            name="password"
            type="password"
            autoComplete="new-password"
            value={form.password}
            onChange={updateField}
            minLength="8"
            maxLength="128"
            required
          />
          <small className="auth-hint">Use at least 8 characters.</small>

          {error && (
            <p className="auth-message auth-error" role="alert">
              {error}
            </p>
          )}
          <button className="auth-submit" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Creating account..." : "Sign up"}
          </button>
        </form>

        <p className="auth-switch">
          <Link to="/login">Already have an account? Sign in</Link>
        </p>
      </section>
    </main>
  );
}

export default Signup;
