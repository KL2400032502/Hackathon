import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Convert password to SHA-256 (basic hashing before sending)
  async function hashPassword(password) {
    const enc = new TextEncoder().encode(password);
    const hashBuffer = await window.crypto.subtle.digest("SHA-256", enc);
    return Array.from(new Uint8Array(hashBuffer))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const hashedPassword = await hashPassword(formData.password);

      const response = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include", // Important if backend uses HttpOnly cookies
        body: JSON.stringify({
          email: formData.email,
          password: hashedPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Login failed");
        setLoading(false);
        return;
      }

      // Successful login
      alert("Login Successful!");
      navigate("/dashboard");

    } catch (err) {
      setError("Something went wrong. Try again later.");
    }

    setLoading(false);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="container">
      <div style={{ maxWidth: "400px", margin: "50px auto" }}>
        <div className="card">
          <h2 style={{ textAlign: "center", marginBottom: "30px" }}>
            Secure Login
          </h2>

          <form onSubmit={handleSubmit}>
            {error && (
              <p style={{ color: "red", textAlign: "center" }}>{error}</p>
            )}

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: "100%", marginBottom: "15px" }}
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </button>

            <div style={{ textAlign: "center" }}>
              <p>
                Don't have an account? <Link to="/register">Register here</Link>
              </p>
              <p>
                <Link to="/forgot-password">Forgot password?</Link>
              </p>
            </div>
          </form>

          <div
            style={{
              marginTop: "20px",
              padding: "15px",
              background: "#f8f9fa",
              borderRadius: "5px",
            }}
          >
            <p style={{ margin: 0, textAlign: "center" }}>
              Strong authentication enabled (hashing + API verification)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
