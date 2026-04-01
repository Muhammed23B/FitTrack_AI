import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Login.css";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    console.log("Login button clicked");

    if (!email || !password) {
      console.log("Email or password missing");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:8080/api/users/login",
        { email, password }
      );

      console.log("Full response:", response);
      console.log("Response data:", response.data);

      // IMPORTANT: adjust this depending on what backend returns
      const token = response.data.token || response.data;

      if (!token) {
        console.log("Token not found in response");
        return;
      }

      localStorage.setItem("token", token);

      console.log("Token stored:", localStorage.getItem("token"));

      navigate("/activities");

    } catch (error) {
      console.error("Login failed:", error.response || error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <h1 className="app-title">FitTrack AI</h1>

      <div className="login-card">
        <h2>Login</h2>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            className="input-field"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="input-field"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>

          <p className="register-text">
            Don't have an account?{" "}
            <span onClick={() => navigate("/register")}>
              Register
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;