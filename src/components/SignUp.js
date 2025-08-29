
import React, { useState } from "react";
import "./SignUp.css";
import { Link } from "react-router-dom";

const SignUp = () => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    username: "",
    password: "",
    confirmPassword: "",
    role: "user",
  });

  const [errors, setErrors] = useState({});

  const validatePassword = (password) => {
    const minLength = password.length >= 6;
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    const hasDigit = /\d/.test(password);
    return minLength && hasSpecialChar && hasDigit;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};

    if (!form.firstName) newErrors.firstName = "First name is required";
    if (!form.lastName) newErrors.lastName = "Last name is required";
    if (!form.email) newErrors.email = "Email is required";
    if (!form.username) newErrors.username = "Username is required";

    if (!validatePassword(form.password)) {
      newErrors.password =
        "Password must be at least 6 characters, include a special character and a digit";
    }

    if (form.password !== form.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      alert("Sign up successful!");
    }
  };

  const PasswordHint = () => (
    <div style={{ fontSize: 12, color: "#666", marginTop: 6 }}>
      Use at least 6 characters with a number and a special character.
    </div>
  );

  return (
    <div style={{
      minHeight: "calc(100vh - 64px)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: 24,
    }}>
      <form onSubmit={handleSubmit} className="signup-form" style={{
        width: "100%",
        maxWidth: 560,
        background: "#ffffff",
        borderRadius: 16,
        padding: 28,
        boxShadow: "0 10px 25px rgba(0,0,0,0.08), 0 2px 8px rgba(0,0,0,0.06)",
      }}>
        <h2 style={{ marginTop: 0, marginBottom: 8 }}>Create your account</h2>
        <p style={{ marginTop: 0, color: "#666", marginBottom: 16 }}>Join Handloom Fashions to explore unique crafts</p>

        <div className="name-row" style={{ display: "flex", gap: 12 }}>
          <div className="input-group" style={{ flex: 1 }}>
            <label>First Name:</label>
            <input
              type="text"
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
            />
            {errors.firstName && <div className="error">{errors.firstName}</div>}
          </div>
          <div className="input-group" style={{ flex: 1 }}>
            <label>Last Name:</label>
            <input
              type="text"
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
            />
            {errors.lastName && <div className="error">{errors.lastName}</div>}
          </div>
        </div>

        <div>
          <label>Email ID:</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
          />
          {errors.email && <div className="error">{errors.email}</div>}
        </div>
        <div>
          <label>Username:</label>
          <input
            type="text"
            name="username"
            value={form.username}
            onChange={handleChange}
          />
          {errors.username && <div className="error">{errors.username}</div>}
        </div>
        <div>
          <label>Password:</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
          />
          <PasswordHint />
          {errors.password && <div className="error">{errors.password}</div>}
        </div>
        <div>
          <label>Confirm Password:</label>
          <input
            type="password"
            name="confirmPassword"
            value={form.confirmPassword}
            onChange={handleChange}
          />
          {errors.confirmPassword && (
            <div className="error">{errors.confirmPassword}</div>
          )}
        </div>
        <div>
          <label>Register as:</label>
          <select name="role" value={form.role} onChange={handleChange}>
            <option value="user">User</option>
            <option value="customer">Customer</option>
          </select>
        </div>
        <button type="submit" style={{
          width: "100%",
          padding: "12px 14px",
          borderRadius: 10,
          border: "none",
          background: "linear-gradient(135deg, #6b8cff, #4f46e5)",
          color: "#fff",
          fontWeight: 700,
          fontSize: 15,
          cursor: "pointer",
          marginTop: 10,
        }}>Sign Up</button>

        <div style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: 12 }}>
          <span>Already have an account?</span>
          <Link to="/login" style={{ color: "#4f46e5", fontWeight: 600, textDecoration: "none" }}>Login</Link>
        </div>
      </form>
    </div>
  );
};

export default SignUp;
