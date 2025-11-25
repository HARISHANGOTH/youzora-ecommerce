// src/Components/Auth/PremiumLogin.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./PremiumLogin.css";

/*
  NOTE: uses a local image file uploaded in this session.
  The developer/tooling will transform the local path into a served asset URL.
  Local file path used below (from conversation history):
  /mnt/data/6279bbf3-5c85-48ec-b5a7-0e04a35284d9.png
*/
const HERO_IMAGE = "/mnt/data/6279bbf3-5c85-48ec-b5a7-0e04a35284d9.png";

export default function PremiumLogin({ onSuccess }) {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const validate = () => {
    if (!email) return "Please enter your email";
    // Basic email regex:
    if (!/^\S+@\S+\.\S+$/.test(email)) return "Please enter a valid email";
    if (!password) return "Please enter your password";
    if (password.length < 6) return "Password must be at least 6 characters";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const v = validate();
    if (v) {
      setError(v);
      return;
    }

    try {
      setLoading(true);
      // simulate API call - replace with your real login call
      await new Promise((res) => setTimeout(res, 900));

      // Example success flow:
      // localStorage.setItem("token", "jwt-token-here");
      // localStorage.setItem("userEmail", email);

      setLoading(false);
      if (onSuccess) onSuccess();
      else navigate("/userhome"); // adjust as needed
    } catch (err) {
      setLoading(false);
      setError("Login failed — please check credentials and try again.");
    }
  };

  return (
    <div className="premium-login-page">
      <div className="premium-header">
        <div className="ph-left">ANHA FASHION</div>
        <div className="ph-right">Welcome back — sign in to continue</div>
      </div>

      <main className="premium-login-wrap">
        <div className="login-card">

          {/* LEFT: Hero image / marketing */}
          <aside className="login-hero">
            <div className="hero-overlay">
              <h3>New here?</h3>
              <p>Sign up to enjoy exclusive deals, fast shipping & easier checkout.</p>
              <button
                className="hero-cta"
                onClick={() => navigate("/userregister")}
                aria-label="Create account"
              >
                Create an account
              </button>
            </div>

            {/* hero image - local path */}
            <img src={HERO_IMAGE} alt="Special offer" className="hero-img" />
          </aside>

          {/* RIGHT: Form */}
          <section className="login-form-section">
            <h2 className="login-title">Sign in to your account</h2>

            <div className="small-note">Enter your email and password to continue</div>

            <form className="login-form" onSubmit={handleSubmit} noValidate>
              <label className="field">
                <span className="label">Email</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                />
              </label>

              <label className="field">
                <span className="label">Password</span>
                <div className="password-row">
                  <input
                    type={showPwd ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    className="show-toggle"
                    onClick={() => setShowPwd((s) => !s)}
                    aria-label={showPwd ? "Hide password" : "Show password"}
                  >
                    {showPwd ? "Hide" : "Show"}
                  </button>
                </div>
              </label>

              {error && <div className="form-error" role="alert">{error}</div>}

              <div className="form-actions">
                <button className="btn-primary" type="submit" disabled={loading}>
                  {loading ? <span className="spinner" /> : "Sign In"}
                </button>

                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => navigate("/")}
                >
                  Back to store
                </button>
              </div>

              <div className="divider">or continue with</div>

              <div className="social-row">
                <button
                  type="button"
                  className="social-btn google"
                  onClick={() => alert("Google sign in - implement provider")}
                >
                  Continue with Google
                </button>

                <button
                  type="button"
                  className="social-btn apple"
                  onClick={() => alert("Apple sign in - implement provider")}
                >
                  Continue with Apple
                </button>
              </div>

              <div className="signup-line">
                <span>Don't have an account?</span>
                <button type="button" className="link-btn" onClick={() => navigate("/userregister")}>Create account</button>
              </div>
            </form>
          </section>
        </div>
      </main>
    </div>
  );
}
