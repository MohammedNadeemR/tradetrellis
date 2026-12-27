import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:3002";
const DASHBOARD_URL =
  process.env.REACT_APP_DASHBOARD_URL || "http://localhost:3000";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    axios
      .get(`${API_URL}/api/auth/me`, { withCredentials: true })
      .then((response) => setUser(response.data.user))
      .catch((requestError) => {
        if (requestError.response?.status !== 401) {
          console.error("Could not verify login session:", requestError);
        }
      });
  }, []);

  const updateField = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const submitLogin = async (event) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      await axios.post(
        `${API_URL}/api/auth/login`,
        form,
        { withCredentials: true }
      );
      window.location.assign(DASHBOARD_URL);
    } catch (requestError) {
      console.error("Login failed:", requestError);
      setError(
        requestError.response?.data?.error ||
          "Could not sign in. Check that the backend is running."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const logout = async () => {
    setError("");
    try {
      await axios.post(
        `${API_URL}/api/auth/logout`,
        {},
        { withCredentials: true }
      );
      setUser(null);
    } catch (requestError) {
      console.error("Logout failed:", requestError);
      setError("Could not sign out. Please try again.");
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="login-title">
        <img
          className="auth-logo"
          src="/media/images/logo.svg"
          alt="TradeTrellis"
        />
        {user ? (
          <>
            <h1 id="login-title">Welcome, {user.fullName}</h1>
            <p className="auth-intro">You are signed in as {user.email}.</p>
            {error && (
              <p className="auth-message auth-error" role="alert">
                {error}
              </p>
            )}
            <button
              className="auth-submit"
              type="button"
              onClick={() => window.location.assign(DASHBOARD_URL)}
            >
              Open dashboard
            </button>
            <button className="auth-submit" type="button" onClick={logout}>
              Sign out
            </button>
          </>
        ) : (
          <>
            <h1 id="login-title">Welcome back</h1>
            <p className="auth-intro">
              Return to your TradeTrellis paper-trading workspace.
            </p>

            <form className="auth-form" onSubmit={submitLogin}>
              <label htmlFor="login-email">Email address</label>
              <input
                id="login-email"
                name="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={updateField}
                required
              />

              <label htmlFor="login-password">Password</label>
              <input
                id="login-password"
                name="password"
                type="password"
                autoComplete="current-password"
                value={form.password}
                onChange={updateField}
                required
              />

              {error && (
                <p className="auth-message auth-error" role="alert">
                  {error}
                </p>
              )}

              <button
                className="auth-submit"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Signing in..." : "Sign in"}
              </button>
            </form>

            <p className="auth-switch">
              Don't have an account? <Link to="/signup">Sign up</Link>
            </p>
          </>
        )}
      </section>
    </main>
  );
}

export default Login;
