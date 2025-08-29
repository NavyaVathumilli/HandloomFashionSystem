import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrors("");

    if (!username || !password) {
      setErrors("Please enter both username and password.");
      return;
    }

    // Placeholder: Replace with real auth logic
    alert("Logged in successfully (demo)");
    navigate("/");
  };

  return (
    <div style={styles.pageWrapper}>
      <div style={styles.card}>
        <h2 style={styles.title}>Welcome back</h2>
        <p style={styles.subtitle}>Login to continue</p>

        {errors && <div style={styles.error}>{errors}</div>}

        <form onSubmit={handleSubmit}>
          <div style={styles.fieldGroup}>
            <label style={styles.label}>Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              style={styles.input}
            />
          </div>

          <div style={styles.fieldGroup}>
            <label style={styles.label}>Password</label>
            <div style={styles.passwordRow}>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                style={{ ...styles.input, marginBottom: 0 }}
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                style={styles.toggleBtn}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            <div style={styles.helperRow}>
              <Link to="#" style={styles.link}>Forgot password?</Link>
            </div>
          </div>

          <button type="submit" style={styles.primaryButton}>Login</button>
        </form>

        <div style={styles.divider}>
          <span style={styles.dividerText}>or</span>
        </div>

        <div style={styles.helperRowCentered}>
          <span>Don't have any account? </span>
          <Link to="/signup" style={styles.link}>Sign up here</Link>
        </div>

        <div style={{ height: 8 }} />

        <div style={styles.helperRowCentered}>
          <span>If you're a designer, </span>
          <Link to="/designer/dashboard" style={styles.link}>login here</Link>
        </div>
      </div>
    </div>
  );
};

const styles = {
  pageWrapper: {
    minHeight: "calc(100vh - 64px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "24px",
    backgroundColor: "transparent",
  },
  card: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 28,
    boxShadow:
      "0 10px 25px rgba(0,0,0,0.08), 0 2px 8px rgba(0,0,0,0.06)",
  },
  title: {
    margin: 0,
    fontSize: 28,
    fontWeight: 700,
    color: "#222",
  },
  subtitle: {
    marginTop: 6,
    marginBottom: 18,
    color: "#666",
    fontSize: 14,
  },
  fieldGroup: {
    marginBottom: 16,
  },
  label: {
    display: "block",
    marginBottom: 8,
    fontSize: 14,
    color: "#333",
    fontWeight: 600,
  },
  input: {
    width: "100%",
    padding: "12px 14px",
    borderRadius: 10,
    border: "1px solid #ddd",
    outline: "none",
    fontSize: 14,
    transition: "border-color 0.2s, box-shadow 0.2s",
  },
  passwordRow: {
    display: "flex",
    gap: 8,
    alignItems: "center",
  },
  toggleBtn: {
    whiteSpace: "nowrap",
    padding: "10px 12px",
    borderRadius: 10,
    border: "1px solid #ddd",
    background: "#fafafa",
    cursor: "pointer",
  },
  helperRow: {
    display: "flex",
    justifyContent: "flex-end",
    marginTop: 6,
  },
  helperRowCentered: {
    display: "flex",
    justifyContent: "center",
    gap: 6,
    color: "#444",
  },
  link: {
    color: "#4f46e5",
    textDecoration: "none",
    fontWeight: 600,
  },
  primaryButton: {
    width: "100%",
    padding: "12px 14px",
    borderRadius: 10,
    border: "none",
    background: "linear-gradient(135deg, #6b8cff, #4f46e5)",
    color: "#fff",
    fontWeight: 700,
    fontSize: 15,
    cursor: "pointer",
    marginTop: 6,
  },
  divider: {
    display: "flex",
    alignItems: "center",
    margin: "18px 0",
  },
  dividerText: {
    margin: "0 auto",
    color: "#999",
    fontSize: 12,
    position: "relative",
  },
  error: {
    background: "#fde8e8",
    color: "#b91c1c",
    padding: "10px 12px",
    borderRadius: 8,
    marginBottom: 12,
    border: "1px solid #fecaca",
    fontSize: 14,
  },
};

export default Login;
